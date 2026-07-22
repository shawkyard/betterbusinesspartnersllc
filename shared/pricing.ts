/**
 * MASTER PRICING CONFIGURATION — SINGLE SOURCE OF TRUTH
 * -------------------------------------------------------
 * All pricing for Better Business Partners LLC lives here.
 * To change any price, update ONLY this file.
 * Every page, component, and checkout flow reads from here.
 *
 * NEW PRICING LADDER (May 2026 — "the price ladder rule"):
 *
 *   Tier        Pages   $/month   $/page    Brand label
 *   ─────────   ─────   ───────   ───────   ──────────────
 *   Starter      10      $245     $24.50    "10 for 245"
 *   Flagship     20      $395     $19.75    "20 for 20"
 *   Add-on       +1      $10      $10.00    overage per extra page
 *
 *   - No setup fee on either tier. Customer pays the FIRST month at checkout.
 *   - 12-month commitment.
 *   - Per-page price gets cheaper as the page count grows
 *     ($24.50 → $19.75 → $10) — the deal escalates by design.
 *   - Cancel after the 12-month commitment, anytime, no fees.
 *
 * Default tier across the site is FLAGSHIP — that's the one we want most
 * customers landing on. Starter exists as a smaller-door entry tier and as
 * the "scale-down" answer for tighter budgets.
 *
 * PARTNER PROGRAM 2.0 — "Refer & Earn":
 *   - 30% of every first-month payment ($73.50 on Starter, $118.50 on Flagship)
 *     paid to the partner 30+ days after the customer's card clears.
 *   - 10% of every monthly subscription invoice — paid quarterly for the
 *     LIFETIME of the customer, as long as the partner stays active
 *     ($24.50 / mo on Starter, $39.50 / mo on Flagship).
 *   - Activity rule: a partner must produce at least one paying referral whose
 *     billed total reaches >= $3,000 in any rolling 12-month window. If a
 *     partner falls below that bar, recurring subscription commissions are
 *     held (still accrued); they release the moment the partner adds a new
 *     qualifying referral, or expire 90 days after the partner is paused.
 *   - First-month commissions are always paid out, even if the partner later
 *     becomes inactive — they earned that one fair and square.
 */

// ─── New Tier Constants ──────────────────────────────────────────────────────
/** Starter: 10 pages for $245/mo. */
export const STARTER_MONTHLY = 245;
export const STARTER_PAGES = 10;
export const STARTER_PER_PAGE = STARTER_MONTHLY / STARTER_PAGES; // 24.50

/** Flagship: 20 pages for $395/mo — the "20 for 20" anchor offer. */
export const FLAGSHIP_MONTHLY = 395;
export const FLAGSHIP_PAGES = 20;
export const FLAGSHIP_PER_PAGE = FLAGSHIP_MONTHLY / FLAGSHIP_PAGES; // 19.75

/** Each extra page beyond Flagship's 20 included pages costs $10/mo. */
export const OVERAGE_PER_PAGE = 10;

/** 12-month commitment on every plan. */
export const COMMITMENT_MONTHS = 12;

/** Customer pays only the first month at checkout. */
export const FIRST_MONTH_DUE_AT_CHECKOUT = true;

// ─── Plan Slugs ──────────────────────────────────────────────────────────────
export type PlanSlug = 'starter' | 'flagship';
export const DEFAULT_PLAN: PlanSlug = 'flagship';

export interface Plan {
  slug: PlanSlug;
  name: string;
  brandLabel: string;
  pages: number;
  monthly: number;
  perPage: number;
  /** Stripe Price ID for the recurring subscription. Replace per environment. */
  stripeMonthlyPriceId: string;
  /** Short marketing tag used in cards. */
  tagline: string;
  /** Bullet-point feature list shown on /pricing and /start. */
  features: string[];
}

