/**
 * siteBuilder router — internal /admin/site-builder powers a one-click
 * "stamp a customer config" flow. Takes a short brief (business name,
 * vertical, brand color, list of audiences) and returns a fully-formed
 * CustomerSiteConfig that validates against the Zod schema.
 *
 * The generated config is held in-memory (per server process) and rendered
 * by the /demo/_preview/:token route using the same CustomerSite template.
 */
import { z } from "zod";
import { publicProcedure, router } from "../_core/trpc";
import { invokeLLM } from "../_core/llm";
import { CustomerSiteConfigSchema } from "../../shared/customerSiteConfig";
import type { CustomerSiteConfig } from "../../shared/customerSiteConfig";
import { notifyOwner } from "../_core/notification";

// In-memory preview store. Sufficient for an internal admin tool —
// previews disappear on server restart, which is acceptable.
const previewStore = new Map<string, { config: CustomerSiteConfig; createdAt: number }>();

function makeToken(): string {
  return `prv_${Math.random().toString(36).slice(2, 10)}`;
}

const briefSchema = z.object({
  businessName: z.string().min(2),
  vertical: z.string().min(2),
  brandPrimary: z.string().regex(/^#[0-9a-fA-F]{6}$/).default("#F97316"),
  brandPrimaryDark: z.string().regex(/^#[0-9a-fA-F]{6}$/).optional(),
  audiences: z.array(z.string().min(2)).min(3).max(18),
  founderName: z.string().min(2).default("Owner"),
  founderYear: z.string().default("2020"),
  contactPhone: z.string().default("801-624-8688"),
  contactEmail: z.string().email().default("hello@example.com"),
  city: z.string().default("Sacramento, CA"),
});

function darkenHex(hex: string): string {
  // Quick deterministic darken — drop each channel by ~30%
  const m = hex.match(/^#([0-9a-fA-F]{6})$/);
  if (!m) return hex;
  const n = parseInt(m[1], 16);
  const r = Math.max(0, Math.floor(((n >> 16) & 0xff) * 0.7));
  const g = Math.max(0, Math.floor(((n >> 8) & 0xff) * 0.7));
  const b = Math.max(0, Math.floor((n & 0xff) * 0.7));
  return `#${[r, g, b].map((v) => v.toString(16).padStart(2, "0")).join("")}`;
}

function slugify(s: string): string {
  return s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 60);
}

export const siteBuilderRouter = router({
  /**
   * Generate a complete CustomerSiteConfig from a short brief.
   * Returns a preview token that maps to the generated config.
   */
  generateFromBrief: publicProcedure
    .input(briefSchema)
    .mutation(async ({ input }) => {
      const brandPrimary = input.brandPrimary;
      const brandPrimaryDark = input.brandPrimaryDark || darkenHex(brandPrimary);

      // Ask the LLM to fill out only the COPY pieces. We assemble
      // structure ourselves so we always satisfy the schema.
      const llmResp = await invokeLLM({
        messages: [
          {
            role: "system",
            content:
              "You are a senior conversion copywriter. Return ONLY a single JSON object matching the requested schema. No prose, no markdown, no commentary.",
          },
          {
            role: "user",
            content: `Write the copy for an audience-first homepage for the following business.

Business: ${input.businessName}
Vertical: ${input.vertical}
City: ${input.city}
Founder: ${input.founderName}
Founded: ${input.founderYear}
Audiences (one dedicated landing page per audience): ${input.audiences.join(", ")}

The site follows the BBP "audience pages" framework:
- Hero: "Your customers aren't all the same. Your <site/menu/loan/care plan> shouldn't be either."
- Each audience deserves its own dedicated page that speaks its language.

Return JSON exactly matching this shape:
{
  "heroEyebrow": "string",
  "heroHeadlineDark": "string (the black part of the headline, plain language)",
  "heroHeadlineHighlight": "string (the colored part — punchy, audience-first)",
  "heroSubheadline": "string (1-2 sentences)",
  "heroPrimaryCtaLabel": "string (e.g. 'Get My Free Audit', 'Order Online', 'Get Pre-Approved')",
  "heroSecondaryCtaLabel": "string (e.g. 'See Who We Help')",
  "heroTrustLine": "string (one short trust line)",
  "audiencesIntroEyebrow": "string",
  "audiencesIntroHeadline": "string",
  "audiencesIntroBody": "string (1-2 sentences)",
  "industryTagline": "string (sub-headline for the showcase block)",
  "beforeHeadline": "string (what their CURRENT generic site headline likely says)",
  "beforeBlurb": "string (1-2 sentences of typical generic site copy)",
  "audiences": [
    { "slug": "lowercase-hyphenated", "name": "Display Name", "tagline": "<= 6 words", "pain": "1 sentence", "outcome": "1 sentence", "icon": "single emoji or empty" }
  ],
  "philosophy": {
    "eyebrow": "string",
    "headlineDark": "string",
    "headlineHighlight": "string",
    "subheadline": "string",
    "principles": [
      { "title": "string", "body": "1-2 sentence body", "icon": "Target | Layers | Zap | Users | FileText | Phone" }
    ]
  },
  "founderStory": {
    "eyebrow": "string",
    "headlineDark": "string",
    "headlineHighlight": "string",
    "leadParagraph": "string (2 sentences)",
    "timeline": [
      { "year": "YYYY", "title": "string", "body": "1-2 sentences" }
    ],
    "closingParagraph": "string (1-2 sentences)"
  },
  "stickyLabel": "string (short)",
  "stickySublabel": "string (short)",
  "stickyPrimaryCta": "string",
  "stickySecondaryCta": "string"
}

Constraints:
- audiences MUST be EXACTLY this many entries: ${input.audiences.length}, in the same order as: ${input.audiences.join(", ")}
- philosophy.principles MUST be exactly 4 entries
- founderStory.timeline MUST be 3-4 entries, ending in 2026
- All copy must be specific to ${input.vertical} and ${input.city}, not generic.
`,
          },
        ],
        response_format: {
          type: "json_schema",
          json_schema: {
            name: "site_copy",
            strict: false,
            schema: {
              type: "object",
              properties: { copy: { type: "object" } },
              required: ["copy"],
              additionalProperties: true,
            },
          },
        },
      });

      const raw = llmResp.choices[0].message.content;
      const parsedOuter = typeof raw === "string" ? JSON.parse(raw) : raw;
      const copy = parsedOuter.copy ?? parsedOuter;

      // Build the full CustomerSiteConfig by combining LLM copy with deterministic structure.
      const slug = slugify(input.businessName);

      // Map LLM audiences (which may have synthesized slugs) onto the input order
      // so we always have the right count and order.
      const llmAudiences: Array<{ slug?: string; name?: string; tagline?: string; pain?: string; outcome?: string; icon?: string }> = Array.isArray(copy.audiences) ? copy.audiences : [];
      const audiences = input.audiences.map((rawName, i) => {
        const c = llmAudiences[i] ?? {};
        return {
          slug: slugify(c.slug || rawName),
          name: c.name || rawName,
          tagline: (c.tagline || "Built for this audience").slice(0, 80),
          pain: c.pain || "They feel unseen by generic sites.",
          outcome: c.outcome || "They land on a page built just for them.",
          icon: c.icon || "🎯",
        };
      });

      // 4 principles guard
      const llmPrinciples: Array<{ title?: string; body?: string; icon?: string }> = copy?.philosophy?.principles ?? [];
      const principles = [0, 1, 2, 3].map((i) => {
        const p = llmPrinciples[i] ?? {};
        const allowedIcons = ["Target", "Layers", "Zap", "Users", "FileText", "Phone"] as const;
        const iconRaw = (p.icon || "Target") as (typeof allowedIcons)[number];
        const icon = (allowedIcons as readonly string[]).includes(iconRaw)
          ? (iconRaw as (typeof allowedIcons)[number])
          : ("Target" as const);
        return {
          title: p.title || `Principle ${i + 1}`,
          body: p.body || "We build for the buyer in front of us.",
          icon,
        };
      });

      const config: CustomerSiteConfig = {
        slug,
        businessName: input.businessName,
        vertical: input.vertical,
        brand: { primary: brandPrimary, primaryDark: brandPrimaryDark, darkSurface: "#0a0a14" },
        hero: {
          eyebrow: copy.heroEyebrow || "Audience-Specific Pages",
          headlineDark: copy.heroHeadlineDark || "Your Customers Aren't All The Same.",
          headlineHighlight: copy.heroHeadlineHighlight || "Your Site Shouldn't Be Either.",
          subheadline: copy.heroSubheadline || `We build a dedicated page for every audience ${input.businessName} serves.`,
          primaryCtaLabel: copy.heroPrimaryCtaLabel || "Get My Free Audit",
          primaryCtaTarget: "audit",
          secondaryCtaLabel: copy.heroSecondaryCtaLabel || "See Who We Help",
          secondaryCtaTarget: "#audiences",
          trustLine: copy.heroTrustLine || `${input.city} · ${input.founderYear}`,
        },
        audiencesIntro: {
          eyebrow: copy.audiencesIntroEyebrow || `${audiences.length} Audiences. ${audiences.length} Pages.`,
          headline: copy.audiencesIntroHeadline || "We don't talk to every customer the same way.",
          body: copy.audiencesIntroBody || `Most ${input.vertical.toLowerCase()} sites use one generic page. We don't.`,
        },
        showcases: [
          {
            industryName: input.businessName,
            industryTagline: copy.industryTagline || `${audiences.length} dedicated audience pages.`,
            beforeDomain: `${slug}.com`,
            beforeHeadline: copy.beforeHeadline || `Welcome to ${input.businessName}`,
            beforeBlurb: copy.beforeBlurb || `We provide ${input.vertical} services. Contact us today.`,
            audiences,
          },
        ],
        philosophy: {
          eyebrow: copy?.philosophy?.eyebrow || "How We Run This Place",
          headlineDark: copy?.philosophy?.headlineDark || "We Serve",
          headlineHighlight: copy?.philosophy?.headlineHighlight || "Every Kind Of Buyer.",
          subheadline: copy?.philosophy?.subheadline || "Same business. Different person walking in. Different reason.",
          principles,
        },
        founderStory: {
          eyebrow: copy?.founderStory?.eyebrow || "Our Story",
          headlineDark: copy?.founderStory?.headlineDark || "How",
          headlineHighlight: copy?.founderStory?.headlineHighlight || `${input.businessName} Was Built.`,
          leadParagraph: copy?.founderStory?.leadParagraph || `${input.founderName} started ${input.businessName} in ${input.founderYear}.`,
          timeline:
            Array.isArray(copy?.founderStory?.timeline) && copy.founderStory.timeline.length
              ? copy.founderStory.timeline
              : [
                  { year: input.founderYear, title: "Founded", body: `${input.founderName} opens ${input.businessName} in ${input.city}.` },
                  { year: "2026", title: "Audience-specific pages", body: `Launched dedicated pages for every audience ${input.businessName} serves.` },
                ],
          closingParagraph: copy?.founderStory?.closingParagraph || "Same team. Smarter way to talk to every kind of customer.",
        },
        stickyCta: {
          label: copy.stickyLabel || "Want a page built for YOUR audience?",
          sublabel: copy.stickySublabel || "Free audit · 24-hour turnaround.",
          primaryCtaLabel: copy.stickyPrimaryCta || "Get My Free Audit",
          primaryCtaTarget: "audit",
          secondaryCtaLabel: copy.stickySecondaryCta || "Text Us",
          secondaryCtaTarget: "talk",
        },
        contact: {
          phone: input.contactPhone,
          email: input.contactEmail,
          addressLine: input.city,
        },
      };

      // Validate against the Zod schema. If it fails we surface the first error.
      const validated = CustomerSiteConfigSchema.safeParse(config);
      if (!validated.success) {
        throw new Error(`Generated config failed validation: ${validated.error.issues[0]?.message}`);
      }

      const token = makeToken();
      previewStore.set(token, { config: validated.data, createdAt: Date.now() });

      // Notify owner of the generation event for funnel tracking.
      notifyOwner({
        title: `🛠 New site config generated — ${input.businessName}`,
        content: `Vertical: ${input.vertical}\nAudiences: ${input.audiences.length}\nPreview: /demo/_preview/${token}`,
      }).catch(() => {});

      return { token, slug, config: validated.data };
    }),

  /** Fetch a previously-generated preview by token. */
  getPreview: publicProcedure
    .input(z.object({ token: z.string().min(4) }))
    .query(({ input }) => {
      const entry = previewStore.get(input.token);
      if (!entry) return null;
      return entry.config;
    }),
});
