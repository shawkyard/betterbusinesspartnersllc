/**
 * Tap & Earn — Phase 4 contract tests.
 *
 * Locks in the wiring contract for the native partner system so a future
 * refactor doesn't silently break attribution, NFC, or commission display.
 */
import { describe, it, expect } from "vitest";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";

function read(rel: string): string {
  return readFileSync(resolve(process.cwd(), rel), "utf8");
}

describe("Tap & Earn — Phase 4 wiring contract", () => {
  const app = read("client/src/App.tsx");
  const dashboard = read("client/src/pages/PartnerDashboard.tsx");
  const shareKit = read("client/src/components/TapAndEarnShareKit.tsx");
  const partnerKit = read("client/src/components/PartnerKit.tsx");
  const partnerCard = read("client/src/pages/PartnerCard.tsx");

  it("registers the canonical /refer/:slug route as a PartnerCard alias", () => {
    expect(app).toMatch(/path="\/refer\/:slug"\s+component=\{PartnerCard\}/);
    expect(app).toMatch(/path="\/refer\/:slug\/dashboard"\s+component=\{PartnerDashboard\}/);
  });

  it("keeps /p/:slug as a back-compat alias so old QR codes still resolve", () => {
    expect(app).toMatch(/path="\/p\/:slug"\s+component=\{PartnerCard\}/);
  });

  it("partner card drops the 5-year first-touch attribution cookie", () => {
    expect(partnerCard).toContain("bbp_ref_slug");
    expect(partnerCard).toContain("REFERRAL_COOKIE_DAYS = 5 * 365");
    expect(partnerCard).toMatch(/document\.cookie\s*=/);
  });

  it("partner kit snippet templates use the new /refer/{slug} URL", () => {
    expect(partnerKit).toMatch(/\/refer\/\$\{[^}]*slug[^}]*\}/);
    expect(partnerKit).not.toMatch(/\/p\/\$\{[^}]*slug[^}]*\}/);
  });

  it("partner dashboard mounts the Tap & Earn share kit", () => {
    expect(dashboard).toContain("import TapAndEarnShareKit");
    expect(dashboard).toMatch(/<TapAndEarnShareKit\s+slug=/);
  });

  it("dashboard advertises the new 30% setup + 10% lifetime subscription rule, not the legacy schedules", () => {
    expect(dashboard).toMatch(/30%/);                              // setup-fee rate
    expect(dashboard).toMatch(/10%/);                              // subscription rate
    expect(dashboard).toMatch(/lifetime|life of/i);                // recurring claim
    expect(dashboard).not.toMatch(/35%[^a-z]*on setup fees/i);    // not legacy 35/20/10
    expect(dashboard).not.toMatch(/\$99\s*per\s*paid\s*charge/i); // not legacy flat-$99
  });

  it("share kit ships all three distribution channels (link, QR, NFC)", () => {
    // Copy-link control
    expect(shareKit).toMatch(/Copy link/i);
    expect(shareKit).toMatch(/clipboard\.writeText/);

    // QR rendering + PNG download
    expect(shareKit).toContain("import QRCode from \"qrcode\"");
    expect(shareKit).toMatch(/QRCode\.toCanvas/);
    expect(shareKit).toMatch(/Download PNG/i);

    // Web NFC API
    expect(shareKit).toContain('"NDEFReader"');
    expect(shareKit).toMatch(/Write to NFC tag/i);
    expect(shareKit).toMatch(/recordType:\s*"url"/);
  });

  it("share kit always builds the canonical /refer/{slug} URL", () => {
    expect(shareKit).toMatch(/\/refer\/\$\{slug\}/);
  });
});

