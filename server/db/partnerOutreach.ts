/**
 * Partner Outreach DB layer — light CRM for partners to log
 * who they sent their /refer/{slug} card to.
 *
 * This is intentionally minimal:
 *  - One row per touchpoint (not per contact)
 *  - Partner enters contact_name + optional company/email/phone + channel + note
 *  - Status flips: sent → replied → meeting → converted, or → dead
 *  - The portal renders the rows as a Kanban-style stack
 *
 * We do NOT auto-link these rows to commission rows. If a contact converts,
 * Stripe will write the commission row independently via the bbp_ref_slug
 * cookie attribution flow — the partner just gets to mark the outreach row
 * "converted" for their own tracking.
 */
import { and, desc, eq } from "drizzle-orm";
import { getDb } from "../db";
import {
  partnerOutreach,
  type InsertPartnerOutreach,
  type PartnerOutreach,
} from "../../drizzle/schema";

export type OutreachChannel =
  | "linkedin"
  | "email"
  | "sms"
  | "phone"
  | "in_person"
  | "other";

export type OutreachStatus =
  | "sent"
  | "replied"
  | "meeting"
  | "converted"
  | "dead";

export async function listOutreachForPartner(
  partnerId: number,
  opts: { limit?: number } = {}
): Promise<PartnerOutreach[]> {
  const db = await getDb();
  if (!db) return [];
  return db
    .select()
    .from(partnerOutreach)
    .where(eq(partnerOutreach.partnerId, partnerId))
    .orderBy(desc(partnerOutreach.createdAt))
    .limit(opts.limit ?? 200);
}

export async function createOutreach(
  row: InsertPartnerOutreach
): Promise<PartnerOutreach> {
  const db = await getDb();
  if (!db) throw new Error("Database not configured");
  await db.insert(partnerOutreach).values(row);
  // Drizzle MySQL insert doesn't return the row; fetch the most recent.
  const [latest] = await db
    .select()
    .from(partnerOutreach)
    .where(eq(partnerOutreach.partnerId, row.partnerId))
    .orderBy(desc(partnerOutreach.createdAt))
    .limit(1);
  return latest;
}

export async function updateOutreachStatus(
  partnerId: number,
  outreachId: number,
  status: OutreachStatus
): Promise<PartnerOutreach | null> {
  const db = await getDb();
  if (!db) return null;
  await db
    .update(partnerOutreach)
    .set({ status })
    .where(and(eq(partnerOutreach.id, outreachId), eq(partnerOutreach.partnerId, partnerId)));
  const [row] = await db
    .select()
    .from(partnerOutreach)
    .where(and(eq(partnerOutreach.id, outreachId), eq(partnerOutreach.partnerId, partnerId)))
    .limit(1);
  return row ?? null;
}

/**
 * Aggregate counts by status — drives the portal's pipeline summary pills.
 */
export function summarizeOutreach(rows: PartnerOutreach[]): {
  total: number;
  byStatus: Record<OutreachStatus, number>;
} {
  const byStatus: Record<OutreachStatus, number> = {
    sent: 0,
    replied: 0,
    meeting: 0,
    converted: 0,
    dead: 0,
  };
  for (const r of rows) byStatus[r.status as OutreachStatus]++;
  return { total: rows.length, byStatus };
}

// ─── Next quarterly payout date ──────────────────────────────────────────────
// Stripe Connect transfers fire on the quarterly close: Mar 31, Jun 30,
// Sep 30, Dec 31 (UTC). This pure helper answers "what's the next one from
// today's date?" — used by the portal to print "Your next payout date: ..."

/**
 * Returns the next quarterly close date strictly AFTER `now`.
 * Quarterly closes are Mar 31, Jun 30, Sep 30, Dec 31 UTC at 23:59:59.
 */
export function nextQuarterlyPayoutDate(now: Date = new Date()): Date {
  const year = now.getUTCFullYear();
  const candidates = [
    new Date(Date.UTC(year, 2, 31, 23, 59, 59)),
    new Date(Date.UTC(year, 5, 30, 23, 59, 59)),
    new Date(Date.UTC(year, 8, 30, 23, 59, 59)),
    new Date(Date.UTC(year, 11, 31, 23, 59, 59)),
  ];
  for (const c of candidates) {
    if (c.getTime() > now.getTime()) return c;
  }
  // Past December — roll to next March
  return new Date(Date.UTC(year + 1, 2, 31, 23, 59, 59));
}

/**
 * Human-readable label for the next payout, e.g. "Sep 30, 2026".
 */
export function nextQuarterlyPayoutLabel(now: Date = new Date()): string {
  const d = nextQuarterlyPayoutDate(now);
  return d.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });
}
