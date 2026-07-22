/**
 * shared/retailPricing.ts — CENTRALIZED RETAIL PRICING (Single Source of Truth)
 *
 * Source: BBP_Wasatch_ROI_AI_Pricing_and_Package_Reset.xlsx (2026-05-28)
 *
 * Rules locked by Scott Hawkyard:
 *  1. THIS IS THE RETAIL PRICE for everyone — BBP, Wasatch ROI AI, every customer.
 *     No tier, no audience, no partner gets a different number on the public page.
 *  2. Referral partners earn a flat 20% commission for life on every paid invoice.
 *     Partners may republish this catalog on their own white-labeled domain — they
 *     post the SAME retail prices we do. No markups, no markdowns, no wholesale.
 *  3. Specials/promos live OUTSIDE this file. This file is the canonical "retail."
 *  4. Wholesale, internal cost, markup multipliers (2x/3x/4x/8x) are NOT exposed
 *     here. They stay in the spreadsheet for internal margin review only.
 *
 * If you change a price, change it here. Every public surface reads from this file.
 */

export type RetailPricingId =
  | "revenue-opportunity-audit"
  | "restricted-landing-page-pilot"
  | "audience-revenue-launch"
  | "audience-revenue-engine"
  | "ai-growth-system"
  | "custom-ai-revenue-platform";

export type RetailPackage = {
  /** Stable id used for routing, analytics, and partner-program tracking */
  id: RetailPricingId;
  /** Public name shown on the pricing page */
  name: string;
  /** One-line tagline shown above the package name */
  tagline: string;
  /** Best-fit buyer (small descriptor) */
  bestFit: string;
  /** One-time setup fee in USD. 0 means no setup (or audit-only). */
  setupUsd: number;
  /** Recurring monthly fee in USD. 0 means one-time only. */
  monthlyUsd: number;
  /** Activated scope — what's included */
  scope: string[];
  /** CTA button label */
  ctaLabel: string;
  /** Public scope/policy notes shown beneath the card */
  notes?: string;
  /** When true, surface as the recommended default on the pricing page */
  featured?: boolean;
  /** Optional badge ("Most Popular", "Pilot", etc.) */
  badge?: string;
};

export type RetailAddOn = {
  id: string;
  name: string;
  useCase: string;
  setupUsd: number;
  monthlyUsd: number;
  /** What's included at this price (the boundary) */
  allowance: string;
  /** What gets quoted separately */
  overagePolicy: string;
  /** Tier classification used to group on the page */
  tier: "included" | "optional" | "premium" | "partner-quoted";
  notes?: string;
};

