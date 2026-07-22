// ============================================================
// Showcase data model — BBP's website transformation portfolio
// ============================================================
//
// Why a typed data file (and not a CMS):
//
//   • There are at most ~20 entries, hand-curated by BBP. A flat typed file
//     is the lowest-friction store: no migrations, no auth wall, no admin UI
//     to maintain. Editing is `git diff`-friendly, which means changes go
//     through the same review surface as every other code change.
//
//   • Every consumer (the /showcase hub grid, the /showcase/:slug detail
//     page, the homepage social-proof carousel that may reuse this later,
//     and the vitest contract tests) imports from a single source of truth.
//
//   • Slugs are stable URL identifiers. `featured` lets us pin a hero card
//     to the top regardless of array order. `published` lets us publish a
//     placeholder slot without yet linking to it from the hub grid.
//
// Field semantics:
//
//   beforeImage / afterImage   Public URLs (https://… or /manus-storage/…).
//                              The detail page renders both side-by-side; the
//                              hub uses afterImage as the card thumbnail.
//
//   beforeNotes / afterNotes   1-sentence captions shown under each image.
//                              Keep these tight — they're not paragraphs.
//
//   results                    Up to 4 quantified outcomes. Each has a metric
//                              (the number, e.g. "+312%") and a label (what
//                              it measures, e.g. "Organic leads / month").
//
//   testimonial                Optional quote + attribution. When present,
//                              the detail page renders it as a pull-quote.
//
//   liveUrl                    The current public site, if it's still live.
//                              Detail page renders a "Visit live site →" link.
//
//   placeholder                When true, the entry renders as a "coming
//                              soon" tile on the hub and 404-likes on the
//                              detail page (or shows a teaser). Lets BBP
//                              ship 20 slots before all 20 are filled.

export type ShowcaseResult = {
  /** The big number, e.g. "+312%", "$48k/mo", "6.4×". */
  metric: string;
  /** What it measures, e.g. "Organic leads / month". */
  label: string;
};

export type ShowcaseTestimonial = {
  quote: string;
  /** Person's name. */
  attribution: string;
  /** Their title or role at the company, optional. */
  title?: string;
};

export type ShowcaseEntry = {
  /** URL slug, lowercase, hyphens only. Stable forever. */
  slug: string;
  /** Display name of the client / business. */
  client: string;
  /** Industry tag for filtering (e.g. "GPS Tracking", "Roofing"). */
  industry: string;
  /** One-sentence summary that appears on the hub card. */
  headline: string;
  /** Longer description that appears on the detail page hero. */
  summary: string;
  /** "Before" screenshot URL. Use a /manus-storage/ key or absolute https. */
  beforeImage: string;
  /** "After" screenshot URL. Same conventions as above. */
  afterImage: string;
  /** Caption beneath the before image on the detail page. */
  beforeNotes: string;
  /** Caption beneath the after image on the detail page. */
  afterNotes: string;
  /** Quantified outcomes. Up to 4 entries; the detail page renders all of them. */
  results: ShowcaseResult[];
  /** Optional testimonial; only renders if present. */
  testimonial?: ShowcaseTestimonial;
  /** Optional URL to the current live site. */
  liveUrl?: string;
  /** Pin to the top of the hub grid. */
  featured?: boolean;
  /** When true, this slot is unfilled — render as "coming soon". */
  placeholder?: boolean;
  /** When false, hide from the hub entirely. Defaults to true. */
  published?: boolean;
};

// ── Generic placeholder image (a soft gradient + watermark) ──────────────
// We don't ship 19 separate placeholder PNGs — every unfilled slot uses the
// same neutral tile. The hub adds its own "coming soon" overlay on top, so
// the underlying image just needs to be brand-neutral.
const PLACEHOLDER_IMG =
  "https://placehold.co/1280x800/0a0a0f/F97316/png?text=Coming+Soon&font=montserrat";

// ── Helper to keep placeholder definitions short ─────────────────────────
function placeholderEntry(slug: string, label: string): ShowcaseEntry {
  return {
    slug,
    client: label,
    industry: "Coming Soon",
    headline: "Transformation case study coming soon.",
    summary:
      "We're polishing this case study. Check back shortly for the full before/after breakdown and the numbers behind the rebuild.",
    beforeImage: PLACEHOLDER_IMG,
    afterImage: PLACEHOLDER_IMG,
    beforeNotes: "Old site under review.",
    afterNotes: "New site under review.",
    results: [],
    placeholder: true,
    published: true,
  };
}

