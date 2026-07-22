/**
 * BBP People Portal db helpers. Single-tier: any admin (team) user has full access.
 */
import { and, asc, desc, eq } from "drizzle-orm";
import { getDb } from "../db";
import {
  portalAnnouncements,
  portalAssignments,
  portalCampaigns,
  portalCampaignSegments,
  portalDeliverables,
  portalOnboarding,
  portalResources,
  portalSites,
  salesReps,
  collateralShares,
  teamUsers,
  crmContacts,
} from "../../drizzle/schema";

type CampaignVideo = { label: string; url: string; thumbnail?: string; kind?: string };
type CampaignScript = { label: string; body: string; kind?: string };

// ── Announcements ─────────────────────────────────────────────────────────────
export async function listAnnouncements() {
  const db = await getDb();
  if (!db) return [];
  return db
    .select()
    .from(portalAnnouncements)
    .where(eq(portalAnnouncements.active, true))
    .orderBy(desc(portalAnnouncements.pinned), desc(portalAnnouncements.createdAt));
}

export async function createAnnouncement(input: {
  title: string;
  body: string;
  author?: string | null;
  pinned?: boolean;
}) {
  const db = await getDb();
  if (!db) throw new Error("Database unavailable");
  const [res] = await db.insert(portalAnnouncements).values({
    title: input.title,
    body: input.body,
    author: input.author ?? null,
    pinned: input.pinned ?? false,
  });
  return { id: (res as any).insertId };
}

export async function deleteAnnouncement(id: number) {
  const db = await getDb();
  if (!db) throw new Error("Database unavailable");
  await db
    .update(portalAnnouncements)
    .set({ active: false })
    .where(eq(portalAnnouncements.id, id));
}

// ── Assignments ───────────────────────────────────────────────────────────────
export async function listAssignments(assigneeUsername?: string) {
  const db = await getDb();
  if (!db) return [];
  if (assigneeUsername) {
    return db
      .select()
      .from(portalAssignments)
      .where(eq(portalAssignments.assigneeUsername, assigneeUsername))
      .orderBy(desc(portalAssignments.createdAt));
  }
  return db.select().from(portalAssignments).orderBy(desc(portalAssignments.createdAt));
}

export async function createAssignment(input: {
  title: string;
  description?: string | null;
  assigneeUsername?: string | null;
  assigneeName?: string | null;
  customerId?: number | null;
  customerName?: string | null;
  priority?: "Low" | "Normal" | "High" | "Urgent";
  dueAt?: Date | null;
}) {
  const db = await getDb();
  if (!db) throw new Error("Database unavailable");
  const [res] = await db.insert(portalAssignments).values({
    title: input.title,
    description: input.description ?? null,
    assigneeUsername: input.assigneeUsername ?? null,
    assigneeName: input.assigneeName ?? null,
    customerId: input.customerId ?? null,
    customerName: input.customerName ?? null,
    priority: input.priority ?? "Normal",
    dueAt: input.dueAt ?? null,
  });
  return { id: (res as any).insertId };
}

export async function updateAssignment(
  id: number,
  fields: Partial<{
    title: string;
    description: string | null;
    assigneeUsername: string | null;
    assigneeName: string | null;
    status: "Assigned" | "In Progress" | "Submitted" | "Approved" | "Blocked";
    priority: "Low" | "Normal" | "High" | "Urgent";
    dueAt: Date | null;
  }>,
) {
  const db = await getDb();
  if (!db) throw new Error("Database unavailable");
  await db.update(portalAssignments).set(fields).where(eq(portalAssignments.id, id));
}

export async function deleteAssignment(id: number) {
  const db = await getDb();
  if (!db) throw new Error("Database unavailable");
  await db.delete(portalAssignments).where(eq(portalAssignments.id, id));
}

// ── Resources ─────────────────────────────────────────────────────────────────
export async function listResources() {
  const db = await getDb();
  if (!db) return [];
  return db
    .select()
    .from(portalResources)
    .where(eq(portalResources.active, true))
    .orderBy(asc(portalResources.category), desc(portalResources.createdAt));
}

