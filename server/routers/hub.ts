/**
 * Revenue Pages Hub Router
 * Handles the full 10-step customer journey:
 * 1. Scan intake → 2. Results → 3. Hook page preview → 4. Checkout → 5. Confirmation
 * 6. Customer portal → 7. Upload/edit → 8. Admin review → 9. Publish → 10. Public hub
 */
import { z } from "zod";
import { eq, desc } from "drizzle-orm";
import { publicProcedure, protectedProcedure, router } from "../_core/trpc";
import { getDb } from "../db";
import { hubOrders, hubPages } from "../../drizzle/schema";
import { invokeLLM } from "../_core/llm";
import { notifyOwner } from "../_core/notification";
import { sendHubConfirmationEmail, sendHubDeliveryEmail } from "../_core/email";
import { TRPCError } from "@trpc/server";
import { ENV } from "../_core/env";
import { extractReferralMetadataFromReq } from "../_core/referralAttribution";
import Stripe from "stripe";

function getStripe() {
  const key = ENV.stripeSecretKey;
  if (!key) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR", message: "Stripe not configured" });
  return new Stripe(key, { apiVersion: "2026-04-22.dahlia" });
}

// ─── Helpers ──────────────────────────────────────────────────────────────────

function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .slice(0, 64);
}

async function fetchPageData(url: string): Promise<{ text: string; html: string }> {
  try {
    const normalizedUrl = url.startsWith("http") ? url : `https://${url}`;
    const res = await fetch(normalizedUrl, {
      headers: { "User-Agent": "Mozilla/5.0 (compatible; BBP-HubScanner/1.0)" },
      signal: AbortSignal.timeout(12000),
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const html = await res.text();
    const text = html
      .replace(/<script[^>]*>[\s\S]*?<\/script>/gi, " ")
      .replace(/<style[^>]*>[\s\S]*?<\/style>/gi, " ")
      .replace(/<[^>]+>/g, " ")
      .replace(/\s+/g, " ")
      .trim()
      .slice(0, 5000);
    return { text, html };
  } catch {
    return { text: "", html: "" };
  }
}

interface BrandData {
  primaryColor: string;
  accentColor: string;
  backgroundColor: string;
  textColor: string;
  fontFamily: string;
  logoUrl: string;
  tagline: string;
  isDark: boolean;
}

function extractBrandData(html: string, baseUrl: string): BrandData {
  const d: BrandData = {
    primaryColor: "#1a1a2e",
    accentColor: "#F97316",
    backgroundColor: "#ffffff",
    textColor: "#111111",
    fontFamily: "Inter, sans-serif",
    logoUrl: "",
    tagline: "",
    isDark: false,
  };
  try {
    const themeColor = html.match(/<meta[^>]+name=["']theme-color["'][^>]+content=["']([^"']+)["']/i);
    if (themeColor?.[1]) d.primaryColor = themeColor[1];
    const cssVars = html.match(/--(?:primary|brand|main|color-primary|accent)[^:]*:\s*(#[0-9a-fA-F]{3,8})/gi) || [];
    const hexes = cssVars.map(m => m.match(/#[0-9a-fA-F]{3,8}/)?.[0]).filter(Boolean) as string[];
    if (hexes[0]) d.primaryColor = hexes[0];
    if (hexes[1]) d.accentColor = hexes[1];
    const gFont = html.match(/fonts\.googleapis\.com\/css[^"']*family=([^&"':+|]+)/i);
    if (gFont?.[1]) d.fontFamily = `'${decodeURIComponent(gFont[1]).replace(/\+/g, " ").split(":")[0].trim()}', sans-serif`;
    const logoMatch = html.match(/<img[^>]+(?:src=["']([^"']*logo[^"']*?)["']|(?:class|id|alt)=["'][^"']*logo[^"']*["'][^>]*src=["']([^"']+)["'])/i);
    if (logoMatch) {
      const raw = logoMatch[1] || logoMatch[2] || "";
      if (raw.startsWith("http")) d.logoUrl = raw;
      else if (raw.startsWith("/")) { try { d.logoUrl = `${new URL(baseUrl).origin}${raw}`; } catch { /* ignore */ } }
    }
    const desc = html.match(/<meta[^>]+name=["']description["'][^>]+content=["']([^"']{10,160})["']/i);
    if (desc?.[1]) d.tagline = desc[1].slice(0, 120);
    const dark = (html.match(/#(?:0{6}|1[0-9a-f]{5}|2[0-9a-f]{5})/gi) || []).length;
    const light = (html.match(/#(?:f{6}|e[0-9a-f]{5}|f[0-9a-f]{5})/gi) || []).length;
    if (dark > light * 2) { d.isDark = true; d.backgroundColor = "#0d0d1a"; d.textColor = "#ffffff"; }
  } catch { /* use defaults */ }
  return d;
}

// ─── Background Generation ────────────────────────────────────────────────────

export async function generateHubInBackground(orderId: number): Promise<void> {
  const db = await getDb();
  if (!db) return;

  try {
    // Update status to scanning
    await db.update(hubOrders).set({ progressStatus: "scanning", status: "scanning" }).where(eq(hubOrders.id, orderId));

    const [order] = await db.select().from(hubOrders).where(eq(hubOrders.id, orderId)).limit(1);
    if (!order) return;

    const normalizedUrl = order.businessUrl.startsWith("http") ? order.businessUrl : `https://${order.businessUrl}`;
    const { text: pageContent, html: pageHtml } = await fetchPageData(normalizedUrl);
    const brandData = extractBrandData(pageHtml, normalizedUrl);

    // Full ICP scan to identify audiences
    const scanPrompt = `You are an expert business growth strategist and ICP analyst.

Analyze this business website and return a comprehensive scan report.

Website URL: ${normalizedUrl}
Business Name: ${order.businessName || "Unknown"}

Website content:
${pageContent || "Could not extract content — analyze based on URL and business name."}

Return JSON with EXACTLY this structure:
{
  "businessName": "string",
  "businessType": "string — 1 sentence",
  "websiteSummary": "string — 2-3 sentences about what the site does and who it serves",
  "brandSummary": "string — describe the visual brand: colors, tone, style, professionalism level",
  "positioning": "string — how they position themselves in the market",
  "detectedServices": ["string", "string"],
  "missedOpportunities": ["string", "string", "string"],
  "audiences": [
    {
      "name": "string — audience name",
      "slug": "string — URL-safe slug e.g. fleet-owners",
      "description": "string — who they are and why they'd buy",
      "opportunity": "string — specific business opportunity",
      "urgency": "high|medium|low",
      "estimatedValue": "string — rough revenue potential",
      "recommendedHeadline": "string — compelling headline for this audience",
      "painPoint": "string — their #1 pain point",
      "valueProposition": "string — what you offer them specifically"
    }
  ],
  "recommendedFirstAudience": "string — slug of the best first audience to target",
  "estimatedPageCount": number
}

Rules:
- audiences: identify 15-20 specific missed audiences (be creative and specific)
- recommendedFirstAudience: pick the highest-value, most urgent audience
- estimatedPageCount: typically 18 for a full hub`;

    const scanResponse = await invokeLLM({
      messages: [
        { role: "system", content: "You are an expert ICP analyst. Return valid JSON only, no markdown." },
        { role: "user", content: scanPrompt },
      ],
    });

    let scanResult: {
      businessName: string;
      businessType: string;
      websiteSummary: string;
      brandSummary: string;
      positioning: string;
      detectedServices: string[];
      missedOpportunities: string[];
      audiences: Array<{
        name: string; slug: string; description: string; opportunity: string;
        urgency: string; estimatedValue: string; recommendedHeadline: string;
        painPoint: string; valueProposition: string;
      }>;
      recommendedFirstAudience: string;
      estimatedPageCount: number;
    };

    try {
      const rawScan = scanResponse.choices?.[0]?.message?.content || "{}";
      const raw = typeof rawScan === "string" ? rawScan : "{}";
      const cleaned = raw.replace(/```json\n?/g, "").replace(/```\n?/g, "").trim();
      scanResult = JSON.parse(cleaned);
    } catch {
      scanResult = {
        businessName: order.businessName || "Your Business",
        businessType: "Business",
        websiteSummary: "A business website.",
        brandSummary: "Professional brand.",
        positioning: "Market leader.",
        detectedServices: ["Core Service"],
        missedOpportunities: ["Expand to new audiences"],
        audiences: [{ name: "General Audience", slug: "general-audience", description: "Broad market", opportunity: "Large market", urgency: "high", estimatedValue: "$50K+/yr", recommendedHeadline: "Solutions That Work", painPoint: "Need better solutions", valueProposition: "We deliver results" }],
        recommendedFirstAudience: "general-audience",
        estimatedPageCount: 18,
      };
    }

    const scanSummary = {
      websiteSummary: scanResult.websiteSummary,
      brandSummary: scanResult.brandSummary,
      positioning: scanResult.positioning,
      detectedServices: scanResult.detectedServices,
      missedOpportunities: scanResult.missedOpportunities,
      businessType: scanResult.businessType,
    };

    // Save scan results
    await db.update(hubOrders).set({
      businessName: order.businessName || scanResult.businessName,
      brandDataJson: JSON.stringify(brandData),
      scanResultJson: JSON.stringify(scanResult),
      scanSummaryJson: JSON.stringify(scanSummary),
      audienceListJson: JSON.stringify(scanResult.audiences),
      progressStatus: "generating_page1",
      status: "generating_page1",
    }).where(eq(hubOrders.id, orderId));
    // Send confirmation email to customer
    if (order.email) {
      sendHubConfirmationEmail({
        customerName: order.customerName || order.email,
        email: order.email,
        businessName: order.businessName || scanResult.businessName || order.businessUrl,
        businessUrl: order.businessUrl,
        orderId,
      }).catch(err => console.error("[Hub] Confirmation email error:", err));
    }

    // Generate Page 1 — the hook page
    const firstAudienceSlug = scanResult.recommendedFirstAudience || scanResult.audiences[0]?.slug || "general";
    const firstAudience = scanResult.audiences.find(a => a.slug === firstAudienceSlug) || scanResult.audiences[0];

    if (firstAudience) {
      // Insert placeholder page record
      await db.insert(hubPages).values({
        orderId,
        audienceName: firstAudience.name,
        audienceSlug: firstAudience.slug,
        pageNumber: 1,
        status: "generating",
      });

      const [page1Record] = await db.select().from(hubPages)
        .where(eq(hubPages.orderId, orderId))
        .limit(1);

      const pageHtml1 = await generateAudiencePage({
        businessName: order.businessName || scanResult.businessName,
        businessUrl: normalizedUrl,
        businessType: scanResult.businessType,
        audience: firstAudience,
        brandData,
        isFirstPage: true,
      });

      if (page1Record) {
        await db.update(hubPages).set({ pageHtml: pageHtml1, status: "draft" }).where(eq(hubPages.id, page1Record.id));
      }
    }

    // Update order to pending Page 1 review
    await db.update(hubOrders).set({
      progressStatus: "pending_page1_review",
      status: "pending_page1_review",
    }).where(eq(hubOrders.id, orderId));

    // Notify admin
    await notifyOwner({
      title: `🎯 Hub Page 1 Ready for Review — ${order.businessName || order.businessUrl}`,
      content: `Order #${orderId} for ${order.customerName || order.email} (${order.businessUrl}) has completed Page 1 generation.\n\nFirst audience: ${firstAudience?.name || "Unknown"}\n\nReview at: ${ENV.oAuthServerUrl ? "" : "your admin dashboard"}\n/admin/hub-orders/${orderId}`,
    });

  } catch (err) {
    console.error("[Hub] Background generation failed:", err);
    const db2 = await getDb();
    if (db2) {
      await db2.update(hubOrders).set({ progressStatus: "failed", status: "failed" }).where(eq(hubOrders.id, orderId));
    }
  }
}

export async function generateRemainingPages(orderId: number): Promise<void> {
  const db = await getDb();
  if (!db) return;

  try {
    await db.update(hubOrders).set({ progressStatus: "generating_remaining", status: "generating_remaining" }).where(eq(hubOrders.id, orderId));

    const [order] = await db.select().from(hubOrders).where(eq(hubOrders.id, orderId)).limit(1);
    if (!order) return;

    const audiences: Array<{
      name: string; slug: string; description: string; opportunity: string;
      urgency: string; estimatedValue: string; recommendedHeadline: string;
      painPoint: string; valueProposition: string;
    }> = order.audienceListJson ? JSON.parse(order.audienceListJson) : [];
    const brandData: BrandData = order.brandDataJson ? JSON.parse(order.brandDataJson) : {};
    const scanResult: { businessType: string; recommendedFirstAudience: string } = order.scanResultJson ? JSON.parse(order.scanResultJson) : {};

    // Get already-generated pages
    const existingPages = await db.select({ audienceSlug: hubPages.audienceSlug }).from(hubPages).where(eq(hubPages.orderId, orderId));
    const existingSlugs = new Set(existingPages.map(p => p.audienceSlug));

    // Generate remaining audiences (skip first which is already done)
    const remaining = audiences.filter(a => !existingSlugs.has(a.slug)).slice(0, 17);

    for (let i = 0; i < remaining.length; i++) {
      const audience = remaining[i];
      await db.insert(hubPages).values({
        orderId,
        audienceName: audience.name,
        audienceSlug: audience.slug,
        pageNumber: i + 2,
        status: "generating",
      });

      const [pageRecord] = await db.select().from(hubPages)
        .where(eq(hubPages.orderId, orderId))
        .limit(1);

      const html = await generateAudiencePage({
        businessName: order.businessName || "Your Business",
        businessUrl: order.businessUrl,
        businessType: scanResult.businessType || "Business",
        audience,
        brandData,
        isFirstPage: false,
      });

      // Find the just-inserted page for this audience
      const allPages = await db.select().from(hubPages).where(eq(hubPages.orderId, orderId));
      const thisPage = allPages.find(p => p.audienceSlug === audience.slug && p.status === "generating");
      if (thisPage) {
        await db.update(hubPages).set({ pageHtml: html, status: "draft" }).where(eq(hubPages.id, thisPage.id));
      }
    }

    await db.update(hubOrders).set({ progressStatus: "pending_final_review", status: "pending_final_review" }).where(eq(hubOrders.id, orderId));

    await notifyOwner({
      title: `✅ All Hub Pages Ready for Final Review — ${order.businessName || order.businessUrl}`,
      content: `Order #${orderId} for ${order.customerName || order.email} has completed all ${remaining.length + 1} page generation.\n\nReview and publish at: /admin/hub-orders/${orderId}`,
    });

  } catch (err) {
    console.error("[Hub] Remaining page generation failed:", err);
  }
}

async function generateAudiencePage(params: {
  businessName: string;
  businessUrl: string;
  businessType: string;
  audience: {
    name: string; slug: string; description: string; opportunity: string;
    urgency: string; estimatedValue: string; recommendedHeadline: string;
    painPoint: string; valueProposition: string;
  };
  brandData: BrandData;
  isFirstPage: boolean;
}): Promise<string> {
  const { businessName, businessUrl, businessType, audience, brandData, isFirstPage } = params;

  const prompt = `You are a world-class conversion copywriter and web designer. Generate a complete, premium HTML landing page.

BUSINESS: ${businessName}
WEBSITE: ${businessUrl}
BUSINESS TYPE: ${businessType}
TARGET AUDIENCE: ${audience.name}
AUDIENCE DESCRIPTION: ${audience.description}
OPPORTUNITY: ${audience.opportunity}
PAIN POINT: ${audience.painPoint}
VALUE PROPOSITION: ${audience.valueProposition}
RECOMMENDED HEADLINE: ${audience.recommendedHeadline}

BRAND IDENTITY (match exactly):
- Primary Color: ${brandData.primaryColor || "#1a1a2e"}
- Accent Color: ${brandData.accentColor || "#F97316"}
- Background: ${brandData.isDark ? "dark (#0d0d1a)" : "light (#ffffff)"}
- Text Color: ${brandData.textColor || "#111111"}
- Font Family: ${brandData.fontFamily || "Inter, sans-serif"}
- Logo URL: ${brandData.logoUrl || ""}
- Tagline: ${brandData.tagline || ""}

REQUIREMENTS — Build a LONG-FORM, HIGH-CONVERTING landing page with ALL of these sections:

1. STICKY NAVBAR: Logo (use logoUrl if available, else text), nav links (About, Services, Contact), phone CTA button in brand primary color
2. HERO SECTION: Asymmetric layout. Left: audience-specific headline (clamp 48px-72px, bold), pain-first subheadline, 3 trust chips, primary CTA button + secondary "See How It Works" link. Right: stat tiles grid (2x2) with specific numbers
3. PAIN POINTS SECTION: "What's Costing You Right Now?" — 4 pain point cards with icons, specific dollar amounts or time costs
4. SOLUTION SECTION: "How ${businessName} Solves This" — 3-column feature cards with hover effects, specific outcomes
5. SOCIAL PROOF: 3 detailed testimonials with name, company, specific results (dollar amounts, percentages, time saved)
6. ROI CALCULATOR: Interactive section "Calculate Your Revenue Potential" — sliders or input fields that show estimated ROI based on their inputs
7. HOW IT WORKS: 3-step numbered process with icons
8. RESULTS/STATS: Full-width dark section with 4 large stat numbers (e.g. "847% ROI", "$2.3M Recovered", "4.9★ Rating")
9. FAQ: 5 audience-specific questions with answers (accordion style)
10. FINAL CTA: Strong closing section with headline, subtext, primary CTA button, trust badges
11. FOOTER: Logo, tagline, links, contact info, copyright

DESIGN STANDARDS:
- Use Google Fonts: load ${brandData.fontFamily?.replace(/'|, sans-serif/g, "") || "Inter"} from CDN
- All colors must match the brand identity above
- Mobile-first responsive design
- Smooth hover effects on cards and buttons
- Gradient backgrounds on CTA sections using brand colors
- Box shadows for depth
- CSS animations: fade-in on scroll (use IntersectionObserver)
- NO placeholder images — use CSS gradients or SVG icons instead
- The page must feel premium, not generic

${isFirstPage ? `
SPECIAL INSTRUCTIONS FOR HOOK PAGE:
This is the FIRST page the customer sees. It must be exceptional.
- Make the headline extremely compelling and specific to ${audience.name}
- Include a ROI calculator that shows real numbers
- The testimonials must feel real and specific
- Add an urgency element (limited spots, time-sensitive offer)
- The CTA should say "Get My Free Revenue Page Audit" or similar low-friction offer
` : ""}

Return ONLY the complete HTML document starting with <!DOCTYPE html>. No markdown, no explanation.`;

  const response = await invokeLLM({
    messages: [
      { role: "system", content: "You are an expert web developer and conversion copywriter. Return only complete HTML, no markdown." },
      { role: "user", content: prompt },
    ],
  });

    const rawContent = response.choices?.[0]?.message?.content || "";
  const raw = typeof rawContent === "string" ? rawContent : "";
  const html = raw.replace(/^```html\n?/i, "").replace(/```\n?$/g, "").trim();
  return html || `<!DOCTYPE html><html><body><h1>${audience.name} — ${businessName}</h1><p>Page generation failed. Please regenerate.</p></body></html>`;
}

// ─── tRPC Router ──────────────────────────────────────────────────────────────

export const hubRouter = router({
  /** Step 1: Start a scan — creates a hubOrder and triggers background generation */
  startScan: publicProcedure
    .input(z.object({
      businessName: z.string().min(1),
      businessUrl: z.string().min(3),
      email: z.string().email(),
      industry: z.string().optional(),
      notes: z.string().optional(),
    }))
    .mutation(async ({ input }) => {
      const db = await getDb();
      if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR", message: "Database not available" });

      const normalizedUrl = input.businessUrl.startsWith("http") ? input.businessUrl : `https://${input.businessUrl}`;
      const slug = slugify(input.businessName) + "-" + Date.now().toString(36);

      await db.insert(hubOrders).values({
        customerName: input.businessName,
        email: input.email,
        businessUrl: normalizedUrl,
        businessName: input.businessName,
        businessSlug: slug,
        progressStatus: "paid",
        status: "paid",
        scanResultJson: JSON.stringify({ industry: input.industry, notes: input.notes }),
      });

      const [order] = await db.select().from(hubOrders).where(eq(hubOrders.businessSlug, slug)).limit(1);
      if (!order) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR", message: "Failed to create order" });

      // Trigger background generation (non-blocking)
      generateHubInBackground(order.id).catch(err => console.error("[Hub] Background error:", err));

      return { orderId: order.id, slug: order.businessSlug };
    }),

  /** Get order details + scan results */
  getOrder: publicProcedure
    .input(z.object({ orderId: z.number() }))
    .query(async ({ input }) => {
      const db = await getDb();
      if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR", message: "Database not available" });
      const [order] = await db.select().from(hubOrders).where(eq(hubOrders.id, input.orderId)).limit(1);
      if (!order) throw new TRPCError({ code: "NOT_FOUND", message: "Order not found" });
      return order;
    }),

  /** Get order by slug */
  getOrderBySlug: publicProcedure
    .input(z.object({ slug: z.string() }))
    .query(async ({ input }) => {
      const db = await getDb();
      if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR", message: "Database not available" });
      const [order] = await db.select().from(hubOrders).where(eq(hubOrders.businessSlug, input.slug)).limit(1);
      if (!order) throw new TRPCError({ code: "NOT_FOUND", message: "Order not found" });
      return order;
    }),

  /** Get pages for an order */
  getPages: publicProcedure
    .input(z.object({ orderId: z.number() }))
    .query(async ({ input }) => {
      const db = await getDb();
      if (!db) return [];
      return db.select().from(hubPages).where(eq(hubPages.orderId, input.orderId));
    }),

  /** Get a single page by id */
  getPage: publicProcedure
    .input(z.object({ pageId: z.number() }))
    .query(async ({ input }) => {
      const db = await getDb();
      if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR" });
      const [page] = await db.select().from(hubPages).where(eq(hubPages.id, input.pageId)).limit(1);
      if (!page) throw new TRPCError({ code: "NOT_FOUND" });
      return page;
    }),

  /** Get page by order slug + audience slug (for public hub viewer) */
  getPublicPage: publicProcedure
    .input(z.object({ orderSlug: z.string(), audienceSlug: z.string() }))
    .query(async ({ input }) => {
      const db = await getDb();
      if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR" });
      const [order] = await db.select().from(hubOrders).where(eq(hubOrders.businessSlug, input.orderSlug)).limit(1);
      if (!order || order.status !== "live") throw new TRPCError({ code: "NOT_FOUND", message: "Hub not found or not yet published" });
      const pages = await db.select().from(hubPages).where(eq(hubPages.orderId, order.id));
      const page = pages.find(p => p.audienceSlug === input.audienceSlug && p.status === "approved");
      if (!page) throw new TRPCError({ code: "NOT_FOUND" });
      return { page, order };
    }),

  /** Get public hub index (all approved pages) */
  getPublicHub: publicProcedure
    .input(z.object({ orderSlug: z.string() }))
    .query(async ({ input }) => {
      const db = await getDb();
      if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR" });
      const [order] = await db.select().from(hubOrders).where(eq(hubOrders.businessSlug, input.orderSlug)).limit(1);
      if (!order || order.status !== "live") throw new TRPCError({ code: "NOT_FOUND", message: "Hub not found or not yet published" });
      const pages = await db.select().from(hubPages).where(eq(hubPages.orderId, order.id));
      const approvedPages = pages.filter(p => p.status === "approved");
      return { order, pages: approvedPages };
    }),

  /** Save customer uploads/brand info */
  saveCustomerUploads: publicProcedure
    .input(z.object({
      orderId: z.number(),
      uploads: z.object({
        logoUrl: z.string().optional(),
        brandColors: z.string().optional(),
        images: z.array(z.string()).optional(),
        testimonials: z.array(z.string()).optional(),
        services: z.string().optional(),
        preferredCta: z.string().optional(),
        phone: z.string().optional(),
        email: z.string().optional(),
        calendarLink: z.string().optional(),
        offer: z.string().optional(),
        targetLocations: z.string().optional(),
        specialInstructions: z.string().optional(),
      }),
    }))
    .mutation(async ({ input }) => {
      const db = await getDb();
      if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR" });
      await db.update(hubOrders)
        .set({ customerUploadsJson: JSON.stringify(input.uploads) })
        .where(eq(hubOrders.id, input.orderId));
      return { success: true };
    }),

  /** Submit a change request */
  submitChangeRequest: publicProcedure
    .input(z.object({
      orderId: z.number(),
      type: z.string(),
      message: z.string(),
      pageSlug: z.string().optional(),
    }))
    .mutation(async ({ input }) => {
      const db = await getDb();
      if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR" });
      const [order] = await db.select().from(hubOrders).where(eq(hubOrders.id, input.orderId)).limit(1);
      if (!order) throw new TRPCError({ code: "NOT_FOUND" });
      const existing = order.changeRequestsJson ? JSON.parse(order.changeRequestsJson) : [];
      existing.push({ type: input.type, message: input.message, pageSlug: input.pageSlug, createdAt: new Date().toISOString() });
      await db.update(hubOrders).set({ changeRequestsJson: JSON.stringify(existing) }).where(eq(hubOrders.id, input.orderId));
      await notifyOwner({ title: `📝 Change Request — ${order.businessName}`, content: `${input.type}: ${input.message}` });
      return { success: true };
    }),

  // ─── Admin Procedures ────────────────────────────────────────────────────────

  /** List all orders (admin only) */
  listOrders: protectedProcedure
    .query(async ({ ctx }) => {
      if (ctx.user.role !== "admin") throw new TRPCError({ code: "FORBIDDEN" });
      const db = await getDb();
      if (!db) return [];
      const orders = await db.select().from(hubOrders);
      const pages = await db.select({ orderId: hubPages.orderId, status: hubPages.status }).from(hubPages);
      return orders.map(o => ({
        ...o,
        pageCount: pages.filter(p => p.orderId === o.id).length,
        approvedCount: pages.filter(p => p.orderId === o.id && p.status === "approved").length,
      }));
    }),

  /** Get full order detail with all pages (admin only) */
  getOrderAdmin: protectedProcedure
    .input(z.object({ orderId: z.number() }))
    .query(async ({ ctx, input }) => {
      if (ctx.user.role !== "admin") throw new TRPCError({ code: "FORBIDDEN" });
      const db = await getDb();
      if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR" });
      const [order] = await db.select().from(hubOrders).where(eq(hubOrders.id, input.orderId)).limit(1);
      if (!order) throw new TRPCError({ code: "NOT_FOUND" });
      const pages = await db.select().from(hubPages).where(eq(hubPages.orderId, input.orderId));
      return { order, pages };
    }),

  /** Approve a single page (admin only) */
  approvePage: protectedProcedure
    .input(z.object({ pageId: z.number(), adminNotes: z.string().optional() }))
    .mutation(async ({ ctx, input }) => {
      if (ctx.user.role !== "admin") throw new TRPCError({ code: "FORBIDDEN" });
      const db = await getDb();
      if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR" });
      await db.update(hubPages).set({ status: "approved", adminNotes: input.adminNotes, approvedAt: new Date() }).where(eq(hubPages.id, input.pageId));

      // Check if this was Page 1 — if so, trigger remaining pages
      const [page] = await db.select().from(hubPages).where(eq(hubPages.id, input.pageId)).limit(1);
      if (page?.pageNumber === 1) {
        const [order] = await db.select().from(hubOrders).where(eq(hubOrders.id, page.orderId)).limit(1);
        if (order?.progressStatus === "pending_page1_review") {
          await db.update(hubOrders).set({ page1ApprovedAt: new Date() }).where(eq(hubOrders.id, page.orderId));
          // Trigger remaining pages generation
          generateRemainingPages(page.orderId).catch(err => console.error("[Hub] Remaining pages error:", err));
        }
      }
      return { success: true };
    }),

  /** Reject a single page (admin only) */
  rejectPage: protectedProcedure
    .input(z.object({ pageId: z.number(), adminNotes: z.string() }))
    .mutation(async ({ ctx, input }) => {
      if (ctx.user.role !== "admin") throw new TRPCError({ code: "FORBIDDEN" });
      const db = await getDb();
      if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR" });
      await db.update(hubPages).set({ status: "rejected", adminNotes: input.adminNotes }).where(eq(hubPages.id, input.pageId));
      return { success: true };
    }),

  /** Update page HTML (admin inline editor) */
  updatePageHtml: protectedProcedure
    .input(z.object({ pageId: z.number(), html: z.string() }))
    .mutation(async ({ ctx, input }) => {
      if (ctx.user.role !== "admin") throw new TRPCError({ code: "FORBIDDEN" });
      const db = await getDb();
      if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR" });
      await db.update(hubPages).set({ pageHtml: input.html }).where(eq(hubPages.id, input.pageId));
      return { success: true };
    }),

  /** Regenerate a single page (admin only) */
  regeneratePage: protectedProcedure
    .input(z.object({ pageId: z.number() }))
    .mutation(async ({ ctx, input }) => {
      if (ctx.user.role !== "admin") throw new TRPCError({ code: "FORBIDDEN" });
      const db = await getDb();
      if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR" });
      const [page] = await db.select().from(hubPages).where(eq(hubPages.id, input.pageId)).limit(1);
      if (!page) throw new TRPCError({ code: "NOT_FOUND" });
      const [order] = await db.select().from(hubOrders).where(eq(hubOrders.id, page.orderId)).limit(1);
      if (!order) throw new TRPCError({ code: "NOT_FOUND" });

      await db.update(hubPages).set({ status: "generating" }).where(eq(hubPages.id, input.pageId));

      const brandData: BrandData = order.brandDataJson ? JSON.parse(order.brandDataJson) : {};
      const scanResult: { businessType: string; audiences: Array<{ name: string; slug: string; description: string; opportunity: string; urgency: string; estimatedValue: string; recommendedHeadline: string; painPoint: string; valueProposition: string }> } = order.scanResultJson ? JSON.parse(order.scanResultJson) : {};
      const audience = scanResult.audiences?.find(a => a.slug === page.audienceSlug) || { name: page.audienceName, slug: page.audienceSlug, description: "", opportunity: "", urgency: "high", estimatedValue: "", recommendedHeadline: "", painPoint: "", valueProposition: "" };

      const html = await generateAudiencePage({
        businessName: order.businessName || "Your Business",
        businessUrl: order.businessUrl,
        businessType: scanResult.businessType || "Business",
        audience,
        brandData,
        isFirstPage: page.pageNumber === 1,
      });

      await db.update(hubPages).set({ pageHtml: html, status: "draft" }).where(eq(hubPages.id, input.pageId));
      return { success: true };
    }),

  /** Publish hub — approve all pages and set order to live (admin only) */
  publishHub: protectedProcedure
    .input(z.object({ orderId: z.number() }))
    .mutation(async ({ ctx, input }) => {
      if (ctx.user.role !== "admin") throw new TRPCError({ code: "FORBIDDEN" });
      const db = await getDb();
      if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR" });

      // Approve all draft pages
      const pages = await db.select().from(hubPages).where(eq(hubPages.orderId, input.orderId));
      for (const page of pages) {
        if (page.status === "draft") {
          await db.update(hubPages).set({ status: "approved", approvedAt: new Date() }).where(eq(hubPages.id, page.id));
        }
      }

      await db.update(hubOrders).set({
        status: "live",
        progressStatus: "live",
        approvedAt: new Date(),
        deliveredAt: new Date(),
      }).where(eq(hubOrders.id, input.orderId));

      const [order] = await db.select().from(hubOrders).where(eq(hubOrders.id, input.orderId)).limit(1);
      return { success: true, slug: order?.businessSlug };
    }),

  /** Create Stripe checkout session for hub order */
  createCheckout: publicProcedure
    .input(z.object({ orderId: z.number() }))
    .mutation(async ({ ctx, input }) => {
      const db = await getDb();
      if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR" });
      const [order] = await db.select().from(hubOrders).where(eq(hubOrders.id, input.orderId)).limit(1);
      if (!order) throw new TRPCError({ code: "NOT_FOUND", message: "Order not found" });

      const stripe = getStripe();
      const origin = (ctx.req as { headers: Record<string, string> }).headers.origin || "https://hawkai-dojsz6on.manus.space";
      const referralMetadata = extractReferralMetadataFromReq(ctx.req as any);

      const session = await stripe.checkout.sessions.create({
        mode: "subscription",
        customer_email: order.email,
        line_items: [
          {
            price_data: {
              currency: "usd",
              product_data: { name: "Revenue Page Hub — Setup Fee", description: `One-time setup: ${order.businessName || order.businessUrl}` },
              unit_amount: 99500,
              recurring: { interval: "month", interval_count: 1 },
            },
            quantity: 1,
          },
          {
            price_data: {
              currency: "usd",
              product_data: { name: "Revenue Page Hub — Monthly Hosting", description: "18 audience landing pages, hosted and maintained" },
              unit_amount: 19900,
              recurring: { interval: "month" },
            },
            quantity: 1,
          },
        ],
        allow_promotion_codes: true,
        client_reference_id: input.orderId.toString(),
        metadata: {
          order_id: input.orderId.toString(),
          business_url: order.businessUrl,
          business_name: order.businessName || "",
          customer_email: order.email,
          product: "revenue_page_hub",
          ...referralMetadata,
        },
        success_url: `${origin}/hub-demo/confirmation/${input.orderId}?session_id={CHECKOUT_SESSION_ID}`,
        cancel_url: `${origin}/hub-demo/checkout/${input.orderId}`,
      });

      return { checkoutUrl: session.url! };
    }),

  /** Update admin notes on an order */
  updateAdminNotes: protectedProcedure
    .input(z.object({ orderId: z.number(), notes: z.string() }))
    .mutation(async ({ ctx, input }) => {
      if (ctx.user.role !== "admin") throw new TRPCError({ code: "FORBIDDEN" });
      const db = await getDb();
      if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR" });
      await db.update(hubOrders).set({ adminNotes: input.notes }).where(eq(hubOrders.id, input.orderId));
      return { success: true };
    }),
});
