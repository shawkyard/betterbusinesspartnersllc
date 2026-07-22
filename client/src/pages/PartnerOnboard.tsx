/**
 * PartnerOnboard.tsx — Stripe Connect Express hosted-onboarding launcher.
 *
 * Route: /portal/:slug/onboard
 *
 * Flow:
 *   1. Partner lands here from their portal (Phase 7) or an emailed link.
 *   2. They confirm the email of record (lightweight auth — Phase 7 replaces
 *      with magic-link).
 *   3. We call trpc.referralPartners.startConnectOnboarding which:
 *        - reuses or creates a Stripe Express account
 *        - returns a hosted onboarding URL
 *   4. We redirect to that URL. Stripe collects W-9, KYC, bank.
 *   5. Stripe redirects back to /portal/:slug/onboard/return where we pull a
 *      fresh status and show the partner a clear "Verified" state.
 *
 * Per the May 23 2026 product rule, every acronym on the page is defined on
 * first mention with the <Definition> + <Footnotes> treatment.
 */
import { useState } from "react";
import { useRoute, Link } from "wouter";
import { trpc } from "@/lib/trpc";
import { Loader2, ShieldCheck, ExternalLink, AlertCircle } from "lucide-react";
import {
  DefinitionsProvider,
  Definition,
  Footnotes,
} from "@/components/Definition";

