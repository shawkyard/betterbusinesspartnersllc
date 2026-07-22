/**
 * Pricing router — Master Pricing Control Center.
 *
 * - Reads: adminProcedure (any of the 6 team members can VIEW pricing).
 * - Writes: ownerProcedure (only Scott can CHANGE pricing/packages/overrides/sites).
 * - Public read (JSON API/embed) lives in routers/publicPricing via Express, not here.
 */
import { z } from "zod";
import { adminProcedure, canEditPricing, ownerProcedure, publicProcedure, router } from "../_core/trpc";
import * as pricing from "../db/pricing";

const packageInput = z.object({
  slug: z
    .string()
    .min(2)
    .max(96)
    .regex(/^[a-z0-9-]+$/, "Use lowercase letters, numbers, and dashes only"),
  name: z.string().min(1).max(160),
  internalName: z.string().max(160).optional(),
  tagline: z.string().optional(),
  description: z.string().optional(),
  bestFit: z.string().max(240).optional(),
  setupCents: z.number().int().min(0).default(0),
  monthlyCents: z.number().int().min(0).default(0),
  annualCents: z.number().int().min(0).optional(),
  promoSetupCents: z.number().int().min(0).optional(),
  promoMonthlyCents: z.number().int().min(0).optional(),
  promoLabel: z.string().max(120).optional(),
  scope: z.array(z.string()).optional(),
  includes: z.record(z.string(), z.union([z.string(), z.number()])).optional(),
  audiences: z.array(z.string()).optional(),
  ctaLabel: z.string().max(80).optional(),
  notes: z.string().optional(),
  badge: z.string().max(60).optional(),
  accentColor: z.string().max(16).optional(),
  featured: z.boolean().optional(),
  showOnWeb: z.boolean().optional(),
  showOnPartnerSites: z.boolean().optional(),
  showToReps: z.boolean().optional(),
  checkoutEnabled: z.boolean().optional(),
  checkoutMode: z.enum(["payment", "subscription", "setup_plus_sub", "contact"]).optional(),
  active: z.boolean().optional(),
  sortOrder: z.number().int().optional(),
});

export const pricingRouter = router({
  // Whether the current user can edit (drives the UI read-only state).
  canEdit: adminProcedure.query(({ ctx }) => ({ canEdit: canEditPricing(ctx.user) })),

  // ── packages ──
  listPackages: adminProcedure.query(() => pricing.listAllPackages()),
  getPackage: adminProcedure.input(z.object({ id: z.number() })).query(({ input }) => pricing.getPackageById(input.id)),
  versions: adminProcedure.input(z.object({ packageId: z.number() })).query(({ input }) => pricing.listPackageVersions(input.packageId)),

  createPackage: ownerProcedure.input(packageInput).mutation(({ input, ctx }) =>
    pricing.createPackage(input as any, ctx.user.name ?? "scott"),
  ),
  updatePackage: ownerProcedure
    .input(z.object({ id: z.number(), changeNote: z.string().optional(), patch: packageInput.partial() }))
    .mutation(({ input, ctx }) => pricing.updatePackage(input.id, input.patch as any, ctx.user.name ?? "scott", input.changeNote)),
  deactivatePackage: ownerProcedure
    .input(z.object({ id: z.number() }))
    .mutation(({ input, ctx }) => pricing.deletePackage(input.id, ctx.user.name ?? "scott")),

  // ── connected sites ──
  listSites: adminProcedure.query(() => pricing.listConnectedSites()),
  createSite: ownerProcedure
    .input(
      z.object({
        domain: z.string().min(3).max(200),
        name: z.string().min(1).max(200),
        partnerReferralCode: z.string().max(60).optional(),
        packageSlugs: z.array(z.string()).optional(),
        theme: z.enum(["light", "dark", "auto"]).optional(),
      }),
    )
    .mutation(({ input, ctx }) => pricing.createConnectedSite(input as any, ctx.user.name ?? "scott")),
  updateSite: ownerProcedure
    .input(
      z.object({
        id: z.number(),
        patch: z.object({
          domain: z.string().optional(),
          name: z.string().optional(),
          partnerReferralCode: z.string().optional(),
          packageSlugs: z.array(z.string()).optional(),
          theme: z.enum(["light", "dark", "auto"]).optional(),
          active: z.boolean().optional(),
        }),
      }),
    )
    .mutation(({ input, ctx }) => pricing.updateConnectedSite(input.id, input.patch as any, ctx.user.name ?? "scott")),
  deleteSite: ownerProcedure.input(z.object({ id: z.number() })).mutation(({ input, ctx }) => pricing.deleteConnectedSite(input.id, ctx.user.name ?? "scott")),

  // ── client price overrides ──
  // Any rep can REQUEST an override; only Scott can APPROVE.
  listOverrides: adminProcedure.query(() => pricing.listOverrides()),
  requestOverride: adminProcedure
    .input(
      z.object({
        packageId: z.number(),
        packageSlug: z.string(),
        clientName: z.string().min(1).max(200),
        clientEmail: z.string().email().optional().or(z.literal("")),
        clientCompany: z.string().max(200).optional(),
        standardSetupCents: z.number().int().min(0),
        standardMonthlyCents: z.number().int().min(0),
        overrideSetupCents: z.number().int().min(0),
        overrideMonthlyCents: z.number().int().min(0),
        adjustments: z.string().optional(),
        reason: z.string().optional(),
        repReferralCode: z.string().optional(),
      }),
    )
    .mutation(({ input, ctx }) =>
      pricing.createOverride(
        {
          ...input,
          clientEmail: input.clientEmail || null,
          requestedByUsername: ctx.user.name ?? null,
          // Scott's own requests are auto-approved.
          status: canEditPricing(ctx.user) ? "approved" : "pending",
          approvedByUsername: canEditPricing(ctx.user) ? (ctx.user.name ?? "scott") : null,
          approvedAt: canEditPricing(ctx.user) ? new Date() : null,
        } as any,
        ctx.user.name ?? null,
      ),
    ),
  approveOverride: ownerProcedure
    .input(z.object({ id: z.number() }))
    .mutation(({ input, ctx }) => pricing.setOverrideStatus(input.id, "approved", ctx.user.name ?? "scott")),
  rejectOverride: ownerProcedure
    .input(z.object({ id: z.number() }))
    .mutation(({ input, ctx }) => pricing.setOverrideStatus(input.id, "rejected", ctx.user.name ?? "scott")),

  // ── audit log ──
  auditLog: adminProcedure.query(() => pricing.listAuditLog(150)),

  // ── public-ish read for portal preview (still admin-gated here) ──
  publicCatalog: publicProcedure.query(() => pricing.listVisiblePackages("web")),
});
