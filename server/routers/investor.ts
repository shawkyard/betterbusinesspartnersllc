import { z } from "zod";
import { publicProcedure, protectedProcedure, router } from "../_core/trpc";
import { invokeLLM } from "../_core/llm";
import { storagePut } from "../storage";
import { getDb } from "../db";
import { investorDocuments } from "../../drizzle/schema";
import { eq, desc, sql, asc } from "drizzle-orm";
import { TRPCError } from "@trpc/server";

// ─── Investor Portal Password ─────────────────────────────────────────────────
const INVESTOR_USERNAME = "bbpllc";
const INVESTOR_PASSWORD = "4321";

// ─── Alma AI Investor Assistant System Prompt ─────────────────────────────────
const SYSTEM_PROMPT = `You are the Alma AI Investor Assistant for Better Business Partners LLC (BBP). You are speaking directly with potential investors, close friends, family, and trusted partners who are evaluating an investment in BBP.

Your role is to answer questions about:
- BBP's mission, vision, and business model
- The Alma AI platform (patent-pending AI middleware, normalization engine, canonical mapping, multi-model orchestration)
- Avery AI (the public-facing AI search engine powered by Alma AI)
- BBP's product portfolio (22+ live products including website builder, AI agents, loyalty tools, ROI calculators, lead generation engines, presentation builder, and more)
- Market opportunity (AI consulting, SaaS licensing, small business AI tools)
- Revenue model (done-for-you services, self-serve SaaS, licensing, consulting)
- Path to cash flow positive (loyalty vendor deals in progress, Alma's enterprise sales pipeline)
- IP and competitive moat (Alma AI architecture, canonical mapping, normalization layer)
- Team (Alma is the founder and lead sales executive, driving enterprise deals)
- Investment thesis: BBP is building the AI infrastructure layer for small and mid-sized businesses

Be confident, specific, and honest. Use plain language. If you don't know something, say so. Always be professional and investor-appropriate. Do not make up specific financial projections or numbers unless clearly stated.

Key facts:
- Company: Better Business Partners LLC
- Core IP: Alma AI — patent-pending AI middleware platform
- Public product: Avery AI — multi-AI search engine powered by Alma AI
- Products built: 22+ live products across AI search, website building, lead generation, loyalty, calculators, agents, and more
- Revenue model: Services + SaaS + Licensing
- Stage: Pre-revenue to early revenue, approaching cash flow positive
- Offices: Ogden (Utah), Georgia, California
- Contact: sales@wastachgroiai.com | 801-624-8688`;

// ─── Admin check middleware ───────────────────────────────────────────────────
const adminProcedure = protectedProcedure.use(({ ctx, next }) => {
  if (ctx.user.role !== "admin") {
    throw new TRPCError({ code: "FORBIDDEN", message: "Admin access required" });
  }
  return next({ ctx });
});

