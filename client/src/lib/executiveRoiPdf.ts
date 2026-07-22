/**
 * executiveRoiPdf — multi-page boardroom-quality PDF for the Executive Mode wizard.
 *
 * Pages:
 *   1. Cover — orange band, calculator title, 4 headline KPIs
 *   2. Executive summary — 4-up stat tiles + investment breakdown
 *   3. 5-year trajectory table + methodology
 *   4. Call to action band + contact
 *
 * Reuses downloadBlob() from roiPdf.ts.
 */
import { jsPDF } from "jspdf";
import { downloadBlob } from "./roiPdf";
import {
  fmtExecUSD,
  fmtExecUSDFull,
  fmtMonths,
  fmtPct,
  type ExecutiveForecast,
} from "@shared/executiveRoiForecast";

export interface ExecutivePdfInput {
  /** Calculator-specific title, e.g. "Site ROI — 5-Year Executive Report" */
  title: string;
  /** Subtitle, e.g. "Prepared for {company}" or "Audience-targeted ROI" */
  subtitle?: string;
  /** Recipient name and / or company. */
  recipient?: string;
  /** Forecast from projectExecutiveForecast(). */
  forecast: ExecutiveForecast;
  /** Memberlabel shown in the table ("New Customers", "Referrals", etc.) */
  memberLabel: string;
  /** What investment paid for, e.g. "BBP $495 setup + $495/mo program" */
  investmentDescription: string;
  /** Key assumption bullets shown in methodology section. */
  assumptions: string[];
  /** Optional CTA URL displayed on final page */
  ctaUrl?: string;
  /** Optional CTA label */
  ctaLabel?: string;
}

const ORANGE: [number, number, number] = [249, 115, 22];
const INK: [number, number, number] = [17, 17, 26];
const MID: [number, number, number] = [110, 110, 130];
const GREEN: [number, number, number] = [16, 185, 129];

