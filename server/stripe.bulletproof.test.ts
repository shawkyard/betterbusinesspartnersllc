/**
 * Static "bulletproof" guardrail for every server-side
 * `stripe.checkout.sessions.create(...)` call.
 *
 * Every call must:
 *   - include `allow_promotion_codes: true`                  (promo codes always work)
 *   - include `customer_email` (literal or templated)        (powers receipts + first-touch lookup)
 *   - spread `...referralMetadata` into `metadata`           (partner attribution never drops)
 *
 * This test is intentionally pure-text so it catches regressions even before
 * the file is exercised at runtime. If a new checkout endpoint is added it
 * must opt-in to the safety fields or this test fails loudly.
 */
import { describe, expect, it } from "vitest";
import { readFileSync } from "fs";
import { resolve } from "path";

const FILES_WITH_CHECKOUT = [
  "server/routers/stripe.ts",
  "server/routers/hub.ts",
  "server/routers/websiteStudio.ts",
];

type Call = { file: string; start: number; end: number; body: string };

/** Find every `stripe.checkout.sessions.create({ ... })` block in a file. */
function findCheckoutCalls(file: string, src: string): Call[] {
  const calls: Call[] = [];
  const needle = "checkout.sessions.create({";
  let from = 0;
  while (true) {
    const idx = src.indexOf(needle, from);
    if (idx === -1) break;
    // Scan forward, balancing { } until we close the object literal.
    let depth = 0;
    let i = idx + needle.length - 1; // start at the opening `{`
    for (; i < src.length; i++) {
      const c = src[i];
      if (c === "{") depth++;
      else if (c === "}") {
        depth--;
        if (depth === 0) break;
      }
    }
    calls.push({ file, start: idx, end: i + 1, body: src.slice(idx, i + 1) });
    from = i + 1;
  }
  return calls;
}

describe("Stripe checkout safety contract", () => {
  for (const rel of FILES_WITH_CHECKOUT) {
    const abs = resolve(__dirname, "..", rel);
    const src = readFileSync(abs, "utf8");
    const calls = findCheckoutCalls(rel, src);

    it(`${rel} has at least one checkout.sessions.create call`, () => {
      expect(calls.length).toBeGreaterThan(0);
    });

    calls.forEach((c, i) => {
      const label = `${rel} call #${i + 1}`;

      it(`${label} enables promotion codes`, () => {
        expect(c.body).toMatch(/allow_promotion_codes:\s*true/);
      });

      it(`${label} supplies customer_email`, () => {
        // Either a literal `customer_email: ...` OR a conditional spread that includes it.
        const hasEmail =
          /customer_email\s*:/.test(c.body) ||
          /customer_email\s*\?/.test(c.body) ||
          /\{\s*customer_email/.test(c.body);
        expect(hasEmail, `Missing customer_email in:\n${c.body.slice(0, 400)}...`).toBe(true);
      });

      it(`${label} threads referralMetadata into metadata`, () => {
        expect(c.body).toMatch(/\.\.\.referralMetadata/);
      });

      it(`${label} sets success_url AND cancel_url`, () => {
        expect(c.body).toMatch(/success_url\s*:/);
        expect(c.body).toMatch(/cancel_url\s*:/);
      });
    });
  }
});

describe("Stripe webhook commission ledger wiring", () => {
  const wh = readFileSync(resolve(__dirname, "_core/index.ts"), "utf8");

  it("imports recordCommission for paid checkout sessions", () => {
    expect(wh).toMatch(/recordCommission/);
  });

  it("computes the commission with commissionAmountCentsFor", () => {
    expect(wh).toMatch(/commissionAmountCentsFor/);
  });

  it("respects first-touch attribution when crediting a partner", () => {
    expect(wh).toMatch(/getFirstTouchForEmail/);
    expect(wh).toMatch(/firstTouch\?\.partnerSlug\s*\?\?\s*metaSlug/);
  });

  it("skips voided/rejected partners", () => {
    expect(wh).toMatch(/partner\.status\s*!==\s*"rejected"/);
  });

  it("uses session.id as the unique stripeChargeId", () => {
    expect(wh).toMatch(/stripeChargeId:\s*session\.id/);
  });
});
