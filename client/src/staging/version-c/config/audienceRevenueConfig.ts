/**
 * Version C — Audience Revenue System
 * Central configuration for the staging build at /audience-revenue-system-preview
 *
 * IMPORTANT
 * - Every public string and price on the staging page reads from this file.
 * - Every claim, testimonial, statistic, office, or guarantee has an `approvedForPublic` boolean.
 * - Items default to `approvedForPublic: false` and render as a clearly labeled placeholder
 *   until the founder explicitly approves them.
 * - This file does NOT modify the live `/` homepage. The live page still reads from
 *   `shared/pricing.ts` and is unchanged.
 */

// ───────────────────────────────────────────────────────────────────────────────
// OfferConfig — every dollar figure lives here, never hardcoded into JSX
// ───────────────────────────────────────────────────────────────────────────────
export type OfferTier = {
  id: string;
  active: boolean;                  // false = hidden from staging UI
  label: string;
  shortTagline: string;
  setupCents: number;               // one-time setup fee in cents
  monthlyCents: number;             // recurring monthly fee in cents (0 = no monthly)
  audiencePages: number;            // sales-page count, drives copy throughout
  consultingHoursPerMonth: number;
  includes: string[];
  notIncluded: string[];
  bestFor: string;
  highlight?: boolean;
};

export const OFFER_TIERS: OfferTier[] = [
  {
    id: "ars-core",
    active: true,
    label: "Audience Revenue System — Core",
    shortTagline: "Find and convert the audiences your current site is missing.",
    setupCents: 149_500, // $1,495 to start
    monthlyCents: 49_500, // $495/mo (begins only after BBP marks the system live)
    audiencePages: 10,
    consultingHoursPerMonth: 1,
    includes: [
      "Opportunity scan of your current website",
      "10 audience-targeted sales pages designed for the customer types you actually sell to",
      "All pages built on the BBP Sales Page Formula",
      "Alma AI chat trained on your business",
      "Lead capture and Google Business Profile setup",
      "Domain hosting included",
      "Monthly review and optimization (1 consulting hour)",
    ],
    notIncluded: [
      "Business email (you keep your own Google Workspace / Microsoft 365 / Zoho)",
      "Paid advertising spend",
    ],
    bestFor: "Service businesses that already get traffic but lose audiences who don't see themselves on the site.",
    highlight: true,
  },
  {
    id: "ars-premium",
    active: false, // gated until founder approves
    label: "Audience Revenue System — Premium",
    shortTagline: "Audience pages + sales messaging engine + dedicated consulting.",
    setupCents: 299_500,
    monthlyCents: 99_500,
    audiencePages: 20,
    consultingHoursPerMonth: 4,
    includes: [
      "Everything in Core",
      "20 audience-targeted sales pages",
      "AI sales messaging engine across SMS/email",
      "Dedicated monthly performance review (4 consulting hours)",
    ],
    notIncluded: [
      "Business email",
      "Paid advertising spend",
    ],
    bestFor: "Higher-ticket service businesses with multiple audience segments and a dedicated sales motion.",
  },
  {
    id: "paid-audit-wedge",
    active: false, // disabled by default — founder chooses free scan vs paid audit
    label: "Paid Opportunity Audit",
    shortTagline: "Detailed audience-opportunity report applied 100% to your setup if you proceed.",
    setupCents: 9_700, // $97
    monthlyCents: 0,
    audiencePages: 0,
    consultingHoursPerMonth: 0,
    includes: [
      "Audience-opportunity report",
      "Three recommended audience pages",
      "Estimated conversion lift framework",
      "$97 credited toward setup if you continue",
    ],
    notIncluded: [],
    bestFor: "Owners who want a deeper review before committing.",
  },
];

// ───────────────────────────────────────────────────────────────────────────────
// LeadMagnetConfig — controls the hero intake mode
// ───────────────────────────────────────────────────────────────────────────────
export type LeadMagnetMode = "free-scan" | "paid-audit";
export const LEAD_MAGNET_MODE: LeadMagnetMode = "free-scan";

