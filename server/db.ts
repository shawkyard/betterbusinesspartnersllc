import { eq, and } from "drizzle-orm";
import { drizzle } from "drizzle-orm/mysql2";
import { InsertUser, users, sites, siteProducts, siteLeads, InsertSite, InsertSiteProduct, InsertSiteLead } from "../drizzle/schema";
import { ENV } from './_core/env';

let _db: ReturnType<typeof drizzle> | null = null;

// Lazily create the drizzle instance so local tooling can run without a DB.
export async function getDb() {
  if (!_db && process.env.DATABASE_URL) {
    try {
      _db = drizzle(process.env.DATABASE_URL);
    } catch (error) {
      console.warn("[Database] Failed to connect:", error);
      _db = null;
    }
  }
  return _db;
}

export async function upsertUser(user: InsertUser): Promise<void> {
  if (!user.openId) {
    throw new Error("User openId is required for upsert");
  }

  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot upsert user: database not available");
    return;
  }

  try {
    const values: InsertUser = {
      openId: user.openId,
    };
    const updateSet: Record<string, unknown> = {};

    const textFields = ["name", "email", "loginMethod"] as const;
    type TextField = (typeof textFields)[number];

    const assignNullable = (field: TextField) => {
      const value = user[field];
      if (value === undefined) return;
      const normalized = value ?? null;
      values[field] = normalized;
      updateSet[field] = normalized;
    };

    textFields.forEach(assignNullable);

    if (user.lastSignedIn !== undefined) {
      values.lastSignedIn = user.lastSignedIn;
      updateSet.lastSignedIn = user.lastSignedIn;
    }
    if (user.role !== undefined) {
      values.role = user.role;
      updateSet.role = user.role;
    } else if (user.openId === ENV.ownerOpenId) {
      values.role = 'admin';
      updateSet.role = 'admin';
    }

    if (!values.lastSignedIn) {
      values.lastSignedIn = new Date();
    }

    if (Object.keys(updateSet).length === 0) {
      updateSet.lastSignedIn = new Date();
    }

    await db.insert(users).values(values).onDuplicateKeyUpdate({
      set: updateSet,
    });
  } catch (error) {
    console.error("[Database] Failed to upsert user:", error);
    throw error;
  }
}

export async function getUserByOpenId(openId: string) {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot get user: database not available");
    return undefined;
  }

  const result = await db.select().from(users).where(eq(users.openId, openId)).limit(1);

  return result.length > 0 ? result[0] : undefined;
}

// ─── Sites ──────────────────────────────────────────────────────────────────────────────────

export async function isSubdomainAvailable(subdomain: string): Promise<boolean> {
  const db = await getDb();
  if (!db) return false;
  const result = await db.select({ id: sites.id }).from(sites).where(eq(sites.subdomain, subdomain)).limit(1);
  return result.length === 0;
}

export async function createSite(data: InsertSite) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  const trialEndsAt = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000);
  await db.insert(sites).values({ ...data, trialEndsAt });
  const result = await db.select().from(sites).where(eq(sites.subdomain, data.subdomain!)).limit(1);
  return result[0];
}

export async function updateSiteHtml(siteId: number, html: string) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  await db.update(sites).set({ siteHtml: html, status: "active" }).where(eq(sites.id, siteId));
}

export async function updateSiteData(siteId: number, data: Partial<{ siteHtml: string; status: "generating" | "active" | "suspended"; logoUrl: string }>) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  await db.update(sites).set(data).where(eq(sites.id, siteId));
}

export async function getSitesByUserId(userId: number) {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(sites).where(eq(sites.userId, userId));
}

export async function getSiteBySubdomain(subdomain: string) {
  const db = await getDb();
  if (!db) return undefined;
  const result = await db.select().from(sites).where(eq(sites.subdomain, subdomain)).limit(1);
  return result.length > 0 ? result[0] : undefined;
}

export async function getSiteById(siteId: number) {
  const db = await getDb();
  if (!db) return undefined;
  const result = await db.select().from(sites).where(eq(sites.id, siteId)).limit(1);
  return result.length > 0 ? result[0] : undefined;
}

// ─── Site Products ────────────────────────────────────────────────────────────────────

export async function activateSiteProduct(data: Omit<InsertSiteProduct, 'trialEndsAt'>) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  const trialEndsAt = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000);
  await db.insert(siteProducts).values({ ...data, trialEndsAt });
}

export async function getProductsBySiteId(siteId: number) {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(siteProducts).where(eq(siteProducts.siteId, siteId));
}

export async function getProductsByUserId(userId: number) {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(siteProducts).where(eq(siteProducts.userId, userId));
}

// ─── Site Leads ─────────────────────────────────────────────────────────────────────────

export async function submitSiteLead(data: InsertSiteLead) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  await db.insert(siteLeads).values(data);
}

export async function getLeadsBySiteId(siteId: number) {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(siteLeads).where(eq(siteLeads.siteId, siteId));
}
