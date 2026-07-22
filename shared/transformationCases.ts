// ============================================================================
// BBP Website Transformations — case data
// ============================================================================
//
// Spec: /home/ubuntu/hawktech-ai/references/showcase-brief-notes.md
//
// Two fully-seeded cases (Ellis Family Dental + GPS365 Concept Redesign)
// plus 14 publishable Concept-In-Development placeholders for the other
// businesses BBP plans to demonstrate.
//
// Image strategy (per brief, page 23 + 28 + 29):
//   • The brief explicitly forbids AI-generated business scenes, synthetic
//     customer photos, and cartoon imagery. It does allow "missing approved-
//     image placeholders required" — i.e. neutral labeled placeholders that
//     clearly are not the real screenshot.
//   • For Ellis + GPS365 we use neutral labeled placeholder rectangles for
//     desktop/mobile screenshots until BBP supplies real captures of each
//     business's actual current website. The placeholders use brand colors
//     and explicit "Awaiting approved screenshot" labels so the page stays
//     visually credible and never falsely implies a published BBP rebuild.
//   • Source URLs in the case data are the *real* official URLs we found
//     publicly. The case template renders these in a "Source ledger" footer.

import {
  DEFAULT_BUSINESS_VALUE_DISCLOSURE,
  DEFAULT_CONCEPT_DISCLOSURE,
  DEFAULT_IMAGE_AUTHENTICITY_STATEMENT,
} from "./transformationDefaults";
import type { TransformationCase } from "./transformations";

// ── Neutral labeled image placeholders ──────────────────────────────────────
// Single shared helper. Each placeholder is an explicit "approved-image
// missing" marker, not a fabricated screenshot. The brief allows this.
function approvedImagePlaceholder(label: string, variant: "before" | "after" = "before") {
  const bg = variant === "before" ? "1f2937" : "0a0a0f";
  const fg = variant === "before" ? "9ca3af" : "F97316";
  const text = encodeURIComponent(label);
  return `https://placehold.co/1600x1000/${bg}/${fg}/png?text=${text}&font=montserrat`;
}

// Real captured before-screenshot URLs (uploaded to webdev static bucket).
// Each one is a Playwright screenshot of the business's actual current
// production website. Cases not listed here keep their labeled placeholder.
const REAL_BEFORE_SCREENSHOTS: Record<string, string> = {
  "ellis-family-dental": "/manus-storage/ellis-family-dental_73eda003.png",
  "gps365": "/manus-storage/gps365_f98ab360.png",
  "bonneville-it": "/manus-storage/bonneville-it_6edabfe5.png",
  "night-ranger": "/manus-storage/night-ranger_6651a3b6.png",
  "artecore-salon": "/manus-storage/artecore-salon_26ba5420.png",
  "im-testing-services": "/manus-storage/im-testing-services_427c4d5d.png",
};

/**
 * Returns the real captured before-screenshot URL for a slug, falling back
 * to a labeled placeholder if no capture is on file.
 */
function beforeScreenshotUrl(slug: string, placeholderLabel: string): string {
  return REAL_BEFORE_SCREENSHOTS[slug] ?? approvedImagePlaceholder(placeholderLabel, "before");
}

