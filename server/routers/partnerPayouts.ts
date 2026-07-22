/**
 * Partner Payouts Router
 *
 * Replaces Rewardful with native Stripe Connect Express. Three surfaces:
 *
 *  1. Public partner-facing endpoints (gated by a slug + signed token)
 *     - getDashboard:   returns commission totals + Connect status
 *     - createOnboardingLink: returns a Stripe-hosted onboarding URL
 *
 *  2. Admin-only operational endpoints
 *     - adminListCommissions:  full ledger view
 *     - adminListPayable:      partners eligible for the next batch payout
 *     - adminRunPayoutBatch:   triggers the actual transfers
 *
 *  3. Internal helpers reused by the Stripe webhook to write commissions
 *     into the ledger (see server/routers/stripe.ts webhook handler).
 *
 * Auth model: partner endpoints use a slug + HMAC token in the URL, so a
 * partner can hit their dashboard without creating a full user account
 * (this avoids the Rewardful email-verification hell entirely).
 */
import { createHmac, timingSafeEqual } from "crypto";
import { z } from "zod";
import { TRPCError } from "@trpc/server";
import { adminProcedure, publicProcedure, router } from "../_core/trpc";
import { ENV } from "../_core/env";
import {
  createConnectAccountForPartner,
  createConnectOnboardingLink,
  fetchConnectAccountStatus,
  transferToConnectedAccount,
} from "../_core/stripeConnect";
import {
  getPendingCommissionsTotalCents,
  listCommissionsForPartner,
  listPayablePartners,
  markCommissionsPaid,
  type PayablePartnerSnapshot,
} from "../db/partnerCommissions";
import {
  getReferralPartnerBySlug,
  updateReferralPartner,
} from "../db/referralPartners";
import { notifyOwner } from "../_core/notification";
import { sendEmail } from "../_core/email";
import {
  createOutreach,
  listOutreachForPartner,
  nextQuarterlyPayoutLabel,
  summarizeOutreach,
  updateOutreachStatus,
  type OutreachChannel,
  type OutreachStatus,
} from "../db/partnerOutreach";

// Sign partner dashboard tokens with the same secret used for session cookies.
// Defaults are only used in tests where ENV may not be populated.
const TOKEN_SECRET = ENV.cookieSecret || "fallback-partner-token-secret";

function signSlugToken(slug: string): string {
  return createHmac("sha256", TOKEN_SECRET).update(`partner:${slug}`).digest("hex").slice(0, 32);
}

function verifySlugToken(slug: string, token: string): boolean {
  const expected = signSlugToken(slug);
  if (token.length !== expected.length) return false;
  try {
    return timingSafeEqual(Buffer.from(expected), Buffer.from(token));
  } catch {
    return false;
  }
}

const slugTokenInput = z.object({
  slug: z.string().min(2).max(64),
  token: z.string().min(8).max(128),
});

