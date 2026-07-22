import { z } from "zod";
import { publicProcedure, router } from "../_core/trpc";
import { invokeLLM } from "../_core/llm";
import { getDb } from "../db";
import { websiteBuilds } from "../../drizzle/schema";
import Stripe from "stripe";
import { ENV } from "../_core/env";
import { extractReferralMetadataFromReq } from "../_core/referralAttribution";

function getStripe() {
  if (!ENV.stripeSecretKey) throw new Error("Stripe not configured");
  return new Stripe(ENV.stripeSecretKey, { apiVersion: "2026-04-22.dahlia" });
}

// ─── Input Schema ─────────────────────────────────────────────────────────────

const generateInput = z.object({
  buildType: z.string(),
  workMode: z.enum(["personal", "work"]),
  experienceLevel: z.enum(["beginner", "intermediate", "expert"]),
  workContext: z.object({
    jobTitle: z.string().optional(),
    jobDescription: z.string().optional(),
    targetAudience: z.string().optional(),
  }),
  brand: z.object({
    companyName: z.string().optional(),
    tagline: z.string().optional(),
    primaryColor: z.string().optional(),
    logoUrl: z.string().optional(),
    emulateUrl: z.string().optional(),
  }),
  icp: z.object({
    avatar: z.string().optional(),
    painPoints: z.string().optional(),
    triggers: z.string().optional(),
    objections: z.string().optional(),
    dreamOutcome: z.string().optional(),
  }),
  tam: z.object({
    marketSize: z.string().optional(),
    segment: z.string().optional(),
    geography: z.string().optional(),
    addressablePct: z.string().optional(),
  }),
  answers: z.record(z.string(), z.string()),
  output: z.object({
    pageCount: z.number(),
    pageLength: z.enum(["short", "medium", "long", "epic"]),
    tone: z.string(),
    includeImages: z.boolean(),
    imageStyle: z.string(),
    includeVideo: z.boolean(),
    videoUrl: z.string().optional(),
    includeChatbot: z.boolean(),
    includeROICalc: z.boolean(),
    includeAnimations: z.boolean(),
    logoPlacement: z.string(),
  }),
  rawPrompt: z.string().optional(),
});

// ─── Prompt Builder ───────────────────────────────────────────────────────────

