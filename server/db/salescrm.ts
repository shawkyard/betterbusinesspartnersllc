/**
 * BBP Sales CRM + Collateral Library + Sales Kit engine — db helpers.
 *
 * - Collateral library: reusable sales/portfolio assets (two content layers).
 * - CRM: accounts, contacts, opportunities (14 stages), activities.
 * - Sales kits: prospect-specific bundles with a LIVE pricing snapshot,
 *   tracked engagement, and rep/partner/campaign attribution.
 *
 * Money is stored/returned in integer CENTS (USD).
 */
import { and, asc, desc, eq, sql } from "drizzle-orm";
import { getDb } from "../db";
import {
  collateralAssets,
  crmAccounts,
  crmActivities,
  crmContactsV2,
  crmOpportunities,
  salesKitEvents,
  salesKits,
  type InsertCollateralAsset,
  type InsertCrmAccount,
  type InsertCrmActivity,
  type InsertCrmContactV2,
  type InsertCrmOpportunity,
  type InsertSalesKit,
} from "../../drizzle/schema";

async function db() {
  const d = await getDb();
  if (!d) throw new Error("Database not available");
  return d;
}

export function randToken(prefix = ""): string {
  const s = Math.random().toString(36).slice(2) + Math.random().toString(36).slice(2);
  return (prefix + s).slice(0, 38);
}

