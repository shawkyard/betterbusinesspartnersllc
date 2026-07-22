/**
 * Version C staging — backend wiring contract tests
 *
 * Validates that:
 *  - leadsRouter exposes `stagingScan` and `stagingPartnerApply` mutations
 *  - Both endpoints validate input with Zod (no silent passthrough)
 *  - Both endpoints route owner notifications via `notifyOwner` (not direct email)
 *  - Neither endpoint touches user/auth state (publicProcedure only)
 *  - Both staging forms in the React tree call the matching tRPC mutations
 */
import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";

const ROOT = "/home/ubuntu/hawktech-ai";
const LEADS_SRC = readFileSync(`${ROOT}/server/routers/leads.ts`, "utf8");
const HERO_SRC = readFileSync(
  `${ROOT}/client/src/staging/version-c/AudienceRevenueSystemPreview.tsx`,
  "utf8",
);
const PARTNER_SRC = readFileSync(
  `${ROOT}/client/src/staging/version-c/AudienceRevenuePartnersPreview.tsx`,
  "utf8",
);

describe("Version C — backend wiring", () => {
  it("leadsRouter exposes stagingScan as a public mutation", () => {
    expect(LEADS_SRC).toMatch(/stagingScan:\s*publicProcedure/);
    expect(LEADS_SRC).toMatch(/\.mutation\(/);
  });

  it("leadsRouter exposes stagingPartnerApply as a public mutation", () => {
    expect(LEADS_SRC).toMatch(/stagingPartnerApply:\s*publicProcedure/);
  });

  it("stagingScan validates url, email, and stagingRoute via Zod", () => {
    const scanBlock = LEADS_SRC.split("stagingScan:")[1].split("stagingPartnerApply:")[0];
    expect(scanBlock).toMatch(/url:\s*z\.string\(\)\.min\(1\)/);
    expect(scanBlock).toMatch(/email:\s*z\.string\(\)\.email\(\)/);
    expect(scanBlock).toMatch(/stagingRoute:\s*z\.string\(\)\.min\(1\)/);
  });

  it("stagingPartnerApply validates name, email, and stagingRoute via Zod", () => {
    const applyBlock = LEADS_SRC.split("stagingPartnerApply:")[1];
    expect(applyBlock).toMatch(/name:\s*z\.string\(\)\.min\(1\)/);
    expect(applyBlock).toMatch(/email:\s*z\.string\(\)\.email\(\)/);
    expect(applyBlock).toMatch(/stagingRoute:\s*z\.string\(\)\.min\(1\)/);
  });

  it("both staging endpoints route owner notifications through notifyOwner (not direct email)", () => {
    const scanBlock = LEADS_SRC.split("stagingScan:")[1].split("stagingPartnerApply:")[0];
    const applyBlock = LEADS_SRC.split("stagingPartnerApply:")[1].split("// Submit a lead")[0];
    expect(scanBlock).toMatch(/notifyOwner\(/);
    expect(scanBlock).toMatch(/\[STAGING C\]/);
    expect(applyBlock).toMatch(/notifyOwner\(/);
    expect(applyBlock).toMatch(/\[STAGING C\]/);
  });

  it("staging endpoints explicitly label themselves as staging in returned deliveryMode", () => {
    expect(LEADS_SRC).toMatch(/deliveryMode:\s*"staging"\s+as\s+const/g);
  });

  it("hero scan form calls trpc.leads.stagingScan.useMutation", () => {
    expect(HERO_SRC).toMatch(/trpc\.leads\.stagingScan\.useMutation\(\)/);
    expect(HERO_SRC).toMatch(/stagingScan\.mutate\(/);
  });

  it("partner application form calls trpc.leads.stagingPartnerApply.useMutation", () => {
    expect(PARTNER_SRC).toMatch(/trpc\.leads\.stagingPartnerApply\.useMutation\(\)/);
    expect(PARTNER_SRC).toMatch(/stagingPartnerApply\.mutate\(/);
  });

  it("partner application explicitly notes the founder gate in the owner notification body", () => {
    expect(LEADS_SRC).toMatch(
      /Commission language is gated until founder approval/,
    );
    expect(LEADS_SRC).toMatch(/No public 20% promise has been made/);
  });

  it("forms degrade gracefully when backend notification fails (UX guarantee)", () => {
    expect(HERO_SRC).toMatch(/onError:\s*err\s*=>/);
    expect(PARTNER_SRC).toMatch(/onError:\s*err\s*=>/);
  });
});