export const PLANS: Record<PlanSlug, Plan> = {
  starter: {
    slug: 'starter',
    name: 'Starter',
    brandLabel: '10 for 245',
    pages: STARTER_PAGES,
    monthly: STARTER_MONTHLY,
    perPage: STARTER_PER_PAGE,
    stripeMonthlyPriceId: 'REPLACE_WITH_STRIPE_STARTER_MONTHLY_PRICE_ID',
    tagline: '10 pages, $24.50 per page — the smaller-door entry into BBP.',
    features: [
      '10 pages — your homepage plus up to 9 audience-targeted sales pages',
      'Built using our Sales Page Formula — anatomy proven to convert',
      'Lead-capture forms and clear CTAs on every page',
      'Alma AI chatbot included',
      'Domain hosting, SSL, daily backups, ongoing optimization',
      '1 consulting hour per month with Alma',
      'Pay first month ($245) at checkout — 12-month commitment',
      'Add extra pages anytime at $10 / page / month',
    ],
  },
  flagship: {
    slug: 'flagship',
    name: 'Flagship — "20 for 20"',
    brandLabel: '20 for 20',
    pages: FLAGSHIP_PAGES,
    monthly: FLAGSHIP_MONTHLY,
    perPage: FLAGSHIP_PER_PAGE,
    stripeMonthlyPriceId: 'REPLACE_WITH_STRIPE_FLAGSHIP_MONTHLY_PRICE_ID',
    tagline: '20 pages for $20 each. The anchor offer — and the deal that wins.',
    features: [
      '20 pages — 10 audience-targeted sales pages + 10 standard pages, fully flexible',
      'Built using our Sales Page Formula — anatomy proven to convert',
      'Lead-capture forms and clear CTAs on every page',
      'Alma AI chatbot included',
      'Domain hosting, SSL, daily backups, ongoing optimization',
      '1 consulting hour per month with Alma',
      'Google Business Profile setup',
      'Pay first month ($395) at checkout — 12-month commitment',
      'Add extra pages anytime at $10 / page / month',
    ],
  },
} as const;

export const getPlan = (slug: PlanSlug): Plan => PLANS[slug];
export const getDefaultPlan = (): Plan => PLANS[DEFAULT_PLAN];
export const PLAN_LIST: Plan[] = [PLANS.starter, PLANS.flagship];

/**
 * Compute the monthly bill for a plan at a given page count.
 * If pages <= plan.pages, returns plan.monthly. If pages > plan.pages,
 * adds OVERAGE_PER_PAGE for each extra page.
 */
export function computeMonthlyBill(plan: Plan, pages: number): number {
  if (pages <= plan.pages) return plan.monthly;
  return plan.monthly + (pages - plan.pages) * OVERAGE_PER_PAGE;
}

// ─── Legacy aliases — kept so older code paths don't crash ───────────────────
// These point at the Flagship tier, which is the new default offer. As we
// migrate every call site to use the new PLANS table, these can be removed.
export const PRICES = {
  WEBSITE_SETUP: 0, // no setup fee on either new tier
  WEBSITE_MONTHLY: FLAGSHIP_MONTHLY,
  WEBSITE_ANNUAL: FLAGSHIP_MONTHLY * 12,
  WEBSITE_PAGES_TOTAL: FLAGSHIP_PAGES,
  WEBSITE_SALES_PAGES: 10,
  WEBSITE_STANDARD_PAGES: 10,
  WEBSITE_CONSULTING_HOURS: 1,

  // Standard AI agents (unchanged)
  AGENT_SETUP: 199,
  AGENT_MONTHLY: 99,

  // Infographics + decks (unchanged for now)
  INFOGRAPHIC_PACK: 495,
  INFOGRAPHIC_CUSTOM: 495,
  DECK: 495,

  // Partner Program 2.0 commission rates
  PARTNER_SETUP_COMMISSION_BPS: 3000, // 30.00% in basis points (now applied to first-month, not setup)
  PARTNER_SUBSCRIPTION_COMMISSION_BPS: 1000, // 10.00% in basis points

  // Activity rule
  PARTNER_ACTIVITY_MIN_BILLED_USD: 3000,
  PARTNER_ACTIVITY_WINDOW_DAYS: 365,
  PARTNER_HELD_COMMISSION_EXPIRY_DAYS: 90,

  // Payout cadence guards
  PARTNER_SETUP_COMMISSION_HOLD_DAYS: 30,
  PARTNER_SUBSCRIPTION_PAYOUT_CADENCE: 'quarterly' as const,

  /** @deprecated The new commission engine no longer pays a flat amount per charge. */
  PARTNER_COMMISSION_PER_PAID_CHARGE: 99,
} as const;

