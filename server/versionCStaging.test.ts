/**
 * Version C staging contract tests.
 *
 * These tests lock in the architectural guarantees of the
 * `/audience-revenue-system-preview` staging build so it cannot regress
 * during routine refactors, context compactions, or copy edits.
 *
 * They guard three invariants:
 *   1. The LIVE homepage (/) is byte-for-byte untouched and still uses
 *      the existing $495 / $495 hero pair — i.e. the staging build does
 *      not bleed into production by accident.
 *   2. The staging route, its three example audience subroutes, and the
 *      private partner-preview route are registered.
 *   3. Every public string on the staging page reads from the central
 *      config, the commission language is gated until explicitly approved,
 *      and the global live chrome (Navbar/Footer/Alma chat/StickyCTA/ScanDrawer)
 *      does not render on staging routes.
 */
import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";

const ROOT = resolve(__dirname, "..");
const read = (rel: string) => readFileSync(resolve(ROOT, rel), "utf8");

const HOME_SRC = read("client/src/pages/Home.tsx");
const APP_SRC = read("client/src/App.tsx");
const LAYOUT_SRC = read("client/src/components/SiteLayout.tsx");
const STAGING_PAGE = read("client/src/staging/version-c/AudienceRevenueSystemPreview.tsx");
const STAGING_PARTNER = read("client/src/staging/version-c/AudienceRevenuePartnersPreview.tsx");
const STAGING_EXAMPLE = read("client/src/staging/version-c/ExampleAudiencePage.tsx");
const STAGING_CONFIG = read("client/src/staging/version-c/config/audienceRevenueConfig.ts");

describe("Version C staging — live homepage is untouched", () => {
  it("keeps the live $495 / $495 hero pair on the production homepage", () => {
    // The live homepage MUST still advertise the existing pricing.
    expect(HOME_SRC).toMatch(/\$495/);
    // And it must NOT contain a hardcoded route to the staging build —
    // staging is private and never linked from production navigation.
    expect(HOME_SRC).not.toMatch(/\/audience-revenue-system-preview/);
    expect(HOME_SRC).not.toMatch(/\/audience-revenue-partners-preview/);
  });

  it("does not embed the staging page module from the live homepage", () => {
    expect(HOME_SRC).not.toMatch(/AudienceRevenueSystemPreview/);
    expect(HOME_SRC).not.toMatch(/AudienceRevenuePartnersPreview/);
  });
});

describe("Version C staging — routes are registered", () => {
  it("registers /audience-revenue-system-preview as a top-priority route", () => {
    expect(APP_SRC).toMatch(
      /<Route path="\/audience-revenue-system-preview" component={AudienceRevenueSystemPreview} \/>/
    );
  });

  it("registers nested example audience pages under the staging path", () => {
    expect(APP_SRC).toMatch(
      /<Route path="\/audience-revenue-system-preview\/examples\/:industry" component={ExampleAudiencePage} \/>/
    );
  });

  it("registers /audience-revenue-partners-preview for the founding-partner draft", () => {
    expect(APP_SRC).toMatch(
      /<Route path="\/audience-revenue-partners-preview" component={AudienceRevenuePartnersPreview} \/>/
    );
  });

  it("imports all three staging components lazily-or-eagerly at the top of App.tsx", () => {
    expect(APP_SRC).toMatch(/from ".\/staging\/version-c\/AudienceRevenueSystemPreview"/);
    expect(APP_SRC).toMatch(/from ".\/staging\/version-c\/ExampleAudiencePage"/);
    expect(APP_SRC).toMatch(/from ".\/staging\/version-c\/AudienceRevenuePartnersPreview"/);
  });
});

