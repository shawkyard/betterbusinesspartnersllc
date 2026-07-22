import { z } from "zod";
import { publicProcedure, router } from "../_core/trpc";
import { invokeLLM } from "../_core/llm";
import { getDb } from "../db";
import { samplePages } from "../../drizzle/schema";
import { eq } from "drizzle-orm";
import { notifyOwner } from "../_core/notification";

function slugify(str: string): string {
  return str
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 80);
}
function randomSuffix(): string {
  return Math.random().toString(36).slice(2, 8);
}

export const samplePageRouter = router({
  // Step 1: Create a pending record and return slug immediately (< 1 second)
  // HTML generation happens in background — client polls getStatus to check progress
  generate: publicProcedure
    .input(
      z.object({
        businessUrl: z.string().min(3),
        businessName: z.string(),
        businessType: z.string(),
        email: z.string().email(),
        topAudience: z.object({
          name: z.string(),
          description: z.string(),
          estimatedMarketSize: z.string().optional(),
          whyTheyBuy: z.string().optional(),
          painPoints: z.array(z.string()).optional(),
          howServed: z.string().optional(),
        }),
        allAudiences: z.array(z.string()).optional(),
        primaryColor: z.string().optional().default("#F97316"),
        brandData: z.object({
          primaryColor: z.string(),
          accentColor: z.string(),
          backgroundColor: z.string(),
          textColor: z.string(),
          fontFamily: z.string(),
          logoUrl: z.string(),
          tagline: z.string(),
        }).optional(),
      })
    )
    .mutation(async ({ input }) => {
      const db = await getDb();
      if (!db) throw new Error("Database unavailable");
      const rawUrl = input.businessUrl;
      const businessUrl = rawUrl.startsWith('http') ? rawUrl : `https://${rawUrl}`;
      const { businessName, businessType, email, topAudience, allAudiences, primaryColor, brandData } = input;

      // Generate unique slug immediately
      const baseSlug = slugify(`${businessName}-${topAudience.name}`);
      const pageSlug = `${baseSlug}-${randomSuffix()}`;

      // Insert a "pending" record right away — this returns in < 1 second
      await db.insert(samplePages).values({
        pageSlug,
        businessName,
        businessUrl,
        businessType,
        targetAudience: topAudience.name,
        audienceDescription: topAudience.description,
        primaryColor,
        status: "pending",
        pageHtml: null,
        seoData: null,
        siteStrategy: null,
        campaignStrategy: null,
        email,
        viewCount: 0,
      });

      // Notify owner (non-blocking)
      notifyOwner({
        title: `🎯 New Sample Page Request — ${businessName}`,
        content: `${email} requested a free sample page for "${topAudience.name}".\nBusiness: ${businessName}\nURL: ${businessUrl}\nPage: /sample-page/${pageSlug}`,
      }).catch(() => {});

      // Fire-and-forget: generate HTML + SEO in background
      generatePageInBackground({
        pageSlug, businessName, businessUrl, businessType,
        topAudience, allAudiences, primaryColor, brandData, db,
      }).catch((err) => {
        console.error("[samplePage] Background generation failed:", err);
        // Mark as error in DB
        db.update(samplePages)
          .set({ status: "error" })
          .where(eq(samplePages.pageSlug, pageSlug))
          .catch(() => {});
      });

      // Return slug immediately — client will poll getStatus
      return { pageSlug };
    }),

  // Step 2: Poll this to check generation status
  getStatus: publicProcedure
    .input(z.object({ slug: z.string() }))
    .query(async ({ input }) => {
      const db = await getDb();
      if (!db) throw new Error("Database unavailable");
      const rows = await db
        .select({
          status: samplePages.status,
          pageSlug: samplePages.pageSlug,
          businessName: samplePages.businessName,
          targetAudience: samplePages.targetAudience,
        })
        .from(samplePages)
        .where(eq(samplePages.pageSlug, input.slug))
        .limit(1);
      if (!rows.length) return null;
      return rows[0];
    }),

  // Get a sample page by slug (public) — only returns when status is "done"
  getBySlug: publicProcedure
    .input(z.object({ slug: z.string() }))
    .query(async ({ input }) => {
      const db = await getDb();
      if (!db) throw new Error("Database unavailable");
      const rows = await db
        .select()
        .from(samplePages)
        .where(eq(samplePages.pageSlug, input.slug))
        .limit(1);
      if (!rows.length) return null;
      const page = rows[0];
      // Increment view count only when page is done
      if (page.status === "done") {
        await db
          .update(samplePages)
          .set({ viewCount: page.viewCount + 1 })
          .where(eq(samplePages.pageSlug, input.slug));
      }
      return {
        ...page,
        seoData: page.seoData ? JSON.parse(page.seoData) : null,
        siteStrategy: page.siteStrategy ? JSON.parse(page.siteStrategy) : null,
        campaignStrategy: page.campaignStrategy ? JSON.parse(page.campaignStrategy) : null,
      };
    }),
});

