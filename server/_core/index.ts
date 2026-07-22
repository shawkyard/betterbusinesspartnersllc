import "dotenv/config";
import express from "express";
import { createServer } from "http";
import net from "net";
import { createExpressMiddleware } from "@trpc/server/adapters/express";
import { registerOAuthRoutes } from "./oauth";
import { registerStorageProxy } from "./storageProxy";
import { appRouter } from "../routers";
import { createContext } from "./context";
import { serveStatic, setupVite } from "./vite";
import { getSiteBySubdomain, submitSiteLead } from "../db";
import { notifyOwner } from "./notification";
import Stripe from "stripe";
import { ENV } from "./env";
import { getDb } from "../db";
import { hubOrders } from "../../drizzle/schema";
import { eq } from "drizzle-orm";
import { generateHubInBackground } from "../routers/hub";
import almaAIPdfRouter from "../almaAIPdf";
import { referralPartnersExpress } from "./referralPartnersExpress";
import { pricingExpress } from "./pricingExpress";
import { registerCampaignLinks } from "./campaignLinks";
import { registerTeamAuth } from "./teamAuth";

function isPortAvailable(port: number): Promise<boolean> {
  return new Promise(resolve => {
    const server = net.createServer();
    server.listen(port, () => {
      server.close(() => resolve(true));
    });
    server.on("error", () => resolve(false));
  });
}

async function findAvailablePort(startPort: number = 3000): Promise<number> {
  for (let port = startPort; port < startPort + 20; port++) {
    if (await isPortAvailable(port)) {
      return port;
    }
  }
  throw new Error(`No available port found starting from ${startPort}`);
}

