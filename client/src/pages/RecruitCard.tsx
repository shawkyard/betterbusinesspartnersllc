/**
 * /recruit/:recruiter — Card A (owner-recruiting e-business-card)
 *
 * The founder + Alma each get their own URL: `/recruit/owner` and `/recruit/alma`.
 * They send this link to their 17,000+ LinkedIn contacts, by email, or share
 * it from their phone. The whole point: one tap → understand the offer →
 * Apply, with the recruit code already baked into the URL.
 *
 * Design intent (NASA-grade acronym treatment):
 *  - Every TLA the recipient might not know is wrapped in <Definition>.
 *  - <Footnotes> at the bottom expands every one with a plain-English body.
 *  - Tone matches the dark-premium hawktech.agency reference: orange accents,
 *    asymmetric layout, photo + pitch + one big CTA.
 */
import { useEffect, useState } from "react";
import { Link, useParams } from "wouter";
import { trpc } from "@/lib/trpc";
import { Button } from "@/components/ui/button";
import {
  Definition,
  DefinitionsProvider,
  Footnotes,
} from "@/components/Definition";
import { ArrowRight, Loader2 } from "lucide-react";

function RecruitCardInner() {
  const { recruiter } = useParams<{ recruiter: string }>();
  const slug = (recruiter ?? "").toLowerCase();

  const { data, isLoading, error } = trpc.referralPartners.getRecruiterProfile.useQuery(
    { slug },
    { enabled: slug.length > 0 }
  );

  // Pre-build the Apply URL on the client side so the recruit code lives only
  // in the rendered anchor href, never echoed back to other DOM nodes.
  const [applyUrl, setApplyUrl] = useState<string>("");
  useEffect(() => {
    if (!data) return;
    const base = `${window.location.origin}/partners/apply`;
    setApplyUrl(data.applyCode ? `${base}?rc=${encodeURIComponent(data.applyCode)}` : base);
  }, [data]);

  if (isLoading) {
    return (
      <div
        data-testid="recruit-loading"
        style={{
          minHeight: "100vh",
          background: "#080810",
          color: "white",
          display: "grid",
          placeItems: "center",
        }}
      >
        <Loader2 className="animate-spin" />
      </div>
    );
  }

  if (error || !data) {
    return (
      <div
        data-testid="recruit-notfound"
        style={{
          minHeight: "100vh",
          background: "#080810",
          color: "white",
          display: "grid",
          placeItems: "center",
          padding: 32,
          fontFamily: "'Plus Jakarta Sans', sans-serif",
        }}
      >
        <div style={{ maxWidth: 520, textAlign: "center" }}>
          <h1 style={{ fontSize: 28, fontWeight: 800, marginBottom: 12 }}>
            Recruiter not found
          </h1>
          <p style={{ color: "rgba(255,255,255,0.65)", marginBottom: 24 }}>
            The link you followed doesn't match an authorized Better Business
            Partners LLC recruiter. If you were expecting to apply, please ask
            the person who sent it to share the correct URL.
          </p>
          <Link href="/" style={{ color: "#f97316", fontWeight: 600 }}>
            ← Back to home
          </Link>
        </div>
      </div>
    );
  }

  const recruitingClosed = data.applyCode.length === 0;

  return (
    <div
      style={{
        minHeight: "100vh",
        background:
          "radial-gradient(ellipse at 20% 0%, rgba(249,115,22,0.10) 0%, transparent 55%), #080810",
        color: "white",
        fontFamily: "'Plus Jakarta Sans', sans-serif",
      }}
    >
      <div
        style={{
          maxWidth: 1100,
          margin: "0 auto",
          padding: "64px 24px 96px",
        }}
      >
        {/* ── Pill ───────────────────────────────────────────────────── */}
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 8,
            background: "rgba(249,115,22,0.10)",
            border: "1px solid rgba(249,115,22,0.30)",
            borderRadius: 999,
            padding: "6px 14px",
            fontSize: 13,
            fontWeight: 600,
            color: "#f97316",
            marginBottom: 24,
          }}
        >
          <span
            style={{
              width: 7,
              height: 7,
              borderRadius: "50%",
              background: "#22c55e",
            }}
          />
          Closed partner program · invitation by {data.displayName}
        </div>

        {/* ── Hero: photo + pitch (asymmetric) ──────────────────────── */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "minmax(0, 1fr) minmax(0, 1.4fr)",
            gap: 48,
            alignItems: "center",
          }}
          className="recruit-hero-grid"
        >
          {/* Photo */}
          <div>
            <div
              style={{
                position: "relative",
                aspectRatio: "1 / 1",
                borderRadius: 24,
                overflow: "hidden",
                border: "1px solid rgba(255,255,255,0.10)",
                boxShadow: "0 30px 80px rgba(0,0,0,0.5)",
              }}
            >
              <img
                src={data.headshotUrl}
                alt={data.displayName}
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  display: "block",
                }}
              />
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  background:
                    "linear-gradient(180deg, transparent 55%, rgba(8,8,16,0.85) 100%)",
                  pointerEvents: "none",
                }}
              />
              <div
                style={{
                  position: "absolute",
                  bottom: 16,
                  left: 18,
                  right: 18,
                }}
              >
                <div
                  style={{
                    fontSize: 20,
                    fontWeight: 800,
                    marginBottom: 2,
                  }}
                >
                  {data.displayName}
                </div>
                <div
                  style={{
                    fontSize: 13,
                    color: "rgba(255,255,255,0.75)",
                  }}
                >
                  {data.title}
                </div>
              </div>
            </div>
          </div>

          {/* Pitch */}
          <div>
            <h1
              style={{
                fontSize: "clamp(34px, 4.8vw, 56px)",
                fontWeight: 800,
                lineHeight: 1.1,
                letterSpacing: "-0.02em",
                margin: "0 0 24px",
              }}
            >
              {data.pitchHeadline}
            </h1>

            <p
              style={{
                fontSize: 18,
                lineHeight: 1.65,
                color: "rgba(255,255,255,0.75)",
                margin: "0 0 28px",
              }}
            >
              {data.pitchBody}
            </p>

            {/* The 30-second explanation, peppered with Definition tags so
                every acronym is glossed inline + collected in Footnotes. */}
            <div
              style={{
                fontSize: 16,
                lineHeight: 1.85,
                color: "rgba(255,255,255,0.85)",
                background: "rgba(255,255,255,0.03)",
                border: "1px solid rgba(255,255,255,0.08)",
                borderRadius: 16,
                padding: "20px 22px",
                marginBottom: 32,
              }}
            >
              <strong style={{ color: "#f97316" }}>How it works (30 seconds):</strong>
              <br />
              You click Apply. The form takes ~2 minutes. Once we approve you,
              you finish a one-page{" "}
              <Definition
                term="Know Your Customer"
                abbr="KYC"
                body="Stripe-hosted identity check (legal name, address, SSN/EIN) required by U.S. money-transmission law before any payouts can leave our platform. We never see this data."
              />{" "}
              flow on{" "}
              <Definition
                term="Stripe Connect Express"
                abbr="SCE"
                body="Stripe's hosted onboarding + payout product. Stripe owns the banking flow; we just send transfers to your connected account."
              />
              . After that, every dollar you earn shows up on the partner
              portal with the exact payout date. We issue a{" "}
              <Definition
                term="1099-NEC"
                abbr="1099-NEC"
                body="IRS form for non-employee compensation. We send one in January any year you earn more than $600. You'll need it for taxes."
              />{" "}
              every January for the prior year.
            </div>

            {/* CTA */}
            {recruitingClosed ? (
              <div
                data-testid="recruit-closed"
                style={{
                  padding: "16px 20px",
                  borderRadius: 12,
                  background: "rgba(239,68,68,0.10)",
                  border: "1px solid rgba(239,68,68,0.35)",
                  color: "#fecaca",
                  fontSize: 14,
                  fontWeight: 600,
                }}
              >
                Recruiting is temporarily paused. Please reply to{" "}
                <a
                  href={`mailto:${data.contactEmail}`}
                  style={{ color: "#f97316" }}
                >
                  {data.contactEmail}
                </a>{" "}
                and we'll get back to you within 1 business day.
              </div>
            ) : (
              <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
                <a
                  data-testid="recruit-apply-link"
                  href={applyUrl}
                  style={{ textDecoration: "none" }}
                >
                  <Button
                    size="lg"
                    style={{
                      background:
                        "linear-gradient(135deg, #f97316, #ea580c)",
                      color: "white",
                      fontSize: 16,
                      fontWeight: 700,
                      padding: "14px 28px",
                      boxShadow: "0 8px 30px rgba(249,115,22,0.45)",
                      border: "none",
                    }}
                  >
                    Apply through {data.displayName}{" "}
                    <ArrowRight size={16} style={{ marginLeft: 8 }} />
                  </Button>
                </a>
                <a
                  data-testid="recruit-read-terms-link"
                  href="/partners"
                  style={{ textDecoration: "none" }}
                >
                  <Button
                    size="lg"
                    variant="outline"
                    style={{
                      borderColor: "rgba(249,115,22,0.5)",
                      color: "#fed7aa",
                      background: "rgba(249,115,22,0.08)",
                      fontSize: 15,
                      fontWeight: 600,
                      padding: "14px 22px",
                    }}
                  >
                    Read the full deal first →
                  </Button>
                </a>
                <a
                  href={`mailto:${data.contactEmail}`}
                  style={{ textDecoration: "none" }}
                >
                  <Button
                    size="lg"
                    variant="outline"
                    style={{
                      borderColor: "rgba(255,255,255,0.25)",
                      color: "white",
                      fontSize: 15,
                      fontWeight: 600,
                      padding: "14px 22px",
                    }}
                  >
                    Email {data.displayName.split(" ")[0]}
                  </Button>
                </a>
              </div>
            )}

            {/* Compensation contract — the second cluster of acronyms. */}
            <div
              style={{
                marginTop: 32,
                fontSize: 14,
                color: "rgba(255,255,255,0.55)",
                lineHeight: 1.75,
              }}
            >
              Commission: 30% on every setup charge, 10% on every monthly
              renewal — paid quarterly via{" "}
              <Definition
                term="Stripe Connect Express"
                abbr="SCE"
                body="Stripe's hosted onboarding + payout product. Stripe owns the banking flow; we just send transfers to your connected account."
              />{" "}
              once your account is active. Subject to the partner agreement
              and the{" "}
              <Definition
                term="Activity Rule"
                abbr="AR"
                body="To stay active, a partner must produce at least one qualifying referral every 12 months. Inactive accounts are paused (not terminated) — once you bring in a new lead, your existing trail re-activates and you start earning again."
              />
              .
            </div>
          </div>
        </div>

        {/* Footnotes block (auto-rendered from <Definition> registry). */}
        <Footnotes dark />
      </div>

      {/* Responsive stack on mobile. */}
      <style>{`
        @media (max-width: 800px) {
          .recruit-hero-grid {
            grid-template-columns: 1fr !important;
            gap: 32px !important;
          }
        }
      `}</style>
    </div>
  );
}

export default function RecruitCard() {
  return (
    <DefinitionsProvider>
      <RecruitCardInner />
    </DefinitionsProvider>
  );
}