export default function PartnerOnboard() {
  const [, params] = useRoute("/portal/:slug/onboard");
  const slug = params?.slug ?? "";
  const [email, setEmail] = useState("");
  const [error, setError] = useState<string | null>(null);

  const statusQ = trpc.referralPartners.getConnectStatus.useQuery(
    { slug },
    { enabled: Boolean(slug) }
  );

  const startMut = trpc.referralPartners.startConnectOnboarding.useMutation({
    onError: e => setError(e.message),
    onSuccess: data => {
      // Redirect to Stripe's hosted onboarding in the same tab so the return
      // URL completes the flow cleanly.
      window.location.href = data.url;
    },
  });

  if (statusQ.isLoading) {
    return (
      <div style={pageShell}>
        <div style={card}>
          <Loader2 className="animate-spin" size={28} />
        </div>
      </div>
    );
  }

  if (!statusQ.data) {
    return (
      <div style={pageShell}>
        <div style={card}>
          <h1 style={h1}>Partner not found</h1>
          <p style={muted}>
            The partner slug{" "}
            <code style={code}>{slug}</code> doesn&apos;t match any active
            referral partner.
          </p>
          <Link href="/partners" style={btnGhost}>
            ← Back to partners overview
          </Link>
        </div>
      </div>
    );
  }

  const isVerified =
    statusQ.data.stripeConnectStatus === "active" &&
    statusQ.data.payoutsEligible;
  const isPending = statusQ.data.stripeConnectStatus === "pending";
  const isRestricted = statusQ.data.stripeConnectStatus === "restricted";

  return (
    <DefinitionsProvider>
      <div style={pageShell}>
        <div style={card}>
          <div style={badgeRow}>
            <span style={badge}>PARTNER ONBOARDING</span>
            <span style={muted}>{statusQ.data.fullName}</span>
          </div>

          <h1 style={h1}>
            Set up the rails so we can pay you.
          </h1>

          <p style={lede}>
            Better Business Partners LLC pays every referral commission through{" "}
            <Definition
              term="Stripe Connect Express"
              abbr="SCE"
              body="Stripe's hosted onboarding flow for marketplace payouts. Stripe collects the partner's tax information, verifies identity, captures bank account, and issues year-end tax forms — so we never touch sensitive data."
            />
            . This one-time setup takes about five minutes and unlocks four
            things at once:
          </p>

          <ul style={ul}>
            <li>
              Your{" "}
              <Definition
                term="W-9 Tax Form"
                abbr="W-9"
                body="The U.S. Internal Revenue Service form used to collect a contractor's name, business name, address, and taxpayer identification number so 1099 forms can be issued."
              />{" "}
              collected by Stripe.
            </li>
            <li>
              Your{" "}
              <Definition
                term="Know Your Customer identity check"
                abbr="KYC"
                body="A regulator-mandated verification process where the partner confirms identity using a government ID and selfie. Required before any Stripe Connect payout can be released."
              />{" "}
              completed.
            </li>
            <li>
              Your bank account attached for{" "}
              <Definition
                term="Automated Clearing House transfers"
                abbr="ACH"
                body="The U.S. interbank rail used for free, electronic, business-day-speed deposits directly into the partner's checking account."
              />
              .
            </li>
            <li>
              Year-end{" "}
              <Definition
                term="1099-NEC Tax Form"
                abbr="1099-NEC"
                body="The IRS form Stripe generates and files on the platform's behalf to report nonemployee compensation paid to each partner each calendar year."
              />{" "}
              filed by Stripe on our behalf — you don&apos;t have to do
              anything.
            </li>
          </ul>

          <div style={statusBox(isVerified, isPending, isRestricted)}>
            {isVerified && (
              <>
                <ShieldCheck size={18} />
                <span>
                  <strong>You&apos;re verified.</strong> Bank account is on
                  file and payouts are enabled. Quarterly commissions will be
                  transferred automatically.
                </span>
              </>
            )}
            {isPending && (
              <>
                <Loader2 size={18} />
                <span>
                  <strong>Onboarding in progress.</strong> Stripe is reviewing
                  your information. You can re-open the hosted flow below to
                  finish any remaining steps.
                </span>
              </>
            )}
            {isRestricted && (
              <>
                <AlertCircle size={18} />
                <span>
                  <strong>Action required.</strong> Stripe flagged a missing
                  piece of information on your account. Re-open the hosted
                  flow below to resolve it.
                </span>
              </>
            )}
            {!isVerified && !isPending && !isRestricted && (
              <>
                <span>
                  <strong>Not started.</strong> Click below to begin the
                  five-minute Stripe-hosted setup.
                </span>
              </>
            )}
          </div>

          <div style={formBlock}>
            <label htmlFor="email" style={label}>
              Confirm the email address you signed up with
            </label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              placeholder="you@yourcompany.com"
              style={input}
              autoComplete="email"
            />
            {error && (
              <div role="alert" style={errorBox}>
                {error}
              </div>
            )}
            <button
              type="button"
              disabled={!email || startMut.isPending}
              onClick={() => {
                setError(null);
                startMut.mutate({
                  slug,
                  email,
                  origin: window.location.origin,
                });
              }}
              style={btnPrimary(!email || startMut.isPending)}
            >
              {startMut.isPending ? (
                <>
                  <Loader2 className="animate-spin" size={16} />
                  Opening Stripe…
                </>
              ) : isVerified ? (
                <>
                  Re-open Stripe to update bank or tax info{" "}
                  <ExternalLink size={14} />
                </>
              ) : (
                <>
                  Continue with Stripe <ExternalLink size={14} />
                </>
              )}
            </button>
            <p style={fineprint}>
              You&apos;ll be redirected to Stripe&apos;s hosted onboarding.
              Better Business Partners LLC never sees your bank account or
              social security number.
            </p>
          </div>

          <Footnotes dark />
        </div>
      </div>
    </DefinitionsProvider>
  );
}

// ── styles (inlined; matches the dark premium theme) ────────────────────────
const pageShell: React.CSSProperties = {
  minHeight: "100vh",
  background: "#080810",
  color: "#e6e6f0",
  fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif",
  padding: "40px 16px 80px",
  display: "flex",
  justifyContent: "center",
};

const card: React.CSSProperties = {
  maxWidth: 720,
  width: "100%",
  background: "rgba(255,255,255,0.03)",
  border: "1px solid rgba(255,255,255,0.08)",
  borderRadius: 20,
  padding: "32px 28px 28px",
};

