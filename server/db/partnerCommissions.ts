/**
 * Commission ledger DB helpers.
 *
 * One row per attributable Stripe charge. Status flows:
 *   pending  → approved  → paid
 *              ↳ voided  (refund / dispute)
 *
 * ── Partner Program 2.0 commission engine (May 2026 rewrite) ──
 * Two rates, both lifetime:
 *   - 30% on every setup charge ("setup_fee" + ad-hoc "one_time" sales)
 *   - 10% on every subscription invoice ("subscription_initial" + "subscription_renewal")
 *
 * Capped at 100% of gross so a pathological $0.50 micro-charge never pays
 * out more than the customer was billed.
 *
 * Setup commissions are held until the customer's card has cleared for the
 * `PARTNER_SETUP_COMMISSION_HOLD_DAYS` window (30 days) so refunds /
 * chargebacks can void them before payout.
 *
 * Subscription commissions accrue per invoice and are released in the next
 * quarterly batch payout.
 *
 * Older entries written under the legacy flat-$99 / 35-20-10 rules remain in
 * the ledger untouched — we audit by row, not by global rule.
 */
import { and, eq, inArray, sql } from "drizzle-orm";
import { getDb } from "../db";
import {
  InsertPartnerCommission,
  PartnerCommission,
  partnerCommissions,
} from "../../drizzle/schema";
import { PRICES } from "../../shared/pricing";

// ── Active rates ───────────────────────────────────────────────────────────
export const SETUP_COMMISSION_BPS = PRICES.PARTNER_SETUP_COMMISSION_BPS;             // 3000 (30%)
export const SUBSCRIPTION_COMMISSION_BPS = PRICES.PARTNER_SUBSCRIPTION_COMMISSION_BPS; // 1000 (10%)
export const SETUP_HOLD_DAYS = PRICES.PARTNER_SETUP_COMMISSION_HOLD_DAYS;             // 30

// ── Legacy values ── (frozen for audits / historical rows / migration scripts)
export const SETUP_FEE_BPS = 3500;        // historical 35%
export const SUB_TIER_1_BPS = 2000;       // historical mo 1–12
export const SUB_TIER_2_BPS = 1000;       // historical mo 13–60
export const COMMISSION_TAIL_MONTHS = 60; // historical tail cap

/**
 * Legacy flat constant kept exported so older modules don't crash. The active
 * commission rule no longer uses it.
 * @deprecated
 */
export const FLAT_COMMISSION_CENTS = PRICES.PARTNER_COMMISSION_PER_PAID_CHARGE * 100;

export type ChargeType =
  | "setup_fee"
  | "subscription_initial"
  | "subscription_renewal"
  | "one_time";

/**
 * LEGACY pure function — frozen for audit comparison against rows written
 * under the old 35/20/10 schedule. Do not call from new code paths.
 * @deprecated
 */
export function commissionRateBpsFor(input: {
  chargeType: ChargeType;
  monthIndex: number;
}): number {
  if (input.chargeType === "setup_fee") return SETUP_FEE_BPS;
  if (input.chargeType === "one_time") return SETUP_FEE_BPS;
  if (input.monthIndex <= 0) return SUB_TIER_1_BPS;
  if (input.monthIndex <= 12) return SUB_TIER_1_BPS;
  if (input.monthIndex <= COMMISSION_TAIL_MONTHS) return SUB_TIER_2_BPS;
  return 0;
}

/**
 * Active commission rule.
 *   - setup_fee | one_time  → 30% of gross
 *   - subscription_initial | subscription_renewal  → 10% of gross, lifetime
 * Capped at 100% of gross so a $0.50 stub charge never overpays.
 *
 * Returns the effective rateBps relative to the gross so the ledger can show
 * the exact basis points stored on the row even when the cap kicks in.
 */
export function commissionAmountCentsFor(input: {
  chargeType: ChargeType;
  monthIndex: number;
  grossAmountCents: number;
}): { rateBps: number; amountCents: number } {
  if (input.grossAmountCents <= 0) return { rateBps: 0, amountCents: 0 };

  const baseBps =
    input.chargeType === "setup_fee" || input.chargeType === "one_time"
      ? SETUP_COMMISSION_BPS
      : SUBSCRIPTION_COMMISSION_BPS;

  const rawAmount = Math.floor((input.grossAmountCents * baseBps) / 10_000);
  const amountCents = Math.min(rawAmount, input.grossAmountCents);

  // Effective rate stored on the row — equal to baseBps in the normal case,
  // but reflects the actual ratio when the cap kicks in.
  const rateBps =
    amountCents === rawAmount
      ? baseBps
      : Math.round((amountCents / input.grossAmountCents) * 10_000);

  return { rateBps, amountCents };
}