export function slugify(input: string): string {
  return input
    .toLowerCase()
    .replace(/^https?:\/\//, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 130);
}

// ════════════════════════════ COLLATERAL LIBRARY ════════════════════════════

export type CollateralFilter = {
  assetType?: string;
  category?: string;
  industry?: string;
  buildStatus?: string;
  capabilityTag?: string;
  featured?: boolean;
  approvedForReps?: boolean;
  approvedForPartners?: boolean;
  publicVisible?: boolean;
  search?: string;
};

export async function listCollateral(filter: CollateralFilter = {}) {
  const d = await db();
  const rows = await d
    .select()
    .from(collateralAssets)
    .where(eq(collateralAssets.active, true))
    .orderBy(desc(collateralAssets.featured), asc(collateralAssets.sortOrder), desc(collateralAssets.createdAt));
  return rows.filter(r => {
    if (filter.assetType && r.assetType !== filter.assetType) return false;
    if (filter.category && r.category !== filter.category) return false;
    if (filter.industry && r.industry !== filter.industry) return false;
    if (filter.buildStatus && r.buildStatus !== filter.buildStatus) return false;
    if (filter.featured !== undefined && r.featured !== filter.featured) return false;
    if (filter.approvedForReps !== undefined && r.approvedForReps !== filter.approvedForReps) return false;
    if (filter.approvedForPartners !== undefined && r.approvedForPartners !== filter.approvedForPartners) return false;
    if (filter.publicVisible !== undefined && r.publicVisible !== filter.publicVisible) return false;
    if (filter.capabilityTag && !(r.capabilityTags ?? []).includes(filter.capabilityTag)) return false;
    if (filter.search) {
      const q = filter.search.toLowerCase();
      const hay = `${r.name} ${r.shortSummary ?? ""} ${r.industry ?? ""} ${(r.capabilityTags ?? []).join(" ")}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });
}

export async function getCollateral(id: number) {
  const d = await db();
  const [row] = await d.select().from(collateralAssets).where(eq(collateralAssets.id, id)).limit(1);
  return row;
}

export async function getCollateralBySlug(slug: string) {
  const d = await db();
  const [row] = await d.select().from(collateralAssets).where(eq(collateralAssets.slug, slug)).limit(1);
  return row;
}

/** Insert or update a collateral asset, deduping on slug/primaryUrl. */
export async function upsertCollateral(input: InsertCollateralAsset & { id?: number }) {
  const d = await db();
  if (input.id) {
    await d.update(collateralAssets).set(input).where(eq(collateralAssets.id, input.id));
    return getCollateral(input.id);
  }
  // dedupe by slug
  const existing = await getCollateralBySlug(input.slug);
  if (existing) {
    await d.update(collateralAssets).set(input).where(eq(collateralAssets.id, existing.id));
    return getCollateral(existing.id);
  }
  const [res] = await d.insert(collateralAssets).values(input);
  return getCollateral(Number((res as { insertId: number }).insertId));
}

export async function deleteCollateral(id: number) {
  const d = await db();
  await d.update(collateralAssets).set({ active: false }).where(eq(collateralAssets.id, id));
}

/** Distinct filter facets for the UI. */
export async function collateralFacets() {
  const rows = await listCollateral();
  const industries = new Set<string>();
  const categories = new Set<string>();
  const tags = new Set<string>();
  for (const r of rows) {
    if (r.industry) industries.add(r.industry);
    if (r.category) categories.add(r.category);
    for (const t of r.capabilityTags ?? []) tags.add(t);
  }
  return {
    industries: Array.from(industries).sort(),
    categories: Array.from(categories).sort(),
    capabilityTags: Array.from(tags).sort(),
  };
}

// ════════════════════════════ CRM: ACCOUNTS ════════════════════════════

export async function listAccounts(assignedRepUsername?: string) {
  const d = await db();
  const rows = await d.select().from(crmAccounts).orderBy(desc(crmAccounts.updatedAt));
  return assignedRepUsername ? rows.filter(r => r.assignedRepUsername === assignedRepUsername) : rows;
}

export async function getAccount(id: number) {
  const d = await db();
  const [row] = await d.select().from(crmAccounts).where(eq(crmAccounts.id, id)).limit(1);
  return row;
}

export async function upsertAccount(input: InsertCrmAccount & { id?: number }) {
  const d = await db();
  if (input.id) {
    await d.update(crmAccounts).set(input).where(eq(crmAccounts.id, input.id));
    return getAccount(input.id);
  }
  const [res] = await d.insert(crmAccounts).values(input);
  return getAccount(Number((res as { insertId: number }).insertId));
}

// ════════════════════════════ CRM: CONTACTS ════════════════════════════

export async function listContacts(accountId?: number) {
  const d = await db();
  const rows = await d.select().from(crmContactsV2).orderBy(desc(crmContactsV2.updatedAt));
  return accountId ? rows.filter(r => r.accountId === accountId) : rows;
}

export async function upsertContact(input: InsertCrmContactV2 & { id?: number }) {
  const d = await db();
  if (input.id) {
    await d.update(crmContactsV2).set(input).where(eq(crmContactsV2.id, input.id));
    const [row] = await d.select().from(crmContactsV2).where(eq(crmContactsV2.id, input.id)).limit(1);
    return row;
  }
  const [res] = await d.insert(crmContactsV2).values(input);
  const id = Number((res as { insertId: number }).insertId);
  const [row] = await d.select().from(crmContactsV2).where(eq(crmContactsV2.id, id)).limit(1);
  return row;
}

// ════════════════════════════ CRM: OPPORTUNITIES ════════════════════════════

export async function listOpportunities(assignedRepUsername?: string) {
  const d = await db();
  const rows = await d.select().from(crmOpportunities).orderBy(desc(crmOpportunities.updatedAt));
  return assignedRepUsername ? rows.filter(r => r.assignedRepUsername === assignedRepUsername) : rows;
}

export async function getOpportunity(id: number) {
  const d = await db();
  const [row] = await d.select().from(crmOpportunities).where(eq(crmOpportunities.id, id)).limit(1);
  return row;
}

export async function upsertOpportunity(input: InsertCrmOpportunity & { id?: number }) {
  const d = await db();
  if (input.id) {
    await d.update(crmOpportunities).set(input).where(eq(crmOpportunities.id, input.id));
    return getOpportunity(input.id);
  }
  const [res] = await d.insert(crmOpportunities).values(input);
  return getOpportunity(Number((res as { insertId: number }).insertId));
}

export async function setOpportunityStage(id: number, stage: InsertCrmOpportunity["stage"]) {
  const d = await db();
  const patch: Partial<InsertCrmOpportunity> = { stage, lastActivityAt: new Date() };
  if (stage === "Closed Won") patch.closedWonAt = new Date();
  if (stage === "Closed Lost") patch.closedLostAt = new Date();
  if (stage === "Proposal Sent") patch.proposalSentAt = new Date();
  if (stage === "Pricing Viewed") patch.pricingViewedAt = new Date();
  if (stage === "Checkout Started") patch.checkoutStartedAt = new Date();
  await d.update(crmOpportunities).set(patch).where(eq(crmOpportunities.id, id));
  return getOpportunity(id);
}

// ════════════════════════════ CRM: ACTIVITIES ════════════════════════════

export async function listActivities(opts: { opportunityId?: number; accountId?: number; contactId?: number; limit?: number } = {}) {
  const d = await db();
  const rows = await d.select().from(crmActivities).orderBy(desc(crmActivities.createdAt)).limit(opts.limit ?? 200);
  return rows.filter(r => {
    if (opts.opportunityId && r.opportunityId !== opts.opportunityId) return false;
    if (opts.accountId && r.accountId !== opts.accountId) return false;
    if (opts.contactId && r.contactId !== opts.contactId) return false;
    return true;
  });
}

export async function logActivity(input: InsertCrmActivity) {
  const d = await db();
  const [res] = await d.insert(crmActivities).values(input);
  return Number((res as { insertId: number }).insertId);
}

// ════════════════════════════ SALES KITS ════════════════════════════

export async function listSalesKits(repUsername?: string) {
  const d = await db();
  const rows = await d.select().from(salesKits).where(eq(salesKits.active, true)).orderBy(desc(salesKits.createdAt));
  return repUsername ? rows.filter(r => r.repUsername === repUsername) : rows;
}

export async function getSalesKit(id: number) {
  const d = await db();
  const [row] = await d.select().from(salesKits).where(eq(salesKits.id, id)).limit(1);
  return row;
}

export async function getSalesKitByToken(token: string) {
  const d = await db();
  const [row] = await d.select().from(salesKits).where(eq(salesKits.token, token)).limit(1);
  return row;
}

export async function createSalesKit(input: Omit<InsertSalesKit, "token"> & { token?: string }) {
  const d = await db();
  const token = input.token ?? randToken("kit_");
  const [res] = await d.insert(salesKits).values({ ...input, token });
  return getSalesKit(Number((res as { insertId: number }).insertId));
}

export async function updateSalesKit(id: number, patch: Partial<InsertSalesKit>) {
  const d = await db();
  await d.update(salesKits).set(patch).where(eq(salesKits.id, id));
  return getSalesKit(id);
}

/** Record a tracked engagement event on a kit and bump the matching counter. */
export async function recordKitEvent(
  token: string,
  eventType: "open" | "click" | "pricing-view" | "video-view" | "form-submission" | "checkout-start" | "purchase",
  detail?: string,
  revenueCents = 0,
) {
  const d = await db();
  const kit = await getSalesKitByToken(token);
  if (!kit) return undefined;
  await d.insert(salesKitEvents).values({ salesKitId: kit.id, kitToken: token, eventType, detail: detail ?? null, revenueCents });

  const patch: Partial<InsertSalesKit> = {};
  switch (eventType) {
    case "open":
      patch.opens = kit.opens + 1;
      patch.lastOpenedAt = new Date();
      if (kit.status === "draft" || kit.status === "sent") patch.status = "opened";
      break;
    case "click":
      patch.clicks = kit.clicks + 1;
      break;
    case "pricing-view":
      patch.pricingViews = kit.pricingViews + 1;
      break;
    case "form-submission":
      patch.formSubmissions = kit.formSubmissions + 1;
      break;
    case "checkout-start":
      patch.checkoutStarts = kit.checkoutStarts + 1;
      break;
    case "purchase":
      patch.purchases = kit.purchases + 1;
      patch.revenueCents = kit.revenueCents + revenueCents;
      patch.status = "converted";
      patch.convertedAt = new Date();
      break;
  }
  await d.update(salesKits).set(patch).where(eq(salesKits.id, kit.id));
  return getSalesKit(kit.id);
}

export async function listKitEvents(salesKitId: number) {
  const d = await db();
  return d.select().from(salesKitEvents).where(eq(salesKitEvents.salesKitId, salesKitId)).orderBy(desc(salesKitEvents.createdAt));
}

/** Attribute a purchase to a kit by token: bump revenue + derive commission. */
export async function attributeKitPurchase(token: string, revenueCents: number, commissionRateBps = 2000) {
  const d = await db();
  const kit = await getSalesKitByToken(token);
  if (!kit) return undefined;
  const commissionCents = Math.round((revenueCents * commissionRateBps) / 10000);
  await d.insert(salesKitEvents).values({ salesKitId: kit.id, kitToken: token, eventType: "purchase", detail: "stripe", revenueCents });
  await d
    .update(salesKits)
    .set({
      purchases: kit.purchases + 1,
      revenueCents: kit.revenueCents + revenueCents,
      commissionCents: kit.commissionCents + commissionCents,
      status: "converted",
      convertedAt: new Date(),
    })
    .where(eq(salesKits.id, kit.id));
  return getSalesKit(kit.id);
}

/** Dashboard rollups for the CRM home / pipeline. */
export async function crmSummary(repUsername?: string) {
  const [accounts, opportunities, kits] = await Promise.all([
    listAccounts(),
    listOpportunities(),
    listSalesKits(),
  ]);
  const myOpps = repUsername ? opportunities.filter(o => o.assignedRepUsername === repUsername) : opportunities;
  const stageCounts: Record<string, number> = {};
  for (const o of opportunities) stageCounts[o.stage] = (stageCounts[o.stage] || 0) + 1;
  const kitRevenue = kits.reduce((s, k) => s + k.revenueCents, 0);
  const kitCommission = kits.reduce((s, k) => s + k.commissionCents, 0);
  return {
    accountCount: accounts.length,
    opportunityCount: opportunities.length,
    myOpportunityCount: myOpps.length,
    stageCounts,
    kitCount: kits.length,
    kitsSent: kits.filter(k => k.status !== "draft").length,
    kitRevenueCents: kitRevenue,
    kitCommissionCents: kitCommission,
  };
}

// silence unused import in some builds
void sql;
void and;