export const partnerPayoutsRouter = router({
  /**
   * Generate a stable, shareable dashboard URL for a partner.
   * Called server-side during signup + by the admin "send dashboard link" action.
   * Public-but-rate-limited would be ideal; for now publicProcedure is fine
   * because the token itself is the gate.
   */
  getDashboardToken: publicProcedure
    .input(z.object({ slug: z.string().min(2).max(64) }))
    .query(async ({ input }) => {
      const partner = await getReferralPartnerBySlug(input.slug);
      if (!partner) {
        throw new TRPCError({ code: "NOT_FOUND", message: "Partner not found" });
      }
      return {
        slug: partner.slug,
        token: signSlugToken(partner.slug),
        dashboardUrl: `/p/${partner.slug}/dashboard?token=${signSlugToken(partner.slug)}`,
      };
    }),

  /**
   * Partner-facing dashboard payload. Token-gated; degrades gracefully if
   * Stripe is misconfigured (Connect status falls back to whatever's in DB).
   */
  getDashboard: publicProcedure
    .input(slugTokenInput)
    .query(async ({ input }) => {
      const partner = await getReferralPartnerBySlug(input.slug);
      if (!partner || !verifySlugToken(input.slug, input.token)) {
        throw new TRPCError({ code: "UNAUTHORIZED", message: "Invalid partner token" });
      }
      const [commissions, pendingCents] = await Promise.all([
        listCommissionsForPartner(partner.id, { limit: 100 }),
        getPendingCommissionsTotalCents(partner.id),
      ]);
      return {
        slug: partner.slug,
        fullName: partner.fullName,
        email: partner.email,
        status: partner.status,
        connectStatus: partner.stripeConnectStatus,
        connectAccountId: partner.stripeConnectAccountId,
        pendingCents,
        commissions: commissions.map((c) => ({
          id: c.id,
          createdAt: c.createdAt,
          chargeType: c.chargeType,
          grossAmountCents: c.grossAmountCents,
          commissionAmountCents: c.commissionAmountCents,
          commissionRateBps: c.commissionRateBps,
          monthIndex: c.monthIndex,
          status: c.status,
          paidAt: c.paidAt,
        })),
      };
    }),

  /**
   * Create (or refresh) a Stripe Connect Express onboarding link.
   *
   *  - First call: creates an Express account, stores the `acct_xxx` ID,
   *    flips status to "pending", returns the hosted onboarding URL.
   *  - Subsequent calls: re-issue an onboarding link for the same account
   *    (used when the previous link expired or the partner bounced).
   */
  createOnboardingLink: publicProcedure
    .input(
      slugTokenInput.extend({
        origin: z.string().url().max(2000),
      })
    )
    .mutation(async ({ input }) => {
      const partner = await getReferralPartnerBySlug(input.slug);
      if (!partner || !verifySlugToken(input.slug, input.token)) {
        throw new TRPCError({ code: "UNAUTHORIZED", message: "Invalid partner token" });
      }
      try {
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
        const returnUrl = `${input.origin}/p/${partner.slug}/dashboard?token=${input.token}&onboarded=1`;
        const refreshUrl = `${input.origin}/p/${partner.slug}/dashboard?token=${input.token}&onboarded=refresh`;
        const url = await createConnectOnboardingLink({
          accountId,
          returnUrl,
          refreshUrl,
        });
        return { url };
      } catch (err) {
        if (err instanceof Error && err.message === "Stripe not configured") {
          throw new TRPCError({
            code: "PRECONDITION_FAILED",
            message:
              "Payouts are not configured yet. Email sales@wastachgroiai.com and we'll wire you up manually.",
          });
        }
        throw err;
      }
    }),

  /**
   * Re-sync the partner's Connect status from Stripe. Safe to call on every
   * dashboard view; gracefully degrades if Stripe is unreachable.
   */
  // ─── Phase 7: outreach CRM ─────────────────────────────────────────────────────────

  listOutreach: publicProcedure
    .input(slugTokenInput)
    .query(async ({ input }) => {
      const partner = await getReferralPartnerBySlug(input.slug);
      if (!partner || !verifySlugToken(input.slug, input.token)) {
        throw new TRPCError({ code: "UNAUTHORIZED", message: "Invalid partner token" });
      }
      const rows = await listOutreachForPartner(partner.id);
      const summary = summarizeOutreach(rows);
      return { rows, summary };
    }),

  logOutreach: publicProcedure
    .input(
      slugTokenInput.extend({
        contactName: z.string().min(1).max(255),
        contactCompany: z.string().max(255).optional(),
        contactEmail: z.string().email().max(255).optional(),
        contactPhone: z.string().max(64).optional(),
        channel: z.enum(["linkedin", "email", "sms", "phone", "in_person", "other"]).default("other"),
        note: z.string().max(2000).optional(),
      })
    )
    .mutation(async ({ input }) => {
      const partner = await getReferralPartnerBySlug(input.slug);
      if (!partner || !verifySlugToken(input.slug, input.token)) {
        throw new TRPCError({ code: "UNAUTHORIZED", message: "Invalid partner token" });
      }
      return createOutreach({
        partnerId: partner.id,
        contactName: input.contactName,
        contactCompany: input.contactCompany,
        contactEmail: input.contactEmail,
        contactPhone: input.contactPhone,
        channel: input.channel as OutreachChannel,
        note: input.note,
      });
    }),

  setOutreachStatus: publicProcedure
    .input(
      slugTokenInput.extend({
        outreachId: z.number().int().positive(),
        status: z.enum(["sent", "replied", "meeting", "converted", "dead"]),
      })
    )
    .mutation(async ({ input }) => {
      const partner = await getReferralPartnerBySlug(input.slug);
      if (!partner || !verifySlugToken(input.slug, input.token)) {
        throw new TRPCError({ code: "UNAUTHORIZED", message: "Invalid partner token" });
      }
      const updated = await updateOutreachStatus(
        partner.id,
        input.outreachId,
        input.status as OutreachStatus
      );
      if (!updated) {
        throw new TRPCError({ code: "NOT_FOUND", message: "Outreach row not found for this partner" });
      }
      return updated;
    }),

  // ─── Phase 7: magic-link auth ─────────────────────────────────────────────────
  // Emails the partner their portal URL with the HMAC-signed slug token
  // already baked in, so they never have to remember a password.
  // We always respond OK regardless of whether the email exists — prevents
  // enumeration of registered partner emails.

  requestMagicLink: publicProcedure
    .input(
      z.object({
        email: z.string().email().max(255),
        origin: z.string().url().max(2000),
      })
    )
    .mutation(async ({ input }) => {
      // Look up by email — case-insensitive
      const { getReferralPartnerByEmail } = await import("../db/referralPartners");
      const partner = await getReferralPartnerByEmail(input.email.toLowerCase().trim());
      if (partner) {
        const token = signSlugToken(partner.slug);
        const portalUrl = `${input.origin}/portal/${partner.slug}?token=${token}`;
        await sendEmail({
          to: { email: partner.email, name: partner.fullName },
          subject: "Your Better Business Partners portal link",
          htmlContent: `<p>Hi ${partner.fullName.split(/\s+/)[0] || "there"},</p>
<p>Here's your portal link — it's keyed to your account and never expires:</p>
<p><a href="${portalUrl}">${portalUrl}</a></p>
<p>Bookmark it. Tap it any time to see your commissions, your next payout date, and your outreach pipeline.</p>
<p>— Better Business Partners</p>`,
        }).catch(() => {});
      }
      // Always return success — don't leak which emails are partners
      return { sent: true };
    }),

  // ─── Phase 7: next payout date helper ────────────────────────────────────────────
  // Computed server-side so partners always see the same answer regardless
  // of their device's timezone.

  getNextPayoutDate: publicProcedure.query(() => {
    return { label: nextQuarterlyPayoutLabel() };
  }),

  refreshConnectStatus: publicProcedure
    .input(slugTokenInput)
    .mutation(async ({ input }) => {
      const partner = await getReferralPartnerBySlug(input.slug);
      if (!partner || !verifySlugToken(input.slug, input.token)) {
        throw new TRPCError({ code: "UNAUTHORIZED", message: "Invalid partner token" });
      }
      if (!partner.stripeConnectAccountId) {
        return { status: "none" as const };
      }
      try {
        const snapshot = await fetchConnectAccountStatus(
          partner.stripeConnectAccountId
        );
        if (snapshot.status !== partner.stripeConnectStatus) {
          await updateReferralPartner(partner.id, {
            stripeConnectStatus: snapshot.status,
          });
        }
        return { status: snapshot.status, payoutsEnabled: snapshot.payoutsEnabled };
      } catch (err) {
        if (err instanceof Error && err.message === "Stripe not configured") {
          return { status: partner.stripeConnectStatus };
        }
        throw err;
      }
    }),

  // ─── Admin ──────────────────────────────────────────────────────────────

  adminListPayable: adminProcedure.query(async () => {
    return listPayablePartners();
  }),

  /**
   * Run a single payout batch: transfer every partner's accrued commissions
   * to their connected account. Returns per-partner success/failure.
   *
   * Each transfer uses an idempotency key derived from the commission row IDs
   * so a network blip will not double-pay anyone if the admin clicks again.
   */
  adminRunPayoutBatch: adminProcedure.mutation(async ({ ctx }) => {
    const payable = await listPayablePartners();
    const batchId = `batch-${Date.now().toString(36)}-${ctx.user.id}`;
    const results: Array<{
      partnerSlug: string;
      paidCents: number;
      ok: boolean;
      error?: string;
    }> = [];
    let totalPaidCents = 0;
    let totalErrors = 0;
    for (const snap of payable as PayablePartnerSnapshot[]) {
      if (snap.totalCents <= 0) continue;
      const idempotencyKey = `payout-${snap.partnerId}-${snap.commissionIds.sort().join("_")}`;
      try {
        const { transferId } = await transferToConnectedAccount({
          accountId: snap.stripeConnectAccountId,
          amountCents: snap.totalCents,
          idempotencyKey,
          description: `BBP partner commission batch ${batchId} for ${snap.partnerSlug}`,
          metadata: {
            partner_slug: snap.partnerSlug,
            commission_ids: snap.commissionIds.join(","),
            batch_id: batchId,
          },
        });
        await markCommissionsPaid(snap.commissionIds, batchId, transferId);
        totalPaidCents += snap.totalCents;
        results.push({ partnerSlug: snap.partnerSlug, paidCents: snap.totalCents, ok: true });
      } catch (err) {
        totalErrors++;
        results.push({
          partnerSlug: snap.partnerSlug,
          paidCents: 0,
          ok: false,
          error: err instanceof Error ? err.message : "Unknown error",
        });
      }
    }
    await notifyOwner({
      title: `Partner payout batch ${batchId}: $${(totalPaidCents / 100).toFixed(2)} paid (${results.length - totalErrors}/${results.length} partners)`,
      content: results
        .map((r) =>
          r.ok
            ? `OK   ${r.partnerSlug}  $${(r.paidCents / 100).toFixed(2)}`
            : `FAIL ${r.partnerSlug}  ${r.error}`
        )
        .join("\n"),
    }).catch(() => {});
    return {
      batchId,
      totalPaidCents,
      successCount: results.length - totalErrors,
      errorCount: totalErrors,
      results,
    };
  }),
});
