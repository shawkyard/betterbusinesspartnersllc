/**
 * Contract: Stripe Connect Express state machine.
 *
 * Phase 2 of Partner Program 2.0. We rely on Stripe for:
 *   - W-9 collection
 *   - KYC / identity verification
 *   - Bank account capture (ACH)
 *   - 1099-NEC generation at year-end
 *   - Outbound transfers (stripe.transfers.create) at quarterly payout
 *
 * On our side, every partner has four Connect columns:
 *   stripeConnectAccountId  — the acct_xxx Stripe identifier
 *   stripeConnectStatus     — none | pending | active | restricted
 *   payoutsEligible         — boolean, derived from charges_enabled AND payouts_enabled
 *
 * This file pins the derivation rules so a future refactor can't silently
 * change which partners get paid.
 */
import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import {
  deriveConnectStateFromAccount,
} from "./db/referralPartners";

describe("Stripe Connect Express — state machine", () => {
  it("returns 'none' / not eligible when nothing has happened yet", () => {
    const s = deriveConnectStateFromAccount({
      detailsSubmitted: false,
      chargesEnabled: false,
      payoutsEnabled: false,
    });
    expect(s.stripeConnectStatus).toBe("none");
    expect(s.payoutsEligible).toBe(false);
  });

  it("returns 'pending' when the partner has started onboarding but isn't fully cleared", () => {
    // details_submitted true but charges/payouts not yet enabled is the
    // classic mid-onboarding state.
    const s = deriveConnectStateFromAccount({
      detailsSubmitted: true,
      chargesEnabled: false,
      payoutsEnabled: false,
    });
    expect(s.stripeConnectStatus).toBe("pending");
    expect(s.payoutsEligible).toBe(false);
  });

  it("returns 'pending' when only one rail has come online", () => {
    const onlyCharges = deriveConnectStateFromAccount({
      detailsSubmitted: true,
      chargesEnabled: true,
      payoutsEnabled: false,
    });
    expect(onlyCharges.stripeConnectStatus).toBe("pending");
    expect(onlyCharges.payoutsEligible).toBe(false);

    const onlyPayouts = deriveConnectStateFromAccount({
      detailsSubmitted: true,
      chargesEnabled: false,
      payoutsEnabled: true,
    });
    expect(onlyPayouts.stripeConnectStatus).toBe("pending");
    expect(onlyPayouts.payoutsEligible).toBe(false);
  });

  it("returns 'active' / eligible ONLY when details + charges + payouts are all true", () => {
    const s = deriveConnectStateFromAccount({
      detailsSubmitted: true,
      chargesEnabled: true,
      payoutsEnabled: true,
    });
    expect(s.stripeConnectStatus).toBe("active");
    expect(s.payoutsEligible).toBe(true);
  });

  it("returns 'restricted' / not eligible when Stripe sets disabled_reason — even if the rails look fine", () => {
    const s = deriveConnectStateFromAccount({
      detailsSubmitted: true,
      chargesEnabled: true,
      payoutsEnabled: true,
      disabledReason: "requirements.past_due",
    });
    expect(s.stripeConnectStatus).toBe("restricted");
    expect(s.payoutsEligible).toBe(false);
  });

  it("treats null/undefined inputs as false (defensive against partial Stripe payloads)", () => {
    const s = deriveConnectStateFromAccount({
      detailsSubmitted: null,
      chargesEnabled: undefined,
      payoutsEnabled: null,
    });
    expect(s.stripeConnectStatus).toBe("none");
    expect(s.payoutsEligible).toBe(false);
  });

  it("disabled wins even when no rails are on (still 'restricted', not 'none')", () => {
    const s = deriveConnectStateFromAccount({
      detailsSubmitted: false,
      chargesEnabled: false,
      payoutsEnabled: false,
      disabledReason: "fields_needed",
    });
    expect(s.stripeConnectStatus).toBe("restricted");
    expect(s.payoutsEligible).toBe(false);
  });
});

describe("Stripe Connect Express — webhook wiring", () => {
  const indexSrc = fs.readFileSync(
    path.join(process.cwd(), "server/_core/index.ts"),
    "utf8"
  );

  it("the Stripe webhook handles 'account.updated' events", () => {
    expect(indexSrc).toMatch(/event\.type\s*===\s*"account\.updated"/);
  });

  it("the handler routes to applyConnectAccountUpdate", () => {
    expect(indexSrc).toMatch(/applyConnectAccountUpdate/);
  });

  it("the handler passes details_submitted, charges_enabled, payouts_enabled, and disabled_reason", () => {
    expect(indexSrc).toMatch(/detailsSubmitted:\s*account\.details_submitted/);
    expect(indexSrc).toMatch(/chargesEnabled:\s*account\.charges_enabled/);
    expect(indexSrc).toMatch(/payoutsEnabled:\s*account\.payouts_enabled/);
    expect(indexSrc).toMatch(/disabled_reason/);
  });
});

describe("Stripe Connect Express — schema columns", () => {
  const schemaSrc = fs.readFileSync(
    path.join(process.cwd(), "drizzle/schema.ts"),
    "utf8"
  );

  it("referralPartners has stripeConnectAccountId", () => {
    expect(schemaSrc).toMatch(/stripeConnectAccountId:\s*varchar\(/);
  });

  it("referralPartners has stripeConnectStatus with the 4 expected states", () => {
    expect(schemaSrc).toMatch(/stripeConnectStatus:\s*mysqlEnum\(/);
    expect(schemaSrc).toMatch(/"none",\s*"pending",\s*"active",\s*"restricted"/);
  });

  it("referralPartners has payoutsEligible boolean (defaults to false)", () => {
    expect(schemaSrc).toMatch(/payoutsEligible:\s*boolean\(/);
    expect(schemaSrc).toMatch(/payoutsEligible[\s\S]{0,200}\.default\(false\)/);
  });
});