/**
 * When can a setup-fee commission be released for payout?
 * After `SETUP_HOLD_DAYS` past the date the customer's card cleared.
 */
export function setupCommissionPayableAfter(chargeClearedAt: Date): Date {
  const out = new Date(chargeClearedAt);
  out.setUTCDate(out.getUTCDate() + SETUP_HOLD_DAYS);
  return out;
}

/**
 * When can a subscription-invoice commission be released for payout?
 * On the next quarterly close (Mar 31, Jun 30, Sep 30, Dec 31 UTC) at
 * 23:59:59.999 UTC after the invoice is paid.
 */
export function subscriptionCommissionPayableAfter(invoicePaidAt: Date): Date {
  const y = invoicePaidAt.getUTCFullYear();
  // Quarter end months: 2 (Mar), 5 (Jun), 8 (Sep), 11 (Dec)
  const quarterEndMonth = [2, 5, 8, 11].find((m) => {
    if (m > invoicePaidAt.getUTCMonth()) return true;
    if (m === invoicePaidAt.getUTCMonth()) {
      // If we're already in the quarter-end month, only use it if the invoice
      // was paid before the last day; otherwise roll to the next quarter.
      const lastDay = new Date(Date.UTC(y, m + 1, 0)).getUTCDate();
      return invoicePaidAt.getUTCDate() < lastDay;
    }
    return false;
  });
  if (quarterEndMonth !== undefined) {
    const lastDay = new Date(Date.UTC(y, quarterEndMonth + 1, 0)).getUTCDate();
    return new Date(Date.UTC(y, quarterEndMonth, lastDay, 23, 59, 59, 999));
  }
  // Past Dec 31 of this year — use Mar 31 of next year.
  return new Date(Date.UTC(y + 1, 2, 31, 23, 59, 59, 999));
}

/**
 * Insert a commission row if one doesn't already exist for this Stripe charge.
 * Returns the inserted (or pre-existing) row, or null if DB is unavailable.
 *
 * Idempotency hinges on the UNIQUE constraint on stripeChargeId.
 */
export async function recordCommission(
  input: InsertPartnerCommission
): Promise<PartnerCommission | null> {
  const db = await getDb();
  if (!db) return null;
  const existing = await db
    .select()
    .from(partnerCommissions)
    .where(eq(partnerCommissions.stripeChargeId, input.stripeChargeId))
    .limit(1);
  if (existing.length > 0) return existing[0];
  await db.insert(partnerCommissions).values(input);
  const inserted = await db
    .select()
    .from(partnerCommissions)
    .where(eq(partnerCommissions.stripeChargeId, input.stripeChargeId))
    .limit(1);
  return inserted[0] ?? null;
}

export async function listCommissionsForPartner(
  partnerId: number,
  opts: { limit?: number; offset?: number } = {}
): Promise<PartnerCommission[]> {
  const db = await getDb();
  if (!db) return [];
  return db
    .select()
    .from(partnerCommissions)
    .where(eq(partnerCommissions.partnerId, partnerId))
    .orderBy(sql`${partnerCommissions.createdAt} DESC`)
    .limit(opts.limit ?? 100)
    .offset(opts.offset ?? 0);
}

export async function getPendingCommissionsTotalCents(
  partnerId: number
): Promise<number> {
  const db = await getDb();
  if (!db) return 0;
  const rows = await db
    .select()
    .from(partnerCommissions)
    .where(
      and(
        eq(partnerCommissions.partnerId, partnerId),
        inArray(partnerCommissions.status, ["pending", "approved"])
      )
    );
  return rows.reduce((sum, r) => sum + r.commissionAmountCents, 0);
}

/**
 * Snapshot of every partner's outstanding (pending+approved) commission balance,
 * filtered to partners with an active Stripe Connect account so the admin can
 * pay them out in a single click.
 */