// ─── Standalone Partner Program 2.0 constants ─────────────────────────────────
// First-month commission is now 30% of the first month payment, applied to
// whatever tier the customer signed up for. Subscription commission is 10% of
// the monthly invoice. We expose Flagship-tier dollar figures here as a default
// because that's the deal we want partners pitching.
export const PARTNER_SETUP_COMMISSION_BPS = PRICES.PARTNER_SETUP_COMMISSION_BPS;
export const PARTNER_SUBSCRIPTION_COMMISSION_BPS = PRICES.PARTNER_SUBSCRIPTION_COMMISSION_BPS;
export const PARTNER_SETUP_COMMISSION_DOLLARS =
  (FLAGSHIP_MONTHLY * PRICES.PARTNER_SETUP_COMMISSION_BPS) / 10_000; // 30% of first-month $395 = $118.50
export const PARTNER_SUBSCRIPTION_COMMISSION_DOLLARS =
  (FLAGSHIP_MONTHLY * PRICES.PARTNER_SUBSCRIPTION_COMMISSION_BPS) / 10_000; // 10% of $395/mo = $39.50/mo
export const PARTNER_ACTIVITY_RULE_MIN_DOLLARS = PRICES.PARTNER_ACTIVITY_MIN_BILLED_USD;
export const PARTNER_ACTIVITY_RULE_WINDOW_DAYS = PRICES.PARTNER_ACTIVITY_WINDOW_DAYS;
export const WEBSITE_SETUP_DOLLARS = PRICES.WEBSITE_SETUP;
export const WEBSITE_MONTHLY_DOLLARS = PRICES.WEBSITE_MONTHLY;

// ─── Product Types ────────────────────────────────────────────────────────────
export type ProductType = 'website' | 'agent' | 'annual' | 'custom' | 'addon';

export interface PricingProduct {
  id: string;
  type: ProductType;
  name: string;
  shortDescription: string;
  setupPrice: number | null;
  monthlyPrice: number | null;
  annualPrice: number | null;
  salesTag: string | null;
  ctaLabel: string;
  ctaDestination: string;
  secondaryCtaLabel?: string;
  secondaryCtaDestination?: string;
  features: string[];
  badge?: string | null;
  stripeSetupPriceId: string | null;
  stripeMonthlyPriceId: string | null;
  stripeAnnualPriceId: string | null;
}

