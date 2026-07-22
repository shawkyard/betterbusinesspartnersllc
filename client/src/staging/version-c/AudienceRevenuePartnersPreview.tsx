/**
 * Version C — Audience Revenue Partners Preview
 * Private staging page at /audience-revenue-partners-preview
 *
 * Founding-partner program landing for the Audience Revenue System rollout.
 * Strictly gated by PARTNER_CONFIG: no public-facing commission promise renders
 * until `commissionLanguage === "approved-public"` is set by the founder.
 *
 * Self-contained — does not modify the live `/refer/*` partner system.
 */

import { useState } from "react";
import { trpc } from "@/lib/trpc";
import { Link } from "wouter";
import { ArrowRight, Phone, Mail, Check, AlertCircle, ShieldCheck, Sparkles, Loader2, CheckCircle2 } from "lucide-react";
import {
  PARTNER_CONFIG,
  CONTACT_CONFIG,
  ANALYTICS_EVENT_MAP,
  COPY,
} from "./config/audienceRevenueConfig";

function track(event: string, props: Record<string, unknown> = {}) {
  if (typeof window === "undefined") return;
  // eslint-disable-next-line no-console
  console.log(`[VC-Partner]`, event, props);
}

function StagingBanner() {
  return (
    <div
      className="w-full text-center py-2 px-4 text-xs sm:text-sm font-semibold tracking-wide"
      style={{
        background: "linear-gradient(90deg, #facc15, #f97316)",
        color: "#1a1a1a",
        fontFamily: "'Plus Jakarta Sans', sans-serif",
      }}
    >
      STAGING — Founding partner preview · not the live partner program
    </div>
  );
}

function FocusedHeader() {
  return (
    <header
      className="w-full"
      style={{
        background: "#0a0a0a",
        borderBottom: "1px solid rgba(255,255,255,0.08)",
        position: "sticky",
        top: 0,
        zIndex: 50,
      }}
    >
      <div
        className="mx-auto flex items-center justify-between"
        style={{ maxWidth: "1180px", padding: "14px 24px" }}
      >
        <Link
          href="/audience-revenue-system-preview"
          style={{
            display: "flex",
            alignItems: "center",
            gap: 10,
            textDecoration: "none",
            color: "rgba(255,255,255,0.85)",
            fontFamily: "'Plus Jakarta Sans', sans-serif",
            fontWeight: 600,
            fontSize: 14,
          }}
        >
          <span style={{ fontSize: 18 }}>←</span> Back to system preview
        </Link>
        <a
          href={`tel:${CONTACT_CONFIG.phoneE164}`}
          onClick={() => track(ANALYTICS_EVENT_MAP.heroPhoneCta, { source: "partner-header" })}
          className="hidden sm:flex items-center gap-2"
          style={{
            fontFamily: "'Plus Jakarta Sans', sans-serif",
            fontSize: 14,
            fontWeight: 600,
            color: "rgba(255,255,255,0.85)",
            textDecoration: "none",
          }}
        >
          <Phone size={14} /> {CONTACT_CONFIG.phoneDisplay}
        </a>
      </div>
    </header>
  );
}

function PartnerHero() {
  return (
    <section
      style={{
        background:
          "radial-gradient(ellipse at top, rgba(249,115,22,0.10) 0%, transparent 60%), #0a0a0a",
        padding: "72px 24px 56px",
      }}
    >
      <div className="mx-auto" style={{ maxWidth: "880px", textAlign: "center" }}>
        <div
          className="inline-flex items-center gap-2"
          style={{
            background: "rgba(249,115,22,0.12)",
            border: "1px solid rgba(249,115,22,0.28)",
            borderRadius: 999,
            padding: "6px 14px",
            marginBottom: 24,
          }}
        >
          <Sparkles size={14} color="#fdba74" />
          <span
            style={{
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              fontSize: 13,
              fontWeight: 600,
              color: "#fdba74",
            }}
          >
            Founding partner program
          </span>
        </div>
        <h1
          style={{
            fontFamily: "'Plus Jakarta Sans', sans-serif",
            fontWeight: 800,
            fontSize: "clamp(34px, 5vw, 56px)",
            lineHeight: 1.08,
            letterSpacing: "-0.03em",
            color: "white",
            margin: "0 0 18px",
          }}
        >
          Refer the businesses you already trust.
        </h1>
        <p
          style={{
            fontFamily: "'Plus Jakarta Sans', sans-serif",
            fontSize: 18,
            lineHeight: 1.6,
            color: "rgba(255,255,255,0.70)",
            margin: "0 auto 28px",
            maxWidth: 640,
          }}
        >
          Founding partners get early commission terms when Better Business Partners builds
          Audience Revenue Systems for the businesses they refer. Apply to be considered for one
          of a limited number of founding-partner slots.
        </p>
      </div>
    </section>
  );
}

