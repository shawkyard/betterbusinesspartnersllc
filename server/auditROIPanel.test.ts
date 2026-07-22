/**
 * Audit ROI Panel — contract tests.
 *
 * Locks:
 *   1. The pure projectAuditROI() math (deterministic, no React)
 *   2. AuditROIPanel.tsx imports + key testids (the page wiring)
 *   3. ICPScanner integration (panel is mounted center-stage, before
 *      the missed-audiences list)
 *   4. auditExecPdf.ts presence + key fields
 */
import { describe, it, expect } from "vitest";
import fs from "node:fs";
import path from "node:path";
import {
  projectAuditROI,
  DEFAULT_LIFT_BY_URGENCY,
  DEFAULT_VISITORS_BY_URGENCY,
  fmtUSD0,
  type AuditAudienceInput,
} from "../shared/auditRoiModel";

const ROOT = path.resolve(__dirname, "..");
const read = (p: string) => fs.readFileSync(path.join(ROOT, p), "utf8");

describe("auditRoiModel.projectAuditROI — pure math", () => {
  const baseAudiences: AuditAudienceInput[] = [
    { id: "a", name: "Birthday Parties", urgency: "high" },
    { id: "b", name: "Corporate Lunch", urgency: "medium" },
    { id: "c", name: "Dietary Restrictions", urgency: "low" },
  ];

  it("returns finite numbers for default inputs", () => {
    const r = projectAuditROI({
      avgSaleValue: 500,
      baselineConversionRate: 0.02,
      horizonMonths: 12,
      currentAudiencesCount: 3,
      missedAudiences: baseAudiences,
    });
    expect(Number.isFinite(r.netUpliftHorizonRevenue)).toBe(true);
    expect(Number.isFinite(r.upliftMonthlyRevenue)).toBe(true);
    expect(Number.isFinite(r.totalHorizonRevenue)).toBe(true);
    expect(r.perAudience).toHaveLength(3);
  });

  it("uses default visitors + lift when omitted (driven by urgency)", () => {
    const r = projectAuditROI({
      avgSaleValue: 500,
      baselineConversionRate: 0.02,
      horizonMonths: 12,
      currentAudiencesCount: 0,
      missedAudiences: baseAudiences,
    });
    const high = r.perAudience.find(a => a.id === "a")!;
    expect(high.monthlyVisitors).toBe(DEFAULT_VISITORS_BY_URGENCY.high);
    expect(high.conversionLift).toBe(DEFAULT_LIFT_BY_URGENCY.high);
  });

  it("higher-urgency audience generates more revenue than lower-urgency", () => {
    const r = projectAuditROI({
      avgSaleValue: 500,
      baselineConversionRate: 0.02,
      horizonMonths: 12,
      currentAudiencesCount: 0,
      missedAudiences: baseAudiences,
    });
    const high = r.perAudience.find(a => a.id === "a")!;
    const low = r.perAudience.find(a => a.id === "c")!;
    expect(high.horizonRevenue).toBeGreaterThan(low.horizonRevenue);
  });

  it("user-supplied conversion lift overrides default", () => {
    const r = projectAuditROI({
      avgSaleValue: 500,
      baselineConversionRate: 0.02,
      horizonMonths: 12,
      currentAudiencesCount: 0,
      missedAudiences: [
        { id: "a", name: "X", urgency: "high", conversionLift: 1 },
      ],
    });
    expect(r.perAudience[0].conversionLift).toBe(1);
  });

  it("payback period is positive and finite when uplift > BBP monthly", () => {
    const r = projectAuditROI({
      avgSaleValue: 1000,
      baselineConversionRate: 0.03,
      horizonMonths: 12,
      currentAudiencesCount: 0,
      missedAudiences: baseAudiences,
    });
    expect(r.paybackMonths).toBeGreaterThan(0);
    expect(Number.isFinite(r.paybackMonths)).toBe(true);
  });

  it("ROI multiple grows when avgSaleValue grows", () => {
    const lo = projectAuditROI({
      avgSaleValue: 200,
      baselineConversionRate: 0.02,
      horizonMonths: 12,
      currentAudiencesCount: 0,
      missedAudiences: baseAudiences,
    });
    const hi = projectAuditROI({
      avgSaleValue: 2000,
      baselineConversionRate: 0.02,
      horizonMonths: 12,
      currentAudiencesCount: 0,
      missedAudiences: baseAudiences,
    });
    expect(hi.roiMultiple).toBeGreaterThan(lo.roiMultiple);
  });

  it("churn-reduction adds ~15% to per-audience revenue", () => {
    const without = projectAuditROI({
      avgSaleValue: 500,
      baselineConversionRate: 0.02,
      horizonMonths: 12,
      currentAudiencesCount: 0,
      missedAudiences: baseAudiences,
      applyChurnReduction: false,
    });
    const withChurn = projectAuditROI({
      avgSaleValue: 500,
      baselineConversionRate: 0.02,
      horizonMonths: 12,
      currentAudiencesCount: 0,
      missedAudiences: baseAudiences,
      applyChurnReduction: true,
    });
    const ratio = withChurn.upliftMonthlyRevenue / without.upliftMonthlyRevenue;
    expect(ratio).toBeGreaterThan(1.1);
    expect(ratio).toBeLessThan(1.2);
  });

  it("perAudience shareOfTotal sums to ~100", () => {
    const r = projectAuditROI({
      avgSaleValue: 500,
      baselineConversionRate: 0.02,
      horizonMonths: 12,
      currentAudiencesCount: 0,
      missedAudiences: baseAudiences,
    });
    const sum = r.perAudience.reduce((s, a) => s + a.shareOfTotal, 0);
    expect(Math.abs(sum - 100)).toBeLessThan(0.5);
  });

  it("handles empty missed-audiences list gracefully", () => {
    const r = projectAuditROI({
      avgSaleValue: 500,
      baselineConversionRate: 0.02,
      horizonMonths: 12,
      currentAudiencesCount: 5,
      missedAudiences: [],
    });
    expect(r.upliftMonthlyRevenue).toBe(0);
    expect(r.paybackMonths).toBe(Infinity);
    expect(r.perAudience).toEqual([]);
  });

  it("fmtUSD0 formats whole dollars", () => {
    expect(fmtUSD0(1234)).toBe("$1,234");
    expect(fmtUSD0(0)).toBe("$0");
    expect(fmtUSD0(NaN)).toBe("—");
  });
});

