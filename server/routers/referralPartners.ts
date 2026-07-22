/**
 * Referral Partners Router
 *
 * Powers the 10K-partner referral program:
 *  - Admin CRUD at /admin/partners
 *  - Public e-business-card lookup at /p/:slug
 *  - CSV bulk import
 *  - Self-serve signup at /partners/join
 *  - First-touch attribution binding + conflict detection
 *
 * Commission tracking is self-hosted in the `partnerCommissions` table.
 * Payouts run through Stripe Connect Express — partners onboard themselves
 * with their banking information through Stripe's hosted onboarding flow.
 * We mirror partner identity + attribution conflicts here so we can:
 *   (a) host branded e-cards
 *   (b) detect when a prospect lands via two different partners
 *   (c) notify Alma + Alma to resolve the conflict manually
 */
import { z } from "zod";
import { TRPCError } from "@trpc/server";
import {
  adminProcedure,
  publicProcedure,
  router,
} from "../_core/trpc";
import {
  approveReferralPartner,
  createReferralPartner,
  generatePartnerSlug,
  getFirstTouchForEmail,
  getReferralPartnerByEmail,
  getReferralPartnerBySlug,
  listAttributionConflicts,
  listReferralPartners,
  logAttributionConflict,
  resolveAttributionConflict,
  updateReferralPartner,
} from "../db/referralPartners";
import { notifyOwner } from "../_core/notification";
import { validateRecruitCode } from "../_core/recruitCodes";
import { getRecruiterProfile } from "../_core/recruiterProfiles";

const partnerInputSchema = z.object({
  fullName: z.string().min(2).max(255),
  title: z.string().max(255).optional(),
  company: z.string().max(255).optional(),
  email: z.string().email().max(320),
  phone: z.string().max(32).optional(),
  headshotUrl: z.string().url().max(2000).optional().or(z.literal("").transform(() => undefined)),
  bio: z.string().max(2000).optional(),
});