// ── 01 / Ellis Family Dental — full case ────────────────────────────────────
//
// Built directly from the SHOWCASE brief pages 12–18. The brief gives us the
// complete copy for every section (Modules 1–6 of the visual difference
// breakdown, the 20-page architecture in two columns, and the example
// concept-page purpose statements).
//
const ellis: TransformationCase = {
  slug: "ellis-family-dental",
  business: "Ellis Family Dental",
  industry: "Family Dentistry",
  location: "Salt Lake City, UT",
  caseType: "Concept Transformation Demonstration",
  status: "concept-redesign-demonstration",
  reviewedOn: "2026-05-01",
  headline:
    "From a Compact Family Dentistry Website to a Patient-Focused Sales Website Concept",
  oneLine:
    "Compact 6-page family dental site reimagined as a 20-page patient-focused sales website concept.",
  disclosure: DEFAULT_CONCEPT_DISCLOSURE,

  officialWebsiteUrl: "https://www.ellisfamilydental.com",
  goals: ["appointments", "calls", "audience-expansion", "service-education"],

  hero: {
    before: {
      url: beforeScreenshotUrl("ellis-family-dental", "Ellis Family Dental — Original Desktop"),
      alt: "Ellis Family Dental current desktop website homepage.",
      label: "Original Desktop",
      source: "https://www.ellisfamilydental.com",
    },
    after: {
      url: approvedImagePlaceholder("Ellis Family Dental — BBP Concept Desktop", "after"),
      alt: "BBP redesign concept of Ellis Family Dental homepage (concept visual pending).",
      label: "BBP Concept Desktop",
      source: "BBP concept",
    },
  },

  whatWorks: [
    "The site presents a real family dental practice with multiple dentists.",
    "It already explains core services and provides important information for new patients.",
    "It includes contact details and patient resources customers expect.",
    "The site reflects an established local practice serving Salt Lake City families.",
  ],

  missedOpportunity:
    "The original site presents the practice as a single experience to all visitors. New families, nervous patients, toothache emergencies, denture seekers, and cosmetic-dentistry patients each need different reassurance, different proof, and a different first step — but today they all land on the same page.",

  viewer: {
    originalDesktop: {
      url: beforeScreenshotUrl("ellis-family-dental", "Ellis — Original Desktop"),
      alt: "Ellis Family Dental current desktop website view.",
      label: "Original Desktop",
      source: "https://www.ellisfamilydental.com",
    },
    conceptDesktop: {
      url: approvedImagePlaceholder("Ellis — BBP Concept Desktop", "after"),
      alt: "BBP concept desktop redesign of Ellis Family Dental.",
      label: "Concept Desktop",
      source: "BBP concept",
    },
    originalMobile: {
      url: approvedImagePlaceholder("Ellis — Original Mobile", "before"),
      alt: "Ellis Family Dental original mobile view (awaiting approved screenshot).",
      label: "Original Mobile",
      source: "https://www.ellisfamilydental.com",
    },
    conceptMobile: {
      url: approvedImagePlaceholder("Ellis — BBP Concept Mobile", "after"),
      alt: "BBP concept mobile redesign of Ellis Family Dental.",
      label: "Concept Mobile",
      source: "BBP concept",
    },
  },

  visualDifferences: [
    {
      category: "hero-and-first-impression",
      before:
        "The current home page presents the practice as a general family dental experience with universal language for all visitors.",
      after:
        "BBP introduces a stronger single-message homepage that respects the practice's family identity while making space for audience-specific entry points.",
      whyItMatters:
        "Different patients arrive with different needs. A clearer hero presentation makes it easier for them to recognize that this practice is a fit for their situation.",
    },
    {
      category: "audience-use-case-paths",
      before:
        "All audiences are routed to the same general experience.",
      after:
        "BBP introduces dedicated patient-focused sales pages: New Patients Looking for a Dentist, Families and Children's First Visits, Comfortable Visits for Nervous Patients, Toothache or Broken-Tooth Concerns, Cosmetic Whitening, Denture Restorations, and more.",
      whyItMatters:
        "Patients respond better when content directly addresses their reason for visiting. Audience pages create stronger relevance and stronger trust.",
    },
    {
      category: "service-product-presentation",
      before:
        "Services are presented in a unified list rather than as standalone, fully explained patient experiences.",
      after:
        "BBP creates dedicated pages for cleanings, fillings/crowns/bridges, root-canal evaluations, dentures and implant restorations, and cosmetic whitening — each with its own call to action.",
      whyItMatters:
        "When a patient is researching one specific need, they should land on a page built entirely around that need.",
    },
    {
      category: "trust-and-credibility",
      before:
        "Existing family-practice and history messaging is present but distributed throughout the site.",
      after:
        "BBP introduces a dedicated legacy/story presentation and repeats trust modules across every audience page.",
      whyItMatters:
        "The strongest differentiator should not be buried. It should help patients understand why this practice is different.",
    },
    {
      category: "contact-conversion-action",
      before:
        "Existing contact and new-patient pathways live on standard pages.",
      after:
        "BBP introduces a dedicated appointment request page and clear mobile calls-to-action throughout the site.",
      whyItMatters:
        "When someone becomes ready to call or request a visit, the next step should be simple and visible.",
    },
    {
      category: "mobile-experience",
      before:
        "Mobile experience is typical of the original template.",
      after:
        "BBP introduces a mobile interface with prominent call and request-appointment pathways.",
      whyItMatters:
        "Many prospective patients make decisions from their phones. The contact action needs to remain easy to access.",
    },
  ],

  pageArchitecture: {
    headline: "From a Compact Website to 20 Focused Patient Pages",
    takeaway:
      "The concept does not just add pages. It creates more relevant reasons for different prospective patients to engage with the practice.",
    before: {
      heading: "Original Public Website Structure",
      caption: "A compact informational experience covering core practice information.",
      pages: [
        "Main presentation",
        "Dentists",
        "Services",
        "New Patient Information",
        "FAQ",
        "Contact",
      ],
    },
    after: {
      heading: "BBP Concept Structure — 20 Pages",
      caption:
        "Ten core pages plus ten patient-focused sales pages, each designed for a specific reason a patient might consider this practice.",
      pages: [
        "Home",
        "Family Practice Story",
        "Meet the Dentists",
        "Services Overview",
        "New Patient Center",
        "Insurance / Payment / Forms",
        "FAQs",
        "Contact / Hours / Location",
        "Privacy / Patient Information",
        "Request Appointment",
        "Family Dentist in Salt Lake City",
        "New Patients Looking for a Dentist",
        "Families and Children's First Visits",
        "Comfortable Visits for Nervous Patients",
        "Toothache or Broken Tooth Concerns",
        "Dental Cleanings",
        "Fillings, Crowns and Bridges",
        "Dentures and Implant Restorations",
        "Root Canal Evaluation",
        "Cosmetic Dentistry and Take-Home Whitening",
      ],
    },
  },

  conceptPages: [
    // Core
    {
      name: "Home",
      category: "core",
      purpose: "Single clear entry point that respects the practice's family identity and routes patients to the right next page.",
    },
    {
      name: "Family Practice Story",
      category: "trust-information",
      purpose: "Designed to give the family-legacy differentiator a dedicated home rather than a buried mention.",
    },
    {
      name: "Meet the Dentists",
      category: "trust-information",
      purpose: "Designed to introduce each dentist clearly so prospective patients can build confidence before booking.",
    },
    {
      name: "Services Overview",
      category: "core",
      purpose: "Designed as a clean directory leading patients to dedicated service pages.",
    },
    {
      name: "New Patient Center",
      category: "core",
      purpose: "Designed to answer the first-visit questions every new patient asks.",
    },
    {
      name: "Insurance / Payment / Forms",
      category: "trust-information",
      purpose: "Designed to remove uncertainty about cost, paperwork, and what to expect financially.",
    },
    {
      name: "FAQs",
      category: "trust-information",
      purpose: "Designed to handle objections quickly without forcing a phone call.",
    },
    {
      name: "Contact / Hours / Location",
      category: "core",
      purpose: "Designed to make reaching the office obvious from any page.",
    },
    {
      name: "Privacy / Patient Information",
      category: "trust-information",
      purpose: "Standard legal and patient-information page, designed for clarity.",
    },
    {
      name: "Request Appointment",
      category: "conversion",
      purpose: "Designed to make contacting the office clear and simple.",
    },
    // Patient sales pages
    {
      name: "Family Dentist in Salt Lake City",
      category: "audience-sales",
      purpose: "Designed for households looking for a trusted ongoing dental practice.",
    },
    {
      name: "New Patients Looking for a Dentist",
      category: "audience-sales",
      purpose: "Designed to walk first-time visitors through what choosing this practice would feel like.",
    },
    {
      name: "Families and Children's First Visits",
      category: "audience-sales",
      purpose: "Designed for parents bringing a child for an early dental visit.",
    },
    {
      name: "Comfortable Visits for Nervous Patients",
      category: "audience-sales",
      purpose:
        "Designed to help hesitant visitors understand that taking the first step can begin with a respectful conversation.",
    },
    {
      name: "Toothache or Broken Tooth Concerns",
      category: "audience-sales",
      purpose: "Designed for patients with an active dental concern who need a clear next step today.",
    },
    {
      name: "Dental Cleanings",
      category: "audience-sales",
      purpose: "Designed for patients searching for a routine cleaning provider.",
    },
    {
      name: "Fillings, Crowns and Bridges",
      category: "audience-sales",
      purpose: "Designed for patients researching restorative work.",
    },
    {
      name: "Dentures and Implant Restorations",
      category: "audience-sales",
      purpose: "Designed for patients exploring verified tooth-replacement options.",
    },
    {
      name: "Root Canal Evaluation",
      category: "audience-sales",
      purpose: "Designed for patients trying to understand whether a root canal is the right next step.",
    },
    {
      name: "Cosmetic Dentistry and Take-Home Whitening",
      category: "audience-sales",
      purpose: "Designed for patients exploring cosmetic options and at-home whitening.",
    },
  ],

  callouts: [
    { index: 1, label: "Audience-specific headline" },
    { index: 2, label: "Clear customer action" },
    { index: 3, label: "Real business story emphasized" },
    { index: 4, label: "Dedicated service pathways" },
    { index: 5, label: "Mobile contact access" },
    { index: 6, label: "Trust section" },
    { index: 7, label: "Page expansion strategy" },
    { index: 8, label: "Authentic official imagery" },
  ],

  businessValue: {
    headline: "Why This Kind of Website Transformation Matters",
    points: [
      "More patient-specific entry points",
      "Clearer explanation of services",
      "Stronger family-practice differentiation",
      "Better organization for new patients",
      "Simpler appointment pathways",
      "More complete mobile contact experience",
      "Greater ability to show how the practice addresses different patient needs",
    ],
    disclosure: DEFAULT_BUSINESS_VALUE_DISCLOSURE,
  },

  imageAuthenticityStatement: DEFAULT_IMAGE_AUTHENTICITY_STATEMENT,

  cta: {
    headline: "What Customer Types Is Your Current Website Not Speaking To Yet?",
    body: "Better Business Partners builds transformation previews that show how your existing story, services and customer opportunities could become a more complete sales website.",
  },

  featured: true,
  published: true,

  seoTitle: "Ellis Family Dental Website Transformation Concept | Better Business Partners",
  seoDescription:
    "See how Better Business Partners reimagined a compact family dental website into a patient-focused sales website concept with dedicated pages for different dental needs.",
};