export interface PayablePartnerSnapshot {
  partnerId: number;
  partnerSlug: string;
  fullName: string;
  email: string;
  stripeConnectAccountId: string;
  totalCents: number;
  commissionIds: number[];
}

export async function listPayablePartners(): Promise<PayablePartnerSnapshot[]> {
  const db = await getDb();
  if (!db) return [];
  // Join via raw SQL to keep this simple and fast.
  const rows = await db.execute(sql`
    SELECT pc.id AS commissionId,
           pc.partnerId,
           pc.partnerSlug,
           pc.commissionAmountCents,
           rp.fullName,
           rp.email,
           rp.stripeConnectAccountId
    FROM partnerCommissions pc
    JOIN referralPartners rp ON rp.id = pc.partnerId
    WHERE pc.status IN ('pending','approved')
      AND rp.stripeConnectStatus = 'active'
      AND rp.stripeConnectAccountId IS NOT NULL
  `);
  const data = Array.isArray((rows as any)[0]) ? (rows as any)[0] : (rows as any);
  const grouped = new Map<number, PayablePartnerSnapshot>();
  for (const r of data as Array<{
    commissionId: number;
    partnerId: number;
    partnerSlug: string;
    commissionAmountCents: number;
    fullName: string;
    email: string;
    stripeConnectAccountId: string;
  }>) {
    const existing = grouped.get(r.partnerId);
    if (existing) {
      existing.totalCents += r.commissionAmountCents;
      existing.commissionIds.push(r.commissionId);
    } else {
      grouped.set(r.partnerId, {
        partnerId: r.partnerId,
        partnerSlug: r.partnerSlug,
        fullName: r.fullName,
        email: r.email,
        stripeConnectAccountId: r.stripeConnectAccountId,
        totalCents: r.commissionAmountCents,
        commissionIds: [r.commissionId],
      });
    }
  }
  return Array.from(grouped.values());
}

export async function markCommissionsPaid(
  commissionIds: number[],
  payoutBatchId: string,
  stripeTransferId: string
): Promise<number> {
  if (commissionIds.length === 0) return 0;
  const db = await getDb();
  if (!db) return 0;
  await db
    .update(partnerCommissions)
    .set({
      status: "paid",
      paidAt: new Date(),
      payoutBatchId,
      stripeTransferId,
    })
    .where(inArray(partnerCommissions.id, commissionIds));
  return commissionIds.length;
}


// ─── Partner Program 2.0 — payout reconciliation + activity rule ───────────

import { referralPartners } from "../../drizzle/schema";

export interface ReconcileResult {
  releasedSetup: number;        // # of setup commissions flipped held → approved
  releasedSubscription: number; // # of subscription commissions flipped held → approved
  expired: number;              // # of held rows expired (>90 days inactive)
  inactivePartnersHeld: number; // # of subscription rows held back because partner is paused_inactive
}

/**
 * Reconcile the commission ledger.
 *
 *   1. Setup-fee commissions whose `payableAfter` has elapsed AND whose partner
 *      is currently `active` flip from `held` → `approved`.
 *   2. Subscription commissions whose `payableAfter` has elapsed AND whose
 *      partner is currently `active` flip from `held` → `approved`.
 *   3. Held subscription rows belonging to a partner whose pause exceeded the
 *      90-day expiry window flip to `expired` (forfeited).
 *
 * Idempotent: each call only acts on rows still in `held` whose `payableAfter`
 * is in the past, so re-running it does nothing extra.
 *
 * Returns counts so the admin endpoint / cron can log a one-line audit trail.
 */