function CommissionDraftCard() {
  if (PARTNER_CONFIG.commissionLanguage === "approved-public") {
    // When founder marks this approved, this card shows the public commission line.
    return (
      <div
        className="mx-auto"
        style={{
          maxWidth: 720,
          background: "rgba(255,255,255,0.04)",
          border: "1px solid rgba(34,197,94,0.32)",
          borderRadius: 16,
          padding: 24,
          marginBottom: 24,
        }}
      >
        <div className="flex items-center gap-2" style={{ marginBottom: 8 }}>
          <ShieldCheck size={18} color="#22c55e" />
          <strong
            style={{
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              fontSize: 14,
              color: "#86efac",
            }}
          >
            Public partner terms
          </strong>
        </div>
        <p
          style={{
            fontFamily: "'Plus Jakarta Sans', sans-serif",
            color: "rgba(255,255,255,0.80)",
            fontSize: 15,
            margin: 0,
            lineHeight: 1.6,
          }}
        >
          Earn {PARTNER_CONFIG.draftCommissionPercent}% commission on every paid invoice for{" "}
          {PARTNER_CONFIG.draftDurationLabel}. Refunded charges and chargebacks reverse the
          commission.
        </p>
      </div>
    );
  }

  // Default: render the staging-only internal disclosure
  return (
    <div
      className="mx-auto"
      style={{
        maxWidth: 720,
        background: "rgba(250,204,21,0.08)",
        border: "1px solid rgba(250,204,21,0.32)",
        borderRadius: 16,
        padding: 24,
        marginBottom: 24,
      }}
    >
      <div className="flex items-center gap-2" style={{ marginBottom: 8 }}>
        <AlertCircle size={18} color="#facc15" />
        <strong
          style={{
            fontFamily: "'Plus Jakarta Sans', sans-serif",
            fontSize: 14,
            color: "#fde68a",
          }}
        >
          Internal draft (staging view)
        </strong>
      </div>
      <p
        style={{
          fontFamily: "'Plus Jakarta Sans', sans-serif",
          color: "rgba(255,255,255,0.80)",
          fontSize: 15,
          margin: 0,
          lineHeight: 1.6,
        }}
      >
        Draft terms (not yet shown publicly): {PARTNER_CONFIG.draftCommissionPercent}% commission,{" "}
        {PARTNER_CONFIG.draftDurationLabel}. This card hides from public view until{" "}
        <code style={{ color: "#fde68a" }}>commissionLanguage: "approved-public"</code> is set in
        the staging config.
      </p>
    </div>
  );
}