// ───────────────────────────────────────────────────────────────────────────────
// TermsConfig — every legal/policy string. Each has approvedForPublic.
// ───────────────────────────────────────────────────────────────────────────────
export type TermsEntry = {
  id: string;
  label: string;          // short label for the terms-transparency section
  body: string;           // the actual public sentence
  approvedForPublic: boolean;
};

export const TERMS: TermsEntry[] = [
  {
    id: "billing-trigger",
    label: "When monthly billing starts",
    body: "Monthly billing begins only after Better Business Partners marks your system live. We do not bill the monthly fee during the build window.",
    approvedForPublic: true,
  },
  {
    id: "refund-window",
    label: "Money-back window",
    body: "If you are not satisfied with what we build, request a refund of the setup fee within 30 days of the live date.",
    approvedForPublic: false, // Founder review pending — language is intentionally cautious
  },
  {
    id: "cancellation",
    label: "Cancellation",
    body: "Cancel the monthly subscription at any time. Active sales pages stay live through your final paid month.",
    approvedForPublic: false,
  },
  {
    id: "ownership",
    label: "Page ownership",
    body: "You retain ownership of your sales-page content and brand assets. The BBP-built page is operated and hosted by Better Business Partners while your subscription is active.",
    approvedForPublic: false,
  },
  {
    id: "hosting",
    label: "Hosting",
    body: "Domain hosting is included while your subscription is active. Business email is separate and lives on your own Google Workspace, Microsoft 365, or Zoho account.",
    approvedForPublic: true,
  },
  {
    id: "build-time",
    label: "Build window",
    body: "First-draft audience pages typically ship within a few business days. Final live date depends on customer review and content approval.",
    approvedForPublic: true,
  },
  {
    id: "scope",
    label: "Scope",
    body: "The Audience Revenue System covers strategy, sales-page content, layout, and ongoing review. It does not include paid advertising spend or third-party software fees.",
    approvedForPublic: true,
  },
];

// ───────────────────────────────────────────────────────────────────────────────
// ProofRegistry — every testimonial, stat, logo, video gated until approved
// ───────────────────────────────────────────────────────────────────────────────
export type ProofItem = {
  id: string;
  type: "testimonial" | "stat" | "logo" | "video" | "casestudy";
  text?: string;
  attribution?: string;
  permissionReceived: boolean;
  approvedForPublic: boolean;
  displayStatus: "live" | "draft" | "withheld";
};

export const PROOF_REGISTRY: ProofItem[] = [
  // Intentionally empty on staging — placeholder UI renders instead.
  // Founder can add approved items later (with permissionReceived = true).
];

// ───────────────────────────────────────────────────────────────────────────────
// PartnerConfig — controls the partner program presence
// ───────────────────────────────────────────────────────────────────────────────
export type PartnerConfig = {
  publiclyActive: boolean;
  commissionLanguage: "draft-internal" | "approved-public" | "withheld";
  draftCommissionPercent: number;          // for internal/staging display only
  draftDurationLabel: string;              // e.g. "for the lifetime of the customer"
  exclusions: string[];
  applicationFormActive: boolean;
};

export const PARTNER_CONFIG: PartnerConfig = {
  publiclyActive: false,
  commissionLanguage: "draft-internal",
  draftCommissionPercent: 20,
  draftDurationLabel: "12 months from each paid invoice (subject to final approval)",
  exclusions: [
    "Refunded charges do not qualify for commission.",
    "Chargebacks reverse the commission.",
    "Partner attribution requires a tracked link click before checkout.",
  ],
  applicationFormActive: true, // form open, but no public lifetime promise
};

// ───────────────────────────────────────────────────────────────────────────────
// DemoRegistry — every demo audience page is labeled
// ───────────────────────────────────────────────────────────────────────────────
export type DemoEntry = {
  slug: string;
  industry: string;
  audienceLabel: string;       // e.g. "Homeowners replacing aging HVAC systems"
  thumbnail?: string;
  status: "demonstration" | "verified-customer" | "concept";
  blurb: string;
};

