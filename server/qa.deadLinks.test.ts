/**
 * Site-wide QA guardrail: every <Link href="…"> in the client must resolve to a
 * <Route path="…"> registered in App.tsx (or be external). This protects against
 * regressions where someone adds a Link to a route that doesn't exist.
 */
import { readFileSync } from "node:fs";
import { execSync } from "node:child_process";
import { describe, expect, it } from "vitest";

const CLIENT_ROOT = "/home/ubuntu/hawktech-ai/client/src";

function loadRoutePatterns(): string[] {
  const app = readFileSync(`${CLIENT_ROOT}/App.tsx`, "utf8");
  const patterns: string[] = [];
  const routeRegex = /<Route\s+path=["']([^"']+)["']/g;
  let m: RegExpExecArray | null;
  while ((m = routeRegex.exec(app))) patterns.push(m[1]);
  return patterns;
}

function matchesPattern(href: string, pattern: string): boolean {
  const path = href.split("?")[0].split("#")[0];
  const patternParts = pattern.split("/");
  const pathParts = path.split("/");
  if (patternParts.length !== pathParts.length) return false;
  for (let i = 0; i < patternParts.length; i++) {
    if (patternParts[i].startsWith(":")) continue;
    if (patternParts[i] !== pathParts[i]) return false;
  }
  return true;
}

function isExternal(href: string): boolean {
  return /^(https?:|mailto:|tel:|sms:|#)/.test(href);
}

function collectLinkHrefs(): Array<{ file: string; line: number; href: string }> {
  const files = execSync(`grep -rln --include='*.tsx' '<Link' ${CLIENT_ROOT}`, { encoding: "utf8" })
    .split("\n").filter(Boolean);
  const out: Array<{ file: string; line: number; href: string }> = [];
  for (const f of files) {
    const src = readFileSync(f, "utf8");
    const linkRegex = /<Link[^>]*\shref=["']([^"']+)["']/g;
    let lm: RegExpExecArray | null;
    while ((lm = linkRegex.exec(src))) {
      const href = lm[1];
      if (isExternal(href)) continue;
      const lineNum = src.slice(0, lm.index).split("\n").length;
      out.push({ file: f.replace(CLIENT_ROOT + "/", ""), line: lineNum, href });
    }
  }
  return out;
}

describe("Site-wide QA: dead-link guardrail", () => {
  it("every <Link href> in the client resolves to an actual <Route> in App.tsx", () => {
    const patterns = loadRoutePatterns();
    const links = collectLinkHrefs();
    const dead = links.filter(({ href }) => {
      const clean = href.split("?")[0].split("#")[0];
      return !patterns.some(p => matchesPattern(clean, p));
    });
    if (dead.length > 0) {
      const msg =
        `Found ${dead.length} dead <Link> href(s). Either add the route to App.tsx or fix the link:\n` +
        dead.map(d => `  ${d.file}:${d.line} → ${d.href}`).join("\n");
      throw new Error(msg);
    }
    expect(dead.length).toBe(0);
  });
});