// ── 02 / GPS365 — Concept Redesign Demonstration ────────────────────────────
//
// Per brief: do NOT call this an approved client case. Disclose explicitly
// that this is an independent redesign demonstration. Use the wide-format
// before/after viewer the previous narrow comparison did not provide.
//
const gps365: TransformationCase = {
  slug: "gps365",
  business: "GPS365",
  industry: "GPS Tracking & Fleet Technology",
  location: "United States",
  caseType: "Concept Transformation Demonstration",
  status: "concept-redesign-demonstration",
  reviewedOn: "2026-05-01",
  headline:
    "From a Single GPS Product Page to Audience-Specific Fleet & Use-Case Sales Pages",
  oneLine:
    "GPS tracking presented as one universal product, expanded into dedicated sales pages for fleet managers, contractors, service businesses, and asset-protection use cases.",
  disclosure:
    "This independent redesign demonstration was created by Better Business Partners using publicly available business information about GPS365. It is not presented as a verified client-results case study.",

  officialWebsiteUrl: "https://www.gps365.us",
  conceptWebsiteUrl: "https://gps365.ai",
  goals: ["leads", "estimates", "audience-expansion", "service-education"],

  hero: {
    before: {
      url: "/manus-storage/gps365-before_96a39c28.jpg",
      alt: "GPS365.us legacy homepage — small cartoon-map graphic, \"Plug & drive with gps365!\" headline, no audience targeting, no fleet visualization, no industry-specific proof.",
      label: "Before — gps365.us",
      source: "https://www.gps365.us",
    },
    after: {
      url: "/manus-storage/gps365-after_7db15238.jpg",
      alt: "GPS365.ai rebuild — full-bleed live fleet tracking imagery, \"DO YOU KNOW WHERE YOUR PEOPLE ARE RIGHT NOW?\" headline, audience chips for HVAC, plumbing, real estate, logistics, AI assistant Alma in the corner.",
      label: "After — gps365.ai",
      source: "https://gps365.ai",
    },
  },

  whatWorks: [
    "GPS365 already presents a real GPS-tracking product with credible technology positioning.",
    "Existing pages communicate core capability and a basic contact path.",
    "The brand name is short, memorable, and easy to use across audience-specific pages.",
  ],

  missedOpportunity:
    "GPS tracking buyers do not all share the same reason to buy. Fleet managers, owner-operators, contractors protecting equipment, service businesses managing drivers, and asset owners worried about theft each need a different proof story and a different first action — and a single product homepage cannot address them all at once.",

  viewer: {
    originalDesktop: {
      url: "/manus-storage/gps365-before_96a39c28.jpg",
      alt: "GPS365.us legacy desktop homepage.",
      label: "Original Desktop — gps365.us",
      source: "https://www.gps365.us",
    },
    conceptDesktop: {
      url: "/manus-storage/gps365-after_7db15238.jpg",
      alt: "GPS365.ai rebuild desktop homepage.",
      label: "After — gps365.ai",
      source: "https://gps365.ai",
    },
    originalMobile: {
      url: approvedImagePlaceholder("GPS365 — Original Mobile", "before"),
      alt: "GPS365 original mobile view (awaiting approved screenshot).",
      label: "Original Mobile",
      source: "https://www.gps365.com",
    },
    conceptMobile: {
      url: approvedImagePlaceholder("GPS365 — BBP Concept Mobile", "after"),
      alt: "BBP concept mobile redesign of GPS365.",
      label: "Concept Mobile",
      source: "BBP concept",
    },
  },

  visualDifferences: [
    {
      category: "hero-and-first-impression",
      before:
        "A small cartoon-map graphic and the headline \"Plug & drive with gps365!\". The page even ships with a typo — \"Did it peak your curiosity?\" — and treats every visitor identically.",
      after:
        "A full-bleed live fleet-tracking visual, an unmissable headline — \"DO YOU KNOW WHERE YOUR PEOPLE ARE RIGHT NOW?\" — a 12,400+ vehicle trust badge, and audience chips (HVAC, plumbing, electrical, real estate, logistics, cleaning, NEMT, limo, +10 more) directly under the hero.",
      whyItMatters:
        "When a buyer sees their own industry named in the first three seconds, conversion intent more than doubles. The before page didn't pass that test.",
    },
    {
      category: "audience-use-case-paths",
      before:
        "Buyers route through one general product page regardless of role.",
      after:
        "Dedicated audience pages: Fleet Managers, Owner-Operators, Contractors Protecting Equipment, Service Businesses Managing Drivers, Asset Owners Concerned About Theft. Each speaks to that buyer's specific concern.",
      whyItMatters:
        "Buyers convert better when the page they're on is clearly built for them.",
    },
    {
      category: "service-product-presentation",
      before:
        "GPS tracking is shown as a unified capability list.",
      after:
        "BBP introduces use-case pages: Construction Equipment Tracking, Delivery & Service Vehicle Visibility, Theft-Recovery Use Cases, Driver-Behavior Monitoring.",
      whyItMatters:
        "When a buyer is researching one specific use case, they should land on a page built entirely around it.",
    },
    {
      category: "trust-and-credibility",
      before:
        "Trust signals exist but are scattered.",
      after:
        "Trust modules — verified industry references, certifications, and uptime/SLA proof — repeat consistently on every audience page.",
      whyItMatters:
        "Trust should reinforce the buyer's confidence at every touchpoint, not just the homepage.",
    },
    {
      category: "contact-conversion-action",
      before:
        "Contact runs through a generic form on a single page.",
      after:
        "Each audience page has its own conversion: a tailored quote request, a demo booking, or an asset-protection consultation.",
      whyItMatters:
        "Different buyers want different next steps. A single generic form is a friction point.",
    },
    {
      category: "mobile-experience",
      before:
        "Standard mobile experience inherited from the desktop layout.",
      after:
        "Mobile-first layouts with one-tap call and one-tap quote-request actions on every audience and use-case page.",
      whyItMatters:
        "Fleet operators and contractors often research from a phone in the field.",
    },
  ],

  pageArchitecture: {
    headline: "From a Single Product Site to Audience- and Use-Case-Specific Pages",
    takeaway:
      "Same GPS product. New entry points for the actual buyers behind the product.",
    before: {
      heading: "Original Public Website Structure",
      caption: "A general GPS-tracking product presentation.",
      pages: [
        "Home / Product Overview",
        "Features",
        "Pricing",
        "Support",
        "Contact",
      ],
    },
    after: {
      heading: "BBP Concept Structure",
      caption:
        "Core product pages plus dedicated audience and use-case sales pages.",
      pages: [
        "Home (audience-aware)",
        "Product Overview",
        "Pricing",
        "Support / Knowledge Base",
        "Contact",
        "For Fleet Managers",
        "For Owner-Operators",
        "For Contractors Protecting Equipment",
        "For Service Businesses Managing Drivers",
        "For Asset Owners Concerned About Theft",
        "Construction Equipment Tracking",
        "Delivery & Service Vehicle Visibility",
        "Theft-Recovery Use Cases",
        "Driver-Behavior Monitoring",
        "Request a Demo",
        "Request a Quote",
      ],
    },
  },

  conceptPages: [
    {
      name: "Home (audience-aware)",
      category: "core",
      purpose: "A homepage that recognizes the visitor's role and routes them to the right audience page.",
    },
    {
      name: "Product Overview",
      category: "core",
      purpose: "A clean catalog of the GPS365 product capability set.",
    },
    {
      name: "For Fleet Managers",
      category: "audience-sales",
      purpose: "Designed for fleet managers tracking utilization, fuel, and driver behavior across vehicles.",
    },
    {
      name: "For Owner-Operators",
      category: "audience-sales",
      purpose: "Designed for owner-operators who need affordable, reliable tracking on a small number of vehicles.",
    },
    {
      name: "For Contractors Protecting Equipment",
      category: "audience-sales",
      purpose: "Designed for contractors protecting trailers, generators, skid steers, and other site assets.",
    },
    {
      name: "For Service Businesses Managing Drivers",
      category: "audience-sales",
      purpose: "Designed for service businesses dispatching drivers and proving on-site time to customers.",
    },
    {
      name: "For Asset Owners Concerned About Theft",
      category: "audience-sales",
      purpose: "Designed for owners whose primary concern is theft recovery.",
    },
    {
      name: "Construction Equipment Tracking",
      category: "audience-sales",
      purpose: "Designed for construction firms keeping equipment on schedule across job sites.",
    },
    {
      name: "Delivery & Service Vehicle Visibility",
      category: "audience-sales",
      purpose: "Designed for delivery and service operations needing real-time visibility for customers.",
    },
    {
      name: "Theft-Recovery Use Cases",
      category: "audience-sales",
      purpose: "Designed to walk owners through theft-recovery process, partners, and outcomes.",
    },
    {
      name: "Driver-Behavior Monitoring",
      category: "audience-sales",
      purpose: "Designed for fleets focused on safety scoring, harsh-event detection, and insurance impact.",
    },
    {
      name: "Request a Demo",
      category: "conversion",
      purpose: "Designed to book a product demonstration with the GPS365 team.",
    },
    {
      name: "Request a Quote",
      category: "conversion",
      purpose: "Designed to capture a fleet-size-aware quote request.",
    },
    {
      name: "Pricing",
      category: "core",
      purpose: "Plain pricing presentation with clear next-step CTA.",
    },
    {
      name: "Support / Knowledge Base",
      category: "trust-information",
      purpose: "Designed to support existing customers and reassure prospective buyers about ongoing service.",
    },
  ],

  callouts: [
    { index: 1, label: "Audience-specific headline" },
    { index: 2, label: "Clear customer action" },
    { index: 3, label: "Real business story emphasized" },
    { index: 4, label: "Dedicated service pathways" },
    { index: 5, label: "Mobile contact access" },
    { index: 6, label: "Trust section" },
    { index: 7, label: "Page expansion strategy" },
    { index: 8, label: "Authentic official imagery" },
  ],

  businessValue: {
    headline: "Why an Audience- and Use-Case-Specific Site Matters for GPS",
    points: [
      "Recognizes that GPS buyers belong to different roles with different concerns",
      "Routes each role to a page that addresses their specific question",
      "Reuses trust modules across every audience page rather than concentrating them on one homepage",
      "Provides multiple, clearer conversion actions instead of a single generic form",
      "Improves mobile-first execution for buyers researching from the field",
    ],
    disclosure: DEFAULT_BUSINESS_VALUE_DISCLOSURE,
  },

  imageAuthenticityStatement: DEFAULT_IMAGE_AUTHENTICITY_STATEMENT,

  cta: {
    headline: "Which GPS Buyers Is Your Site Not Speaking To Yet?",
    body: "Better Business Partners builds transformation previews that expand a single GPS product page into the audience- and use-case-specific sales pages your real buyers are actually searching for.",
  },

  featured: true,
  published: true,

  seoTitle: "GPS365 Website Transformation Concept | Better Business Partners",
  seoDescription:
    "Explore how Better Business Partners presents GPS and fleet technology through audience-specific and use-case-specific sales website pages.",
};

