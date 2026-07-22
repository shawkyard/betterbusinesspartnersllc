import { and, desc, eq, like, or, sql } from "drizzle-orm";
import { getDb } from "../db";
import {
  attributionConflicts,
  InsertAttributionConflict,
  InsertReferralPartner,
  referralPartners,
  ReferralPartner,
} from "../../drizzle/schema";

/**
 * Generate a URL-safe, collision-resistant slug for a partner.
 * Format: <first>-<last>-<4 random alphanum chars>
 * Designed to scale to 10K+ partners without manual review.
 */
export function generatePartnerSlug(fullName: string): string {
  const cleaned = fullName
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 40);
  const suffix = Math.random().toString(36).slice(2, 6);
  return `${cleaned || "partner"}-${suffix}`;
}

export async function createReferralPartner(
  input: Omit<InsertReferralPartner, "slug"> & { slug?: string }
): Promise<ReferralPartner | null> {
  const db = await getDb();
  if (!db) return null;
  let slug = input.slug ?? generatePartnerSlug(input.fullName);
  // Retry up to 3x on slug collision
  for (let i = 0; i < 3; i++) {
    const existing = await db
      .select()
      .from(referralPartners)
      .where(eq(referralPartners.slug, slug))
      .limit(1);
    if (existing.length === 0) break;
    slug = generatePartnerSlug(input.fullName);
  }
  await db.insert(referralPartners).values({ ...input, slug });
  const created = await db
    .select()
    .from(referralPartners)
    .where(eq(referralPartners.slug, slug))
    .limit(1);
  return created[0] ?? null;
}

export async function getReferralPartnerBySlug(
  slug: string
): Promise<ReferralPartner | null> {
  const db = await getDb();
  if (!db) return null;
  const rows = await db
    .select()
    .from(referralPartners)
    .where(eq(referralPartners.slug, slug))
    .limit(1);
  return rows[0] ?? null;
}

export async function getReferralPartnerByEmail(
  email: string
): Promise<ReferralPartner | null> {
  const db = await getDb();
  if (!db) return null;
  const rows = await db
    .select()
    .from(referralPartners)
    .where(eq(referralPartners.email, email.toLowerCase()))
    .limit(1);
  return rows[0] ?? null;
}

export interface ListPartnersParams {
  search?: string;
  status?: "pending" | "active" | "paused" | "rejected";
  limit?: number;
  offset?: number;
}

export async function listReferralPartners(
  params: ListPartnersParams = {}
): Promise<{ rows: ReferralPartner[]; total: number }> {
  const db = await getDb();
  if (!db) return { rows: [], total: 0 };
  const limit = Math.min(params.limit ?? 50, 200);
  const offset = params.offset ?? 0;
  const conditions = [] as ReturnType<typeof eq>[];
  if (params.status) conditions.push(eq(referralPartners.status, params.status));
  if (params.search) {
    const term = `%${params.search.toLowerCase()}%`;
    const orCond = or(
      like(referralPartners.fullName, term),
      like(referralPartners.email, term),
      like(referralPartners.slug, term),
      like(referralPartners.company, term)
    );
    if (orCond) conditions.push(orCond as any);
  }
  const whereClause = conditions.length > 0 ? and(...conditions) : undefined;
  const rows = await db
    .select()
    .from(referralPartners)
    .where(whereClause as any)
    .orderBy(desc(referralPartners.createdAt))
    .limit(limit)
    .offset(offset);
  const totalRows = await db
    .select({ c: sql<number>`count(*)` })
    .from(referralPartners)
    .where(whereClause as any);
  return { rows, total: Number(totalRows[0]?.c ?? 0) };
}

export async function updateReferralPartner(
  id: number,
  patch: Partial<InsertReferralPartner>
): Promise<ReferralPartner | null> {
  const db = await getDb();
  if (!db) return null;
  await db.update(referralPartners).set(patch).where(eq(referralPartners.id, id));
  const rows = await db
    .select()
    .from(referralPartners)
    .where(eq(referralPartners.id, id))
    .limit(1);
  return rows[0] ?? null;
}

