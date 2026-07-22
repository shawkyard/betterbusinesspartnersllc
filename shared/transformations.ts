// ============================================================================
// BBP Website Transformations — typed data model
// ============================================================================
//
// Spec: /home/ubuntu/hawktech-ai/references/showcase-brief-notes.md
//
// Why a typed file (not a CMS): the brief explicitly says "actually build the
// functional public-facing transformation system" and "ability to add future
// cases without redesigning the full site." A flat typed module gives us:
//
//   • A single source of truth that every page (the /transformations gallery,
//     the /transformations/:slug case template, the request-preview page,
//     the homepage when we cross-promote, and the vitest tests) imports from.
//   • Compile-time enforcement that every required brief section is present.
//   • Reviewable diffs when BBP adds a new case.
//
// Shape mirrors the brief's "Case Input Fields" + "Required structural
// sections" lists in pages 22–28 of the SHOWCASE.pdf brief. Anything optional
// is marked optional; anything mandatory by the brief is required by the type.
//
// Status enum is the brief's exact 5 status options. The `disclosure` string
// is required on every case because the brief says "every case must include
// a public disclosure."
//
// `placeholder: true` means the case is "Concept In Development" — the
// gallery card and detail page render in a clearly-labeled placeholder mode
// so BBP can publish the URL today and fill in real content later, without
// ever falsely implying a measured client result.
//
// Required slug rule: must be lowercase + hyphen-only. Validated by the
// vitest contract test in server/transformations.test.ts.

// ── Status options (brief: page 23) ─────────────────────────────────────────
export const TRANSFORMATION_STATUSES = [
  "private-prospect-preview",
  "concept-redesign-demonstration",
  "approved-client-build",
  "live-client-website",
  "verified-results-case-study",
] as const;
export type TransformationStatus = (typeof TRANSFORMATION_STATUSES)[number];

/** Human-readable label for each status (used in case ribbons & gallery filter). */
export const TRANSFORMATION_STATUS_LABELS: Record<TransformationStatus, string> = {
  "private-prospect-preview": "Private Prospect Preview",
  "concept-redesign-demonstration": "Concept Redesign Demonstration",
  "approved-client-build": "Approved Client Build",
  "live-client-website": "Live Client Website",
  "verified-results-case-study": "Verified Results Case Study",
};

// ── Customer goal filter on the gallery (brief: page 26) ────────────────────
export const TRANSFORMATION_GOALS = [
  "calls",
  "appointments",
  "leads",
  "estimates",
  "ecommerce",
  "audience-expansion",
  "service-education",
] as const;
export type TransformationGoal = (typeof TRANSFORMATION_GOALS)[number];

export const TRANSFORMATION_GOAL_LABELS: Record<TransformationGoal, string> = {
  calls: "Calls",
  appointments: "Appointments",
  leads: "Leads",
  estimates: "Estimates",
  ecommerce: "E-commerce",
  "audience-expansion": "Audience expansion",
  "service-education": "Service education",
};

// ── Image asset shape (brief: pages 23 + 28 — browser frame presentation) ───
export type TransformationImage = {
  /** https:// or /manus-storage/ URL. Empty string means "missing approved-image placeholder." */
  url: string;
  /** Required descriptive alt text. */
  alt: string;
  /** Optional human-visible label (e.g. "Original Desktop", "Concept Mobile"). */
  label?: string;
  /** Source attribution (URL or "BBP concept"), shown in the source ledger footer. */
  source?: string;
};

// ── Section 5: Visual difference breakdown (brief: page 25) ─────────────────
// The brief mandates exactly these breakdown categories.
export const VISUAL_DIFFERENCE_CATEGORIES = [
  "hero-and-first-impression",
  "navigation",
  "service-product-presentation",
  "audience-use-case-paths",
  "trust-and-credibility",
  "contact-conversion-action",
  "mobile-experience",
  "real-image-brand-authenticity",
] as const;
export type VisualDifferenceCategory = (typeof VISUAL_DIFFERENCE_CATEGORIES)[number];

