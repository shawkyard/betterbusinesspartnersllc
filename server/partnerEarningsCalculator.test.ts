/**
 * Contract — Partner Earnings Calculator
 *
 * Locks BOTH the pure earnings math (so the marketing page can never lie to
 * a prospect) AND the wiring of the React component into /partners.
 */
import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import {
  projectEarnings,
  SIMPLE_DEFAULTS,
  type EarningsInput,
} from "../shared/partnerEarningsModel";
import {
  PARTNER_SETUP_COMMISSION_DOLLARS,
  PARTNER_SUBSCRIPTION_COMMISSION_DOLLARS,
} from "../shared/pricing";

const ROOT = process.cwd();
const COMPONENT = fs.readFileSync(
  path.join(ROOT, "client/src/components/PartnerEarningsCalculator.tsx"),
  "utf8"
);
const PARTNERS = fs.readFileSync(
  path.join(ROOT, "client/src/pages/Partners.tsx"),
  "utf8"
);

describe("projectEarnings — math contract", () => {
  it("zero referrals → zero everything (degenerate base case)", () => {
    const out = projectEarnings({
      referralsPerMonth: 0,
      horizonMonths: 24,
      churnRatePerMonth: 0,
      minutesPerReferral: 30,
      marketingSpendPerMonth: 0,
    });
    expect(out.grossEarnings).toBe(0);
    expect(out.setupCommissions).toBe(0);
    expect(out.subscriptionCommissions).toBe(0);
    expect(out.netEarnings).toBe(0);
    expect(out.activeCustomersAtHorizonEnd).toBe(0);
  });

  it("zero churn, 1/month, 12 months → setup = 12×148.50, subs = sum(1..12) × 49.50", () => {
    const out = projectEarnings({
      referralsPerMonth: 1,
      horizonMonths: 12,
      churnRatePerMonth: 0,
      minutesPerReferral: 0,
      marketingSpendPerMonth: 0,
    });
    expect(out.setupCommissions).toBe(
      Math.round(12 * PARTNER_SETUP_COMMISSION_DOLLARS * 100) / 100
    );
    // Sum 1+2+...+12 = 78 paying months
    expect(out.subscriptionCommissions).toBe(
      Math.round(78 * PARTNER_SUBSCRIPTION_COMMISSION_DOLLARS * 100) / 100
    );
    expect(out.activeCustomersAtHorizonEnd).toBe(12);
  });

  it("100% churn at end of every month → only month-of-signup billing counts", () => {
    const out = projectEarnings({
      referralsPerMonth: 1,
      horizonMonths: 12,
      churnRatePerMonth: 1.0,
      minutesPerReferral: 0,
      marketingSpendPerMonth: 0,
    });
    // Each month exactly 1 customer pays once before churning out
    expect(out.subscriptionCommissions).toBe(
      Math.round(12 * PARTNER_SUBSCRIPTION_COMMISSION_DOLLARS * 100) / 100
    );
    expect(out.activeCustomersAtHorizonEnd).toBe(0);
  });

  it("marketing cost subtracts from net; ROI multiple is net/marketing", () => {
    const out = projectEarnings({
      referralsPerMonth: 2,
      horizonMonths: 24,
      churnRatePerMonth: 0.03,
      minutesPerReferral: 30,
      marketingSpendPerMonth: 100,
    });
    expect(out.marketingCost).toBe(2400);
    expect(out.netEarnings).toBe(
      Math.round((out.grossEarnings - out.marketingCost) * 100) / 100
    );
    expect(out.roiMultiple).toBeGreaterThan(0);
    expect(Number.isFinite(out.roiMultiple)).toBe(true);
  });

  it("zero hours invested → effectiveHourlyRate = Infinity (avoids divide-by-zero)", () => {
    const out = projectEarnings({
      referralsPerMonth: 1,
      horizonMonths: 12,
      churnRatePerMonth: 0,
      minutesPerReferral: 0,
      marketingSpendPerMonth: 0,
    });
    expect(out.effectiveHourlyRate).toBe(Infinity);
  });

  it("simple defaults give a credible non-zero gross", () => {
    const out = projectEarnings(SIMPLE_DEFAULTS);
    expect(out.grossEarnings).toBeGreaterThan(1000);
    expect(out.grossEarnings).toBeLessThan(100000); // sanity ceiling
  });

  it("clamps negative inputs to zero (defensive)", () => {
    const bad: EarningsInput = {
      referralsPerMonth: -5,
      horizonMonths: -3,
      churnRatePerMonth: -0.5,
      minutesPerReferral: -10,
      marketingSpendPerMonth: -200,
    };
    const out = projectEarnings(bad);
    expect(out.grossEarnings).toBe(0);
    expect(out.marketingCost).toBe(0);
  });

  it("monotonically increases as referralsPerMonth increases", () => {
    const a = projectEarnings({ ...SIMPLE_DEFAULTS, referralsPerMonth: 1 });
    const b = projectEarnings({ ...SIMPLE_DEFAULTS, referralsPerMonth: 5 });
    const c = projectEarnings({ ...SIMPLE_DEFAULTS, referralsPerMonth: 10 });
    expect(b.grossEarnings).toBeGreaterThan(a.grossEarnings);
    expect(c.grossEarnings).toBeGreaterThan(b.grossEarnings);
  });
});

describe("PartnerEarningsCalculator component — wiring contract", () => {
  it("exposes the partner-earnings-calculator testid", () => {
    expect(COMPONENT).toMatch(/data-testid="partner-earnings-calculator"/);
  });

  it("ships both Simple and Advanced mode buttons", () => {
    expect(COMPONENT).toMatch(/data-testid="calculator-mode-simple"/);
    expect(COMPONENT).toMatch(/data-testid="calculator-mode-advanced"/);
  });

  it("renders the persistent reminder strip", () => {
    expect(COMPONENT).toMatch(/data-testid="calculator-reminder-strip"/);
  });

  it("includes the time-savings + churn-savings reminder copy", () => {
    expect(COMPONENT).toMatch(/Lifetime/i);
    expect(COMPONENT).toMatch(/Right-fit customers churn less/i);
  });

  it("imports the pure model from shared (single source of truth)", () => {
    expect(COMPONENT).toMatch(/from "@shared\/partnerEarningsModel"/);
  });
});

describe("/partners — calculator mounting contract", () => {
  it("mounts <PartnerEarningsCalculator /> on the page", () => {
    expect(PARTNERS).toMatch(/<PartnerEarningsCalculator \/>/);
  });

  it("calculator appears AFTER the pay-sheet ribbon", () => {
    const ribbonIdx = PARTNERS.indexOf('data-testid="partners-pay-sheet-ribbon"');
    const calcIdx = PARTNERS.indexOf("<PartnerEarningsCalculator />");
    expect(ribbonIdx).toBeGreaterThan(0);
    expect(calcIdx).toBeGreaterThan(ribbonIdx);
  });

  it("calculator appears BEFORE the EARNINGS CARD section", () => {
    const calcIdx = PARTNERS.indexOf("<PartnerEarningsCalculator />");
    const earningsIdx = PARTNERS.indexOf("EARNINGS CARD");
    expect(calcIdx).toBeGreaterThan(0);
    expect(earningsIdx).toBeGreaterThan(calcIdx);
  });
});
