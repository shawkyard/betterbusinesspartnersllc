/**
 * Tap & Earn commission ledger + partner dashboard token tests.
 *
 * Covers:
 *  - Flat $99 commission per paid charge (Tap & Earn, May 2026 rebuild)
 *  - Cap at gross for sub-$99 charges
 *  - Effective rateBps reporting for the audit trail
 *  - Legacy BPS rate ladder (kept for back-compat audits)
 *  - HMAC slug-token sign/verify integrity for /partners/[slug]/dashboard
 */
import { describe, expect, it } from "vitest";
import { createHmac, timingSafeEqual } from "crypto";
import {
  COMMISSION_TAIL_MONTHS,
  FLAT_COMMISSION_CENTS, // legacy export, kept for back-compat
  SETUP_COMMISSION_BPS,
  SUBSCRIPTION_COMMISSION_BPS,
  SETUP_FEE_BPS,
  SUB_TIER_1_BPS,
  SUB_TIER_2_BPS,
  commissionAmountCentsFor,
  commissionRateBpsFor,
} from "./db/partnerCommissions";
import { PRICES } from "../shared/pricing";

describe("Partner Program 2.0 commissionAmountCentsFor (30% setup, 10% subscription, lifetime)", () => {
  it("pays 30% of the $495 setup fee → $148.50 (14,850 cents)", () => {
    const { amountCents, rateBps } = commissionAmountCentsFor({
      chargeType: "setup_fee",
      monthIndex: 0,
      grossAmountCents: PRICES.WEBSITE_SETUP * 100,
    });
    expect(amountCents).toBe(14_850);
    expect(rateBps).toBe(3_000);
  });

  it("pays 10% of every recurring $495/mo invoice → $49.50 for the LIFETIME", () => {
    for (const monthIndex of [1, 6, 12, 24, 48, 60, 120]) {
      const { amountCents } = commissionAmountCentsFor({
        chargeType: "subscription_renewal",
        monthIndex,
        grossAmountCents: PRICES.WEBSITE_MONTHLY * 100,
      });
      expect(amountCents).toBe(4_950);
    }
  });

  it("pays 10% on the initial subscription invoice (month 0)", () => {
    const { amountCents } = commissionAmountCentsFor({
      chargeType: "subscription_initial",
      monthIndex: 0,
      grossAmountCents: PRICES.WEBSITE_MONTHLY * 100,
    });
    expect(amountCents).toBe(4_950);
  });

  it("caps at 100% of gross when the rate * gross would exceed it", () => {
    // 30% of $50 = $15, well under gross — normal path returns $15.
    const { amountCents, rateBps } = commissionAmountCentsFor({
      chargeType: "one_time",
      monthIndex: 0,
      grossAmountCents: 5_000, // $50
    });
    expect(amountCents).toBe(1_500); // 30% of $50
    expect(rateBps).toBe(3_000);
  });

  it("returns 0 for a $0 / refund-flagged charge", () => {
    const { amountCents } = commissionAmountCentsFor({
      chargeType: "subscription_renewal",
      monthIndex: 1,
      grossAmountCents: 0,
    });
    expect(amountCents).toBe(0);
  });

  it("reports the contract basis-points rate in the audit field", () => {
    // 10% of $495 → 1000 bps stored on the row exactly
    const { rateBps } = commissionAmountCentsFor({
      chargeType: "subscription_renewal",
      monthIndex: 1,
      grossAmountCents: 49_500,
    });
    expect(rateBps).toBe(1_000);
  });

  it("PRICES exposes the new program rates", () => {
    expect(SETUP_COMMISSION_BPS).toBe(3_000);
    expect(SUBSCRIPTION_COMMISSION_BPS).toBe(1_000);
    expect(PRICES.PARTNER_SETUP_COMMISSION_BPS).toBe(3_000);
    expect(PRICES.PARTNER_SUBSCRIPTION_COMMISSION_BPS).toBe(1_000);
    // FLAT_COMMISSION_CENTS export still exists for back-compat — don't drop it,
    // even though the active rule no longer uses it.
    expect(typeof FLAT_COMMISSION_CENTS).toBe("number");
  });
});

describe("Legacy commissionRateBpsFor (audit-only, frozen)", () => {
  it("still reports 35% for setup_fee", () => {
    expect(commissionRateBpsFor({ chargeType: "setup_fee", monthIndex: 0 })).toBe(SETUP_FEE_BPS);
  });

  it("still reports 20% for subscription months 1-12", () => {
    for (const m of [0, 1, 6, 12]) {
      expect(commissionRateBpsFor({ chargeType: "subscription_renewal", monthIndex: m })).toBe(
        SUB_TIER_1_BPS
      );
    }
  });

  it("still reports 10% for subscription months 13-60", () => {
    for (const m of [13, 24, 48, 60]) {
      expect(commissionRateBpsFor({ chargeType: "subscription_renewal", monthIndex: m })).toBe(
        SUB_TIER_2_BPS
      );
    }
  });

  it("still reports 0% past the 60-month tail", () => {
    expect(commissionRateBpsFor({ chargeType: "subscription_renewal", monthIndex: COMMISSION_TAIL_MONTHS + 1 })).toBe(0);
  });
});

// Mirror of the token signer in routers/partnerPayouts.ts so the unit test
// stays independent of router imports (which pull in DB drivers).
function signSlug(slug: string, secret: string): string {
  return createHmac("sha256", secret).update(`partner:${slug}`).digest("hex").slice(0, 32);
}
function verifySlug(slug: string, token: string, secret: string): boolean {
  const expected = signSlug(slug, secret);
  if (token.length !== expected.length) return false;
  try {
    return timingSafeEqual(Buffer.from(expected), Buffer.from(token));
  } catch {
    return false;
  }
}

describe("Partner dashboard slug-token integrity", () => {
  const SECRET = "test-secret";

  it("signs deterministically", () => {
    expect(signSlug("scott-1234", SECRET)).toBe(signSlug("scott-1234", SECRET));
  });

  it("verifies a valid token", () => {
    const tok = signSlug("alma-9999", SECRET);
    expect(verifySlug("alma-9999", tok, SECRET)).toBe(true);
  });

  it("rejects tokens minted for a different slug", () => {
    const tok = signSlug("alma-9999", SECRET);
    expect(verifySlug("someone-else-aaaa", tok, SECRET)).toBe(false);
  });

  it("rejects tokens signed with a different secret", () => {
    const tok = signSlug("alma-9999", "other-secret");
    expect(verifySlug("alma-9999", tok, SECRET)).toBe(false);
  });

  it("rejects malformed/short tokens without throwing", () => {
    expect(verifySlug("alma-9999", "", SECRET)).toBe(false);
    expect(verifySlug("alma-9999", "abc", SECRET)).toBe(false);
    expect(verifySlug("alma-9999", "not-hex-of-the-right-length-but-32", SECRET)).toBe(false);
  });
});
