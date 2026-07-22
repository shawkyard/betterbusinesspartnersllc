import { and, desc, eq, like, or, sql } from "drizzle-orm";
import { getDb } from "../db";
import {
  tiktokCampaigns,
  InsertTiktokCampaign,
  TiktokCampaign,
} from "../../drizzle/schema";

/**
 * Normalize an arbitrary string into a URL-safe campaign slug.
 * Lowercase, hyphen-delimited, alphanumerics + hyphens only.
 * Labelling convention is {industry}-{NN}, e.g. "plumbing-01".
 */
export function normalizeCampaignSlug(raw: string): string {
  return raw
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 96);
}

export async function getCampaignBySlug(
  slug: string
): Promise<TiktokCampaign | null> {
  const db = await getDb();
  if (!db) return null;
  const rows = await db
    .select()
    .from(tiktokCampaigns)
    .where(eq(tiktokCampaigns.slug, slug))
    .limit(1);
  return rows[0] ?? null;
}

export async function listCampaigns(opts?: {
  search?: string;
  activeOnly?: boolean;
  limit?: number;
  offset?: number;
}): Promise<{ items: TiktokCampaign[]; total: number }> {
  const db = await getDb();
  if (!db) return { items: [], total: 0 };

  const conditions = [];
  if (opts?.search) {
    const term = `%${opts.search}%`;
    conditions.push(
      or(
        like(tiktokCampaigns.slug, term),
        like(tiktokCampaigns.title, term),
        like(tiktokCampaigns.industry, term)
      )
    );
  }
  if (opts?.activeOnly) {
    conditions.push(eq(tiktokCampaigns.active, true));
  }
  const where = conditions.length ? and(...conditions) : undefined;

  const limit = opts?.limit ?? 200;
  const offset = opts?.offset ?? 0;

  const items = await db
    .select()
    .from(tiktokCampaigns)
    .where(where)
    .orderBy(desc(tiktokCampaigns.createdAt))
    .limit(limit)
    .offset(offset);

  const countRows = await db
    .select({ count: sql<number>`count(*)` })
    .from(tiktokCampaigns)
    .where(where);
  const total = Number(countRows[0]?.count ?? 0);

  return { items, total };
}

export async function createCampaign(
  input: Omit<InsertTiktokCampaign, "slug"> & { slug: string }
): Promise<TiktokCampaign | null> {
  const db = await getDb();
  if (!db) return null;
  const slug = normalizeCampaignSlug(input.slug);
  await db.insert(tiktokCampaigns).values({ ...input, slug });
  return getCampaignBySlug(slug);
}

export async function updateCampaign(
  id: number,
  patch: Partial<
    Pick<
      InsertTiktokCampaign,
      "title" | "industry" | "videoUrl" | "landingPath" | "active"
    >
  >
): Promise<TiktokCampaign | null> {
  const db = await getDb();
  if (!db) return null;
  await db.update(tiktokCampaigns).set(patch).where(eq(tiktokCampaigns.id, id));
  const rows = await db
    .select()
    .from(tiktokCampaigns)
    .where(eq(tiktokCampaigns.id, id))
    .limit(1);
  return rows[0] ?? null;
}

/** Atomically bump the click counter (fire-and-forget from the redirect route). */
export async function incrementClick(slug: string): Promise<void> {
  const db = await getDb();
  if (!db) return;
  await db
    .update(tiktokCampaigns)
    .set({ clicks: sql`${tiktokCampaigns.clicks} + 1` })
    .where(eq(tiktokCampaigns.slug, slug));
}

/** Atomically bump the download counter. */
export async function incrementDownload(slug: string): Promise<void> {
  const db = await getDb();
  if (!db) return;
  await db
    .update(tiktokCampaigns)
    .set({ downloads: sql`${tiktokCampaigns.downloads} + 1` })
    .where(eq(tiktokCampaigns.slug, slug));
}
