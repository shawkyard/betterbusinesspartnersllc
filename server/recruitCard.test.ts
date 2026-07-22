/**
 * Contract: Phase 5 of Partner Program 2.0 — owner-recruiting e-card.
 *
 * Locks the static profile module, the tRPC query, the page surface
 * (acronyms + Apply CTA + Footnotes), and the App.tsx wiring.
 *
 * The recruit code itself is environment-driven so we don't assert specific
 * code values; we only assert the code-resolution behavior.
 */
import fs from "node:fs";
import path from "node:path";
import { describe, expect, it, vi } from "vitest";
import {
  getRecruiterProfile,
  listRecruiterSlugs,
} from "./_core/recruiterProfiles";

const ROOT = process.cwd();

describe("Recruiter profile module — Phase 5", () => {
  it("exposes both authorized recruiter slugs", () => {
    const slugs = listRecruiterSlugs();
    expect(slugs).toEqual(["owner", "alma"]);
  });

  it("returns a fully-populated profile for the owner slug", () => {
    const p = getRecruiterProfile("owner");
    expect(p).not.toBeNull();
    expect(p!.slug).toBe("owner");
    expect(p!.displayName.length).toBeGreaterThan(2);
    expect(p!.title).toMatch(/Better Business Partners/i);
    expect(p!.headshotUrl).toMatch(/^https?:|^\/manus-storage\//);
    expect(p!.pitchHeadline.length).toBeGreaterThan(20);
    expect(p!.pitchBody.length).toBeGreaterThan(40);
    expect(p!.contactEmail).toMatch(/@/);
  });

  it("returns a fully-populated profile for the alma slug", () => {
    const p = getRecruiterProfile("alma");
    expect(p).not.toBeNull();
    expect(p!.slug).toBe("alma");
    expect(p!.displayName).toMatch(/Alma/);
    expect(p!.pitchHeadline.length).toBeGreaterThan(20);
    expect(p!.contactEmail).toMatch(/@/);
  });

  it("returns null for unknown slugs (page renders 404)", () => {
    expect(getRecruiterProfile("scott")).toBeNull();
    expect(getRecruiterProfile("")).toBeNull();
    expect(getRecruiterProfile("../etc/passwd")).toBeNull();
    expect(getRecruiterProfile("OWNER")).toBeNull(); // case-sensitive
  });

  it("attaches the correct recruit code per slug (each slug gets only its own code)", async () => {
    const prevScott = process.env.RECRUIT_CODE_SCOTT;
    const prevAlma = process.env.RECRUIT_CODE_ALMA;
    try {
      process.env.RECRUIT_CODE_SCOTT = "ownercode-12345678";
      process.env.RECRUIT_CODE_ALMA = "almacode-87654321";
      // ESM modules are frozen and ENV is captured at import time. Reset the
      // module graph + re-import to pick up the new env values.
      vi.resetModules();
      const fresh = await import("./_core/recruiterProfiles");
      const owner = fresh.getRecruiterProfile("owner");
      const alma = fresh.getRecruiterProfile("alma");
      expect(owner?.applyCode).toBe("ownercode-12345678");
      expect(alma?.applyCode).toBe("almacode-87654321");
      // The codes must NOT leak across slugs.
      expect(owner?.applyCode).not.toBe(alma?.applyCode);
    } finally {
      process.env.RECRUIT_CODE_SCOTT = prevScott;
      process.env.RECRUIT_CODE_ALMA = prevAlma;
      vi.resetModules();
    }
  });

  it("returns empty applyCode when the env var is missing (frontend shows closed-recruiting state)", async () => {
    const prev = process.env.RECRUIT_CODE_SCOTT;
    try {
      process.env.RECRUIT_CODE_SCOTT = "";
      vi.resetModules();
      const fresh = await import("./_core/recruiterProfiles");
      const owner = fresh.getRecruiterProfile("owner");
      expect(owner?.applyCode).toBe("");
    } finally {
      process.env.RECRUIT_CODE_SCOTT = prev;
      vi.resetModules();
    }
  });
});

describe("Recruiting page wiring — Phase 5", () => {
  const appSrc = fs.readFileSync(
    path.join(ROOT, "client/src/App.tsx"),
    "utf8"
  );
  const routerSrc = fs.readFileSync(
    path.join(ROOT, "server/routers/referralPartners.ts"),
    "utf8"
  );
  const pageSrc = fs.readFileSync(
    path.join(ROOT, "client/src/pages/RecruitCard.tsx"),
    "utf8"
  );

  it("registers /recruit/:recruiter route in App.tsx pointing at RecruitCard", () => {
    expect(appSrc).toMatch(/import RecruitCard from\s+["']\.\/pages\/RecruitCard["']/);
    expect(appSrc).toMatch(
      /<Route\s+path="\/recruit\/:recruiter"\s+component=\{RecruitCard\}\s*\/>/
    );
  });

  it("adds a public tRPC query `getRecruiterProfile` to the referralPartners router", () => {
    expect(routerSrc).toMatch(/getRecruiterProfile:\s*publicProcedure/);
    expect(routerSrc).toMatch(/import \{ getRecruiterProfile \} from "\.\.\/_core\/recruiterProfiles"/);
  });

  it("RecruitCard uses the Definition + DefinitionsProvider + Footnotes treatment", () => {
    expect(pageSrc).toMatch(/DefinitionsProvider/);
    expect(pageSrc).toMatch(/<Footnotes/);
    // At least one Definition tag must reference the partner-program acronyms.
    expect(pageSrc).toMatch(/<Definition[\s\S]*?abbr="KYC"/);
    expect(pageSrc).toMatch(/<Definition[\s\S]*?abbr="SCE"/);
    expect(pageSrc).toMatch(/<Definition[\s\S]*?abbr="1099-NEC"/);
    expect(pageSrc).toMatch(/<Definition[\s\S]*?abbr="AR"/);
  });

  it("RecruitCard builds the Apply URL as /partners/apply?rc={encoded code}", () => {
    expect(pageSrc).toMatch(/\/partners\/apply/);
    expect(pageSrc).toMatch(/encodeURIComponent\(data\.applyCode\)/);
  });

  it("RecruitCard renders a friendly closed-recruiting state when applyCode is missing (no broken link)", () => {
    expect(pageSrc).toMatch(/recruitingClosed/);
    expect(pageSrc).toMatch(/data-testid="recruit-closed"/);
  });

  it("RecruitCard has data-testids the e2e smoke test can hook into", () => {
    expect(pageSrc).toMatch(/data-testid="recruit-apply-link"/);
    expect(pageSrc).toMatch(/data-testid="recruit-loading"/);
    expect(pageSrc).toMatch(/data-testid="recruit-notfound"/);
  });
});
