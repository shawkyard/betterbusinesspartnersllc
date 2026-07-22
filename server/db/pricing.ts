/**
 * Master Pricing Control Center — db helpers.
 *
 * masterPackages is the single source of truth for all pricing/packages.
 * These helpers power: the portal admin UI, the public JSON pricing API,
 * the embed script, rep tracked links, and backend-verified Stripe checkout.
 *
 * Money is stored and returned in integer CENTS (USD).
 */
import { and, asc, desc, eq } from "drizzle-orm";
import { getDb } from "../db";
import {
  clientPriceOverrides,
  connectedSites,
  masterPackages,
  packageVersions,
  pricingAuditLog,
  type InsertClientPriceOverride,
  type InsertConnectedSite,
  type InsertMasterPackage,
  type MasterPackage,
} from "../../drizzle/schema";

// ── helpers ───────────────────────────────────────────────────────────────

function randToken(prefix = ""): string {
  const s = Math.random().toString(36).slice(2) + Math.random().toString(36).slice(2);
  return (prefix + s).slice(0, 38);
}

async function db() {
  const d = await getDb();
  if (!d) throw new Error("Database not available");
  return d;
}

// ── audit log ───────────────────────────────────────────────────────────────

export async function logPricingEvent(entry: {
  event: string;
  entityType?: string;
  entityId?: number;
  entityLabel?: string;
  prevValue?: Record<string, unknown> | null;
  newValue?: Record<string, unknown> | null;
  actorUsername?: string | null;
  note?: string | null;
}): Promise<void> {
  const d = await getDb();
  if (!d) return;
  try {
    await d.insert(pricingAuditLog).values({
      event: entry.event,
      entityType: entry.entityType ?? null,
      entityId: entry.entityId ?? null,
      entityLabel: entry.entityLabel ?? null,
      prevValue: entry.prevValue ?? null,
      newValue: entry.newValue ?? null,
      actorUsername: entry.actorUsername ?? null,
      note: entry.note ?? null,
    });
  } catch (err) {
    console.warn("[pricing] audit log failed:", err);
  }
}

export async function listAuditLog(limit = 100) {
  const d = await db();
  return d.select().from(pricingAuditLog).orderBy(desc(pricingAuditLog.createdAt)).limit(limit);
}

// ── packages ──────────────────────────────────────────────────────────────

/** All packages (admin view) ordered by sortOrder. */
export async function listAllPackages(): Promise<MasterPackage[]> {
  const d = await db();
  return d.select().from(masterPackages).orderBy(asc(masterPackages.sortOrder));
}

/** Packages visible on a given surface. surface: 'web' | 'partner' | 'reps'. */
export async function listVisiblePackages(surface: "web" | "partner" | "reps"): Promise<MasterPackage[]> {
  const all = await listAllPackages();
  return all.filter(p => {
    if (!p.active) return false;
    if (surface === "web") return p.showOnWeb;
    if (surface === "partner") return p.showOnPartnerSites;
    if (surface === "reps") return p.showToReps;
    return false;
  });
}

export async function getPackageById(id: number): Promise<MasterPackage | undefined> {
  const d = await db();
  const rows = await d.select().from(masterPackages).where(eq(masterPackages.id, id)).limit(1);
  return rows[0];
}

export async function getPackageBySlug(slug: string): Promise<MasterPackage | undefined> {
  const d = await db();
  const rows = await d.select().from(masterPackages).where(eq(masterPackages.slug, slug)).limit(1);
  return rows[0];
}

export async function createPackage(
  values: InsertMasterPackage,
  actorUsername?: string | null,
): Promise<MasterPackage> {
  const d = await db();
  await d.insert(masterPackages).values(values);
  const created = await getPackageBySlug(values.slug);
  if (!created) throw new Error("Failed to create package");
  await snapshotPackage(created, actorUsername, "Created");
  await logPricingEvent({
    event: "package.create",
    entityType: "package",
    entityId: created.id,
    entityLabel: created.name,
    newValue: { setupCents: created.setupCents, monthlyCents: created.monthlyCents },
    actorUsername,
  });
  return created;
}

export async function updatePackage(
  id: number,
  values: Partial<InsertMasterPackage>,
  actorUsername?: string | null,
  changeNote?: string,
): Promise<MasterPackage> {
  const d = await db();
  const prev = await getPackageById(id);
  if (!prev) throw new Error("Package not found");

  // bump version on any change
  const nextVersion = (prev.version ?? 1) + 1;
  await d
    .update(masterPackages)
    .set({ ...values, version: nextVersion, updatedByUsername: actorUsername ?? prev.updatedByUsername })
    .where(eq(masterPackages.id, id));

  const updated = await getPackageById(id);
  if (!updated) throw new Error("Package vanished after update");
  await snapshotPackage(updated, actorUsername, changeNote ?? "Updated");
  await logPricingEvent({
    event: "package.update",
    entityType: "package",
    entityId: id,
    entityLabel: updated.name,
    prevValue: { setupCents: prev.setupCents, monthlyCents: prev.monthlyCents, active: prev.active },
    newValue: { setupCents: updated.setupCents, monthlyCents: updated.monthlyCents, active: updated.active },
    actorUsername,
    note: changeNote,
  });
  return updated;
}

