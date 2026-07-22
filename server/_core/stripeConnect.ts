/**
 * Stripe Connect Express helpers.
 *
 * Why Connect Express:
 *   - Stripe owns the partner KYC + bank-account UI (no PII liability for us)
 *   - One-click onboarding via Stripe-hosted page
 *   - We push commissions to each partner's connected account via `transfers`
 *
 * Configuration:
 *   - Requires STRIPE_SECRET_KEY (already shared with the main checkout flow).
 *   - Platform must have Connect enabled in the Stripe dashboard.
 *     This is a one-time toggle Alma performs; no extra env vars are needed.
 *
 * If STRIPE_SECRET_KEY is missing, all helpers throw the same
 * "Stripe not configured" error used by the checkout helpers. Callers can
 * branch on that to surface a friendly UI message.
 */
import Stripe from "stripe";
import { ENV } from "./env";

export type ConnectStatus = "none" | "pending" | "active" | "restricted";

function getStripe(): Stripe {
  if (!ENV.stripeSecretKey) throw new Error("Stripe not configured");
  return new Stripe(ENV.stripeSecretKey, { apiVersion: "2026-04-22.dahlia" });
}

/**
 * Create a new Express connected account for a partner. Returns the
 * `acct_xxx` ID, which we store on the partner row.
 *
 * Idempotency: caller is responsible for not calling this twice for the
 * same partner — we always check `partner.stripeConnectAccountId` first.
 */
export async function createConnectAccountForPartner(input: {
  email: string;
  partnerSlug: string;
  fullName: string;
  country?: string;
}): Promise<string> {
  const stripe = getStripe();
  const account = await stripe.accounts.create({
    type: "express",
    country: input.country ?? "US",
    email: input.email,
    business_type: "individual",
    capabilities: {
      transfers: { requested: true },
    },
    metadata: {
      partner_slug: input.partnerSlug,
      partner_full_name: input.fullName,
    },
  });
  return account.id;
}

/**
 * Create a hosted onboarding URL the partner can use to finish KYC.
 * Stripe will redirect back to `returnUrl` on success, `refreshUrl` if
 * they hit the back button or the link expires.
 */
export async function createConnectOnboardingLink(input: {
  accountId: string;
  returnUrl: string;
  refreshUrl: string;
}): Promise<string> {
  const stripe = getStripe();
  const link = await stripe.accountLinks.create({
    account: input.accountId,
    type: "account_onboarding",
    return_url: input.returnUrl,
    refresh_url: input.refreshUrl,
  });
  return link.url;
}

/**
 * Pull the latest account state from Stripe so we can mirror it into our DB.
 *
 * We collapse Stripe's many flags into our own 4-value enum:
 *   - "none":       no account yet (caller should not have called this)
 *   - "pending":    account exists but KYC/payouts not fully done
 *   - "active":     ready to receive transfers
 *   - "restricted": Stripe has flagged the account (disabled, currently_due, etc.)
 */
export async function fetchConnectAccountStatus(
  accountId: string
): Promise<{
  status: ConnectStatus;
  payoutsEnabled: boolean;
  chargesEnabled: boolean;
  detailsSubmitted: boolean;
  disabledReason: string | null;
}> {
  const stripe = getStripe();
  const acct = await stripe.accounts.retrieve(accountId);
  const payoutsEnabled = Boolean(acct.payouts_enabled);
  const chargesEnabled = Boolean(acct.charges_enabled);
  const detailsSubmitted = Boolean(acct.details_submitted);
  const disabledReason = acct.requirements?.disabled_reason ?? null;

  let status: ConnectStatus;
  if (disabledReason) {
    status = "restricted";
  } else if (payoutsEnabled && detailsSubmitted) {
    status = "active";
  } else if (detailsSubmitted || acct.requirements?.currently_due?.length) {
    status = "pending";
  } else {
    status = "pending";
  }

  return {
    status,
    payoutsEnabled,
    chargesEnabled,
    detailsSubmitted,
    disabledReason,
  };
}

/**
 * Push a payout (transfer) to a connected partner account.
 * The platform must have an available balance in USD (collected by previous
 * charges) at least as large as `amountCents` for this to succeed.
 *
 * `idempotencyKey` should be derived from the commission row(s) being paid
 * so a retry produces the exact same Stripe transfer record.
 */
export async function transferToConnectedAccount(input: {
  accountId: string;
  amountCents: number;
  idempotencyKey: string;
  description?: string;
  metadata?: Record<string, string>;
}): Promise<{ transferId: string }> {
  const stripe = getStripe();
  const transfer = await stripe.transfers.create(
    {
      amount: input.amountCents,
      currency: "usd",
      destination: input.accountId,
      description: input.description,
      metadata: input.metadata,
    },
    { idempotencyKey: input.idempotencyKey }
  );
  return { transferId: transfer.id };
}
