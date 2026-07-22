/**
 * Contract tests for the ROI calculator export feature.
 *
 * Locks:
 *   - shared/roiExport payload validator
 *   - server/_core/roiExportEmail HTML + text renderer
 *   - tRPC router shape (email mutation accepts payload + email, returns
 *     {delivered: boolean})
 *   - Both calculators (Site + Partner) wire the RoiExportPanel and a
 *     buildPayload closure
 */
import { describe, it, expect } from "vitest";
import { readFileSync } from "fs";
import { join } from "path";
import {
  isRoiExportPayload,
  type RoiExportPayload,
} from "../shared/roiExport";
import { renderRoiEmail } from "./_core/roiExportEmail";
import { roiExportRouter } from "./routers/roiExport";

const PROJ = join(__dirname, "..");

function samplePayload(kind: "site" | "partner" = "site"): RoiExportPayload {
  return {
    kind,
    title: kind === "site" ? "Site ROI Projection" : "Partner Earnings Projection",
    subtitle: "Better Business Partners LLC",
    generatedAt: new Date("2026-01-15T12:00:00Z").toISOString(),
    inputs: {
      title: "Your inputs",
      lines: [
        { label: "Average sale value", value: "$500" },
        { label: "Leads per month", value: "120" },
      ],
    },
    outputs: {
      title: "Your projection",
      lines: [
        { label: "Net ROI over 12 months", value: "$24,000", emphasis: true, hint: "Big number" },
        { label: "Payback period", value: "3 months" },
      ],
    },
    reminders: [
      "500+ hours saved",
      "Better conversion across every campaign",
      "Right-fit customers churn less",
    ],
    cta: { label: "Start my $495 site", url: "https://example.com/start" },
  };
}

describe("shared/roiExport — payload contract", () => {
  it("accepts a well-formed payload", () => {
    expect(isRoiExportPayload(samplePayload())).toBe(true);
  });

  it("rejects malformed payloads", () => {
    expect(isRoiExportPayload(null)).toBe(false);
    expect(isRoiExportPayload({})).toBe(false);
    expect(isRoiExportPayload({ kind: "nope", title: "x" })).toBe(false);
    expect(isRoiExportPayload({ ...samplePayload(), reminders: "not-array" })).toBe(false);
  });

  it("supports both site and partner kinds", () => {
    expect(isRoiExportPayload(samplePayload("site"))).toBe(true);
    expect(isRoiExportPayload(samplePayload("partner"))).toBe(true);
  });
});

describe("server/_core/roiExportEmail — email renderer", () => {
  it("produces both HTML and plain-text content", () => {
    const { htmlContent, textContent } = renderRoiEmail(samplePayload());
    expect(htmlContent).toContain("<!DOCTYPE html>");
    expect(htmlContent.length).toBeGreaterThan(500);
    expect(textContent.length).toBeGreaterThan(100);
  });

  it("renders all input + output lines into HTML", () => {
    const payload = samplePayload();
    const { htmlContent } = renderRoiEmail(payload);
    for (const line of [...payload.inputs.lines, ...payload.outputs.lines]) {
      expect(htmlContent).toContain(line.label);
      expect(htmlContent).toContain(line.value);
    }
  });

  it("renders all reminders", () => {
    const payload = samplePayload();
    const { htmlContent, textContent } = renderRoiEmail(payload);
    for (const r of payload.reminders) {
      expect(htmlContent).toContain(r);
      expect(textContent).toContain(r);
    }
  });

  it("renders the CTA URL as a clickable link", () => {
    const payload = samplePayload();
    const { htmlContent } = renderRoiEmail(payload);
    expect(htmlContent).toContain(`href="${payload.cta.url}"`);
    expect(htmlContent).toContain(payload.cta.label);
  });

  it("escapes hostile HTML in user-influenced fields", () => {
    const dangerous: RoiExportPayload = {
      ...samplePayload(),
      title: "<script>alert(1)</script>",
    };
    const { htmlContent } = renderRoiEmail(dangerous);
    expect(htmlContent).not.toContain("<script>alert(1)</script>");
    expect(htmlContent).toContain("&lt;script&gt;");
  });
});

describe("server/routers/roiExport — router shape", () => {
  it("exposes an `email` procedure", () => {
    expect(roiExportRouter).toBeDefined();
    // The router's internal structure has `_def.procedures.email`
    const procedures = (roiExportRouter as unknown as {
      _def: { procedures: Record<string, unknown> };
    })._def.procedures;
    expect(procedures.email).toBeDefined();
  });

  it("is registered in the appRouter", () => {
    const src = readFileSync(join(PROJ, "server/routers.ts"), "utf8");
    expect(src).toContain("roiExportRouter");
    expect(src).toContain("roiExport: roiExportRouter");
  });
});

describe("client/RoiExportPanel — wired into both calculators", () => {
  it("SiteRoiCalculator imports + renders RoiExportPanel", () => {
    const src = readFileSync(
      join(PROJ, "client/src/components/SiteRoiCalculator.tsx"),
      "utf8"
    );
    expect(src).toContain('import RoiExportPanel from "@/components/RoiExportPanel"');
    expect(src).toContain('testId="site-roi-export"');
    expect(src).toContain("buildPayload");
  });

  it("PartnerEarningsCalculator imports + renders RoiExportPanel", () => {
    const src = readFileSync(
      join(PROJ, "client/src/components/PartnerEarningsCalculator.tsx"),
      "utf8"
    );
    expect(src).toContain('import RoiExportPanel from "@/components/RoiExportPanel"');
    expect(src).toContain('testId="partner-earnings-export"');
    expect(src).toContain("buildPayload");
  });

  it("Both buildPayload closures hard-code the correct kind", () => {
    const site = readFileSync(
      join(PROJ, "client/src/components/SiteRoiCalculator.tsx"),
      "utf8"
    );
    const partner = readFileSync(
      join(PROJ, "client/src/components/PartnerEarningsCalculator.tsx"),
      "utf8"
    );
    expect(site).toContain('kind: "site"');
    expect(partner).toContain('kind: "partner"');
  });

  it("RoiExportPanel uses jspdf-based client builder", () => {
    const panel = readFileSync(
      join(PROJ, "client/src/components/RoiExportPanel.tsx"),
      "utf8"
    );
    expect(panel).toContain('from "@/lib/roiPdf"');
    expect(panel).toContain("buildRoiPdf");
    expect(panel).toContain("trpc.roiExport.email.useMutation");
  });

  it("Both panels surface a Download PDF and Email send button", () => {
    const panel = readFileSync(
      join(PROJ, "client/src/components/RoiExportPanel.tsx"),
      "utf8"
    );
    expect(panel).toContain("Download PDF");
    expect(panel).toContain("Email me a copy");
    expect(panel).toContain("-download");
    expect(panel).toContain("-email-send");
  });
});
