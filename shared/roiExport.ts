/**
 * Shared types for ROI calculator exports (PDF + email).
 *
 * Both the customer-side Site ROI calculator and the partner-side Earnings
 * calculator project their internal state into one of these shapes before
 * exporting. Keeping a single shape means the PDF generator, the email
 * template, and the lead-capture log all line up.
 */

export type RoiExportKind = "site" | "partner";

export interface RoiExportLine {
  /** Human-readable label, e.g. "Average sale value" or "12-month net ROI" */
  label: string;
  /** Pre-formatted value, e.g. "$500" or "8 months" */
  value: string;
  /** Optional one-line clarification */
  hint?: string;
  /** True for the headline number(s) — used for emphasis in PDF/email */
  emphasis?: boolean;
}

export interface RoiExportSection {
  title: string;
  lines: RoiExportLine[];
}

export interface RoiExportPayload {
  kind: RoiExportKind;
  /** "Site ROI Projection" or "Partner Earnings Projection" */
  title: string;
  /** Tagline shown under the title, e.g. "Better Business Partners LLC — $495 to start, $495/mo after launch" */
  subtitle: string;
  /** ISO timestamp when the payload was generated */
  generatedAt: string;
  /** The inputs the user set in the calculator */
  inputs: RoiExportSection;
  /** The outputs we computed */
  outputs: RoiExportSection;
  /** Persistent-reminder pillars — time saved / better conversion / lower churn */
  reminders: string[];
  /** Where the user should go next */
  cta: { label: string; url: string };
}

/** Validate before sending across a tRPC boundary or to PDF/email. */
export function isRoiExportPayload(value: unknown): value is RoiExportPayload {
  if (!value || typeof value !== "object") return false;
  const v = value as Record<string, unknown>;
  return (
    (v.kind === "site" || v.kind === "partner") &&
    typeof v.title === "string" &&
    typeof v.subtitle === "string" &&
    typeof v.generatedAt === "string" &&
    typeof v.inputs === "object" &&
    typeof v.outputs === "object" &&
    Array.isArray(v.reminders) &&
    typeof v.cta === "object"
  );
}
