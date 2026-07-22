import { z } from "zod";
import { getDb } from "../db";
import { bookSignups } from "../../drizzle/schema";
import { publicProcedure, router } from "../_core/trpc";
import { notifyOwner } from "../_core/notification";
import { eq } from "drizzle-orm";

export const bookSignupRouter = router({
  /**
   * Subscribe an email to receive the book when it's ready.
   * Returns success:true on new signup, alreadySubscribed:true if duplicate.
   */
  subscribe: publicProcedure
    .input(
      z.object({
        email: z.string().email("Please enter a valid email address"),
        name: z.string().max(255).optional(),
      })
    )
    .mutation(async ({ input }) => {
      const db = await getDb();
      if (!db) throw new Error("Database unavailable");

      // Check for duplicate
      const existing = await db
        .select({ id: bookSignups.id })
        .from(bookSignups)
        .where(eq(bookSignups.email, input.email.toLowerCase().trim()))
        .limit(1);

      if (existing.length > 0) {
        return { success: true, alreadySubscribed: true };
      }

      await db.insert(bookSignups).values({
        email: input.email.toLowerCase().trim(),
        name: input.name?.trim() || null,
      });

      // Notify owner
      await notifyOwner({
        title: "📚 New Book Signup",
        content: `${input.name ? `**${input.name}** (` : ""}${input.email}${input.name ? ")" : ""} signed up to receive the secrets book.\n\nForward to: sales@wastachgroiai.com`,
      }).catch(() => {}); // non-blocking

      return { success: true, alreadySubscribed: false };
    }),
});
