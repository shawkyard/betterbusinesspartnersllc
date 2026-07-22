/**
 * roiExport router — send an ROI calculator summary by email + notify owner.
 *
 * Used by both the customer-side Site ROI Calculator (home page) and the
 * Partner Earnings Calculator (/partners). Doubles as a lead-capture event:
 * the owner gets a notification on every send.
 */
import { z } from "zod";
import { publicProcedure, router } from "../_core/trpc";
import { sendEmail } from "../_core/email";
import { notifyOwner } from "../_core/notification";
import { renderRoiEmail } from "../_core/roiExportEmail";
import type { RoiExportPayload } from "../../shared/roiExport";

const lineSchema = z.object({
  label: z.string().max(120),
  value: z.string().max(120),
  hint: z.string().max(400).optional(),
  emphasis: z.boolean().optional(),
});

const sectionSchema = z.object({
  title: z.string().max(120),
  lines: z.array(lineSchema).max(30),
});

const payloadSchema = z.object({
  kind: z.enum(["site", "partner"]),
  title: z.string().max(200),
  subtitle: z.string().max(400),
  generatedAt: z.string().max(60),
  inputs: sectionSchema,
  outputs: sectionSchema,
  reminders: z.array(z.string().max(400)).max(10),
  cta: z.object({
    label: z.string().max(120),
    url: z.string().max(400),
  }),
});

export const roiExportRouter = router({
  email: publicProcedure
    .input(
      z.object({
        email: z.string().email().max(200),
        payload: payloadSchema,
      })
    )
    .mutation(async ({ input }) => {
      const payload = input.payload as RoiExportPayload;
      const { htmlContent, textContent } = renderRoiEmail(payload);

      const ok = await sendEmail({
        to: { email: input.email },
        subject:
          payload.kind === "site"
            ? "Your Better Business Partners site ROI projection"
            : "Your Better Business Partners partner earnings projection",
        htmlContent,
        textContent,
      });

      // Owner notification = lead capture (fire-and-forget; never blocks the
      // user). We surface the user's email + the headline number so the owner
      // can follow up.
      const headline =
        payload.outputs.lines.find((l) => l.emphasis)?.value ??
        payload.outputs.lines[0]?.value ??
        "(no headline)";
      void notifyOwner({
        title:
          payload.kind === "site"
            ? `New Site ROI lead: ${input.email}`
            : `New partner-earnings lead: ${input.email}`,
        content:
          `${input.email} just exported a ${payload.kind === "site" ? "Site ROI" : "Partner Earnings"} ` +
          `projection.\n\nHeadline: ${headline}\nCTA: ${payload.cta.url}`,
      }).catch((e) => {
        console.error("[roiExport] notifyOwner failed:", e);
      });

      return { delivered: ok };
    }),
});
