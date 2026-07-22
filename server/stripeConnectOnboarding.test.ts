/**
 * Contract: Stripe Connect Express onboarding flow.
 *
 * Phase 3 of Partner Program 2.0. This test locks the public contract of the
 * onboarding wiring without requiring a live Stripe network call:
 *   - The tRPC router exposes the three procedures the frontend depends on.
 *   - Slug + email must match before we hand back a hosted onboarding URL
 *     (lightweight auth bar until Phase 7 magic-link).
 *   - The frontend routes are registered so partners can actually reach the
 *     page Stripe will redirect them back to.
 *   - The /onboard page uses the <Definition> + <Footnotes> treatment so the
 *     NASA-grade acronym discipline is enforced on this customer-facing page.
 *
 * The Stripe-side helpers (createConnectAccountForPartner, accountLinks.create,
 * accounts.retrieve, transfers.create) live in server/_core/stripeConnect.ts
 * and are exercised by Phase 4's payout job. Here we focus on the orchestration
 * layer that mounts them onto the partner row.
 */
import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";

const ROOT = process.cwd();

describe("Stripe Connect onboarding — tRPC router contract", () => {
  const routerSrc = fs.readFileSync(
    path.join(ROOT, "server/routers/referralPartners.ts"),
    "utf8"
  );

  it("exposes startConnectOnboarding as a tRPC mutation", () => {
    expect(routerSrc).toMatch(/startConnectOnboarding:\s*publicProcedure/);
    expect(routerSrc).toMatch(
      /startConnectOnboarding[\s\S]{0,2000}\.mutation\(/
    );
  });

  it("startConnectOnboarding requires slug + email + origin", () => {
    const block = routerSrc.match(
      /startConnectOnboarding:[\s\S]{0,2000}\.mutation/
    )?.[0];
    expect(block).toBeTruthy();
    expect(block!).toMatch(/slug:\s*z\.string\(\)/);
    expect(block!).toMatch(/email:\s*z\.string\(\)\.email\(\)/);
    expect(block!).toMatch(/origin:\s*z\.string\(\)\.url\(\)/);
  });

  it("startConnectOnboarding rejects when slug + email don't match", () => {
    // The handler MUST check that the provided email matches partner.email
    // (case-insensitive) and throw UNAUTHORIZED otherwise. Without this
    // check, anyone who knows a partner's slug could initiate a Stripe
    // onboarding under their account.
    expect(routerSrc).toMatch(
      /partner\.email\.toLowerCase\(\)\s*!==\s*input\.email\.toLowerCase\(\)/
    );
    expect(routerSrc).toMatch(/code:\s*"UNAUTHORIZED"/);
  });

  it("startConnectOnboarding reuses the existing acct_ id when present (no duplicate Stripe accounts)", () => {
    // The handler MUST only call createConnectAccountForPartner when
    // partner.stripeConnectAccountId is empty. A duplicate call would
    // create a second Stripe account and orphan the partner's existing
    // KYC progress.
    expect(routerSrc).toMatch(
      /let\s+accountId\s*=\s*partner\.stripeConnectAccountId/
    );
    expect(routerSrc).toMatch(/if\s*\(!accountId\)/);
  });

  it("startConnectOnboarding sets returnUrl + refreshUrl from the request origin", () => {
    // returnUrl + refreshUrl must be built from input.origin (never from
    // env vars or hardcoded domains) so the partner returns to the same
    // domain they started on. This is the same pattern documented in the
    // Manus OAuth section.
    expect(routerSrc).toMatch(/returnUrl[\s\S]{0,200}input\.origin/);
    expect(routerSrc).toMatch(/refreshUrl[\s\S]{0,200}input\.origin/);
    expect(routerSrc).toMatch(/\/portal\/\$\{partner\.slug\}\/onboard\/return/);
  });

  it("exposes getConnectStatus as a public query (PII-free)", () => {
    expect(routerSrc).toMatch(/getConnectStatus:\s*publicProcedure/);
    const block = routerSrc.match(
      /getConnectStatus:[\s\S]{0,1200}\.query\([\s\S]{0,600}\}\)/
    )?.[0];
    expect(block).toBeTruthy();
    // Must not leak the email/phone/account-id back to the public payload.
    expect(block!).not.toMatch(/email:\s*partner\.email/);
    expect(block!).not.toMatch(/stripeConnectAccountId:\s*partner\./);
    // Must expose the two flags the portal needs to render its badge.
    expect(block!).toMatch(/stripeConnectStatus:\s*partner\.stripeConnectStatus/);
    expect(block!).toMatch(/payoutsEligible:\s*partner\.payoutsEligible/);
  });

  it("exposes refreshConnectStatus as a mutation that mirrors Stripe state into our DB", () => {
    expect(routerSrc).toMatch(/refreshConnectStatus:\s*publicProcedure/);
    expect(routerSrc).toMatch(/fetchConnectAccountStatus/);
    expect(routerSrc).toMatch(/deriveConnectStateFromAccount/);
    expect(routerSrc).toMatch(/updateReferralPartner\(partner\.id,\s*derived/);
  });

  it("refreshConnectStatus tolerates Stripe being temporarily unavailable", () => {
    // We must never blow up the portal just because Stripe rate-limited
    // us. The mutation should fall back to the cached state on the row.
    const block = routerSrc.match(
      /refreshConnectStatus:[\s\S]{0,3000}\}\),/
    )?.[0];
    expect(block).toBeTruthy();
    expect(block!).toMatch(/try\s*\{/);
    expect(block!).toMatch(/catch/);
  });
});