export const DEMO_REGISTRY: DemoEntry[] = [
  {
    slug: "hvac",
    industry: "HVAC",
    audienceLabel: "Homeowners replacing aging HVAC systems",
    status: "demonstration",
    blurb: "Audience-specific page built to convert homeowners researching system replacement vs repair.",
  },
  {
    slug: "roofing",
    industry: "Roofing",
    audienceLabel: "Storm-damage homeowners and insurance claim filers",
    status: "demonstration",
    blurb: "Audience page that meets storm-affected homeowners with insurance-claim guidance.",
  },
  {
    slug: "electrical",
    industry: "Electrical",
    audienceLabel: "Commercial property managers handling tenant requests",
    status: "demonstration",
    blurb: "B2B audience page positioned for commercial property managers, not homeowners.",
  },
];

// ───────────────────────────────────────────────────────────────────────────────
// ContactConfig — phone, calendar, email, text behavior
// ───────────────────────────────────────────────────────────────────────────────
export const CONTACT_CONFIG = {
  phoneE164: "+18016248688",
  phoneDisplay: "801-624-8688",
  email: "sales@wastachgroiai.com",
  textEnabled: false,                       // tap-to-text only when operationally ready
  calendarBookingUrl: "/start",             // routes to existing intake until founder swaps in Calendly etc
  ownerName: "Alma",                       // displayed in HumanTrustAndContactSection
  ownerTitle: "Founder, Better Business Partners",
};

// ───────────────────────────────────────────────────────────────────────────────
// AnalyticsEventMap — every event the staging page will fire
// ───────────────────────────────────────────────────────────────────────────────
export const ANALYTICS_EVENT_MAP = {
  pageView: "vc_page_view",
  heroPrimaryCta: "vc_hero_primary_cta_click",
  heroSecondaryCta: "vc_hero_secondary_cta_click",
  heroPhoneCta: "vc_hero_phone_click",
  scanFormSubmitted: "vc_scan_form_submitted",
  scanFormError: "vc_scan_form_error",
  audienceDemoCardClick: "vc_audience_demo_card_click",
  monthlyValueCardClick: "vc_monthly_value_card_click",
  pricingCardCtaClick: "vc_pricing_cta_click",
  faqExpand: "vc_faq_expand",
  finalCtaClick: "vc_final_cta_click",
  mobileStickyCtaClick: "vc_mobile_sticky_cta_click",
  partnerApplyClick: "vc_partner_apply_click",
  partnerApplySubmitted: "vc_partner_apply_submitted",
  galleryCardClick: "vc_demo_gallery_card_click",
  sampleReportClick: "vc_sample_report_click",
  almaSectionView: "vc_alma_section_view",
  callbackRequested: "vc_callback_requested",
  termsLinkClick: "vc_terms_link_click",
} as const;

