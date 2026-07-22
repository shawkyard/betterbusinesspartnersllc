/**
 * CRM Router — owner-only CRUD for contacts
 * All procedures require admin role.
 */
import { z } from "zod";
import { adminProcedure, router } from "../_core/trpc";
import { getDb } from "../db";
import { crmContacts } from "../../drizzle/schema";
import { eq, desc, like, or } from "drizzle-orm";

const statusEnum = z.enum(["New", "Contacted", "Interested", "Closed", "Not Interested"]);

export const crmRouter = router({
  // ── List / Search ──────────────────────────────────────────────────────────
  list: adminProcedure
    .input(
      z.object({
        search: z.string().optional(),
        status: statusEnum.optional(),
      }).optional()
    )
    .query(async ({ input }) => {
      const db = await getDb();
      if (!db) return [];

      let query = db.select().from(crmContacts);

      // Apply status filter
      if (input?.status) {
        const results = await db
          .select()
          .from(crmContacts)
          .where(eq(crmContacts.status, input.status))
          .orderBy(desc(crmContacts.createdAt));
        // Apply search on top if needed
        if (input?.search) {
          const s = input.search.toLowerCase();
          return results.filter(c =>
            c.name.toLowerCase().includes(s) ||
            (c.email || "").toLowerCase().includes(s) ||
            (c.business || "").toLowerCase().includes(s) ||
            (c.phone || "").toLowerCase().includes(s)
          );
        }
        return results;
      }

      const results = await db
        .select()
        .from(crmContacts)
        .orderBy(desc(crmContacts.createdAt));

      if (input?.search) {
        const s = input.search.toLowerCase();
        return results.filter(c =>
          c.name.toLowerCase().includes(s) ||
          (c.email || "").toLowerCase().includes(s) ||
          (c.business || "").toLowerCase().includes(s) ||
          (c.phone || "").toLowerCase().includes(s)
        );
      }

      return results;
    }),

  // ── Get single contact ─────────────────────────────────────────────────────
  get: adminProcedure
    .input(z.object({ id: z.number() }))
    .query(async ({ input }) => {
      const db = await getDb();
      if (!db) return null;
      const [contact] = await db
        .select()
        .from(crmContacts)
        .where(eq(crmContacts.id, input.id))
        .limit(1);
      return contact ?? null;
    }),

  // ── Create ─────────────────────────────────────────────────────────────────
  create: adminProcedure
    .input(
      z.object({
        name: z.string().min(1).max(255),
        email: z.string().email().max(320).optional().or(z.literal("")),
        phone: z.string().max(32).optional(),
        business: z.string().max(255).optional(),
        industry: z.string().max(128).optional(),
        city: z.string().max(128).optional(),
        status: statusEnum.default("New"),
        source: z.string().max(128).default("manual"),
        notes: z.string().optional(),
      })
    )
    .mutation(async ({ input }) => {
      const db = await getDb();
      if (!db) throw new Error("Database unavailable");

      const [result] = await db.insert(crmContacts).values({
        name: input.name.trim(),
        email: input.email?.trim() || null,
        phone: input.phone?.trim() || null,
        business: input.business?.trim() || null,
        industry: input.industry?.trim() || null,
        city: input.city?.trim() || null,
        status: input.status,
        source: input.source,
        notes: input.notes?.trim() || null,
      });

      return { success: true, id: (result as any).insertId };
    }),

  // ── Update ─────────────────────────────────────────────────────────────────
  update: adminProcedure
    .input(
      z.object({
        id: z.number(),
        name: z.string().min(1).max(255).optional(),
        email: z.string().email().max(320).optional().or(z.literal("")),
        phone: z.string().max(32).optional(),
        business: z.string().max(255).optional(),
        industry: z.string().max(128).optional(),
        city: z.string().max(128).optional(),
        status: statusEnum.optional(),
        source: z.string().max(128).optional(),
        notes: z.string().optional(),
        lastContactedAt: z.date().optional(),
      })
    )
    .mutation(async ({ input }) => {
      const db = await getDb();
      if (!db) throw new Error("Database unavailable");

      const { id, ...fields } = input;
      const updateData: Record<string, unknown> = {};
      if (fields.name !== undefined) updateData.name = fields.name.trim();
      if (fields.email !== undefined) updateData.email = fields.email?.trim() || null;
      if (fields.phone !== undefined) updateData.phone = fields.phone?.trim() || null;
      if (fields.business !== undefined) updateData.business = fields.business?.trim() || null;
      if (fields.industry !== undefined) updateData.industry = fields.industry?.trim() || null;
      if (fields.city !== undefined) updateData.city = fields.city?.trim() || null;
      if (fields.status !== undefined) updateData.status = fields.status;
      if (fields.source !== undefined) updateData.source = fields.source;
      if (fields.notes !== undefined) updateData.notes = fields.notes?.trim() || null;
      if (fields.lastContactedAt !== undefined) updateData.lastContactedAt = fields.lastContactedAt;

      await db.update(crmContacts).set(updateData).where(eq(crmContacts.id, id));
      return { success: true };
    }),

  // ── Delete ─────────────────────────────────────────────────────────────────
  delete: adminProcedure
    .input(z.object({ id: z.number() }))
    .mutation(async ({ input }) => {
      const db = await getDb();
      if (!db) throw new Error("Database unavailable");
      await db.delete(crmContacts).where(eq(crmContacts.id, input.id));
      return { success: true };
    }),

  // ── Stats ──────────────────────────────────────────────────────────────────
  stats: adminProcedure.query(async () => {
    const db = await getDb();
    if (!db) return { total: 0, byStatus: {} };
    const all = await db.select({ status: crmContacts.status }).from(crmContacts);
    const byStatus: Record<string, number> = {};
    for (const row of all) {
      byStatus[row.status] = (byStatus[row.status] || 0) + 1;
    }
    return { total: all.length, byStatus };
  }),
});
