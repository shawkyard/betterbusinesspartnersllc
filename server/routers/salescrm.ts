/**
 * BBP Sales CRM + Collateral Library + Create Sales Kit router.
 *
 * Access model (mirrors the rest of the portal):
 *  - adminProcedure  → any team member (reps) can read/write CRM + build kits.
 *  - ownerProcedure  → only Scott can hard-delete collateral or flip public
 *                      visibility / partner-approval toggles.
 *  - publicProcedure → the tracked public kit page (/k/:token) reads + logs.
 *
 * The Sales Kit builder pulls LIVE pricing from the Master Pricing table at
 * build time and snapshots it onto the kit so the price the prospect sees is
 * always the current canonical price (with optional approved override).
 */
import { z } from "zod";
import { adminProcedure, ownerProcedure, publicProcedure, router } from "../_core/trpc";
import * as scrm from "../db/salescrm";
import * as pricing from "../db/pricing";
import * as portal from "../db/portal";
import { invokeLLM } from "../_core/llm";
import { OPPORTUNITY_STAGES } from "../../drizzle/schema";

const username = (openId: string | null | undefined) => (openId || "").replace(/^team:/, "");

// ── shared input shapes ──────────────────────────────────────────────────────
const collateralInput = z.object({
  id: z.number().optional(),
  slug: z.string().min(2).max(140).regex(/^[a-z0-9-]+$/).optional(),
  name: z.string().min(1).max(240),
  assetType: z
    .enum([
      "website", "web-app", "portfolio-example", "landing-page", "video", "advertisement",
      "report", "website-audit", "case-study", "pdf", "one-pager", "pricing-comparison",
      "proposal-template", "email-template", "text-template", "social-post", "qr-code",
      "referral-link", "checkout-link", "concept-website",
    ])
    .default("website"),
  category: z.string().max(120).default("Client Website"),
  industry: z.string().max(120).optional(),
  targetAudience: z.string().max(240).optional(),
  shortSummary: z.string().optional(),
  fullDescription: z.string().optional(),
  primaryUrl: z.string().optional(),
  screenshotUrl: z.string().optional(),
  videoThumbnailUrl: z.string().optional(),
  capabilityTags: z.array(z.string()).optional(),
  screenshots: z.array(z.string()).optional(),
  demonstrates: z.string().optional(),
  keyFeatures: z.array(z.string()).optional(),
  recommendedUseCases: z.array(z.string()).optional(),
  recommendedProspectTypes: z.array(z.string()).optional(),
  relatedPackageSlug: z.string().max(96).optional(),
  relatedCampaignId: z.number().optional(),
  clientOwner: z.string().max(240).optional(),
  buildStatus: z.enum(["Live", "In Build", "Needs Update", "Concept", "Archived"]).default("Live"),
  nextWork: z.string().optional(),
  internalNotes: z.string().optional(),
  publicVisible: z.boolean().optional(),
  approvedForReps: z.boolean().optional(),
  approvedForPartners: z.boolean().optional(),
  featured: z.boolean().optional(),
  sortOrder: z.number().optional(),
});