describe("Stripe Connect onboarding — frontend wiring", () => {
  const appSrc = fs.readFileSync(
    path.join(ROOT, "client/src/App.tsx"),
    "utf8"
  );
  const onboardSrc = fs.readFileSync(
    path.join(ROOT, "client/src/pages/PartnerOnboard.tsx"),
    "utf8"
  );
  const returnSrc = fs.readFileSync(
    path.join(ROOT, "client/src/pages/PartnerOnboardReturn.tsx"),
    "utf8"
  );

  it("App.tsx registers /portal/:slug/onboard and /portal/:slug/onboard/return", () => {
    expect(appSrc).toMatch(/path="\/portal\/:slug\/onboard"/);
    expect(appSrc).toMatch(/path="\/portal\/:slug\/onboard\/return"/);
  });

  it("the /return route is declared BEFORE the prefix route (wouter prefix-match safety)", () => {
    const returnIdx = appSrc.indexOf('path="/portal/:slug/onboard/return"');
    const baseIdx = appSrc.indexOf('path="/portal/:slug/onboard"');
    expect(returnIdx).toBeGreaterThan(-1);
    expect(baseIdx).toBeGreaterThan(-1);
    expect(returnIdx).toBeLessThan(baseIdx);
  });

  it("PartnerOnboard.tsx calls startConnectOnboarding and redirects to the URL", () => {
    expect(onboardSrc).toMatch(/startConnectOnboarding\.useMutation/);
    expect(onboardSrc).toMatch(/window\.location\.href\s*=\s*data\.url/);
    expect(onboardSrc).toMatch(/origin:\s*window\.location\.origin/);
  });

  it("PartnerOnboardReturn.tsx fires refreshConnectStatus on mount", () => {
    expect(returnSrc).toMatch(/refreshConnectStatus\.useMutation/);
    expect(returnSrc).toMatch(/useEffect/);
  });

  it("both pages use <Definition> + <Footnotes> for the acronyms", () => {
    for (const src of [onboardSrc, returnSrc]) {
      expect(src).toMatch(/from\s+["']@\/components\/Definition["']/);
      expect(src).toMatch(/<Definition\b/);
      expect(src).toMatch(/<Footnotes\b/);
      expect(src).toMatch(/DefinitionsProvider/);
    }
  });

  it("the onboarding page defines W-9, KYC, ACH and 1099-NEC (per the NASA-grade discipline)", () => {
    for (const abbr of ["W-9", "KYC", "ACH", "1099-NEC"]) {
      expect(onboardSrc).toContain(abbr);
    }
  });
});
