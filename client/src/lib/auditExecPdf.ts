/**
 * Executive-level audit PDF report.
 *
 * Produces a 2-page boardroom-ready document the prospect can hand to a
 * decision-maker:
 *   - Page 1: hero number, big stat tiles, audience-by-audience revenue bar
 *   - Page 2: assumptions, methodology, and the BBP CTA
 *
 * Built with jsPDF (no headless browser needed) — the prospect taps the
 * button and gets a download in <500ms.
 */
import jsPDF from "jspdf";
import { fmtUSD0, type AuditRoiResult } from "@shared/auditRoiModel";

const ORANGE = "#F97316";
const ORANGE_DARK = "#ea580c";
const BLACK = "#0a0a14";
const GREY_DARK = "#404040";
const GREY = "#6b7280";
const GREY_LIGHT = "#9ca3af";
const RED = "#EF4444";
const AMBER = "#F59E0B";
const GREEN = "#10B981";

function urgencyHex(u: "high" | "medium" | "low"): string {
  return u === "high" ? RED : u === "medium" ? AMBER : GREEN;
}

export interface AuditExecPdfInput {
  businessName: string;
  businessType: string;
  overallScore?: number;
  currentAudiencesCount: number;
  missedAudiences: Array<{
    name: string;
    urgency: "high" | "medium" | "low";
    description: string;
    opportunity: string;
  }>;
  inputs: {
    avgSaleValue: number;
    baselineConv: number;
    horizonMonths: number;
  };
  result: AuditRoiResult;
}

/**
 * Build the exec-level PDF and return it as a Blob (caller decides
 * download vs preview).
 */