// ───────────────────────────────────────────────────────────────────────────────
// Copy — the headline strings. Centralized so founder can edit one file.
// ───────────────────────────────────────────────────────────────────────────────
export const COPY = {
  brand: "Better Business Partners",
  staging: {
    banner: "STAGING — Version C preview · not the live page",
    privatePath: "/audience-revenue-system-preview",
  },
  hero: {
    eyebrow: "The Audience Revenue System",
    headline: "Your website may already be losing customers because it speaks too generally.",
    sub: "Better Business Partners scans your site, identifies the audience-revenue you're missing, and builds dedicated sales pages designed to convert those specific customer types.",
    primaryCta: "Find My Missed-Audience Opportunities",
    primaryCtaSubline: "Free scan · no credit card · no proposal call required",
    secondaryCta: "Show me how it works",
    secondaryCtaHref: "#how-it-works",
    humanCta: "Talk to a human",
    humanCtaHref: "tel:+18016248688",
    trustMicrocopy: "We don't sell ads. We don't sell traffic. We build the pages that turn the traffic you already have into customers.",
  },
  comparison: {
    eyebrow: "Why this is different",
    headline: "A single generic homepage vs. a system of audience-specific sales pages.",
    sub: "Most local-business websites have one page asking everyone to convert. Audience-specific pages speak to one customer type each and convert at multiples of a generic homepage.",
  },
  branchVisual: {
    eyebrow: "The opportunity branch",
    headline: "One business. Multiple audience paths. Each one is a separate opportunity.",
    sub: "We diagram the audiences your current site is failing to convert, then build a page for each one.",
  },
  demoCards: {
    eyebrow: "Audience demos",
    headline: "Examples of audience-specific pages, by industry.",
    sub: "These are demonstration builds, not customer testimonials. Click any card to view the full audience page.",
  },
  process: {
    eyebrow: "How it works",
    headline: "Five steps from scan to live.",
    steps: [
      { n: 1, title: "Scan",       body: "Submit your URL. We map the audiences your current site addresses well and the ones it misses." },
      { n: 2, title: "Recommend", body: "We propose 3–10 audience-specific sales pages, ranked by opportunity." },
      { n: 3, title: "Build",     body: "We design and write each page on the BBP Sales Page Formula. First drafts within a few business days." },
      { n: 4, title: "Review",    body: "You review every page. We revise until each one feels right." },
      { n: 5, title: "Mark Live", body: "We mark your system live. Monthly billing begins only at this point." },
    ],
  },
  sampleReport: {
    eyebrow: "Sample opportunity report",
    headline: "What the scan delivers (sample for demonstration).",
    sub: "Real reports are tailored to your URL, your industry, and your audiences.",
    labelTag: "DEMO REPORT — sample data",
  },
  monthlyValue: {
    eyebrow: "What the monthly subscription covers",
    headline: "Your pages are not a one-time delivery. They are a service.",
    sub: "The monthly subscription keeps your audience pages running, converting, and improving.",
    cards: [
      { icon: "uptime",     title: "Hosting & uptime",          body: "Domain hosting, SSL, and uptime monitoring stay handled while you're a customer." },
      { icon: "review",     title: "Monthly performance review", body: "One consulting hour each month to review what is converting and what to adjust." },
      { icon: "ai",         title: "Alma AI chatbot updates",   body: "Alma stays trained on your latest pages, services, and FAQs." },
      { icon: "copy",       title: "Copy refresh",              body: "Headlines, offers, and CTAs are refreshed as your audience feedback comes in." },
      { icon: "audience",   title: "New audience pages",        body: "Add or swap audience pages as your business evolves." },
      { icon: "support",    title: "Human support",             body: "Phone and email support from a real person, not a ticket queue." },
    ],
  },
  pricing: {
    eyebrow: "Pricing",
    headline: "Setup. Then monthly only when we mark you live.",
    sub: "Centralized in OfferConfig — founder can change a single file and the entire site updates.",
  },
  faq: {
    eyebrow: "FAQ",
    headline: "The questions we get most often.",
  },
  trust: {
    eyebrow: "Talk to a human",
    headline: "A real person reviews every audience page before it ships.",
    sub: "Alma AI accelerates the work. Humans approve it.",
  },
  alma: {
    eyebrow: "Alma AI",
    headline: "An intelligence layer, not a replacement.",
    sub: "Alma drafts, organizes, and answers customer questions on your live pages. The Better Business Partners team reviews and approves every page before launch.",
  },
  founder: {
    eyebrow: "Founding partner program",
    headline: "Early partners get founding terms.",
    sub: "We're opening a limited number of founding-partner slots. Final commission structure is still being finalized — apply to be considered.",
  },
  finalCta: {
    eyebrow: "Ready",
    headline: "Find the audiences your website is missing.",
    sub: "Free scan. No credit card. No proposal call. You'll see your audience-opportunity report within a few business days.",
    primary: "Find My Missed-Audience Opportunities",
    secondary: "See the pricing",
    secondaryHref: "#pricing",
  },
  footer: {
    tagline: "Better Business Partners — finding the audiences your website is missing, and building the pages that convert them.",
    legalDraftLine: "STAGING — Version C preview. Pricing, terms, and proof claims are subject to founder's final approval before public launch.",
  },
} as const;