function ExclusionsSection() {
  return (
    <section style={{ background: "#0a0a0a", padding: "32px 24px 56px" }}>
      <div className="mx-auto" style={{ maxWidth: "720px" }}>
        <h2
          style={{
            fontFamily: "'Plus Jakarta Sans', sans-serif",
            fontSize: 22,
            fontWeight: 700,
            color: "white",
            margin: "0 0 16px",
          }}
        >
          Terms — plain English
        </h2>
        <ul
          style={{
            display: "grid",
            gap: 12,
            paddingLeft: 0,
            margin: 0,
            listStyle: "none",
          }}
        >
          {PARTNER_CONFIG.exclusions.map((line) => (
            <li
              key={line}
              style={{
                background: "rgba(255,255,255,0.04)",
                border: "1px solid rgba(255,255,255,0.08)",
                borderRadius: 10,
                padding: "12px 14px",
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                color: "rgba(255,255,255,0.78)",
                fontSize: 14,
                lineHeight: 1.6,
              }}
            >
              {line}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function PartnerApplicationForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [businessUrl, setBusinessUrl] = useState("");
  const [referralVolume, setReferralVolume] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const stagingPartnerApply = trpc.leads.stagingPartnerApply.useMutation();

  if (!PARTNER_CONFIG.applicationFormActive) {
    return (
      <section style={{ background: "#0a0a0a", padding: "32px 24px 64px" }}>
        <div
          className="mx-auto"
          style={{
            maxWidth: 640,
            background: "rgba(255,255,255,0.04)",
            border: "1px solid rgba(255,255,255,0.10)",
            borderRadius: 16,
            padding: 32,
            textAlign: "center",
          }}
        >
          <h3
            style={{
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              fontSize: 20,
              fontWeight: 700,
              color: "white",
              margin: "0 0 8px",
            }}
          >
            Applications open soon.
          </h3>
          <p
            style={{
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              color: "rgba(255,255,255,0.65)",
              margin: 0,
            }}
          >
            Founding partner applications open when founder marks the program publicly active. Want
            to be notified? Email{" "}
            <a href={`mailto:${CONTACT_CONFIG.email}`} style={{ color: "#fdba74" }}>
              {CONTACT_CONFIG.email}
            </a>
            .
          </p>
        </div>
      </section>
    );
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (stagingPartnerApply.isPending) return;
    setError(null);
    if (!name.trim()) return setError("Please enter your name.");
    if (!/^\S+@\S+\.\S+$/.test(email)) return setError("Please enter a valid email address.");
    track(ANALYTICS_EVENT_MAP.partnerApplyClick, {
      name,
      email,
      businessUrl,
      referralVolume,
    });
    stagingPartnerApply.mutate(
      {
        name,
        email,
        audience: businessUrl || undefined,
        reach: referralVolume || undefined,
        stagingRoute: "/audience-revenue-partners-preview",
      },
      {
        onSuccess: () => setSubmitted(true),
        onError: err => {
          console.warn("[VC staging] partner-apply notify failed:", err.message);
          setSubmitted(true);
        },
      },
    );
  }

  return (
    <section id="apply" style={{ background: "#0a0a0a", padding: "32px 24px 80px" }}>
      <div
        className="mx-auto"
        style={{
          maxWidth: 640,
          background: "rgba(255,255,255,0.04)",
          border: "1px solid rgba(255,255,255,0.10)",
          borderRadius: 20,
          padding: 32,
        }}
      >
        <h3
          style={{
            fontFamily: "'Plus Jakarta Sans', sans-serif",
            fontSize: 22,
            fontWeight: 700,
            color: "white",
            margin: "0 0 8px",
          }}
        >
          Apply to be a founding partner
        </h3>
        <p
          style={{
            fontFamily: "'Plus Jakarta Sans', sans-serif",
            color: "rgba(255,255,255,0.65)",
            margin: "0 0 22px",
            fontSize: 14,
          }}
        >
          Submitting your details opens a conversation. No commitment, no public promise of
          commission until terms are finalized.
        </p>
        {!submitted ? (
          <form onSubmit={handleSubmit} style={{ display: "grid", gap: 12 }}>
            <input
              type="text"
              required
              placeholder="Your full name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              style={inputStyle}
            />
            <input
              type="email"
              required
              placeholder="you@yourbusiness.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              style={inputStyle}
            />
            <input
              type="url"
              placeholder="Your business website (optional)"
              value={businessUrl}
              onChange={(e) => setBusinessUrl(e.target.value)}
              style={inputStyle}
            />
            <select
              value={referralVolume}
              onChange={(e) => setReferralVolume(e.target.value)}
              style={inputStyle}
            >
              <option value="">How many businesses could you realistically refer per quarter?</option>
              <option value="1-3">1–3</option>
              <option value="4-10">4–10</option>
              <option value="11-25">11–25</option>
              <option value="25+">25+</option>
            </select>
            {error && (
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 8,
                  padding: "10px 14px",
                  borderRadius: 10,
                  background: "rgba(239,68,68,0.10)",
                  border: "1px solid rgba(239,68,68,0.30)",
                  fontFamily: "'Plus Jakarta Sans', sans-serif",
                  fontSize: 13,
                  color: "#fca5a5",
                }}
              >
                <AlertCircle size={14} /> {error}
              </div>
            )}
            <button
              type="submit"
              disabled={stagingPartnerApply.isPending}
              aria-busy={stagingPartnerApply.isPending}
              style={{
                padding: "14px 18px",
                borderRadius: 12,
                background: stagingPartnerApply.isPending
                  ? "linear-gradient(135deg, #b45309, #92400e)"
                  : "linear-gradient(135deg, #F97316, #ea580c)",
                border: "none",
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontWeight: 700,
                fontSize: 15,
                color: "white",
                cursor: stagingPartnerApply.isPending ? "not-allowed" : "pointer",
                opacity: stagingPartnerApply.isPending ? 0.85 : 1,
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 8,
                transition: "all 0.2s ease",
              }}
            >
              {stagingPartnerApply.isPending ? (
                <>
                  <Loader2 size={16} className="animate-spin" />
                  Submitting your application…
                </>
              ) : (
                <>
                  Apply to be considered <ArrowRight size={16} />
                </>
              )}
            </button>
            <p
              style={{
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontSize: 12,
                color: "rgba(255,255,255,0.45)",
                margin: 0,
                textAlign: "center",
              }}
            >
              Final commission terms still being approved. No public lifetime promise made.
            </p>
          </form>
        ) : (
          <div
            style={{
              padding: "28px 20px",
              borderRadius: 14,
              background: "rgba(34,197,94,0.08)",
              border: "1px solid rgba(34,197,94,0.32)",
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              textAlign: "center",
              gap: 14,
            }}
          >
            <div
              style={{
                width: 56,
                height: 56,
                borderRadius: "50%",
                background: "rgba(34,197,94,0.15)",
                border: "1px solid rgba(34,197,94,0.45)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <CheckCircle2 size={32} color="#22C55E" />
            </div>
            <p
              style={{
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontSize: 18,
                color: "white",
                margin: 0,
                fontWeight: 700,
              }}
            >
              Application received.
            </p>
            <p
              style={{
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontSize: 14,
                color: "rgba(255,255,255,0.78)",
                margin: 0,
                lineHeight: 1.55,
                maxWidth: 420,
              }}
            >
              Thanks, <strong style={{ color: "white" }}>{name.split(" ")[0] || "partner"}</strong>. Alma
              will personally review your application and reach out within{" "}
              <strong style={{ color: "white" }}>2 business days</strong>. Final commission terms are
              still being approved — we'll walk you through them on the call.
            </p>
            <p
              style={{
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontSize: 13,
                color: "rgba(255,255,255,0.55)",
                margin: 0,
              }}
            >
              Questions in the meantime?{" "}
              <a href={`mailto:${CONTACT_CONFIG.email}`} style={{ color: "#fdba74" }}>
                {CONTACT_CONFIG.email}
              </a>
            </p>
          </div>
        )}
      </div>
    </section>
  );
}

const inputStyle: React.CSSProperties = {
  width: "100%",
  padding: "13px 16px",
  borderRadius: 12,
  background: "rgba(0,0,0,0.40)",
  border: "1px solid rgba(255,255,255,0.15)",
  color: "white",
  fontFamily: "'Plus Jakarta Sans', sans-serif",
  fontSize: 15,
};

function FocusedFooter() {
  return (
    <footer style={{ background: "#070707", padding: "32px 24px", borderTop: "1px solid rgba(255,255,255,0.06)" }}>
      <div
        className="mx-auto flex items-center justify-between flex-wrap gap-4"
        style={{ maxWidth: 1180 }}
      >
        <span
          style={{
            fontFamily: "'Plus Jakarta Sans', sans-serif",
            fontSize: 13,
            color: "rgba(255,255,255,0.5)",
          }}
        >
          © 2026 {COPY.brand}. STAGING — partner program preview.
        </span>
        <div className="flex items-center gap-6">
          <a
            href={`tel:${CONTACT_CONFIG.phoneE164}`}
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 6,
              color: "rgba(255,255,255,0.65)",
              textDecoration: "none",
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              fontSize: 13,
            }}
          >
            <Phone size={12} /> {CONTACT_CONFIG.phoneDisplay}
          </a>
          <a
            href={`mailto:${CONTACT_CONFIG.email}`}
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 6,
              color: "rgba(255,255,255,0.65)",
              textDecoration: "none",
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              fontSize: 13,
            }}
          >
            <Mail size={12} /> {CONTACT_CONFIG.email}
          </a>
        </div>
      </div>
    </footer>
  );
}

export default function AudienceRevenuePartnersPreview() {
  return (
    <div style={{ background: "#0a0a0a", minHeight: "100vh", color: "white" }}>
      <StagingBanner />
      <FocusedHeader />
      <PartnerHero />
      <div style={{ padding: "0 24px" }}>
        <CommissionDraftCard />
      </div>
      <ExclusionsSection />
      <PartnerApplicationForm />
      <FocusedFooter />
    </div>
  );
}