export function buildAuditExecPdf(input: AuditExecPdfInput): Blob {
  const doc = new jsPDF({ unit: "mm", format: "letter" });
  const pageW = doc.internal.pageSize.getWidth();
  const pageH = doc.internal.pageSize.getHeight();
  const margin = 16;
  const contentW = pageW - margin * 2;

  // ── PAGE 1 ─────────────────────────────────────────────────────────────
  // Hero band
  doc.setFillColor(ORANGE);
  doc.rect(0, 0, pageW, 38, "F");

  doc.setFont("helvetica", "bold");
  doc.setFontSize(9);
  doc.setTextColor("#ffffff");
  doc.text("EXECUTIVE AUDIT REPORT", margin, 12);

  doc.setFontSize(22);
  doc.text(input.businessName, margin, 22);

  doc.setFont("helvetica", "normal");
  doc.setFontSize(10);
  doc.setTextColor("rgba(255,255,255,0.9)");
  doc.text(input.businessType, margin, 28);

  const dateStr = new Date().toLocaleString("en-US", {
    dateStyle: "medium",
  });
  doc.setFontSize(8.5);
  doc.text(`Prepared ${dateStr}`, pageW - margin, 28, { align: "right" });

  if (input.overallScore != null) {
    doc.setFont("helvetica", "bold");
    doc.setFontSize(8);
    doc.text(`Audit Score: ${input.overallScore}/100`, pageW - margin, 12, { align: "right" });
  }

  // Hero number block
  let y = 52;
  doc.setFont("helvetica", "bold");
  doc.setFontSize(11);
  doc.setTextColor(GREY);
  doc.text(
    `PROJECTED REVENUE UPLIFT — ${input.inputs.horizonMonths} MONTHS`,
    margin,
    y
  );
  y += 12;

  doc.setFont("helvetica", "bold");
  doc.setFontSize(40);
  doc.setTextColor(ORANGE_DARK);
  doc.text(fmtUSD0(input.result.netUpliftHorizonRevenue), margin, y);
  y += 8;

  doc.setFont("helvetica", "normal");
  doc.setFontSize(10);
  doc.setTextColor(GREY_DARK);
  const subtitleText = doc.splitTextToSize(
    `On top of existing baseline. Driven by ${input.missedAudiences.length} ` +
      `audience-targeted landing pages identified in the ICP scan.`,
    contentW
  );
  doc.text(subtitleText, margin, y);
  y += subtitleText.length * 4 + 4;

  // Stat tiles row
  y += 4;
  const tileW = (contentW - 8) / 3;
  const tiles = [
    {
      label: "Monthly uplift",
      value: fmtUSD0(input.result.upliftMonthlyRevenue),
      color: GREEN,
    },
    {
      label: "Payback period",
      value: Number.isFinite(input.result.paybackMonths)
        ? input.result.paybackMonths < 1
          ? "<1 mo"
          : `${input.result.paybackMonths.toFixed(1)} mo`
        : "—",
      color: "#3B82F6",
    },
    {
      label: "ROI multiple",
      value: `${input.result.roiMultiple.toFixed(1)}×`,
      color: ORANGE,
    },
  ];

  tiles.forEach((t, i) => {
    const x = margin + i * (tileW + 4);
    doc.setFillColor(248, 248, 250);
    doc.roundedRect(x, y, tileW, 22, 2, 2, "F");
    doc.setFont("helvetica", "bold");
    doc.setFontSize(8);
    doc.setTextColor(GREY);
    doc.text(t.label.toUpperCase(), x + 3, y + 5);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(16);
    doc.setTextColor(t.color);
    doc.text(t.value, x + 3, y + 15);
  });
  y += 30;

  // Audience-by-audience revenue bar chart
  doc.setFont("helvetica", "bold");
  doc.setFontSize(12);
  doc.setTextColor(BLACK);
  doc.text("Revenue contribution by missed audience", margin, y);
  y += 2;
  doc.setDrawColor(220);
  doc.line(margin, y, pageW - margin, y);
  y += 6;

  const maxRev = Math.max(
    1,
    ...input.result.perAudience.map(a => a.horizonRevenue)
  );

  for (const a of input.result.perAudience.slice(0, 10)) {
    if (y > pageH - 40) break;
    doc.setFont("helvetica", "bold");
    doc.setFontSize(9);
    doc.setTextColor(BLACK);
    const nameLine = doc.splitTextToSize(a.name, contentW * 0.55);
    doc.text(nameLine[0] || a.name, margin, y);

    doc.setFont("helvetica", "bold");
    doc.setFontSize(9);
    doc.setTextColor(BLACK);
    doc.text(fmtUSD0(a.horizonRevenue), pageW - margin, y, { align: "right" });

    y += 2.5;

    // Bar track
    const barTrackW = contentW;
    doc.setFillColor(240, 240, 240);
    doc.rect(margin, y, barTrackW, 3, "F");

    // Bar fill
    const barW = Math.max(1, (a.horizonRevenue / maxRev) * barTrackW);
    const hex = urgencyHex(a.urgency);
    const rgb = hexToRgb(hex);
    doc.setFillColor(rgb.r, rgb.g, rgb.b);
    doc.rect(margin, y, barW, 3, "F");

    y += 5;

    doc.setFont("helvetica", "italic");
    doc.setFontSize(7.5);
    doc.setTextColor(GREY);
    doc.text(
      `${a.urgency.toUpperCase()} • ${a.conversionLift.toFixed(1)}× lift • ${a.monthlyVisitors.toLocaleString()} monthly visitors`,
      margin,
      y
    );
    y += 5;
  }

  // ── PAGE 2 ─────────────────────────────────────────────────────────────
  doc.addPage();

  // Section header
  let y2 = 22;
  doc.setFont("helvetica", "bold");
  doc.setFontSize(16);
  doc.setTextColor(BLACK);
  doc.text("Assumptions & methodology", margin, y2);
  y2 += 2;
  doc.setDrawColor(ORANGE);
  doc.setLineWidth(0.8);
  doc.line(margin, y2, margin + 30, y2);
  doc.setLineWidth(0.2);
  y2 += 8;

  const assumptions: Array<[string, string]> = [
    ["Average sale value", fmtUSD0(input.inputs.avgSaleValue)],
    [
      "Baseline conversion rate (current site)",
      `${(input.inputs.baselineConv * 100).toFixed(2)}%`,
    ],
    ["Projection horizon", `${input.inputs.horizonMonths} months`],
    ["Current audiences served", input.currentAudiencesCount.toString()],
    ["Missed audiences", input.missedAudiences.length.toString()],
    [
      "Total BBP investment over horizon",
      fmtUSD0(input.result.bbpCostHorizon),
    ],
  ];

  doc.setFont("helvetica", "normal");
  doc.setFontSize(10);
  for (const [label, value] of assumptions) {
    doc.setTextColor(GREY_DARK);
    doc.text(label, margin, y2);
    doc.setFont("helvetica", "bold");
    doc.setTextColor(BLACK);
    doc.text(value, pageW - margin, y2, { align: "right" });
    doc.setFont("helvetica", "normal");
    y2 += 6;
  }

  y2 += 6;

  // Methodology note
  doc.setFont("helvetica", "bold");
  doc.setFontSize(11);
  doc.setTextColor(BLACK);
  doc.text("Why this works", margin, y2);
  y2 += 6;

  const methodology = [
    "Each missed audience gets a dedicated landing page that speaks directly to that audience's reason to buy.",
    "Audience-targeted pages typically lift conversion 2–4× over a generic homepage (industry benchmarks).",
    "Right-fit customers acquired through targeted pages churn ~30% less — your revenue compounds, not leaks.",
    "Same ad budget, same SEO traffic, same in-store QR codes — they all convert harder.",
  ];

  doc.setFont("helvetica", "normal");
  doc.setFontSize(9.5);
  doc.setTextColor(GREY_DARK);
  for (const line of methodology) {
    const wrapped = doc.splitTextToSize(`•  ${line}`, contentW);
    doc.text(wrapped, margin, y2);
    y2 += wrapped.length * 4.5 + 1;
  }

  y2 += 6;

  // Audience details
  doc.setFont("helvetica", "bold");
  doc.setFontSize(11);
  doc.setTextColor(BLACK);
  doc.text("Audience opportunity details", margin, y2);
  y2 += 6;

  for (const a of input.missedAudiences.slice(0, 6)) {
    if (y2 > pageH - 50) break;
    const hex = urgencyHex(a.urgency);
    const rgb = hexToRgb(hex);

    // Urgency dot + name
    doc.setFillColor(rgb.r, rgb.g, rgb.b);
    doc.circle(margin + 1.5, y2 - 1.2, 1.2, "F");
    doc.setFont("helvetica", "bold");
    doc.setFontSize(10);
    doc.setTextColor(BLACK);
    doc.text(a.name, margin + 5, y2);

    doc.setFont("helvetica", "bold");
    doc.setFontSize(7.5);
    doc.setTextColor(rgb.r, rgb.g, rgb.b);
    doc.text(a.urgency.toUpperCase(), pageW - margin, y2, { align: "right" });
    y2 += 4;

    if (a.description) {
      doc.setFont("helvetica", "normal");
      doc.setFontSize(9);
      doc.setTextColor(GREY_DARK);
      const desc = doc.splitTextToSize(a.description, contentW - 4);
      doc.text(desc, margin + 5, y2);
      y2 += desc.length * 4 + 1;
    }
    if (a.opportunity) {
      doc.setFont("helvetica", "italic");
      doc.setFontSize(8.5);
      doc.setTextColor(GREY);
      const opp = doc.splitTextToSize(`Opportunity: ${a.opportunity}`, contentW - 4);
      doc.text(opp, margin + 5, y2);
      y2 += opp.length * 3.8 + 3;
    }
    y2 += 1;
  }

  // CTA band — bottom of page 2
  const ctaY = pageH - 32;
  doc.setFillColor(ORANGE);
  doc.roundedRect(margin, ctaY, contentW, 18, 2, 2, "F");
  doc.setFont("helvetica", "bold");
  doc.setFontSize(12);
  doc.setTextColor("#ffffff");
  doc.text("Start your $495 build — pages live in days, not months", margin + 5, ctaY + 7);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(9);
  doc.text(
    "betterbusinesspartnersllc.com  •  801-624-8688",
    margin + 5,
    ctaY + 13
  );

  // Footer
  doc.setFont("helvetica", "italic");
  doc.setFontSize(7);
  doc.setTextColor(GREY_LIGHT);
  doc.text(
    "Revenue projections are estimates derived from your inputs, the ICP scan, and industry benchmarks. Actual results vary.",
    margin,
    pageH - 8
  );

  return doc.output("blob");
}

// ── Helper ───────────────────────────────────────────────────────────────
function hexToRgb(hex: string): { r: number; g: number; b: number } {
  const clean = hex.replace("#", "");
  const r = parseInt(clean.substring(0, 2), 16);
  const g = parseInt(clean.substring(2, 4), 16);
  const b = parseInt(clean.substring(4, 6), 16);
  return { r, g, b };
}