interface BrandData {
  primaryColor: string;
  accentColor: string;
  backgroundColor: string;
  textColor: string;
  fontFamily: string;
  logoUrl: string;
  tagline: string;
}

// ── Background: generate HTML page + SEO data + strategy ──────────────────────
async function generatePageInBackground({
  pageSlug, businessName, businessUrl, businessType,
  topAudience, allAudiences, primaryColor, brandData, db,
}: {
  pageSlug: string;
  businessName: string;
  businessUrl: string;
  businessType: string;
  topAudience: { name: string; description: string; estimatedMarketSize?: string; whyTheyBuy?: string; painPoints?: string[]; howServed?: string };
  allAudiences?: string[];
  primaryColor: string;
  brandData?: BrandData;
  db: Awaited<ReturnType<typeof getDb>>;
}) {
  if (!db) return;

  // Mark as "generating"
  await db.update(samplePages)
    .set({ status: "generating" })
    .where(eq(samplePages.pageSlug, pageSlug));

  // Resolve effective brand colors — use extracted brand data if available
  const effectivePrimary = brandData?.primaryColor || primaryColor;
  const effectiveAccent = brandData?.accentColor || primaryColor;
  const effectiveBg = brandData?.backgroundColor || "#ffffff";
  const effectiveText = brandData?.textColor || "#111111";
  const effectiveFont = brandData?.fontFamily || "'Inter', sans-serif";
  const effectiveLogo = brandData?.logoUrl || "";
  const isDark = effectiveBg === "#0d0d1a" || effectiveBg.startsWith("#0") || effectiveBg.startsWith("#1");

  const brandSection = brandData ? `
BRAND IDENTITY (MUST match exactly — this page should feel like it belongs to ${businessName}'s brand family):
- Primary Color: ${effectivePrimary} (use for main CTAs, headings, highlights)
- Accent Color: ${effectiveAccent} (use for hover states, secondary elements)
- Background: ${effectiveBg} (${isDark ? 'DARK theme — use dark backgrounds throughout' : 'LIGHT theme — use light/white backgrounds'})
- Text Color: ${effectiveText}
- Font Family: ${effectiveFont} (load from Google Fonts if needed)
${effectiveLogo ? `- Logo URL: ${effectiveLogo} (use this as the logo in the navbar and footer)` : ''}
` : `
Brand Color: ${primaryColor}
`;

  // Step A: Generate HTML page
  const htmlResponse = await invokeLLM({
    messages: [
      {
        role: "system",
        content: `You are an elite web designer and conversion copywriter specializing in audience-specific landing pages that generate leads. You create visually stunning, emotionally resonant pages that speak directly to one specific customer type. Return ONLY valid JSON with a single "pageHtml" field containing the complete self-contained HTML. No markdown, no code blocks, no explanation.`,
      },
      {
        role: "user",
        content: `Create a complete, self-contained HTML landing page for this business targeting a specific audience:

Business: ${businessName}
Website: ${businessUrl}
Industry: ${businessType}
Target Audience: ${topAudience.name}
Audience Description: ${topAudience.description}
${topAudience.painPoints ? `Key Pain Points: ${topAudience.painPoints.join(', ')}` : ''}
${topAudience.whyTheyBuy ? `Why They Buy: ${topAudience.whyTheyBuy}` : ''}
${topAudience.estimatedMarketSize ? `Market Size: ${topAudience.estimatedMarketSize}` : ''}
${brandSection}

BUILD EXACTLY THESE 7 SECTIONS in order:

1. STICKY NAVBAR
   - ${effectiveLogo ? `Logo: <img src="${effectiveLogo}" alt="${businessName}" style="height:40px">` : `Business name "${businessName}" in bold`}
   - Phone number (make up a realistic local number)
   - Primary CTA button in ${effectivePrimary}: "Get a Free Consultation"
   - Thin top banner: "This sample page was built for ${businessName} by Better Business Partners LLC"

2. EMOTIONAL HERO (full-bleed, cinematic)
   - Audience-specific headline: Start with their pain or desired outcome — NOT the business name. E.g. "Finally, a [Service] Company That Actually Understands [Audience Type]"
   - Subheadline: 2 sentences explaining exactly what ${businessName} does for this specific audience
   - 2 large CTA buttons: primary (${effectivePrimary}) + secondary (ghost/outline)
   - 3 trust badges: years in business, number of clients, satisfaction guarantee
   - Background: ${isDark ? 'dark gradient' : 'clean white or very light gray with a subtle pattern or gradient'}
   - CSS fade-in animation on load

3. PAIN CARDS — "Does This Sound Familiar?"
   - Section label: "— THE CHALLENGE —" in uppercase small text, ${effectivePrimary}
   - Heading: "Does This Sound Familiar?"
   - 3 pain point cards in a grid — each with an icon emoji, bold pain title, and 2-sentence description of the frustration this audience feels
   - Cards should feel empathetic, not salesy

4. OUTCOMES — "Here's What Changes When You Work With Us"
   - Section label: "— THE TRANSFORMATION —"
   - Heading: "Here's What Changes"
   - 3 before/after outcome pairs — show the before state (pain) and after state (result)
   - Use a visual split or arrow between before and after
   - Include 3 real-looking stats relevant to ${businessType} (e.g. "87% of clients see results in 30 days")

5. HOW IT WORKS — 3 numbered steps
   - Section label: "— THE PROCESS —"
   - Heading: "How It Works"
   - 3 numbered steps (01, 02, 03) with large ghost numbers in background
   - Each step: bold title + 2-sentence description specific to ${topAudience.name}
   - Clean, minimal design

6. ROI / TRUST SECTION
   - 3 testimonials from realistic clients who match the ${topAudience.name} audience — include full name, company/title, specific result achieved
   - Large quotation mark visual element
   - Star ratings (5 stars)
   - 1 ROI calculation box: "If we help you get just [X] new clients per month, that's $[Y]/year in new revenue" — make realistic numbers for ${businessType}

7. LEAD CAPTURE CTA
   - Heading: "Ready to [Audience-Specific Outcome]?"
   - Subheadline: "Schedule a free 30-minute consultation — no obligation"
   - Form fields: First Name, Last Name, Phone, Email, "What's your biggest challenge right now?" (textarea)
   - Submit button in ${effectivePrimary}: "Book My Free Consultation"
   - Trust chips below form: "No spam", "Response within 24 hours", "100% confidential"
   - Footer: ${businessName} · Phone · Email · "Built by Better Business Partners LLC"

DESIGN REQUIREMENTS:
- Font: ${effectiveFont} (import from Google Fonts at top of <head>)
- Primary color: ${effectivePrimary} — use for all CTAs, section labels, accents, borders
- Background: ${effectiveBg} — ${isDark ? 'DARK theme: dark backgrounds (#0d0d1a, #111827), white text, orange accents' : 'LIGHT theme: white/light gray backgrounds, dark text (#111827), colored accents'}
- Text: ${effectiveText}
- Section padding: 80px top/bottom, 24px sides
- Cards: border-radius 16px, subtle box-shadow, hover lift effect (transform: translateY(-4px))
- Buttons: border-radius 10px, font-weight 700, box-shadow with primary color
- Fully responsive with mobile breakpoints at 768px
- CSS animations: fade-in on hero, stagger on cards, smooth hover transitions
- This page should look like it cost $5,000 to build and belongs to ${businessName}'s brand family
- NO generic stock-photo placeholders — use CSS gradients and icons instead

Return JSON: {"pageHtml": "...complete self-contained HTML here..."}`,
      },
    ],
    response_format: {
      type: "json_schema",
      json_schema: {
        name: "page_html_only",
        strict: false,
        schema: {
          type: "object",
          properties: {
            pageHtml: { type: "string" },
          },
          required: ["pageHtml"],
          additionalProperties: false,
        },
      },
    },
  });

  let pageHtml: string;
  const raw = htmlResponse.choices[0].message.content;
  const parsed = typeof raw === "string" ? JSON.parse(raw) : raw;
  pageHtml = parsed.pageHtml;
  if (!pageHtml || pageHtml.length < 200) throw new Error("Empty HTML response from LLM");

  // Save HTML and mark done (SEO will be added in next step)
  await db.update(samplePages)
    .set({ pageHtml, status: "done" })
    .where(eq(samplePages.pageSlug, pageSlug));

  // Step B: Generate SEO + strategy in background (non-blocking from user's perspective)
  generateSeoAndStrategy({
    pageSlug, businessName, businessUrl, businessType,
    topAudience, allAudiences, primaryColor, db,
  }).catch(() => {});
}

