import { z } from "zod";
import { publicProcedure, router } from "../_core/trpc";
import { getSiteBySubdomain, submitSiteLead } from "../db";
import { notifyOwner } from "../_core/notification";

export const leadsRouter = router({
  // Version C staging — audience scan intake (no subdomain required)
  // Lives at /audience-revenue-system-preview. Forms are explicitly STAGING; we capture
  // the visitor + payload so the founder can review every interaction during preview.
  stagingScan: publicProcedure
    .input(z.object({
      url: z.string().min(1),
      email: z.string().email(),
      stagingRoute: z.string().min(1),
      utm: z.record(z.string(), z.string()).optional(),
    }))
    .mutation(async ({ input }) => {
      await notifyOwner({
        title: `[STAGING C] Audience scan submitted`,
        content:
          `Route: ${input.stagingRoute}\n` +
          `URL: ${input.url}\n` +
          `Email: ${input.email}\n` +
          (input.utm ? `UTM: ${JSON.stringify(input.utm)}\n` : "") +
          `(Source: Version C staging preview — not the live homepage.)`,
      });
      return { success: true, deliveryMode: "staging" as const };
    }),

  // Version C staging — partner application intake
  stagingPartnerApply: publicProcedure
    .input(z.object({
      name: z.string().min(1),
      email: z.string().email(),
      phone: z.string().optional(),
      audience: z.string().optional(),
      reach: z.string().optional(),
      stagingRoute: z.string().min(1),
    }))
    .mutation(async ({ input }) => {
      await notifyOwner({
        title: `[STAGING C] Partner application submitted`,
        content:
          `Route: ${input.stagingRoute}\n` +
          `Name: ${input.name}\n` +
          `Email: ${input.email}\n` +
          (input.phone ? `Phone: ${input.phone}\n` : "") +
          (input.audience ? `Audience: ${input.audience}\n` : "") +
          (input.reach ? `Reach: ${input.reach}\n` : "") +
          `(Commission language is gated until founder approval. No public 20% promise has been made.)`,
      });
      return { success: true, deliveryMode: "staging" as const };
    }),

  // Submit a lead from a generated site's contact form
  submit: publicProcedure
    .input(z.object({
      subdomain: z.string(),
      name: z.string().optional(),
      email: z.string().email().optional(),
      phone: z.string().optional(),
      message: z.string().optional(),
    }))
    .mutation(async ({ input }) => {
      const site = await getSiteBySubdomain(input.subdomain);
      if (!site) throw new Error("Site not found");

      await submitSiteLead({
        siteId: site.id,
        subdomain: input.subdomain,
        name: input.name,
        email: input.email,
        phone: input.phone,
        message: input.message,
      });

      // Notify site owner
      await notifyOwner({
        title: `New lead for ${site.businessName}`,
        content: `Name: ${input.name || "N/A"}\nEmail: ${input.email || "N/A"}\nPhone: ${input.phone || "N/A"}\nMessage: ${input.message || "N/A"}`,
      });

      return { success: true };
    }),
});