export const VISUAL_DIFFERENCE_CATEGORY_LABELS: Record<VisualDifferenceCategory, string> = {
  "hero-and-first-impression": "Hero & first impression",
  navigation: "Navigation",
  "service-product-presentation": "Service / product presentation",
  "audience-use-case-paths": "Audience & use-case paths",
  "trust-and-credibility": "Trust & credibility",
  "contact-conversion-action": "Contact / conversion action",
  "mobile-experience": "Mobile experience",
  "real-image-brand-authenticity": "Real-image / brand authenticity",
};

export type VisualDifferenceBlock = {
  category: VisualDifferenceCategory;
  /** What existed before. */
  before: string;
  /** What BBP changed. */
  after: string;
  /** Why the change matters to a business owner. */
  whyItMatters: string;
};

// ── Section 7: Concept page card on the per-case page gallery ───────────────
export const CONCEPT_PAGE_CATEGORIES = [
  "core",
  "audience-sales",
  "conversion",
  "trust-information",
] as const;
export type ConceptPageCategory = (typeof CONCEPT_PAGE_CATEGORIES)[number];

export const CONCEPT_PAGE_CATEGORY_LABELS: Record<ConceptPageCategory, string> = {
  core: "Core pages",
  "audience-sales": "Audience sales pages",
  conversion: "Conversion pages",
  "trust-information": "Trust & information pages",
};

export type ConceptPage = {
  /** Page name. */
  name: string;
  category: ConceptPageCategory;
  /** Page purpose / customer question this page addresses. */
  purpose: string;
  /** Optional thumbnail (concept screenshot or approved preview). */
  thumbnail?: TransformationImage;
  /** Optional live URL — render only when the page actually exists publicly. */
  liveUrl?: string;
};

// ── Section 6: Page architecture comparison (brief: page 26) ────────────────
export type PageArchitectureSide = {
  /** Heading shown above the column (e.g. "Original Public Website"). */
  heading: string;
  /** Caption beneath the heading (one short sentence). */
  caption: string;
  /** List of page names. Render as numbered list. */
  pages: string[];
};

export type PageArchitecture = {
  /** Section headline (e.g. "From a Compact Website to 20 Focused Patient Pages"). */
  headline: string;
  /** Optional supporting paragraph. */
  takeaway?: string;
  /** Left side — original public website structure. */
  before: PageArchitectureSide;
  /** Right side — BBP concept structure. */
  after: PageArchitectureSide;
};

// ── Annotated callout on the concept hero visual (brief: page 28) ───────────
export type ConceptCallout = {
  /** Number 1–8 per the brief's standardized list. */
  index: number;
  /** Callout label (e.g. "Audience-specific headline"). */
  label: string;
  /** Optional positional hint as a percentage (left%, top%) on the concept image. */
  positionPct?: { left: number; top: number };
};

// ── Optional quantified result row (brief: do NOT claim unless verified) ────
export type TransformationResult = {
  /** Big number, e.g. "+312%", "$48k/mo", "6.4×". */
  metric: string;
  /** Label, e.g. "Organic leads / month". */
  label: string;
  /** Optional verification note (e.g. "Measured 90 days post-launch, GA4."). */
  verifiedBy?: string;
};

