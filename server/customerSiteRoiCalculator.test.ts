/**
 * Contract — customer-side Site ROI Calculator (home page).
 *
 * Locks the math AND the wiring of the React component into Home.tsx.
 */
import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import {
  projectSiteRoi,
  SITE_ROI_DEFAULTS,
  type SiteRoiInput,
} from "../shared/customerSiteRoiModel";
import {
  WEBSITE_SETUP_DOLLARS,
  WEBSITE_MONTHLY_DOLLARS,
} from "../shared/pricing";

const ROOT = process.cwd();
const COMPONENT = fs.readFileSync(
  path.join(ROOT, "client/src/components/SiteRoiCalculator.tsx"),
  "utf8"
);
const HOME = fs.readFileSync(
  path.join(ROOT, "client/src/pages/Home.tsx"),
  "utf8"
);

describe("projectSiteRoi — math contract", () => {
  it("zero leads, zero conversion lift, zero churn → exactly the BBP cost as net loss", () => {
    const out = projectSiteRoi({
      avgSaleValue: 500,
      leadsPerMonth: 0,
      baselineCloseRate: 0.05,
      conversionLiftMultiplier: 1,
      horizonMonths: 12,
      activeRecurringCustomers: 0,
      baselineChurnRate: 0,
      churnReductionPct: 0,
      hoursPerPageInHouse: 0,
      pagesDelivered: 0,
    });
    expect(out.totalUpliftOverHorizon).toBe(0);
    expect(out.totalCost).toBe(WEBSITE_SETUP_DOLLARS + WEBSITE_MONTHLY_DOLLARS * 12);
    expect(out.netRoiOverHorizon).toBe(-(WEBSITE_SETUP_DOLLARS + WEBSITE_MONTHLY_DOLLARS * 12));
    expect(out.paybackMonths).toBe(-1);
  });

  it("100 leads × 5% baseline × 2x lift × $500 → conversion lift = 100*5%*$500 = $2,500/mo", () => {
    const out = projectSiteRoi({
      ...SITE_ROI_DEFAULTS,
      avgSaleValue: 500,
      leadsPerMonth: 100,
      baselineCloseRate: 0.05,
      conversionLiftMultiplier: 2.0,
      horizonMonths: 12,
      activeRecurringCustomers: 0,
      churnReductionPct: 0,
      baselineChurnRate: 0,
    });
    expect(out.baselineMonthlyRevenue).toBe(2500);  // 100 * 0.05 * 500
    expect(out.upliftedMonthlyRevenue).toBe(5000);  // 100 * 0.10 * 500
    expect(out.conversionLiftMonthly).toBe(2500);
    expect(out.churnSavingsMonthly).toBe(0);
  });

  it("churn savings: 100 active × (5% - 3.5%) churn × $500 sale = $750/mo", () => {
    const out = projectSiteRoi({
      ...SITE_ROI_DEFAULTS,
      avgSaleValue: 500,
      leadsPerMonth: 0,
      baselineCloseRate: 0.05,
      conversionLiftMultiplier: 1.0,
      horizonMonths: 12,
      activeRecurringCustomers: 100,
      baselineChurnRate: 0.05,
      churnReductionPct: 0.30, // 30% lower churn → 5% × 0.70 = 3.5%
    });
    expect(out.churnSavingsMonthly).toBe(750);
  });

  it("payback period: $5,000/mo uplift covers $495 setup + $495/mo within 1 month", () => {
    const out = projectSiteRoi({
      ...SITE_ROI_DEFAULTS,
      avgSaleValue: 500,
      leadsPerMonth: 100,
      baselineCloseRate: 0.05,
      conversionLiftMultiplier: 3.0, // 5% → 15% → +1000% reach but capped, lift = 100*0.10*500 = $5000
      horizonMonths: 12,
      activeRecurringCustomers: 0,
      churnReductionPct: 0,
      baselineChurnRate: 0,
    });
    expect(out.paybackMonths).toBe(1);
  });

  it("ROI multiple = totalUpliftOverHorizon / totalCost", () => {
    const out = projectSiteRoi(SITE_ROI_DEFAULTS);
    const expected = out.totalUpliftOverHorizon / out.totalCost;
    expect(out.roiMultiple).toBeCloseTo(Math.round(expected * 100) / 100, 1);
  });

  it("time saved: 10 pages × 50 hours/page = 500 hours", () => {
    const out = projectSiteRoi(SITE_ROI_DEFAULTS);
    expect(out.timeSavedHours).toBe(500);
  });

  it("close-rate ceiling: lift × baseline can never exceed 100%", () => {
    const out = projectSiteRoi({
      ...SITE_ROI_DEFAULTS,
      baselineCloseRate: 0.5,
      conversionLiftMultiplier: 5.0, // would imply 250%
    });
    // upliftedCloses must be ≤ leads (100% close rate cap)
    expect(out.upliftedMonthlyRevenue).toBeLessThanOrEqual(
      SITE_ROI_DEFAULTS.leadsPerMonth * SITE_ROI_DEFAULTS.avgSaleValue
    );
  });

  it("default inputs produce a credible positive ROI multiple", () => {
    const out = projectSiteRoi(SITE_ROI_DEFAULTS);
    expect(out.netRoiOverHorizon).toBeGreaterThan(0);
    expect(out.roiMultiple).toBeGreaterThan(1);
    expect(out.paybackMonths).toBeGreaterThan(0);
    expect(out.paybackMonths).toBeLessThan(12);
  });

  it("clamps negative inputs defensively", () => {
    const bad: SiteRoiInput = {
      avgSaleValue: -100,
      leadsPerMonth: -50,
      baselineCloseRate: -0.5,
      conversionLiftMultiplier: 0.5, // < 1, should clamp up to 1
      horizonMonths: 0,              // should clamp to 1
      activeRecurringCustomers: -10,
      baselineChurnRate: -0.2,
      churnReductionPct: 1.5,
      hoursPerPageInHouse: -5,
      pagesDelivered: -10,
    };
    const out = projectSiteRoi(bad);
    expect(out.baselineMonthlyRevenue).toBe(0);
    expect(out.upliftedMonthlyRevenue).toBe(0);
    expect(out.churnSavingsMonthly).toBe(0);
    expect(out.timeSavedHours).toBe(0);
  });
});