export async function approveReferralPartner(
  id: number,
  approvedByUserId: number
): Promise<ReferralPartner | null> {
  return updateReferralPartner(id, {
    status: "active",
    approvedAt: new Date(),
    approvedByUserId,
  });
}

/**
 * Look up a referral partner by their Stripe Connect Express account ID.
 * Used by the connect.account.updated webhook to find which partner to patch.
 */
export async function getReferralPartnerByStripeAccountId(
  stripeConnectAccountId: string
): Promise<ReferralPartner | null> {
  const db = await getDb();
  if (!db) return null;
  const rows = await db
    .select()
    .from(referralPartners)
    .where(eq(referralPartners.stripeConnectAccountId, stripeConnectAccountId))
    .limit(1);
  return rows[0] ?? null;
}

/**
 * Pure helper: derive the Stripe Connect Express state machine from the raw
 * account fields Stripe sends on the `account.updated` webhook.
 *
 * Stripe's source of truth:
 *   - `charges_enabled` and `payouts_enabled` must BOTH be true for a partner
 *     to receive a `stripe.transfers.create()` at quarterly payout time.
 *   - `details_submitted=false` means the partner hasn't completed the
 *     hosted onboarding (W-9, KYC, bank). They're still in the "pending" state.
 *   - `requirements.disabled_reason` is set when Stripe has restricted the
 *     account (e.g. failed KYC, missing tax info). We map that to "restricted".
 *
 * Returning a plain object keeps this 100% unit-testable.
 */
export function deriveConnectStateFromAccount(input: {
  detailsSubmitted: boolean | null | undefined;
  chargesEnabled: boolean | null | undefined;
  payoutsEnabled: boolean | null | undefined;
  disabledReason?: string | null | undefined;
}): {
  stripeConnectStatus: "none" | "pending" | "active" | "restricted";
  payoutsEligible: boolean;
} {
  const details = Boolean(input.detailsSubmitted);
  const charges = Boolean(input.chargesEnabled);
  const payouts = Boolean(input.payoutsEnabled);
  const disabled = Boolean(input.disabledReason);
  // Restricted beats everything: Stripe has frozen the account.
  if (disabled) return { stripeConnectStatus: "restricted", payoutsEligible: false };
  // Active = fully cleared, both rails open. This is the only state in which
  // we will call stripe.transfers.create() at the quarterly cron.
  if (details && charges && payouts) {
    return { stripeConnectStatus: "active", payoutsEligible: true };
  }
  // Partner started onboarding (Stripe accepted the account create) but hasn't
  // finished or hasn't been fully approved by Stripe yet.
  if (details || charges || payouts) {
    return { stripeConnectStatus: "pending", payoutsEligible: false };
  }
  // Nothing has happened yet — Stripe knows about the account but the partner
  // hasn't even started the onboarding link. Treat this as not-started.
  return { stripeConnectStatus: "none", payoutsEligible: false };
}

/**
 * Webhook handler: apply the Stripe Connect state machine to the matching
 * partner row. Idempotent — calling twice with the same payload is a no-op.
 */
export async function applyConnectAccountUpdate(input: {
  stripeConnectAccountId: string;
  detailsSubmitted: boolean | null | undefined;
  chargesEnabled: boolean | null | undefined;
  payoutsEnabled: boolean | null | undefined;
  disabledReason?: string | null | undefined;
}): Promise<ReferralPartner | null> {
  const partner = await getReferralPartnerByStripeAccountId(
    input.stripeConnectAccountId
  );
  if (!partner) return null;
  const derived = deriveConnectStateFromAccount(input);
  if (
    partner.stripeConnectStatus === derived.stripeConnectStatus &&
    partner.payoutsEligible === derived.payoutsEligible
  ) {
    return partner;
  }
  return updateReferralPartner(partner.id, derived);
}

export async function logAttributionConflict(
  input: InsertAttributionConflict
): Promise<void> {
  const db = await getDb();
  if (!db) return;
  await db.insert(attributionConflicts).values(input);
}

/**
 * Returns the first-touch partner for a given prospect email, if any.
 * This is the source of truth for the attribution ledger. We use it to credit
 * partners on Stripe charges (see `partnerCommissions`) and detect conflicts.
 */