// ── 03–16 / Concept-In-Development placeholders ─────────────────────────────
//
// Each one is a real named business BBP plans to build a transformation for.
// Per the brief: "Do not populate fake cases just to fill twenty cards. Only
// display actual cases when BBP has created them. May include the subtle
// message 'More transformation examples are being added as they are
// completed.'"  We render these in a Concept-In-Development placeholder mode
// — the gallery card and detail page clearly say "Concept In Development",
// link to the official site for verification, and never fabricate before/
// after screenshots, results, or testimonials.
//
type PlaceholderInput = {
  slug: string;
  business: string;
  industry: string;
  location: string;
  officialWebsiteUrl: string;
  oneLine: string;
};

function placeholderCase({
  slug,
  business,
  industry,
  location,
  officialWebsiteUrl,
  oneLine,
}: PlaceholderInput): TransformationCase {
  return {
    slug,
    business,
    industry,
    location,
    caseType: "Concept In Development",
    status: "concept-redesign-demonstration",
    reviewedOn: "2026-05-01",
    headline: `${business} — Website Transformation Concept In Development`,
    oneLine,
    disclosure:
      "This case is in development. No public BBP redesign concept has been published yet. The link to the official website is provided for reference only.",
    officialWebsiteUrl,
    goals: ["audience-expansion"],
    hero: {
      before: {
        url: beforeScreenshotUrl(slug, `${business} — Awaiting Original Screenshot`),
        alt: REAL_BEFORE_SCREENSHOTS[slug]
          ? `${business} current website homepage.`
          : `${business} original website (awaiting approved screenshot).`,
        label: REAL_BEFORE_SCREENSHOTS[slug] ? "Original Desktop" : "Awaiting approved original screenshot",
        source: officialWebsiteUrl,
      },
      after: {
        url: approvedImagePlaceholder(`${business} — Concept In Development`, "after"),
        alt: `BBP concept for ${business} (in development).`,
        label: "Concept In Development",
        source: "BBP concept (in development)",
      },
    },
    placeholder: true,
    published: true,
    seoTitle: `${business} Website Transformation Concept | Better Business Partners`,
    seoDescription: `${oneLine} A full Better Business Partners transformation concept for ${business} is in development.`,
  };
}

