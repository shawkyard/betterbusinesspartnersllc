/**
 * Contract — Recruiting clarity:
 *   - Every recruit card has a "Read the full deal first →" link to /partners,
 *     sitting next to the Apply button.
 *   - /partners renders an at-a-glance pay sheet ribbon with the 4 numbers a
 *     prospect needs to see in 5 seconds: 30% / 10% / quarterly / by-invite.
 */
import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";

const ROOT = process.cwd();
const RECRUIT = fs.readFileSync(
  path.join(ROOT, "client/src/pages/RecruitCard.tsx"),
  "utf8"
);
const PARTNERS = fs.readFileSync(
  path.join(ROOT, "client/src/pages/Partners.tsx"),
  "utf8"
);

describe("Recruit card — read-the-full-deal CTA", () => {
  it("exposes a recruit-read-terms-link testid", () => {
    expect(RECRUIT).toMatch(/data-testid="recruit-read-terms-link"/);
  });

  it("points the secondary CTA to /partners", () => {
    expect(RECRUIT).toMatch(/href="\/partners"/);
  });

  it("uses the same copy on every recruit card (no slug-dependent forking)", () => {
    expect(RECRUIT).toMatch(/Read the full deal first/);
  });
});

describe("/partners — at-a-glance pay sheet ribbon", () => {
  it("renders a ribbon with the partners-pay-sheet-ribbon testid", () => {
    expect(PARTNERS).toMatch(/data-testid="partners-pay-sheet-ribbon"/);
  });

  it("shows the four 5-second-scan numbers in the ribbon", () => {
    const ribbon = PARTNERS.split('data-testid="partners-pay-sheet-ribbon"')[1];
    expect(ribbon).toBeDefined();
    // Cut to the ribbon block only
    const ribbonOnly = ribbon.split("EARNINGS CARD")[0];
    expect(ribbonOnly).toMatch(/"30%"/);
    expect(ribbonOnly).toMatch(/"10%"/);
    expect(ribbonOnly).toMatch(/Quarterly/);
    expect(ribbonOnly).toMatch(/By invite/);
  });

  it("lists the four quarterly Stripe close dates", () => {
    expect(PARTNERS).toMatch(/Mar 31 · Jun 30 · Sep 30 · Dec 31/);
  });

  it("the ribbon appears BEFORE the EARNINGS CARD section in the page", () => {
    const ribbonIdx = PARTNERS.indexOf('data-testid="partners-pay-sheet-ribbon"');
    const earningsIdx = PARTNERS.indexOf("EARNINGS CARD");
    expect(ribbonIdx).toBeGreaterThan(0);
    expect(earningsIdx).toBeGreaterThan(ribbonIdx);
  });
});
