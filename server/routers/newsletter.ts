import { z } from "zod";
import { publicProcedure, router } from "../_core/trpc";
import { getDb } from "../db";
import { newsletterSubscribers } from "../../drizzle/schema";
import { eq } from "drizzle-orm";
import { notifyOwner } from "../_core/notification";

export const newsletterRouter = router({
  subscribe: publicProcedure
    .input(
      z.object({
        name: z.string().max(255).optional(),
        email: z.string().email("Please enter a valid email address").max(320),
        source: z.enum(["popup", "chamber", "industry", "footer"]).default("popup"),
      })
    )
    .mutation(async ({ input }) => {
      const db = await getDb();
      if (!db) throw new Error("Database unavailable");

      // Check for duplicate
      const existing = await db
        .select({ id: newsletterSubscribers.id })
        .from(newsletterSubscribers)
        .where(eq(newsletterSubscribers.email, input.email.toLowerCase().trim()))
        .limit(1);

      if (existing.length > 0) {
        return { success: true, alreadySubscribed: true };
      }

      // Save new subscriber
      await db.insert(newsletterSubscribers).values({
        name: input.name?.trim() || null,
        email: input.email.toLowerCase().trim(),
        source: input.source,
      });

      // Notify owner
      await notifyOwner({
        title: "📧 New Newsletter Subscriber",
        content: `**Name:** ${input.name || "Not provided"}\n**Email:** ${input.email}\n**Source:** ${input.source}`,
      });

      return { success: true, alreadySubscribed: false };
    }),

  // Get all subscribers
  getAll: publicProcedure.query(async () => {
    const db = await getDb();
    if (!db) return [];
    const subs = await db
      .select()
      .from(newsletterSubscribers)
      .orderBy(newsletterSubscribers.createdAt);
    return subs;
  }),
});