describe("SiteRoiCalculator component — wiring contract", () => {
  it("exposes the site-roi-calculator testid", () => {
    expect(COMPONENT).toMatch(/data-testid="site-roi-calculator"/);
  });

  it("ships both Simple and Advanced mode buttons", () => {
    expect(COMPONENT).toMatch(/data-testid="site-roi-mode-simple"/);
    expect(COMPONENT).toMatch(/data-testid="site-roi-mode-advanced"/);
  });

  it("renders the persistent reminder strip with all three pillars", () => {
    expect(COMPONENT).toMatch(/data-testid="site-roi-reminder-strip"/);
    expect(COMPONENT).toMatch(/hours saved/i);
    expect(COMPONENT).toMatch(/Better conversion across every campaign/i);
    expect(COMPONENT).toMatch(/Right-fit customers churn less/i);
  });

  it("imports the pure model from shared (single source of truth)", () => {
    expect(COMPONENT).toMatch(/from "@shared\/customerSiteRoiModel"/);
  });

  it("CTA points at the start flow", () => {
    expect(COMPONENT).toMatch(/data-testid="site-roi-cta"/);
    expect(COMPONENT).toMatch(/href="\/start"/);
  });
});

describe("Home page — calculator mounting contract", () => {
  it("imports SiteRoiCalculator", () => {
    expect(HOME).toMatch(/import SiteRoiCalculator from "@\/components\/SiteRoiCalculator"/);
  });

  it("mounts <SiteRoiCalculator /> on the page", () => {
    expect(HOME).toMatch(/<SiteRoiCalculator \/>/);
  });

  it("calculator appears BEFORE the SALES PAGE FORMULA section", () => {
    const calcIdx = HOME.indexOf("<SiteRoiCalculator />");
    const formulaIdx = HOME.indexOf("SALES PAGE FORMULA");
    expect(calcIdx).toBeGreaterThan(0);
    expect(formulaIdx).toBeGreaterThan(calcIdx);
  });
});
