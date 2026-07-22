/**
 * homeMobileGrids.test.ts
 *
 * Contract test that locks in the May 23 2026 mobile clipping fix on the
 * homepage. The bug: hardcoded inline `gridTemplateColumns: "repeat(4, 1fr)"`
 * and `"1fr 1fr"` grids on Home.tsx overflowed the iPhone viewport because
 * each cell required ~250px minimum and 4 × 250px is wider than a 393px
 * phone. iOS Safari then zoomed out to fit, leaving content rendered in the
 * left ~30% of the screen with white space on the right.
 *
 * The fix is in index.css: a @media (max-width: 768px) block that overrides
 * the inline grid-template-columns via the class names .formula-grid,
 * .formula-breakdown, .proof-grid, .stats-row, .how-grid on those elements.
 *
 * This test asserts that for every multi-column inline grid in Home.tsx,
 *   (a) the element has one of the known class-name targets, and
 *   (b) index.css has a mobile-collapse override for that class.
 *
 * If anyone adds a new multi-column inline grid to Home.tsx without a
 * mobile class, this test fails — preventing the regression.
 */
import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { join } from "node:path";

const HOME_TSX = readFileSync(
  join(__dirname, "..", "client", "src", "pages", "Home.tsx"),
  "utf8"
);
const INDEX_CSS = readFileSync(
  join(__dirname, "..", "client", "src", "index.css"),
  "utf8"
);

// Class names that the mobile-collapse media query in index.css targets.
const MOBILE_COLLAPSE_CLASSES = [
  "formula-grid",
  "formula-breakdown",
  "proof-grid",
  "stats-row",
  "how-grid",
];

describe("Home.tsx mobile clipping fix — locked", () => {
  it("declares the mobile-collapse @media block in index.css", () => {
    // Find a @media (max-width: 768px) block that includes all five classes.
    const mobileBlockMatch = INDEX_CSS.match(
      /@media\s*\(\s*max-width:\s*768px\s*\)\s*\{[\s\S]*?\}/g
    );
    expect(mobileBlockMatch, "no @media (max-width: 768px) block found").toBeTruthy();

    const allMobileCSS = (mobileBlockMatch ?? []).join("\n");
    for (const cls of MOBILE_COLLAPSE_CLASSES) {
      expect(allMobileCSS, `class .${cls} must be collapsed at mobile`).toMatch(
        new RegExp("\\." + cls)
      );
    }
    // And the collapse must actually be 1fr.
    expect(allMobileCSS).toMatch(/grid-template-columns:\s*1fr\s*!important/);
  });

  it("every multi-column inline grid on Home.tsx is tagged with a mobile-collapse class", () => {
    // Find every line in Home.tsx that contains a multi-column gridTemplateColumns
    // (either "1fr 1fr" or "repeat(N, 1fr)" with N >= 2).
    const lines = HOME_TSX.split("\n");
    const offending: { line: number; snippet: string }[] = [];

    for (let i = 0; i < lines.length; i++) {
      const line = lines[i];
      const isMultiColGrid =
        /gridTemplateColumns:\s*["'](?:1fr\s+1fr|repeat\(\s*[2-9])/.test(line);
      if (!isMultiColGrid) continue;

      // Look backwards up to 10 lines and forwards 12 lines for a className=
      // attribute on the same JSX element. Forward lookahead has to be wide
      // because the style block ends after the gridTemplateColumns line and
      // a multi-line `style` object can place className many lines later.
      const start = Math.max(0, i - 10);
      const end = Math.min(lines.length, i + 13);
      const context = lines.slice(start, end).join("\n");

      const hasMobileClass = MOBILE_COLLAPSE_CLASSES.some((cls) =>
        new RegExp(`className=["'][^"']*\\b${cls}\\b`).test(context)
      );

      if (!hasMobileClass) {
        offending.push({ line: i + 1, snippet: line.trim() });
      }
    }

    expect(
      offending,
      `Home.tsx has multi-column grids without a mobile-collapse class. ` +
        `Either add a className from [${MOBILE_COLLAPSE_CLASSES.join(", ")}] ` +
        `to the element, or add a new class and extend the @media block in ` +
        `index.css. Offending lines: ${JSON.stringify(offending, null, 2)}`
    ).toEqual([]);
  });

  it("index.css forbids horizontal overflow on html/body/#root", () => {
    // This was the previous fix — guard it stays in place.
    expect(INDEX_CSS).toMatch(/html,\s*body\s*\{[^}]*overflow-x:\s*hidden/);
    expect(INDEX_CSS).toMatch(/#root\s*\{[^}]*overflow-x:\s*clip/);
  });
});
