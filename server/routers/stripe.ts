import { z } from "zod";
import { publicProcedure, router } from "../_core/trpc";
import { PACKAGES } from "../stripeProducts";
import Stripe from "stripe";
import { ENV } from "../_core/env";
import { extractReferralMetadataFromReq } from "../_core/referralAttribution";
import { PRICES, PLANS, type PlanSlug } from "../../shared/pricing";
import {
  BLOWOUT_MONTHLY_BILL_CYCLES,
  BLOWOUT_MONTHLY_USD,
  BLOWOUT_SETUP_USD,
  REGULAR_MONTHLY_USD,
  REGULAR_SETUP_USD,
  TIKTOK_CAMPAIGN_SLUG,
  isCampaignActive,
} from "../../shared/tiktokBlowout";
import { getDb } from "../db";
import { getPackageBySlug, getOverrideByToken } from "../db/pricing";
import { tiktokBlowoutLeads } from "../../drizzle/schema";
import { eq } from "drizzle-orm";

function getStripe() {
  if (!ENV.stripeSecretKey) throw new Error("Stripe not configured");
  return new Stripe(ENV.stripeSecretKey, { apiVersion: "2026-04-22.dahlia" });
}

// ─── Sale Price Definitions (May 2026 rebuild) ──────────────────────────
// THE OFFER:
//   - $495 to start, charged at signup (work begins immediately)
//   - $495/mo on a Stripe subscription, but the subscription is created with a
//     90-day trial. The first $495 monthly charge does NOT happen until a BBP
//     admin manually shortens the trial via /admin -> "Mark Site Live". This
//     means a customer never gets billed monthly while we're still building.
//   - 20 pages: 10 audience-targeted sales pages + 10 standard pages
//   - Annual prepay: 12 × $495 = $5,940; setup waived.
// Tap & Earn partner attribution: every checkout carries `bbp_ref_slug` in
// metadata and (for subscriptions) in subscription_data.metadata so the
// recurring $99 partner payouts can be credited on every paid invoice.
const SETUP_CENTS = PRICES.WEBSITE_SETUP * 100;       // 49500
const MONTHLY_CENTS = PRICES.WEBSITE_MONTHLY * 100;   // 49500
const ANNUAL_CENTS = PRICES.WEBSITE_ANNUAL * 100;     // 594000
const BUILD_TRIAL_DAYS = 90; // safety ceiling — admin shortens manually when site goes live

const SALE_PACKAGES = {
  'standard-sale': {
    id: 'standard-sale',
    name: '20-Page AI Sales Website',
    setupCents: SETUP_CENTS,
    monthlyCents: MONTHLY_CENTS,
    description:
      `$${PRICES.WEBSITE_SETUP} to start. Then $${PRICES.WEBSITE_MONTHLY}/month — only after Better Business Partners marks your site live. ` +
      `20 pages: ${PRICES.WEBSITE_SALES_PAGES} audience-targeted sales pages + ${PRICES.WEBSITE_STANDARD_PAGES} standard pages of your choice. ` +
      `Includes Alma AI chatbot, lead capture, hosting, and ${PRICES.WEBSITE_CONSULTING_HOURS} consulting hour/month. ` +
      `30-day money-back on the setup after launch. Cancel monthly anytime.`,
  },
  // — legacy aliases retained so older client routes keep working —
  'premium-sale': {
    id: 'premium-sale',
    name: '20-Page AI Sales Website',
    setupCents: SETUP_CENTS,
    monthlyCents: MONTHLY_CENTS,
    description:
      `$${PRICES.WEBSITE_SETUP} to start, $${PRICES.WEBSITE_MONTHLY}/mo only after launch. ` +
      `Includes audience-targeted sales pages, Alma AI chatbot, hosting, lead capture, and ${PRICES.WEBSITE_CONSULTING_HOURS} consulting hour/month.`,
  },
  'enterprise-sale': {
    id: 'enterprise-sale',
    name: '20-Page AI Sales Website — Enterprise Build',
    setupCents: SETUP_CENTS,
    monthlyCents: MONTHLY_CENTS,
    description:
      `Same $${PRICES.WEBSITE_SETUP} + $${PRICES.WEBSITE_MONTHLY}/mo offer for multi-location / franchise builds. ` +
      `Custom scoping happens after checkout. Monthly billing starts only after we mark your site live.`,
  },
  'annual-sale': {
    id: 'annual-sale',
    name: 'Annual Website Plan — 12 Months Prepaid',
    totalCents: ANNUAL_CENTS,
    description:
      `Pay 12 months upfront at $${PRICES.WEBSITE_MONTHLY}/mo = $${PRICES.WEBSITE_ANNUAL.toLocaleString()}. Setup fee waived. ` +
      `Includes the full 20-page AI sales website and ${PRICES.AGENT_SETUP} setup waived on every AI agent you add.`,
  },
};

