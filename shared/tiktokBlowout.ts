/**
 * shared/tiktokBlowout.ts — TikTok Limited Time Audience Revenue Engine™ Blowout
 *
 * Canonical constants for the TikTok-only paid-traffic landing page at
 * /tiktok-audience-revenue-engine.
 *
 * RULES (locked by Scott via paste on 2026-05-30):
 *  1. This offer is for TikTok traffic ONLY. It is NOT the public retail price.
 *     The public retail Audience Revenue Engine is still $3,595 setup + $695/mo
 *     in shared/retailPricing.ts. This file does NOT change that.
 *  2. The campaign has ONE fixed expiration timestamp set by the administrator.
 *     It is NOT an evergreen timer. After CAMPAIGN_ENDS_AT_UTC, every CTA on the
 *     page is replaced with a fallback that links to /pricing.
 *  3. The discount is real: $2,900 off setup + $300/mo off for 12 months.
 *  4. No fake testimonials, no fake counts, no fake slot limits — see the
 *     TRUTHFULNESS REQUIREMENTS block of the paste.
 *  5. No chatbot is included in this package (paste, section 6).
 *
 * To change the campaign window, edit CAMPAIGN_ENDS_AT_UTC and redeploy.
 */

/** Retail Audience Revenue Engine prices from shared/retailPricing.ts (DO NOT change without updating the catalog). */
export const REGULAR_SETUP_USD = 3_595;
export const REGULAR_MONTHLY_USD = 695;

/** TikTok limited time blowout prices. */
export const BLOWOUT_SETUP_USD = 695;
export const BLOWOUT_MONTHLY_USD = 395;

/** Number of months the discounted $395/mo plan is billed before it auto-cancels. */
export const BLOWOUT_MONTHLY_BILL_CYCLES = 12;

/** Setup savings vs. retail. */
export const SETUP_SAVINGS_USD = REGULAR_SETUP_USD - BLOWOUT_SETUP_USD; // 2_900

/** Monthly savings vs. retail. */
export const MONTHLY_SAVINGS_USD = REGULAR_MONTHLY_USD - BLOWOUT_MONTHLY_USD; // 300

/**
 * Fixed campaign expiration. UTC ISO-8601 string.
 *
 * IMPORTANT: Set this to the actual end of the limited time window before you push
 * the TikTok ad live. The page will hide every checkout CTA at this moment and
 * replace the countdown with the "offer has ended" fallback.
 *
 * Current value: 2026-06-16T05:59:00Z
 * (= Mon 2026-06-15 11:59 PM Mountain Daylight Time, UTC-06:00).
 */
export const CAMPAIGN_ENDS_AT_UTC = "2026-06-16T05:59:00Z";

/** Human-readable display of when the offer ends. Used on the page near the timer. */
export const CAMPAIGN_ENDS_AT_DISPLAY = "Monday, June 15 at 11:59 PM Mountain Time";

/** Slug used in routing, analytics, and Stripe metadata. */
export const TIKTOK_CAMPAIGN_SLUG = "tiktok-audience-revenue-engine-24h-blowout";

/** Returns true when the blowout window is still open. SSR-safe. */
export function isCampaignActive(now: Date = new Date()): boolean {
  const end = new Date(CAMPAIGN_ENDS_AT_UTC).getTime();
  if (Number.isNaN(end)) return false;
  return now.getTime() < end;
}

/** Returns ms remaining until the campaign expires. Negative when expired. */
export function msUntilCampaignEnds(now: Date = new Date()): number {
  return new Date(CAMPAIGN_ENDS_AT_UTC).getTime() - now.getTime();
}

/**
 * Break ms remaining into a friendly dd/hh/mm/ss tuple for the countdown
 * component. Returns zeros when expired (never goes negative).
 *
 * Supports multi-day campaigns by exposing a `days` field. When the campaign
 * is < 24h out, `days` will simply be 0 and the page will continue to display
 * hh/mm/ss as before.
 */
export function breakdownCountdown(ms: number): {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  totalMs: number;
} {
  const safe = Math.max(0, ms);
  const totalSeconds = Math.floor(safe / 1_000);
  const days = Math.floor(totalSeconds / 86_400);
  const hours = Math.floor((totalSeconds % 86_400) / 3_600);
  const minutes = Math.floor((totalSeconds % 3_600) / 60);
  const seconds = totalSeconds % 60;
  return { days, hours, minutes, seconds, totalMs: safe };
}

/** Display labels used in copy across the page. */
export const TIKTOK_COPY = {
  badgePrimary: "LIMITED TIME TIKTOK BLOWOUT",
  badgeSecondary: "LIMITED-TIME LAUNCH OFFER",
  productName: "Audience Revenue Engine\u2122",
  managedPlanName: "Managed Revenue Engine Plan",
  expiredHeading: "This Limited Time Offer Has Ended",
  expiredCtaLabel: "See Current Website Packages",
  expiredCtaHref: "/pricing",
  pageRoute: "/tiktok-audience-revenue-engine",
  welcomeRoute: "/audience-revenue-engine-welcome",
} as const;

/** Intake fields collected before Stripe checkout (paste, CHECKOUT FLOW). */
export type TiktokIntakeFields = {
  fullName: string;
  businessName: string;
  email: string;
  phone: string;
  currentWebsite: string;
  industry: string;
  businessLocation: string;
  primaryService: string;
  preferredContact: "Text" | "Call" | "Email";
  /** Required agreement that the buyer understands the $695 + $395/mo×12 terms. */
  agreement: boolean;
};

/** UTM payload captured from the URL on first visit and forwarded into Stripe metadata. */
export type TiktokUtmPayload = {
  source?: string;
  medium?: string;
  campaign?: string;
  creative?: string;
  referrer?: string;
};