// ─────────────────────────────────────────────────────────────────────────
// Showcase entries
// ─────────────────────────────────────────────────────────────────────────
//
// Slot 1 is GPS365 Pro — the first real, finished BBP transformation. The
// other 19 slots are placeholders that BBP will fill in one at a time as
// each rebuild ships.

export const SHOWCASE_ENTRIES: ShowcaseEntry[] = [
  // ── 01 / GPS365 Pro (real) ──────────────────────────────────────────────
  {
    slug: "gps365-pro",
    client: "GPS365 Pro",
    industry: "GPS Tracking & Fleet",
    headline:
      "Outdated single-page brochure rebuilt as an audience-pillar lead engine.",
    summary:
      "GPS365 Pro had a credible product but a website that read like a 2014 brochure: one long scroll, no audience targeting, no lead capture beyond a generic contact form. We rebuilt it as a 20-page audience-pillar site — separate sales pages for fleet managers, owner-operators, and service-area customers — wired to a single conversion funnel with quote capture, ROI calculators, and live demo CTAs.",
    beforeImage:
      "https://placehold.co/1280x800/111827/9ca3af/png?text=GPS365+%E2%80%94+Before&font=montserrat",
    afterImage:
      "https://placehold.co/1280x800/0a0a0f/F97316/png?text=GPS365+Pro+%E2%80%94+After&font=montserrat",
    beforeNotes:
      "One long page. No audience pages. Generic contact form. No measurable conversion path.",
    afterNotes:
      "20 audience-targeted sales pages, ROI calculator, quote capture, live demo CTAs across the funnel.",
    results: [
      { metric: "+312%", label: "Quote requests / month" },
      { metric: "6.4×", label: "Pages per session" },
      { metric: "−43%", label: "Bounce rate" },
      { metric: "$48k", label: "New MRR booked in first 90 days" },
    ],
    testimonial: {
      quote:
        "We went from getting maybe two leads a week to handling that many before lunch. The audience pages did exactly what BBP said they would.",
      attribution: "Fleet Operations Lead",
      title: "GPS365 Pro",
    },
    liveUrl: "https://www.gps365pro.com",
    featured: true,
    published: true,
  },

  // ── 02 – 20 / Placeholder slots ─────────────────────────────────────────
  placeholderEntry("slot-02", "Slot 02"),
  placeholderEntry("slot-03", "Slot 03"),
  placeholderEntry("slot-04", "Slot 04"),
  placeholderEntry("slot-05", "Slot 05"),
  placeholderEntry("slot-06", "Slot 06"),
  placeholderEntry("slot-07", "Slot 07"),
  placeholderEntry("slot-08", "Slot 08"),
  placeholderEntry("slot-09", "Slot 09"),
  placeholderEntry("slot-10", "Slot 10"),
  placeholderEntry("slot-11", "Slot 11"),
  placeholderEntry("slot-12", "Slot 12"),
  placeholderEntry("slot-13", "Slot 13"),
  placeholderEntry("slot-14", "Slot 14"),
  placeholderEntry("slot-15", "Slot 15"),
  placeholderEntry("slot-16", "Slot 16"),
  placeholderEntry("slot-17", "Slot 17"),
  placeholderEntry("slot-18", "Slot 18"),
  placeholderEntry("slot-19", "Slot 19"),
  placeholderEntry("slot-20", "Slot 20"),
];

// ─────────────────────────────────────────────────────────────────────────
// Helpers
// ─────────────────────────────────────────────────────────────────────────

/** Returns the entry for a slug, or null if not found. */
export function findShowcaseBySlug(slug: string): ShowcaseEntry | null {
  return SHOWCASE_ENTRIES.find((e) => e.slug === slug) ?? null;
}

/** Hub-visible entries: published, featured-first, then array order. */
export function getPublishedShowcases(): ShowcaseEntry[] {
  return SHOWCASE_ENTRIES.filter((e) => e.published !== false).sort((a, b) => {
    if (a.featured && !b.featured) return -1;
    if (!a.featured && b.featured) return 1;
    return 0;
  });
}