// ── Universal case shape ────────────────────────────────────────────────────
export type TransformationCase = {
  // General (brief: page 23)
  /** URL slug. Lowercase + hyphens only. Stable forever. */
  slug: string;
  /** Display name. */
  business: string;
  /** Industry tag (used by the gallery's industry filter). */
  industry: string;
  /** "City, State" or "Service area" etc. */
  location: string;
  /** Type of case (e.g. "Concept Transformation Demonstration"). */
  caseType: string;
  /** Status enum — drives the public ribbon and what claims are allowed. */
  status: TransformationStatus;
  /** ISO date the case was reviewed. */
  reviewedOn: string;
  /** Brief case headline used on the gallery card and the detail hero. */
  headline: string;
  /** One-line transformation idea used on the gallery card. */
  oneLine: string;
  /** Mandatory public disclosure shown prominently on the detail page. */
  disclosure: string;

  // Source URLs (brief: page 23)
  /** Official current website URL. Required. */
  officialWebsiteUrl: string;
  /** Optional published BBP concept URL. */
  conceptWebsiteUrl?: string;
  /** Optional official social URLs. */
  socialUrls?: { label: string; url: string }[];

  // Customer goals — drives the gallery's customer-goal filter
  goals: TransformationGoal[];

  // Hero visual (brief: case hero, page 25)
  hero: {
    /** Wide before image (Original Desktop). */
    before: TransformationImage;
    /** Wide after image (Concept Desktop). */
    after: TransformationImage;
  };

  // Section 2: What the current website already does well (brief: page 25)
  whatWorks?: string[];

  // Section 3: The missed sales-path opportunity (brief: page 25)
  missedOpportunity?: string;

  // Section 4: Full-width before/after viewer images (brief: page 25)
  viewer?: {
    originalDesktop?: TransformationImage;
    conceptDesktop?: TransformationImage;
    originalMobile?: TransformationImage;
    conceptMobile?: TransformationImage;
  };

  // Section 5: Visual difference breakdown (brief: page 25)
  visualDifferences?: VisualDifferenceBlock[];

  // Section 6: Page architecture comparison (brief: page 26)
  pageArchitecture?: PageArchitecture;

  // Section 7: Concept-pages gallery (brief: page 26)
  conceptPages?: ConceptPage[];

  // Section 8: Business value (brief: page 26)
  businessValue?: {
    headline: string;
    points: string[];
    /** Required disclosure paragraph for unverified intended-benefit claims. */
    disclosure: string;
  };

  // Optional verified results (brief: only when measured + approved)
  verifiedResults?: TransformationResult[];

  // Annotated callouts on concept hero (brief: page 28)
  callouts?: ConceptCallout[];

  // Section 9: Image-authenticity statement override (brief: page 26)
  imageAuthenticityStatement?: string;

  // Final CTA (brief: page 26)
  cta?: {
    headline: string;
    body?: string;
    /** Button label, defaults to "Request My Website Transformation Preview". */
    buttonLabel?: string;
  };

  // Gallery / engineering flags
  /** Featured cases bubble to the top of the gallery. */
  featured?: boolean;
  /** Hidden from the gallery entirely. Defaults to true. */
  published?: boolean;
  /** Render as Concept-In-Development placeholder on detail page. */
  placeholder?: boolean;

  // SEO overrides (brief: page 31)
  seoTitle?: string;
  seoDescription?: string;
};

// ── Default copy / disclosure text ────────────────────────────────────────────────
// Re-exported from a sibling module so the seed file (transformationCases
// .ts) can import these without forming an import cycle that triggers a
// temporal-dead-zone runtime error in dev.
export {
  DEFAULT_CONCEPT_DISCLOSURE,
  DEFAULT_BUSINESS_VALUE_DISCLOSURE,
  DEFAULT_IMAGE_AUTHENTICITY_STATEMENT,
  DEFAULT_CTA_HEADLINE,
  DEFAULT_CTA_BODY,
  DEFAULT_CTA_BUTTON_LABEL,
} from "./transformationDefaults";

// ── Lookup helpers ──────────────────────────────────────────────────────────

import { TRANSFORMATION_CASES } from "./transformationCases";

/** Returns the case for a slug, or null. */
export function findTransformationBySlug(slug: string): TransformationCase | null {
  return TRANSFORMATION_CASES.find((c) => c.slug === slug) ?? null;
}

/** Gallery-visible cases: published, featured-first, then array order. */
export function getPublishedTransformations(): TransformationCase[] {
  return TRANSFORMATION_CASES.filter((c) => c.published !== false).sort((a, b) => {
    if (a.featured && !b.featured) return -1;
    if (!a.featured && b.featured) return 1;
    return 0;
  });
}

/** Convenience: every distinct industry across published cases (for filter UI). */
export function getTransformationIndustries(): string[] {
  const set = new Set<string>();
  for (const c of getPublishedTransformations()) set.add(c.industry);
  return Array.from(set).sort();
}

/** Slug validator — used by the contract test. Returns null if valid. */
export function validateSlug(slug: string): string | null {
  if (!slug) return "slug is empty";
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug))
    return `slug must be lowercase letters/digits with single hyphens; got "${slug}"`;
  return null;
}

export { TRANSFORMATION_CASES };