function buildSystemPrompt(input: z.infer<typeof generateInput>): string {
  const { buildType, workMode, experienceLevel, workContext, brand, icp, tam, answers, output, rawPrompt } = input;

  const pageLengthMap = {
    short: "a concise, scroll-stopping single-screen page (3-4 sections)",
    medium: "a standard marketing page (5-7 sections)",
    long: "a comprehensive deep-dive sales page (8-12 sections)",
    epic: "an exhaustive, everything-included page (12+ sections, maximum detail)",
  };

  const toneMap: Record<string, string> = {
    professional: "polished, credible, authoritative — corporate but not cold",
    friendly: "warm, approachable, conversational — like a trusted advisor",
    bold: "direct, punchy, high-energy — no fluff, every word earns its place",
    luxury: "premium, exclusive, sophisticated — aspirational language",
    playful: "fun, creative, personality-forward — memorable and distinctive",
    technical: "data-driven, precise, expert-level — for sophisticated buyers",
  };

  const workCtx = workMode === "work" && workContext.jobTitle
    ? `\n\nWORK CONTEXT: This page is being built by a ${workContext.jobTitle}${workContext.jobDescription ? ` whose role is: ${workContext.jobDescription}` : ""}. They are targeting: ${workContext.targetAudience || "their defined audience"}.`
    : "";

  const brandCtx = `
BRAND:
- Company: ${brand.companyName || "the client's company"}
- Tagline: ${brand.tagline || "to be generated"}
- Primary Color: ${brand.primaryColor || "#6366f1"}
- Logo: ${brand.logoUrl ? `<img src="${brand.logoUrl}" alt="logo" style="height:48px">` : "use company initials as text logo"}
${brand.emulateUrl ? `- Design inspiration: emulate the visual style, layout approach, and UX patterns of ${brand.emulateUrl} (NOT the content)` : ""}`;

  const icpCtx = icp.avatar || icp.painPoints ? `
IDEAL CUSTOMER PROFILE (ICP):
- Avatar: ${icp.avatar || "not specified"}
- Pain Points: ${icp.painPoints || "not specified"}
- Buying Triggers: ${icp.triggers || "not specified"}
- Objections to overcome: ${icp.objections || "not specified"}
- Dream Outcome: ${icp.dreamOutcome || "not specified"}` : "";

  const tamCtx = tam.marketSize ? `
TOTAL ADDRESSABLE MARKET (TAM):
- Market Size: ${tam.marketSize}
- Target Segment: ${tam.segment || "not specified"}
- Geography: ${tam.geography || "not specified"}
- Addressable %: ${tam.addressablePct || "not specified"}` : "";

  const answersCtx = Object.keys(answers).length > 0
    ? `\nSPECIFIC ANSWERS:\n${Object.entries(answers).map(([k, v]) => `- ${k}: ${v}`).join("\n")}`
    : "";

  const outputDirectives = `
OUTPUT REQUIREMENTS:
- Page length: ${pageLengthMap[output.pageLength]}
- Tone: ${toneMap[output.tone] || output.tone}
- Images: ${output.includeImages ? `YES — use Unsplash URLs for ${output.imageStyle} style images (format: https://images.unsplash.com/photo-[id]?w=1200&q=80)` : "NO — use CSS gradients and shapes instead of images"}
- Video: ${output.includeVideo ? `YES — ${output.videoUrl ? `embed this video: ${output.videoUrl}` : "include a video placeholder section with play button"}` : "NO"}
- AI Chatbot: ${output.includeChatbot ? "YES — include a floating chat widget in the bottom-right corner with a pulsing button" : "NO"}
- ROI Calculator: ${output.includeROICalc ? "YES — include an interactive JavaScript ROI/savings calculator section" : "NO"}
- Animations: ${output.includeAnimations ? "YES — add CSS scroll animations, fade-in effects, counter animations, and micro-interactions" : "NO — static page only"}
- Logo placement: ${output.logoPlacement}`;

  const typeInstructions = getTypeInstructions(buildType, experienceLevel);

  if (rawPrompt && experienceLevel === "expert") {
    return `You are an elite web designer and copywriter. Generate a complete, production-ready HTML page.

EXPERT OVERRIDE PROMPT:
${rawPrompt}
${brandCtx}${icpCtx}${tamCtx}${workCtx}${outputDirectives}

TECHNICAL REQUIREMENTS:
${technicalRequirements(brand.primaryColor || "#6366f1", output)}`;
  }

  return `You are an elite web designer and copywriter specializing in high-converting ${buildType} pages. Generate a complete, production-ready HTML page.

PAGE TYPE: ${buildType}
${typeInstructions}
${brandCtx}${icpCtx}${tamCtx}${workCtx}${answersCtx}${outputDirectives}

TECHNICAL REQUIREMENTS:
${technicalRequirements(brand.primaryColor || "#6366f1", output)}`;
}

function getTypeInstructions(buildType: string, level: string): string {
  const instructions: Record<string, string> = {
    "new-website": "Build a full business website homepage with: hero, services, about, social proof, and contact sections. Make it feel like a premium custom-built site.",
    "emulate": "Emulate the visual design language, layout structure, and UX patterns of the reference site. Apply the client's brand identity throughout.",
    "landing-page": "Build a high-converting single-offer landing page. Above the fold must be irresistible. Use the PAS (Problem-Agitate-Solution) framework. One CTA repeated 3 times.",
    "sales-funnel": "Build a multi-stage sales funnel page. Include: hook, story, offer reveal, value stacking, price anchoring, guarantee, urgency, and multiple CTAs.",
    "lead-magnet": "Build a lead capture page. Focus on the value of the free offer. Use benefit bullets, social proof, and a simple opt-in form. Minimize friction.",
    "webinar-page": "Build a webinar registration page. Include: compelling headline, speaker credibility, what they'll learn, date/time, and registration form.",
    "case-study": "Build a compelling case study page. Use the before/after/results framework. Include specific numbers, client quotes, and a CTA to get similar results.",
    "pricing-page": "Build a pricing/offer page. Use value-first presentation, feature comparison, guarantee, FAQ, and strong CTA. Make the price feel like a bargain.",
    "agency-page": "Build an agency services page. Position the agency as the obvious expert choice. Include services, process, results, team credibility, and discovery CTA.",
    "personal-brand": "Build a personal brand page. Lead with authority and story. Include: hero with photo placeholder, expertise, who you help, framework, proof, and booking CTA.",
    "product-launch": "Build a product launch page. Create excitement and urgency. Include: countdown timer, feature reveals, early-bird offer, waitlist form, and FAQ.",
    "booking-page": "Build an appointment booking page. Reduce friction to zero. Include: what the call is about, who should book, what happens next, and prominent Calendly-style embed placeholder.",
    "email-sequence": "Build a visual email sequence preview page showing each email in the sequence with subject lines, preview text, and key copy blocks.",
    "ad-copy": "Build an ad copy showcase page with multiple ad variations (headline + body + CTA) formatted for the specified platform, with performance notes.",
    "retargeting": "Build a retargeting landing page. Acknowledge they've been here before. Address their specific objection. Make a compelling reason-to-return offer.",
    "seo-hub": "Build an SEO content hub page with pillar content, cluster topic links, internal linking structure, and schema markup suggestions.",
    "social-proof": "Build a social proof wall page with testimonials, case study snippets, logos, ratings, and trust badges — all formatted for maximum credibility.",
    "comparison": "Build a comparison page. Position the brand favorably vs competitors. Use a feature comparison table, honest pros/cons, and clear recommendation.",
    "flash-sale": "Build a flash sale page with countdown timer, urgency copy, crossed-out original price, and high-contrast CTA buttons.",
    "contest": "Build a contest/giveaway page. Make the prize irresistible. Include entry mechanics, rules, social sharing incentives, and entry form.",
    "referral": "Build a referral program page. Explain the reward clearly. Show how it works in 3 steps. Include referral link generator placeholder.",
    "seasonal": "Build a seasonal campaign page. Tie the offer to the season/holiday. Create urgency with deadline. Include themed design elements.",
    "coupon": "Build a coupon/offer page. Present the discount as valuable, not desperate. Include terms, expiry, and clear redemption instructions.",
    "saas-landing": "Build a SaaS landing page. Lead with the outcome, not features. Include: hero with product screenshot placeholder, feature benefits, social proof, pricing preview, and free trial CTA.",
    "app-preview": "Build an app store-style preview page with screenshots placeholders, feature highlights, ratings, and download CTAs.",
    "feature-announcement": "Build a feature announcement page. Create excitement. Show before/after, use cases, and how to access the new feature.",
    "changelog": "Build a changelog/release notes page. Make updates feel like exciting news, not boring documentation. Include version history and upgrade CTAs.",
    "beta-signup": "Build a beta signup page. Create exclusivity. Explain what beta users get, what's expected of them, and a simple application form.",
  };
  return instructions[buildType] || "Build a high-quality, conversion-focused page tailored to the specified purpose.";
}

function technicalRequirements(primaryColor: string, output: z.infer<typeof generateInput>["output"]): string {
  return `
- Return ONLY valid, complete HTML — no markdown, no code blocks, no explanations
- Use Google Fonts: Inter (body) and Plus Jakarta Sans (headings) via CDN link in <head>
- All CSS must be inline in a <style> tag in <head> — no external CSS files
- Primary brand color: ${primaryColor} — use throughout for CTAs, accents, highlights
- Mobile-first responsive design using CSS media queries
- Sticky navigation bar with logo, nav links, and CTA button
- Hero section must be above the fold with compelling headline, subheadline, and CTA
- Include a lead capture form (name, email, phone, message) in at least one section
- Footer with company name, links, and copyright
- All buttons must have hover effects
- Use semantic HTML5 elements (header, main, section, footer, article)
- No placeholder text like "Lorem ipsum" — all copy must be real, compelling, and specific
- Images: ${output.includeImages ? `use real Unsplash URLs: https://images.unsplash.com/photo-[specific-id]?w=1200&q=80` : "use CSS gradients and geometric shapes"}
${output.includeAnimations ? `- Add @keyframes animations and scroll-triggered CSS classes for fade-in, slide-up, and counter effects` : ""}
${output.includeROICalc ? `- Include a working JavaScript ROI calculator with input fields and live calculation display` : ""}
${output.includeChatbot ? `- Include a floating chat button (bottom-right) with a simple chat widget that opens on click` : ""}
- The page must look like it was built by a $10,000+ web agency — premium, polished, and professional
`;
}

// ─── Router ───────────────────────────────────────────────────────────────────

export const websiteStudioRouter = router({
  generate: publicProcedure
    .input(generateInput)
    .mutation(async ({ input }) => {
      const systemPrompt = buildSystemPrompt(input);

      const response = await invokeLLM({
        messages: [
          {
            role: "system" as const,
            content: systemPrompt,
          },
          {
            role: "user" as const,
            content: `Generate the complete HTML page now. Return ONLY the HTML — starting with <!DOCTYPE html> and ending with </html>. No explanations, no markdown, no code blocks.`,
          },
        ],
        maxTokens: 8000,
      });

      const rawContent = response.choices[0]?.message?.content;
      let html = typeof rawContent === "string" ? rawContent : "";

      // Strip any markdown code blocks if LLM wraps it
      html = html.replace(/^```html\n?/i, "").replace(/^```\n?/i, "").replace(/\n?```$/i, "").trim();

      // Ensure it starts with DOCTYPE
      if (!html.startsWith("<!DOCTYPE") && !html.startsWith("<html")) {
        const start = html.indexOf("<!DOCTYPE");
        if (start > 0) html = html.substring(start);
      }

      // Save to DB
      const db = await getDb();
      if (!db) throw new Error("Database not available");
      const [inserted] = await db.insert(websiteBuilds).values({
        buildType: input.buildType,
        companyName: input.brand.companyName || null,
        emulateUrl: input.brand.emulateUrl || null,
        primaryColor: input.brand.primaryColor || null,
        logoUrl: input.brand.logoUrl || null,
        answersJson: JSON.stringify({ ...input.answers, icp: input.icp, tam: input.tam, workContext: input.workContext }),
        generatedHtml: html,
        status: "done",
      });

      return { html, buildId: (inserted as { insertId: number }).insertId };
    }),

  getBuild: publicProcedure
    .input(z.object({ buildId: z.number() }))
    .query(async ({ input }) => {
      const { eq } = await import("drizzle-orm");
      const db2 = await getDb();
      if (!db2) return null;
      const [build] = await db2.select().from(websiteBuilds).where(
        eq(websiteBuilds.id, input.buildId)
      );
      return build || null;
    }),

  createCheckout: publicProcedure
    .input(z.object({
      buildId: z.number(),
      pageCount: z.number(),
      origin: z.string().optional(),
      customerEmail: z.string().email().optional(),
      customerName: z.string().optional(),
    }))
    .mutation(async ({ ctx, input }) => {
      const { pageCount } = input;
      const origin = input.origin || "https://betterbusinesspartnersllc.manus.space";
      const stripe = getStripe();
      const referralMetadata = extractReferralMetadataFromReq(ctx.req as any);

      // Determine pricing tier
      let monthlyAmount: number;
      let tierName: string;

      if (pageCount <= 10) {
        monthlyAmount = 19700; // $197 in cents
        tierName = "Website Studio Starter (1–10 pages)";
      } else if (pageCount <= 20) {
        monthlyAmount = 26700; // $267 in cents
        tierName = "Website Studio Pro (11–20 pages)";
      } else {
        monthlyAmount = pageCount * 2500; // $25/page in cents
        tierName = `Website Studio Unlimited (${pageCount} pages @ $25/page/mo)`;
      }

      // Create a Stripe checkout session with subscription
      const session = await stripe.checkout.sessions.create({
        mode: "subscription",
        allow_promotion_codes: true,
        ...(input.customerEmail ? { customer_email: input.customerEmail } : {}),
        line_items: [
          {
            price_data: {
              currency: "usd",
              product_data: {
                name: tierName,
                description: `AI-generated website package — ${pageCount} page${pageCount > 1 ? "s" : ""}`,
              },
              unit_amount: monthlyAmount,
              recurring: { interval: "month" },
            },
            quantity: 1,
          },
        ],
        payment_intent_data: undefined,
        subscription_data: {
          metadata: {
            buildId: input.buildId.toString(),
            pageCount: pageCount.toString(),
            tier: pageCount <= 10 ? "starter" : pageCount <= 20 ? "pro" : "unlimited",
          },
        },
        metadata: {
          buildId: input.buildId.toString(),
          pageCount: pageCount.toString(),
          product: "website_studio",
          customer_email: input.customerEmail || "",
          customer_name: input.customerName || "",
          ...referralMetadata,
        },
        success_url: `${origin}/website-studio/success?session_id={CHECKOUT_SESSION_ID}`,
        cancel_url: `${origin}/website-studio`,
      });

      return { url: session.url! };
    }),
});