// ─── Products (legacy table — points at Flagship; migrate to PLANS over time) ─
export const PRODUCTS: PricingProduct[] = [
  {
    id: 'ai-website',
    type: 'website',
    name: '20 for 20 — AI Sales Website',
    shortDescription:
      '20 pages — $395 / month. $0 setup fee. 12-month initial agreement. Pay your first month at checkout. Add extra pages at $10 / page / month.',
    setupPrice: 0,
    monthlyPrice: PLANS.flagship.monthly,
    annualPrice: PLANS.flagship.monthly * 12,
    salesTag: '20 pages · $395 / month · $0 setup',
    ctaLabel: 'Start My 20-Page Site — $395 / mo',
    ctaDestination: '/start',
    secondaryCtaLabel: 'Compare plans',
    secondaryCtaDestination: '/pricing',
    features: PLANS.flagship.features,
    badge: 'BEST VALUE',
    stripeSetupPriceId: null,
    stripeMonthlyPriceId: PLANS.flagship.stripeMonthlyPriceId,
    stripeAnnualPriceId: 'REPLACE_WITH_STRIPE_FLAGSHIP_ANNUAL_PRICE_ID',
  },
  {
    id: 'ai-website-starter',
    type: 'website',
    name: '10 for 245 — Starter AI Sales Website',
    shortDescription:
      '10 pages — $245 / month. $0 setup fee. 12-month initial agreement. Smaller starter shown only on the comparison page.',
    setupPrice: 0,
    monthlyPrice: PLANS.starter.monthly,
    annualPrice: PLANS.starter.monthly * 12,
    salesTag: 'Starter · 10 pages · $245 / month',
    ctaLabel: 'Start Starter — $245 / mo',
    ctaDestination: '/start?plan=starter',
    secondaryCtaLabel: 'Compare plans',
    secondaryCtaDestination: '/pricing',
    features: PLANS.starter.features,
    badge: null,
    stripeSetupPriceId: null,
    stripeMonthlyPriceId: PLANS.starter.stripeMonthlyPriceId,
    stripeAnnualPriceId: null,
  },
  // ── STANDARD AI AGENTS (unchanged) ────────────────────────────────────────
  {
    id: 'agent-phone',
    type: 'agent',
    name: 'Phone Agent',
    shortDescription: 'Calls leads within 60 seconds. Qualifies. Books meetings automatically.',
    setupPrice: PRICES.AGENT_SETUP,
    monthlyPrice: PRICES.AGENT_MONTHLY,
    annualPrice: null,
    salesTag: 'Most Popular Add-On',
    ctaLabel: 'Add This Agent',
    ctaDestination: '/request',
    features: [
      'Calls new leads within 60 seconds',
      'Qualifies leads with natural conversation',
      'Books meetings directly to your calendar',
      'Works 24/7 — never misses a lead',
    ],
    badge: 'MOST POPULAR',
    stripeSetupPriceId: 'REPLACE_WITH_STRIPE_PHONE_AGENT_SETUP_PRICE_ID',
    stripeMonthlyPriceId: 'REPLACE_WITH_STRIPE_PHONE_AGENT_MONTHLY_PRICE_ID',
    stripeAnnualPriceId: null,
  },
  {
    id: 'agent-linkedin',
    type: 'agent',
    name: 'LinkedIn Agent',
    shortDescription: 'Automated outreach, follow-ups, and meeting booking on LinkedIn.',
    setupPrice: PRICES.AGENT_SETUP,
    monthlyPrice: PRICES.AGENT_MONTHLY,
    annualPrice: null,
    salesTag: 'Lead Booster',
    ctaLabel: 'Add This Agent',
    ctaDestination: '/request',
    features: [
      'Automated connection requests',
      'Personalized follow-up sequences',
      'Meeting booking integration',
      'Prospect list building',
    ],
    badge: null,
    stripeSetupPriceId: 'REPLACE_WITH_STRIPE_LINKEDIN_AGENT_SETUP_PRICE_ID',
    stripeMonthlyPriceId: 'REPLACE_WITH_STRIPE_LINKEDIN_AGENT_MONTHLY_PRICE_ID',
    stripeAnnualPriceId: null,
  },
  {
    id: 'agent-email',
    type: 'agent',
    name: 'Email Agent',
    shortDescription: 'AI-written nurture sequences that follow up until they buy.',
    setupPrice: PRICES.AGENT_SETUP,
    monthlyPrice: PRICES.AGENT_MONTHLY,
    annualPrice: null,
    salesTag: 'Stop Losing Leads',
    ctaLabel: 'Add This Agent',
    ctaDestination: '/request',
    features: [
      'AI-written email sequences',
      'Automated follow-up until response',
      'Personalized by lead type',
      'CRM integration available',
    ],
    badge: null,
    stripeSetupPriceId: 'REPLACE_WITH_STRIPE_EMAIL_AGENT_SETUP_PRICE_ID',
    stripeMonthlyPriceId: 'REPLACE_WITH_STRIPE_EMAIL_AGENT_MONTHLY_PRICE_ID',
    stripeAnnualPriceId: null,
  },
  {
    id: 'agent-scraper',
    type: 'agent',
    name: 'Web Scraper Agent',
    shortDescription: 'Pulls targeted prospect lists from 400+ data sources.',
    setupPrice: PRICES.AGENT_SETUP,
    monthlyPrice: PRICES.AGENT_MONTHLY,
    annualPrice: null,
    salesTag: 'Find Better Prospects',
    ctaLabel: 'Add This Agent',
    ctaDestination: '/request',
    features: [
      'Scrapes 400+ data sources',
      'Targeted by industry, location, title',
      'Delivers verified contact info',
      'Feeds directly into outreach agents',
    ],
    badge: null,
    stripeSetupPriceId: 'REPLACE_WITH_STRIPE_SCRAPER_AGENT_SETUP_PRICE_ID',
    stripeMonthlyPriceId: 'REPLACE_WITH_STRIPE_SCRAPER_AGENT_MONTHLY_PRICE_ID',
    stripeAnnualPriceId: null,
  },
  {
    id: 'agent-chatbot',
    type: 'agent',
    name: 'AI Chatbot Agent',
    shortDescription: 'Answers questions, captures leads, and books calls — 24/7 on your site.',
    setupPrice: PRICES.AGENT_SETUP,
    monthlyPrice: PRICES.AGENT_MONTHLY,
    annualPrice: null,
    salesTag: 'Build Trust Faster',
    ctaLabel: 'Add This Agent',
    ctaDestination: '/request',
    features: [
      'Trained on your business content',
      'Answers FAQs instantly',
      'Captures lead info automatically',
      'Hands off to human when needed',
    ],
    badge: null,
    stripeSetupPriceId: 'REPLACE_WITH_STRIPE_CHATBOT_AGENT_SETUP_PRICE_ID',
    stripeMonthlyPriceId: 'REPLACE_WITH_STRIPE_CHATBOT_AGENT_MONTHLY_PRICE_ID',
    stripeAnnualPriceId: null,
  },
  {
    id: 'agent-booking',
    type: 'agent',
    name: 'Booking Agent',
    shortDescription: 'Automatically books appointments, demos, and calls from your website.',
    setupPrice: PRICES.AGENT_SETUP,
    monthlyPrice: PRICES.AGENT_MONTHLY,
    annualPrice: null,
    salesTag: 'Book More Calls',
    ctaLabel: 'Add This Agent',
    ctaDestination: '/request',
    features: [
      'Syncs with your calendar',
      'Handles scheduling automatically',
      'Sends confirmation and reminders',
      'Reduces no-shows',
    ],
    badge: null,
    stripeSetupPriceId: 'REPLACE_WITH_STRIPE_BOOKING_AGENT_SETUP_PRICE_ID',
    stripeMonthlyPriceId: 'REPLACE_WITH_STRIPE_BOOKING_AGENT_MONTHLY_PRICE_ID',
    stripeAnnualPriceId: null,
  },
  {
    id: 'agent-social',
    type: 'agent',
    name: 'Social Media Agent',
    shortDescription: 'Creates and schedules posts across all your social platforms automatically.',
    setupPrice: PRICES.AGENT_SETUP,
    monthlyPrice: PRICES.AGENT_MONTHLY,
    annualPrice: null,
    salesTag: 'Stay Ahead',
    ctaLabel: 'Add This Agent',
    ctaDestination: '/request',
    features: [
      'AI-generated posts for your brand',
      'Scheduled across all platforms',
      'Consistent brand voice',
      'Engagement monitoring',
    ],
    badge: null,
    stripeSetupPriceId: 'REPLACE_WITH_STRIPE_SOCIAL_AGENT_SETUP_PRICE_ID',
    stripeMonthlyPriceId: 'REPLACE_WITH_STRIPE_SOCIAL_AGENT_MONTHLY_PRICE_ID',
    stripeAnnualPriceId: null,
  },
  {
    id: 'agent-crm',
    type: 'agent',
    name: 'CRM Agent',
    shortDescription: 'Keeps your CRM updated automatically — no manual data entry.',
    setupPrice: PRICES.AGENT_SETUP,
    monthlyPrice: PRICES.AGENT_MONTHLY,
    annualPrice: null,
    salesTag: 'Show the Money',
    ctaLabel: 'Add This Agent',
    ctaDestination: '/request',
    features: [
      'Auto-updates contact records',
      'Logs all interactions',
      'Tracks deal stages',
      'Works with major CRM platforms',
    ],
    badge: null,
    stripeSetupPriceId: 'REPLACE_WITH_STRIPE_CRM_AGENT_SETUP_PRICE_ID',
    stripeMonthlyPriceId: 'REPLACE_WITH_STRIPE_CRM_AGENT_MONTHLY_PRICE_ID',
    stripeAnnualPriceId: null,
  },
  {
    id: 'agent-analytics',
    type: 'agent',
    name: 'Analytics Agent',
    shortDescription: 'Tracks what is working, surfaces insights, and tells you what to fix.',
    setupPrice: PRICES.AGENT_SETUP,
    monthlyPrice: PRICES.AGENT_MONTHLY,
    annualPrice: null,
    salesTag: 'Grow Search Traffic',
    ctaLabel: 'Add This Agent',
    ctaDestination: '/request',
    features: [
      'Tracks conversions and traffic',
      'Weekly performance reports',
      'Identifies drop-off points',
      'Recommends improvements',
    ],
    badge: null,
    stripeSetupPriceId: 'REPLACE_WITH_STRIPE_ANALYTICS_AGENT_SETUP_PRICE_ID',
    stripeMonthlyPriceId: 'REPLACE_WITH_STRIPE_ANALYTICS_AGENT_MONTHLY_PRICE_ID',
    stripeAnnualPriceId: null,
  },
];

