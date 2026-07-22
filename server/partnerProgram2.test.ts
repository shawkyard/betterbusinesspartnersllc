/**
 * Partner Program 2.0 — reconcilePayouts() + enforceActivityRule() contract tests.
 *
 * These tests don't hit MySQL — `getDb()` returns null in the test
 * environment, so the helpers short-circuit. We're locking in:
 *
 *   1. Each function exports the right shape (returns counts, not throws)
 *   2. The Stripe-webhook contract still wires payable_after correctly
 *      via the imported helpers
 *   3. The activity-rule constants match the user's locked-in policy
 *
 * Real end-to-end DB testing happens against the staging MySQL instance via
 * `pnpm db:push && curl /api/admin/payouts/run-batch`.
 */
import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { join } from "node:path";

import {
  reconcilePayouts,
  enforceActivityRule,
  setupCommissionPayableAfter,
  subscriptionCommissionPayableAfter,
} from "./db/partnerCommissions";
import { PRICES } from "../shared/pricing";

const REPO = join(__dirname, "..");

describe("reconcilePayouts() contract", () => {
  it("returns the expected ReconcileResult shape with all numeric counts", async () => {
    const result = await reconcilePayouts(new Date());
    expect(result).toHaveProperty("releasedSetup");
    expect(result).toHaveProperty("releasedSubscription");
    expect(result).toHaveProperty("expired");
    expect(result).toHaveProperty("inactivePartnersHeld");
    expect(typeof result.releasedSetup).toBe("number");
    expect(typeof result.releasedSubscription).toBe("number");
    expect(typeof result.expired).toBe("number");
    expect(typeof result.inactivePartnersHeld).toBe("number");
  });

  it("is idempotent against a no-op DB (no throw, all zeros)", async () => {
    const a = await reconcilePayouts(new Date(Date.UTC(2026, 0, 15)));
    const b = await reconcilePayouts(new Date(Date.UTC(2026, 0, 15)));
    expect(a).toEqual(b);
  });
});

describe("enforceActivityRule() contract", () => {
  it("returns { paused, reactivated } shape with numeric counts", async () => {
    const result = await enforceActivityRule(new Date());
    expect(result).toHaveProperty("paused");
    expect(result).toHaveProperty("reactivated");
    expect(typeof result.paused).toBe("number");
    expect(typeof result.reactivated).toBe("number");
  });
});

describe("Cron callback handler is mounted in server/_core/index.ts", () => {
  const indexSrc = readFileSync(join(REPO, "server", "_core", "index.ts"), "utf8");

  it("mounts the /api/scheduled/reconcilePayouts callback", () => {
    expect(indexSrc).toMatch(/app\.post\(\s*"\/api\/scheduled\/reconcilePayouts"/);
  });

  it("the cron callback runs enforceActivityRule BEFORE reconcilePayouts", () => {
    // Order matters: pausing/reactivating partners must happen before the
    // payout sweep so subscription rows release with the right activityStatus.
    const handlerStart = indexSrc.indexOf('"/api/scheduled/reconcilePayouts"');
    const enforceIdx = indexSrc.indexOf("enforceActivityRule(now)", handlerStart);
    const reconcileIdx = indexSrc.indexOf("reconcilePayouts(now)", handlerStart);
    expect(enforceIdx).toBeGreaterThan(handlerStart);
    expect(reconcileIdx).toBeGreaterThan(enforceIdx);
  });

  it("mounts the /api/admin/payouts/run-batch admin endpoint", () => {
    expect(indexSrc).toMatch(/app\.post\(\s*"\/api\/admin\/payouts\/run-batch"/);
  });

  it("Stripe webhook setup commission writes status='held' with holdReason='setup_30day'", () => {
    expect(indexSrc).toMatch(/status:\s*"held"/);
    expect(indexSrc).toMatch(/holdReason:\s*"setup_30day"/);
  });

  it("Stripe webhook subscription invoice path uses subscriptionCommissionPayableAfter", () => {
    expect(indexSrc).toMatch(/subscriptionCommissionPayableAfter\s*\(\s*chargeClearedAt\s*\)/);
  });

  it("Stripe webhook setup path uses setupCommissionPayableAfter", () => {
    expect(indexSrc).toMatch(/setupCommissionPayableAfter\s*\(\s*chargeClearedAt\s*\)/);
  });

  it("Stripe webhook subscription path checks partner.activityStatus for partner_inactive holds", () => {
    expect(indexSrc).toMatch(/partner\.activityStatus\s*===\s*"paused_inactive"/);
    expect(indexSrc).toMatch(/holdReason:\s*isPartnerInactive\s*\?\s*"partner_inactive"\s*:\s*"none"/);
  });
});

describe("Activity rule constants in PRICES match user-locked policy", () => {
  it("requires >= $3,000 lifetime billing per qualifying customer in the rolling 365 days", () => {
    expect(PRICES.PARTNER_ACTIVITY_MIN_BILLED_USD).toBe(3000);
    expect(PRICES.PARTNER_ACTIVITY_WINDOW_DAYS).toBe(365);
  });

  it("expires unreleased subscription commissions 90 days after partner is paused", () => {
    expect(PRICES.PARTNER_HELD_COMMISSION_EXPIRY_DAYS).toBe(90);
  });

  it("setup commissions hold for 30 days after the card clears", () => {
    expect(PRICES.PARTNER_SETUP_COMMISSION_HOLD_DAYS).toBe(30);
    // sanity: a charge cleared on May 1 unlocks May 31
    const cleared = new Date(Date.UTC(2026, 4, 1, 0, 0, 0));
    expect(setupCommissionPayableAfter(cleared).toISOString()).toBe(
      "2026-05-31T00:00:00.000Z"
    );
  });

  it("subscription invoices clear at the next quarter-end", () => {
    expect(PRICES.PARTNER_SUBSCRIPTION_PAYOUT_CADENCE).toBe("quarterly");
    expect(
      subscriptionCommissionPayableAfter(new Date(Date.UTC(2026, 6, 15))).toISOString()
    ).toBe("2026-09-30T23:59:59.999Z");
  });
});
