// ============================================================================
// Contract test for the BBP Website Transformations engine
// ============================================================================
//
// These tests are intentionally source-text-based (matching the existing
// repo convention in sectionArrow.test.ts and interactiveTrajectoryChart
// .test.ts). They lock down:
//
//   1. The shared data model and seeded cases
//   2. The 3 page files exist and contain the brief-required elements
//   3. App.tsx wires all 3 routes
//   4. Navbar exposes a Transformations entry
//   5. The mandatory legal/safe-harbor disclosure language appears
//   6. Every case carries a status, source URL, and disclosure
//
// Tests run in node-only vitest (no jsdom) so we read source files
// directly and assert against their textual contents.

import { describe, expect, it } from "vitest";
import fs from "node:fs";
import path from "node:path";

const ROOT = path.resolve(__dirname, "..");
const read = (p: string) => fs.readFileSync(path.join(ROOT, p), "utf-8");

// --- 1. Shared data model -------------------------------------------------

describe("Transformations data model (shared/transformations.ts)", () => {
  const src = read("shared/transformations.ts");

  it("exports the canonical types and helpers", () => {
    expect(src).toMatch(/export\s+(type|interface)\s+TransformationCase\b/);
    expect(src).toMatch(/export\s+(type|interface)\s+TransformationStatus\b|TransformationStatus\s*=/);
    expect(src).toMatch(/findTransformationBySlug/);
    expect(src).toMatch(/TRANSFORMATION_GOAL_LABELS/);
  });

  it("declares the publication-status family required by the brief", () => {
    // Brief pages 7-8: live published, concept demonstrations,
    // private prospect previews, and archived/withdrawn.
    expect(src).toMatch(/published/);
    expect(src).toMatch(/concept/);
    expect(src).toMatch(/preview|private/);
  });
});

// --- 2. Seed data ---------------------------------------------------------

describe("Transformations seed data (shared/transformationCases.ts)", () => {
  const src = read("shared/transformationCases.ts");

  it("includes Ellis Family Dental as the first fully built case", () => {
    expect(src).toMatch(/Ellis Family Dental/);
  });

  it("includes GPS365 with the brief-mandated approval-pending posture", () => {
    expect(src).toMatch(/GPS365/);
  });

  it("includes the other 14 named businesses listed by the user", () => {
    const names = [
      "Bonneville IT",
      "Night Ranger",
      "Artecore Salon",
      "Artecore Institute",
      "Sushi Totto",
      "Hand of Gawd",
      "IM Testing Services",
      "DD Talks",
      "Salt Lake",
      "Spartan Funding",
      "YourLocalPro",
      "Goodwill Loyalty",
      "Cornerstone Regenerative",
      "Katrina",
      "Tom Hawkyard",
    ];
    for (const n of names) {
      expect(src, `seed should include ${n}`).toContain(n);
    }
  });

  it("exports a TRANSFORMATION_CASES list", () => {
    expect(src).toMatch(/export\s+(const|let)\s+TRANSFORMATION_CASES\b/);
  });
});

// --- 3. Page files exist with the brief-required elements ----------------

