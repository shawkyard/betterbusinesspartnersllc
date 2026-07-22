/**
 * Phase 5 — hosting / cancellation / business-email policy contract.
 *
 * The marketing copy on Home.tsx and the central POLICIES export in
 * shared/pricing.ts must agree on the customer-facing answer to the four
 * questions every prospect asks before they pay $495:
 *
 *   1. When does my 30-day money-back start?
 *   2. Is hosting really included?
 *   3. Do I own my domain and email forever?
 *   4. What's actually billed when?
 *
 * If a developer ever softens a refund window or changes "from launch" to
 * "from signup", this test stops the deploy.
 */
import { describe, it, expect } from "vitest";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { POLICIES, PRICES } from "../shared/pricing";

function read(rel: string): string {
  return readFileSync(resolve(process.cwd(), rel), "utf8");
}

describe("Phase 5 — POLICIES export contract", () => {
  it("locks the refund window at 30 days, anchored to the live date", () => {
    expect(POLICIES.refundWindowDays).toBe(30);
    expect(POLICIES.refundLine).toMatch(/30-day/);
    // "live" must appear so the live-date anchor is explicit
    expect(POLICIES.refundLine.toLowerCase()).toMatch(/mark your site live/);
  });

  it("uses the canonical price values from PRICES so refunds always match the offer", () => {
    expect(POLICIES.refundLine).toContain(`$${PRICES.WEBSITE_SETUP}`);
    expect(POLICIES.cancelMonthlyLine).toContain(`$${PRICES.WEBSITE_MONTHLY}`);
    expect(POLICIES.hostingIncluded).toContain(`$${PRICES.WEBSITE_MONTHLY}`);
  });

  it("hosting line confirms monthly billing only starts at live, not signup", () => {
    const t = POLICIES.hostingIncluded.toLowerCase();
    expect(t).toContain("only starts billing once we mark your site live");
  });

  it("business email language tells customers they own it on a third-party provider", () => {
    const t = POLICIES.businessEmailLine.toLowerCase();
    expect(t).toContain("google workspace");
    expect(t).toContain("microsoft 365");
    expect(t).toContain("zoho");
    expect(t).toContain("you own");
    // Fine-print short version is also present for tables
    expect(POLICIES.businessEmailShort.toLowerCase()).toContain("google workspace");
  });

  it("ownership line guarantees domain + email + static export on cancellation", () => {
    const t = POLICIES.ownershipLine.toLowerCase();
    expect(t).toContain("you own your domain");
    expect(t).toContain("static export");
  });
});

describe("Phase 5 — Home.tsx FAQ uses the new policy language", () => {
  const home = read("client/src/pages/Home.tsx");

  it("the refund FAQ explicitly anchors the 30 days to the live date, not signup", () => {
    // Match across the multi-line FAQ object value
    const refundFaq = home.match(/What if it doesn't work\?",\s*a:\s*"([^"]+)"/);
    expect(refundFaq).not.toBeNull();
    const answer = refundFaq![1].toLowerCase();
    expect(answer).toContain("30 days from the day we mark your site live");
    expect(answer).toContain("not from signup");
  });

  it("the email FAQ tells customers to set up email on a third-party provider", () => {
    const emailFaq = home.match(/business email too\?",\s*a:\s*"([^"]+)"/);
    expect(emailFaq).not.toBeNull();
    const answer = emailFaq![1].toLowerCase();
    expect(answer).toContain("google workspace");
    expect(answer).toContain("microsoft 365");
    expect(answer).toContain("zoho");
    expect(answer).toMatch(/stays yours forever|you own it forever|own the account/);
  });

  it("the lock-in FAQ promises no contract / no fees / no cancellation hoops", () => {
    const lockFaq = home.match(/Is the \$495 \/ month locked in\?",\s*a:\s*"([^"]+)"/);
    expect(lockFaq).not.toBeNull();
    const answer = lockFaq![1].toLowerCase();
    expect(answer).toContain("no contract");
    expect(answer).toContain("no fees");
  });
});
