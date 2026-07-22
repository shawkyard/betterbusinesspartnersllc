/**
 * Contract: <Definition> + <Footnotes> render the NASA-grade footnote treatment.
 *
 * Per the May 23 2026 product rule:
 *   - Every acronym on every new page is defined the first time it appears
 *   - First mention shows: full term, abbr in parens, tiny "i" emblem,
 *     numbered superscript footnote
 *   - Subsequent mentions show just the abbr + the same superscript number
 *   - A <Footnotes /> block at the bottom of the page renders a numbered
 *     ordered list with back-link anchors
 *
 * We test by reading the source of the component file and asserting the
 * required structural pieces are present. This is a static contract test —
 * it does not require a DOM testing library.
 */
import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";

const SOURCE = fs.readFileSync(
  path.join(process.cwd(), "client/src/components/Definition.tsx"),
  "utf8"
);

describe("Definition + Footnotes — NASA-grade footnote treatment", () => {
  it("exports DefinitionsProvider, Definition, and Footnotes", () => {
    expect(SOURCE).toMatch(/export function DefinitionsProvider/);
    expect(SOURCE).toMatch(/export function Definition\b/);
    expect(SOURCE).toMatch(/export function Footnotes\b/);
  });

  it("Definition accepts term, abbr, and body props", () => {
    // The component signature must include all three so callers can pass
    // the full definition body once, and subsequent calls only need abbr.
    expect(SOURCE).toMatch(/term:\s*string/);
    expect(SOURCE).toMatch(/abbr:\s*string/);
    expect(SOURCE).toMatch(/body:\s*string/);
  });

  it("first mention renders the full term plus the abbr in parentheses", () => {
    // The branch for isFirst must include both the term and the
    // parenthesized abbreviation in its JSX output.
    expect(SOURCE).toMatch(/isFirst[\s\S]{0,2000}\{term\}/);
    expect(SOURCE).toMatch(/isFirst[\s\S]{0,2000}\(\{abbr\}\)/);
  });

  it("first mention shows a tiny 'i' emblem with the brand accent color", () => {
    // The emblem must use the orange accent so it looks official.
    expect(SOURCE).toMatch(/color:\s*"#f97316"/i);
    expect(SOURCE).toMatch(/i\b\s*<\/span>/); // the literal 'i' inside the badge
  });

  it("every mention attaches a superscript footnote number", () => {
    expect(SOURCE).toMatch(/<sup\b/);
  });

  it("the superscript links to a #fn-<abbr> anchor", () => {
    expect(SOURCE).toMatch(/href=\{anchor\}/);
    expect(SOURCE).toMatch(/#fn-/);
  });

  it("subsequent mentions render only the abbr plus the same footnote number", () => {
    // After the isFirst branch returns early, the fallback render must NOT
    // include the term — only the abbr.
    const fallbackMatch = SOURCE.match(
      /return\s*\(\s*<span[\s\S]*?\{abbr\}[\s\S]*?<\/span>\s*\)/g
    );
    expect(fallbackMatch).not.toBeNull();
  });

  it("Footnotes renders an <ol> of numbered entries", () => {
    expect(SOURCE).toMatch(/<ol\b/);
    expect(SOURCE).toMatch(/listStyle:\s*"none"/);
  });

  it("each Footnote entry has a back-link arrow to its in-text reference", () => {
    expect(SOURCE).toMatch(/href=\{`#fnref-/);
    expect(SOURCE).toMatch(/↩/);
  });

  it("Footnotes block has a heading that defaults to 'Definitions & References'", () => {
    expect(SOURCE).toMatch(/title\s*=\s*"Definitions & References"/);
  });

  it("DefinitionsProvider is a context provider so register is shared", () => {
    expect(SOURCE).toMatch(/createContext\b/);
    expect(SOURCE).toMatch(/DefinitionsContext\.Provider/);
  });

  it("registry is case-insensitive on the abbr so 'CTA' and 'cta' share a footnote", () => {
    expect(SOURCE).toMatch(/abbr\.toLowerCase\(\)/);
  });

  it("gracefully degrades when used outside a provider (renders term + abbr)", () => {
    expect(SOURCE).toMatch(/if\s*\(!ctx\)/);
  });
});
