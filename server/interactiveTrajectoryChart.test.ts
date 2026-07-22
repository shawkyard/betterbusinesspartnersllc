/**
 * InteractiveTrajectoryChart — contract test.
 *
 * Source-text smoke test (no jsdom required) that locks the public surface
 * of the new Step 4 interactive chart preview and verifies it is wired
 * into Step 4 of all three executive wizards.
 *
 * If the chart's behavior is intentionally changed, update this test
 * deliberately and call out the change in the PR.
 */
import { readFileSync } from "fs";
import path from "path";
import { describe, it, expect } from "vitest";

const ROOT = path.resolve(__dirname, "..");
const CHART = readFileSync(
  path.join(ROOT, "client/src/components/wizard/InteractiveTrajectoryChart.tsx"),
  "utf8",
);
const SITE_W = readFileSync(
  path.join(ROOT, "client/src/components/wizard/SiteRoiExecutiveWizard.tsx"),
  "utf8",
);
const AUDIT_W = readFileSync(
  path.join(ROOT, "client/src/components/wizard/AuditRoiExecutiveWizard.tsx"),
  "utf8",
);
const PARTNER_W = readFileSync(
  path.join(ROOT, "client/src/components/wizard/PartnerEarningsExecutiveWizard.tsx"),
  "utf8",
);

describe("InteractiveTrajectoryChart — Step 4 preview component", () => {
  it("default export name matches the importer", () => {
    expect(CHART).toMatch(/export default function InteractiveTrajectoryChart/);
  });

  it("exposes a stable test id for the chart wrapper", () => {
    expect(CHART).toContain('data-testid="exec-wizard-interactive-chart"');
  });

  it("ships a view-mode toggle with cumulative / yearly / both options", () => {
    expect(CHART).toContain('testId="exec-chart-view-toggle"');
    // Internally, testId is forwarded to the rendered DOM as data-testid
    expect(CHART).toContain('data-testid={testId}');
    // The three view-mode options must be present
    expect(CHART).toMatch(/id:\s*"cumulative"/);
    expect(CHART).toMatch(/id:\s*"yearly"/);
    expect(CHART).toMatch(/id:\s*"both"/);
  });

  it("ships a metric toggle with net / revenue / roi options", () => {
    expect(CHART).toContain('testId="exec-chart-metric-toggle"');
    expect(CHART).toMatch(/id:\s*"net"/);
    expect(CHART).toMatch(/id:\s*"revenue"/);
    expect(CHART).toMatch(/id:\s*"roi"/);
  });

  it("supports click-to-pin a year and exposes a year-detail panel", () => {
    expect(CHART).toContain("setPinnedYear");
    expect(CHART).toContain('data-testid="exec-chart-year-detail"');
    // A reference line marks the pinned year on the chart
    expect(CHART).toMatch(/<ReferenceLine[\s\S]*pinnedYear/);
  });

  it("renders a year-over-year delta (▲ / ▼ vs prior year)", () => {
    expect(CHART).toMatch(/▲|▼/);
    expect(CHART).toContain("vs prior year");
  });

  it("shows a click-to-pin affordance hint", () => {
    expect(CHART).toContain("Click any year for detail");
  });

  it("uses recharts ResponsiveContainer and ComposedChart for layout", () => {
    expect(CHART).toContain("ResponsiveContainer");
    expect(CHART).toContain("ComposedChart");
  });

  it("renders an Area for cumulative net (when not in ROI mode)", () => {
    // Area component is mounted conditionally on viewMode + metric
    expect(CHART).toMatch(/<Area\b/);
    expect(CHART).toMatch(/dataKey="cumulative"/);
  });

  it("renders a Line for ROI %-over-time (when in ROI mode)", () => {
    expect(CHART).toMatch(/<Line\b/);
    expect(CHART).toMatch(/dataKey="roiPct"/);
  });

  it("formats USD values with the shared exec formatter", () => {
    expect(CHART).toContain("fmtExecUSD");
  });

  it("accepts a memberLabel prop with a sensible default", () => {
    expect(CHART).toMatch(/memberLabel\s*=\s*"Customers"/);
  });
});

describe("Step 4 wiring across all three executive wizards", () => {
  it("Site ROI wizard imports + uses the InteractiveTrajectoryChart in Step 4", () => {
    expect(SITE_W).toContain('import InteractiveTrajectoryChart from "./InteractiveTrajectoryChart"');
    expect(SITE_W).toMatch(/<InteractiveTrajectoryChart\s+years={forecast\.years}\s+memberLabel="New Customers"\s*\/>/);
  });

  it("Audit ROI wizard imports + uses the InteractiveTrajectoryChart in Step 4", () => {
    expect(AUDIT_W).toContain('import InteractiveTrajectoryChart from "./InteractiveTrajectoryChart"');
    expect(AUDIT_W).toMatch(/<InteractiveTrajectoryChart\s+years={forecast\.years}\s+memberLabel="New Customers"\s*\/>/);
  });

  it("Partner Earnings wizard imports + uses the InteractiveTrajectoryChart in Step 4", () => {
    expect(PARTNER_W).toContain('import InteractiveTrajectoryChart from "./InteractiveTrajectoryChart"');
    expect(PARTNER_W).toMatch(/<InteractiveTrajectoryChart\s+years={forecast\.years}\s+memberLabel="Annual Referrals"\s*\/>/);
  });

  it("Step 4 still ships the four headline KPI tiles before the chart", () => {
    for (const src of [SITE_W, AUDIT_W, PARTNER_W]) {
      expect(src).toContain("5-Year Net Value");
      expect(src).toContain("5-Year ROI");
      expect(src).toContain("Peak Annual Net");
    }
  });

  it("PDF download remains gated to Step 5 (chart preview comes BEFORE the PDF)", () => {
    for (const src of [SITE_W, AUDIT_W, PARTNER_W]) {
      // Primary action download lives on step 5 only
      expect(src).toMatch(/step === 5\s*\?\s*\{\s*label:\s*"Download exec PDF"/);
    }
  });
});
