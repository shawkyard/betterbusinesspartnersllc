/**
 * Static recruiter profiles for the closed Partner Program 2.0.
 *
 * Only two recruiters are authorized to bring partners in: the platform
 * founder (env slug `owner`) and Alma (env slug `alma`). Each one gets a public
 * recruiting e-card at `/recruit/{recruiter}` that contains a 30-second pitch
 * and a single Apply button carrying their recruit code.
 *
 * Codes are kept server-side (env vars `RECRUIT_CODE_SCOTT` and
 * `RECRUIT_CODE_ALMA`) and only exposed through the public tRPC query
 * `getRecruiterProfile` AFTER the slug has been resolved to a valid
 * recruiter row — i.e. only the right code is returned, never both.
 *
 * Per the Resellable Platform Rule, when this becomes multi-tenant the static
 * map below moves into a per-tenant `recruiters` table and the lookup
 * signature stays identical.
 */
import { ENV } from "./env";

export type RecruiterSlug = "owner" | "alma";

export interface PublicRecruiterProfile {
  slug: RecruiterSlug;
  displayName: string;
  title: string;
  headshotUrl: string;
  pitchHeadline: string;
  pitchBody: string;
  /** Email of record for prospects who reply directly. */
  contactEmail: string;
  /**
   * The fully-qualified recruit code URL for this recruiter. Empty string if
   * the env code isn't configured — the page falls back to a friendly
   * "Recruiting closed" state instead of a broken link.
   */
  applyCode: string;
}

const PROFILES: Record<RecruiterSlug, Omit<PublicRecruiterProfile, "applyCode">> = {
  owner: {
    slug: "owner",
    displayName: "The founder",
    title: "Founder, Better Business Partners LLC",
    // Existing asset already on the storage CDN (used elsewhere on the site).
    headshotUrl:
      "https://d2xsxph8kpxj0f.cloudfront.net/310519663573907938/doJSz6onn7XNh5Ld5TMCTT/graphic-scott-hero-iM4ToQgumn3ejd9a66F5hj.webp",
    pitchHeadline:
      "I'll pay you 30% on every $495 site we close from your network, then 10% of the monthly forever.",
    pitchBody:
      "I built Better Business Partners LLC to do one thing: ship websites + AI agents that pay for themselves. If you know a service business owner who needs one, send them my way through your card. You get paid every time they pay us — for the life of the account.",
    contactEmail: "sales@wastachgroiai.com",
  },
  alma: {
    slug: "alma",
    displayName: "Alma",
    title: "Head of Partner Success",
    // Alma's existing avatar already used by the Alma AI chat widget.
    headshotUrl: "/manus-storage/alma-headshot_default.png",
    pitchHeadline:
      "I personally onboard every new partner — and every partner you refer me.",
    pitchBody:
      "I run partner success at Better Business Partners LLC. Every partner I recruit gets the white-glove version: a real call, a built site for their own business, and personal help on their first three referrals. You earn 30% / 10% lifetime on every dollar your partners (and their customers) ever pay us.",
    contactEmail: "sales@wastachgroiai.com",
  },
};

/**
 * Resolve a recruiter slug to a public profile with the correct recruit-code
 * URL attached. Returns null for unknown slugs.
 *
 * Important: this is the ONLY place that maps a slug to a recruit code, so we
 * never leak the wrong code by accident. If either env is missing, applyCode
 * is "" and the frontend should show the friendly closed-recruiting state.
 */
export function getRecruiterProfile(
  slug: string
): PublicRecruiterProfile | null {
  if (slug !== "owner" && slug !== "alma") return null;
  const base = PROFILES[slug];
  const code =
    slug === "owner"
      ? (ENV.recruitCodeScott ?? "").trim()
      : (ENV.recruitCodeAlma ?? "").trim();
  return {
    ...base,
    applyCode: code,
  };
}

/** List of all configured recruiter slugs (for sitemap + admin views). */
export function listRecruiterSlugs(): RecruiterSlug[] {
  return ["owner", "alma"];
}
