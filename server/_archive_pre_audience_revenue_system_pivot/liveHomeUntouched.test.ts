/**
 * Live Home Untouched — protection contract for Version C staging
 *
 * Scott's explicit rule for the Version C staging build:
 *   "Do not overwrite the live home page. Staging is a private preview."
 *
 * This test locks the live `/` route to its current hero contract.
 * If any future change shifts the hero copy, primary CTA, secondary CTA,
 * or core proof statements, this test fails — forcing the change to be
 * intentional and reviewed.
 */
import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";

const HOME_SRC = readFileSync(
  "/home/ubuntu/hawktech-ai/client/src/pages/Home.tsx",
  "utf8",
);
const APP_SRC = readFileSync(
  "/home/ubuntu/hawktech-ai/client/src/App.tsx",
  "utf8",
);

describe("Live `/` route — Scott-protected contract", () => {
  it('still advertises "20 pages for $495 to start" in the hero', () => {
    expect(HOME_SRC).toMatch(/20\s+pages\s+for/i);
    expect(HOME_SRC).toMatch(/\$495\s+to\s+start/i);
  });

  it('still advertises "$495/mo after launch" in the hero subhead', () => {
    expect(HOME_SRC).toMatch(/\$495\s*\/\s*mo\s+after\s+launch/i);
  });

  it('still shows "Get the Free ICP Audit" as the primary CTA', () => {
    expect(HOME_SRC).toMatch(/Get the Free ICP Audit/);
  });

  it('still shows "Or start my $495 site" as the secondary CTA', () => {
    expect(HOME_SRC).toMatch(/Or start my \$495 site/);
  });

  it('still credits "Built by Alma personally" (Alma voice retained)', () => {
    expect(HOME_SRC).toMatch(/Built by Alma personally/i);
  });

  it("still routes `/` to the Home component (no accidental swap to staging)", () => {
    expect(APP_SRC).toMatch(/<Route\s+path="\/"\s+component={Home}/);
  });

  it("does not import any staging component into the live home page", () => {
    expect(HOME_SRC).not.toMatch(/staging\/version-c/);
    expect(HOME_SRC).not.toMatch(/AudienceRevenueSystemPreview/);
  });

  it("staging route does NOT shadow `/` (must be a distinct path)", () => {
    const stagingRouteMatch = APP_SRC.match(
      /path="\/audience-revenue-system-preview"/,
    );
    expect(stagingRouteMatch).not.toBeNull();
    // And the staging route must be a separate Route declaration, not a wildcard.
    expect(APP_SRC).not.toMatch(/path="\/"\s+component={AudienceRevenueSystemPreview}/);
  });
});