export async function reconcilePayouts(now: Date = new Date()): Promise<ReconcileResult> {
  const db = await getDb();
  if (!db) {
    return { releasedSetup: 0, releasedSubscription: 0, expired: 0, inactivePartnersHeld: 0 };
  }

  // 1. Release setup commissions whose 30-day clearance has passed and whose
  //    partner is currently 'active'. Note: setup commissions DO release even
  //    if the partner is later paused_inactive — earned at conversion, not
  //    contingent on ongoing activity.
  const setupReleased = await db.execute(sql`
    UPDATE partnerCommissions pc
    JOIN referralPartners rp ON rp.id = pc.partnerId
    SET pc.status = 'approved',
        pc.releasedAt = ${now},
        pc.holdReason = 'none'
    WHERE pc.status = 'held'
      AND pc.holdReason = 'setup_30day'
      AND pc.payableAfter IS NOT NULL
      AND pc.payableAfter <= ${now}
      AND rp.activityStatus != 'paused_admin'
  `);

  // 2. Release subscription commissions whose quarterly close has passed AND
  //    whose partner is currently 'active' (NOT paused_inactive / paused_admin).
  const subscriptionReleased = await db.execute(sql`
    UPDATE partnerCommissions pc
    JOIN referralPartners rp ON rp.id = pc.partnerId
    SET pc.status = 'approved',
        pc.releasedAt = ${now},
        pc.holdReason = 'none'
    WHERE pc.status = 'held'
      AND pc.chargeType IN ('subscription_initial','subscription_renewal')
      AND pc.payableAfter IS NOT NULL
      AND pc.payableAfter <= ${now}
      AND rp.activityStatus = 'active'
  `);

  // 3. Expire held subscription rows for partners whose pause exceeded the
  //    held-commission expiry window.
  const expiryCutoff = new Date(now.getTime() - PRICES.PARTNER_HELD_COMMISSION_EXPIRY_DAYS * 24 * 60 * 60 * 1000);
  const expired = await db.execute(sql`
    UPDATE partnerCommissions pc
    JOIN referralPartners rp ON rp.id = pc.partnerId
    SET pc.status = 'expired',
        pc.releasedAt = ${now}
    WHERE pc.status = 'held'
      AND pc.holdReason = 'partner_inactive'
      AND rp.activityStatus = 'paused_inactive'
      AND rp.pausedAt IS NOT NULL
      AND rp.pausedAt <= ${expiryCutoff}
  `);

  // 4. Count commissions still held because their partner is currently inactive
  //    (informational, not a state change).
  const stillHeldRows = await db.execute(sql`
    SELECT COUNT(*) AS n
    FROM partnerCommissions pc
    JOIN referralPartners rp ON rp.id = pc.partnerId
    WHERE pc.status = 'held'
      AND pc.holdReason = 'partner_inactive'
      AND rp.activityStatus = 'paused_inactive'
  `);
  const stillHeldData = Array.isArray((stillHeldRows as any)[0]) ? (stillHeldRows as any)[0] : (stillHeldRows as any);
  const inactivePartnersHeld = Number((stillHeldData?.[0] as any)?.n ?? 0);

  // mysql2 returns [ResultSetHeader, FieldPacket[]] for UPDATE
  const releasedSetup = Number(((setupReleased as any)?.[0]?.affectedRows ?? (setupReleased as any)?.affectedRows ?? 0));
  const releasedSubscription = Number(((subscriptionReleased as any)?.[0]?.affectedRows ?? (subscriptionReleased as any)?.affectedRows ?? 0));
  const expiredCount = Number(((expired as any)?.[0]?.affectedRows ?? (expired as any)?.affectedRows ?? 0));

  return {
    releasedSetup,
    releasedSubscription,
    expired: expiredCount,
    inactivePartnersHeld,
  };
}

/**
 * Activity-rule enforcement. Walks every partner and decides whether their
 * `activityStatus` should be `active` or `paused_inactive`, based on whether
 * they brought in at least one paying referral whose lifetime billed amount
 * within the rolling 365-day window meets the $3,000 threshold.
 *
 * Setup-fee + subscription billings count toward the threshold. Refunds /
 * voided rows do not. The check uses a per-customer SUM.
 *
 * Idempotent and safe to run daily.
 */