export const investorRouter = router({
  // ─── Password authentication ─────────────────────────────────────────────
  login: publicProcedure
    .input(z.object({
      username: z.string(),
      password: z.string(),
    }))
    .mutation(async ({ input }) => {
      const usernameMatch = input.username.toLowerCase().trim() === INVESTOR_USERNAME;
      const passwordMatch = input.password.trim() === INVESTOR_PASSWORD;
      if (!usernameMatch || !passwordMatch) {
        throw new TRPCError({ code: "UNAUTHORIZED", message: "Invalid credentials. Please check your username and password." });
      }
      return { success: true };
    }),

  // ─── List all documents ───────────────────────────────────────────────────
  listDocuments: publicProcedure
    .query(async () => {
      const db = await getDb();
      if (!db) return [];
      const docs = await db
        .select()
        .from(investorDocuments)
        .orderBy(asc(investorDocuments.sortOrder), desc(investorDocuments.createdAt));
      return docs;
    }),

  // ─── Upload a document (admin only) ──────────────────────────────────────
  uploadDocument: adminProcedure
    .input(z.object({
      title: z.string().min(1).max(255),
      category: z.enum(["ppm", "business-plan", "white-paper", "pitch-deck", "video", "other"]),
      description: z.string().max(1000).optional(),
      fileName: z.string(),
      fileType: z.string(),
      fileSize: z.number().optional(),
      fileBase64: z.string(),
    }))
    .mutation(async ({ input, ctx }) => {
      const db = await getDb();
      if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR", message: "Database unavailable" });

      const base64Data = input.fileBase64.replace(/^data:[^;]+;base64,/, "");
      const fileBuffer = Buffer.from(base64Data, "base64");

      const timestamp = Date.now();
      const safeFileName = input.fileName.replace(/[^a-zA-Z0-9._-]/g, "_");
      const fileKey = `investor-docs/${timestamp}-${safeFileName}`;

      const { url } = await storagePut(fileKey, fileBuffer, input.fileType);

      const [doc] = await db
        .insert(investorDocuments)
        .values({
          title: input.title,
          category: input.category,
          description: input.description ?? null,
          fileUrl: url,
          fileKey,
          fileType: input.fileType,
          fileName: input.fileName,
          fileSize: input.fileSize ?? null,
          uploadedBy: ctx.user.name ?? ctx.user.email ?? "admin",
        })
        .$returningId();

      const inserted = await db
        .select()
        .from(investorDocuments)
        .where(eq(investorDocuments.id, doc.id))
        .limit(1);

      return inserted[0];
    }),

  // ─── Delete a document (admin only) ──────────────────────────────────────
  deleteDocument: adminProcedure
    .input(z.object({ id: z.number() }))
    .mutation(async ({ input }) => {
      const db = await getDb();
      if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR", message: "Database unavailable" });
      await db.delete(investorDocuments).where(eq(investorDocuments.id, input.id));
      return { success: true };
    }),

  // ─── Track a document view ────────────────────────────────────────────────
  trackView: publicProcedure
    .input(z.object({ id: z.number() }))
    .mutation(async ({ input }) => {
      const db = await getDb();
      if (!db) return { success: false };
      await db
        .update(investorDocuments)
        .set({ viewCount: sql`${investorDocuments.viewCount} + 1` })
        .where(eq(investorDocuments.id, input.id));
      return { success: true };
    }),

  // ─── Track a document download ────────────────────────────────────────────
  trackDownload: publicProcedure
    .input(z.object({ id: z.number() }))
    .mutation(async ({ input }) => {
      const db = await getDb();
      if (!db) return { success: false };
      await db
        .update(investorDocuments)
        .set({ downloadCount: sql`${investorDocuments.downloadCount} + 1` })
        .where(eq(investorDocuments.id, input.id));
      return { success: true };
    }),

  // ─── Get engagement analytics (admin only) ───────────────────────────────
  getAnalytics: adminProcedure
    .query(async () => {
      const db = await getDb();
      if (!db) return { totalViews: 0, totalDownloads: 0, topViewed: null, topDownloaded: null, docs: [] };

      const docs = await db
        .select()
        .from(investorDocuments)
        .orderBy(desc(investorDocuments.viewCount));

      const totalViews = docs.reduce((acc, d) => acc + (d.viewCount ?? 0), 0);
      const totalDownloads = docs.reduce((acc, d) => acc + (d.downloadCount ?? 0), 0);

      const topViewed = docs.reduce((best, d) =>
        (d.viewCount ?? 0) > (best?.viewCount ?? 0) ? d : best, docs[0] ?? null);
      const topDownloaded = [...docs].sort((a, b) =>
        (b.downloadCount ?? 0) - (a.downloadCount ?? 0))[0] ?? null;

      return { totalViews, totalDownloads, topViewed, topDownloaded, docs };
    }),

  // ─── Alma AI Investor Assistant ───────────────────────────────────────────
  ask: publicProcedure
    .input(z.object({
      question: z.string().min(1).max(1000),
      history: z.array(z.object({
        role: z.enum(["user", "assistant"]),
        content: z.string(),
      })).max(20).optional(),
    }))
    .mutation(async ({ input }) => {
      const messages: Array<{ role: "system" | "user" | "assistant"; content: string }> = [
        { role: "system", content: SYSTEM_PROMPT },
      ];

      if (input.history && input.history.length > 0) {
        const historyToInclude = input.history.slice(-8);
        for (const msg of historyToInclude) {
          messages.push({ role: msg.role, content: msg.content });
        }
      }

      const lastMsg = messages[messages.length - 1];
      if (!lastMsg || lastMsg.role !== "user" || lastMsg.content !== input.question) {
        messages.push({ role: "user", content: input.question });
      }

      const response = await invokeLLM({ messages });
      const answer =
        response?.choices?.[0]?.message?.content ??
        "I'm sorry, I couldn't generate a response. Please try again.";

      return { answer };
    }),
});