describe("Partner Program 2.0 — commission rule contract (30% setup, 10% subscription, lifetime)", () => {
  it("returns 30% on a $495 setup charge → $148.50 (14,850 cents)", async () => {
    const mod = await import("./db/partnerCommissions");
    const result = mod.commissionAmountCentsFor({
      chargeType: "setup_fee",
      monthIndex: 0,
      grossAmountCents: 49500,
    });
    expect(result.amountCents).toBe(14850);
    expect(result.rateBps).toBe(3000);
  });

  it("returns 30% on an ad-hoc one-time charge (deck/infographic via partner link)", async () => {
    const mod = await import("./db/partnerCommissions");
    const result = mod.commissionAmountCentsFor({
      chargeType: "one_time",
      monthIndex: 0,
      grossAmountCents: 49500,
    });
    expect(result.amountCents).toBe(14850);
    expect(result.rateBps).toBe(3000);
  });

  it("returns 10% on every subscription invoice for the LIFETIME of the customer", async () => {
    const mod = await import("./db/partnerCommissions");
    // Month 1 (initial)
    expect(
      mod.commissionAmountCentsFor({
        chargeType: "subscription_initial",
        monthIndex: 1,
        grossAmountCents: 49500,
      }).amountCents
    ).toBe(4950);
    // Month 12
    expect(
      mod.commissionAmountCentsFor({
        chargeType: "subscription_renewal",
        monthIndex: 12,
        grossAmountCents: 49500,
      }).amountCents
    ).toBe(4950);
    // Month 60 — no expiring tail
    expect(
      mod.commissionAmountCentsFor({
        chargeType: "subscription_renewal",
        monthIndex: 60,
        grossAmountCents: 49500,
      }).amountCents
    ).toBe(4950);
    // Month 120 — still 10%, lifetime
    expect(
      mod.commissionAmountCentsFor({
        chargeType: "subscription_renewal",
        monthIndex: 120,
        grossAmountCents: 49500,
      }).amountCents
    ).toBe(4950);
  });

  it("caps commission at 100% of gross for pathological micro-charges", async () => {
    const mod = await import("./db/partnerCommissions");
    // 30% of $0.50 would be $0.15 but a sub-cent floor still caps at gross.
    const tiny = mod.commissionAmountCentsFor({
      chargeType: "setup_fee",
      monthIndex: 0,
      grossAmountCents: 1, // 1 cent
    });
    // Math.floor(1 * 3000 / 10000) = 0, well under gross
    expect(tiny.amountCents).toBe(0);

    // Zero / negative gross safely returns zero
    expect(
      mod.commissionAmountCentsFor({
        chargeType: "setup_fee",
        monthIndex: 0,
        grossAmountCents: 0,
      }).amountCents
    ).toBe(0);
  });

  it("setup-fee commissions become payable 30 days after the card clears", async () => {
    const mod = await import("./db/partnerCommissions");
    const cleared = new Date(Date.UTC(2026, 4, 1, 12, 0, 0)); // May 1, 2026 UTC
    const payable = mod.setupCommissionPayableAfter(cleared);
    // 30 days later = May 31, 2026 UTC
    expect(payable.toISOString()).toBe("2026-05-31T12:00:00.000Z");
  });

  it("subscription-invoice commissions release on the next quarter close", async () => {
    const mod = await import("./db/partnerCommissions");
    // Invoice paid Jan 15 → quarter close Mar 31
    expect(
      mod.subscriptionCommissionPayableAfter(new Date(Date.UTC(2026, 0, 15))).toISOString()
    ).toBe("2026-03-31T23:59:59.999Z");
    // Invoice paid Apr 5 → quarter close Jun 30
    expect(
      mod.subscriptionCommissionPayableAfter(new Date(Date.UTC(2026, 3, 5))).toISOString()
    ).toBe("2026-06-30T23:59:59.999Z");
    // Invoice paid Dec 20 → quarter close Dec 31 (still inside Q4)
    expect(
      mod.subscriptionCommissionPayableAfter(new Date(Date.UTC(2026, 11, 20))).toISOString()
    ).toBe("2026-12-31T23:59:59.999Z");
    // Invoice paid Dec 31 (last day) → rolls to Mar 31 of next year
    expect(
      mod.subscriptionCommissionPayableAfter(new Date(Date.UTC(2026, 11, 31))).toISOString()
    ).toBe("2027-03-31T23:59:59.999Z");
  });
});

describe("Partner Program 2.0 — pricing constants are wired from shared/pricing.ts", () => {
  it("shared/pricing exposes the new commission BPS values + activity rule", async () => {
    const { PRICES } = await import("../shared/pricing");
    expect(PRICES.PARTNER_SETUP_COMMISSION_BPS).toBe(3000);
    expect(PRICES.PARTNER_SUBSCRIPTION_COMMISSION_BPS).toBe(1000);
    expect(PRICES.PARTNER_ACTIVITY_MIN_BILLED_USD).toBe(3000);
    expect(PRICES.PARTNER_ACTIVITY_WINDOW_DAYS).toBe(365);
    expect(PRICES.PARTNER_HELD_COMMISSION_EXPIRY_DAYS).toBe(90);
    expect(PRICES.PARTNER_SETUP_COMMISSION_HOLD_DAYS).toBe(30);
    expect(PRICES.PARTNER_SUBSCRIPTION_PAYOUT_CADENCE).toBe("quarterly");
  });
});