describe("AuditROIPanel component wiring", () => {
  const panel = read("client/src/components/AuditROIPanel.tsx");

  it("imports the shared model", () => {
    expect(panel).toMatch(/from\s+["']@shared\/auditRoiModel["']/);
    expect(panel).toContain("projectAuditROI");
  });

  it("exposes the headline revenue testid (center-stage anchor)", () => {
    expect(panel).toContain('data-testid="audit-headline-revenue"');
  });

  it("exposes the executive PDF download button", () => {
    expect(panel).toContain('data-testid="audit-exec-pdf-download"');
  });

  it("uses sliders for avg sale, baseline conv, horizon, per-audience lift", () => {
    expect(panel).toContain('"slider-avg-sale"');
    expect(panel).toContain('"slider-baseline-conv"');
    expect(panel).toContain('"slider-horizon"');
    expect(panel).toMatch(/audience-lift-\$\{/);
  });

  it("includes the three reminder pillars (conversion lift, churn, speed)", () => {
    expect(panel).toMatch(/2.4×|2-4×|2.{1,2}4×/);
    expect(panel.toLowerCase()).toContain("churn");
    expect(panel.toLowerCase()).toMatch(/days,?\s+not\s+months/);
  });

  it("delegates the email-summary to the shared RoiExportPanel", () => {
    expect(panel).toContain("RoiExportPanel");
    expect(panel).toContain("buildPayload");
  });
});

describe("ICPScanner — AuditROIPanel mounted center-stage", () => {
  const scanner = read("client/src/pages/tools/ICPScanner.tsx");

  it("imports AuditROIPanel", () => {
    expect(scanner).toMatch(/import\s+AuditROIPanel\s+from/);
  });

  it("mounts AuditROIPanel before the missed-audiences list", () => {
    const audIdx = scanner.indexOf("<AuditROIPanel");
    const missedIdx = scanner.indexOf("Customer Types You're Missing");
    expect(audIdx).toBeGreaterThan(0);
    expect(missedIdx).toBeGreaterThan(audIdx);
  });

  it("passes business name + score + missed audiences to the panel", () => {
    expect(scanner).toContain("businessName={result.businessName}");
    expect(scanner).toContain("overallScore={result.overallScore}");
    expect(scanner).toMatch(/missedAudiences=\{result\.missedAudiences/);
  });
});

describe("auditExecPdf builder", () => {
  const pdf = read("client/src/lib/auditExecPdf.ts");

  it("exports buildAuditExecPdf", () => {
    expect(pdf).toMatch(/export\s+function\s+buildAuditExecPdf/);
  });

  it("uses jsPDF (already in package.json)", () => {
    expect(pdf).toContain('from "jspdf"');
  });

  it("renders 2 pages (page 1 hero + page 2 assumptions/methodology)", () => {
    expect(pdf).toContain("doc.addPage()");
  });

  it("imports the shared audit ROI types", () => {
    expect(pdf).toContain('from "@shared/auditRoiModel"');
  });

  it("returns a Blob (downloaded on the fly)", () => {
    expect(pdf).toMatch(/doc\.output\(["']blob["']\)/);
  });
});

describe("Audit ROI export — companion downloadBlob helper", () => {
  const roiPdf = read("client/src/lib/roiPdf.ts");

  it("exports downloadBlob", () => {
    expect(roiPdf).toMatch(/export\s+function\s+downloadBlob/);
  });

  it("triggers an <a download=...> click", () => {
    expect(roiPdf).toContain("createObjectURL");
    expect(roiPdf).toContain("revokeObjectURL");
  });
});