export async function enforceActivityRule(now: Date = new Date()): Promise<{
  paused: number;
  reactivated: number;
}> {
  const db = await getDb();
  if (!db) return { paused: 0, reactivated: 0 };

  const windowCutoff = new Date(now.getTime() - PRICES.PARTNER_ACTIVITY_WINDOW_DAYS * 24 * 60 * 60 * 1000);
  const minQualifyingCents = PRICES.PARTNER_ACTIVITY_MIN_BILLED_USD * 100;

  // Find partners who currently DO qualify.
  // A partner qualifies if any single customer's gross billings over the
  // rolling window total >= $3,000.
  const qualifyingRows = await db.execute(sql`
    SELECT partnerId
    FROM (
      SELECT pc.partnerId, pc.stripeCustomerId, SUM(pc.grossAmountCents) AS billed
      FROM partnerCommissions pc
      WHERE pc.createdAt >= ${windowCutoff}
        AND pc.status NOT IN ('voided','expired')
        AND pc.stripeCustomerId IS NOT NULL
      GROUP BY pc.partnerId, pc.stripeCustomerId
    ) AS perCustomer
    WHERE perCustomer.billed >= ${minQualifyingCents}
    GROUP BY partnerId
  `);
  const qData = Array.isArray((qualifyingRows as any)[0]) ? (qualifyingRows as any)[0] : (qualifyingRows as any);
  const qualifyingIds = new Set<number>(
    (qData as Array<{ partnerId: number }>).map((r) => Number(r.partnerId))
  );

  // Reactivate any currently paused_inactive partner who now qualifies.
  let reactivated = 0;
  if (qualifyingIds.size > 0) {
    const result = await db
      .update(referralPartners)
      .set({ activityStatus: "active", lastQualifyingReferralAt: now, pausedAt: null })
      .where(
        and(
          inArray(referralPartners.id, Array.from(qualifyingIds)),
          eq(referralPartners.activityStatus, "paused_inactive")
        )
      );
    reactivated = Number(((result as any)?.[0]?.affectedRows ?? (result as any)?.affectedRows ?? 0));
  }

  // Pause any currently 'active' partner who does NOT qualify AND was created
  // > activity-window-days ago (give brand-new partners a grace period).
  const graceWindowAgoSql = sql`DATE_SUB(${now}, INTERVAL ${PRICES.PARTNER_ACTIVITY_WINDOW_DAYS} DAY)`;
  const candidates = await db.execute(sql`
    SELECT id FROM referralPartners
    WHERE activityStatus = 'active'
      AND createdAt < ${graceWindowAgoSql}
  `);
  const cData = Array.isArray((candidates as any)[0]) ? (candidates as any)[0] : (candidates as any);
  const candidateIds = (cData as Array<{ id: number }>).map((r) => Number(r.id));
  const toPause = candidateIds.filter((id) => !qualifyingIds.has(id));

  let paused = 0;
  if (toPause.length > 0) {
    const result = await db
      .update(referralPartners)
      .set({ activityStatus: "paused_inactive", pausedAt: now })
      .where(inArray(referralPartners.id, toPause));
    paused = Number(((result as any)?.[0]?.affectedRows ?? (result as any)?.affectedRows ?? 0));
  }

  return { paused, reactivated };
}


// ─── Partner Program 2.0 — Phase 4: quarterly Stripe Connect payout job ────

export interface PayoutAttempt {
  partnerId: number;
  partnerSlug: string;
  fullName: string;
  totalCents: number;
  commissionIds: number[];
  status: "paid" | "skipped_not_eligible" | "skipped_below_minimum" | "stripe_error";
  transferId?: string;
  error?: string;
}

export interface ExecutePayoutsResult {
  batchId: string;
  attempted: number;
  paid: number;
  totalPaidCents: number;
  skippedNotEligible: number;
  skippedBelowMinimum: number;
  stripeErrors: number;
  attempts: PayoutAttempt[];
}

/**
 * Execute the quarterly Stripe Connect payout batch.
 *
 * For every partner with `status IN ('pending','approved')` commission rows AND
 * `stripeConnectStatus='active'` AND `payoutsEligible=true`:
 *   1. Sum the approved commission cents
 *   2. Generate a deterministic idempotency key (`payout-{batchId}-{partnerId}`)
 *   3. Call `stripe.transfers.create()` to push the funds to acct_xxx
 *   4. Mark the commission rows as `paid` with the returned `tr_xxx` ID
 *
 * Idempotent:
 *   - The `batchId` is derived from the current UTC quarter, so re-running
 *     within the same quarter reuses the same Stripe idempotency keys and
 *     Stripe deduplicates the transfer server-side.
 *   - Once `markCommissionsPaid()` flips a row to `paid`, the next call to
 *     `listPayablePartners()` filters it out.
 *
 * Gating:
 *   - Partners whose `payoutsEligible=false` are skipped with
 *     `skipped_not_eligible` (their commissions stay approved and roll to
 *     the next quarter once Stripe clears them).
 *   - Partners whose total is below `minimumCents` (default $1.00 to avoid
 *     Stripe's "Amount must be at least $0.50" floor + bank-rail noise) are
 *     skipped with `skipped_below_minimum`.
 *
 * Errors:
 *   - Per-partner Stripe failures are caught so one bad row never blocks
 *     the rest of the batch. They're returned in `attempts` with
 *     `status='stripe_error'` so the operator can investigate.
 *
 * @param transfer  Injected for testability. Production passes the real
 *                  `transferToConnectedAccount` from `_core/stripeConnect.ts`.
 * @param now       Injected for testability and deterministic batch IDs.
 * @param minimumCents Minimum payout per partner. Default: 100 cents ($1.00).
 */