// ──────────────────────────────────────────────────────────────────────────
//  CORE PACKAGES (Recommended retail setup / monthly from the spreadsheet)
// ──────────────────────────────────────────────────────────────────────────
export const RETAIL_PACKAGES: ReadonlyArray<RetailPackage> = [
  {
    id: "revenue-opportunity-audit",
    name: "Revenue Opportunity Audit",
    tagline: "Find your missing audiences before you spend a dollar on a build.",
    bestFit: "Prospects who aren't ready to buy yet",
    setupUsd: 495,
    monthlyUsd: 0,
    scope: [
      "Full website scan and audience-gap analysis",
      "Buyer-pain and CTA recommendations",
      "Scoped proposal you can take anywhere",
      "Credit toward a larger build (when written into the proposal)",
    ],
    ctaLabel: "Run My Revenue Audit",
    notes:
      "One-time engagement. Credit toward a build is honored only when written into the resulting proposal.",
  },
  {
    id: "restricted-landing-page-pilot",
    name: "Restricted Landing-Page Pilot",
    tagline: "One conversion page. One revision. Prove the audience and scale up.",
    bestFit: "Small businesses testing demand for a single offer",
    setupUsd: 595,
    monthlyUsd: 95,
    scope: [
      "1 conversion-focused landing page",
      "1 lead form with basic routing",
      "Basic analytics",
      "Maximum 1 revision round",
    ],
    ctaLabel: "Launch My Pilot",
    badge: "Pilot",
    notes:
      "Deliberately limited. This is not a 5+5 or 10-page website. Upgrade path applies if you scale.",
  },
  {
    id: "audience-revenue-launch",
    name: "Audience Revenue Launch",
    tagline: "5 core pages plus 3 audience-specific sales pages. Your floor for serious work.",
    bestFit: "Local SMBs and professional services",
    setupUsd: 2295,
    monthlyUsd: 449,
    scope: [
      "5 core pages (Home, About, Services, Contact, Privacy)",
      "3 audience-specific sales pages",
      "Lead-router form with segmenting logic",
      "Analytics + SEO basics",
      "Light FAQ chatbot",
    ],
    ctaLabel: "Find My Missing Audiences",
    notes: "Lowest standard public package.",
  },
  {
    id: "audience-revenue-engine",
    name: "Audience Revenue Engine",
    tagline: "10 pages built to convert. The package most growth businesses pick.",
    bestFit: "Growth-oriented SMBs — the recommended default",
    setupUsd: 3595,
    monthlyUsd: 695,
    scope: [
      "5 core pages + 5 audience-specific sales pages",
      "Premium audit-style page (your strongest proof asset)",
      "Lead-router forms across audiences",
      "Analytics, SEO, conversion-event wiring",
      "Light AI chatbot",
      "Monthly optimization reserve",
    ],
    ctaLabel: "Build My Revenue Engine",
    featured: true,
    badge: "Most Popular",
  },
  {
    id: "ai-growth-system",
    name: "AI Growth System",
    tagline: "Multi-audience funnels with calculators, qualification, and automation.",
    bestFit: "Established businesses with multiple lead paths",
    setupUsd: 7495,
    monthlyUsd: 1395,
    scope: [
      "Up to 15 public pages",
      "Up to 8 audience-specific sales pages",
      "ROI / value calculator",
      "Lead qualification flow",
      "Enhanced AI chatbot",
      "CRM-light routing and workflow automation",
    ],
    ctaLabel: "Design My AI Growth System",
    notes: "Sold after a discovery and scope review — not as a quick add-on.",
  },
  {
    id: "custom-ai-revenue-platform",
    name: "Custom AI Revenue Platform",
    tagline: "When a website isn't enough — portals, dashboards, agents, governance.",
    bestFit: "Larger businesses, channel partners, complex workflows",
    setupUsd: 14995,
    monthlyUsd: 2795,
    scope: [
      "Custom web app with role-based access",
      "Portal and/or dashboard with reporting",
      "Approved third-party AI agents and integrations",
      "Governance, audit logging, and review workflows",
    ],
    ctaLabel: "Scope My Platform",
    notes:
      "Starting price. Heavy vendor usage and unusual integrations are scoped and quoted separately.",
  },
];

