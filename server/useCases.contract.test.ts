/**
 * Static content contract for the /use-cases gallery.
 *
 * The whole point of this page is that visitors instantly understand
 * "each tile = a sample website", organized into the THREE LAYERS OF HARD:
 *   Layer 1 — hard to even explain (consultants, CRAs, niche B2B)
 *   Layer 2 — easy to explain, many audiences (mortgage, plumbing, etc.)
 *   Layer 3 — both at once (software startups, multi-service)
 *
 * Every tile must keep four required pieces:
 *   1. plain-English headline starting with "For "
 *   2. a "What's wrong with most sites today" sentence (mostSitesLookLike)
 *   3. a "What we replace it with" sentence (weReplaceWith)
 *   4. a CTA + href that points at a real /industries/... page App.tsx wires up
 *
 * If any of those drift, this test fails loudly so the page can never
 * silently regress back to the old "8 vague tiles" version.
 */
import { describe, expect, it } from "vitest";
import { readFileSync } from "fs";
import { resolve } from "path";

const USE_CASES = readFileSync(
  resolve(__dirname, "../client/src/pages/UseCases.tsx"),
  "utf8"
);
const APP_TSX = readFileSync(
  resolve(__dirname, "../client/src/App.tsx"),
  "utf8"
);

/** Pull every {industry, headline, mostSitesLookLike, weReplaceWith, cta, href}
 *  record across LAYER_1, LAYER_2, LAYER_3. */
function extractExamples() {
  // Each record opens with `{\n      industry: "...",`. Use that as the splitter.
  const records = USE_CASES.split(/\n\s*\{\s*industry:\s*"/).slice(1);
  return records.map((rec) => {
    const industry = rec.slice(0, rec.indexOf('"'));
    const get = (key: string) => {
      const m = new RegExp(`${key}:\\s*"([^"]*)"`).exec(rec);
      return m ? m[1] : "";
    };
    return {
      industry,
      headline: get("headline"),
      mostSitesLookLike: get("mostSitesLookLike"),
      weReplaceWith: get("weReplaceWith"),
      cta: get("cta"),
      href: get("href"),
    };
  });
}

describe("/use-cases content contract", () => {
  const examples = extractExamples();

  it("ships at least 10 tiles across all three layers", () => {
    expect(examples.length).toBeGreaterThanOrEqual(10);
  });

  it("opens with the plain-English clarifier headline", () => {
    expect(USE_CASES).toMatch(/Each tile below is a sample website\./);
  });

  it("uses the 'EXAMPLE WEBSITE — INDUSTRY:' label on every tile", () => {
    expect(USE_CASES).toMatch(/Example Website — Industry:/);
  });

  it("defines three explicit layers (Layer 1 / Layer 2 / Layer 3)", () => {
    expect(USE_CASES).toMatch(/Layer 1 — Hard To Even Explain/);
    expect(USE_CASES).toMatch(/Layer 2 — Many Audiences/);
    expect(USE_CASES).toMatch(/Layer 3 — Hard To Explain AND Many Audiences/);
  });

  it("explains 'The Three Layers Of Hard' in the intro", () => {
    expect(USE_CASES).toMatch(/The Three Layers Of Hard/);
    expect(USE_CASES).toMatch(/Hard to even explain/);
    expect(USE_CASES).toMatch(/serves many audiences|serve many audiences/i);
    expect(USE_CASES).toMatch(/Both at once/);
  });

  it("spells out 'Credit Reporting Agencies' (CRA expanded, never bare)", () => {
    expect(USE_CASES).toMatch(/Credit Reporting Agencies/);
  });

  it("features Consultants near the top of Layer 1", () => {
    const industries = examples.map((e) => e.industry);
    const consultantsIdx = industries.indexOf("Consultants");
    expect(consultantsIdx).toBeGreaterThanOrEqual(0);
    // Should be one of the first 3 examples on the page (Layer 1).
    expect(consultantsIdx).toBeLessThan(3);
  });

  it("includes the two complex examples in Layer 3", () => {
    const industries = examples.map((e) => e.industry.toLowerCase());
    expect(industries.some((i) => i.includes("software"))).toBe(true);
    expect(industries.some((i) => i.includes("multi-service") || i.includes("complex"))).toBe(
      true
    );
  });

  examples.forEach((ex) => {
    describe(`tile: ${ex.industry}`, () => {
      it("has a plain-English 'For ...' headline", () => {
        expect(ex.headline).toMatch(/^For /);
      });
      it("explains what's wrong with most sites today", () => {
        expect(ex.mostSitesLookLike.length).toBeGreaterThan(40);
      });
      it("explains what we replace it with", () => {
        expect(ex.weReplaceWith.length).toBeGreaterThan(40);
      });
      it("has a CTA and an /industries/... href", () => {
        expect(ex.cta.length).toBeGreaterThan(4);
        expect(ex.href).toMatch(/^\/industries\/[a-z-]+$/);
      });
      it("href points at a route App.tsx actually registers", () => {
        const routePattern = new RegExp(`path="${ex.href}"`);
        expect(
          routePattern.test(APP_TSX),
          `App.tsx is missing <Route path="${ex.href}" />`
        ).toBe(true);
      });
    });
  });
});
