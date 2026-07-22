import { COOKIE_NAME } from "@shared/const";
import { almaRouter } from "./routers/alma";
import { crmRouter } from "./routers/crm";
import { campaignsRouter } from "./routers/campaigns";
import { portalRouter } from "./routers/portal";
import { shareRouter } from "./routers/share";
import { builderRouter } from "./routers/builder";
import { leadsRouter } from "./routers/leads";
import { stripeRouter } from "./routers/stripe";
import { newsletterRouter } from "./routers/newsletter";
import { icpScannerRouter } from "./routers/icpScanner";
import { agentBuilderRouter } from "./routers/agentBuilder";
import { samplePageRouter } from "./routers/samplePage";
import { hubRouter } from "./routers/hub";
import { websiteStudioRouter } from "./routers/websiteStudio";
import { averyRouter } from "./routers/avery";
import { bookSignupRouter } from "./routers/bookSignup";
import { deckBuilderRouter } from "./routers/deckBuilder";
import { investorRouter } from "./routers/investor";
import { commissionsRouter } from "./routers/commissions";
import { notificationsRouter } from "./routers/notifications";
import { socialRouter } from "./routers/social";
import { siteBuilderRouter } from "./routers/siteBuilder";
import { referralPartnersRouter } from "./routers/referralPartners";
import { partnerPayoutsRouter } from "./routers/partnerPayouts";
import { pageBriefsRouter } from "./routers/pageBriefs";
import { roiExportRouter } from "./routers/roiExport";
import { pricingRouter } from "./routers/pricing";
import { salescrmRouter } from "./routers/salescrm";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, router } from "./_core/trpc";

export const appRouter = router({
    // if you need to use socket.io, read and register route in server/_core/index.ts, all api should start with '/api/' so that the gateway can route correctly
  system: systemRouter,
  notifications: notificationsRouter,
  auth: router({
    me: publicProcedure.query(opts => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return {
        success: true,
      } as const;
    }),
  }),

  alma: almaRouter,
  builder: builderRouter,
  leads: leadsRouter,
  stripe: stripeRouter,
  newsletter: newsletterRouter,
  crm: crmRouter,
  campaigns: campaignsRouter,
  portal: portalRouter,
  share: shareRouter,
  icpScanner: icpScannerRouter,
  agentBuilder: agentBuilderRouter,
  samplePage: samplePageRouter,
  hub: hubRouter,
  websiteStudio: websiteStudioRouter,
  avery: averyRouter,
  deckBuilder: deckBuilderRouter,
  investor: investorRouter,
  bookSignup: bookSignupRouter,
  commissions: commissionsRouter,
  social: socialRouter,
  siteBuilder: siteBuilderRouter,
  referralPartners: referralPartnersRouter,
  partnerPayouts: partnerPayoutsRouter,
  pageBriefs: pageBriefsRouter,
  roiExport: roiExportRouter,
  pricing: pricingRouter,
  salescrm: salescrmRouter,
});

export type AppRouter = typeof appRouter;