// ──────────────────────────────────────────────────────────────────────────
//  ADD-ONS (modular products, retail prices)
// ──────────────────────────────────────────────────────────────────────────
export const RETAIL_ADDONS: ReadonlyArray<RetailAddOn> = [
  {
    id: "extra-audience-page",
    name: "Extra audience-specific sales page",
    useCase: "Add another defensible buyer, use-case, or vertical page",
    setupUsd: 375,
    monthlyUsd: 40,
    allowance: "1 new page with verified copy and CTA",
    overagePolicy: "Unusual research or integrations quoted separately",
    tier: "optional",
    notes: "Do not activate audiences without supportable copy.",
  },
  {
    id: "enhanced-ai-chatbot",
    name: "Enhanced AI chatbot",
    useCase: "Qualification, FAQ, routing, and appointment handoff",
    setupUsd: 1050,
    monthlyUsd: 360,
    allowance: "Light-to-moderate usage",
    overagePolicy: "Unusually heavy AI usage metered separately",
    tier: "optional",
    notes: "Uses approved knowledge base with disclosure.",
  },
  {
    id: "lead-router-forms",
    name: "Lead-router forms",
    useCase: "Segment prospects and route to the correct owner",
    setupUsd: 750,
    monthlyUsd: 120,
    allowance: "Standard routing logic",
    overagePolicy: "Unusual integrations quoted separately",
    tier: "included",
    notes: "Already included in Audience Revenue Launch and above.",
  },
  {
    id: "roi-calculator",
    name: "ROI / value calculator",
    useCase: "Make an intangible service tangible for the buyer",
    setupUsd: 3000,
    monthlyUsd: 200,
    allowance: "One calculator with scoped logic",
    overagePolicy: "Complex integrations quoted separately",
    tier: "premium",
    notes: "Uses sourced assumptions with on-page disclosures.",
  },
  {
    id: "crm-light-workflow",
    name: "CRM-light workflow automation",
    useCase: "Lead capture, assignment, reminders, and draft follow-up",
    setupUsd: 2700,
    monthlyUsd: 680,
    allowance: "Defined workflow set",
    overagePolicy: "External tool fees and high volumes separate",
    tier: "premium",
    notes: "Human review required before any outbound send.",
  },
  {
    id: "dashboard-portal",
    name: "Dashboard / client portal",
    useCase: "Lead status, project tracking, or client reporting",
    setupUsd: 4500,
    monthlyUsd: 600,
    allowance: "One scoped portal",
    overagePolicy: "Custom permissions and integrations separate",
    tier: "premium",
    notes: "Custom platform work may exceed this base scope.",
  },
  {
    id: "ai-sales-messaging",
    name: "AI sales messaging engine",
    useCase: "Research-assisted account messaging with human-reviewed drafts",
    setupUsd: 3600,
    monthlyUsd: 760,
    allowance: "Defined user and output workflow",
    overagePolicy: "API and search overages separate",
    tier: "premium",
    notes: "No spam automation — human review on every outbound.",
  },
  {
    id: "ai-phone-agent",
    name: "AI phone agent implementation",
    useCase: "Partner/vendor implementation and call routing",
    setupUsd: 2250,
    monthlyUsd: 1200,
    allowance: "Base implementation only",
    overagePolicy: "Minutes, telephony, and vendor platform costs separate",
    tier: "partner-quoted",
    notes: "Quoted after vendor selection. We do not bake unlimited minutes into a flat plan.",
  },
  {
    id: "managed-it-cybersecurity",
    name: "Managed IT / cybersecurity assessment",
    useCase: "Partner-led assessment and implementation roadmap",
    setupUsd: 0,
    monthlyUsd: 0,
    allowance: "Scope and economics governed by approved partner",
    overagePolicy: "Partner quote governs",
    tier: "partner-quoted",
    notes: "Quoted by Jeff or an approved IT/security partner. No security guarantees.",
  },
];

// ──────────────────────────────────────────────────────────────────────────
//  Helpers
// ──────────────────────────────────────────────────────────────────────────
export const FEATURED_PACKAGE: RetailPackage =
  RETAIL_PACKAGES.find(p => p.featured) ?? RETAIL_PACKAGES[3];

export function findRetailPackage(id: RetailPricingId): RetailPackage | undefined {
  return RETAIL_PACKAGES.find(p => p.id === id);
}

/**
 * Format a USD price as a string. No cents, no trailing zeroes.
 *   formatUsd(3595) -> "$3,595"
 *   formatUsd(0)    -> "Included" (callsite passes its own fallback if needed)
 */
export function formatUsd(amount: number): string {
  if (amount === 0) return "$0";
  return "$" + amount.toLocaleString("en-US");
}

/**
 * Headline price string for a package, used in cards and CTAs.
 *   $495 (one-time)
 *   $595 + $95/mo
 *   $14,995 + $2,795/mo
 */
export function headlinePrice(pkg: RetailPackage): string {
  if (pkg.monthlyUsd === 0 && pkg.setupUsd > 0) {
    return `${formatUsd(pkg.setupUsd)} (one-time)`;
  }
  if (pkg.setupUsd === 0 && pkg.monthlyUsd > 0) {
    return `${formatUsd(pkg.monthlyUsd)}/mo`;
  }
  return `${formatUsd(pkg.setupUsd)} + ${formatUsd(pkg.monthlyUsd)}/mo`;
}

/**
 * Public-facing positioning headline used across landing surfaces.
 * Updated 2026-05-28 to match the spreadsheet's executive summary.
 */
export const POSITIONING = {
  category: "Audience Revenue System",
  promise:
    "Audience-specific sales pages built around real buyer pain, value, KPIs, and CTAs — not a generic website.",
} as const;

/**
 * Referral-partner program reference. The full retail price applies to every
 * customer; partners earn a flat 20% commission for life on every invoice the
 * customer pays. Whitelabel partners republish these EXACT retail prices on
 * their own domain — same number for the buyer, no markup, no markdown.
 */
export const REFERRAL_PROGRAM = {
  commissionRate: 0.2,
  duration: "lifetime of the customer relationship",
  rule: "Whitelabel partners post the same retail prices customers see anywhere else.",
} as const;