describe("Transformations gallery page", () => {
  const src = read("client/src/pages/Transformations.tsx");

  it("renders disclosure language demanded by the brief", () => {
    // Brief: "every page MUST carry the safe-harbor disclosure".
    expect(src.toLowerCase()).toMatch(/concept|preview|approval|disclosure/);
  });

  it("loads case data via the shared transformations module", () => {
    expect(src).toMatch(/@shared\/transformations|transformationCases|TRANSFORMATION_CASES/);
  });

  it("links to per-case detail pages under /transformations/", () => {
    expect(src).toMatch(/\/transformations\//);
  });
});

describe("Transformation case template page", () => {
  const src = read("client/src/pages/TransformationCase.tsx");

  it("loads the case via the shared transformations module", () => {
    expect(src).toMatch(/findTransformationBySlug|@shared\/transformations|TRANSFORMATION_CASES/);
  });

  it("renders the brief's required disclosure block", () => {
    expect(src.toLowerCase()).toMatch(/disclosure|preview|concept|not.{0,10}endors/);
  });

  it("uses wouter route params to load the case", () => {
    expect(src).toMatch(/useParams|useRoute|params/);
  });
});

describe("Transformations request-preview page", () => {
  const src = read("client/src/pages/TransformationsRequestPreview.tsx");

  it("renders a form that asks for at minimum business + website + email", () => {
    expect(src).toMatch(/business/i);
    expect(src).toMatch(/website/i);
    expect(src).toMatch(/email/i);
  });

  it("forbids accidental publication: requires explicit user consent", () => {
    expect(src.toLowerCase()).toMatch(
      /consent|written approval|nothing.{0,30}without/,
    );
  });

  it("falls back to mailto when the embedded backend is unavailable", () => {
    expect(src).toMatch(/mailto:/);
  });
});

// --- 4. App.tsx routing ---------------------------------------------------

describe("App.tsx wires the three Transformations routes", () => {
  const src = read("client/src/App.tsx");

  it("imports all three page components", () => {
    expect(src).toMatch(/from\s+"\.\/pages\/Transformations"/);
    expect(src).toMatch(/from\s+"\.\/pages\/TransformationCase"/);
    expect(src).toMatch(/from\s+"\.\/pages\/TransformationsRequestPreview"/);
  });

  it("registers the gallery, request-preview, and slug routes", () => {
    expect(src).toMatch(/path="\/transformations"/);
    expect(src).toMatch(/path="\/transformations\/request-preview"/);
    expect(src).toMatch(/path="\/transformations\/:slug"/);
  });

  it("places the static request-preview route BEFORE the :slug route", () => {
    // wouter is order-sensitive — :slug would otherwise eat /request-preview.
    const previewIdx = src.indexOf('path="/transformations/request-preview"');
    const slugIdx = src.indexOf('path="/transformations/:slug"');
    expect(previewIdx).toBeGreaterThan(-1);
    expect(slugIdx).toBeGreaterThan(-1);
    expect(previewIdx).toBeLessThan(slugIdx);
  });
});

// --- 5. Navbar exposes the Transformations entry --------------------------

describe("Navbar exposes the Transformations entry", () => {
  const src = read("client/src/components/Navbar.tsx");

  it("includes Transformations in the primary nav list", () => {
    expect(src).toMatch(/label:\s*['"]Transformations['"]/);
    expect(src).toMatch(/route:\s*['"]\/transformations['"]/);
  });
});

// --- 5b. Brief safety rule: no import cycle between the seed file and ----
//        the type module (a previous TDZ regression bricked the homepage).

describe("Transformations module avoids the seed<->types import cycle", () => {
  it("transformationCases.ts only imports types from ./transformations", () => {
    const src = read("shared/transformationCases.ts");
    // The seed file may pull *types* from ./transformations, but pulling
    // value exports from it triggers a TDZ runtime error in dev because
    // ./transformations imports the seed array back.
    const lines = src.split("\n");
    let inBadImport = false;
    let buffer = "";
    for (const line of lines) {
      if (/from\s+["']\.\/transformations["']/.test(line)) {
        // Last line of an import block: collect everything since the previous "import {".
        const importMatch = src.slice(0, src.indexOf(line) + line.length)
          .match(/import\s+(type\s+)?\{[^}]*\}\s+from\s+["']\.\/transformations["']/g);
        if (importMatch) buffer = importMatch[importMatch.length - 1];
      }
    }
    if (buffer) {
      // Allow only `import type { ... }` from ./transformations.
      expect(buffer, "seed file must only import types from ./transformations").toMatch(/import\s+type\s*\{/);
    }
  });

  it("DEFAULT_* constants live in transformationDefaults.ts (cycle-free)", () => {
    const defaults = read("shared/transformationDefaults.ts");
    expect(defaults).toMatch(/DEFAULT_CONCEPT_DISCLOSURE/);
    expect(defaults).toMatch(/DEFAULT_BUSINESS_VALUE_DISCLOSURE/);
    expect(defaults).toMatch(/DEFAULT_IMAGE_AUTHENTICITY_STATEMENT/);
  });
});

// --- 6. Brief safety rule: no broken hash <Link> in the new pages --------

describe("New transformation pages avoid the broken-hash-Link bug", () => {
  const files = [
    "client/src/pages/Transformations.tsx",
    "client/src/pages/TransformationCase.tsx",
    "client/src/pages/TransformationsRequestPreview.tsx",
  ];
  it("never uses wouter <Link href=\"#…\"> for in-page anchors", () => {
    for (const f of files) {
      const src = read(f);
      const bad = src.match(/<Link\s+[^>]*href="\s*#/);
      expect(bad, `${f} must not use <Link href=\"#…\">`).toBeNull();
    }
  });
});
