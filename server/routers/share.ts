/**
 * Public collateral-share router.
 *
 * The prospect-facing page at /s/:token is viewed by people who are NOT logged
 * in, so these procedures are public. `view` records an open and returns the
 * shared collateral + the rep's referral code (which the client stores in the
 * `bbp_share_token` + `bbp_ref_slug` cookies for purchase attribution).
 */
import { z } from "zod";
import { publicProcedure, router } from "../_core/trpc";
import * as portal from "../db/portal";

export const shareRouter = router({
  view: publicProcedure
    .input(z.object({ token: z.string().min(4).max(40) }))
    .query(async ({ input }) => {
      const share = await portal.recordShareOpen(input.token);
      if (!share || !share.active) return { found: false as const };
      const rep = await portal.getSalesRepByCode(share.repReferralCode);
      const campaign = share.campaignId ? await portal.getCampaign(share.campaignId) : null;
      return {
        found: true as const,
        token: share.token,
        repReferralCode: share.repReferralCode,
        repName: rep?.name ?? "Better Business Partners",
        title: share.title,
        message: share.message,
        items: (share.items ?? []) as Array<{ type: string; label: string; url: string }>,
        prospectName: share.prospectName,
        campaign: campaign
          ? { id: campaign.id, name: campaign.name, landingUrl: campaign.landingUrl }
          : null,
      };
    }),
});
