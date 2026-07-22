/**
 * Client-side PDF generator for ROI calculator exports.
 *
 * Uses jsPDF (already in package.json). Produces a branded one-page summary
 * the prospect can save, print, or forward to their decision-maker.
 *
 * Inputs use the shared RoiExportPayload contract — same shape used by the
 * email-summary endpoint.
 */
import jsPDF from "jspdf";
import type { RoiExportPayload, RoiExportLine } from "@shared/roiExport";

const ORANGE = "#F97316";
const BLACK = "#0a0a14";
const GREY_DARK = "#404040";
const GREY = "#666666";
const GREY_LIGHT = "#9ca3af";

function drawLine(doc: jsPDF, line: RoiExportLine, x: number, y: number, maxWidth: number): number {
  // Label (left-aligned, grey, regular)
  doc.setFont("helvetica", line.emphasis ? "bold" : "normal");
  doc.setFontSize(10);
  doc.setTextColor(line.emphasis ? BLACK : GREY_DARK);
  doc.text(line.label, x, y);

  // Value (right-aligned, black, bold)
  doc.setFont("helvetica", "bold");
  doc.setFontSize(line.emphasis ? 14 : 11);
  doc.setTextColor(line.emphasis ? ORANGE : BLACK);
  doc.text(line.value, x + maxWidth, y, { align: "right" });

  let nextY = y + (line.emphasis ? 8 : 6);

  if (line.hint) {
    doc.setFont("helvetica", "italic");
    doc.setFontSize(8);
    doc.setTextColor(GREY_LIGHT);
    const wrapped = doc.splitTextToSize(line.hint, maxWidth);
    doc.text(wrapped, x, nextY);
    nextY += wrapped.length * 4 + 2;
  }

  return nextY;
}

/**
 * Build and download (or return as Blob) a one-page branded PDF of the ROI
 * calculator results.
 *
 * @param payload The typed RoiExportPayload from either calculator
 * @param returnBlob If true, returns a Blob instead of triggering download
 */
export function buildRoiPdf(payload: RoiExportPayload, returnBlob = false): Blob | void {
  const doc = new jsPDF({ unit: "mm", format: "letter" });
  const pageWidth = doc.internal.pageSize.getWidth();
  const margin = 18;
  const contentWidth = pageWidth - margin * 2;

  // ── Header band (orange stripe + title) ───────────────────────────────
  doc.setFillColor(ORANGE);
  doc.rect(0, 0, pageWidth, 24, "F");

  doc.setFont("helvetica", "bold");
  doc.setFontSize(18);
  doc.setTextColor("#ffffff");
  doc.text(payload.title, margin, 15);

  doc.setFont("helvetica", "normal");
  doc.setFontSize(8.5);
  doc.text(payload.subtitle, margin, 20);

  // Generated-at, top right
  doc.setFontSize(8);
  doc.setTextColor("rgba(255,255,255,0.85)");
  const dateStr = new Date(payload.generatedAt).toLocaleString("en-US", {
    dateStyle: "medium",
    timeStyle: "short",
  });
  doc.text(`Generated ${dateStr}`, pageWidth - margin, 20, { align: "right" });

  // ── Inputs section ────────────────────────────────────────────────────
  let y = 36;

  doc.setFont("helvetica", "bold");
  doc.setFontSize(12);
  doc.setTextColor(BLACK);
  doc.text(payload.inputs.title, margin, y);
  y += 2;

  doc.setDrawColor(220);
  doc.line(margin, y, pageWidth - margin, y);
  y += 6;

  for (const line of payload.inputs.lines) {
    y = drawLine(doc, line, margin, y, contentWidth);
  }

  // ── Outputs section ───────────────────────────────────────────────────
  y += 6;

  doc.setFont("helvetica", "bold");
  doc.setFontSize(12);
  doc.setTextColor(BLACK);
  doc.text(payload.outputs.title, margin, y);
  y += 2;

  doc.setDrawColor(220);
  doc.line(margin, y, pageWidth - margin, y);
  y += 6;

  for (const line of payload.outputs.lines) {
    y = drawLine(doc, line, margin, y, contentWidth);
  }

  // ── Reminders / pillars ───────────────────────────────────────────────
  y += 6;

  doc.setFillColor(245, 245, 247);
  const reminderBoxHeight = 6 + payload.reminders.length * 6 + 4;
  doc.roundedRect(margin, y, contentWidth, reminderBoxHeight, 2, 2, "F");
  y += 8;

  doc.setFont("helvetica", "bold");
  doc.setFontSize(9);
  doc.setTextColor(BLACK);
  doc.text("Why this works", margin + 4, y);
  y += 5;

  doc.setFont("helvetica", "normal");
  doc.setFontSize(9);
  doc.setTextColor(GREY_DARK);
  for (const line of payload.reminders) {
    doc.text(`•  ${line}`, margin + 4, y);
    y += 5;
  }
  y += 4;

  // ── CTA band ──────────────────────────────────────────────────────────
  y += 6;
  doc.setFillColor(ORANGE);
  doc.roundedRect(margin, y, contentWidth, 16, 2, 2, "F");
  doc.setFont("helvetica", "bold");
  doc.setFontSize(11);
  doc.setTextColor("#ffffff");
  doc.text(payload.cta.label, margin + 5, y + 7);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(9);
  doc.text(payload.cta.url, margin + 5, y + 12);

  // ── Footer ────────────────────────────────────────────────────────────
  const footerY = doc.internal.pageSize.getHeight() - 12;
  doc.setFont("helvetica", "italic");
  doc.setFontSize(7.5);
  doc.setTextColor(GREY);
  doc.text(
    "Projections are estimates based on the inputs you provided and industry benchmarks. Actual results vary.",
    margin,
    footerY
  );
  doc.text(
    "Better Business Partners LLC · betterbusinesspartnersllc.com",
    margin,
    footerY + 4
  );

  if (returnBlob) {
    return doc.output("blob");
  }

  const filename =
    payload.kind === "site"
      ? "BBP-Site-ROI-Projection.pdf"
      : "BBP-Partner-Earnings-Projection.pdf";
  doc.save(filename);
}

/**
 * Download an arbitrary Blob as a named file. Used by the exec-level audit
 * PDF, which is built separately by buildAuditExecPdf.
 */
export function downloadBlob(blob: Blob, filename: string): void {
  if (typeof document === "undefined" || typeof window === "undefined") return;
  const url = window.URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  window.URL.revokeObjectURL(url);
}
