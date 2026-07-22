/**
 * BBP People Portal router — single tier: any team (admin) user has full access.
 * All procedures are adminProcedure since every team login is seeded as admin.
 */
import { z } from "zod";
import { adminProcedure, router } from "../_core/trpc";
import * as portal from "../db/portal";

const PIPELINE_STAGES = [
  "New Lead",
  "Contacted",
  "Intake/Scoping",
  "Build In Progress",
  "Review",
  "Live/Active",
  "Lost/Not Interested",
] as const;

export const portalRouter = router({
  // ── Dashboard summary ──────────────────────────────────────────────────────
  summary: adminProcedure.query(async ({ ctx }) => {
    const username = (ctx.user.openId || "").replace(/^team:/, "");
    const [announcements, assignments, pipeline, sites, onboarding] = await Promise.all([
      portal.listAnnouncements(),
      portal.listAssignments(),
      portal.listPipeline(),
      portal.listSites(),
      portal.listOnboarding(username),
    ]);
    const myAssignments = assignments.filter(
      a => a.assigneeUsername === username && a.status !== "Approved",
    );
    const stageCounts: Record<string, number> = {};
    for (const s of PIPELINE_STAGES) stageCounts[s] = 0;
    for (const c of pipeline) stageCounts[c.pipelineStage] = (stageCounts[c.pipelineStage] || 0) + 1;
    return {
      announcements,
      myAssignments,
      openAssignmentCount: assignments.filter(a => a.status !== "Approved").length,
      customerCount: pipeline.length,
      stageCounts,
      siteCount: sites.length,
      onboarding,
      onboardingDone: onboarding.filter(o => o.done).length,
      onboardingTotal: onboarding.length,
    };
  }),

  // ── Announcements ────────────────────────────────────────────────────────────
  listAnnouncements: adminProcedure.query(() => portal.listAnnouncements()),
  createAnnouncement: adminProcedure
    .input(z.object({ title: z.string().min(1).max(255), body: z.string().min(1), pinned: z.boolean().default(false) }))
    .mutation(({ input, ctx }) =>
      portal.createAnnouncement({ ...input, author: ctx.user.name ?? null }),
    ),
  deleteAnnouncement: adminProcedure
    .input(z.object({ id: z.number() }))
    .mutation(({ input }) => portal.deleteAnnouncement(input.id)),

  // ── Pipeline (CRM) ────────────────────────────────────────────────────────────
  pipeline: adminProcedure.query(() => portal.listPipeline()),
  setStage: adminProcedure
    .input(z.object({ id: z.number(), stage: z.enum(PIPELINE_STAGES) }))
    .mutation(({ input }) => portal.setPipelineStage(input.id, input.stage)),

  // ── Assignments ───────────────────────────────────────────────────────────────
  listAssignments: adminProcedure
    .input(z.object({ mineOnly: z.boolean().optional() }).optional())
    .query(({ input, ctx }) => {
      if (input?.mineOnly) {
        const username = (ctx.user.openId || "").replace(/^team:/, "");
        return portal.listAssignments(username);
      }
      return portal.listAssignments();
    }),
  createAssignment: adminProcedure
    .input(
      z.object({
        title: z.string().min(1).max(255),
        description: z.string().optional(),
        assigneeUsername: z.string().max(64).optional(),
        assigneeName: z.string().max(255).optional(),
        customerId: z.number().optional(),
        customerName: z.string().max(255).optional(),
        priority: z.enum(["Low", "Normal", "High", "Urgent"]).default("Normal"),
        dueAt: z.number().optional(),
      }),
    )
    .mutation(({ input }) =>
      portal.createAssignment({
        ...input,
        dueAt: input.dueAt ? new Date(input.dueAt) : null,
      }),
    ),
  updateAssignment: adminProcedure
    .input(
      z.object({
        id: z.number(),
        status: z.enum(["Assigned", "In Progress", "Submitted", "Approved", "Blocked"]).optional(),
        priority: z.enum(["Low", "Normal", "High", "Urgent"]).optional(),
        assigneeUsername: z.string().max(64).optional(),
        assigneeName: z.string().max(255).optional(),
        title: z.string().min(1).max(255).optional(),
        description: z.string().optional(),
      }),
    )
    .mutation(({ input }) => {
      const { id, ...fields } = input;
      return portal.updateAssignment(id, fields);
    }),
  deleteAssignment: adminProcedure
    .input(z.object({ id: z.number() }))
    .mutation(({ input }) => portal.deleteAssignment(input.id)),

  // ── Resources ─────────────────────────────────────────────────────────────────
  listResources: adminProcedure.query(() => portal.listResources()),
  createResource: adminProcedure
    .input(
      z.object({
        title: z.string().min(1).max(255),
        description: z.string().optional(),
        category: z.string().max(64).default("General"),
        url: z.string().max(2048).optional(),
      }),
    )
    .mutation(({ input }) => portal.createResource(input)),
  deleteResource: adminProcedure
    .input(z.object({ id: z.number() }))
    .mutation(({ input }) => portal.deleteResource(input.id)),

  // ── Deliverables ───────────────────────────────────────────────────────────────
  listDeliverables: adminProcedure
    .input(z.object({ assignmentId: z.number().optional() }).optional())
    .query(({ input }) => portal.listDeliverables(input?.assignmentId)),
  submitDeliverable: adminProcedure
    .input(
      z.object({
        assignmentId: z.number().optional(),
        note: z.string().optional(),
        url: z.string().max(2048).optional(),
      }),
    )
    .mutation(({ input, ctx }) =>
      portal.createDeliverable({
        ...input,
        submitterUsername: (ctx.user.openId || "").replace(/^team:/, ""),
        submitterName: ctx.user.name ?? null,
      }),
    ),

  // ── Onboarding ─────────────────────────────────────────────────────────────────
  myOnboarding: adminProcedure.query(({ ctx }) =>
    portal.listOnboarding((ctx.user.openId || "").replace(/^team:/, "")),
  ),
  setOnboardingDone: adminProcedure
    .input(z.object({ id: z.number(), done: z.boolean() }))
    .mutation(({ input, ctx }) =>
      portal.setOnboardingDone(input.id, (ctx.user.openId || "").replace(/^team:/, ""), input.done),
    ),

  // ── Sites directory ──────────────────────────────────────────────────────────
  listSites: adminProcedure.query(() => portal.listSites()),
  createSite: adminProcedure
    .input(
      z.object({
        name: z.string().min(1).max(255),
        kind: z.string().max(64).default("Website"),
        url: z.string().max(2048).optional(),
        adminUrl: z.string().max(2048).optional(),
        description: z.string().optional(),
        client: z.string().max(255).optional(),
        status: z.enum(["Live", "In Build", "Draft", "Paused", "Archived"]).default("Live"),
        stack: z.string().max(255).optional(),
        sortOrder: z.number().default(0),
      }),
    )
    .mutation(({ input }) => portal.createSite(input)),
  updateSite: adminProcedure
    .input(
      z.object({
        id: z.number(),
        name: z.string().min(1).max(255).optional(),
        kind: z.string().max(64).optional(),
        url: z.string().max(2048).optional(),
        adminUrl: z.string().max(2048).optional(),
        description: z.string().optional(),
        client: z.string().max(255).optional(),
        status: z.enum(["Live", "In Build", "Draft", "Paused", "Archived"]).optional(),
        stack: z.string().max(255).optional(),
        sortOrder: z.number().optional(),
      }),
    )
    .mutation(({ input }) => {
      const { id, ...fields } = input;
      return portal.updateSite(id, fields);
    }),
  deleteSite: adminProcedure
    .input(z.object({ id: z.number() }))
    .mutation(({ input }) => portal.deleteSite(input.id)),

  // ── Team directory ───────────────────────────────────────────────────────────
  directory: adminProcedure.query(() => portal.listTeamDirectory()),

  // ── Campaigns hub ──────────────────────────────────────────────────────────
  listCampaigns: adminProcedure.query(() => portal.listCampaigns()),
  getCampaign: adminProcedure
    .input(z.object({ id: z.number() }))
    .query(async ({ input }) => {
      const campaign = await portal.getCampaign(input.id);
      const segments = await portal.listCampaignSegments(input.id);
      return { campaign, segments };
    }),
  createCampaign: adminProcedure
    .input(
      z.object({
        name: z.string().min(1).max(255),
        tagline: z.string().optional(),
        channel: z.string().max(64).default("TikTok"),
        status: z.enum(["Active", "Paused", "Draft", "Archived"]).default("Active"),
        landingUrl: z.string().max(2048).optional(),
        offer: z.string().optional(),
        videos: z
          .array(z.object({ label: z.string(), url: z.string(), thumbnail: z.string().optional(), kind: z.string().optional() }))
          .optional(),
        scripts: z
          .array(z.object({ label: z.string(), body: z.string(), kind: z.string().optional() }))
          .optional(),
        notes: z.string().optional(),
      }),
    )
    .mutation(({ input }) => portal.createCampaign(input)),
  updateCampaign: adminProcedure
    .input(
      z.object({
        id: z.number(),
        name: z.string().min(1).max(255).optional(),
        tagline: z.string().optional(),
        channel: z.string().max(64).optional(),
        status: z.enum(["Active", "Paused", "Draft", "Archived"]).optional(),
        landingUrl: z.string().max(2048).optional(),
        offer: z.string().optional(),
        videos: z
          .array(z.object({ label: z.string(), url: z.string(), thumbnail: z.string().optional(), kind: z.string().optional() }))
          .optional(),
        scripts: z
          .array(z.object({ label: z.string(), body: z.string(), kind: z.string().optional() }))
          .optional(),
        notes: z.string().optional(),
      }),
    )
    .mutation(({ input }) => {
      const { id, ...fields } = input;
      return portal.updateCampaign(id, fields);
    }),
  deleteCampaign: adminProcedure
    .input(z.object({ id: z.number() }))
    .mutation(({ input }) => portal.deleteCampaign(input.id)),
  upsertCampaignSegment: adminProcedure
    .input(
      z.object({
        id: z.number().optional(),
        campaignId: z.number(),
        segment: z.string().min(1).max(128),
        impressions: z.number().min(0).default(0),
        clicks: z.number().min(0).default(0),
        signups: z.number().min(0).default(0),
        customers: z.number().min(0).default(0),
        revenueCents: z.number().min(0).default(0),
        sortOrder: z.number().default(0),
      }),
    )
    .mutation(({ input }) => portal.upsertCampaignSegment(input)),
  deleteCampaignSegment: adminProcedure
    .input(z.object({ id: z.number() }))
    .mutation(({ input }) => portal.deleteCampaignSegment(input.id)),

  // ── Sales reps ───────────────────────────────────────────────────────────────
  listReps: adminProcedure.query(() => portal.getRepStats()),
  createRep: adminProcedure
    .input(
      z.object({
        name: z.string().min(1).max(255),
        email: z.string().email().max(320).optional(),
        referralCode: z
          .string()
          .min(2)
          .max(64)
          .regex(/^[a-z0-9-]+$/, "lowercase letters, numbers, and hyphens only"),
        teamUsername: z.string().max(64).optional(),
        commissionRateBps: z.number().min(0).max(10000).default(1000),
      }),
    )
    .mutation(({ input }) => portal.createSalesRep(input)),
  updateRep: adminProcedure
    .input(
      z.object({
        id: z.number(),
        name: z.string().min(1).max(255).optional(),
        email: z.string().email().max(320).optional(),
        teamUsername: z.string().max(64).optional(),
        commissionRateBps: z.number().min(0).max(10000).optional(),
        active: z.boolean().optional(),
      }),
    )
    .mutation(({ input }) => {
      const { id, ...fields } = input;
      return portal.updateSalesRep(id, fields);
    }),

  // ── Collateral shares ──────────────────────────────────────────────────────
  listShares: adminProcedure
    .input(z.object({ repId: z.number().optional() }).optional())
    .query(({ input }) => portal.listShares(input?.repId)),
  createShare: adminProcedure
    .input(
      z.object({
        repId: z.number(),
        prospectName: z.string().max(255).optional(),
        prospectEmail: z.string().email().max(320).optional(),
        prospectCompany: z.string().max(255).optional(),
        title: z.string().max(255).optional(),
        message: z.string().optional(),
        campaignId: z.number().optional(),
        items: z
          .array(z.object({ type: z.string(), label: z.string(), url: z.string() }))
          .min(1),
      }),
    )
    .mutation(async ({ input }) => {
      const rep = await portal.getSalesRep(input.repId);
      if (!rep) throw new Error("Sales rep not found");
      const token = `s${Date.now().toString(36)}${Math.random().toString(36).slice(2, 8)}`;
      const res = await portal.createShare({
        ...input,
        prospectEmail: input.prospectEmail?.toLowerCase() ?? null,
        repReferralCode: rep.referralCode,
        token,
      });
      return { id: res.id, token };
    }),
  deleteShare: adminProcedure
    .input(z.object({ id: z.number() }))
    .mutation(({ input }) => portal.deleteShare(input.id)),
});
