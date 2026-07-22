// ============================================================================
// shared/caseStudies.ts
// ----------------------------------------------------------------------------
// In-house long-form case studies (BBP "10 Spots" teardown format).
//
// These are different from `/transformations` — Transformations is a gallery of
// before/after thumbnails. Case Studies are the narrative deep-dives on the
// projects where we have permission to publish full strategic teardowns.
//
// Adding a new case study = append a new object to CASE_STUDIES below and
// (optionally) build a dedicated detail page that consumes the data.
// The index page at /case-studies reads this file for the listing tiles.
// ============================================================================

export interface CaseStudySpot {
  /** "Spot 01" / "Spot 02" — kept as the original numbering from the teardown. */
  number: string;
  /** Short headline for this spot, e.g. "The navigation". */
  title: string;
  /** Subhead phrased as a question. */
  question: string;
  /** Headline metric on the lift card (e.g. "6", "$0 → $$$", "3 calcs"). */
  liftValue: string;
  /** Caption under the lift value. */
  liftLabel: string;
  /** "Diagnosis" body — what was broken. May contain inline italics via *…*. */
  diagnosis: string[];
  /** "Prescription" body — what we did. */
  prescription: string[];
}

export interface CaseStudy {
  /** URL slug under /case-studies/<slug>. */
  slug: string;
  /** Human-readable client name. */
  client: string;
  /** Industry tag for the index card. */
  industry: string;
  /** One-line punch shown on the index card. */
  tagline: string;
  /** Hero eyebrow line. */
  eyebrow: string;
  /** Main hero headline (HTML-safe; <em>…</em> renders italic). */
  heroHeadline: string;
  /** Hero supporting paragraph. */
  heroLede: string;
  /** Before URL string for the URL bar mock. */
  beforeUrl: string;
  /** After URL string for the URL bar mock. */
  afterUrl: string;
  /** Optional real screenshot of the original site. */
  beforeImageUrl?: string;
  /** Headline numbers under the hero ("0 → 6"). */
  heroStats: { before: string; after: string; label: string }[];
  /** "Scoreboard" diff rows — the at-a-glance before/after comparison table. */
  scoreboard: { dimension: string; before: string; after: string }[];
  /** The 10 (or fewer) spot-by-spot teardown entries. */
  spots: CaseStudySpot[];
  /** "By the Numbers" results panel for the bottom of the case study. */
  resultsGrid: { label: string; before: string; after: string; description: string }[];
  /** Big-picture closing pull quote. */
  bigPicture: { strikethrough: string; rest: string; emphasis: string };
  /** Whether the case study is fully published (true) or "coming soon" (false). */
  published: boolean;
  /** Optional date the case study was published, ISO-style. */
  publishedAt?: string;
}

