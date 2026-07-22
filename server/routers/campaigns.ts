/**
 * TikTok Campaign Short-Link Router — admin-only management.
 * Powers the /admin/campaigns dashboard. The public redirects (/go, /dl)
 * live in server/_core/campaignLinks.ts as plain Express routes.
 */
import { z } from "zod";
import { TRPCError } from "@trpc/server";
import { adminProcedure, router } from "../_core/trpc";
import {
  listCampaigns,
  createCampaign,
  updateCampaign,
  getCampaignBySlug,
  normalizeCampaignSlug,
} from "../db/tiktokCampaigns";

const slugInput = z
  .string()
  .min(1)
  .max(96)
  .transform(s => normalizeCampaignSlug(s))
  .refine(s => /^[a-z0-9][a-z0-9-]*$/.test(s), {
    message: "Slug must be lowercase letters, numbers, and hyphens only.",
  });

export const campaignsRouter = router({
  list: adminProcedure
    .input(
      z
        .object({
          search: z.string().optional(),
          activeOnly: z.boolean().optional(),
          limit: z.number().min(1).max(500).optional(),
          offset: z.number().min(0).optional(),
        })
        .optional()
    )
    .query(async ({ input }) => {
      return listCampaigns(input ?? {});
    }),

  create: adminProcedure
    .input(
      z.object({
        slug: slugInput,
        title: z.string().min(1).max(255),
        industry: z.string().max(64).optional(),
        videoUrl: z.string().max(2048).optional(),
        landingPath: z.string().min(1).max(255).default("/tiktok-audience-revenue-engine"),
        active: z.boolean().default(true),
      })
    )
    .mutation(async ({ input }) => {
      const existing = await getCampaignBySlug(input.slug);
      if (existing) {
        throw new TRPCError({
          code: "CONFLICT",
          message: `The slug "${input.slug}" is already taken. Pick another.`,
        });
      }
      const created = await createCampaign({
        slug: input.slug,
        title: input.title.trim(),
        industry: input.industry?.trim() || null,
        videoUrl: input.videoUrl?.trim() || null,
        landingPath: input.landingPath.trim(),
        active: input.active,
      });
      if (!created) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR" });
      return created;
    }),

  update: adminProcedure
    .input(
      z.object({
        id: z.number(),
        title: z.string().min(1).max(255).optional(),
        industry: z.string().max(64).optional(),
        videoUrl: z.string().max(2048).optional(),
        landingPath: z.string().min(1).max(255).optional(),
        active: z.boolean().optional(),
      })
    )
    .mutation(async ({ input }) => {
      const { id, ...patch } = input;
      const clean: Record<string, unknown> = {};
      if (patch.title !== undefined) clean.title = patch.title.trim();
      if (patch.industry !== undefined) clean.industry = patch.industry.trim() || null;
      if (patch.videoUrl !== undefined) clean.videoUrl = patch.videoUrl.trim() || null;
      if (patch.landingPath !== undefined) clean.landingPath = patch.landingPath.trim();
      if (patch.active !== undefined) clean.active = patch.active;
      const updated = await updateCampaign(id, clean);
      if (!updated) throw new TRPCError({ code: "NOT_FOUND" });
      return updated;
    }),
});
