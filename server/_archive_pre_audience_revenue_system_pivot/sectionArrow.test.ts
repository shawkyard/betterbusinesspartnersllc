/**
 * SectionArrow contract test.
 * Source-text style (matches the project's other UI smoke tests). Locks the
 * public surface of the SectionArrow component and confirms that the homepage
 * actually uses it in alternating left/right directions.
 */
import { describe, expect, it } from "vitest";
import fs from "node:fs";
import path from "node:path";

const ROOT = path.resolve(__dirname, "..");
const ARROW = fs.readFileSync(
  path.join(ROOT, "client/src/components/SectionArrow.tsx"),
  "utf8",
);
const HOME = fs.readFileSync(
  path.join(ROOT, "client/src/pages/Home.tsx"),
  "utf8",
);

describe("SectionArrow component", () => {
  it("exports a default React component", () => {
    expect(ARROW).toMatch(/export default function SectionArrow/);
  });

  it("accepts both left and right directions", () => {
    expect(ARROW).toMatch(/direction\?:\s*"left"\s*\|\s*"right"/);
  });

  it("renders an SVG path (the curve) plus a chevron arrowhead", () => {
    // Two <path> elements — one curve, one head — present in both directions.
    // Accept any other attrs (ref, style, etc.) on the same JSX tag.
    expect(ARROW).toMatch(/<path[\s\S]*?\bd=\{path\}/);
    expect(ARROW).toMatch(/<path[\s\S]*?\bd=\{head\}/);
  });

  it("is decorative for a11y (aria-hidden)", () => {
    expect(ARROW).toMatch(/aria-hidden="true"/);
  });

  it("supports a custom bg + color so it can match the previous section", () => {
    expect(ARROW).toMatch(/bg = "transparent"/);
    expect(ARROW).toMatch(/color = ORANGE/);
  });

  it("uses the BBP orange (#F97316) as the default arrow color", () => {
    expect(ARROW).toMatch(/const ORANGE = "#F97316"/);
  });

  // ── Draw-on-scroll animation ────────────────────────────────────────────
  it("uses stroke-dasharray + stroke-dashoffset to enable a draw-on effect", () => {
    expect(ARROW).toMatch(/strokeDasharray:\s*pathLen/);
    expect(ARROW).toMatch(/strokeDashoffset:\s*drawn \? 0 : pathLen/);
  });

  it("transitions stroke-dashoffset over the durationMs prop (default 900ms)", () => {
    expect(ARROW).toMatch(/durationMs\s*=\s*900/);
    expect(ARROW).toMatch(/transition:\s*`stroke-dashoffset \$\{durationMs\}ms/);
  });

  it("animates the arrowhead chevron after the curve so it lands as a flourish", () => {
    expect(ARROW).toMatch(/headDelayMs\s*=\s*Math\.round\(durationMs \* 0\.7\)/);
  });

  it("triggers the draw-on with IntersectionObserver, only once per arrow", () => {
    expect(ARROW).toMatch(/new IntersectionObserver/);
    expect(ARROW).toMatch(/obs\.disconnect\(\);.*animate once/s);
  });

  it("respects prefers-reduced-motion (skips animation, shows fully drawn)", () => {
    expect(ARROW).toMatch(/matchMedia\("\(prefers-reduced-motion: reduce\)"\)/);
    // When reduced motion is on, the component sets drawn=true immediately
    // (see the early-return path in the IntersectionObserver effect).
    expect(ARROW).toMatch(/if \(reducedMotion\)\s*\{[\s\S]*?setDrawn\(true\)/);
  });

  it("falls back to a non-animated drawn state when IntersectionObserver is unavailable", () => {
    expect(ARROW).toMatch(/typeof IntersectionObserver === "undefined"/);
  });

  it("measures the real path length on mount via getTotalLength", () => {
    expect(ARROW).toMatch(/pathRef\.current\.getTotalLength\(\)/);
    expect(ARROW).toMatch(/headRef\.current\.getTotalLength\(\)/);
  });
});

describe("On-page anchor scroll links must use plain <a>, not wouter <Link>", () => {
  // Wouter's <Link> intercepts the click and tries to route to '/#pick-list'.
  // That doesn't scroll to an in-page anchor — the user clicks and nothing
  // happens. Plain <a href="#anchor"> is the correct primitive for in-page
  // jumps, so we forbid hash hrefs inside <Link> on every page.
  it("Home.tsx never uses <Link href=\"#...\"> for in-page jumps", () => {
    expect(HOME).not.toMatch(/<Link[^>]*href="#/);
  });

  it("Home.tsx still has the four pick-list anchor buttons (now plain <a>)", () => {
    const matches = HOME.match(/<a href="#pick-list"/g) || [];
    expect(matches.length).toBeGreaterThanOrEqual(4);
  });
});

describe("Homepage wiring", () => {
  it("imports SectionArrow", () => {
    expect(HOME).toMatch(
      /import SectionArrow from "@\/components\/SectionArrow"/,
    );
  });

  it("uses the arrow in both left and right directions (zig-zag)", () => {
    const left = (HOME.match(/direction="left"/g) || []).length;
    const right = (HOME.match(/direction="right"/g) || []).length;
    expect(left).toBeGreaterThanOrEqual(2);
    expect(right).toBeGreaterThanOrEqual(2);
  });

  it("places at least 5 arrows between sections", () => {
    const total = (HOME.match(/<SectionArrow/g) || []).length;
    expect(total).toBeGreaterThanOrEqual(5);
  });

  it("matches each arrow's bg to the section it exits (white→white, black→black)", () => {
    // We expect both white-bg and black-bg arrow strips on the page.
    expect(HOME).toMatch(/<SectionArrow[^/]*bg="#ffffff"/);
    expect(HOME).toMatch(/<SectionArrow[^/]*bg="#000000"/);
  });

  it("does NOT remove or restyle the original Section components", () => {
    // The original homepage section markers are still present.
    expect(HOME).toMatch(/1\. HERO/);
    expect(HOME).toMatch(/2\. SALES PAGE FORMULA/);
    expect(HOME).toMatch(/3\. PICK YOUR 20 PAGES/);
    expect(HOME).toMatch(/4\. THE DEAL/);
    expect(HOME).toMatch(/5\. PROOF/);
    expect(HOME).toMatch(/6\. HOW IT WORKS/);
    expect(HOME).toMatch(/7\. FAQ/);
    expect(HOME).toMatch(/8\. FINAL CTA/);
  });
});