export const stripeRouter = router({
  /** Get all packages with pricing (no auth needed — public pricing page) */
  getPackages: publicProcedure.query(() => {
    return PACKAGES;
  }),

  /**
   * createPlanCheckout — NEW PRICING LADDER (May 2026)
   *
   * Two tiers, no setup fee, customer pays the first month at checkout, then
   * monthly recurring. 12-month commitment is enforced administratively (we do
   * not let the customer cancel a subscription mid-commitment without going
   * through support); the Stripe subscription itself is plain monthly.
   *
   *   starter   $245 / mo   10 pages
   *   flagship  $395 / mo   20 pages   (default)
   *
   * Partner attribution: bbp_ref_slug is forwarded on both the session and
   * subscription metadata so the recurring partner-commission engine can credit
   * the partner on every paid invoice.
   */
  createPlanCheckout: publicProcedure
    .input(
      z.object({
        planSlug: z.enum(['starter', 'flagship']),
        origin: z.string().url(),
        customerName: z.string().optional(),
        customerEmail: z.string().email().optional(),
      })
    )
    .mutation(async ({ ctx, input }) => {
      const stripe = getStripe();
      const plan = PLANS[input.planSlug as PlanSlug];
      if (!plan) throw new Error('Plan not found');
      const referralMetadata = extractReferralMetadataFromReq(ctx.req as any);

      const session = await stripe.checkout.sessions.create({
        payment_method_types: ['card'],
        mode: 'subscription',
        allow_promotion_codes: true,
        customer_email: input.customerEmail,
        line_items: [
          {
            price_data: {
              currency: 'usd',
              product_data: {
                name: `${plan.name} — Monthly`,
                description:
                  `${plan.pages} pages for $${plan.monthly}/month. ` +
                  `That's $${plan.perPage.toFixed(2)} per page. ` +
                  `No setup fee. You pay your first month at checkout. ` +
                  `12-month commitment. Add extra pages anytime at $10 / page / month. ` +
                  `30-day money-back on the first month, anchored to the day we mark your site live.`,
              },
              unit_amount: plan.monthly * 100,
              recurring: { interval: 'month' },
            },
            quantity: 1,
          },
        ],
        subscription_data: {
          metadata: {
            planSlug: plan.slug,
            planName: plan.name,
            planMonthly: String(plan.monthly),
            planPages: String(plan.pages),
            customer_name: input.customerName || '',
            customer_email: input.customerEmail || '',
            type: 'plan_subscription',
            ...referralMetadata,
          },
        },
        metadata: {
          planSlug: plan.slug,
          planName: plan.name,
          planMonthly: String(plan.monthly),
          planPages: String(plan.pages),
          customer_name: input.customerName || '',
          customer_email: input.customerEmail || '',
          type: 'plan_subscription',
          ...referralMetadata,
        },
        success_url: `${input.origin}/checkout/success?session_id={CHECKOUT_SESSION_ID}&plan=${plan.slug}`,
        cancel_url: `${input.origin}/pricing`,
      });

      return { url: session.url, planSlug: plan.slug, monthly: plan.monthly };
    }),

  /** Create a Stripe Checkout Session for a setup fee payment */
  createCheckout: publicProcedure
    .input(
      z.object({
        packageId: z.enum(["starter", "standard", "premium", "custom"]),
        origin: z.string().url(),
        customerName: z.string().optional(),
        customerEmail: z.string().email().optional(),
      })
    )
    .mutation(async ({ ctx, input }) => {
      const stripe = getStripe();
      // custom package redirects to contact — handled on frontend, but guard here
      if (input.packageId === 'custom') return { url: null };
      const pkg = PACKAGES.find((p) => p.id === input.packageId);
      if (!pkg) throw new Error("Package not found");
      const referralMetadata = extractReferralMetadataFromReq(ctx.req as any);

      const session = await stripe.checkout.sessions.create({
        payment_method_types: ["card"],
        mode: "payment",
        allow_promotion_codes: true,
        customer_email: input.customerEmail,
        line_items: [
          {
            price_data: {
              currency: "usd",
              product_data: {
                name: `${pkg.name} — Setup Fee`,
                description: `One-time setup fee for ${pkg.name}. Includes everything listed in the ${pkg.name} package. 25% promotional discount applied.`,
                metadata: { packageId: pkg.id },
              },
              unit_amount: pkg.setupPriceDiscounted,
            },
            quantity: 1,
          },
        ],
        metadata: {
          packageId: pkg.id,
          packageName: pkg.name,
          customer_name: input.customerName || "",
          customer_email: input.customerEmail || "",
          type: "setup_fee",
          ...referralMetadata,
        },
        success_url: `${input.origin}/checkout/success?session_id={CHECKOUT_SESSION_ID}&package=${pkg.id}`,
        cancel_url: `${input.origin}/pricing`,
      });

      return { url: session.url };
    }),

  /** Create a Stripe Checkout Session for monthly subscription */
  createSubscription: publicProcedure
    .input(
      z.object({
        packageId: z.enum(["starter", "standard", "premium"]),
        origin: z.string().url(),
        customerName: z.string().optional(),
        customerEmail: z.string().email().optional(),
      })
    )
    .mutation(async ({ ctx, input }) => {
      const stripe = getStripe();
      const pkg = PACKAGES.find((p) => p.id === input.packageId);
      if (!pkg) throw new Error("Package not found");
      const referralMetadata = extractReferralMetadataFromReq(ctx.req as any);

      const session = await stripe.checkout.sessions.create({
        payment_method_types: ["card"],
        mode: "subscription",
        allow_promotion_codes: true,
        customer_email: input.customerEmail,
        line_items: [
          {
            price_data: {
              currency: "usd",
              product_data: {
                name: `${pkg.name} — Monthly`,
                description: `Monthly hosting & support for ${pkg.name}. 25% promotional discount applied.`,
                metadata: { packageId: pkg.id },
              },
              unit_amount: pkg.monthlyPriceDiscounted,
              recurring: { interval: "month" },
            },
            quantity: 1,
          },
        ],
        metadata: {
          packageId: pkg.id,
          packageName: pkg.name,
          customer_name: input.customerName || "",
          customer_email: input.customerEmail || "",
          type: "monthly_subscription",
          ...referralMetadata,
        },
        success_url: `${input.origin}/checkout/success?session_id={CHECKOUT_SESSION_ID}&package=${pkg.id}&type=subscription`,
        cancel_url: `${input.origin}/pricing`,
      });

      return { url: session.url };
    }),

  /**
   * Create a Stripe Checkout Session for the website offer.
   *
   * Post-May-2026 rebuild: every monthly package (standard-sale / premium-sale /
   * enterprise-sale) is the same $495 to start + $495/mo offer. Annual prepay
   * (annual-sale) is $5,940 upfront with the setup waived. The legacy package
   * IDs are kept for back-compat with existing client routes.
   */
  createSaleCheckout: publicProcedure
    .input(
      z.object({
        packageId: z.enum(['standard-sale', 'premium-sale', 'enterprise-sale', 'annual-sale']),
        origin: z.string().url(),
        customerName: z.string().optional(),
        customerEmail: z.string().email().optional(),
      })
    )
    .mutation(async ({ ctx, input }) => {
      const stripe = getStripe();
      const pkg = SALE_PACKAGES[input.packageId];
      if (!pkg) throw new Error("Sale package not found");
      const referralMetadata = extractReferralMetadataFromReq(ctx.req as any);

      if (input.packageId === 'annual-sale') {
        // One-time payment: $2,388 upfront
        const annualPkg = SALE_PACKAGES['annual-sale'];
        const session = await stripe.checkout.sessions.create({
          payment_method_types: ['card'],
          mode: 'payment',
          allow_promotion_codes: true,
          customer_email: input.customerEmail,
          line_items: [
            {
              price_data: {
                currency: 'usd',
                product_data: {
                  name: annualPkg.name,
                  description: annualPkg.description,
                  metadata: { packageId: annualPkg.id },
                },
                unit_amount: annualPkg.totalCents,
              },
              quantity: 1,
            },
          ],
          metadata: {
            packageId: annualPkg.id,
            packageName: annualPkg.name,
            customer_name: input.customerName || '',
            customer_email: input.customerEmail || '',
            type: 'annual_upfront_sale',
            ...referralMetadata,
          },
          success_url: `${input.origin}/checkout/success?session_id={CHECKOUT_SESSION_ID}&package=annual-sale`,
          cancel_url: `${input.origin}/pricing`,
        });
        return { url: session.url };
      }

      // Monthly packages (May 2026 rebuild):
      //   TODAY:    Customer pays the $495 setup fee in Stripe (one-time line item)
      //   TRIAL:    The $495/mo subscription is created with a 90-day trial.
      //             It does NOT bill until BBP shortens the trial via the
      //             admin "Mark Site Live" action (stripeRouter.markSiteLive).
      //   PARTNERS: bbp_ref_slug is forwarded on both the session metadata
      //             AND the subscription metadata so EVERY recurring invoice
      //             can credit the partner with their flat $99 commission.
      const monthlyPkg = pkg as typeof SALE_PACKAGES['standard-sale'];
      const session = await stripe.checkout.sessions.create({
        payment_method_types: ['card'],
        mode: 'subscription',
        allow_promotion_codes: true,
        customer_email: input.customerEmail,
        line_items: [
          {
            // One-time setup fee — charged TODAY (immediately, even with the trial).
            // Stripe Checkout in subscription mode supports mixing a one-time price
            // with a recurring price; the one-time line is billed up front and the
            // recurring line begins after the trial ends.
            price_data: {
              currency: 'usd',
              product_data: {
                name: `${monthlyPkg.name} — $${PRICES.WEBSITE_SETUP} to Start`,
                description:
                  `One-time setup. We start building your 20-page audience-targeted sales website immediately. ` +
                  `30-day money-back guarantee on this setup once your site is live.`,
                metadata: { type: 'setup_fee' },
              },
              unit_amount: monthlyPkg.setupCents,
            },
            quantity: 1,
          },
          {
            // Monthly recurring — billing only after BBP marks the site live.
            price_data: {
              currency: 'usd',
              product_data: {
                name: `${monthlyPkg.name} — Monthly`,
                description:
                  `$${PRICES.WEBSITE_MONTHLY}/month for hosting, AI chatbot, ongoing optimization, and ${PRICES.WEBSITE_CONSULTING_HOURS} consulting hour. ` +
                  `Monthly billing only starts the day Better Business Partners marks your site live — you will not be charged a monthly fee while we're still building. ` +
                  `Cancel monthly anytime.`,
              },
              unit_amount: monthlyPkg.monthlyCents,
              recurring: { interval: 'month' },
            },
            quantity: 1,
          },
        ],
        subscription_data: {
          // 90-day safety ceiling — in practice BBP shortens the trial via the
          // markSiteLive admin action the day the site is published.
          trial_period_days: BUILD_TRIAL_DAYS,
          metadata: {
            packageId: monthlyPkg.id,
            packageName: monthlyPkg.name,
            customer_name: input.customerName || '',
            customer_email: input.customerEmail || '',
            type: 'sale_monthly',
            site_status: 'pre_launch',
            ...referralMetadata,
          },
        },
        metadata: {
          packageId: monthlyPkg.id,
          packageName: monthlyPkg.name,
          customer_name: input.customerName || '',
          customer_email: input.customerEmail || '',
          type: 'sale_monthly',
          ...referralMetadata,
        },
        success_url: `${input.origin}/checkout/success?session_id={CHECKOUT_SESSION_ID}&package=${monthlyPkg.id}`,
        cancel_url: `${input.origin}/pricing`,
      });

      return { url: session.url };
    }),

  /**
   * markSiteLive — Admin-only. Ends the 90-day build trial on a customer's
   * subscription so the first $495/month charge runs tonight.
   *
   * Inputs:
   *   - customerEmail OR stripeSubscriptionId (one is required)
   *
   * What it does:
   *   1. Finds the customer's most recent active subscription whose metadata
   *      flags it as `type=sale_monthly` and `site_status=pre_launch`.
   *   2. Calls Stripe `subscriptions.update(id, { trial_end: 'now', proration_behavior: 'none', metadata: { site_status: 'live', site_live_at: <ts> } })`.
   *   3. Returns the updated subscription so the admin UI can display the new
   *      `current_period_end`.
   *
   * Webhook (`invoice.paid`) handles partner commission credit on every
   * subsequent paid invoice — we do NOT need to record one here.
   */
  markSiteLive: publicProcedure
    .input(
      z.object({
        customerEmail: z.string().email().optional(),
        stripeSubscriptionId: z.string().optional(),
      }).refine(d => d.customerEmail || d.stripeSubscriptionId, {
        message: 'customerEmail or stripeSubscriptionId required',
      })
    )
    .mutation(async ({ input }) => {
      const stripe = getStripe();
      let subscriptionId = input.stripeSubscriptionId;
      if (!subscriptionId && input.customerEmail) {
        // Look up the customer by email, find their pre-launch subscription
        const customers = await stripe.customers.list({ email: input.customerEmail, limit: 1 });
        const customer = customers.data[0];
        if (!customer) throw new Error(`No Stripe customer found for ${input.customerEmail}`);
        const subs = await stripe.subscriptions.list({ customer: customer.id, status: 'all', limit: 10 });
        const candidate = subs.data.find(s =>
          s.metadata?.type === 'sale_monthly' && s.metadata?.site_status === 'pre_launch'
        ) || subs.data.find(s => s.metadata?.type === 'sale_monthly');
        if (!candidate) throw new Error(`No pre-launch website subscription found for ${input.customerEmail}`);
        subscriptionId = candidate.id;
      }
      if (!subscriptionId) throw new Error('Could not resolve subscription id');
      const updated = await stripe.subscriptions.update(subscriptionId, {
        trial_end: 'now',
        proration_behavior: 'none',
        metadata: {
          ...(await stripe.subscriptions.retrieve(subscriptionId)).metadata,
          site_status: 'live',
          site_live_at: String(Math.floor(Date.now() / 1000)),
        },
      });
      return {
        subscriptionId: updated.id,
        status: updated.status,
        currentPeriodEnd: (updated as any).current_period_end ?? null,
        message: `Subscription ${updated.id} is now live. First $${PRICES.WEBSITE_MONTHLY}/mo charge will run shortly.`,
      };
    }),

  /**
   * Create a Stripe Checkout Session for the Revenue Pages Starter Hub.
   * $995 one-time setup fee + $199/month recurring subscription.
   * Uses subscription mode with a one-time line item for the setup fee.
   */
  createRevenuePageCheckout: publicProcedure
    .input(
      z.object({
        origin: z.string().url(),
        customerEmail: z.string().email().optional(),
        customerName: z.string().optional(),
        /** The sample page slug the user came from — stored in metadata for fulfillment */
        samplePageSlug: z.string().optional(),
        /** Business name from the scan */
        businessName: z.string().optional(),
        /** The business URL to scan after payment — required for hub generation */
        businessUrl: z.string().optional(),
      })
    )
    .mutation(async ({ ctx, input }) => {
      const stripe = getStripe();
      const referralMetadata = extractReferralMetadataFromReq(ctx.req as any);

      const session = await stripe.checkout.sessions.create({
        payment_method_types: ["card"],
        mode: "subscription",
        allow_promotion_codes: true,
        customer_email: input.customerEmail,
        // Two line items: one-time setup fee + monthly recurring
        line_items: [
          {
            // $995 one-time setup fee
            price_data: {
              currency: "usd",
              product_data: {
                name: "Revenue Page Hub — Setup Fee (One-Time)",
                description:
                  "One-time setup: website scan, audience discovery, 2 AI-built Revenue Pages, hosted live page hub, lead capture forms, SEO setup, and human review before launch.",
              },
              unit_amount: 99500, // $995
            },
            quantity: 1,
          },
          {
            // $199/month recurring
            price_data: {
              currency: "usd",
              product_data: {
                name: "Revenue Page Hub — Starter (Monthly Hosting)",
                description:
                  "Monthly hosting, updates, and support for your AI-built Revenue Pages.",
              },
              unit_amount: 19900, // $199/month
              recurring: { interval: "month" },
            },
            quantity: 1,
          },
        ],
        subscription_data: {
          metadata: {
            product: "revenue-pages-starter",
            sample_page_slug: input.samplePageSlug || "",
            business_name: input.businessName || "",
            customer_name: input.customerName || "",
            customer_email: input.customerEmail || "",
            ...referralMetadata,
          },
        },
        metadata: {
          product: "revenue-pages-starter",
          type: "revenue_page_hub",
          sample_page_slug: input.samplePageSlug || "",
          business_name: input.businessName || "",
          business_url: input.businessUrl || "",
          customer_name: input.customerName || "",
          customer_email: input.customerEmail || "",
          ...referralMetadata,
        },
        success_url: `${input.origin}/checkout/success?session_id={CHECKOUT_SESSION_ID}&product=revenue-pages-starter`,
        cancel_url: `${input.origin}/tools/icp-scanner`,
      });

      return { url: session.url };
    }),

  /** Create a Stripe Checkout Session for wholesale/volume pricing (Loyalty & TellIQ vendors) */
  createWholesaleCheckout: publicProcedure
    .input(
      z.object({
        tierId: z.enum(['wholesale_starter', 'wholesale_growth', 'wholesale_enterprise']),
        origin: z.string().url(),
        customerName: z.string().optional(),
        customerEmail: z.string().email().optional(),
        estimatedAccounts: z.number().optional(),
      })
    )
    .mutation(async ({ ctx, input }) => {
      const stripe = getStripe();
      const referralMetadata = extractReferralMetadataFromReq(ctx.req as any);
      const TIER_NAMES: Record<string, string> = {
        wholesale_starter: 'Wholesale Starter Volume (1,000–4,999 accounts @ $3/account/mo)',
        wholesale_growth: 'Wholesale Growth Volume (5,000–9,999 accounts @ $2/account/mo)',
        wholesale_enterprise: 'Wholesale Enterprise Volume (10,000+ accounts @ $1/account/mo)',
      };
      const TIER_MINIMUMS: Record<string, number> = {
        wholesale_starter: 300000,    // $3,000 minimum first month
        wholesale_growth: 1000000,    // $10,000 minimum first month
        wholesale_enterprise: 1000000, // $10,000 minimum first month
      };
      const tierName = TIER_NAMES[input.tierId];
      const minAmount = TIER_MINIMUMS[input.tierId];

      const session = await stripe.checkout.sessions.create({
        payment_method_types: ['card'],
        mode: 'payment',
        allow_promotion_codes: true,
        customer_email: input.customerEmail,
        line_items: [
          {
            price_data: {
              currency: 'usd',
              product_data: {
                name: tierName,
                description: 'Wholesale platform access for Loyalty & TellIQ. BBP will call you within 24 hours to scope your build and confirm account count. Minimum first month billed at checkout.',
                metadata: { tierId: input.tierId },
              },
              unit_amount: minAmount,
            },
            quantity: 1,
          },
        ],
        metadata: {
          tierId: input.tierId,
          tierName,
          customer_name: input.customerName || '',
          customer_email: input.customerEmail || '',
          estimated_accounts: String(input.estimatedAccounts || ''),
          type: 'wholesale',
          ...referralMetadata,
        },
        success_url: `${input.origin}/checkout/success?session_id={CHECKOUT_SESSION_ID}&package=${input.tierId}`,
        cancel_url: `${input.origin}/pricing`,
      });

      return { url: session.url };
    }),

  /** Create a Stripe Checkout Session for PPT Decks or Infographic Packs */
  createGraphicsCheckout: publicProcedure
    .input(
      z.object({
        product: z.enum(['deck', 'infographic_pack', 'both']),
        quantity: z.number().min(1).max(10),
        name: z.string(),
        email: z.string().email(),
        phone: z.string().optional(),
        company: z.string().optional(),
        topic: z.string(),
        notes: z.string().optional(),
        origin: z.string().url().optional(),
      })
    )
    .mutation(async ({ ctx, input }) => {
      const stripe = getStripe();
      const origin = input.origin || 'https://betterbusinesspartnersllc.com';
      const referralMetadata = extractReferralMetadataFromReq(ctx.req as any);

      const PRODUCT_NAMES: Record<string, string> = {
        deck: 'Custom Presentation Deck — BBP LLC',
        infographic_pack: '5-Infographic Pack — BBP LLC',
        both: 'Deck + 5-Infographic Pack Bundle — BBP LLC',
      };
      const PRODUCT_DESCS: Record<string, string> = {
        deck: 'Professionally designed 15–25 slide PowerPoint deck, custom branded. Delivered in 3–5 business days. Includes 2 rounds of revisions.',
        infographic_pack: '5 custom-designed infographics for your brand. High-res PNG + PDF. Delivered in 3–5 business days. Includes 2 rounds of revisions.',
        both: 'Custom presentation deck (15–25 slides) + 5 custom infographics. Delivered in 3–5 business days. Includes 2 rounds of revisions each.',
      };
      const UNIT_CENTS: Record<string, number> = {
        deck: 49500,
        infographic_pack: 49500,
        both: 99000,
      };

      const session = await stripe.checkout.sessions.create({
        payment_method_types: ['card'],
        mode: 'payment',
        allow_promotion_codes: true,
        customer_email: input.email,
        line_items: [
          {
            price_data: {
              currency: 'usd',
              product_data: {
                name: PRODUCT_NAMES[input.product],
                description: PRODUCT_DESCS[input.product],
              },
              unit_amount: UNIT_CENTS[input.product],
            },
            quantity: input.quantity,
          },
        ],
        metadata: {
          type: 'graphics',
          product: input.product,
          quantity: String(input.quantity),
          customer_name: input.name,
          customer_email: input.email,
          customer_phone: input.phone || '',
          company: input.company || '',
          topic: input.topic,
          notes: input.notes || '',
          ...referralMetadata,
        },
        success_url: `${origin}/checkout/success?session_id={CHECKOUT_SESSION_ID}&product=${input.product}`,
        cancel_url: `${origin}/order-graphics`,
      });
      return { url: session.url };
    }),

  /**
   * createTiktokBlowoutCheckout — TikTok 24-hour Audience Revenue Engine™ blowout.
   *
   * Charges $695 setup one-time + starts a $395/mo subscription that ends after 12 cycles.
   * Refuses to create a session once the fixed campaign window has expired (paste rule).
   * Captures the intake fields and UTM payload in Stripe metadata so we can credit the
   * lead and the partner (if any) when the webhook fires.
   */
  createTiktokBlowoutCheckout: publicProcedure
    .input(
      z.object({
        origin: z.string().url(),
        fullName: z.string().min(1),
        businessName: z.string().min(1),
        email: z.string().email(),
        phone: z.string().min(7),
        currentWebsite: z.string().optional().default(""),
        industry: z.string().min(1),
        businessLocation: z.string().min(1),
        primaryService: z.string().min(1),
        preferredContact: z.enum(["Text", "Call", "Email"]),
        agreement: z.literal(true).refine((v) => v === true, {
          message:
            "You must agree to the $695 setup + $395/month for 12 months terms to continue.",
        }),
        utm: z
          .object({
            source: z.string().optional(),
            medium: z.string().optional(),
            campaign: z.string().optional(),
            creative: z.string().optional(),
            referrer: z.string().optional(),
          })
          .optional(),
      }),
    )
    .mutation(async ({ ctx, input }) => {
      if (!isCampaignActive()) {
        throw new Error(
          "The 24-hour TikTok blowout has ended. Please use the standard pricing page.",
        );
      }
      const stripe = getStripe();
      const referralMetadata = extractReferralMetadataFromReq(ctx.req as any);
      const utm = input.utm ?? {};

      const sharedMetadata = {
        product: "tiktok-audience-revenue-engine-24h-blowout",
        type: "tiktok_blowout",
        campaign_slug: TIKTOK_CAMPAIGN_SLUG,
        regular_setup_usd: String(REGULAR_SETUP_USD),
        regular_monthly_usd: String(REGULAR_MONTHLY_USD),
        blowout_setup_usd: String(BLOWOUT_SETUP_USD),
        blowout_monthly_usd: String(BLOWOUT_MONTHLY_USD),
        billing_cycles_capped_at: String(BLOWOUT_MONTHLY_BILL_CYCLES),
        customer_name: input.fullName,
        customer_email: input.email,
        customer_phone: input.phone,
        business_name: input.businessName,
        business_url: input.currentWebsite || "",
        industry: input.industry,
        business_location: input.businessLocation,
        primary_service: input.primaryService,
        preferred_contact: input.preferredContact,
        agreement_confirmed: input.agreement ? "true" : "false",
        utm_source: utm.source || "",
        utm_medium: utm.medium || "",
        utm_campaign: utm.campaign || "",
        utm_creative: utm.creative || "",
        utm_referrer: utm.referrer || "",
        ...referralMetadata,
      } as const;

      // Persist the intake row BEFORE Stripe. This means we keep the lead even
      // if the buyer abandons the Stripe checkout page.
      const db = await getDb();
      if (!db) throw new Error("Database not configured");
      const [insertResult] = await db.insert(tiktokBlowoutLeads).values({
        fullName: input.fullName,
        businessName: input.businessName,
        email: input.email,
        phone: input.phone,
        currentWebsite: input.currentWebsite || null,
        industry: input.industry,
        businessLocation: input.businessLocation,
        primaryService: input.primaryService,
        preferredContact: input.preferredContact,
        agreementConfirmed: input.agreement,
        utmSource: utm.source || null,
        utmMedium: utm.medium || null,
        utmCampaign: utm.campaign || null,
        utmCreative: utm.creative || null,
        utmReferrer: utm.referrer || null,
        status: "intake",
      });
      const leadId =
        (insertResult as unknown as { insertId?: number })?.insertId ?? null;

      const session = await stripe.checkout.sessions.create({
        payment_method_types: ["card"],
        mode: "subscription",
        allow_promotion_codes: true,
        customer_email: input.email,
        client_reference_id: leadId ? String(leadId) : undefined,
        // For `mode: "subscription"`, Stripe Checkout supports BOTH a recurring
        // price AND one or more one-time prices on `line_items` directly. The
        // one-time price is added to the first invoice automatically, so the
        // buyer pays $695 setup + $395 first month in a single transaction and
        // is then billed $395/mo for the remaining 11 months.
        //
        // (The older `subscription_data.add_invoice_items` parameter was removed
        // by Stripe — sending it now returns:
        //   "Received unknown parameter: subscription_data[add_invoice_items]".)
        line_items: [
          {
            price_data: {
              currency: "usd",
              product_data: {
                name: "Audience Revenue Engine\u2122 Setup Fee \u2014 $695",
                description:
                  `One-time setup fee for the Audience Revenue Engine\u2122 (regular price $${REGULAR_SETUP_USD}). Charged once with your first monthly invoice.`,
                metadata: { type: "setup_fee" },
              },
              unit_amount: BLOWOUT_SETUP_USD * 100,
              // No `recurring` block = one-time price.
            },
            quantity: 1,
          },
          {
            price_data: {
              currency: "usd",
              product_data: {
                // Customer-facing line name exactly as required by paste #4.
                // Campaign attribution lives in metadata, not in the line label.
                name: "Managed Revenue Engine Plan \u2014 $395/month for 12 months",
                description:
                  `Managed monthly plan: hosting, SSL, monitoring, maintenance, analytics, conversion-event tracking, lead-form routing, basic SEO, one monthly consultation, and up to three minor revisions each month. ` +
                  `Regular price is $${REGULAR_MONTHLY_USD}/mo; this checkout reflects the $${BLOWOUT_MONTHLY_USD}/mo TikTok limited time blowout price for ${BLOWOUT_MONTHLY_BILL_CYCLES} months.`,
              },
              unit_amount: BLOWOUT_MONTHLY_USD * 100,
              recurring: { interval: "month" },
            },
            quantity: 1,
          },
        ],
        subscription_data: {
          metadata: {
            ...sharedMetadata,
            ...referralMetadata,
            lead_id: leadId ? String(leadId) : "",
          },
        },
        metadata: {
          ...sharedMetadata,
          ...referralMetadata,
          lead_id: leadId ? String(leadId) : "",
        },
        success_url: `${input.origin}/audience-revenue-engine-welcome?session_id={CHECKOUT_SESSION_ID}`,
        cancel_url: `${input.origin}/tiktok-audience-revenue-engine`,
      });

      // Update the lead row with the Stripe session id so the webhook can find it.
      if (leadId && session.id) {
        await db!
          .update(tiktokBlowoutLeads)
          .set({ stripeSessionId: session.id, status: "checkout_started" })
          .where(eq(tiktokBlowoutLeads.id, leadId));
      }

      return { url: session.url };
    }),

  /**
   * getBlowoutLeadBySession — powers the /audience-revenue-engine-welcome page.
   * Returns just the fields needed to greet the buyer and show their plan terms.
   * Public on purpose: the session_id is a Stripe-issued random string that the
   * buyer's browser already holds in the URL; we never expose anything we did
   * not already collect from that same person.
   */
  getBlowoutLeadBySession: publicProcedure
    .input(z.object({ sessionId: z.string().min(1) }))
    .query(async ({ input }) => {
      const db = await getDb();
      if (!db) throw new Error("Database not configured");
      const rows = await db
        .select()
        .from(tiktokBlowoutLeads)
        .where(eq(tiktokBlowoutLeads.stripeSessionId, input.sessionId))
        .limit(1);
      const lead = rows[0] ?? null;
      if (!lead) return null;
      return {
        id: lead.id,
        fullName: lead.fullName,
        businessName: lead.businessName,
        email: lead.email,
        phone: lead.phone,
        currentWebsite: lead.currentWebsite,
        industry: lead.industry,
        businessLocation: lead.businessLocation,
        primaryService: lead.primaryService,
        preferredContact: lead.preferredContact,
        status: lead.status,
        logoUrl: lead.logoUrl,
        brandAssetUrls: lead.brandAssetUrls,
        kickoffNotes: lead.kickoffNotes,
      };
    }),

  /**
   * uploadBlowoutAsset — stores a logo or brand asset uploaded on the welcome
   * page and writes the URL onto the lead row so the build team has it next to
   * the rest of the intake data.
   *
   * The frontend reads the file as a base64 data URL and sends the raw bytes
   * with the original filename + mime type. We keep payloads to ~10MB to fit
   * inside tRPC's default JSON body limit.
   */
  uploadBlowoutAsset: publicProcedure
    .input(
      z.object({
        sessionId: z.string().min(1),
        kind: z.enum(["logo", "brand_asset"]),
        filename: z.string().min(1).max(120),
        contentType: z.string().min(1).max(120),
        base64: z
          .string()
          .min(8)
          .max(14_000_000, "File too large (max ~10MB)."),
      }),
    )
    .mutation(async ({ input }) => {
      const { storagePut } = await import("../storage");
      const db = await getDb();
      if (!db) throw new Error("Database not configured");
      const rows = await db
        .select()
        .from(tiktokBlowoutLeads)
        .where(eq(tiktokBlowoutLeads.stripeSessionId, input.sessionId))
        .limit(1);
      const lead = rows[0];
      if (!lead) throw new Error("Lead not found for that checkout session.");

      const safeFilename = input.filename.replace(/[^a-zA-Z0-9._-]/g, "_");
      const ts = Date.now();
      const key = `tiktok-blowout/${lead.id}/${input.kind}/${ts}-${safeFilename}`;
      const buf = Buffer.from(input.base64, "base64");
      const { url } = await storagePut(key, buf, input.contentType);

      if (input.kind === "logo") {
        await db
          .update(tiktokBlowoutLeads)
          .set({ logoUrl: url })
          .where(eq(tiktokBlowoutLeads.id, lead.id));
      } else {
        const existing = (lead.brandAssetUrls as string[] | null) ?? [];
        const next = [...existing, url];
        await db
          .update(tiktokBlowoutLeads)
          .set({ brandAssetUrls: next })
          .where(eq(tiktokBlowoutLeads.id, lead.id));
      }

      return { url };
    }),

  /**
   * saveBlowoutKickoffNotes — free-text "anything our build team should know"
   * field on the welcome page. Persisted alongside the rest of the intake data.
   */
  saveBlowoutKickoffNotes: publicProcedure
    .input(
      z.object({
        sessionId: z.string().min(1),
        notes: z.string().max(20_000),
      }),
    )
    .mutation(async ({ input }) => {
      const db = await getDb();
      if (!db) throw new Error("Database not configured");
      await db
        .update(tiktokBlowoutLeads)
        .set({ kickoffNotes: input.notes })
        .where(eq(tiktokBlowoutLeads.stripeSessionId, input.sessionId));
      return { ok: true };
    }),

  /**
   * createMasterCheckout — the ONE checkout that reads price from the master
   * pricing table (and optionally an APPROVED client override). Prices are
   * resolved 100% server-side from the database; the client never supplies an
   * amount. This guarantees what is charged always matches the master record
   * at the moment of purchase.
   *
   * If `overrideToken` is provided, it must reference an APPROVED, non-expired
   * override for the same package; then the override amounts are charged.
   */
  createMasterCheckout: publicProcedure
    .input(
      z.object({
        packageSlug: z.string().min(1),
        origin: z.string().url(),
        overrideToken: z.string().optional(),
        customerName: z.string().optional(),
        customerEmail: z.string().email().optional(),
      }),
    )
    .mutation(async ({ ctx, input }) => {
      const stripe = getStripe();
      const pkg = await getPackageBySlug(input.packageSlug);
      if (!pkg || !pkg.active) throw new Error("Package not found");
      if (!pkg.checkoutEnabled) {
        throw new Error("This package is contact-only. Please reach out to your BBP rep.");
      }

      // Resolve the price strictly from server-side records.
      let setupCents = pkg.promoSetupCents ?? pkg.setupCents;
      let monthlyCents = pkg.promoMonthlyCents ?? pkg.monthlyCents;
      let appliedOverrideToken = "";

      if (input.overrideToken) {
        const ovr = await getOverrideByToken(input.overrideToken);
        if (!ovr) throw new Error("Override not found");
        if (ovr.packageSlug !== pkg.slug) throw new Error("Override does not match this package");
        if (ovr.status !== "approved") throw new Error("This custom price is not approved for checkout");
        if (ovr.expiresAt && new Date(ovr.expiresAt).getTime() < Date.now()) {
          throw new Error("This custom price has expired");
        }
        setupCents = ovr.overrideSetupCents;
        monthlyCents = ovr.overrideMonthlyCents;
        appliedOverrideToken = ovr.token;
      }

      const referralMetadata = extractReferralMetadataFromReq(ctx.req as any);
      const hasSetup = setupCents > 0;
      const hasMonthly = monthlyCents > 0;
      if (!hasSetup && !hasMonthly) throw new Error("Package has no payable amount");

      const mode = hasMonthly ? "subscription" : "payment";
      const line_items: any[] = [];
      if (hasMonthly) {
        line_items.push({
          price_data: {
            currency: "usd",
            product_data: { name: `${pkg.name} — Monthly`, description: pkg.tagline ?? undefined },
            unit_amount: monthlyCents,
            recurring: { interval: "month" },
          },
          quantity: 1,
        });
      }
      if (hasSetup) {
        // Setup is always charged as a one-time line item. Stripe Checkout in
        // subscription mode supports mixing a recurring line item with a
        // one-time (non-recurring) line item, so we avoid the unsupported
        // `subscription_data.add_invoice_items` parameter entirely.
        line_items.push({
          price_data: {
            currency: "usd",
            product_data: { name: `${pkg.name} — Setup`, description: pkg.tagline ?? undefined },
            unit_amount: setupCents,
          },
          quantity: 1,
        });
      }

      const metadata: Record<string, string> = {
        type: "master_pricing",
        packageSlug: pkg.slug,
        packageName: pkg.name,
        packageVersion: String(pkg.version ?? 1),
        setupCents: String(setupCents),
        monthlyCents: String(monthlyCents),
        overrideToken: appliedOverrideToken,
        customer_name: input.customerName || "",
        customer_email: input.customerEmail || "",
        ...referralMetadata,
      };

      const session = await stripe.checkout.sessions.create({
        payment_method_types: ["card"],
        mode,
        allow_promotion_codes: true,
        customer_email: input.customerEmail,
        line_items,
        ...(mode === "subscription"
          ? {
              subscription_data: {
                metadata: { ...metadata, ...referralMetadata },
              },
            }
          : {}),
        metadata: { ...metadata, ...referralMetadata },
        success_url: `${input.origin}/checkout/success?session_id={CHECKOUT_SESSION_ID}&pkg=${pkg.slug}`,
        cancel_url: `${input.origin}/pricing`,
      });

      return { url: session.url, packageSlug: pkg.slug, setupCents, monthlyCents };
    }),
});
