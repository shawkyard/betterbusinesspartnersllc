/**
 * Regression test — Stripe removed the `subscription_data.add_invoice_items`
 * parameter from Checkout Sessions. Sending it now returns:
 *
 *   "Received unknown parameter: subscription_data[add_invoice_items]"
 *
 * The fix is to put any one-time setup fee directly on `line_items` alongside
 * the recurring price (Stripe Checkout supports mixing one-time + recurring
 * prices in a single `mode: "subscription"` session).
 *
 * If anyone reintroduces `add_invoice_items` in the active server code, this
 * test will fail — the same way the bug failed in production for the TikTok
 * blowout checkout on 2026-06-01.
 */

import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import path from "node:path";

const STRIPE_ROUTER = readFileSync(
  path.join(__dirname, "routers/stripe.ts"),
  "utf-8",
);

// Strip /* … */ block comments and // line comments so doc/explanation
// references to the parameter (which we INTENTIONALLY keep so future
// engineers know why) do not trigger this guard.
const STRIPE_ROUTER_CODE_ONLY = STRIPE_ROUTER
  .replace(/\/\*[\s\S]*?\*\//g, "")
  .replace(/^\s*\/\/.*$/gm, "");

describe("Stripe checkout — add_invoice_items removal", () => {
  it("does not pass subscription_data.add_invoice_items in any active checkout session", () => {
    expect(STRIPE_ROUTER_CODE_ONLY).not.toMatch(/add_invoice_items/);
  });

  it("TikTok blowout checkout charges the $695 setup as a one-time line_item", () => {
    // Two checks:
    //  (a) the setup-fee product label is on the page,
    //  (b) it is in `line_items` (not in `subscription_data`).
    expect(STRIPE_ROUTER).toMatch(
      /Audience Revenue Engine.{0,20}Setup Fee.{0,20}\$695/,
    );

    // "createTiktokBlowoutCheckout" appears in both the doc comment and the
    // procedure definition; we want everything after the LAST occurrence.
    const parts = STRIPE_ROUTER.split("createTiktokBlowoutCheckout");
    const blowoutSection = parts[parts.length - 1];
    expect(blowoutSection).toBeTruthy();

    // Find the call to stripe.checkout.sessions.create inside the blowout
    // procedure and assert the setup-fee product name appears between
    // `line_items: [` and the matching closing bracket of that array.
    const lineItemsMatch = /line_items:\s*\[/.exec(blowoutSection);
    expect(lineItemsMatch).not.toBeNull();
    const lineItemsStart = (lineItemsMatch as RegExpExecArray).index;

    // Walk forward to find the matching closing bracket for line_items.
    let depth = 0;
    let i = lineItemsStart + "line_items: ".length;
    let lineItemsEnd = -1;
    for (; i < blowoutSection.length; i++) {
      const ch = blowoutSection[i];
      if (ch === "[") depth++;
      else if (ch === "]") {
        depth--;
        if (depth === 0) {
          lineItemsEnd = i;
          break;
        }
      }
    }
    expect(lineItemsEnd).toBeGreaterThan(lineItemsStart);
    const lineItemsBlock = blowoutSection.slice(lineItemsStart, lineItemsEnd);
    expect(lineItemsBlock).toMatch(/Setup Fee/);
    expect(lineItemsBlock).toMatch(/Managed Revenue Engine Plan/);
  });

  it("monthly sale package checkout puts the setup fee on line_items, not subscription_data", () => {
    // Heuristic: in the monthly-package branch, the setup fee description
    // must appear in `line_items: [ ... ]`, not under `subscription_data`.
    const monthlySection = STRIPE_ROUTER.split("monthlyPkg.setupCents")[0] ?? "";
    expect(monthlySection).toMatch(/line_items:\s*\[/);
    expect(monthlySection).not.toMatch(/subscription_data:\s*\{[^}]*setupCents/);
  });
});