export async function createResource(input: {
  title: string;
  description?: string | null;
  category?: string;
  url?: string | null;
}) {
  const db = await getDb();
  if (!db) throw new Error("Database unavailable");
  const [res] = await db.insert(portalResources).values({
    title: input.title,
    description: input.description ?? null,
    category: input.category ?? "General",
    url: input.url ?? null,
  });
  return { id: (res as any).insertId };
}

export async function deleteResource(id: number) {
  const db = await getDb();
  if (!db) throw new Error("Database unavailable");
  await db.update(portalResources).set({ active: false }).where(eq(portalResources.id, id));
}

// ── Deliverables ──────────────────────────────────────────────────────────────
export async function listDeliverables(assignmentId?: number) {
  const db = await getDb();
  if (!db) return [];
  if (assignmentId) {
    return db
      .select()
      .from(portalDeliverables)
      .where(eq(portalDeliverables.assignmentId, assignmentId))
      .orderBy(desc(portalDeliverables.createdAt));
  }
  return db.select().from(portalDeliverables).orderBy(desc(portalDeliverables.createdAt));
}

export async function createDeliverable(input: {
  assignmentId?: number | null;
  submitterUsername?: string | null;
  submitterName?: string | null;
  note?: string | null;
  url?: string | null;
}) {
  const db = await getDb();
  if (!db) throw new Error("Database unavailable");
  const [res] = await db.insert(portalDeliverables).values({
    assignmentId: input.assignmentId ?? null,
    submitterUsername: input.submitterUsername ?? null,
    submitterName: input.submitterName ?? null,
    note: input.note ?? null,
    url: input.url ?? null,
  });
  // Mark the assignment as Submitted if linked.
  if (input.assignmentId) {
    await db
      .update(portalAssignments)
      .set({ status: "Submitted" })
      .where(eq(portalAssignments.id, input.assignmentId));
  }
  return { id: (res as any).insertId };
}

// ── Onboarding ────────────────────────────────────────────────────────────────
export async function listOnboarding(username: string) {
  const db = await getDb();
  if (!db) return [];
  return db
    .select()
    .from(portalOnboarding)
    .where(eq(portalOnboarding.username, username))
    .orderBy(asc(portalOnboarding.sortOrder));
}

export async function setOnboardingDone(id: number, username: string, done: boolean) {
  const db = await getDb();
  if (!db) throw new Error("Database unavailable");
  await db
    .update(portalOnboarding)
    .set({ done })
    .where(and(eq(portalOnboarding.id, id), eq(portalOnboarding.username, username)));
}

// ── Sites directory ───────────────────────────────────────────────────────────
export async function listSites() {
  const db = await getDb();
  if (!db) return [];
  return db
    .select()
    .from(portalSites)
    .where(eq(portalSites.active, true))
    .orderBy(asc(portalSites.sortOrder), desc(portalSites.createdAt));
}

export async function createSite(input: {
  name: string;
  kind?: string;
  url?: string | null;
  adminUrl?: string | null;
  description?: string | null;
  client?: string | null;
  status?: "Live" | "In Build" | "Draft" | "Paused" | "Archived";
  stack?: string | null;
  sortOrder?: number;
}) {
  const db = await getDb();
  if (!db) throw new Error("Database unavailable");
  const [res] = await db.insert(portalSites).values({
    name: input.name,
    kind: input.kind ?? "Website",
    url: input.url ?? null,
    adminUrl: input.adminUrl ?? null,
    description: input.description ?? null,
    client: input.client ?? null,
    status: input.status ?? "Live",
    stack: input.stack ?? null,
    sortOrder: input.sortOrder ?? 0,
  });
  return { id: (res as any).insertId };
}

export async function updateSite(
  id: number,
  fields: Partial<{
    name: string;
    kind: string;
    url: string | null;
    adminUrl: string | null;
    description: string | null;
    client: string | null;
    status: "Live" | "In Build" | "Draft" | "Paused" | "Archived";
    stack: string | null;
    sortOrder: number;
  }>,
) {
  const db = await getDb();
  if (!db) throw new Error("Database unavailable");
  await db.update(portalSites).set(fields).where(eq(portalSites.id, id));
}

