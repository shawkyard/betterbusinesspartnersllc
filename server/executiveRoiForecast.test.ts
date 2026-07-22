/**
 * Contract tests for the Executive ROI Forecast model.
 *
 * Pinned with the wizard wiring in:
 *   - client/src/components/wizard/SiteRoiExecutiveWizard.tsx
 *   - client/src/components/wizard/AuditRoiExecutiveWizard.tsx
 *   - client/src/components/wizard/PartnerEarningsExecutiveWizard.tsx
 *
 * If anyone changes the forecast math, these tests must be updated
 * deliberately and a designer-readable diff posted in the PR.
 */
import { describe, it, expect } from "vitest";
import {
  projectExecutiveForecast,
  fmtExecUSD,
  fmtMonths,
  fmtPct,
  type ExecutiveForecastInput,
} from "@shared/executiveRoiForecast";

const REALISTIC: ExecutiveForecastInput = {
  peakAnnualGrossRevenue: 250_000,
  peakAnnualVariableCost: 50_000,
  annualFixedCost: 5_940, // $495 * 12
  oneTimeCost: 495,
  peakMembers: 500,
  peakEnrollmentYear: 3,
  retentionRate: 0.85,
  rampSpeed: 1.0,
};

describe("projectExecutiveForecast", () => {
  it("returns exactly 5 forecast years", () => {
    const f = projectExecutiveForecast(REALISTIC);
    expect(f.years).toHaveLength(5);
    expect(f.years.map(y => y.year)).toEqual([1, 2, 3, 4, 5]);
  });

  it("monotonically ramps revenue up to peakEnrollmentYear, then decays by retention", () => {
    const f = projectExecutiveForecast({ ...REALISTIC, peakEnrollmentYear: 3, retentionRate: 0.85 });
    // Ramp years: year-1 < year-2 < year-3 revenue
    expect(f.years[0].incrementalRevenue).toBeLessThan(f.years[1].incrementalRevenue);
    expect(f.years[1].incrementalRevenue).toBeLessThan(f.years[2].incrementalRevenue);
    // Year-3 is peak. Years 4-5 decay according to retention 0.85
    expect(f.years[2].incrementalRevenue).toBeCloseTo(REALISTIC.peakAnnualGrossRevenue, 0);
    expect(f.years[3].incrementalRevenue).toBeCloseTo(REALISTIC.peakAnnualGrossRevenue * 0.85, 0);
    expect(f.years[4].incrementalRevenue).toBeCloseTo(REALISTIC.peakAnnualGrossRevenue * 0.85 * 0.85, 0);
  });

  it("includes the one-time cost only in year 1", () => {
    const f = projectExecutiveForecast({ ...REALISTIC, oneTimeCost: 10_000 });
    // Year 1: revenue - variableCost - fixed - oneTimeCost
    const y1 = f.years[0];
    expect(y1.netProfit).toBeCloseTo(
      y1.incrementalRevenue - y1.variableCost - REALISTIC.annualFixedCost - 10_000,
      0,
    );
    // Year 2 should NOT have the one-time cost
    const y2 = f.years[1];
    expect(y2.netProfit).toBeCloseTo(
      y2.incrementalRevenue - y2.variableCost - REALISTIC.annualFixedCost,
      0,
    );
  });

  it("fiveYearNetValue equals the year-5 cumulative net profit", () => {
    const f = projectExecutiveForecast(REALISTIC);
    expect(f.fiveYearNetValue).toBeCloseTo(f.years[4].cumulativeNetProfit, 2);
  });

  it("with healthy revenue, payback occurs inside 5 years", () => {
    const f = projectExecutiveForecast(REALISTIC);
    expect(f.paybackMonths).toBeGreaterThanOrEqual(0);
    expect(f.paybackMonths).toBeLessThan(60);
  });

  it("when costs exceed revenue, fiveYearNetValue goes negative (and payback caps at 60mo)", () => {
    const f = projectExecutiveForecast({
      ...REALISTIC,
      peakAnnualGrossRevenue: 1_000,
      annualFixedCost: 50_000,
    });
    expect(f.fiveYearNetValue).toBeLessThan(0);
    expect(f.paybackMonths).toBe(60);
  });

  it("clamps peakEnrollmentYear to [1, 5]", () => {
    const f1 = projectExecutiveForecast({ ...REALISTIC, peakEnrollmentYear: 0 });
    const f2 = projectExecutiveForecast({ ...REALISTIC, peakEnrollmentYear: 99 });
    expect(f1.years).toHaveLength(5);
    expect(f2.years).toHaveLength(5);
  });

  it("more aggressive ramp frontloads revenue", () => {
    const slow = projectExecutiveForecast({ ...REALISTIC, rampSpeed: 0.5 });
    const fast = projectExecutiveForecast({ ...REALISTIC, rampSpeed: 2.0 });
    // Fast should have higher year-1 revenue than slow
    expect(fast.years[0].incrementalRevenue).toBeGreaterThan(slow.years[0].incrementalRevenue);
  });

  it("peakAnnualNetProfit is the max single-year netProfit across all five years", () => {
    const f = projectExecutiveForecast(REALISTIC);
    const max = Math.max(...f.years.map(y => y.netProfit));
    expect(f.peakAnnualNetProfit).toBeCloseTo(max, 2);
  });

  it("activeMembers is ~80% of members", () => {
    const f = projectExecutiveForecast(REALISTIC);
    for (const y of f.years) {
      if (y.members > 0) {
        expect(y.activeMembers).toBe(Math.round(y.members * 0.8));
      }
    }
  });
});