// ── Background: generate SEO data + site strategy + campaign strategy ─────────
async function generateSeoAndStrategy({
  pageSlug, businessName, businessUrl, businessType,
  topAudience, allAudiences, primaryColor, db,
}: {
  pageSlug: string;
  businessName: string;
  businessUrl: string;
  businessType: string;
  topAudience: { name: string; description: string; estimatedMarketSize?: string; whyTheyBuy?: string; painPoints?: string[]; howServed?: string };
  allAudiences?: string[];
  primaryColor: string;
  db: Awaited<ReturnType<typeof getDb>>;
}) {
  if (!db) return;
  try {
    const response = await invokeLLM({
      messages: [
        {
          role: "system",
          content: `You are an SEO expert and digital marketing strategist. Return structured JSON only.`,
        },
        {
          role: "user",
          content: `Create SEO data, site strategy, and campaign strategy for this business:

Business: ${businessName}
Website: ${businessUrl}
Industry: ${businessType}
Target Audience: ${topAudience.name}
Audience Description: ${topAudience.description}
All missed audiences (${allAudiences?.length || 0} total): ${(allAudiences || []).slice(0, 8).join(", ")}

Return JSON:
{
  "seoData": {
    "pageTitle": "SEO title under 60 chars",
    "metaDescription": "Meta description under 160 chars",
    "h1Tag": "Main H1 heading",
    "h2Tags": ["3-5 H2 subheadings"],
    "keywords": ["8-10 target keywords"],
    "openGraphTitle": "OG title",
    "openGraphDescription": "OG description",
    "schemaMarkup": "JSON-LD LocalBusiness schema as a string",
    "canonicalUrl": "https://yourdomain.com/audience-slug",
    "googleSubmissionSteps": ["Step 1", "Step 2", "Step 3", "Step 4", "Step 5"],
    "socialSharingTips": ["Tip 1", "Tip 2", "Tip 3"]
  },
  "siteStrategy": {
    "headline": "Your site needs 20-30 pages to dominate your market",
    "explanation": "2-3 sentence plain-English explanation",
    "pages": [
      {"pageNumber": 1, "pageName": "Homepage", "purpose": "Main entry", "targetAudience": "All visitors", "estimatedMonthlyLeads": "5-10"}
    ],
    "totalPages": 24,
    "revenueImpact": "Revenue impact statement"
  },
  "campaignStrategy": {
    "headline": "Send the right message to the right person",
    "explanation": "Plain-English explanation of audience segmentation",
    "segments": [
      {"audienceName": "${topAudience.name}", "emailSubjectLine": "Subject line", "landingPageUrl": "/slug", "expectedConversionRate": "3-5%", "keyMessage": "Key message"}
    ],
    "campaignTip": "Practical tip"
  }
}`,
        },
      ],
      response_format: {
        type: "json_schema",
        json_schema: {
          name: "seo_strategy_package",
          strict: false,
          schema: {
            type: "object",
            properties: {
              seoData: { type: "object" },
              siteStrategy: { type: "object" },
              campaignStrategy: { type: "object" },
            },
            required: ["seoData", "siteStrategy", "campaignStrategy"],
            additionalProperties: false,
          },
        },
      },
    });

    const raw = response.choices[0].message.content;
    const parsed = typeof raw === "string" ? JSON.parse(raw) : raw;

    await db
      .update(samplePages)
      .set({
        seoData: JSON.stringify(parsed.seoData),
        siteStrategy: JSON.stringify(parsed.siteStrategy),
        campaignStrategy: JSON.stringify(parsed.campaignStrategy),
      })
      .where(eq(samplePages.pageSlug, pageSlug));
  } catch (err) {
    console.error("[samplePage] Background SEO/strategy generation failed:", err);
  }
}