export async function executeQuarterlyPayouts(
  transfer: (input: {
    accountId: string;
    amountCents: number;
    idempotencyKey: string;
    description?: string;
    metadata?: Record<string, string>;
  }) => Promise<{ transferId: string }>,
  now: Date = new Date(),
  minimumCents: number = 100
): Promise<ExecutePayoutsResult> {
  // Deterministic batch ID: "2026-Q2" etc. so retries within the same quarter
  // reuse the same Stripe idempotency keys.
  const year = now.getUTCFullYear();
  const quarter = Math.floor(now.getUTCMonth() / 3) + 1;
  const batchId = `${year}-Q${quarter}`;

  const groups = await listPayablePartners();

  const attempts: PayoutAttempt[] = [];
  let paid = 0;
  let totalPaidCents = 0;
  let skippedNotEligible = 0;
  let skippedBelowMinimum = 0;
  let stripeErrors = 0;

  // We still need the payoutsEligible flag — fetch it via a single query.
  const db = await getDb();
  const eligibleMap = new Map<number, boolean>();
  if (db && groups.length > 0) {
    const partnerIds = groups.map(g => g.partnerId);
    const rows = await db.execute(sql`
      SELECT id, payoutsEligible
      FROM referralPartners
      WHERE id IN (${sql.join(partnerIds, sql`, `)})
    `);
    const data = Array.isArray((rows as any)[0]) ? (rows as any)[0] : (rows as any);
    for (const r of data as Array<{ id: number; payoutsEligible: number | boolean }>) {
      eligibleMap.set(Number(r.id), Boolean(r.payoutsEligible));
    }
  }

  for (const group of groups) {
    const eligible = eligibleMap.get(group.partnerId) ?? false;

    if (!eligible) {
      attempts.push({
        partnerId: group.partnerId,
        partnerSlug: group.partnerSlug,
        fullName: group.fullName,
        totalCents: group.totalCents,
        commissionIds: group.commissionIds,
        status: "skipped_not_eligible",
      });
      skippedNotEligible += 1;
      continue;
    }

    if (group.totalCents < minimumCents) {
      attempts.push({
        partnerId: group.partnerId,
        partnerSlug: group.partnerSlug,
        fullName: group.fullName,
        totalCents: group.totalCents,
        commissionIds: group.commissionIds,
        status: "skipped_below_minimum",
      });
      skippedBelowMinimum += 1;
      continue;
    }

    const idempotencyKey = `payout-${batchId}-${group.partnerId}`;

    try {
      const { transferId } = await transfer({
        accountId: group.stripeConnectAccountId,
        amountCents: group.totalCents,
        idempotencyKey,
        description: `Better Business Partners LLC — ${batchId} commission payout`,
        metadata: {
          partner_id: String(group.partnerId),
          partner_slug: group.partnerSlug,
          batch_id: batchId,
          commission_count: String(group.commissionIds.length),
        },
      });

      await markCommissionsPaid(group.commissionIds, batchId, transferId);

      attempts.push({
        partnerId: group.partnerId,
        partnerSlug: group.partnerSlug,
        fullName: group.fullName,
        totalCents: group.totalCents,
        commissionIds: group.commissionIds,
        status: "paid",
        transferId,
      });
      paid += 1;
      totalPaidCents += group.totalCents;
    } catch (err) {
      attempts.push({
        partnerId: group.partnerId,
        partnerSlug: group.partnerSlug,
        fullName: group.fullName,
        totalCents: group.totalCents,
        commissionIds: group.commissionIds,
        status: "stripe_error",
        error: err instanceof Error ? err.message : String(err),
      });
      stripeErrors += 1;
    }
  }

  return {
    batchId,
    attempted: groups.length,
    paid,
    totalPaidCents,
    skippedNotEligible,
    skippedBelowMinimum,
    stripeErrors,
    attempts,
  };
}