export async function deletePackage(id: number, actorUsername?: string | null): Promise<void> {
  const d = await db();
  const prev = await getPackageById(id);
  // Soft-disable instead of hard delete to preserve checkout/version integrity.
  await d.update(masterPackages).set({ active: false }).where(eq(masterPackages.id, id));
  await logPricingEvent({
    event: "package.deactivate",
    entityType: "package",
    entityId: id,
    entityLabel: prev?.name,
    actorUsername,
  });
}

async function snapshotPackage(
  pkg: MasterPackage,
  actorUsername?: string | null,
  changeNote?: string,
): Promise<void> {
  const d = await db();
  await d.insert(packageVersions).values({
    packageId: pkg.id,
    slug: pkg.slug,
    version: pkg.version ?? 1,
    snapshot: pkg as unknown as Record<string, unknown>,
    changedByUsername: actorUsername ?? null,
    changeNote: changeNote ?? null,
  });
}

export async function listPackageVersions(packageId: number) {
  const d = await db();
  return d
    .select()
    .from(packageVersions)
    .where(eq(packageVersions.packageId, packageId))
    .orderBy(desc(packageVersions.version))
    .limit(50);
}

// ── connected sites ─────────────────────────────────────────────────────────

export async function listConnectedSites() {
  const d = await db();
  return d.select().from(connectedSites).orderBy(asc(connectedSites.createdAt));
}

export async function getConnectedSiteByKey(siteKey: string) {
  const d = await db();
  const rows = await d.select().from(connectedSites).where(eq(connectedSites.siteKey, siteKey)).limit(1);
  return rows[0];
}

export async function createConnectedSite(
  values: Omit<InsertConnectedSite, "siteKey"> & { siteKey?: string },
  actorUsername?: string | null,
) {
  const d = await db();
  const siteKey = values.siteKey ?? randToken("site_");
  await d.insert(connectedSites).values({ ...values, siteKey });
  const created = await getConnectedSiteByKey(siteKey);
  await logPricingEvent({
    event: "site.create",
    entityType: "connectedSite",
    entityId: created?.id,
    entityLabel: created?.domain,
    actorUsername,
  });
  return created!;
}

export async function updateConnectedSite(
  id: number,
  values: Partial<InsertConnectedSite>,
  actorUsername?: string | null,
) {
  const d = await db();
  await d.update(connectedSites).set(values).where(eq(connectedSites.id, id));
  await logPricingEvent({ event: "site.update", entityType: "connectedSite", entityId: id, actorUsername });
}

export async function deleteConnectedSite(id: number, actorUsername?: string | null) {
  const d = await db();
  await d.delete(connectedSites).where(eq(connectedSites.id, id));
  await logPricingEvent({ event: "site.delete", entityType: "connectedSite", entityId: id, actorUsername });
}

/** Resolve the packages a connected site is allowed to display. */
export async function packagesForSite(siteKey: string): Promise<{
  site: Awaited<ReturnType<typeof getConnectedSiteByKey>>;
  packages: MasterPackage[];
} | null> {
  const site = await getConnectedSiteByKey(siteKey);
  if (!site || !site.active) return null;
  const visible = await listVisiblePackages("partner");
  const allowedSlugs = (site.packageSlugs ?? []) as string[];
  const packages = allowedSlugs.length ? visible.filter(p => allowedSlugs.includes(p.slug)) : visible;
  return { site, packages };
}

// ── client price overrides ────────────────────────────────────────────────

export async function listOverrides() {
  const d = await db();
  return d.select().from(clientPriceOverrides).orderBy(desc(clientPriceOverrides.createdAt));
}

export async function getOverrideByToken(token: string) {
  const d = await db();
  const rows = await d.select().from(clientPriceOverrides).where(eq(clientPriceOverrides.token, token)).limit(1);
  return rows[0];
}

export async function createOverride(
  values: Omit<InsertClientPriceOverride, "token"> & { token?: string },
  actorUsername?: string | null,
) {
  const d = await db();
  const token = values.token ?? randToken("ovr_");
  await d.insert(clientPriceOverrides).values({ ...values, token });
  const created = await getOverrideByToken(token);
  await logPricingEvent({
    event: "override.create",
    entityType: "override",
    entityId: created?.id,
    entityLabel: `${created?.clientName} · ${created?.packageSlug}`,
    actorUsername,
  });
  return created!;
}

export async function setOverrideStatus(
  id: number,
  status: "pending" | "approved" | "rejected" | "expired" | "purchased",
  actorUsername?: string | null,
) {
  const d = await db();
  const patch: Record<string, unknown> = { status };
  if (status === "approved") {
    patch.approvedByUsername = actorUsername ?? null;
    patch.approvedAt = new Date();
  }
  await d.update(clientPriceOverrides).set(patch).where(eq(clientPriceOverrides.id, id));
  await logPricingEvent({
    event: `override.${status}`,
    entityType: "override",
    entityId: id,
    actorUsername,
  });
}

export async function markOverridePurchased(token: string, revenueCents: number) {
  const d = await db();
  await d
    .update(clientPriceOverrides)
    .set({ status: "purchased", purchasedAt: new Date(), revenueCents })
    .where(eq(clientPriceOverrides.token, token));
}