const badgeRow: React.CSSProperties = {
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  marginBottom: 16,
  flexWrap: "wrap",
  gap: 8,
};

const badge: React.CSSProperties = {
  fontSize: 11,
  fontWeight: 800,
  letterSpacing: "0.14em",
  color: "#f97316",
  background: "rgba(249,115,22,0.12)",
  border: "1px solid rgba(249,115,22,0.35)",
  borderRadius: 100,
  padding: "4px 10px",
};

const h1: React.CSSProperties = {
  fontSize: 32,
  fontWeight: 800,
  lineHeight: 1.15,
  margin: "0 0 14px",
  letterSpacing: "-0.02em",
};

const lede: React.CSSProperties = {
  fontSize: 16,
  lineHeight: 1.65,
  color: "rgba(230,230,240,0.85)",
  margin: "0 0 20px",
};

const ul: React.CSSProperties = {
  margin: "0 0 24px",
  paddingLeft: 18,
  display: "grid",
  gap: 10,
  fontSize: 15,
  lineHeight: 1.6,
  color: "rgba(230,230,240,0.78)",
};

const muted: React.CSSProperties = {
  color: "rgba(230,230,240,0.55)",
  fontSize: 13,
};

const code: React.CSSProperties = {
  background: "rgba(255,255,255,0.06)",
  padding: "1px 6px",
  borderRadius: 4,
  fontSize: 12,
};

const formBlock: React.CSSProperties = {
  display: "grid",
  gap: 10,
  marginTop: 8,
};

const label: React.CSSProperties = {
  fontSize: 13,
  fontWeight: 600,
  color: "rgba(230,230,240,0.78)",
};

const input: React.CSSProperties = {
  background: "rgba(255,255,255,0.06)",
  border: "1px solid rgba(255,255,255,0.12)",
  borderRadius: 10,
  padding: "12px 14px",
  fontSize: 15,
  color: "white",
  outline: "none",
};

const errorBox: React.CSSProperties = {
  background: "rgba(220,38,38,0.1)",
  border: "1px solid rgba(220,38,38,0.4)",
  color: "#fca5a5",
  borderRadius: 10,
  padding: "10px 14px",
  fontSize: 14,
};

function btnPrimary(disabled: boolean): React.CSSProperties {
  return {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    padding: "14px 22px",
    borderRadius: 12,
    background: disabled
      ? "rgba(249,115,22,0.4)"
      : "linear-gradient(135deg, #f97316, #ea580c)",
    color: "white",
    fontWeight: 700,
    fontSize: 15,
    border: "none",
    cursor: disabled ? "not-allowed" : "pointer",
    boxShadow: disabled
      ? "none"
      : "0 8px 22px rgba(249,115,22,0.4)",
  };
}

const btnGhost: React.CSSProperties = {
  display: "inline-block",
  marginTop: 12,
  color: "#f97316",
  textDecoration: "none",
  fontSize: 14,
  fontWeight: 600,
};

const fineprint: React.CSSProperties = {
  margin: 0,
  fontSize: 12,
  color: "rgba(230,230,240,0.5)",
  lineHeight: 1.5,
};

function statusBox(
  isVerified: boolean,
  isPending: boolean,
  isRestricted: boolean
): React.CSSProperties {
  const tint = isVerified
    ? "rgba(34,197,94,"
    : isRestricted
      ? "rgba(220,38,38,"
      : isPending
        ? "rgba(249,115,22,"
        : "rgba(255,255,255,";
  return {
    display: "flex",
    alignItems: "flex-start",
    gap: 10,
    background: `${tint}0.08)`,
    border: `1px solid ${tint}0.32)`,
    borderRadius: 12,
    padding: "14px 16px",
    fontSize: 14,
    lineHeight: 1.55,
    margin: "0 0 22px",
  };
}
