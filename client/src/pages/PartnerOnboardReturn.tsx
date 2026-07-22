/**
 * PartnerOnboardReturn.tsx — landing page after Stripe Connect hosted onboarding.
 *
 * Route: /portal/:slug/onboard/return
 *
 * Flow:
 *   1. Stripe redirects here once the partner finishes (or abandons) the
 *      hosted W-9 / KYC / bank flow.
 *   2. We call trpc.referralPartners.refreshConnectStatus which:
 *        - pulls fresh state from Stripe
 *        - mirrors it into our DB (covers any webhook lag)
 *   3. We render a clear confirmation panel:
 *        - active + payoutsEligible → "Verified" green panel
 *        - pending → "Stripe is still reviewing" amber panel
 *        - restricted → "Action required" red panel with a re-open link
 *        - none (rare) → suggest re-running the onboarding
 */
import { useEffect } from "react";
import { useRoute, Link } from "wouter";
import { trpc } from "@/lib/trpc";
import { Loader2, ShieldCheck, AlertCircle, ArrowRight } from "lucide-react";
import {
  DefinitionsProvider,
  Definition,
  Footnotes,
} from "@/components/Definition";

export default function PartnerOnboardReturn() {
  const [, params] = useRoute("/portal/:slug/onboard/return");
  const slug = params?.slug ?? "";

  const refresh = trpc.referralPartners.refreshConnectStatus.useMutation();
  const statusQ = trpc.referralPartners.getConnectStatus.useQuery(
    { slug },
    { enabled: Boolean(slug) }
  );

  // Fire one refresh on mount so the user sees the freshest state Stripe has.
  useEffect(() => {
    if (slug && !refresh.isPending && !refresh.data && !refresh.isError) {
      refresh.mutate({ slug });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [slug]);

  const status =
    refresh.data?.stripeConnectStatus ??
    statusQ.data?.stripeConnectStatus ??
    "none";
  const eligible =
    refresh.data?.payoutsEligible ?? statusQ.data?.payoutsEligible ?? false;

  const isVerified = status === "active" && eligible;
  const isPending = status === "pending";
  const isRestricted = status === "restricted";

  return (
    <DefinitionsProvider>
      <div style={pageShell}>
        <div style={card}>
          <div style={badgeRow}>
            <span style={badge}>ONBOARDING RESULT</span>
            <span style={muted}>{statusQ.data?.fullName ?? slug}</span>
          </div>

          {refresh.isPending && (
            <div style={loadingBox}>
              <Loader2 className="animate-spin" size={18} />
              <span>
                Confirming with{" "}
                <Definition
                  term="Stripe Connect Express"
                  abbr="SCE"
                  body="Stripe's hosted onboarding flow for marketplace payouts. Stripe collects the partner's tax information, verifies identity, captures bank account, and issues year-end tax forms — so we never touch sensitive data."
                />
                …
              </span>
            </div>
          )}

          {isVerified && (
            <>
              <h1 style={h1}>
                <ShieldCheck
                  size={28}
                  style={{ color: "#22c55e", verticalAlign: "-4px", marginRight: 8 }}
                />
                You&apos;re verified.
              </h1>
              <p style={lede}>
                Your{" "}
                <Definition
                  term="W-9 Tax Form"
                  abbr="W-9"
                  body="The U.S. Internal Revenue Service form used to collect a contractor's name, business name, address, and taxpayer identification number so 1099 forms can be issued."
                />
                ,{" "}
                <Definition
                  term="Know Your Customer identity check"
                  abbr="KYC"
                  body="A regulator-mandated verification process where the partner confirms identity using a government ID and selfie. Required before any Stripe Connect payout can be released."
                />
                , and bank account are on file. We&apos;ll automatically
                transfer your commissions on the quarterly payout schedule
                — no further action needed from you.
              </p>
              <Link href={`/refer/${slug}/dashboard`} style={btnPrimaryLink}>
                Open your partner dashboard <ArrowRight size={16} />
              </Link>
            </>
          )}

          {!refresh.isPending && isPending && (
            <>
              <h1 style={h1}>Stripe is still reviewing.</h1>
              <p style={lede}>
                Stripe usually verifies a partner in under two minutes, but
                some accounts take up to 24 hours. We&apos;ll mark your
                account verified automatically as soon as Stripe clears it —
                you don&apos;t need to refresh this page.
              </p>
              <Link href={`/portal/${slug}/onboard`} style={btnGhostLink}>
                ← Re-open the Stripe onboarding flow
              </Link>
            </>
          )}

          {!refresh.isPending && isRestricted && (
            <>
              <h1 style={h1}>
                <AlertCircle
                  size={28}
                  style={{ color: "#f97316", verticalAlign: "-4px", marginRight: 8 }}
                />
                Action required.
              </h1>
              <p style={lede}>
                Stripe flagged a missing piece of information on your
                Connect account. Re-open the hosted flow to resolve it — it
                usually takes under a minute.
              </p>
              <Link href={`/portal/${slug}/onboard`} style={btnPrimaryLink}>
                Re-open Stripe onboarding <ArrowRight size={16} />
              </Link>
            </>
          )}

          {!refresh.isPending &&
            !isVerified &&
            !isPending &&
            !isRestricted && (
              <>
                <h1 style={h1}>Looks like onboarding didn&apos;t complete.</h1>
                <p style={lede}>
                  No worries — Stripe lets you pick up exactly where you
                  left off. Click below to resume.
                </p>
                <Link href={`/portal/${slug}/onboard`} style={btnPrimaryLink}>
                  Resume onboarding <ArrowRight size={16} />
                </Link>
              </>
            )}

          <Footnotes dark />
        </div>
      </div>
    </DefinitionsProvider>
  );
}

// ── styles (matches PartnerOnboard) ─────────────────────────────────────────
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
  margin: "0 0 24px",
};

const muted: React.CSSProperties = {
  color: "rgba(230,230,240,0.55)",
  fontSize: 13,
};

const loadingBox: React.CSSProperties = {
  display: "flex",
  alignItems: "center",
  gap: 10,
  background: "rgba(255,255,255,0.05)",
  border: "1px solid rgba(255,255,255,0.1)",
  borderRadius: 12,
  padding: "12px 14px",
  fontSize: 14,
  color: "rgba(230,230,240,0.78)",
  marginBottom: 20,
};

const btnPrimaryLink: React.CSSProperties = {
  display: "inline-flex",
  alignItems: "center",
  gap: 8,
  padding: "14px 22px",
  borderRadius: 12,
  background: "linear-gradient(135deg, #f97316, #ea580c)",
  color: "white",
  fontWeight: 700,
  fontSize: 15,
  textDecoration: "none",
  boxShadow: "0 8px 22px rgba(249,115,22,0.4)",
};

const btnGhostLink: React.CSSProperties = {
  display: "inline-block",
  color: "#f97316",
  textDecoration: "none",
  fontSize: 14,
  fontWeight: 600,
};