describe("Executive forecast formatters", () => {
  it("fmtExecUSD shortens millions, thousands, and shows full dollars otherwise", () => {
    expect(fmtExecUSD(2_300_000)).toBe("$2.3M");
    expect(fmtExecUSD(12_500)).toBe("$13k");
    expect(fmtExecUSD(450)).toBe("$450");
    expect(fmtExecUSD(-1_500_000)).toBe("$-1.5M");
  });

  it("fmtExecUSD returns '—' on non-finite values", () => {
    expect(fmtExecUSD(NaN)).toBe("—");
    expect(fmtExecUSD(Infinity)).toBe("—");
  });

  it("fmtMonths returns months under 12, otherwise years + months", () => {
    expect(fmtMonths(8.3)).toBe("8.3 mo");
    expect(fmtMonths(24)).toBe("2 yr");
    expect(fmtMonths(30)).toBe("2 yr 6 mo");
    expect(fmtMonths(0)).toBe("—");
  });

  it("fmtPct formats percent at given precision", () => {
    expect(fmtPct(123.4, 0)).toBe("123%");
    expect(fmtPct(0.5, 1)).toBe("0.5%");
    expect(fmtPct(Infinity)).toBe("—");
  });
});

describe("Calculator → forecast mapping invariants", () => {
  // Each calculator builds an ExecutiveForecastInput from its own domain
  // model. These tests pin the shape so the wizards keep working.
  it("Site ROI mapping: with $25k/mo peak revenue → year-3 peak revenue ≈ $300k", () => {
    const peakMonthlyRevenue = 25_000;
    const annualFixedCost = 495 * 12;
    const oneTimeCost = 495;
    const f = projectExecutiveForecast({
      peakAnnualGrossRevenue: peakMonthlyRevenue * 12,
      peakAnnualVariableCost: peakMonthlyRevenue * 12 * 0.25,
      annualFixedCost,
      oneTimeCost,
      peakMembers: Math.round((peakMonthlyRevenue / 500) * 12),
      peakEnrollmentYear: 3,
      retentionRate: 0.85,
      rampSpeed: 1.0,
    });
    expect(f.years[2].incrementalRevenue).toBeCloseTo(300_000, 0);
  });

  it("Partner Earnings mapping: zero fixed cost, marketing spend = variable cost", () => {
    const f = projectExecutiveForecast({
      peakAnnualGrossRevenue: 24_000,
      peakAnnualVariableCost: 600, // $50/mo * 12
      annualFixedCost: 0,
      oneTimeCost: 0,
      peakMembers: 36,
      peakEnrollmentYear: 3,
      retentionRate: 0.85,
      rampSpeed: 1.0,
    });
    // No fixed cost → year 1 should have a small but positive net profit
    expect(f.years[0].fixedCost).toBe(0);
    expect(f.years[0].netProfit).toBeGreaterThan(0);
    // Partner has no platform fee; payback should be inside year 1
    expect(f.paybackMonths).toBeLessThan(12);
  });

  it("Audit ROI mapping: 10× peak revenue produces ~10× the 5-year net value", () => {
    const base = projectExecutiveForecast({ ...REALISTIC, peakAnnualGrossRevenue: 100_000, peakAnnualVariableCost: 25_000 });
    const big = projectExecutiveForecast({ ...REALISTIC, peakAnnualGrossRevenue: 1_000_000, peakAnnualVariableCost: 250_000 });
    // Net scales close to linearly with revenue (fixed cost is identical, so big > base * 10 is fine)
    expect(big.fiveYearNetValue).toBeGreaterThan(base.fiveYearNetValue * 9);
  });
});