// ─── Helper Getters ───────────────────────────────────────────────────────────
export const getProduct = (id: string): PricingProduct | undefined =>
  PRODUCTS.find((p) => p.id === id);

export const getWebsiteProduct = (): PricingProduct =>
  PRODUCTS.find((p) => p.id === 'ai-website')!;

export const getStarterWebsiteProduct = (): PricingProduct =>
  PRODUCTS.find((p) => p.id === 'ai-website-starter')!;

export const getAgentProducts = (): PricingProduct[] =>
  PRODUCTS.filter((p) => p.type === 'agent');

/** @deprecated Annual prepay is no longer offered separately. Use getWebsiteProduct(). */
export const getAnnualProduct = (): PricingProduct => getWebsiteProduct();

// ─── Annual Bonus Copy (kept as legacy export — annual prepay is retired) ────
export const ANNUAL_BONUS = {
  headline: `Pay 12 months upfront ($${(FLAGSHIP_MONTHLY * 12).toLocaleString()}) and we'll waive the $${PRICES.AGENT_SETUP} setup on every AI agent you add.`,
  badge: `$${PRICES.AGENT_SETUP} Agent Setup Waived With Annual Prepay`,
  finePrint: `$${PRICES.AGENT_SETUP} setup is waived for standard AI agents added with a 12-month prepaid Flagship plan. Monthly agent fees still apply. Custom integrations and large data projects may require a custom quote.`,
};

