/**
 * Renders the HTML + plain-text body for an ROI calculator email summary.
 * Same payload shape as the PDF generator — they're meant to be twins.
 */
import type { RoiExportPayload, RoiExportLine } from "../../shared/roiExport";

const ORANGE = "#F97316";
const BLACK = "#0a0a14";
const GREY_DARK = "#404040";
const GREY = "#6b7280";

function escapeHtml(s: string): string {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function renderLine(line: RoiExportLine): string {
  const labelColor = line.emphasis ? BLACK : GREY_DARK;
  const valueColor = line.emphasis ? ORANGE : BLACK;
  const valueSize = line.emphasis ? 20 : 15;
  const labelWeight = line.emphasis ? 700 : 400;

  const hint = line.hint
    ? `<div style="font-size:12px;color:${GREY};font-style:italic;margin-top:2px;">${escapeHtml(line.hint)}</div>`
    : "";

  return `
    <tr>
      <td style="padding:6px 0;font-family:Arial,Helvetica,sans-serif;color:${labelColor};font-size:14px;font-weight:${labelWeight};">
        ${escapeHtml(line.label)}
        ${hint}
      </td>
      <td style="padding:6px 0;font-family:Arial,Helvetica,sans-serif;text-align:right;color:${valueColor};font-size:${valueSize}px;font-weight:700;">
        ${escapeHtml(line.value)}
      </td>
    </tr>
  `;
}

export function renderRoiEmail(payload: RoiExportPayload): {
  htmlContent: string;
  textContent: string;
} {
  const dateStr = new Date(payload.generatedAt).toLocaleString("en-US", {
    dateStyle: "medium",
    timeStyle: "short",
  });

  const htmlContent = `<!DOCTYPE html>
<html><body style="margin:0;padding:0;background:#f4f4f7;font-family:Arial,Helvetica,sans-serif;color:${BLACK};">
  <div style="max-width:640px;margin:0 auto;background:white;">

    <!-- Header band -->
    <div style="background:${ORANGE};padding:20px 24px;color:white;">
      <div style="font-size:20px;font-weight:800;">${escapeHtml(payload.title)}</div>
      <div style="font-size:12px;opacity:0.92;margin-top:4px;">${escapeHtml(payload.subtitle)}</div>
      <div style="font-size:11px;opacity:0.85;margin-top:6px;">Generated ${escapeHtml(dateStr)}</div>
    </div>

    <!-- Inputs -->
    <div style="padding:20px 24px;">
      <div style="font-size:14px;font-weight:700;color:${BLACK};margin-bottom:8px;border-bottom:1px solid #e5e7eb;padding-bottom:6px;">
        ${escapeHtml(payload.inputs.title)}
      </div>
      <table cellpadding="0" cellspacing="0" border="0" width="100%">
        ${payload.inputs.lines.map(renderLine).join("")}
      </table>
    </div>

    <!-- Outputs -->
    <div style="padding:0 24px 20px;">
      <div style="font-size:14px;font-weight:700;color:${BLACK};margin-bottom:8px;border-bottom:1px solid #e5e7eb;padding-bottom:6px;">
        ${escapeHtml(payload.outputs.title)}
      </div>
      <table cellpadding="0" cellspacing="0" border="0" width="100%">
        ${payload.outputs.lines.map(renderLine).join("")}
      </table>
    </div>

    <!-- Reminders -->
    <div style="margin:0 24px 20px;padding:14px 16px;background:#f4f4f7;border-radius:6px;">
      <div style="font-size:13px;font-weight:700;color:${BLACK};margin-bottom:6px;">Why this works</div>
      ${payload.reminders
        .map(
          (r) =>
            `<div style="font-size:13px;color:${GREY_DARK};line-height:1.5;margin:3px 0;">• ${escapeHtml(r)}</div>`
        )
        .join("")}
    </div>

    <!-- CTA -->
    <div style="margin:0 24px 24px;">
      <a href="${escapeHtml(payload.cta.url)}" style="display:block;text-align:center;background:${ORANGE};color:white;text-decoration:none;padding:14px 18px;border-radius:6px;font-size:15px;font-weight:700;">
        ${escapeHtml(payload.cta.label)}
      </a>
      <div style="text-align:center;font-size:12px;color:${GREY};margin-top:6px;">
        <a href="${escapeHtml(payload.cta.url)}" style="color:${GREY};text-decoration:underline;">${escapeHtml(payload.cta.url)}</a>
      </div>
    </div>

    <!-- Footer -->
    <div style="padding:14px 24px 22px;background:#fafafa;border-top:1px solid #e5e7eb;font-size:11px;color:${GREY};line-height:1.5;">
      Projections are estimates based on the inputs you provided and industry benchmarks. Actual results vary.<br/>
      Better Business Partners LLC · <a href="https://betterbusinesspartnersllc.com" style="color:${GREY};">betterbusinesspartnersllc.com</a>
    </div>
  </div>
</body></html>`;

  const textContent = [
    payload.title,
    payload.subtitle,
    `Generated ${dateStr}`,
    "",
    payload.inputs.title.toUpperCase(),
    ...payload.inputs.lines.map((l) => `  ${l.label}: ${l.value}${l.hint ? ` (${l.hint})` : ""}`),
    "",
    payload.outputs.title.toUpperCase(),
    ...payload.outputs.lines.map((l) => `  ${l.label}: ${l.value}${l.hint ? ` (${l.hint})` : ""}`),
    "",
    "WHY THIS WORKS",
    ...payload.reminders.map((r) => `  • ${r}`),
    "",
    `${payload.cta.label}: ${payload.cta.url}`,
    "",
    "Better Business Partners LLC · betterbusinesspartnersllc.com",
  ].join("\n");

  return { htmlContent, textContent };
}