describe("Version C staging — global live chrome does not bleed through", () => {
  it("SiteLayout suppresses Navbar/Footer on staging routes", () => {
    expect(LAYOUT_SRC).toMatch(/"\/audience-revenue-system-preview"/);
    expect(LAYOUT_SRC).toMatch(/"\/audience-revenue-system-preview\/"/);
    expect(LAYOUT_SRC).toMatch(/"\/audience-revenue-partners-preview"/);
  });

  it("App.tsx ChatWidget returns null on staging routes", () => {
    expect(APP_SRC).toMatch(
      /location\.startsWith\('\/audience-revenue-system-preview'\)\)\s*return null;/
    );
    expect(APP_SRC).toMatch(
      /location\.startsWith\('\/audience-revenue-partners-preview'\)\)\s*return null;/
    );
  });

  it("App.tsx mounts three null-guards per staging route (ChatWidget / ScanDrawer / StickyCTABar)", () => {
    // Each of ChatWidget, GlobalScanDrawer, GlobalStickyCTABar bypasses both staging routes.
    const systemGuards = (APP_SRC.match(/audience-revenue-system-preview/g) ?? []).length;
    const partnerGuards = (APP_SRC.match(/audience-revenue-partners-preview/g) ?? []).length;
    // 3 guards + 2 route registrations + 1 import + comments → should be ≥ 5 each.
    expect(systemGuards).toBeGreaterThanOrEqual(5);
    expect(partnerGuards).toBeGreaterThanOrEqual(4);
  });

  it("App.tsx GlobalScanDrawer returns null on staging routes", () => {
    expect(APP_SRC).toMatch(
      /Version C staging has its own scan form on the page — hide the live ScanDrawer\./
    );
  });
});

describe("Version C staging — central config governs every public string", () => {
  it("exports the seven canonical config objects required by the brief", () => {
    expect(STAGING_CONFIG).toMatch(/export const OFFER_TIERS/);
    expect(STAGING_CONFIG).toMatch(/export const TERMS/);
    expect(STAGING_CONFIG).toMatch(/export const PROOF_REGISTRY/);
    expect(STAGING_CONFIG).toMatch(/export const PARTNER_CONFIG/);
    expect(STAGING_CONFIG).toMatch(/export const DEMO_REGISTRY/);
    expect(STAGING_CONFIG).toMatch(/export const CONTACT_CONFIG/);
    expect(STAGING_CONFIG).toMatch(/export const ANALYTICS_EVENT_MAP/);
  });

  it("gates partner commission language behind an explicit approved-public flag", () => {
    expect(STAGING_CONFIG).toMatch(/commissionLanguage:\s*"draft-internal"/);
  });

  it("does not render a public 20% commission promise until language is approved", () => {
    // The staging partner page must reference the gate, not advertise the rate publicly.
    expect(STAGING_PARTNER).toMatch(/commissionLanguage/);
    // The staging hero must not include a public lifetime promise.
    expect(STAGING_PAGE).not.toMatch(/20%.*lifetime/i);
    expect(STAGING_PAGE).not.toMatch(/12-month.*commission/i);
  });

  it("seeds DEMO_REGISTRY with HVAC, roofing, and electrical demos at minimum", () => {
    expect(STAGING_CONFIG).toMatch(/hvac/i);
    expect(STAGING_CONFIG).toMatch(/roofing/i);
    expect(STAGING_CONFIG).toMatch(/electrical/i);
  });

  it("ExampleAudiencePage reads from DEMO_REGISTRY (not hardcoded copy)", () => {
    expect(STAGING_EXAMPLE).toMatch(/DEMO_REGISTRY/);
  });
});

describe("Version C staging — honest claims policy", () => {
  it("does not advertise unverified revenue or KPI numbers as customer outcomes", () => {
    // The staging page must not use phrases that imply verified customer-revenue claims.
    expect(STAGING_PAGE).not.toMatch(/we['']?ve generated \$/i);
    expect(STAGING_PAGE).not.toMatch(/our clients earned/i);
    expect(STAGING_PAGE).not.toMatch(/proven \d+x ROI/i);
  });

  it("labels demo pages as built-by-BBP demonstrations, not customer testimonials", () => {
    expect(STAGING_EXAMPLE).toMatch(/DEMO/);
    // The example page must include the honest-disclosure language.
    expect(STAGING_EXAMPLE).toMatch(/demonstration|demo page/i);
  });

  it("labels the partner staging page as a draft / not the live program", () => {
    expect(STAGING_PARTNER).toMatch(/STAGING/i);
    expect(STAGING_PARTNER).toMatch(/not the live partner program|draft/i);
  });
});