// ─── Tap & Earn Partner Program ───────────────────────────────────────────────
// Partner program 2.0 dollars: 30% of first-month payment ($118.50 on Flagship,
// $73.50 on Starter), then 10% of every monthly invoice for life.
export const PARTNER_PROGRAM = {
  perPaidChargeUsd: PRICES.PARTNER_COMMISSION_PER_PAID_CHARGE, // legacy field, kept for back-compat
  customerSetupUsd: 0, // no setup fee in the new ladder
  customerFirstMonthUsd: FLAGSHIP_MONTHLY,
  customerMonthlyUsd: FLAGSHIP_MONTHLY,
  /** Lifetime cap on monthly charges that earn a commission per referral. 0 = no cap. */
  monthlyCommissionCap: 0,
  /** Headline shown publicly on /partners */
  headline: `Earn $${PARTNER_SETUP_COMMISSION_DOLLARS.toFixed(2)} the first month and $${PARTNER_SUBSCRIPTION_COMMISSION_DOLLARS.toFixed(2)} every month after — for life.`,
  subhead: `30% of every first-month Flagship payment, then 10% of every monthly invoice for as long as your referral is a customer.`,
} as const;

// ─── Formatted Price Helpers ──────────────────────────────────────────────────
export const fmt = (n: number): string =>
  n % 1 === 0 ? `$${n.toLocaleString()}` : `$${n.toFixed(2)}`;

// ─── Hosting / Cancellation / Email Policies ─────────────────────────────────
export const POLICIES = {
  /** What's in the monthly — the line we say everywhere customers ask "wait, what hosting?" */
  hostingIncluded: `Domain hosting, SSL, daily backups, AI chatbot, 1 consulting hour with Alma, and ongoing optimization are all included in the monthly. You pay your first month at checkout — there's no separate setup fee.`,

  /** Money-back window. Anchored to the live date, not signup date. */
  refundWindowDays: 30,
  refundLine: `30-day money-back on your first month. The clock starts the day we mark your site live, so you have a full month with the finished site in the wild before the window closes.`,

  /** Monthly cancellation language — after the 12-month commitment. */
  cancelMonthlyLine: `Cancel anytime after the 12-month commitment, no fees, no cancellation hoops. We'll point your domain back to you and pack down the site cleanly.`,

  /** Business-email language. We do NOT host email — customer owns it. */
  businessEmailLine: `Your business email (you@yourbusiness.com) lives on Google Workspace, Microsoft 365, or Zoho — you own the account directly with the provider. We'll walk you through setup the day your domain points at the new site, and you keep the account forever — even if you ever leave us.`,

  /** Short version for use in pricing comparison tables. */
  businessEmailShort: `Business email is set up by you on Google Workspace / Microsoft 365 / Zoho — we walk you through it; you own it.`,

  /** Hosting trap-answer for the Pricing comparison row "do I own anything?" */
  ownershipLine: `You own your domain. You own your business email account. The website code stays on our hosting while you're subscribed; if you ever leave, we hand off a static export so you keep your content.`,
} as const;
