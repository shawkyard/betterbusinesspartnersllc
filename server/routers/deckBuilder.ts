import { z } from "zod";
import { eq, desc, and } from "drizzle-orm";
import { getDb } from "../db";
import { presentations } from "../../drizzle/schema";
import { publicProcedure, protectedProcedure, router } from "../_core/trpc";

const GAMMA_API_KEY = process.env.GAMMA_API_KEY || "";
const GAMMA_BASE_URL = "https://public-api.gamma.app/v1.0";

// BBP custom theme mapping — maps our friendly theme names to Gamma theme IDs
export const BBP_THEMES = [
  { id: "blue-steel", name: "Executive Blue", description: "Dark navy, steel blue — boardroom authority", category: "business" },
  { id: "coal", name: "Midnight Dark", description: "Pure dark, high contrast — premium tech feel", category: "business" },
  { id: "consultant", name: "Consultant Pro", description: "Clean professional, subtle tones — consulting & advisory", category: "business" },
  { id: "gold-leaf", name: "Gold Prestige", description: "Gold accents, dark base — luxury & enterprise", category: "premium" },
  { id: "aurum", name: "Aurum Gold", description: "Warm gold, sophisticated — finance & investment", category: "premium" },
  { id: "founder", name: "Founder Dark", description: "Bold, modern dark — startups & tech founders", category: "tech" },
  { id: "electric", name: "Electric Tech", description: "Vibrant electric colors — innovation & SaaS", category: "tech" },
  { id: "borealis", name: "Borealis", description: "Deep space aurora — AI & futuristic tech", category: "tech" },
  { id: "atmosphere", name: "Atmosphere", description: "Soft gradients, airy — healthcare & wellness", category: "professional" },
  { id: "breeze", name: "Breeze Clean", description: "Light, minimal, fresh — modern business", category: "professional" },
  { id: "finesse", name: "Finesse", description: "Elegant, refined — real estate & luxury services", category: "premium" },
  { id: "dawn", name: "Dawn", description: "Warm sunrise tones — hospitality & lifestyle", category: "creative" },
  { id: "coral-glow", name: "Coral Energy", description: "Warm coral, energetic — marketing & sales", category: "creative" },
  { id: "gleam", name: "Gleam", description: "Bright, optimistic — retail & consumer brands", category: "creative" },
  { id: "dune", name: "Desert Sand", description: "Earthy, grounded — construction & real estate", category: "professional" },
  { id: "ash", name: "Ash Minimal", description: "Black & white, geometric — law & finance", category: "business" },
];

async function gammaFetch(path: string, options: RequestInit = {}) {
  const res = await fetch(`${GAMMA_BASE_URL}${path}`, {
    ...options,
    headers: {
      "X-API-KEY": GAMMA_API_KEY,
      "Content-Type": "application/json",
      ...(options.headers || {}),
    },
  });
  const data = await res.json();
  if (!res.ok) {
    throw new Error(data.message || `Gamma API error: ${res.status}`);
  }
  return data;
}

export const deckBuilderRouter = router({
  // Get available themes
  getThemes: publicProcedure.query(() => {
    return BBP_THEMES;
  }),

  // Create a new presentation (starts async generation)
  create: publicProcedure
    .input(z.object({
      topic: z.string().min(3).max(2000),
      themeId: z.string(),
      format: z.enum(["presentation", "document"]).default("presentation"),
      exportFormat: z.enum(["pptx", "pdf"]).default("pptx"),
      title: z.string().optional(),
    }))
    .mutation(async ({ input, ctx }) => {
      const userId = (ctx as any).user?.id ?? null;
      const themeName = BBP_THEMES.find(t => t.id === input.themeId)?.name ?? input.themeId;
      const title = input.title || input.topic.slice(0, 80);

      // Create DB record first
      const [record] = await (await getDb())!.insert(presentations).values({
        userId,
        title,
        topic: input.topic,
        format: input.format,
        themeId: input.themeId,
        themeName,
        exportFormat: input.exportFormat,
        status: "generating",
        tier: "free",
      });

      const presentationId = (record as any).insertId as number;

      // Fire off Gamma generation (async — we poll separately)
      try {
        const gammaRes = await gammaFetch("/generations", {
          method: "POST",
          body: JSON.stringify({
            inputText: input.topic,
            format: input.format,
            themeId: input.themeId,
            textMode: "generate",
            exportAs: input.exportFormat,
            title,
          }),
        });

        await (await getDb())!.update(presentations)
          .set({ gammaGenerationId: gammaRes.generationId, status: "generating" })
          .where(eq(presentations.id, presentationId));

        return { id: presentationId, generationId: gammaRes.generationId };
      } catch (err: any) {
        await (await getDb())!.update(presentations)
          .set({ status: "failed", errorMessage: err.message })
          .where(eq(presentations.id, presentationId));
        throw err;
      }
    }),

  // Poll generation status
  getStatus: publicProcedure
    .input(z.object({ id: z.number() }))
    .query(async ({ input }) => {
      const [pres] = await (await getDb())!.select().from(presentations).where(eq(presentations.id, input.id));
      if (!pres) throw new Error("Presentation not found");

      // If already completed or failed, return immediately
      if (pres.status === "completed" || pres.status === "failed") {
        return pres;
      }

      // Poll Gamma if we have a generationId
      if (pres.gammaGenerationId) {
        try {
          const gammaRes = await gammaFetch(`/generations/${pres.gammaGenerationId}`);

          if (gammaRes.status === "completed") {
            const gammaId = gammaRes.gamma?.id || gammaRes.gammaId;
            const gammaUrl = gammaRes.gammaUrl || gammaRes.gamma?.url;
            const exportUrl = gammaRes.exportUrl;

            await (await getDb())!.update(presentations)
              .set({
                status: "completed",
                gammaId,
                gammaUrl,
                exportUrl,
                slideCount: gammaRes.gamma?.cardCount ?? null,
              })
              .where(eq(presentations.id, input.id));

            return { ...pres, status: "completed", gammaUrl, exportUrl, gammaId };
          } else if (gammaRes.status === "failed") {
            await (await getDb())!.update(presentations)
              .set({ status: "failed", errorMessage: gammaRes.error || "Generation failed" })
              .where(eq(presentations.id, input.id));
            return { ...pres, status: "failed" };
          }
        } catch (err: any) {
          // Don't fail the poll — just return current state
          console.error("[DeckBuilder] Poll error:", err.message);
        }
      }

      return pres;
    }),

  // List user's saved decks (requires auth)
  listMyDecks: protectedProcedure
    .query(async ({ ctx }) => {
      const decks = await (await getDb())!.select()
        .from(presentations)
        .where(and(
          eq(presentations.userId, ctx.user.id),
          eq(presentations.status, "completed"),
        ))
        .orderBy(desc(presentations.createdAt))
        .limit(50);
      return decks;
    }),

  // Save/rename a deck (requires auth)
  saveToLibrary: protectedProcedure
    .input(z.object({ id: z.number(), title: z.string().min(1).max(255) }))
    .mutation(async ({ input, ctx }) => {
      await (await getDb())!.update(presentations)
        .set({ title: input.title, userId: ctx.user.id })
        .where(eq(presentations.id, input.id));
      return { success: true };
    }),

  // Delete a deck (requires auth)
  delete: protectedProcedure
    .input(z.object({ id: z.number() }))
    .mutation(async ({ input, ctx }) => {
      await (await getDb())!.update(presentations)
        .set({ status: "failed" }) // soft delete
        .where(and(
          eq(presentations.id, input.id),
          eq(presentations.userId, ctx.user.id),
        ));
      return { success: true };
    }),
});