async function startServer() {
  const app = express();
  const server = createServer(app);

  // ── Stripe Webhook (MUST be before express.json()) ──────────────────────────
  app.post("/api/stripe/webhook", express.raw({ type: "application/json" }), async (req, res) => {
    const sig = req.headers["stripe-signature"];
    if (!sig || !ENV.stripeWebhookSecret || !ENV.stripeSecretKey) {
      res.status(400).send("Webhook not configured");
      return;
    }
    let event: Stripe.Event;
    try {
      const stripe = new Stripe(ENV.stripeSecretKey, { apiVersion: "2026-04-22.dahlia" });
      event = stripe.webhooks.constructEvent(req.body, sig, ENV.stripeWebhookSecret);
    } catch (err: any) {
      console.error("[Stripe Webhook] Signature verification failed:", err.message);
      res.status(400).send(`Webhook Error: ${err.message}`);
      return;
    }
    // Handle test events
    if (event.id.startsWith("evt_test_")) {
      console.log("[Stripe Webhook] Test event detected");
      res.json({ verified: true });
      return;
    }
    console.log(`[Stripe Webhook] Event: ${event.type} (${event.id})`);
    try {
      if (event.type === "checkout.session.completed") {
        const session = event.data.object as Stripe.Checkout.Session;
        const product = session.metadata?.product || "";
        const packageId = session.metadata?.packageId || "unknown";
        const packageName = session.metadata?.packageName || "Unknown Package";
        const customerEmail = session.metadata?.customer_email || session.customer_email || "N/A";
        const customerName = session.metadata?.customer_name || "N/A";
        const type = session.metadata?.type || "setup_fee";
        const amount = session.amount_total ? `$${(session.amount_total / 100).toFixed(2)}` : "N/A";

        // ── Commission ledger: record an entry for this charge if it can be
        //    attributed to a partner. We use the slug from session metadata
        //    OR a previously bound first-touch on this prospect email.
        // ─────────────────────────────────────────────────────────────────────
        try {
          if (session.amount_total && session.amount_total > 0) {
            const {
              getReferralPartnerBySlug,
              getFirstTouchForEmail,
            } = await import("../db/referralPartners");
            const {
              recordCommission,
              commissionAmountCentsFor,
              setupCommissionPayableAfter,
              subscriptionCommissionPayableAfter,
            } = await import(
              "../db/partnerCommissions"
            );
            const metaSlug = session.metadata?.bbp_ref_slug;
            const firstTouch =
              customerEmail && customerEmail !== "N/A"
                ? await getFirstTouchForEmail(customerEmail.toLowerCase())
                : null;
            // First-touch always wins for commissions.
            const creditedSlug = firstTouch?.partnerSlug ?? metaSlug;
            if (creditedSlug) {
              const partner = await getReferralPartnerBySlug(creditedSlug);
              if (partner && partner.status !== "rejected") {
                const chargeType: "setup_fee" | "subscription_initial" | "one_time" =
                  type === "setup_fee"
                    ? "setup_fee"
                    : type === "one_time" || type === "upfront"
                      ? "one_time"
                      : "subscription_initial";
                const { rateBps, amountCents } = commissionAmountCentsFor({
                  chargeType,
                  monthIndex: 0,
                  grossAmountCents: session.amount_total,
                });
                if (amountCents > 0) {
                  // Payout-timing rule:
                  //   * setup / one-time → hold 30 days after the card clears
                  //   * subscription_initial → release on the next quarter close
                  const chargeClearedAt = new Date();
                  const payableAfter =
                    chargeType === "subscription_initial"
                      ? subscriptionCommissionPayableAfter(chargeClearedAt)
                      : setupCommissionPayableAfter(chargeClearedAt);
                  const holdReason: "setup_30day" | "none" =
                    chargeType === "subscription_initial" ? "none" : "setup_30day";
                  await recordCommission({
                    partnerId: partner.id,
                    partnerSlug: partner.slug,
                    stripeChargeId: session.id,
                    stripeCustomerId:
                      typeof session.customer === "string" ? session.customer : null,
                    chargeType,
                    monthIndex: 0,
                    grossAmountCents: session.amount_total,
                    commissionRateBps: rateBps,
                    commissionAmountCents: amountCents,
                    status: "held",
                    payableAfter,
                    holdReason,
                    notes: `prospect=${customerEmail.toLowerCase()}`,
                  });
                  console.log(
                    `[Stripe Webhook] Recorded $${(amountCents / 100).toFixed(2)} commission for ${partner.slug} on ${session.id}`
                  );
                }
              }
            }
          }
        } catch (commErr) {
          console.error("[Stripe Webhook] Commission ledger error:", commErr);
        }

        // ── Collateral-share attribution: credit the sales rep whose share link
        //    this prospect arrived through. Independent of the partner program. ──
        try {
          if (session.amount_total && session.amount_total > 0) {
            const shareToken = session.metadata?.bbp_share_token;
            const refSlugForShare = session.metadata?.bbp_ref_slug;
            const emailForShare =
              customerEmail && customerEmail !== "N/A" ? customerEmail.toLowerCase() : null;
            if (shareToken || refSlugForShare || emailForShare) {
              const { attributeShareConversion } = await import("../db/portal");
              const result = await attributeShareConversion({
                token: shareToken ?? null,
                repReferralCode: refSlugForShare ?? null,
                prospectEmail: emailForShare,
                revenueCents: session.amount_total,
              });
              if (result) {
                console.log(
                  `[Stripe Webhook] Credited rep ${result.repReferralCode} $${(result.commissionCents / 100).toFixed(2)} via share ${result.shareId} on ${session.id}`,
                );
              }
            }
          }
        } catch (shareErr) {
          console.error("[Stripe Webhook] Collateral-share attribution error:", shareErr);
        }

        // ── Sales Kit attribution: credit the kit (and its rep) this prospect
        //    arrived through. The kit token is carried in checkout metadata
        //    (bbp_kit_token) when the prospect checks out from a /k/:token page. ──
        try {
          const kitToken = session.metadata?.bbp_kit_token;
          if (kitToken && session.amount_total && session.amount_total > 0) {
            const { attributeKitPurchase } = await import("../db/salescrm");
            const updated = await attributeKitPurchase(kitToken, session.amount_total);
            if (updated) {
              console.log(
                `[Stripe Webhook] Attributed $${(session.amount_total / 100).toFixed(2)} kit purchase to kit ${kitToken} on ${session.id}`,
              );
            }
          }
        } catch (kitErr) {
          console.error("[Stripe Webhook] Kit purchase attribution error:", kitErr);
        }

        // ── Master-pricing client override: mark as purchased ──────────────
        try {
          const overrideToken = session.metadata?.overrideToken;
          if (overrideToken && session.amount_total && session.amount_total > 0) {
            const { markOverridePurchased } = await import("../db/pricing");
            await markOverridePurchased(overrideToken, session.amount_total);
            console.log(`[Stripe Webhook] Marked override ${overrideToken} purchased on ${session.id}`);
          }
        } catch (ovrErr) {
          console.error("[Stripe Webhook] Override purchase marking error:", ovrErr);
        }

        // ── Referral attribution binding (first-touch wins; log conflict on mismatch) ──
        const refSlug = session.metadata?.bbp_ref_slug;
        if (refSlug && customerEmail && customerEmail !== "N/A") {
          try {
            const { getReferralPartnerBySlug, getFirstTouchForEmail, logAttributionConflict } =
              await import("../db/referralPartners");
            const partner = await getReferralPartnerBySlug(refSlug);
            if (partner) {
              const firstTouch = await getFirstTouchForEmail(customerEmail.toLowerCase());
              if (!firstTouch) {
                // First time we've seen this prospect — lock first-touch to this partner
                await logAttributionConflict({
                  prospectEmail: customerEmail.toLowerCase(),
                  firstTouchPartnerSlug: partner.slug,
                  conflictingPartnerSlug: partner.slug,
                  firstTouchAt: new Date(),
                  resolution: "first-touch",
                  resolvedBy: "stripe-webhook",
                  resolvedAt: new Date(),
                  notes: `Bound on checkout.session.completed: ${session.id}`,
                });
              } else if (firstTouch.partnerSlug !== partner.slug) {
                // CONFLICT: a different partner is being credited at conversion time
                await logAttributionConflict({
                  prospectEmail: customerEmail.toLowerCase(),
                  firstTouchPartnerSlug: firstTouch.partnerSlug,
                  conflictingPartnerSlug: partner.slug,
                  firstTouchAt: firstTouch.firstTouchAt,
                  resolution: "pending",
                  notes: `Conflict on checkout: ${session.id}. Default = first-touch wins.`,
                });
                await notifyOwner({
                  title: `Referral attribution CONFLICT on paid checkout: ${customerEmail}`,
                  content: `Prospect: ${customerEmail}\n\nFirst-touch partner: ${firstTouch.partnerSlug} (${firstTouch.firstTouchAt.toISOString()})\nConflicting partner at conversion: ${partner.slug}\n\nAmount: ${amount}\nSession: ${session.id}\n\nDefault: FIRST-TOUCH wins. Resolve at /admin/partners \u2192 Conflicts.`,
                }).catch(() => {});
              }
            }
          } catch (refErr) {
            console.error("[Stripe Webhook] Referral binding error:", refErr);
          }
        }

        if (product === "revenue_page_hub") {
          // Revenue Page Hub purchase — update order and trigger generation
          const orderId = parseInt(session.metadata?.order_id || "0");
          const businessName = session.metadata?.business_name || "N/A";
          const businessUrl = session.metadata?.business_url || "";
          if (orderId) {
            const db = await getDb();
            if (db) {
              await db.update(hubOrders)
                .set({ stripePaymentId: session.id, status: "paid", progressStatus: "scanning" })
                .where(eq(hubOrders.id, orderId));
              // Trigger background generation (non-blocking)
              generateHubInBackground(orderId).catch(err =>
                console.error("[Hub Webhook] Background generation error:", err)
              );
            }
          }
          await notifyOwner({
            title: `🎉 New Revenue Page Hub Purchase!`,
            content: `Customer: ${customerName}\nEmail: ${customerEmail}\nBusiness: ${businessName}\nURL: ${businessUrl}\nAmount: ${amount}\nOrder ID: ${orderId}\nSession ID: ${session.id}\n\nGeneration has started automatically. Check /hub-admin to review.`,
          });
        } else {
          // Standard package purchase
          await notifyOwner({
            title: `💳 New Payment: ${packageName}`,
            content: `Customer: ${customerName}\nEmail: ${customerEmail}\nPackage: ${packageName} (${packageId})\nType: ${type}\nAmount: ${amount}\nSession ID: ${session.id}`,
          });
        }
      }

      // ── invoice.paid: every recurring $495/mo charge once the site is live ──
      // This is the heart of Tap & Earn's recurring revenue: a partner gets
      // their flat $99 commission credited on EACH paid monthly invoice, not
      // just the initial setup. We dedupe on `stripeChargeId = invoice.id`.
      if (event.type === "invoice.paid") {
        try {
          const invoice = event.data.object as Stripe.Invoice;
          if ((invoice.amount_paid || 0) > 0 && (invoice as any).subscription) {
            const stripe = new Stripe(ENV.stripeSecretKey!, { apiVersion: "2026-04-22.dahlia" });
            const subscriptionId = typeof (invoice as any).subscription === "string"
              ? (invoice as any).subscription as string
              : ((invoice as any).subscription as any)?.id;
            if (subscriptionId) {
              const subscription = await stripe.subscriptions.retrieve(subscriptionId);
              const subMeta = subscription.metadata || {};
              const refSlug = subMeta.bbp_ref_slug;
              const customerEmail = (invoice.customer_email || subMeta.customer_email || "").toLowerCase();
              const isWebsiteSubscription = subMeta.type === "sale_monthly";
              if (isWebsiteSubscription && (refSlug || customerEmail)) {
                const {
                  getReferralPartnerBySlug,
                  getFirstTouchForEmail,
                } = await import("../db/referralPartners");
                const {
                  recordCommission,
                  commissionAmountCentsFor,
                  subscriptionCommissionPayableAfter,
                } = await import(
                  "../db/partnerCommissions"
                );
                const firstTouch = customerEmail
                  ? await getFirstTouchForEmail(customerEmail)
                  : null;
                const creditedSlug = firstTouch?.partnerSlug ?? refSlug;
                if (creditedSlug) {
                  const partner = await getReferralPartnerBySlug(creditedSlug);
                  if (partner && partner.status !== "rejected") {
                    const { rateBps, amountCents } = commissionAmountCentsFor({
                      chargeType: "subscription_renewal",
                      monthIndex: 1,
                      grossAmountCents: invoice.amount_paid,
                    });
                    if (amountCents > 0) {
                      // Subscription-invoice commissions release on the next quarterly close.
                      // If this partner is currently 'paused_inactive' (no qualifying referral
                      // in the rolling year), the row is held with reason 'partner_inactive'
                      // and the activity-rule cron will release it once they re-qualify.
                      const chargeClearedAt = new Date();
                      const payableAfter = subscriptionCommissionPayableAfter(chargeClearedAt);
                      const isPartnerInactive = partner.activityStatus === "paused_inactive";
                      await recordCommission({
                        partnerId: partner.id,
                        partnerSlug: partner.slug,
                        stripeChargeId: invoice.id || `invoice_${event.id}`,
                        stripeCustomerId:
                          typeof invoice.customer === "string" ? invoice.customer : null,
                        chargeType: "subscription_renewal",
                        monthIndex: 1,
                        grossAmountCents: invoice.amount_paid,
                        commissionRateBps: rateBps,
                        commissionAmountCents: amountCents,
                        status: "held",
                        payableAfter,
                        holdReason: isPartnerInactive ? "partner_inactive" : "none",
                        notes: `invoice=${invoice.id} sub=${subscriptionId} email=${customerEmail}`,
                      });
                      console.log(
                        `[Stripe Webhook] Recorded recurring $${(amountCents / 100).toFixed(2)} commission for ${partner.slug} on invoice ${invoice.id}`
                      );
                    }
                  }
                }
              }
            }
          }
        } catch (recurErr) {
          console.error("[Stripe Webhook] invoice.paid commission error:", recurErr);
        }
      }

      // ── Stripe Connect Express: account state machine ───────────────────
      // Fires whenever the partner's hosted onboarding flow advances
      // (W-9 submitted, KYC cleared, bank attached) OR Stripe restricts the
      // account. We translate the raw account fields into our own state and
      // patch the partner row. Idempotent.
      if (event.type === "account.updated") {
        try {
          const account = event.data.object as Stripe.Account;
          const { applyConnectAccountUpdate } = await import(
            "../db/referralPartners"
          );
          const patched = await applyConnectAccountUpdate({
            stripeConnectAccountId: account.id,
            detailsSubmitted: account.details_submitted,
            chargesEnabled: account.charges_enabled,
            payoutsEnabled: account.payouts_enabled,
            disabledReason: account.requirements?.disabled_reason ?? null,
          });
          if (patched) {
            console.log(
              `[Stripe Webhook] account.updated → partner ${patched.slug} now ${patched.stripeConnectStatus} (payoutsEligible=${patched.payoutsEligible})`
            );
          } else {
            console.log(
              `[Stripe Webhook] account.updated for ${account.id} — no matching partner row (ignored)`
            );
          }
        } catch (connectErr) {
          console.error(
            "[Stripe Webhook] account.updated handler error:",
            connectErr
          );
        }
      }
    } catch (err) {
      console.error("[Stripe Webhook] Handler error:", err);
    }
    res.json({ received: true });
  });

  // Configure body parser with larger size limit for file uploads
  app.use(express.json({ limit: "50mb" }));
  app.use(express.urlencoded({ limit: "50mb", extended: true }));
  registerStorageProxy(app);
  registerOAuthRoutes(app);
  // Simple username/password login for the internal team.
  registerTeamAuth(app);
  app.use(almaAIPdfRouter);
  app.use("/api/referral-partners", referralPartnersExpress);
  app.use("/api/pricing", pricingExpress);
  // Branded TikTok campaign short links: /go/:slug and /dl/:slug
  registerCampaignLinks(app);
  // Plain HTML form lead submission (from generated sites)
  app.post("/api/leads/:subdomain", async (req, res) => {
    try {
      const { subdomain } = req.params;
      const { name, email, phone, message } = req.body;
      const site = await getSiteBySubdomain(subdomain);
      if (!site) {
        res.status(404).send("<h1>Site not found</h1>");
        return;
      }
      await submitSiteLead({
        siteId: site.id,
        subdomain,
        name: name || null,
        email: email || null,
        phone: phone || null,
        message: message || null,
      });
      await notifyOwner({
        title: `New lead from ${site.businessName}`,
        content: `Name: ${name || 'N/A'}\nEmail: ${email || 'N/A'}\nPhone: ${phone || 'N/A'}\nMessage: ${message || 'N/A'}\nSite: ${subdomain}.hawktech.agency`,
      });
      // Redirect back to the site with a success message
      res.redirect(`/sites/${subdomain}?lead=sent`);
    } catch (err) {
      console.error("[Leads] Submission error:", err);
      res.status(500).send("<h1>Something went wrong. Please try again.</h1>");
    }
  });

  // ── Scheduled cron callback: nightly payout reconciliation ──────────────
  // Heartbeat (project-level, owner identity) POSTs here daily at 04:00 UTC.
  // Path MUST start with /api/scheduled/. Idempotent. Returns counts on success.
  app.post("/api/scheduled/reconcilePayouts", async (req, res) => {
    // Trust gateway: forge restricts /api/scheduled/* to cron callers. Avoid
    // the cron-only sdk gate to keep this works without §5c patches.
    try {
      const { reconcilePayouts, enforceActivityRule, executeQuarterlyPayouts } = await import("../db/partnerCommissions");
      const { transferToConnectedAccount } = await import("./stripeConnect");
      const now = new Date();
      // Order matters: activity rule first (freshly paused/active partners)
      // → reconcile (flip held→approved on cleared rows)
      // → executeQuarterlyPayouts (push approved rows to Stripe Connect).
      const activity = await enforceActivityRule(now);
      const payouts = await reconcilePayouts(now);
      // Phase 4: actually pay partners via Stripe Connect Express.
      // We wrap this in try/catch so a Stripe outage doesn't fail the whole
      // cron — reconcile + activity work is still preserved.
      let transfers: unknown = { skipped: true, reason: "stripe_not_configured" };
      try {
        transfers = await executeQuarterlyPayouts(transferToConnectedAccount, now);
      } catch (transferErr: any) {
        console.error("[Cron reconcilePayouts] Transfer batch failed:", transferErr);
        transfers = { error: String(transferErr?.message ?? transferErr) };
      }
      console.log(
        `[Cron reconcilePayouts] activity=${JSON.stringify(activity)} payouts=${JSON.stringify(payouts)} transfers=${JSON.stringify(transfers)}`
      );
      res.json({ ok: true, activity, payouts, transfers });
    } catch (err: any) {
      console.error("[Cron reconcilePayouts] Handler error:", err);
      res.status(500).json({
        error: String(err?.message ?? err),
        stack: err?.stack,
        context: { url: "/api/scheduled/reconcilePayouts" },
        timestamp: new Date().toISOString(),
      });
    }
  });

  // ── Admin one-shot: same logic, gated by ADMIN_PAYOUT_TOKEN env if set ──
  // Lets the operator trigger reconciliation on demand from a button or curl.
  app.post("/api/admin/payouts/run-batch", express.json(), async (req, res) => {
    const expected = process.env.ADMIN_PAYOUT_TOKEN;
    if (expected) {
      const supplied = req.headers["x-admin-token"];
      if (typeof supplied !== "string" || supplied !== expected) {
        return res.status(403).json({ error: "forbidden" });
      }
    }
    try {
      const { reconcilePayouts, enforceActivityRule, executeQuarterlyPayouts } = await import("../db/partnerCommissions");
      const { transferToConnectedAccount } = await import("./stripeConnect");
      const now = new Date();
      const activity = await enforceActivityRule(now);
      const payouts = await reconcilePayouts(now);
      let transfers: unknown = { skipped: true, reason: "stripe_not_configured" };
      try {
        transfers = await executeQuarterlyPayouts(transferToConnectedAccount, now);
      } catch (transferErr: any) {
        console.error("[Admin payouts/run-batch] Transfer batch failed:", transferErr);
        transfers = { error: String(transferErr?.message ?? transferErr) };
      }
      res.json({ ok: true, activity, payouts, transfers });
    } catch (err: any) {
      console.error("[Admin payouts/run-batch] Handler error:", err);
      res.status(500).json({ error: String(err?.message ?? err) });
    }
  });

  // tRPC API
  app.use(
    "/api/trpc",
    createExpressMiddleware({
      router: appRouter,
      createContext,
    })
  );
  // development mode uses Vite, production mode uses static files
  if (process.env.NODE_ENV === "development") {
    await setupVite(app, server);
  } else {
    serveStatic(app);
  }

  const preferredPort = parseInt(process.env.PORT || "3000");
  const port = await findAvailablePort(preferredPort);

  if (port !== preferredPort) {
    console.log(`Port ${preferredPort} is busy, using port ${port} instead`);
  }

  server.listen(port, () => {
    console.log(`Server running on http://localhost:${port}/`);
  });
}

startServer().catch(console.error);