// ───────────────────────────────────────────────────────────────────────────────
// FAQ entries — every answer pulled here, not hardcoded
// ───────────────────────────────────────────────────────────────────────────────
export const FAQ_ENTRIES: { q: string; a: string }[] = [
  {
    q: "What exactly is the Audience Revenue System?",
    a: "It is a scan + a set of audience-specific sales pages + a monthly review service. Instead of one homepage trying to convert every visitor, you get a dedicated page for each customer audience you serve.",
  },
  {
    q: "How is this different from a regular website?",
    a: "A regular website has one homepage speaking to everyone. The Audience Revenue System builds one sales page per audience, each one written for that specific customer type. Audience-specific pages typically convert at multiples of a generic homepage.",
  },
  {
    q: "When does monthly billing start?",
    a: "Only after we mark your system live. The setup fee covers the build. The monthly fee covers hosting, ongoing review, and audience-page updates after launch.",
  },
  {
    q: "What happens if I don't like what you build?",
    a: "We revise. The setup fee is refundable within 30 days of the live date if the system does not meet expectations. (Pending founder's final policy approval.)",
  },
  {
    q: "How fast do my audience pages go live?",
    a: "First drafts typically ship within a few business days. Final live date depends on how quickly you review and approve each page.",
  },
  {
    q: "Do I own the pages?",
    a: "You own your content and your brand. The BBP-built pages are operated and hosted by Better Business Partners while your subscription is active.",
  },
  {
    q: "What if I already have a website?",
    a: "Most of our customers do. We don't replace your homepage — we add audience-specific sales pages that work alongside it and capture audiences your current site is missing.",
  },
  {
    q: "Do I get a business email?",
    a: "Business email is separate — you set it up on Google Workspace, Microsoft 365, or Zoho. You own it forever. We walk you through it.",
  },
  {
    q: "Why does monthly cost less than an agency?",
    a: "Agencies bill for hours. We bill for an outcome — audience pages that stay current and continue converting. Alma AI handles the heavy lifting; humans review and approve every page.",
  },
  {
    q: "Can I cancel?",
    a: "Yes. Cancel the monthly subscription at any time. Active pages stay live through your final paid month. (Pending founder's final cancellation policy approval.)",
  },
  {
    q: "Is this pay-per-click advertising?",
    a: "No. We do not run paid ads. We build the pages that convert the traffic you already have.",
  },
  {
    q: "Do you guarantee leads?",
    a: "No company can honestly guarantee leads. What we guarantee is the build itself: audience pages designed and reviewed by humans, refreshed monthly, refunded if you're not satisfied.",
  },
  {
    q: "Does Alma AI replace a human?",
    a: "No. Alma is the intelligence layer that drafts and answers questions on your live pages. Every page is reviewed and approved by a human before launch.",
  },
  {
    q: "Who owns Better Business Partners?",
    a: "Alma is the founder voice. You can reach Alma directly through the contact section.",
  },
  {
    q: "How do I become a referral partner?",
    a: "Apply through the partner program page. Final commission terms are still being approved — applicants will receive founding-partner terms.",
  },
];

// ───────────────────────────────────────────────────────────────────────────────
// Helpers
// ───────────────────────────────────────────────────────────────────────────────
export function formatPrice(cents: number): string {
  if (cents === 0) return "Included";
  if (cents % 100 === 0) return `$${(cents / 100).toLocaleString("en-US")}`;
  return `$${(cents / 100).toFixed(2)}`;
}

export function getActiveTiers(): OfferTier[] {
  return OFFER_TIERS.filter((t) => t.active);
}

export function getPublicTerms(): TermsEntry[] {
  return TERMS.filter((t) => t.approvedForPublic);
}

export function getDisplayableProof(): ProofItem[] {
  return PROOF_REGISTRY.filter((p) => p.approvedForPublic && p.displayStatus === "live");
}
