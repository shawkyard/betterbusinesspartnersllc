/**
 * Notifications router
 * - Public: list active notifications (for the bell icon)
 * - Protected admin: create, toggle, delete notifications
 */
import { z } from "zod";
import { eq, desc } from "drizzle-orm";
import { getDb } from "../db";
import { siteNotifications } from "../../drizzle/schema";
import { publicProcedure, protectedProcedure, router } from "../_core/trpc";
import { TRPCError } from "@trpc/server";

export const notificationsRouter = router({
  // ── Public: get all active notifications ──────────────────────────────────
  list: publicProcedure.query(async () => {
    const db = await getDb();
    if (!db) return [];
    return db
      .select()
      .from(siteNotifications)
      .where(eq(siteNotifications.active, 1))
      .orderBy(desc(siteNotifications.createdAt))
      .limit(20);
  }),

  // ── Admin: get all notifications (including inactive) ─────────────────────
  listAll: protectedProcedure.query(async ({ ctx }) => {
    if (ctx.user.role !== "admin") throw new TRPCError({ code: "FORBIDDEN" });
    const db = await getDb();
    if (!db) return [];
    return db
      .select()
      .from(siteNotifications)
      .orderBy(desc(siteNotifications.createdAt));
  }),

  // ── Admin: create a notification ──────────────────────────────────────────
  create: protectedProcedure
    .input(
      z.object({
        title: z.string().min(1).max(255),
        message: z.string().min(1),
        type: z.enum(["info", "promo", "alert", "update"]).default("info"),
        link: z.string().max(512).optional(),
        linkLabel: z.string().max(128).optional(),
      })
    )
    .mutation(async ({ ctx, input }) => {
      if (ctx.user.role !== "admin") throw new TRPCError({ code: "FORBIDDEN" });
      const db = await getDb();
      if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR" });
      const [result] = await db.insert(siteNotifications).values({
        title: input.title,
        message: input.message,
        type: input.type,
        link: input.link ?? null,
        linkLabel: input.linkLabel ?? null,
        active: 1,
      });
      return { id: (result as any).insertId };
    }),

  // ── Admin: toggle active/inactive ─────────────────────────────────────────
  toggle: protectedProcedure
    .input(z.object({ id: z.number(), active: z.number().min(0).max(1) }))
    .mutation(async ({ ctx, input }) => {
      if (ctx.user.role !== "admin") throw new TRPCError({ code: "FORBIDDEN" });
      const db = await getDb();
      if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR" });
      await db
        .update(siteNotifications)
        .set({ active: input.active })
        .where(eq(siteNotifications.id, input.id));
      return { success: true };
    }),

  // ── Admin: delete a notification ──────────────────────────────────────────
  delete: protectedProcedure
    .input(z.object({ id: z.number() }))
    .mutation(async ({ ctx, input }) => {
      if (ctx.user.role !== "admin") throw new TRPCError({ code: "FORBIDDEN" });
      const db = await getDb();
      if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR" });
      await db
        .delete(siteNotifications)
        .where(eq(siteNotifications.id, input.id));
      return { success: true };
    }),
});