export const referralPartnersRouter = router({
  // ─── PUBLIC ──────────────────────────────────────────────────────────

  /**
   * Public recruiter profile lookup for the /recruit/{slug} e-card.
   * Returns null for unknown slugs so the page can render a 404 state.
   * The recruit code is server-side-only joined here and never leaks the wrong
   * recruiter's code.
   */
  getRecruiterProfile: publicProcedure
    .input(z.object({ slug: z.string().min(1).max(32) }))
    .query(({ input }) => {
      return getRecruiterProfile(input.slug);
    }),

  /**
   * Public lookup for the e-business-card page at /p/:slug.
   *
   * Returns null instead of throwing so the page can render a 404 state.
   */
  getBySlug: publicProcedure
    .input(z.object({ slug: z.string().min(2).max(64) }))
    .query(async ({ input }) => {
      const partner = await getReferralPartnerBySlug(input.slug);
      if (!partner || partner.status !== "active") return null;
      // Strip internal fields from the public payload
      return {
        slug: partner.slug,
        fullName: partner.fullName,
        title: partner.title,
        company: partner.company,
        headshotUrl: partner.headshotUrl,
        bio: partner.bio,
        // Only expose phone/email if the partner opted in; for now always exposed for the card
        phone: partner.phone,
        email: partner.email,
      };
    }),

  /**
   * Self-serve partner signup at /refer/join (matches frontend page).
   * Returns the slug + asset URLs immediately so the partner can start sharing.
   */
  selfSignup: publicProcedure
    .input(
      partnerInputSchema.extend({
        payoutMethod: z.enum(["stripe_connect", "ach", "wise", "paypal"]).default("stripe_connect"),
      })
    )
    .mutation(async ({ input }) => {
      const email = input.email.toLowerCase();
      const existing = await getReferralPartnerByEmail(email);
      const partner = existing
        ? existing
        : await createReferralPartner({
            ...input,
            email,
            status: "pending",
            source: "self-serve",
            payoutMethod: input.payoutMethod,
          });
      if (!partner) {
        throw new TRPCError({
          code: "INTERNAL_SERVER_ERROR",
          message: "Could not create partner record",
        });
      }

      // Stripe Connect onboarding is a separate step the partner completes
      // from their partner dashboard. Until they finish it, commissions accrue
      // as `pending` and payouts are deferred to the next batch run.
      const payoutsReady = partner.stripeConnectStatus === "active";

      // Notify Alma + Alma so they can review / approve
      if (!existing) {
        await notifyOwner({
          title: `New Referral Partner signup: ${partner.fullName}`,
          content: `Name: ${partner.fullName}\nEmail: ${partner.email}\nCompany: ${partner.company ?? "\u2014"}\nPhone: ${partner.phone ?? "\u2014"}\nPayout: ${input.payoutMethod}\nSlug: ${partner.slug}\nStripe Connect status: ${partner.stripeConnectStatus}\n\nReview at /admin/partners\nCard preview: /p/${partner.slug}`,
        }).catch(() => {});
      }

      return {
        slug: partner.slug,
        fullName: partner.fullName,
        status: partner.status as "pending" | "active",
        cardUrl: `/p/${partner.slug}`,
        qrPngUrl: `/api/referral-partners/${partner.slug}/qr.png`,
        vcfUrl: `/api/referral-partners/${partner.slug}/contact.vcf`,
        payoutsReady,
      };
    }),

  /**
   * Public, read-only check the apply page calls on mount to decide whether
   * to render the signup form or the "Invitation only" gate. Returns just a
   * boolean + the recruiter id; never the code itself.
   */
  validateRecruitCode: publicProcedure
    .input(z.object({ code: z.string().max(128) }))
    .query(async ({ input }) => {
      const result = validateRecruitCode(input.code);
      return { valid: result.valid, recruiter: result.recruiter };
    }),

  selfServeJoin: publicProcedure
    .input(
      partnerInputSchema.extend({
        recruitCode: z.string().min(8).max(128),
      })
    )
    .mutation(async ({ input }) => {
      // Closed-recruit gate: every signup MUST present a valid recruit code.
      const codeCheck = validateRecruitCode(input.recruitCode);
      if (!codeCheck.valid) {
        throw new TRPCError({
          code: "FORBIDDEN",
          message: "This invite link is invalid or has been rotated. Talk to Alma to get a fresh link.",
        });
      }

      // Strip recruitCode — it's a credential, not a column.
      const { recruitCode: _rc, ...partnerData } = input;
      void _rc;

      const existing = await getReferralPartnerByEmail(partnerData.email.toLowerCase());
      if (existing) {
        // Idempotent: re-return the same slug if the email already exists
        return {
          ok: true,
          slug: existing.slug,
          status: existing.status,
          alreadyExisted: true,
        };
      }
      const created = await createReferralPartner({
        ...partnerData,
        email: partnerData.email.toLowerCase(),
        // Recruit code was valid — partner goes live the same minute
        status: "active",
        source: "self-serve",
        recruitedBy: codeCheck.recruiter, // "owner" | "alma"
      });
      if (!created) {
        throw new TRPCError({
          code: "INTERNAL_SERVER_ERROR",
          message: "Failed to create partner",
        });
      }
      // Notify Alma + Alma so they can review/approve
      await notifyOwner({
        title: `New Referral Partner signup: ${created.fullName}`,
        content: `Name: ${created.fullName}\nEmail: ${created.email}\nCompany: ${created.company ?? "—"}\nPhone: ${created.phone ?? "—"}\nSlug: ${created.slug}\n\nReview at /admin/partners`,
      }).catch(() => {});
      return {
        ok: true,
        slug: created.slug,
        status: created.status,
        alreadyExisted: false,
      };
    }),

  /**
   * Called by ScanDrawer (and any other lead form) to bind a prospect
   * email to the first-touch partner.
   *
   * First-touch wins. If the same email later arrives via a different partner,
   * we log a conflict + notify Alma + Alma to manually resolve.
   *
   * Returns the partner slug that "owns" this prospect after binding.
   */
  bindProspect: publicProcedure
    .input(
      z.object({
        prospectEmail: z.string().email(),
        currentTouchSlug: z.string().min(2).max(64),
      })
    )
    .mutation(async ({ input }) => {
      const prospectEmail = input.prospectEmail.toLowerCase();
      const currentPartner = await getReferralPartnerBySlug(input.currentTouchSlug);
      if (!currentPartner) {
        return { ownerSlug: null, conflict: false };
      }
      const firstTouch = await getFirstTouchForEmail(prospectEmail);
      if (!firstTouch) {
        // No prior touch on file — record this as the first touch
        await logAttributionConflict({
          prospectEmail,
          firstTouchPartnerSlug: currentPartner.slug,
          conflictingPartnerSlug: currentPartner.slug,
          firstTouchAt: new Date(),
          resolution: "first-touch",
          resolvedBy: "auto",
          resolvedAt: new Date(),
          notes: "Initial first-touch bind",
        });
        return { ownerSlug: currentPartner.slug, conflict: false };
      }
      // Already bound to a partner
      if (firstTouch.partnerSlug === currentPartner.slug) {
        return { ownerSlug: currentPartner.slug, conflict: false };
      }
      // CONFLICT: different partner touching same prospect later
      await logAttributionConflict({
        prospectEmail,
        firstTouchPartnerSlug: firstTouch.partnerSlug,
        conflictingPartnerSlug: currentPartner.slug,
        firstTouchAt: firstTouch.firstTouchAt,
        resolution: "pending",
        notes: "Awaiting Alma + Alma decision",
      });
      await notifyOwner({
        title: `Referral attribution conflict: ${prospectEmail}`,
        content: `Prospect: ${prospectEmail}\n\nFirst-touch partner: ${firstTouch.partnerSlug} (${firstTouch.firstTouchAt.toISOString()})\nConflicting partner: ${currentPartner.slug} (${new Date().toISOString()})\n\nDefault resolution: FIRST-TOUCH wins.\nOverride in /admin/partners → Conflicts queue.`,
      }).catch(() => {});
      return { ownerSlug: firstTouch.partnerSlug, conflict: true };
    }),

  // ─── ADMIN ──────────────────────────────────────────────────────────────

  adminList: adminProcedure
    .input(
      z.object({
        search: z.string().optional(),
        status: z.enum(["pending", "active", "paused", "rejected"]).optional(),
        limit: z.number().int().min(1).max(200).default(50),
        offset: z.number().int().min(0).default(0),
      })
    )
    .query(async ({ input }) => listReferralPartners(input)),

  adminCreate: adminProcedure
    .input(partnerInputSchema.extend({ slug: z.string().min(2).max(64).optional() }))
    .mutation(async ({ input }) => {
      const created = await createReferralPartner({
        ...input,
        email: input.email.toLowerCase(),
        status: "pending",
        source: "admin",
      });
      if (!created) {
        throw new TRPCError({
          code: "INTERNAL_SERVER_ERROR",
          message: "Failed to create partner",
        });
      }
      return created;
    }),

  adminBulkImport: adminProcedure
    .input(
      z.object({
        rows: z
          .array(partnerInputSchema)
          .min(1)
          .max(1000), // 1K rows per request; client batches for 10K
        autoApprove: z.boolean().default(false),
      })
    )
    .mutation(async ({ input, ctx }) => {
      const results = {
        created: 0,
        skipped: 0,
        errors: [] as { row: number; reason: string }[],
      };
      for (let i = 0; i < input.rows.length; i++) {
        const row = input.rows[i];
        try {
          const existing = await getReferralPartnerByEmail(row.email.toLowerCase());
          if (existing) {
            results.skipped++;
            continue;
          }
          const created = await createReferralPartner({
            ...row,
            email: row.email.toLowerCase(),
            status: input.autoApprove ? "active" : "pending",
            source: "csv-import",
            approvedAt: input.autoApprove ? new Date() : null,
            approvedByUserId: input.autoApprove ? ctx.user.id : null,
          });
          if (created) results.created++;
        } catch (err) {
          results.errors.push({
            row: i + 1,
            reason: err instanceof Error ? err.message : "Unknown error",
          });
        }
      }
      return results;
    }),

  adminUpdate: adminProcedure
    .input(
      z.object({
        id: z.number().int().positive(),
        patch: partnerInputSchema.partial().extend({
          stripeConnectAccountId: z.string().max(64).optional(),
          stripeConnectStatus: z
            .enum(["none", "pending", "active", "restricted"])
            .optional(),
          status: z.enum(["pending", "active", "paused", "rejected"]).optional(),
          notes: z.string().max(2000).optional(),
        }),
      })
    )
    .mutation(async ({ input }) => {
      const updated = await updateReferralPartner(input.id, input.patch);
      if (!updated) {
        throw new TRPCError({ code: "NOT_FOUND", message: "Partner not found" });
      }
      return updated;
    }),

  adminApprove: adminProcedure
    .input(z.object({ id: z.number().int().positive() }))
    .mutation(async ({ input, ctx }) => {
      const approved = await approveReferralPartner(input.id, ctx.user.id);
      if (!approved) {
        throw new TRPCError({ code: "NOT_FOUND", message: "Partner not found" });
      }
      return approved;
    }),

  /** List attribution conflicts for the admin Conflicts tab */
  adminListConflicts: adminProcedure
    .input(
      z.object({
        resolution: z
          .enum(["pending", "first-touch", "last-touch", "split"])
          .optional(),
        search: z.string().optional(),
        limit: z.number().int().min(1).max(200).default(50),
        offset: z.number().int().min(0).default(0),
      })
    )
    .query(async ({ input }) => listAttributionConflicts(input)),

  /** Resolve a specific attribution conflict from the admin Conflicts tab */
  adminResolveConflict: adminProcedure
    .input(
      z.object({
        id: z.number().int().positive(),
        resolution: z.enum(["first-touch", "last-touch", "split"]),
        winningPartnerSlug: z.string().min(2).max(64).optional(),
        notes: z.string().max(2000).optional(),
      })
    )
    .mutation(async ({ input, ctx }) => {
      const ok = await resolveAttributionConflict(input.id, {
        resolution: input.resolution,
        winningPartnerSlug: input.winningPartnerSlug,
        resolvedBy: ctx.user.email ?? `user-${ctx.user.id}`,
        notes: input.notes,
      });
      if (!ok) {
        throw new TRPCError({ code: "NOT_FOUND", message: "Conflict not found" });
      }
      return { ok: true };
    }),

  /** Convenience: re-generate a slug for a given partner */
  adminRegenerateSlug: adminProcedure
    .input(z.object({ id: z.number().int().positive() }))
    .mutation(async ({ input }) => {
      const slug = generatePartnerSlug(`partner-${input.id}`);
      const updated = await updateReferralPartner(input.id, { slug });
      if (!updated) {
        throw new TRPCError({ code: "NOT_FOUND", message: "Partner not found" });
      }
      return updated;
    }),

  // ── Stripe Connect onboarding ──────────────────────────────────
  // The partner identifies themselves via slug + the email they signed up with.
  // We hand them a one-time Stripe hosted onboarding URL which collects:
  //   - W-9 / tax info
  //   - KYC (identity verification)
  //   - Bank account for ACH payouts
  //   - 1099-NEC at year-end (Stripe files this automatically)
  // Phase 7 will harden this with proper magic-link auth.
  startConnectOnboarding: publicProcedure
    .input(
      z.object({
        slug: z.string().min(2).max(64),
        email: z.string().email().max(320),
        origin: z.string().url().max(2000),
      })
    )
    .mutation(async ({ input }) => {
      const partner = await getReferralPartnerBySlug(input.slug);
      if (!partner) {
        throw new TRPCError({ code: "NOT_FOUND", message: "Partner not found" });
      }
      if (partner.email.toLowerCase() !== input.email.toLowerCase()) {
        // Slug + email must match. This is the lightweight auth bar before
        // Phase 7 replaces it with proper magic-link sessions.
        throw new TRPCError({
          code: "UNAUTHORIZED",
          message:
            "That email doesn't match the email on file for this partner slug.",
        });
      }
      const { createConnectAccountForPartner, createConnectOnboardingLink } =
        await import("../_core/stripeConnect");
      // Reuse the existing acct_ id if we already have one for this partner;
      // otherwise create a fresh Express account. Persist the id on the row.
      let accountId = partner.stripeConnectAccountId;
      if (!accountId) {
        accountId = await createConnectAccountForPartner({
          email: partner.email,
          partnerSlug: partner.slug,
          fullName: partner.fullName,
        });
        await updateReferralPartner(partner.id, {
          stripeConnectAccountId: accountId,
          stripeConnectStatus: "pending",
        });
      }
      const returnUrl = `${input.origin}/portal/${partner.slug}/onboard/return`;
      const refreshUrl = `${input.origin}/portal/${partner.slug}/onboard`;
      const url = await createConnectOnboardingLink({
        accountId,
        returnUrl,
        refreshUrl,
      });
      return { url };
    }),

  // Lightweight public read of the partner's onboarding state so the portal
  // can show "Verified" / "Not yet started" without exposing PII.
  getConnectStatus: publicProcedure
    .input(z.object({ slug: z.string().min(2).max(64) }))
    .query(async ({ input }) => {
      const partner = await getReferralPartnerBySlug(input.slug);
      if (!partner) return null;
      return {
        slug: partner.slug,
        fullName: partner.fullName,
        hasAccount: Boolean(partner.stripeConnectAccountId),
        stripeConnectStatus: partner.stripeConnectStatus,
        payoutsEligible: partner.payoutsEligible,
      };
    }),

  // Called when Stripe redirects the partner back to /portal/:slug/onboard/return.
  // We do a one-shot pull from Stripe so the portal state is fresh even if the
  // account.updated webhook hasn't landed yet (Stripe sends both).
  refreshConnectStatus: publicProcedure
    .input(z.object({ slug: z.string().min(2).max(64) }))
    .mutation(async ({ input }) => {
      const partner = await getReferralPartnerBySlug(input.slug);
      if (!partner) {
        throw new TRPCError({ code: "NOT_FOUND", message: "Partner not found" });
      }
      if (!partner.stripeConnectAccountId) {
        return {
          stripeConnectStatus: partner.stripeConnectStatus,
          payoutsEligible: partner.payoutsEligible,
        };
      }
      const { fetchConnectAccountStatus } = await import(
        "../_core/stripeConnect"
      );
      const { deriveConnectStateFromAccount } = await import(
        "../db/referralPartners"
      );
      try {
        const fresh = await fetchConnectAccountStatus(
          partner.stripeConnectAccountId
        );
        const derived = deriveConnectStateFromAccount({
          detailsSubmitted: fresh.detailsSubmitted,
          chargesEnabled: fresh.chargesEnabled,
          payoutsEnabled: fresh.payoutsEnabled,
          disabledReason: fresh.disabledReason,
        });
        await updateReferralPartner(partner.id, derived);
        return derived;
      } catch {
        // Stripe sometimes rate-limits or the account isn't fully indexed
        // yet; gracefully return whatever we already have on file.
        return {
          stripeConnectStatus: partner.stripeConnectStatus,
          payoutsEligible: partner.payoutsEligible,
        };
      }
    }),
});