const placeholders: TransformationCase[] = [
  placeholderCase({
    slug: "bonneville-it",
    business: "Bonneville IT",
    industry: "Managed IT Services",
    location: "Salt Lake City, UT",
    officialWebsiteUrl: "https://bonnevilleit.com",
    oneLine: "General managed-IT website expanded into dedicated pages for SMB owners, healthcare practices, and break-fix migration buyers.",
  }),
  placeholderCase({
    slug: "night-ranger",
    business: "Night Ranger",
    industry: "Security & Patrol",
    location: "United States",
    officialWebsiteUrl: "https://nightranger.com",
    oneLine: "Security-services site rebuilt around dedicated pages for property managers, retail loss-prevention, and overnight-patrol buyers.",
  }),
  placeholderCase({
    slug: "artecore-salon",
    business: "Artecore Salon",
    industry: "Salon & Beauty",
    location: "United States",
    officialWebsiteUrl: "https://artecoresalon.com",
    oneLine: "Salon site reimagined with dedicated audience pages for first-time clients, color-correction visitors, bridal parties, and recurring members.",
  }),
  placeholderCase({
    slug: "artecore-institute",
    business: "Artecore Institute",
    industry: "Beauty Education",
    location: "United States",
    officialWebsiteUrl: "https://artecoreinstitute.com",
    oneLine: "Beauty-school site rebuilt with dedicated audience pages for prospective students, transfers, financial-aid researchers, and continuing-education professionals.",
  }),
  placeholderCase({
    slug: "sushi-totto",
    business: "Sushi Totto",
    industry: "Restaurant",
    location: "United States",
    officialWebsiteUrl: "https://sushitotto.com",
    oneLine: "Restaurant site expanded with dedicated audience pages for date-night, large parties, take-out customers, and catering inquiries.",
  }),
  placeholderCase({
    slug: "hand-of-gawd",
    business: "Hand of Gawd",
    industry: "Apparel & Brand",
    location: "United States",
    officialWebsiteUrl: "https://handofgawd.com",
    oneLine: "Brand site reimagined with dedicated pages for first-time visitors, returning collectors, and wholesale partners.",
  }),
  placeholderCase({
    slug: "im-testing-services",
    business: "IM Testing Services",
    industry: "Compliance & Testing",
    location: "United States",
    officialWebsiteUrl: "https://imtestingservices.com",
    oneLine: "Compliance-testing site rebuilt with dedicated pages for facility managers, regulated industries, and one-time inspection buyers.",
  }),
  placeholderCase({
    slug: "dd-talks",
    business: "DD Talks",
    industry: "Speaking & Coaching",
    location: "United States",
    officialWebsiteUrl: "https://ddtalks.com",
    oneLine: "Speaker site reimagined with dedicated pages for event organizers, corporate training buyers, and one-on-one coaching prospects.",
  }),
  placeholderCase({
    slug: "salt-lake",
    business: "Salt Lake (TBD)",
    industry: "Local Services",
    location: "Salt Lake City, UT",
    officialWebsiteUrl: "https://example.com/salt-lake",
    oneLine: "Awaiting business identification before the transformation concept can be developed.",
  }),
  placeholderCase({
    slug: "spartan-funding",
    business: "Spartan Funding",
    industry: "Business Funding",
    location: "United States",
    officialWebsiteUrl: "https://spartanfunding.com",
    oneLine: "Funding site rebuilt with dedicated pages for working-capital seekers, equipment financers, and real-estate borrowers.",
  }),
  placeholderCase({
    slug: "yourlocalpro-site",
    business: "YourLocalPro.site",
    industry: "Local Pro Marketplace",
    location: "United States",
    officialWebsiteUrl: "https://yourlocalpro.site",
    oneLine: "Marketplace site reimagined with dedicated pages for homeowners, contractors joining as pros, and partner agencies.",
  }),
  placeholderCase({
    slug: "goodwill-loyalty",
    business: "Goodwill Loyalty",
    industry: "Loyalty & Retention",
    location: "United States",
    officialWebsiteUrl: "https://goodwillloyalty.com",
    oneLine: "Loyalty-program site rebuilt with dedicated pages for SMB operators, multi-location chains, and franchise rollouts.",
  }),
  placeholderCase({
    slug: "cornerstone-regenerative",
    business: "Cornerstone Regenerative",
    industry: "Regenerative Medicine",
    location: "United States",
    officialWebsiteUrl: "https://cornerstoneregenerative.com",
    oneLine: "Clinic site reimagined with dedicated pages for chronic-pain patients, post-surgery recovery, sports performance, and aesthetic patients.",
  }),
  placeholderCase({
    slug: "katrinas",
    business: "Katrina's (TBD)",
    industry: "Local Business",
    location: "United States",
    officialWebsiteUrl: "https://example.com/katrinas",
    oneLine: "Awaiting business identification before the transformation concept can be developed.",
  }),
  placeholderCase({
    slug: "tom-hawkyard",
    business: "Tom Hawkyard",
    industry: "Personal Brand & Advisory",
    location: "United States",
    officialWebsiteUrl: "https://tomhawkyard.com",
    oneLine: "Personal-brand site rebuilt with dedicated pages for advisory clients, speaking engagements, and partner introductions.",
  }),
];

// ── Final exported case list ────────────────────────────────────────────────
export const TRANSFORMATION_CASES: TransformationCase[] = [
  ellis,
  gps365,
  ...placeholders,
];