export const CASE_STUDIES: readonly CaseStudy[] = [
  // ---------------------------------------------------------------------------
  // 01 — IM Testing Services
  // ---------------------------------------------------------------------------
  {
    slug: "im-testing-services",
    client: "Intermountain Testing Services",
    industry: "Construction Materials Testing",
    tagline:
      "We took a brochure website and turned it into a revenue-generating machine. Same business. Same certifications. Radically different math.",
    eyebrow: "Case Study · Intermountain Testing Services",
    heroHeadline:
      "We took a brochure website and turned it into a <em>revenue-generating machine.</em>",
    heroLede:
      "A spot-by-spot breakdown of every change we made — and the conversion logic behind each one. Same business. Same services. Same certifications. Radically different math.",
    beforeUrl: "imtestingservices.com",
    afterUrl: "imtestingservices.mylocal.city",
    beforeImageUrl:
      "/manus-storage/im-testing-services-before_239ec4ac.png",
    heroStats: [
      { before: "0", after: "6", label: "Audience Landing Pages" },
      { before: "0", after: "3", label: "ROI Calculators" },
      { before: "1", after: "14", label: "Conversion Paths" },
      { before: "0", after: "1", label: "AI Sales Agent" },
    ],
    scoreboard: [
      {
        dimension: "Strategy",
        before: "“Here’s what we do”",
        after: "“Here’s what’s costing you — and how we fix it”",
      },
      {
        dimension: "Audience targeting",
        before: "One generic page for everyone",
        after: "6 audience-specific paths (GC, Developer, A&E, DOT, Industrial, Homeowner)",
      },
      {
        dimension: "Hero message",
        before: "Category label (“Concrete, Asphalt & Soil Testing”)",
        after: "Provocative pain question + ROI hook",
      },
      {
        dimension: "Value proposition",
        before: "Single-layer (“we provide testing”)",
        after:
          "Dual-layer (“we save your project money, so you can deliver yours on time and on budget”)",
      },
      {
        dimension: "Pain language",
        before: "None. Zero. Nowhere on the page.",
        after: "Named pains in the buyer’s voice on every audience page",
      },
      {
        dimension: "Proof & credibility",
        before: "Bullet list of acronyms buried at the bottom",
        after: "Trust strip on every page + named project categories",
      },
      {
        dimension: "Conversion mechanics",
        before: "One generic “Comment or Message” form",
        after: "ROI calculators · audience-routed quote requests · AI sales agent · free audit",
      },
      {
        dimension: "Email of record",
        before: "imtesting@comcast.net",
        after: "Routed, tracked, multi-channel intake",
      },
      {
        dimension: "Mobile experience",
        before: "Re-flowed desktop with tiny tap targets",
        after: "Mobile-first, thumb-zone CTAs, instant-call buttons",
      },
      {
        dimension: "SEO posture",
        before: "Generic meta, no schema, no keywords beyond title",
        after: "Audience & service schema, technical keyword coverage, geo terms",
      },
      {
        dimension: "Sales feedback loop",
        before: "None — leads go to an inbox",
        after: "Every lead tagged by audience, pain, and revenue intent",
      },
    ],
    spots: [
      {
        number: "Spot 01",
        title: "The navigation",
        question: "Who is this website actually for?",
        liftValue: "6",
        liftLabel: "Audiences served instead of 1",
        diagnosis: [
          "The old menu treats every visitor identically. Four buttons named after *what they sell*, not *who’s buying*. A general contractor on a $40M build, a homeowner pouring a driveway, a DOT engineer on a Superpave job, and an architect doing spec compliance all land on the same wall of text and have to translate it themselves.",
          "Translation work is the most expensive thing you can ask a buyer to do. Most of them won’t bother.",
        ],
        prescription: [
          "Audience-first navigation. The moment someone arrives, they self-select into *their world*. From that click forward, every word, example, certification highlight, calculator input, and form field is written for them — not the average of all of them.",
          "Self-selection is the first conversion event. We made it a single tap instead of a buried decision.",
        ],
      },
      {
        number: "Spot 02",
        title: "The hero section",
        question: "What’s the first sentence worth?",
        liftValue: "$0 → $$$",
        liftLabel: "Pain & ROI hook above the fold",
        diagnosis: [
          "The old hero answers a question nobody asked: *“what do you do?”* It’s a category label, not a sales pitch. The two buttons say “Concrete Testing Services” and “Client Consultation” — both describe activities, neither describes outcomes.",
          "Above-the-fold real estate is the most expensive square footage on the internet. This site used it to identify itself.",
        ],
        prescription: [
          "The new hero leads with the question keeping the buyer awake at night: *“How much is one failed pour costing your project?”* Then it tells them why we exist — to keep that loss off their desk — and hands them a ROI calculator to find their actual number in 90 seconds.",
          "Pain → consequence → tool → CTA. Every word in the hero is doing financial work.",
        ],
      },
      {
        number: "Spot 03",
        title: "The audiences",
        question: "Who are we talking to today?",
        liftValue: "6 paths",
        liftLabel: "Versus one homepage for all",
        diagnosis: [
          "A general contractor doesn’t buy testing the same way a homeowner does. A DOT engineer doesn’t care about the same certifications a developer cares about. An architect’s pain (“does this spec get met?”) is not an industrial operator’s pain (“did the HDPE weld hold?”).",
          "The old site forces every one of them to read the same generic page and translate. Most don’t.",
        ],
        prescription: [
          "Six audience pages — each one written, designed, and proofed for a single buyer type. Different headline. Different pain. Different certifications surfaced. Different case study. Different ROI calculator inputs. Different CTA.",
          "Each audience page is a productized landing page, not a copywriting exercise.",
        ],
      },
      {
        number: "Spot 04",
        title: "The provocative questions",
        question: "Does the page ever name the buyer’s pain?",
        liftValue: "14",
        liftLabel: "Named pains, in the buyer’s voice",
        diagnosis: [
          "The old site never asks the buyer anything. Not one question. The entire page is the company talking about the company in the voice of an internal mission statement. **It is structurally impossible for a visitor to feel seen on this site.**",
          "When a website never names your pain, the visitor concludes — correctly — that the company doesn’t understand it.",
        ],
        prescription: [
          "We interviewed the people the business actually wants to sell to, captured their exact pain language, and put it back on the page *as questions in their own voice.* Then we attached the dollar consequence to each one.",
          "A buyer scrolling this site doesn’t think “they sell testing.” They think *“they know what’s killing me.”* That’s the gap between a brochure and a sales conversation.",
        ],
      },
      {
        number: "Spot 05",
        title: "The value proposition",
        question: "Why should anyone hire you?",
        liftValue: "2-layer",
        liftLabel: "Help them help their customers",
        diagnosis: [
          "The old value prop is a bullet list of capabilities. “Materials Pre-Qualifications & Submittals.” That’s a service line item, not a reason to buy. The buyer has to do all the work of translating capability → benefit → consequence on their own.",
        ],
        prescription: [
          "We rewrote the value prop in *two layers*. Layer 1: what we save *you* directly (time, dollars, exposure). Layer 2: what we make possible for *your customer* (their build, their road, their facility — done right). Most B2B services stop at Layer 1. Layer 2 is where loyalty and referrals are made.",
        ],
      },
      {
        number: "Spot 06",
        title: "The services",
        question: "Are these services or text walls?",
        liftValue: "Cards",
        liftLabel: "Outcomes & proof per service",
        diagnosis: [
          "The old services section is three paragraphs of dense, undifferentiated prose under a navy-blue header bar. There’s no visual scan path. No outcomes. No certifications attached to the service. No proof. The reader either commits to a wall of text or bounces.",
        ],
        prescription: [
          "Service cards. Each one names the service, the certifications that back it, the buyer-relevant outcome, and three proof points scannable in 4 seconds. The same 30 years of expertise — packaged for someone who’s scrolling on a phone in a job-site truck.",
        ],
      },
      {
        number: "Spot 07",
        title: "The credibility",
        question: "Where are your certifications hiding?",
        liftValue: "Top & Bottom",
        liftLabel: "Certs visible on every page",
        diagnosis: [
          "The old site has *genuinely impressive* credentials — AASHTO, ICC, UDOT Superpave, FAA, USACE, CCRL, WAQTC. And it hides them in a black-and-white bullet list six scrolls below the fold. A buyer might never see them. They certainly don’t see them at the decision moment.",
        ],
        prescription: [
          "Trust strip elevated to the top — visible on *every* audience page, every service page, every form. The exact same credentials, restructured as a confidence signal at the point of decision. Plus a strip of named project categories that turn abstract certifications into “we’ve done buildings like yours.”",
        ],
      },
      {
        number: "Spot 08",
        title: "The ROI calculators",
        question: "Does the site quantify anything?",
        liftValue: "3 calcs",
        liftLabel: "Built into the page itself",
        diagnosis: [
          "The old site never quantifies anything. Not the cost of a problem, not the value of the service, not the gap between the two. Without numbers, the buyer compares vendors on price (lowest wins) instead of value (best wins).",
          "This is the single biggest unforced error a B2B website can make.",
        ],
        prescription: [
          "Three calculators — *Cost of a Failed Pour*, *Inspection Delay ROI*, and *Pre-Qual Approval Speed*. Each one lets the buyer plug in their own project numbers and walk away with a personal dollar figure for their pain. Then the CTA appears beside the result: *“we prevent this for less than this.”*",
          "The calculator *is the sales pitch.* It does the math for the buyer and frames the service in the only language a developer or GC actually cares about.",
        ],
      },
      {
        number: "Spot 09",
        title: "The lead capture",
        question: "Generic form, or smart routing?",
        liftValue: "AI Agent",
        liftLabel: "+ smart-routed quote intake",
        diagnosis: [
          "The old form is a textarea labeled “Comment or Message.” It is, structurally, an email-to-a-stranger box. Every submission is the same generic blob. There’s no audience routing, no urgency, no intent-tagging, no follow-up automation. The lead lands in `imtesting@comcast.net` and the sales cycle starts cold.",
        ],
        prescription: [
          "A four-step form that tags every lead by audience, urgency, and revenue-intent before submit. A promise of 4-hour routing. Plus an AI sales agent on standby for the prospect who isn’t ready to fill a form but wants a number *now.*",
          "Every inbound is pre-qualified, pre-tagged, and pre-prioritized before a human ever reads it. The sales team starts the conversation already knowing what the buyer cares about.",
        ],
      },
      {
        number: "Spot 10",
        title: "The footer & contact",
        question: "Comcast.net, or multi-channel?",
        liftValue: "2026",
        liftLabel: "Versus a 2014 footer",
        diagnosis: [
          "A comcast.net email address is, in 2026, a trust signal in the wrong direction. So is the words “Fax Print at Night” describing the modern reporting workflow. The contact section reads as a relic — and the website’s 2026 copyright line only sharpens the contrast.",
          "Footers don’t just close a page. They confirm or break the rest of the site’s promise.",
        ],
        prescription: [
          "A real footer. Audience nav repeated. Service nav repeated. Multi-channel intake (text-friendly phone, branded email, live chat with AI fallback, calendar booking). Geographic service area surfaced. The same Roy, UT phone number — wrapped in a modern, mobile-friendly, conversion-ready stack.",
        ],
      },
    ],
    resultsGrid: [
      {
        label: "Audiences served",
        before: "1",
        after: "6",
        description:
          "Each one with its own page, pain language, certifications surfaced, calculator, and CTA.",
      },
      {
        label: "ROI calculators",
        before: "0",
        after: "3",
        description:
          "Failed Pour, Inspection Delay, Pre-Qual Approval Speed — each one priced in the buyer’s currency.",
      },
      {
        label: "Conversion paths",
        before: "1",
        after: "14",
        description:
          "Quote · Calculator · AI agent · Audit · Call · Text · Email · Chat · plus 6 audience routes.",
      },
      {
        label: "Above-fold pains",
        before: "0",
        after: "4+",
        description:
          "A buyer sees a problem they recognize in the buyer’s own voice within the first scroll.",
      },
      {
        label: "AI sales agent",
        before: "No",
        after: "24/7",
        description:
          "Answers questions, prices typical work, books calls — even at 11pm before a 7am pour.",
      },
      {
        label: "Lead intelligence",
        before: "None",
        after: "Tagged",
        description:
          "Every inbound is pre-routed by audience, urgency, and revenue-intent before a human reads it.",
      },
    ],
    bigPicture: {
      strikethrough: "digital business card",
      rest: ". It described the company.",
      emphasis: "The new site is an acquisition engine. It moves money.",
    },
    published: true,
    publishedAt: "2026-05-27",
  },
];

export function getCaseStudyBySlug(slug: string): CaseStudy | undefined {
  return CASE_STUDIES.find((c) => c.slug === slug);
}

export function getPublishedCaseStudies(): CaseStudy[] {
  return CASE_STUDIES.filter((c) => c.published);
}