export async function deleteSite(id: number) {
  const db = await getDb();
  if (!db) throw new Error("Database unavailable");
  await db.update(portalSites).set({ active: false }).where(eq(portalSites.id, id));
}

// ── Team directory ────────────────────────────────────────────────────────────
export async function listTeamDirectory() {
  const db = await getDb();
  if (!db) return [];
  const rows = await db
    .select({
      id: teamUsers.id,
      username: teamUsers.username,
      name: teamUsers.name,
      active: teamUsers.active,
      lastSignedIn: teamUsers.lastSignedIn,
    })
    .from(teamUsers)
    .where(eq(teamUsers.active, true))
    .orderBy(asc(teamUsers.name));
  return rows;
}

// ── Pipeline (CRM) ────────────────────────────────────────────────────────────
export async function listPipeline() {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(crmContacts).orderBy(desc(crmContacts.updatedAt));
}

export async function setPipelineStage(
  id: number,
  stage:
    | "New Lead"
    | "Contacted"
    | "Intake/Scoping"
    | "Build In Progress"
    | "Review"
    | "Live/Active"
    | "Lost/Not Interested",
) {
  const db = await getDb();
  if (!db) throw new Error("Database unavailable");
  await db.update(crmContacts).set({ pipelineStage: stage }).where(eq(crmContacts.id, id));
}


// ── Campaigns ───────────────────────────────────────────────────────────────
export async function listCampaigns() {
  const db = await getDb();
  if (!db) return [];
  return db
    .select()
    .from(portalCampaigns)
    .where(eq(portalCampaigns.active, true))
    .orderBy(asc(portalCampaigns.sortOrder), desc(portalCampaigns.createdAt));
}

export async function getCampaign(id: number) {
  const db = await getDb();
  if (!db) return null;
  const [row] = await db
    .select()
    .from(portalCampaigns)
    .where(eq(portalCampaigns.id, id))
    .limit(1);
  return row ?? null;
}

export async function listCampaignSegments(campaignId: number) {
  const db = await getDb();
  if (!db) return [];
  return db
    .select()
    .from(portalCampaignSegments)
    .where(eq(portalCampaignSegments.campaignId, campaignId))
    .orderBy(asc(portalCampaignSegments.sortOrder), asc(portalCampaignSegments.id));
}

export async function createCampaign(input: {
  name: string;
  tagline?: string | null;
  channel?: string;
  status?: "Active" | "Paused" | "Draft" | "Archived";
  landingUrl?: string | null;
  offer?: string | null;
  videos?: CampaignVideo[] | null;
  scripts?: CampaignScript[] | null;
  notes?: string | null;
}) {
  const db = await getDb();
  if (!db) throw new Error("Database unavailable");
  const [res] = await db.insert(portalCampaigns).values({
    name: input.name,
    tagline: input.tagline ?? null,
    channel: input.channel ?? "TikTok",
    status: input.status ?? "Active",
    landingUrl: input.landingUrl ?? null,
    offer: input.offer ?? null,
    videos: input.videos ?? null,
    scripts: input.scripts ?? null,
    notes: input.notes ?? null,
  });
  return { id: (res as any).insertId };
}

export async function updateCampaign(
  id: number,
  fields: Partial<{
    name: string;
    tagline: string | null;
    channel: string;
    status: "Active" | "Paused" | "Draft" | "Archived";
    landingUrl: string | null;
    offer: string | null;
    videos: CampaignVideo[] | null;
    scripts: CampaignScript[] | null;
    notes: string | null;
    sortOrder: number;
  }>,
) {
  const db = await getDb();
  if (!db) throw new Error("Database unavailable");
  await db.update(portalCampaigns).set(fields).where(eq(portalCampaigns.id, id));
}

export async function deleteCampaign(id: number) {
  const db = await getDb();
  if (!db) throw new Error("Database unavailable");
  await db.update(portalCampaigns).set({ active: false }).where(eq(portalCampaigns.id, id));
}