export async function getFirstTouchForEmail(
  email: string
): Promise<{ partnerSlug: string; firstTouchAt: Date } | null> {
  // For now this is satisfied by the conflicts table itself (created on bind).
  // Hook for future expansion when we add a referralBindings table.
  const db = await getDb();
  if (!db) return null;
  const rows = await db
    .select()
    .from(attributionConflicts)
    .where(eq(attributionConflicts.prospectEmail, email.toLowerCase()))
    .orderBy(attributionConflicts.firstTouchAt)
    .limit(1);
  if (rows[0]) {
    return {
      partnerSlug: rows[0].firstTouchPartnerSlug,
      firstTouchAt: rows[0].firstTouchAt,
    };
  }
  return null;
}

// ── Conflict resolution helpers (admin UI) ───────────────────────────────────

export interface ListConflictsParams {
  resolution?: "pending" | "first-touch" | "last-touch" | "split";
  search?: string;
  limit?: number;
  offset?: number;
}

export async function listAttributionConflicts(
  params: ListConflictsParams = {}
): Promise<{
    rows: Array<{
    id: number;
    prospectEmail: string;
    firstTouchPartnerSlug: string;
    conflictingPartnerSlug: string;
    firstTouchAt: Date;
    resolution: string;
    resolvedBy: string | null;
    resolvedAt: Date | null;
    notes: string | null;
    conflictAt: Date;
  }>;
  total: number;
}> {
  const db = await getDb();
  if (!db) return { rows: [], total: 0 };
  const limit = Math.min(params.limit ?? 50, 200);
  const offset = params.offset ?? 0;
  const conditions: any[] = [];
  if (params.resolution) {
    conditions.push(eq(attributionConflicts.resolution, params.resolution));
  }
  if (params.search) {
    const term = `%${params.search.toLowerCase()}%`;
    const orCond = or(
      like(attributionConflicts.prospectEmail, term),
      like(attributionConflicts.firstTouchPartnerSlug, term),
      like(attributionConflicts.conflictingPartnerSlug, term)
    );
    if (orCond) conditions.push(orCond as any);
  }
  const whereClause = conditions.length > 0 ? and(...conditions) : undefined;
  const rows = await db
    .select()
    .from(attributionConflicts)
    .where(whereClause as any)
    .orderBy(desc(attributionConflicts.conflictAt))
    .limit(limit)
    .offset(offset);
  const totalRows = await db
    .select({ c: sql<number>`count(*)` })
    .from(attributionConflicts)
    .where(whereClause as any);
  return {
    rows: rows.map((r) => ({
      id: r.id,
      prospectEmail: r.prospectEmail,
      firstTouchPartnerSlug: r.firstTouchPartnerSlug,
      conflictingPartnerSlug: r.conflictingPartnerSlug,
      firstTouchAt: r.firstTouchAt,
      resolution: r.resolution,
      resolvedBy: r.resolvedBy,
      resolvedAt: r.resolvedAt,
      notes: r.notes,
      conflictAt: r.conflictAt,
    })),
    total: Number(totalRows[0]?.c ?? 0),
  };
}

export async function resolveAttributionConflict(
  id: number,
  patch: {
    resolution: "first-touch" | "last-touch" | "split";
    winningPartnerSlug?: string; // when resolution = "last-touch", persist as new first-touch slug
    resolvedBy: string;
    notes?: string;
  }
): Promise<boolean> {
  const db = await getDb();
  if (!db) return false;
  const updates: Record<string, unknown> = {
    resolution: patch.resolution,
    resolvedBy: patch.resolvedBy,
    resolvedAt: new Date(),
  };
  if (patch.notes) updates.notes = patch.notes;
  // When the admin chose "last-touch" (override), persist the winner as the new first-touch
  if (patch.resolution === "last-touch" && patch.winningPartnerSlug) {
    updates.firstTouchPartnerSlug = patch.winningPartnerSlug;
  }
  await db
    .update(attributionConflicts)
    .set(updates)
    .where(eq(attributionConflicts.id, id));
  return true;
}
