/**
 * pageBriefs router — captures the homepage "Pick Your 20 Pages" submissions.
 *
 * When a visitor uses the interactive pick list on the homepage and clicks
 * "Get My 20 Pages — $495", their 10 sales-audience picks + 10 standard page
 * picks + contact info are saved here so we have the full brief on file BEFORE
 * the discovery call, and the owner is notified immediately.
 */
import { z } from "zod";
import { publicProcedure, protectedProcedure, router } from "../_core/trpc";
import { getDb } from "../db";
import { pageBriefs } from "../../drizzle/schema";
import { notifyOwner } from "../_core/notification";
import { desc, eq } from "drizzle-orm";

const PageBriefInput = z.object({
  email: z.string().email().optional(),
  name: z.string().max(255).optional(),
  phone: z.string().max(32).optional(),
  businessName: z.string().max(255).optional(),
  industry: z.string().max(128).optional(),
  // Up to 10 each. Trim empty strings.
  salesAudiences: z.array(z.string().min(1).max(255)).max(10),
  standardPages: z.array(z.string().min(1).max(128)).max(10),
  notes: z.string().max(2000).optional(),
});

export const pageBriefsRouter = router({
  /**
   * Submit a pick-list brief from the homepage. Public — no auth needed.
   * Owner gets a notification with the full brief so they can prep before
   * the call.
   */
  submit: publicProcedure
    .input(PageBriefInput)
    .mutation(async ({ input }) => {
      const sales = input.salesAudiences.filter(s => s.trim().length > 0).slice(0, 10);
      const standard = input.standardPages.filter(s => s.trim().length > 0).slice(0, 10);

      const db = await getDb();
      if (!db) throw new Error("DB unavailable");
      const [result] = await db.insert(pageBriefs).values({
        email: input.email ?? null,
        name: input.name ?? null,
        phone: input.phone ?? null,
        businessName: input.businessName ?? null,
        industry: input.industry ?? null,
        salesAudiences: JSON.stringify(sales),
        standardPages: JSON.stringify(standard),
        notes: input.notes ?? null,
      }).$returningId();

      const briefId = result?.id;

      // Notify the owner — Alma gets the full brief on file before the call.
      await notifyOwner({
        title: `New 20-page brief from ${input.businessName || input.name || input.email || "Anonymous"}`,
        content: [
          `Brief #${briefId}`,
          `Name: ${input.name || "—"}`,
          `Email: ${input.email || "—"}`,
          `Phone: ${input.phone || "—"}`,
          `Business: ${input.businessName || "—"}`,
          `Industry: ${input.industry || "—"}`,
          ``,
          `Sales pages (${sales.length}/10):`,
          ...sales.map((s, i) => `  ${i + 1}. ${s}`),
          ``,
          `Standard pages (${standard.length}/10):`,
          ...standard.map((s, i) => `  ${i + 1}. ${s}`),
          ``,
          input.notes ? `Notes: ${input.notes}` : "",
        ].filter(Boolean).join("\n"),
      });

      return { success: true, briefId };
    }),

  /** Admin-only list of every brief submitted, newest first. */
  listAll: protectedProcedure.query(async ({ ctx }) => {
    if (ctx.user.role !== "admin") return [];
    const db = await getDb();
    if (!db) return [];
    const rows = await db.select().from(pageBriefs).orderBy(desc(pageBriefs.createdAt)).limit(200);
    return rows.map((r: typeof pageBriefs.$inferSelect) => ({
      ...r,
      salesAudiences: safeParse(r.salesAudiences),
      standardPages: safeParse(r.standardPages),
    }));
  }),

  /** Look up a single brief — used after Stripe checkout to attach session id. */
  attachStripeSession: publicProcedure
    .input(z.object({ briefId: z.number().int().positive(), stripeSessionId: z.string().max(255) }))
    .mutation(async ({ input }) => {
      const db = await getDb();
      if (!db) throw new Error("DB unavailable");
      await db.update(pageBriefs)
        .set({ stripeSessionId: input.stripeSessionId, status: "paid" })
        .where(eq(pageBriefs.id, input.briefId));
      return { success: true };
    }),
});

function safeParse(s: string | null): string[] {
  if (!s) return [];
  try { const v = JSON.parse(s); return Array.isArray(v) ? v : []; } catch { return []; }
}