export async function upsertCampaignSegment(input: {
  id?: number;
  campaignId: number;
  segment: string;
  impressions?: number;
  clicks?: number;
  signups?: number;
  customers?: number;
  revenueCents?: number;
  sortOrder?: number;
}) {
  const db = await getDb();
  if (!db) throw new Error("Database unavailable");
  if (input.id) {
    await db
      .update(portalCampaignSegments)
      .set({
        segment: input.segment,
        impressions: input.impressions ?? 0,
        clicks: input.clicks ?? 0,
        signups: input.signups ?? 0,
        customers: input.customers ?? 0,
        revenueCents: input.revenueCents ?? 0,
        sortOrder: input.sortOrder ?? 0,
      })
      .where(eq(portalCampaignSegments.id, input.id));
    return { id: input.id };
  }
  const [res] = await db.insert(portalCampaignSegments).values({
    campaignId: input.campaignId,
    segment: input.segment,
    impressions: input.impressions ?? 0,
    clicks: input.clicks ?? 0,
    signups: input.signups ?? 0,
    customers: input.customers ?? 0,
    revenueCents: input.revenueCents ?? 0,
    sortOrder: input.sortOrder ?? 0,
  });
  return { id: (res as any).insertId };
}

export async function deleteCampaignSegment(id: number) {
  const db = await getDb();
  if (!db) throw new Error("Database unavailable");
  await db.delete(portalCampaignSegments).where(eq(portalCampaignSegments.id, id));
}

// ── Sales Reps ────────────────────────────────────────────────────────────────
export async function listSalesReps() {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(salesReps).orderBy(asc(salesReps.name));
}

export async function getSalesRep(id: number) {
  const db = await getDb();
  if (!db) return null;
  const [row] = await db.select().from(salesReps).where(eq(salesReps.id, id)).limit(1);
  return row ?? null;
}

export async function getSalesRepByCode(code: string) {
  const db = await getDb();
  if (!db) return null;
  const [row] = await db
    .select()
    .from(salesReps)
    .where(eq(salesReps.referralCode, code))
    .limit(1);
  return row ?? null;
}

export async function createSalesRep(input: {
  name: string;
  email?: string | null;
  referralCode: string;
  teamUsername?: string | null;
  commissionRateBps?: number;
}) {
  const db = await getDb();
  if (!db) throw new Error("Database unavailable");
  const [res] = await db.insert(salesReps).values({
    name: input.name,
    email: input.email ?? null,
    referralCode: input.referralCode,
    teamUsername: input.teamUsername ?? null,
    commissionRateBps: input.commissionRateBps ?? 1000,
  });
  return { id: (res as any).insertId };
}

export async function updateSalesRep(
  id: number,
  fields: Partial<{
    name: string;
    email: string | null;
    teamUsername: string | null;
    commissionRateBps: number;
    active: boolean;
  }>,
) {
  const db = await getDb();
  if (!db) throw new Error("Database unavailable");
  await db.update(salesReps).set(fields).where(eq(salesReps.id, id));
}

// ── Collateral Shares ──────────────────────────────────────────────────────────
type ShareItem = { type: string; label: string; url: string };

export async function listShares(repId?: number) {
  const db = await getDb();
  if (!db) return [];
  if (repId) {
    return db
      .select()
      .from(collateralShares)
      .where(eq(collateralShares.repId, repId))
      .orderBy(desc(collateralShares.createdAt));
  }
  return db.select().from(collateralShares).orderBy(desc(collateralShares.createdAt));
}

export async function getShareByToken(token: string) {
  const db = await getDb();
  if (!db) return null;
  const [row] = await db
    .select()
    .from(collateralShares)
    .where(eq(collateralShares.token, token))
    .limit(1);
  return row ?? null;
}

