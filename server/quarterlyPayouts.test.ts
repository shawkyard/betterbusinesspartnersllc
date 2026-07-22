/**
 * Contract: executeQuarterlyPayouts() — Phase 4 of Partner Program 2.0.
 *
 * The job wires three already-tested primitives together:
 *   1. listPayablePartners()      — DB read of approved commissions
 *   2. transferToConnectedAccount — stripe.transfers.create
 *   3. markCommissionsPaid()      — flip rows to paid + persist tr_xxx
 *
 * This file pins the orchestration contract WITHOUT a live Stripe network call
 * by passing a stub transfer function. It also pins the cron-handler wiring
 * via static source inspection so we don't regress the integration.
 *
 * The DB-read side (listPayablePartners) is mocked at the module level so the
 * test stays hermetic — see vi.mock below.
 */
import fs from "node:fs";
import path from "node:path";
import { describe, expect, it, vi } from "vitest";

const ROOT = process.cwd();

// ESM exports are frozen, so we can't monkey-patch listPayablePartners. We
// instead mock the underlying `db` module so getDb() returns null — which
// makes listPayablePartners() short-circuit to [] through its real code path.
// That's enough to exercise the empty-batch and batchId-derivation contracts
// hermetically. The wired/end-to-end behavior is covered by the static source
// invariants and cron-handler wiring sections below.

vi.mock("./db", () => ({
  getDb: async () => null,
}));

describe("executeQuarterlyPayouts() — orchestration contract (no-partners path)", () => {
  it("returns a stable, well-typed ExecutePayoutsResult shape with batchId derived from the UTC quarter", async () => {
    const { executeQuarterlyPayouts } = await import("./db/partnerCommissions");
    const transferStub = vi.fn();

    const result = await executeQuarterlyPayouts(
      transferStub,
      new Date(Date.UTC(2026, 4, 15)) // May 15, 2026 → Q2
    );

    expect(result).toEqual({
      batchId: "2026-Q2",
      attempted: 0,
      paid: 0,
      totalPaidCents: 0,
      skippedNotEligible: 0,
      skippedBelowMinimum: 0,
      stripeErrors: 0,
      attempts: [],
    });
    expect(transferStub).not.toHaveBeenCalled();
  });

  it("derives a deterministic batchId from the UTC quarter of `now`", async () => {
    const { executeQuarterlyPayouts } = await import("./db/partnerCommissions");
    const stub = vi.fn();

    const q1 = await executeQuarterlyPayouts(stub, new Date(Date.UTC(2026, 1, 14)));
    const q2 = await executeQuarterlyPayouts(stub, new Date(Date.UTC(2026, 4, 1)));
    const q3 = await executeQuarterlyPayouts(stub, new Date(Date.UTC(2026, 8, 30)));
    const q4 = await executeQuarterlyPayouts(stub, new Date(Date.UTC(2026, 11, 31)));

    expect(q1.batchId).toBe("2026-Q1");
    expect(q2.batchId).toBe("2026-Q2");
    expect(q3.batchId).toBe("2026-Q3");
    expect(q4.batchId).toBe("2026-Q4");
  });
});