export function buildExecutiveRoiPdf(input: ExecutivePdfInput): Blob {
  const doc = new jsPDF({ unit: "pt", format: "letter" });
  const W = doc.internal.pageSize.getWidth();
  const H = doc.internal.pageSize.getHeight();

  // ── PAGE 1: COVER ────────────────────────────────────────────────
  // Orange top band
  doc.setFillColor(...ORANGE);
  doc.rect(0, 0, W, 110, "F");

  doc.setTextColor(255, 255, 255);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(11);
  doc.text("HAWKTECH AI", 40, 40);
  doc.setFontSize(9);
  doc.setFont("helvetica", "normal");
  doc.text("Executive ROI Report", 40, 56);

  doc.setFontSize(9);
  doc.text(new Date().toLocaleDateString("en-US", { dateStyle: "long" }), W - 40, 40, { align: "right" });

  // Title block
  doc.setTextColor(...INK);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(26);
  const titleLines = doc.splitTextToSize(input.title, W - 80);
  doc.text(titleLines, 40, 170);

  if (input.subtitle) {
    doc.setFont("helvetica", "normal");
    doc.setFontSize(13);
    doc.setTextColor(...MID);
    doc.text(input.subtitle, 40, 200);
  }
  if (input.recipient) {
    doc.setFont("helvetica", "bold");
    doc.setFontSize(11);
    doc.setTextColor(...INK);
    doc.text(`Prepared for: ${input.recipient}`, 40, 222);
  }

  // 4 headline KPIs
  const headlineY = 270;
  const headlineKpis = [
    { label: "5-Year Net Value", value: fmtExecUSD(input.forecast.fiveYearNetValue) },
    { label: "5-Year ROI", value: fmtPct(input.forecast.fiveYearRoiPct, 0) },
    { label: "Payback Period", value: fmtMonths(input.forecast.paybackMonths) },
    { label: "Peak Annual Net", value: fmtExecUSD(input.forecast.peakAnnualNetProfit) },
  ];
  const colW = (W - 80 - 30) / 4;
  headlineKpis.forEach((k, i) => {
    const x = 40 + i * (colW + 10);
    doc.setDrawColor(...ORANGE);
    doc.setFillColor(255, 247, 240);
    doc.roundedRect(x, headlineY, colW, 90, 6, 6, "FD");

    doc.setTextColor(...ORANGE);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(8);
    doc.text(k.label.toUpperCase(), x + 12, headlineY + 22);

    doc.setTextColor(...INK);
    doc.setFontSize(22);
    doc.text(k.value, x + 12, headlineY + 60);
  });

  // Cover footer
  doc.setTextColor(...MID);
  doc.setFont("helvetica", "italic");
  doc.setFontSize(9);
  doc.text(
    "This report projects a 5-year cumulative net using a smoothed enrollment ramp and retention curve.",
    40,
    H - 60,
  );
  doc.text("Page 1 of 4 — Cover", W - 40, H - 30, { align: "right" });

  // ── PAGE 2: EXEC SUMMARY ─────────────────────────────────────────
  doc.addPage();
  drawHeaderBar(doc, W, "Executive Summary");

  let y = 130;
  doc.setTextColor(...INK);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(15);
  doc.text("Why this matters", 40, y);
  y += 22;

  doc.setFont("helvetica", "normal");
  doc.setFontSize(10.5);
  doc.setTextColor(...MID);
  const paragraph = doc.splitTextToSize(
    `Over a five-year window, this program is projected to generate ${fmtExecUSDFull(input.forecast.fiveYearNetValue)} ` +
      `in cumulative net value with a payback period of ${fmtMonths(input.forecast.paybackMonths)}. ` +
      `The investment is ${input.investmentDescription}.`,
    W - 80,
  );
  doc.text(paragraph, 40, y);
  y += paragraph.length * 14 + 20;

  // 4-up stat tiles
  const tileY = y;
  const tiles = [
    { label: "Year-1 Investment", value: fmtExecUSDFull(input.forecast.totalInvestmentYear1) },
    { label: "5-Year Net Value", value: fmtExecUSDFull(input.forecast.fiveYearNetValue) },
    { label: "5-Year ROI", value: fmtPct(input.forecast.fiveYearRoiPct, 0) },
    { label: "Payback", value: fmtMonths(input.forecast.paybackMonths) },
  ];
  const tileW = (W - 80 - 30) / 4;
  tiles.forEach((t, i) => {
    const x = 40 + i * (tileW + 10);
    doc.setFillColor(248, 250, 252);
    doc.setDrawColor(230, 230, 235);
    doc.roundedRect(x, tileY, tileW, 70, 5, 5, "FD");
    doc.setFont("helvetica", "bold");
    doc.setFontSize(7.5);
    doc.setTextColor(...MID);
    doc.text(t.label.toUpperCase(), x + 10, tileY + 18);
    doc.setFontSize(15);
    doc.setTextColor(...INK);
    doc.text(t.value, x + 10, tileY + 48);
  });
  y = tileY + 90;

  // Investment breakdown
  doc.setFont("helvetica", "bold");
  doc.setFontSize(13);
  doc.setTextColor(...INK);
  doc.text("Investment Breakdown", 40, y);
  y += 18;

  doc.setFont("helvetica", "normal");
  doc.setFontSize(10);
  doc.setTextColor(...MID);
  const lines = doc.splitTextToSize(input.investmentDescription, W - 80);
  doc.text(lines, 40, y);
  y += lines.length * 13 + 16;

  // Assumption bullets
  doc.setFont("helvetica", "bold");
  doc.setFontSize(13);
  doc.setTextColor(...INK);
  doc.text("Key Assumptions", 40, y);
  y += 18;

  doc.setFont("helvetica", "normal");
  doc.setFontSize(10);
  doc.setTextColor(...MID);
  for (const a of input.assumptions) {
    doc.setFillColor(...ORANGE);
    doc.circle(46, y - 3, 2, "F");
    const wrapped = doc.splitTextToSize(a, W - 100);
    doc.text(wrapped, 56, y);
    y += wrapped.length * 13 + 4;
  }

  doc.setTextColor(...MID);
  doc.setFont("helvetica", "italic");
  doc.setFontSize(8);
  doc.text("Page 2 of 4 — Executive Summary", W - 40, H - 30, { align: "right" });

  // ── PAGE 3: TRAJECTORY TABLE ─────────────────────────────────────
  doc.addPage();
  drawHeaderBar(doc, W, "5-Year Trajectory");

  y = 130;
  doc.setTextColor(...INK);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(15);
  doc.text("Year-by-year projection", 40, y);
  y += 24;

  // Table
  const cols = ["Year", input.memberLabel, "Revenue", "Net Profit", "ROI %", "Cumulative"];
  const colWs = [55, 80, 95, 95, 65, 100];
  let xCursor = 40;

  // Header row
  doc.setFillColor(...ORANGE);
  doc.rect(40, y, W - 80, 24, "F");
  doc.setTextColor(255, 255, 255);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(9);
  cols.forEach((c, i) => {
    doc.text(c.toUpperCase(), xCursor + 8, y + 16);
    xCursor += colWs[i];
  });
  y += 24;

  // Rows
  doc.setFont("helvetica", "normal");
  doc.setFontSize(10);
  input.forecast.years.forEach((row, idx) => {
    if (idx % 2 === 0) {
      doc.setFillColor(248, 250, 252);
      doc.rect(40, y, W - 80, 22, "F");
    }
    xCursor = 40;
    const vals = [
      `Year ${row.year}`,
      row.members.toLocaleString(),
      fmtExecUSDFull(row.incrementalRevenue),
      fmtExecUSDFull(row.netProfit),
      fmtPct(row.roiPct, 0),
      fmtExecUSDFull(row.cumulativeNetProfit),
    ];
    vals.forEach((v, i) => {
      if (i === 3) {
        doc.setTextColor(...(row.netProfit >= 0 ? GREEN : ([220, 38, 38] as [number, number, number])));
        doc.setFont("helvetica", "bold");
      } else if (i === 5) {
        doc.setTextColor(...(row.cumulativeNetProfit >= 0 ? ORANGE : MID));
        doc.setFont("helvetica", "bold");
      } else {
        doc.setTextColor(...INK);
        doc.setFont("helvetica", "normal");
      }
      doc.text(v, xCursor + 8, y + 15);
      xCursor += colWs[i];
    });
    y += 22;
  });

  y += 20;
  doc.setTextColor(...INK);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(13);
  doc.text("Methodology", 40, y);
  y += 18;

  doc.setFont("helvetica", "normal");
  doc.setFontSize(9.5);
  doc.setTextColor(...MID);
  const methodology = doc.splitTextToSize(
    "Revenue and variable costs ramp from launch to peak enrollment using a smoothstep ease-in/out curve. " +
      "After peak, the program is sustained year-over-year by the retention rate. Fixed cost is constant. " +
      "One-time setup is charged in Year 1. ROI % is per-year net divided by per-year invested. " +
      "Payback period is interpolated within the year that cumulative net first turns positive.",
    W - 80,
  );
  doc.text(methodology, 40, y);

  doc.setFont("helvetica", "italic");
  doc.setFontSize(8);
  doc.text("Page 3 of 4 — Trajectory", W - 40, H - 30, { align: "right" });

  // ── PAGE 4: CTA ──────────────────────────────────────────────────
  doc.addPage();
  drawHeaderBar(doc, W, "Next Steps");

  y = 160;
  doc.setTextColor(...INK);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(20);
  doc.text("Ready to capture this upside?", 40, y);
  y += 28;

  doc.setFont("helvetica", "normal");
  doc.setFontSize(11);
  doc.setTextColor(...MID);
  const cta = doc.splitTextToSize(
    "The numbers in this report assume an executed program. The single biggest variable is time-to-launch. " +
      "Every month delayed shifts the entire trajectory one month to the right.",
    W - 80,
  );
  doc.text(cta, 40, y);
  y += cta.length * 14 + 20;

  // CTA card
  doc.setFillColor(...ORANGE);
  doc.roundedRect(40, y, W - 80, 90, 8, 8, "F");
  doc.setTextColor(255, 255, 255);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(15);
  doc.text(input.ctaLabel || "Talk to HawkTech AI", 60, y + 36);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(10);
  doc.text(input.ctaUrl || "hawktech.agency/start", 60, y + 58);
  doc.text("sales@wastachgroiai.com", 60, y + 74);

  doc.setTextColor(...MID);
  doc.setFont("helvetica", "italic");
  doc.setFontSize(8);
  doc.text("Page 4 of 4 — Next Steps", W - 40, H - 30, { align: "right" });

  return doc.output("blob");
}

function drawHeaderBar(doc: jsPDF, W: number, label: string) {
  doc.setFillColor(...ORANGE);
  doc.rect(0, 0, W, 4, "F");
  doc.setTextColor(...INK);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(10);
  doc.text("HAWKTECH AI", 40, 50);
  doc.setTextColor(...MID);
  doc.setFont("helvetica", "normal");
  doc.text(label, W - 40, 50, { align: "right" });
  doc.setDrawColor(230, 230, 235);
  doc.line(40, 80, W - 40, 80);
}

export function downloadExecutiveRoiPdf(input: ExecutivePdfInput, filename: string): void {
  const blob = buildExecutiveRoiPdf(input);
  downloadBlob(blob, filename);
}