export async function createShare(input: {
  repId: number;
  repReferralCode: string;
  token: string;
  prospectName?: string | null;
  prospectEmail?: string | null;
  prospectCompany?: string | null;
  title?: string | null;
  message?: string | null;
  campaignId?: number | null;
  items: ShareItem[];
}) {
  const db = await getDb();
  if (!db) throw new Error("Database unavailable");
  const [res] = await db.insert(collateralShares).values({
    repId: input.repId,
    repReferralCode: input.repReferralCode,
    token: input.token,
    prospectName: input.prospectName ?? null,
    prospectEmail: input.prospectEmail ?? null,
    prospectCompany: input.prospectCompany ?? null,
    title: input.title ?? null,
    message: input.message ?? null,
    campaignId: input.campaignId ?? null,
    items: input.items,
  });
  return { id: (res as any).insertId };
}

/** Increment open counter + flip status to 'opened' (unless already converted). */
export async function recordShareOpen(token: string) {
  const db = await getDb();
  if (!db) throw new Error("Database unavailable");
  const share = await getShareByToken(token);
  if (!share) return null;
  await db
    .update(collateralShares)
    .set({
      opens: (share.opens ?? 0) + 1,
      lastOpenedAt: new Date(),
      status: share.status === "converted" ? "converted" : "opened",
    })
    .where(eq(collateralShares.token, token));
  return share;
}

export async function deleteShare(id: number) {
  const db = await getDb();
  if (!db) throw new Error("Database unavailable");
  await db.update(collateralShares).set({ active: false }).where(eq(collateralShares.id, id));
}

/**
 * Attribute a purchase to a rep's share. Idempotent-ish: writing the same
 * revenue twice will overwrite, not double, because we set absolute values.
 * Resolves the share by token first, then falls back to the most recent
 * non-converted share for the prospect email under the given referral code.
 */
export async function attributeShareConversion(input: {
  token?: string | null;
  repReferralCode?: string | null;
  prospectEmail?: string | null;
  revenueCents: number;
}) {
  const db = await getDb();
  if (!db) return null;

  let share: typeof collateralShares.$inferSelect | null = null;
  if (input.token) {
    share = await getShareByToken(input.token);
  }
  if (!share && input.repReferralCode && input.prospectEmail) {
    const rows = await db
      .select()
      .from(collateralShares)
      .where(
        and(
          eq(collateralShares.repReferralCode, input.repReferralCode),
          eq(collateralShares.prospectEmail, input.prospectEmail.toLowerCase()),
        ),
      )
      .orderBy(desc(collateralShares.createdAt))
      .limit(1);
    share = rows[0] ?? null;
  }
  if (!share && input.repReferralCode) {
    // Last resort: most recent share for this rep.
    const rows = await db
      .select()
      .from(collateralShares)
      .where(eq(collateralShares.repReferralCode, input.repReferralCode))
      .orderBy(desc(collateralShares.createdAt))
      .limit(1);
    share = rows[0] ?? null;
  }
  if (!share) return null;

  const rep = await getSalesRepByCode(share.repReferralCode);
  const rateBps = rep?.commissionRateBps ?? 1000;
  const commissionCents = Math.min(
    Math.floor((input.revenueCents * rateBps) / 10_000),
    input.revenueCents,
  );

  await db
    .update(collateralShares)
    .set({
      status: "converted",
      convertedAt: new Date(),
      revenueCents: input.revenueCents,
      commissionCents,
    })
    .where(eq(collateralShares.id, share.id));

  return { shareId: share.id, repReferralCode: share.repReferralCode, commissionCents };
}

/** Aggregate per-rep stats for the Sales Reps dashboard. */
export async function getRepStats() {
  const db = await getDb();
  if (!db) return [];
  const reps = await db.select().from(salesReps).orderBy(asc(salesReps.name));
  const shares = await db.select().from(collateralShares);
  return reps.map((rep) => {
    const mine = shares.filter((s) => s.repId === rep.id && s.active);
    const converted = mine.filter((s) => s.status === "converted");
    return {
      ...rep,
      sharesCount: mine.length,
      opensCount: mine.reduce((sum, s) => sum + (s.opens ?? 0), 0),
      closesCount: converted.length,
      revenueCents: converted.reduce((sum, s) => sum + (s.revenueCents ?? 0), 0),
      commissionCents: converted.reduce((sum, s) => sum + (s.commissionCents ?? 0), 0),
    };
  });
}
