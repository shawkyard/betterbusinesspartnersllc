import { z } from "zod";
import { protectedProcedure, publicProcedure, router } from "../_core/trpc";
import { getDb } from "../db";
import { socialMediaPosts, socialMediaAnalytics, socialMediaLeads } from "../../drizzle/schema";
import { eq, and, desc } from "drizzle-orm";

export const socialRouter = router({
  // Create a new social media post
  createPost: protectedProcedure
    .input(
      z.object({
        platform: z.enum(["linkedin", "facebook", "instagram", "tiktok"]),
        content: z.string().min(1).max(5000),
        imageUrl: z.string().optional(),
        videoUrl: z.string().optional(),
        scheduledAt: z.date().optional(),
      })
    )
    .mutation(async ({ ctx, input }) => {
      const db = await getDb();
      if (!db) throw new Error("Database not available");

      const post = await db.insert(socialMediaPosts).values({
        userId: ctx.user.id,
        platform: input.platform,
        content: input.content,
        imageUrl: input.imageUrl,
        videoUrl: input.videoUrl,
        scheduledAt: input.scheduledAt,
        status: input.scheduledAt ? "scheduled" : "draft",
      });
      return post;
    }),

  // Get all posts for the current user
  getMyPosts: protectedProcedure
    .input(
      z.object({
        platform: z.enum(["linkedin", "facebook", "instagram", "tiktok"]).optional(),
        status: z.enum(["draft", "scheduled", "published", "failed"]).optional(),
        limit: z.number().default(20),
        offset: z.number().default(0),
      })
    )
    .query(async ({ ctx, input }) => {
      const db = await getDb();
      if (!db) throw new Error("Database not available");

      const conditions = [eq(socialMediaPosts.userId, ctx.user.id)];
      if (input.platform) {
        conditions.push(eq(socialMediaPosts.platform, input.platform));
      }
      if (input.status) {
        conditions.push(eq(socialMediaPosts.status, input.status));
      }

      const query = db
        .select()
        .from(socialMediaPosts)
        .where(and(...conditions));

      const posts = await query
        .orderBy(desc(socialMediaPosts.createdAt))
        .limit(input.limit)
        .offset(input.offset);

      return posts;
    }),

  // Update a post (draft or scheduled only)
  updatePost: protectedProcedure
    .input(
      z.object({
        postId: z.number(),
        content: z.string().optional(),
        imageUrl: z.string().optional(),
        videoUrl: z.string().optional(),
        scheduledAt: z.date().optional(),
      })
    )
    .mutation(async ({ ctx, input }) => {
      const db = await getDb();
      if (!db) throw new Error("Database not available");

      // Verify ownership
      const post = await db
        .select()
        .from(socialMediaPosts)
        .where(
          and(
            eq(socialMediaPosts.id, input.postId),
            eq(socialMediaPosts.userId, ctx.user.id)
          )
        )
        .limit(1);

      if (!post.length) {
        throw new Error("Post not found or unauthorized");
      }

      const updated = await db
        .update(socialMediaPosts)
        .set({
          content: input.content,
          imageUrl: input.imageUrl,
          videoUrl: input.videoUrl,
          scheduledAt: input.scheduledAt,
        })
        .where(eq(socialMediaPosts.id, input.postId));

      return updated;
    }),

  // Delete a post (draft or scheduled only)
  deletePost: protectedProcedure
    .input(z.object({ postId: z.number() }))
    .mutation(async ({ ctx, input }) => {
      const db = await getDb();
      if (!db) throw new Error("Database not available");

      // Verify ownership
      const post = await db
        .select()
        .from(socialMediaPosts)
        .where(
          and(
            eq(socialMediaPosts.id, input.postId),
            eq(socialMediaPosts.userId, ctx.user.id)
          )
        )
        .limit(1);

      if (!post.length) {
        throw new Error("Post not found or unauthorized");
      }

      await db
        .delete(socialMediaPosts)
        .where(eq(socialMediaPosts.id, input.postId));

      return { success: true };
    }),

  // Get analytics for a specific post
  getPostAnalytics: protectedProcedure
    .input(z.object({ postId: z.number() }))
    .query(async ({ input }) => {
      const db = await getDb();
      if (!db) throw new Error("Database not available");

      const analytics = await db
        .select()
        .from(socialMediaAnalytics)
        .where(eq(socialMediaAnalytics.postId, input.postId))
        .limit(1);

      return analytics[0] || null;
    }),

  // Capture a lead from social media form
  captureLead: publicProcedure
    .input(
      z.object({
        userId: z.number(),
        name: z.string().min(1),
        email: z.string().email(),
        phone: z.string().optional(),
        message: z.string().optional(),
        platform: z.enum(["linkedin", "facebook", "instagram", "tiktok"]),
        source: z.string().optional(),
      })
    )
    .mutation(async ({ input }) => {
      const db = await getDb();
      if (!db) throw new Error("Database not available");

      const lead = await db.insert(socialMediaLeads).values({
        userId: input.userId,
        name: input.name,
        email: input.email,
        phone: input.phone,
        message: input.message,
        platform: input.platform,
        source: input.source,
      });

      return lead;
    }),

  // Get leads captured from social media
  getMyLeads: protectedProcedure
    .input(
      z.object({
        platform: z.enum(["linkedin", "facebook", "instagram", "tiktok"]).optional(),
        status: z.enum(["new", "contacted", "qualified", "closed"]).optional(),
        limit: z.number().default(50),
        offset: z.number().default(0),
      })
    )
    .query(async ({ ctx, input }) => {
      const db = await getDb();
      if (!db) throw new Error("Database not available");

      const conditions = [eq(socialMediaLeads.userId, ctx.user.id)];
      if (input.platform) {
        conditions.push(eq(socialMediaLeads.platform, input.platform));
      }
      if (input.status) {
        conditions.push(eq(socialMediaLeads.status, input.status));
      }

      const query = db
        .select()
        .from(socialMediaLeads)
        .where(and(...conditions));

      const leads = await query
        .orderBy(desc(socialMediaLeads.createdAt))
        .limit(input.limit)
        .offset(input.offset);

      return leads;
    }),

  // Update lead status
  updateLeadStatus: protectedProcedure
    .input(
      z.object({
        leadId: z.number(),
        status: z.enum(["new", "contacted", "qualified", "closed"]),
      })
    )
    .mutation(async ({ ctx, input }) => {
      const db = await getDb();
      if (!db) throw new Error("Database not available");

      // Verify ownership
      const lead = await db
        .select()
        .from(socialMediaLeads)
        .where(
          and(
            eq(socialMediaLeads.id, input.leadId),
            eq(socialMediaLeads.userId, ctx.user.id)
          )
        )
        .limit(1);

      if (!lead.length) {
        throw new Error("Lead not found or unauthorized");
      }

      await db
        .update(socialMediaLeads)
        .set({ status: input.status })
        .where(eq(socialMediaLeads.id, input.leadId));

      return { success: true };
    }),
});
