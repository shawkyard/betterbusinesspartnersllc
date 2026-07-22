/**
 * CustomerSiteConfig — the single source of truth for a customer's
 * audience-first homepage.
 *
 * The Better Business Partners homepage is itself one realization of this
 * schema. To stamp out a new customer site, fill out a config object and
 * pass it to <CustomerSite config={...} />. Same backbone, same conversion
 * logic, different copy / brand / audiences.
 *
 * The schema is intentionally minimal at the top level and rich inside
 * `audiences[]` because audiences ARE the product. Everything else is
 * supporting structure.
 */

import { z } from "zod";

// ─── Brand (colors + logo) ────────────────────────────────────────────────────
export const BrandSchema = z.object({
  /** Primary accent color, used for CTA buttons and highlights. Hex. */
  primary: z.string().regex(/^#([0-9a-fA-F]{6})$/, "Hex color e.g. #F97316"),
  /** Darker accent, used for hover/gradient end. Hex. */
  primaryDark: z.string().regex(/^#([0-9a-fA-F]{6})$/, "Hex color"),
  /** Dark surface color used for hero/sticky bar. Hex. */
  darkSurface: z.string().regex(/^#([0-9a-fA-F]{6})$/).default("#0a0a14"),
  /** Optional logo URL (full-color). */
  logoUrl: z.string().url().optional(),
});

// ─── Hero (the audience-split headline) ───────────────────────────────────────
export const HeroSchema = z.object({
  /** Eyebrow line, e.g. "Premium AI Websites — Audience-Specific Sales Pages". */
  eyebrow: z.string().min(2),
  /** Black headline part — usually the customer's pain framing. */
  headlineDark: z.string().min(2),
  /** Orange/highlight headline part. */
  headlineHighlight: z.string().min(2),
  /** Sub-headline paragraph. */
  subheadline: z.string().min(10),
  /** Primary CTA label, e.g. "Get My Free Audit" or "Order Catering". */
  primaryCtaLabel: z.string().min(2),
  /** Where the primary CTA points (#scroll target, /route, https://, or 'audit') */
  primaryCtaTarget: z.string().min(1),
  /** Secondary CTA label, optional. */
  secondaryCtaLabel: z.string().optional(),
  secondaryCtaTarget: z.string().optional(),
  /** Trust microcopy under the buttons. */
  trustLine: z.string().optional(),
});

// ─── Audience (the heart of the offer) ────────────────────────────────────────
export const AudienceSchema = z.object({
  /** URL slug, e.g. "first-time-homebuyers". */
  slug: z.string().regex(/^[a-z0-9-]+$/),
  /** Display name, e.g. "First-Time Homebuyers". */
  name: z.string().min(2),
  /** One-line tagline describing this audience. */
  tagline: z.string().min(2),
  /** Pain point this audience feels (1 sentence). */
  pain: z.string().min(2),
  /** Outcome / value prop (1 sentence). */
  outcome: z.string().min(2),
  /** Optional emoji/icon character or URL for the page card. */
  icon: z.string().optional(),
});

// ─── Industry showcase block (one per audience grouping on homepage) ──────────
export const IndustryShowcaseSchema = z.object({
  /** Section heading, e.g. "Mortgage Brokers". */
  industryName: z.string(),
  /** Section sub-heading. */
  industryTagline: z.string(),
  /** Optional fake "competitor" domain shown in the BEFORE browser chrome. */
  beforeDomain: z.string().optional(),
  /** What the customer's CURRENT generic site says. */
  beforeHeadline: z.string(),
  beforeBlurb: z.string(),
  /** The audience deck we'd build for them — 6–18 audiences. */
  audiences: z.array(AudienceSchema).min(3),
});

// ─── Philosophy (4 principles — same shape as our /philosophy page) ──────────
export const PrincipleSchema = z.object({
  title: z.string(),
  body: z.string(),
  /** lucide-react icon name as string, resolved at render time. */
  icon: z.enum(["Target", "Layers", "Zap", "Users", "FileText", "Phone"]).default("Target"),
});

// ─── Founder / origin story (timeline + closing pitch) ────────────────────────
export const FounderEntrySchema = z.object({
  year: z.string(),
  title: z.string(),
  body: z.string(),
});

// ─── Pricing tier card (optional — some customers won't show pricing) ─────────
export const PricingTierSchema = z.object({
  name: z.string(),
  setup: z.string(),
  monthly: z.string().optional(),
  highlight: z.boolean().default(false),
  bullets: z.array(z.string()).min(1),
  ctaLabel: z.string(),
  ctaTarget: z.string(),
});

// ─── Top-level customer site config ───────────────────────────────────────────
export const CustomerSiteConfigSchema = z.object({
  /** Internal slug, e.g. "maurice-burgers" — used for /demo/{slug}. */
  slug: z.string().regex(/^[a-z0-9-]+$/),
  /** Display business name. */
  businessName: z.string(),
  /** One-line vertical descriptor, e.g. "Smash Burger Restaurant". */
  vertical: z.string(),
  /** Brand colors + logo. */
  brand: BrandSchema,
  /** Hero block. */
  hero: HeroSchema,
  /** "Why we built this" eyebrow that introduces the audiences section. */
  audiencesIntro: z.object({
    eyebrow: z.string(),
    headline: z.string(),
    body: z.string(),
  }),
  /** Stack of industry / audience showcases. Use one per industry, or
   *  one per buyer cluster for single-industry customers. */
  showcases: z.array(IndustryShowcaseSchema).min(1),
  /** Philosophy / doctrine principles. 4 cards. */
  philosophy: z.object({
    eyebrow: z.string(),
    headlineDark: z.string(),
    headlineHighlight: z.string(),
    subheadline: z.string(),
    principles: z.array(PrincipleSchema).length(4),
  }),
  /** Founder / origin story timeline. */
  founderStory: z.object({
    eyebrow: z.string(),
    headlineDark: z.string(),
    headlineHighlight: z.string(),
    leadParagraph: z.string(),
    timeline: z.array(FounderEntrySchema).min(1),
    closingParagraph: z.string(),
  }),
  /** Optional pricing tier strip. */
  pricing: z
    .object({
      eyebrow: z.string(),
      headline: z.string(),
      tiers: z.array(PricingTierSchema).min(1),
    })
    .optional(),
  /** Sticky bottom CTA bar config. */
  stickyCta: z.object({
    label: z.string(),
    sublabel: z.string(),
    primaryCtaLabel: z.string(),
    primaryCtaTarget: z.string(),
    secondaryCtaLabel: z.string().optional(),
    secondaryCtaTarget: z.string().optional(),
  }),
  /** Contact info. */
  contact: z.object({
    phone: z.string(),
    email: z.string().email(),
    addressLine: z.string().optional(),
  }),
});

export type Brand = z.infer<typeof BrandSchema>;
export type Hero = z.infer<typeof HeroSchema>;
export type Audience = z.infer<typeof AudienceSchema>;
export type IndustryShowcase = z.infer<typeof IndustryShowcaseSchema>;
export type Principle = z.infer<typeof PrincipleSchema>;
export type FounderEntry = z.infer<typeof FounderEntrySchema>;
export type PricingTier = z.infer<typeof PricingTierSchema>;
export type CustomerSiteConfig = z.infer<typeof CustomerSiteConfigSchema>;
