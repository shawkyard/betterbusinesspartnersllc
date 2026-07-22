// ============================================================================
// JSX text-content sanity check
// ----------------------------------------------------------------------------
// We caught a regression on /start where a developer wrote:
//
//     <span>\u00b7</span>
//
// inside JSX. Because the backslash is *literal* in JSX text (not a string-
// interpolated expression), the page rendered the four characters
// "\u00b7" instead of the middle-dot "·".
//
// Lock that class of bug with a static check across all client pages and
// components.
// ============================================================================
import { readFileSync, readdirSync, statSync } from "node:fs";
import path from "node:path";
import { describe, it, expect } from "vitest";

const CLIENT_SRC = path.resolve(__dirname, "..", "client", "src");

function walk(dir: string, out: string[] = []): string[] {
  for (const entry of readdirSync(dir)) {
    const full = path.join(dir, entry);
    const s = statSync(full);
    if (s.isDirectory()) walk(full, out);
    else if (full.endsWith(".tsx")) out.push(full);
  }
  return out;
}

describe("JSX text content does not leak literal \\u escape sequences", () => {
  it("no .tsx file has a JSX text child of the form >\\u00xx< or >\\u00xx{whitespace}<", () => {
    const offenders: string[] = [];
    for (const file of walk(CLIENT_SRC)) {
      const src = readFileSync(file, "utf8");
      // Match any > ... \uXXXX ... < where the slice between > and < is plain
      // text (no { } no <), so we don't false-positive on string-literal
      // expressions that legitimately use unicode escapes.
      const re = />[^<{}]*\\u[0-9a-fA-F]{4}[^<{}]*</g;
      let m: RegExpExecArray | null;
      while ((m = re.exec(src)) !== null) {
        const lineNo = src.slice(0, m.index).split("\n").length;
        offenders.push(`${path.relative(CLIENT_SRC, file)}:${lineNo}  ${m[0].trim()}`);
      }
    }
    expect(
      offenders,
      "JSX text children must use the actual unicode character, not a backslash-u escape:\n" +
        offenders.join("\n")
    ).toEqual([]);
  });
});