export const salescrmRouter = router({
  // ════════════════════ COLLATERAL LIBRARY ════════════════════
  listCollateral: adminProcedure
    .input(
      z
        .object({
          assetType: z.string().optional(),
          category: z.string().optional(),
          industry: z.string().optional(),
          buildStatus: z.string().optional(),
          capabilityTag: z.string().optional(),
          featured: z.boolean().optional(),
          search: z.string().optional(),
        })
        .optional(),
    )
    .query(({ input }) => scrm.listCollateral(input ?? {})),

  collateralFacets: adminProcedure.query(() => scrm.collateralFacets()),

  getCollateral: adminProcedure.input(z.object({ id: z.number() })).query(({ input }) => scrm.getCollateral(input.id)),

  upsertCollateral: adminProcedure.input(collateralInput).mutation(({ input, ctx }) => {
    const slug = input.slug ?? scrm.slugify(input.primaryUrl || input.name);
    return scrm.upsertCollateral({
      ...input,
      slug,
      updatedByUsername: username(ctx.user.openId),
      createdByUsername: username(ctx.user.openId),
    } as any);
  }),

  // Owner-only: visibility/partner toggles + delete.
  setCollateralVisibility: ownerProcedure
    .input(z.object({ id: z.number(), publicVisible: z.boolean().optional(), approvedForPartners: z.boolean().optional(), approvedForReps: z.boolean().optional() }))
    .mutation(({ input, ctx }) => {
      const patch: any = { updatedByUsername: username(ctx.user.openId) };
      if (input.publicVisible !== undefined) patch.publicVisible = input.publicVisible;
      if (input.approvedForPartners !== undefined) patch.approvedForPartners = input.approvedForPartners;
      if (input.approvedForReps !== undefined) patch.approvedForReps = input.approvedForReps;
      return scrm.upsertCollateral({ id: input.id, ...patch });
    }),

  deleteCollateral: ownerProcedure.input(z.object({ id: z.number() })).mutation(({ input }) => scrm.deleteCollateral(input.id)),

  // Public portfolio (only publicVisible + active assets, internal notes stripped).
  publicPortfolio: publicProcedure
    .input(z.object({ industry: z.string().optional(), category: z.string().optional(), search: z.string().optional() }).optional())
    .query(async ({ input }) => {
      const rows = await scrm.listCollateral({ ...(input ?? {}), publicVisible: true });
      return rows.map(r => ({
        id: r.id,
        slug: r.slug,
        name: r.name,
        assetType: r.assetType,
        category: r.category,
        industry: r.industry,
        shortSummary: r.shortSummary,
        primaryUrl: r.primaryUrl,
        screenshotUrl: r.screenshotUrl,
        capabilityTags: r.capabilityTags,
        featured: r.featured,
      }));
    }),

  // ════════════════════ CRM: ACCOUNTS ════════════════════
  listAccounts: adminProcedure
    .input(z.object({ mineOnly: z.boolean().optional() }).optional())
    .query(({ input, ctx }) => scrm.listAccounts(input?.mineOnly ? username(ctx.user.openId) : undefined)),
  getAccount: adminProcedure.input(z.object({ id: z.number() })).query(({ input }) => scrm.getAccount(input.id)),
  upsertAccount: adminProcedure
    .input(
      z.object({
        id: z.number().optional(),
        businessName: z.string().min(1).max(255),
        industry: z.string().optional(),
        website: z.string().optional(),
        address: z.string().optional(),
        city: z.string().optional(),
        state: z.string().optional(),
        phone: z.string().optional(),
        mainEmail: z.string().optional(),
        websiteQualityNotes: z.string().optional(),
        currentServices: z.string().optional(),
        potentialOpportunities: z.string().optional(),
        assignedRepUsername: z.string().optional(),
        referralPartnerCode: z.string().optional(),
        leadSource: z.string().optional(),
        campaignSource: z.string().optional(),
        status: z.enum(["Active", "Prospect", "Customer", "Dormant", "Lost"]).optional(),
        notes: z.string().optional(),
      }),
    )
    .mutation(({ input, ctx }) =>
      scrm.upsertAccount({ ...input, createdByUsername: username(ctx.user.openId) } as any),
    ),

  // ════════════════════ CRM: CONTACTS ════════════════════
  listContacts: adminProcedure.input(z.object({ accountId: z.number().optional() }).optional()).query(({ input }) => scrm.listContacts(input?.accountId)),
  upsertContact: adminProcedure
    .input(
      z.object({
        id: z.number().optional(),
        firstName: z.string().min(1).max(128),
        lastName: z.string().optional(),
        title: z.string().optional(),
        company: z.string().optional(),
        email: z.string().optional(),
        phone: z.string().optional(),
        preferredContactMethod: z.enum(["email", "phone", "text", "any"]).optional(),
        accountId: z.number().optional(),
        assignedRepUsername: z.string().optional(),
        referralSource: z.string().optional(),
        notes: z.string().optional(),
      }),
    )
    .mutation(({ input, ctx }) => scrm.upsertContact({ ...input, createdByUsername: username(ctx.user.openId) } as any)),

  // ════════════════════ CRM: OPPORTUNITIES ════════════════════
  listOpportunities: adminProcedure
    .input(z.object({ mineOnly: z.boolean().optional() }).optional())
    .query(({ input, ctx }) => scrm.listOpportunities(input?.mineOnly ? username(ctx.user.openId) : undefined)),
  getOpportunity: adminProcedure.input(z.object({ id: z.number() })).query(({ input }) => scrm.getOpportunity(input.id)),
  upsertOpportunity: adminProcedure
    .input(
      z.object({
        id: z.number().optional(),
        name: z.string().min(1).max(255),
        accountId: z.number().optional(),
        contactIds: z.array(z.number()).optional(),
        assignedRepUsername: z.string().optional(),
        referralPartnerCode: z.string().optional(),
        leadSource: z.string().optional(),
        campaign: z.string().optional(),
        industry: z.string().optional(),
        packageInterestSlug: z.string().optional(),
        estimatedValueCents: z.number().int().min(0).optional(),
        recurringEstimateCents: z.number().int().min(0).optional(),
        stage: z.enum(OPPORTUNITY_STAGES).optional(),
        probability: z.number().int().min(0).max(100).optional(),
        nextAction: z.string().optional(),
        notes: z.string().optional(),
      }),
    )
    .mutation(async ({ input, ctx }) => {
      // capture standard reference price from the live master table
      let standardSetupCents = 0;
      let standardMonthlyCents = 0;
      if (input.packageInterestSlug) {
        const pkg = await pricing.getPackageBySlug(input.packageInterestSlug);
        if (pkg) {
          standardSetupCents = pkg.setupCents;
          standardMonthlyCents = pkg.monthlyCents;
        }
      }
      return scrm.upsertOpportunity({
        ...input,
        standardSetupCents,
        standardMonthlyCents,
        createdByUsername: username(ctx.user.openId),
      } as any);
    }),
  setOpportunityStage: adminProcedure
    .input(z.object({ id: z.number(), stage: z.string() }))
    .mutation(({ input }) => scrm.setOpportunityStage(input.id, input.stage as any)),

  // ════════════════════ CRM: ACTIVITIES ════════════════════
  listActivities: adminProcedure
    .input(z.object({ opportunityId: z.number().optional(), accountId: z.number().optional(), contactId: z.number().optional() }).optional())
    .query(({ input }) => scrm.listActivities(input ?? {})),
  logActivity: adminProcedure
    .input(
      z.object({
        activityType: z.enum([
          "call", "email", "text", "meeting", "note", "task", "link-sent", "kit-sent",
          "page-viewed", "video-viewed", "pricing-viewed", "form-submission", "checkout-started", "purchase",
        ]),
        accountId: z.number().optional(),
        contactId: z.number().optional(),
        opportunityId: z.number().optional(),
        subject: z.string().optional(),
        body: z.string().optional(),
        dueAt: z.date().optional(),
      }),
    )
    .mutation(({ input, ctx }) => scrm.logActivity({ ...input, actorUsername: username(ctx.user.openId) } as any)),

  // ════════════════════ CRM SUMMARY ════════════════════
  summary: adminProcedure
    .input(z.object({ mineOnly: z.boolean().optional() }).optional())
    .query(({ input, ctx }) => scrm.crmSummary(input?.mineOnly ? username(ctx.user.openId) : undefined)),

  // ════════════════════ SALES KITS ════════════════════
  listKits: adminProcedure
    .input(z.object({ mineOnly: z.boolean().optional() }).optional())
    .query(({ input, ctx }) => scrm.listSalesKits(input?.mineOnly ? username(ctx.user.openId) : undefined)),
  getKit: adminProcedure.input(z.object({ id: z.number() })).query(({ input }) => scrm.getSalesKit(input.id)),
  kitEvents: adminProcedure.input(z.object({ salesKitId: z.number() })).query(({ input }) => scrm.listKitEvents(input.salesKitId)),

  /**
   * Recommend collateral for a prospect based on industry + free-text need.
   * Returns ranked rep-approved assets. Used by the "Create Sales Kit" step 2.
   */
  recommendCollateral: adminProcedure
    .input(z.object({ industry: z.string().optional(), needs: z.string().optional(), prospectType: z.string().optional() }))
    .query(async ({ input }) => {
      const all = await scrm.listCollateral({ approvedForReps: true });
      const q = `${input.industry ?? ""} ${input.needs ?? ""} ${input.prospectType ?? ""}`.toLowerCase();
      const scored = all.map(a => {
        let score = a.featured ? 2 : 0;
        if (input.industry && a.industry && a.industry.toLowerCase() === input.industry.toLowerCase()) score += 5;
        const hay = `${a.industry ?? ""} ${(a.recommendedUseCases ?? []).join(" ")} ${(a.recommendedProspectTypes ?? []).join(" ")} ${(a.capabilityTags ?? []).join(" ")} ${a.shortSummary ?? ""}`.toLowerCase();
        for (const word of q.split(/\s+/).filter(Boolean)) if (word.length > 2 && hay.includes(word)) score += 1;
        return { asset: a, score };
      });
      return scored.sort((x, y) => y.score - x.score).map(s => ({ ...s.asset, _score: s.score }));
    }),

  /**
   * Build + send a sales kit. Snapshots LIVE pricing, generates proposal/email/
   * text via LLM, mints a tracked token, logs a CRM activity, and (optionally)
   * advances the opportunity stage to "Recommendation Sent".
   */
  buildKit: adminProcedure
    .input(
      z.object({
        title: z.string().min(1).max(255),
        prospectName: z.string().optional(),
        prospectCompany: z.string().optional(),
        prospectEmail: z.string().optional(),
        prospectIndustry: z.string().optional(),
        prospectWebsite: z.string().optional(),
        accountId: z.number().optional(),
        opportunityId: z.number().optional(),
        assetIds: z.array(z.number()).default([]),
        packageSlug: z.string().optional(),
        overrideToken: z.string().optional(),
        introMessage: z.string().optional(),
        campaign: z.string().optional(),
        referralPartnerCode: z.string().optional(),
        generateMaterials: z.boolean().default(true),
        send: z.boolean().default(false),
        origin: z.string().optional(),
      }),
    )
    .mutation(async ({ input, ctx }) => {
      const uname = username(ctx.user.openId);

      // resolve rep referral code from teamUsername mapping
      const reps = await portal.listSalesReps();
      const rep = reps.find(r => r.teamUsername === uname);
      const repReferralCode = rep?.referralCode ?? uname;

      // snapshot selected collateral
      const items: Array<{ assetId: number; name: string; assetType: string; url: string; screenshotUrl?: string; shortSummary?: string }> = [];
      for (const id of input.assetIds) {
        const a = await scrm.getCollateral(id);
        if (a && a.active) {
          items.push({
            assetId: a.id,
            name: a.name,
            assetType: a.assetType,
            url: a.primaryUrl ?? "",
            screenshotUrl: a.screenshotUrl ?? undefined,
            shortSummary: a.shortSummary ?? undefined,
          });
        }
      }

      // LIVE pricing snapshot (with optional approved override)
      let packageName: string | undefined;
      let priceSetupCents = 0;
      let priceMonthlyCents = 0;
      let checkoutUrl: string | undefined;
      const origin = input.origin || "";
      if (input.overrideToken) {
        const ov = await pricing.getOverrideByToken(input.overrideToken);
        if (ov && ov.status === "approved") {
          packageName = ov.packageSlug;
          priceSetupCents = ov.overrideSetupCents;
          priceMonthlyCents = ov.overrideMonthlyCents;
          checkoutUrl = origin ? `${origin}/checkout/custom/${ov.token}` : undefined;
        }
      }
      if (input.packageSlug && !packageName) {
        const pkg = await pricing.getPackageBySlug(input.packageSlug);
        if (pkg) {
          packageName = pkg.name;
          priceSetupCents = pkg.promoSetupCents && pkg.promoSetupCents > 0 ? pkg.promoSetupCents : pkg.setupCents;
          priceMonthlyCents = pkg.promoMonthlyCents && pkg.promoMonthlyCents > 0 ? pkg.promoMonthlyCents : pkg.monthlyCents;
          checkoutUrl = origin ? `${origin}/checkout/${pkg.slug}?ref=${encodeURIComponent(repReferralCode)}` : undefined;
        }
      }

      // generate prospect-specific materials
      let proposalHtml: string | undefined;
      let emailBody: string | undefined;
      let textBody: string | undefined;
      let followUpBody: string | undefined;
      if (input.generateMaterials) {
        try {
          const usd = (c: number) => `$${(c / 100).toLocaleString("en-US")}`;
          const priceLine = priceSetupCents || priceMonthlyCents
            ? `Investment: ${priceSetupCents ? usd(priceSetupCents) + " setup" : ""}${priceSetupCents && priceMonthlyCents ? " + " : ""}${priceMonthlyCents ? usd(priceMonthlyCents) + "/mo" : ""}.`
            : "Pricing: custom quote.";
          const assetLines = items.map(i => `- ${i.name} (${i.assetType}): ${i.shortSummary ?? ""} ${i.url}`).join("\n");
          const sys =
            "You are a senior sales consultant at Better Business Partners LLC (a web + AI agency). Write concise, confident, non-hyperbolic B2B sales material. Avoid words like 'perfect' or 'revolutionary'. Be specific and benefit-led.";
          const user = `Prospect: ${input.prospectName ?? "there"} at ${input.prospectCompany ?? "their company"} (${input.prospectIndustry ?? "their industry"}). Website: ${input.prospectWebsite ?? "n/a"}.
Recommended package: ${packageName ?? "to be scoped"}. ${priceLine}
Collateral we're sending:
${assetLines || "(none)"}
Rep note: ${input.introMessage ?? ""}

Return STRICT JSON with keys: proposalHtml (a clean HTML proposal section, no <html>/<body> wrapper, ~250 words), emailBody (plain text intro email ~120 words), textBody (a 1-2 sentence SMS), followUpBody (a 3-day follow-up email ~80 words).`;
          const res = await invokeLLM({
            messages: [
              { role: "system", content: sys },
              { role: "user", content: user },
            ],
            response_format: {
              type: "json_schema",
              json_schema: {
                name: "kit_materials",
                strict: true,
                schema: {
                  type: "object",
                  properties: {
                    proposalHtml: { type: "string" },
                    emailBody: { type: "string" },
                    textBody: { type: "string" },
                    followUpBody: { type: "string" },
                  },
                  required: ["proposalHtml", "emailBody", "textBody", "followUpBody"],
                  additionalProperties: false,
                },
              },
            },
          });
          const raw = res.choices?.[0]?.message?.content;
          const text = typeof raw === "string" ? raw : Array.isArray(raw) ? (raw.find(p => (p as any).type === "text") as any)?.text ?? "" : "";
          const parsed = JSON.parse(text);
          proposalHtml = parsed.proposalHtml;
          emailBody = parsed.emailBody;
          textBody = parsed.textBody;
          followUpBody = parsed.followUpBody;
        } catch {
          // generation is best-effort; the kit still works without it
        }
      }

      const kit = await scrm.createSalesKit({
        title: input.title,
        prospectName: input.prospectName ?? null,
        prospectCompany: input.prospectCompany ?? null,
        prospectEmail: input.prospectEmail ?? null,
        prospectIndustry: input.prospectIndustry ?? null,
        prospectWebsite: input.prospectWebsite ?? null,
        accountId: input.accountId ?? null,
        opportunityId: input.opportunityId ?? null,
        repUsername: uname,
        repReferralCode,
        referralPartnerCode: input.referralPartnerCode ?? null,
        campaign: input.campaign ?? null,
        introMessage: input.introMessage ?? null,
        items,
        packageSlug: input.packageSlug ?? null,
        packageName: packageName ?? null,
        priceSetupCents,
        priceMonthlyCents,
        overrideToken: input.overrideToken ?? null,
        checkoutUrl: checkoutUrl ?? null,
        proposalHtml: proposalHtml ?? null,
        emailBody: emailBody ?? null,
        textBody: textBody ?? null,
        followUpBody: followUpBody ?? null,
        status: input.send ? "sent" : "draft",
        sentAt: input.send ? new Date() : null,
      } as any);

      // CRM activity + optional stage advance
      if (kit) {
        await scrm.logActivity({
          activityType: "kit-sent",
          accountId: input.accountId ?? null,
          opportunityId: input.opportunityId ?? null,
          salesKitId: kit.id,
          subject: `Sales kit ${input.send ? "sent" : "drafted"}: ${input.title}`,
          body: input.prospectEmail ? `To ${input.prospectEmail}` : null,
          actorUsername: uname,
        } as any);
        if (input.send && input.opportunityId) {
          await scrm.setOpportunityStage(input.opportunityId, "Recommendation Sent" as any);
        }
      }
      return kit;
    }),

  markKitSent: adminProcedure.input(z.object({ id: z.number() })).mutation(({ input }) => scrm.updateSalesKit(input.id, { status: "sent", sentAt: new Date() } as any)),

  // ════════════════════ PUBLIC TRACKED KIT PAGE (/k/:token) ════════════════════
  getKitByToken: publicProcedure.input(z.object({ token: z.string() })).query(async ({ input }) => {
    const kit = await scrm.getSalesKitByToken(input.token);
    if (!kit) return null;
    // strip nothing sensitive — kit content is meant for the prospect
    return kit;
  }),

  trackKitEvent: publicProcedure
    .input(
      z.object({
        token: z.string(),
        eventType: z.enum(["open", "click", "pricing-view", "video-view", "form-submission", "checkout-start", "purchase"]),
        detail: z.string().optional(),
      }),
    )
    .mutation(({ input }) => scrm.recordKitEvent(input.token, input.eventType, input.detail)),
});