// ── Cron / admin wiring contract (static source inspection) ────────────────
describe("Quarterly payout job — cron handler wiring", () => {
  const indexSrc = fs.readFileSync(
    path.join(ROOT, "server/_core/index.ts"),
    "utf8"
  );

  it("the /api/scheduled/reconcilePayouts handler imports executeQuarterlyPayouts", () => {
    const handler = indexSrc.match(
      /\/api\/scheduled\/reconcilePayouts"[\s\S]{0,3500}\}\)\;/
    )?.[0];
    expect(handler).toBeTruthy();
    expect(handler!).toMatch(/executeQuarterlyPayouts/);
    expect(handler!).toMatch(/transferToConnectedAccount/);
  });

  it("the handler runs activity → reconcile → transfers IN THAT ORDER", () => {
    const handler = indexSrc.match(
      /\/api\/scheduled\/reconcilePayouts"[\s\S]{0,3500}\}\)\;/
    )?.[0];
    expect(handler).toBeTruthy();

    const activityIdx = handler!.indexOf("enforceActivityRule(now)");
    const reconcileIdx = handler!.indexOf("reconcilePayouts(now)");
    const transferIdx = handler!.indexOf("executeQuarterlyPayouts(transferToConnectedAccount");

    expect(activityIdx).toBeGreaterThan(-1);
    expect(reconcileIdx).toBeGreaterThan(-1);
    expect(transferIdx).toBeGreaterThan(-1);
    expect(activityIdx).toBeLessThan(reconcileIdx);
    expect(reconcileIdx).toBeLessThan(transferIdx);
  });

  it("the handler wraps transfers in try/catch so a Stripe outage doesn't fail the whole cron", () => {
    const handler = indexSrc.match(
      /\/api\/scheduled\/reconcilePayouts"[\s\S]{0,3500}\}\)\;/
    )?.[0];
    expect(handler).toBeTruthy();
    // The transfers call must live inside its own try/catch INSIDE the
    // outer try so the activity + reconcile work is preserved when Stripe
    // is unavailable.
    expect(handler!).toMatch(
      /try\s*\{\s*transfers\s*=\s*await executeQuarterlyPayouts/
    );
    expect(handler!).toMatch(/catch\s*\(transferErr/);
  });

  it("the response includes the transfers payload", () => {
    const handler = indexSrc.match(
      /\/api\/scheduled\/reconcilePayouts"[\s\S]{0,3500}\}\)\;/
    )?.[0];
    expect(handler).toBeTruthy();
    expect(handler!).toMatch(/res\.json\(\{\s*ok:\s*true,\s*activity,\s*payouts,\s*transfers\s*\}\)/);
  });

  it("the admin /api/admin/payouts/run-batch handler ALSO runs transfers (so operators can trigger payouts on demand)", () => {
    const adminHandler = indexSrc.match(
      /\/api\/admin\/payouts\/run-batch"[\s\S]{0,2500}\}\)\;/
    )?.[0];
    expect(adminHandler).toBeTruthy();
    expect(adminHandler!).toMatch(/executeQuarterlyPayouts/);
    expect(adminHandler!).toMatch(/transferToConnectedAccount/);
  });
});

// ── Source-level invariants on executeQuarterlyPayouts ─────────────────────
describe("Quarterly payout job — source-level invariants", () => {
  const commissionsSrc = fs.readFileSync(
    path.join(ROOT, "server/db/partnerCommissions.ts"),
    "utf8"
  );

  it("generates a deterministic idempotency key per partner+batch (`payout-{batchId}-{partnerId}`)", () => {
    expect(commissionsSrc).toMatch(
      /idempotencyKey\s*=\s*`payout-\$\{batchId\}-\$\{group\.partnerId\}`/
    );
  });

  it("gates payouts on payoutsEligible=true (skipped_not_eligible bucket)", () => {
    expect(commissionsSrc).toMatch(/payoutsEligible/);
    expect(commissionsSrc).toMatch(/"skipped_not_eligible"/);
  });

  it("enforces a per-partner minimum (default $1.00) to avoid Stripe's $0.50 floor + bank-rail noise", () => {
    expect(commissionsSrc).toMatch(/minimumCents:\s*number\s*=\s*100/);
    expect(commissionsSrc).toMatch(/"skipped_below_minimum"/);
  });

  it("catches per-partner Stripe failures so one bad row doesn't block the rest of the batch", () => {
    // The for-of body must contain its own try/catch around `transfer(...)`.
    expect(commissionsSrc).toMatch(/for\s*\(const\s+group\s+of\s+groups\)[\s\S]{0,3000}try\s*\{[\s\S]{0,800}await\s+transfer\(/);
    expect(commissionsSrc).toMatch(/status:\s*"stripe_error"/);
  });

  it("flips successful payouts to `paid` via markCommissionsPaid(commissionIds, batchId, transferId)", () => {
    expect(commissionsSrc).toMatch(
      /await markCommissionsPaid\(group\.commissionIds,\s*batchId,\s*transferId\)/
    );
  });

  it("attaches partner_id + partner_slug + batch_id + commission_count to the Stripe transfer metadata (audit trail)", () => {
    expect(commissionsSrc).toMatch(/partner_id:\s*String\(group\.partnerId\)/);
    expect(commissionsSrc).toMatch(/partner_slug:\s*group\.partnerSlug/);
    expect(commissionsSrc).toMatch(/batch_id:\s*batchId/);
    expect(commissionsSrc).toMatch(/commission_count:\s*String\(group\.commissionIds\.length\)/);
  });
});
