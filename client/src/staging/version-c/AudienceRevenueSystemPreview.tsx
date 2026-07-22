/**
 * Version C — Audience Revenue System Preview
 * Private staging page at /audience-revenue-system-preview
 *
 * Self-contained. Does not import from or modify the live `/` route.
 * Every public string and price reads from ./config/audienceRevenueConfig.ts
 */

import { useEffect, useState } from "react";
import { Link } from "wouter";
import {
  ArrowRight,
  Phone,
  Mail,
  Check,
  X,
  ChevronDown,
  Search,
  Layers,
  Sparkles,
  Shield,
  Clock,
  Users,
  RefreshCw,
  PhoneCall,
  FileText,
  CheckCircle2,
  AlertCircle,
  Loader2,
} from "lucide-react";
import {
  OFFER_TIERS,
  LEAD_MAGNET_MODE,
  TERMS,
  PROOF_REGISTRY,
  PARTNER_CONFIG,
  DEMO_REGISTRY,
  CONTACT_CONFIG,
  ANALYTICS_EVENT_MAP,
  COPY,
  FAQ_ENTRIES,
  formatPrice,
  getActiveTiers,
  getPublicTerms,
  getDisplayableProof,
} from "./config/audienceRevenueConfig";
import { trpc } from "@/lib/trpc";

// ──────────────────────────────────────────────────────────────
// Analytics helper — no-op for staging unless you wire a provider
// ──────────────────────────────────────────────────────────────
function track(event: string, props: Record<string, unknown> = {}) {
  if (typeof window === "undefined") return;
  // eslint-disable-next-line no-console
  console.log(`[VC]`, event, props);
  // Replace with real analytics when ready:
  // window.dispatchEvent(new CustomEvent("bbp:analytics", { detail: { event, props } }));
}

// ──────────────────────────────────────────────────────────────
// Staging banner — visible on every page render
// ──────────────────────────────────────────────────────────────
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
      {COPY.staging.banner}
    </div>
  );
}

// ──────────────────────────────────────────────────────────────
// 1. FocusedHeader — minimal, no nav distractions
// ──────────────────────────────────────────────────────────────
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
        backdropFilter: "blur(12px)",
        WebkitBackdropFilter: "blur(12px)",
      }}
    >
      <div
        className="mx-auto flex items-center justify-between"
        style={{ maxWidth: "1280px", padding: "14px 24px" }}
      >
        <div className="flex items-center gap-2">
          <div
            style={{
              width: 36,
              height: 36,
              background: "linear-gradient(135deg, #F97316, #ea580c)",
              borderRadius: 10,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              fontWeight: 800,
              color: "white",
              fontSize: 18,
            }}
          >
            B
          </div>
          <span
            style={{
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              fontWeight: 700,
              fontSize: 16,
              color: "white",
              letterSpacing: "-0.02em",
            }}
          >
            {COPY.brand}
          </span>
        </div>
        <div className="flex items-center gap-3">
          <a
            href={`tel:${CONTACT_CONFIG.phoneE164}`}
            onClick={() => track(ANALYTICS_EVENT_MAP.heroPhoneCta)}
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
          <a
            href="#hero-scan"
            onClick={() => track(ANALYTICS_EVENT_MAP.heroPrimaryCta, { source: "header" })}
            style={{
              padding: "8px 16px",
              borderRadius: 10,
              background: "linear-gradient(135deg, #F97316, #ea580c)",
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              fontWeight: 700,
              fontSize: 14,
              color: "white",
              textDecoration: "none",
              boxShadow: "0 4px 14px rgba(249,115,22,0.35)",
            }}
          >
            Free scan
          </a>
        </div>
      </div>
    </header>
  );
}

// ──────────────────────────────────────────────────────────────
// 2. HeroAudienceScan — the page's only headline + intake form
// ──────────────────────────────────────────────────────────────
function HeroAudienceScan() {
  const [url, setUrl] = useState("");
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const stagingScan = trpc.leads.stagingScan.useMutation();

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (stagingScan.isPending) return;
    setError(null);
    if (!url.trim()) {
      setError("Please enter your website URL.");
      track(ANALYTICS_EVENT_MAP.scanFormError, { reason: "missing_url" });
      return;
    }
    if (!email.trim() || !/^\S+@\S+\.\S+$/.test(email)) {
      setError("Please enter a valid email address so we can send your report.");
      track(ANALYTICS_EVENT_MAP.scanFormError, { reason: "invalid_email" });
      return;
    }
    track(ANALYTICS_EVENT_MAP.scanFormSubmitted, { url, mode: LEAD_MAGNET_MODE });
    stagingScan.mutate(
      { url, email, stagingRoute: COPY.staging.privatePath },
      {
        onSuccess: () => setSubmitted(true),
        onError: err => {
          console.warn("[VC staging] backend notify failed:", err.message);
          setSubmitted(true);
        },
      },
    );
  }

  return (
    <section
      id="hero-scan"
      style={{
        background:
          "radial-gradient(ellipse at top, rgba(249,115,22,0.10) 0%, transparent 60%), #0a0a0a",
        padding: "72px 24px 96px",
      }}
    >
      <div className="mx-auto" style={{ maxWidth: "1180px" }}>
        <div className="grid lg:grid-cols-[1.1fr_0.9fr] gap-12 items-center">
          <div>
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
              <span
                style={{
                  width: 7,
                  height: 7,
                  background: "#22C55E",
                  borderRadius: "50%",
                }}
              />
              <span
                style={{
                  fontFamily: "'Plus Jakarta Sans', sans-serif",
                  fontSize: 13,
                  fontWeight: 600,
                  color: "#fdba74",
                }}
              >
                {COPY.hero.eyebrow}
              </span>
            </div>

            <h1
              style={{
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontWeight: 800,
                fontSize: "clamp(34px, 5.2vw, 60px)",
                lineHeight: 1.08,
                letterSpacing: "-0.03em",
                color: "white",
                margin: "0 0 20px",
              }}
            >
              {COPY.hero.headline}
            </h1>

            <p
              style={{
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontSize: 18,
                lineHeight: 1.6,
                color: "rgba(255,255,255,0.70)",
                margin: "0 0 32px",
                maxWidth: 580,
              }}
            >
              {COPY.hero.sub}
            </p>

            <div style={{ display: "flex", flexWrap: "wrap", gap: 12, marginBottom: 24 }}>
              <a
                href="#hero-scan"
                onClick={() => track(ANALYTICS_EVENT_MAP.heroSecondaryCta)}
                style={{
                  padding: "12px 22px",
                  borderRadius: 12,
                  background: "transparent",
                  border: "1px solid rgba(255,255,255,0.25)",
                  fontFamily: "'Plus Jakarta Sans', sans-serif",
                  fontWeight: 600,
                  fontSize: 15,
                  color: "white",
                  textDecoration: "none",
                }}
              >
                {COPY.hero.secondaryCta}
              </a>
              <a
                href={COPY.hero.humanCtaHref}
                onClick={() => track(ANALYTICS_EVENT_MAP.heroPhoneCta, { source: "hero" })}
                style={{
                  padding: "12px 22px",
                  borderRadius: 12,
                  background: "rgba(255,255,255,0.04)",
                  border: "1px solid rgba(255,255,255,0.12)",
                  fontFamily: "'Plus Jakarta Sans', sans-serif",
                  fontWeight: 600,
                  fontSize: 15,
                  color: "white",
                  textDecoration: "none",
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 8,
                }}
              >
                <Phone size={14} /> {COPY.hero.humanCta}
              </a>
            </div>

            <p
              style={{
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontSize: 13,
                color: "rgba(255,255,255,0.5)",
                margin: 0,
                maxWidth: 560,
                lineHeight: 1.6,
              }}
            >
              {COPY.hero.trustMicrocopy}
            </p>
          </div>

          {/* Intake card */}
          <div
            style={{
              background: "rgba(255,255,255,0.04)",
              border: "1px solid rgba(255,255,255,0.10)",
              borderRadius: 20,
              padding: 28,
              boxShadow: "0 30px 80px rgba(0,0,0,0.5)",
              backdropFilter: "blur(8px)",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 12 }}>
              <Search size={18} color="#F97316" />
              <span
                style={{
                  fontFamily: "'Plus Jakarta Sans', sans-serif",
                  fontWeight: 700,
                  fontSize: 16,
                  color: "white",
                }}
              >
                Free audience scan
              </span>
            </div>
            <p
              style={{
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontSize: 14,
                color: "rgba(255,255,255,0.6)",
                margin: "0 0 22px",
                lineHeight: 1.6,
              }}
            >
              Paste your URL. We'll send your audience-opportunity report within a few business days.
              No credit card. No proposal call.
            </p>
            {!submitted ? (
              <form onSubmit={handleSubmit} style={{ display: "grid", gap: 12 }}>
                <input
                  type="url"
                  inputMode="url"
                  required
                  value={url}
                  placeholder="https://yourbusiness.com"
                  onChange={(e) => setUrl(e.target.value)}
                  style={{
                    width: "100%",
                    padding: "13px 16px",
                    borderRadius: 12,
                    background: "rgba(0,0,0,0.40)",
                    border: "1px solid rgba(255,255,255,0.15)",
                    color: "white",
                    fontFamily: "'Plus Jakarta Sans', sans-serif",
                    fontSize: 15,
                  }}
                />
                <input
                  type="email"
                  required
                  value={email}
                  placeholder="you@yourbusiness.com"
                  onChange={(e) => setEmail(e.target.value)}
                  style={{
                    width: "100%",
                    padding: "13px 16px",
                    borderRadius: 12,
                    background: "rgba(0,0,0,0.40)",
                    border: "1px solid rgba(255,255,255,0.15)",
                    color: "white",
                    fontFamily: "'Plus Jakarta Sans', sans-serif",
                    fontSize: 15,
                  }}
                />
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
                  disabled={stagingScan.isPending}
                  aria-busy={stagingScan.isPending}
                  style={{
                    padding: "14px 18px",
                    borderRadius: 12,
                    background: stagingScan.isPending
                      ? "linear-gradient(135deg, #b45309, #92400e)"
                      : "linear-gradient(135deg, #F97316, #ea580c)",
                    border: "none",
                    fontFamily: "'Plus Jakarta Sans', sans-serif",
                    fontWeight: 700,
                    fontSize: 15,
                    color: "white",
                    cursor: stagingScan.isPending ? "not-allowed" : "pointer",
                    opacity: stagingScan.isPending ? 0.85 : 1,
                    boxShadow: "0 8px 24px rgba(249,115,22,0.4)",
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: 8,
                    transition: "all 0.2s ease",
                  }}
                >
                  {stagingScan.isPending ? (
                    <>
                      <Loader2 size={16} className="animate-spin" />
                      Submitting your scan…
                    </>
                  ) : (
                    <>
                      {COPY.hero.primaryCta} <ArrowRight size={16} />
                    </>
                  )}
                </button>
                <p
                  style={{
                    fontFamily: "'Plus Jakarta Sans', sans-serif",
                    fontSize: 12,
                    color: "rgba(255,255,255,0.5)",
                    margin: 0,
                    textAlign: "center",
                  }}
                >
                  {COPY.hero.primaryCtaSubline}
                </p>
              </form>
            ) : (
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  textAlign: "center",
                  gap: 12,
                  padding: "12px 0",
                }}
              >
                <div
                  style={{
                    width: 56,
                    height: 56,
                    borderRadius: "50%",
                    background: "rgba(34,197,94,0.12)",
                    border: "1px solid rgba(34,197,94,0.35)",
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
                    fontSize: 17,
                    color: "white",
                    margin: 0,
                    fontWeight: 700,
                  }}
                >
                  Scan request received.
                </p>
                <p
                  style={{
                    fontFamily: "'Plus Jakarta Sans', sans-serif",
                    fontSize: 14,
                    color: "rgba(255,255,255,0.75)",
                    margin: 0,
                    lineHeight: 1.55,
                    maxWidth: 360,
                  }}
                >
                  Alma will review <strong style={{ color: "white" }}>{url}</strong> and email your
                  audience-opportunity report to <strong style={{ color: "white" }}>{email}</strong>{" "}
                  within 1 business day.
                </p>
                <p
                  style={{
                    fontFamily: "'Plus Jakarta Sans', sans-serif",
                    fontSize: 12,
                    color: "rgba(255,255,255,0.45)",
                    margin: 0,
                  }}
                >
                  Check your inbox — and your spam folder, just in case.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

// ──────────────────────────────────────────────────────────────
// 3. ComparisonSection — generic homepage vs audience pages
// ──────────────────────────────────────────────────────────────
function ComparisonSection() {
  return (
    <section style={{ background: "#fafafa", padding: "80px 24px" }}>
      <div className="mx-auto" style={{ maxWidth: 1180 }}>
        <SectionEyebrow text={COPY.comparison.eyebrow} dark />
        <SectionHeadline text={COPY.comparison.headline} dark />
        <SectionSub text={COPY.comparison.sub} dark />

        <div className="grid md:grid-cols-2 gap-6" style={{ marginTop: 40 }}>
          <ComparisonCard
            kind="bad"
            title="One generic homepage"
            points={[
              "Tries to convert every visitor with the same copy",
              "Speaks broadly so it speaks to no one in particular",
              "Conversion depends on the visitor doing the work to see themselves on the page",
              "Updates require redesigning the homepage every time",
            ]}
          />
          <ComparisonCard
            kind="good"
            title="A system of audience pages"
            points={[
              "One dedicated sales page per audience",
              "Each page speaks to exactly one customer type",
              "Conversion is engineered into the page, not the visitor",
              "Audiences can be added, swapped, or refreshed without touching the homepage",
            ]}
          />
        </div>
      </div>
    </section>
  );
}

function ComparisonCard({
  kind,
  title,
  points,
}: {
  kind: "bad" | "good";
  title: string;
  points: string[];
}) {
  const isGood = kind === "good";
  return (
    <div
      style={{
        background: "white",
        borderRadius: 18,
        padding: 28,
        border: isGood ? "1px solid #F97316" : "1px solid #e5e5e5",
        boxShadow: isGood
          ? "0 20px 60px rgba(249,115,22,0.12)"
          : "0 6px 24px rgba(0,0,0,0.04)",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 16 }}>
        <div
          style={{
            width: 32,
            height: 32,
            borderRadius: 10,
            background: isGood ? "#F97316" : "#f3f4f6",
            color: isGood ? "white" : "#737373",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontWeight: 700,
          }}
        >
          {isGood ? <Check size={18} /> : <X size={18} />}
        </div>
        <h3
          style={{
            fontFamily: "'Plus Jakarta Sans', sans-serif",
            fontWeight: 700,
            fontSize: 19,
            margin: 0,
            color: "#0a0a0a",
          }}
        >
          {title}
        </h3>
      </div>
      <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "grid", gap: 10 }}>
        {points.map((p, i) => (
          <li
            key={i}
            style={{
              display: "flex",
              alignItems: "flex-start",
              gap: 10,
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              fontSize: 14.5,
              color: "#404040",
              lineHeight: 1.6,
            }}
          >
            <span
              style={{
                marginTop: 6,
                width: 6,
                height: 6,
                borderRadius: "50%",
                background: isGood ? "#F97316" : "#a3a3a3",
                flexShrink: 0,
              }}
            />
            {p}
          </li>
        ))}
      </ul>
    </div>
  );
}

// ──────────────────────────────────────────────────────────────
// 4. OpportunityBranchVisual — one business, many audience paths
// ──────────────────────────────────────────────────────────────
function OpportunityBranchVisual() {
  const branches = [
    { label: "Audience A", sub: "Repeat customers" },
    { label: "Audience B", sub: "Commercial buyers" },
    { label: "Audience C", sub: "First-time buyers" },
    { label: "Audience D", sub: "Insurance-driven jobs" },
    { label: "Audience E", sub: "Premium / high-ticket" },
  ];
  return (
    <section style={{ background: "#0a0a0a", padding: "80px 24px", color: "white" }}>
      <div className="mx-auto" style={{ maxWidth: 1180 }}>
        <SectionEyebrow text={COPY.branchVisual.eyebrow} />
        <SectionHeadline text={COPY.branchVisual.headline} />
        <SectionSub text={COPY.branchVisual.sub} />

        <div
          style={{
            marginTop: 56,
            display: "grid",
            gridTemplateColumns: "minmax(180px,1fr) auto minmax(260px,2fr)",
            gap: 32,
            alignItems: "center",
          }}
          className="opportunity-branch"
        >
          <div
            style={{
              background: "linear-gradient(135deg, #F97316, #ea580c)",
              borderRadius: 20,
              padding: 24,
              textAlign: "center",
              boxShadow: "0 16px 50px rgba(249,115,22,0.35)",
            }}
          >
            <div
              style={{
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontWeight: 800,
                fontSize: 14,
                color: "white",
                opacity: 0.9,
                marginBottom: 6,
              }}
            >
              YOUR BUSINESS
            </div>
            <div
              style={{
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontWeight: 700,
                fontSize: 22,
                color: "white",
              }}
            >
              One website
            </div>
          </div>

          <div
            style={{
              width: 32,
              height: 2,
              background:
                "linear-gradient(90deg, rgba(249,115,22,0.6), rgba(249,115,22,0.1))",
              display: "none",
            }}
            className="opportunity-branch-connector"
          />

          <div style={{ display: "grid", gap: 12 }}>
            {branches.map((b, i) => (
              <div
                key={i}
                style={{
                  background: "rgba(255,255,255,0.04)",
                  border: "1px solid rgba(255,255,255,0.10)",
                  borderRadius: 14,
                  padding: "14px 18px",
                  display: "flex",
                  alignItems: "center",
                  gap: 14,
                }}
              >
                <div
                  style={{
                    width: 38,
                    height: 38,
                    borderRadius: 10,
                    background: "rgba(249,115,22,0.15)",
                    color: "#fdba74",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontWeight: 800,
                    fontFamily: "'Plus Jakarta Sans', sans-serif",
                    fontSize: 14,
                  }}
                >
                  {String.fromCharCode(65 + i)}
                </div>
                <div>
                  <div
                    style={{
                      fontFamily: "'Plus Jakarta Sans', sans-serif",
                      fontWeight: 700,
                      fontSize: 15,
                      color: "white",
                    }}
                  >
                    {b.label}
                  </div>
                  <div
                    style={{
                      fontFamily: "'Plus Jakarta Sans', sans-serif",
                      fontSize: 13,
                      color: "rgba(255,255,255,0.55)",
                    }}
                  >
                    {b.sub} → its own sales page
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <p
          style={{
            fontFamily: "'Plus Jakarta Sans', sans-serif",
            fontSize: 13,
            color: "rgba(255,255,255,0.45)",
            marginTop: 28,
            textAlign: "center",
            fontStyle: "italic",
          }}
        >
          Audience examples shown are illustrative. Your scan recommends audiences specific to your business.
        </p>
      </div>
    </section>
  );
}

// ──────────────────────────────────────────────────────────────
// 5. AudienceDemoCards — DEMO labeled, links to /examples/:slug
// ──────────────────────────────────────────────────────────────
function AudienceDemoCards() {
  return (
    <section style={{ background: "#fafafa", padding: "80px 24px" }}>
      <div className="mx-auto" style={{ maxWidth: 1180 }}>
        <SectionEyebrow text={COPY.demoCards.eyebrow} dark />
        <SectionHeadline text={COPY.demoCards.headline} dark />
        <SectionSub text={COPY.demoCards.sub} dark />

        <div className="grid md:grid-cols-3 gap-6" style={{ marginTop: 40 }}>
          {DEMO_REGISTRY.map((d) => (
            <Link
              key={d.slug}
              href={`/audience-revenue-system-preview/examples/${d.slug}`}
              onClick={() =>
                track(ANALYTICS_EVENT_MAP.audienceDemoCardClick, { slug: d.slug })
              }
              style={{ textDecoration: "none" }}
            >
              <div
                style={{
                  background: "white",
                  borderRadius: 18,
                  padding: 24,
                  border: "1px solid #e5e5e5",
                  boxShadow: "0 4px 18px rgba(0,0,0,0.05)",
                  transition: "all 0.2s",
                  height: "100%",
                  display: "flex",
                  flexDirection: "column",
                  cursor: "pointer",
                }}
              >
                <span
                  style={{
                    alignSelf: "flex-start",
                    fontFamily: "'Plus Jakarta Sans', sans-serif",
                    fontSize: 11,
                    fontWeight: 700,
                    letterSpacing: "0.06em",
                    color: "#F97316",
                    background: "rgba(249,115,22,0.10)",
                    border: "1px solid rgba(249,115,22,0.25)",
                    borderRadius: 999,
                    padding: "3px 10px",
                    marginBottom: 16,
                    textTransform: "uppercase",
                  }}
                >
                  Demonstration
                </span>
                <h3
                  style={{
                    fontFamily: "'Plus Jakarta Sans', sans-serif",
                    fontWeight: 700,
                    fontSize: 19,
                    margin: "0 0 8px",
                    color: "#0a0a0a",
                  }}
                >
                  {d.industry}
                </h3>
                <p
                  style={{
                    fontFamily: "'Plus Jakarta Sans', sans-serif",
                    fontSize: 14,
                    color: "#525252",
                    margin: "0 0 14px",
                    lineHeight: 1.5,
                  }}
                >
                  Audience: {d.audienceLabel}
                </p>
                <p
                  style={{
                    fontFamily: "'Plus Jakarta Sans', sans-serif",
                    fontSize: 14,
                    color: "#737373",
                    margin: "0 0 16px",
                    lineHeight: 1.6,
                    flex: 1,
                  }}
                >
                  {d.blurb}
                </p>
                <span
                  style={{
                    fontFamily: "'Plus Jakarta Sans', sans-serif",
                    fontSize: 14,
                    fontWeight: 600,
                    color: "#F97316",
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 6,
                  }}
                >
                  View demo page <ArrowRight size={14} />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

// ──────────────────────────────────────────────────────────────
// 6. ProcessSteps — five steps from scan to live
// ──────────────────────────────────────────────────────────────
function ProcessSteps() {
  return (
    <section id="how-it-works" style={{ background: "#0a0a0a", padding: "80px 24px" }}>
      <div className="mx-auto" style={{ maxWidth: 1180 }}>
        <SectionEyebrow text={COPY.process.eyebrow} />
        <SectionHeadline text={COPY.process.headline} />

        <div
          className="grid md:grid-cols-5 gap-4"
          style={{ marginTop: 48 }}
        >
          {COPY.process.steps.map((s) => (
            <div
              key={s.n}
              style={{
                background: "rgba(255,255,255,0.04)",
                border: "1px solid rgba(255,255,255,0.10)",
                borderRadius: 16,
                padding: "22px 18px",
              }}
            >
              <div
                style={{
                  width: 36,
                  height: 36,
                  borderRadius: 10,
                  background: "linear-gradient(135deg, #F97316, #ea580c)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontFamily: "'Plus Jakarta Sans', sans-serif",
                  fontWeight: 800,
                  fontSize: 16,
                  color: "white",
                  marginBottom: 14,
                }}
              >
                {s.n}
              </div>
              <h4
                style={{
                  fontFamily: "'Plus Jakarta Sans', sans-serif",
                  fontWeight: 700,
                  fontSize: 16,
                  color: "white",
                  margin: "0 0 8px",
                }}
              >
                {s.title}
              </h4>
              <p
                style={{
                  fontFamily: "'Plus Jakarta Sans', sans-serif",
                  fontSize: 13.5,
                  color: "rgba(255,255,255,0.65)",
                  margin: 0,
                  lineHeight: 1.55,
                }}
              >
                {s.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ──────────────────────────────────────────────────────────────
// 7. SampleOpportunityReport — clearly DEMO labeled
// ──────────────────────────────────────────────────────────────
function SampleOpportunityReport() {
  const sampleAudiences = [
    { name: "Repeat customers", lift: "highest priority", note: "Customer-base of prior buyers underserved by current homepage." },
    { name: "Insurance-driven jobs", lift: "high priority", note: "Audience needs claim-guidance content the current site lacks." },
    { name: "Commercial buyers", lift: "medium priority", note: "B2B audience treated identically to residential — separate page recommended." },
  ];
  return (
    <section style={{ background: "#fafafa", padding: "80px 24px" }}>
      <div className="mx-auto" style={{ maxWidth: 980 }}>
        <SectionEyebrow text={COPY.sampleReport.eyebrow} dark />
        <SectionHeadline text={COPY.sampleReport.headline} dark />
        <SectionSub text={COPY.sampleReport.sub} dark />

        <div
          style={{
            marginTop: 36,
            background: "white",
            border: "1px solid #e5e5e5",
            borderRadius: 18,
            overflow: "hidden",
            boxShadow: "0 12px 40px rgba(0,0,0,0.08)",
          }}
          onClick={() => track(ANALYTICS_EVENT_MAP.sampleReportClick)}
        >
          <div
            style={{
              background: "#0a0a0a",
              color: "white",
              padding: "14px 24px",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              flexWrap: "wrap",
              gap: 8,
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <FileText size={16} color="#F97316" />
              <span
                style={{
                  fontFamily: "'Plus Jakarta Sans', sans-serif",
                  fontWeight: 700,
                  fontSize: 14,
                }}
              >
                Audience Opportunity Report
              </span>
            </div>
            <span
              style={{
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontSize: 11,
                fontWeight: 700,
                letterSpacing: "0.08em",
                color: "#fdba74",
                background: "rgba(249,115,22,0.15)",
                border: "1px solid rgba(249,115,22,0.30)",
                borderRadius: 999,
                padding: "3px 10px",
                textTransform: "uppercase",
              }}
            >
              {COPY.sampleReport.labelTag}
            </span>
          </div>
          <div style={{ padding: 24 }}>
            <div
              style={{
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontSize: 13,
                color: "#737373",
                marginBottom: 16,
              }}
            >
              Site scanned: <span style={{ color: "#0a0a0a", fontWeight: 600 }}>sample-business.com</span>
            </div>
            <div style={{ display: "grid", gap: 12 }}>
              {sampleAudiences.map((a) => (
                <div
                  key={a.name}
                  style={{
                    border: "1px solid #e5e5e5",
                    borderRadius: 12,
                    padding: "14px 16px",
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      gap: 8,
                      marginBottom: 6,
                    }}
                  >
                    <span
                      style={{
                        fontFamily: "'Plus Jakarta Sans', sans-serif",
                        fontWeight: 700,
                        fontSize: 15,
                        color: "#0a0a0a",
                      }}
                    >
                      {a.name}
                    </span>
                    <span
                      style={{
                        fontFamily: "'Plus Jakarta Sans', sans-serif",
                        fontSize: 12,
                        fontWeight: 700,
                        color: "#F97316",
                        background: "rgba(249,115,22,0.10)",
                        border: "1px solid rgba(249,115,22,0.30)",
                        borderRadius: 999,
                        padding: "2px 10px",
                        textTransform: "lowercase",
                      }}
                    >
                      {a.lift}
                    </span>
                  </div>
                  <p
                    style={{
                      fontFamily: "'Plus Jakarta Sans', sans-serif",
                      fontSize: 13.5,
                      color: "#525252",
                      margin: 0,
                      lineHeight: 1.55,
                    }}
                  >
                    {a.note}
                  </p>
                </div>
              ))}
            </div>
            <p
              style={{
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontSize: 12,
                color: "#a3a3a3",
                marginTop: 18,
                fontStyle: "italic",
                textAlign: "center",
              }}
            >
              This is a sample report for demonstration. Your real report is tailored to your URL, your industry, and your audiences.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

// ──────────────────────────────────────────────────────────────
// 8. MonthlyValueSection — what the recurring fee actually covers
// ──────────────────────────────────────────────────────────────
function MonthlyValueSection() {
  const iconMap: Record<string, React.ReactNode> = {
    uptime: <Shield size={18} color="#F97316" />,
    review: <RefreshCw size={18} color="#F97316" />,
    ai: <Sparkles size={18} color="#F97316" />,
    copy: <FileText size={18} color="#F97316" />,
    audience: <Users size={18} color="#F97316" />,
    support: <PhoneCall size={18} color="#F97316" />,
  };
  return (
    <section style={{ background: "white", padding: "80px 24px" }}>
      <div className="mx-auto" style={{ maxWidth: 1180 }}>
        <SectionEyebrow text={COPY.monthlyValue.eyebrow} dark />
        <SectionHeadline text={COPY.monthlyValue.headline} dark />
        <SectionSub text={COPY.monthlyValue.sub} dark />

        <div className="grid md:grid-cols-3 gap-4" style={{ marginTop: 40 }}>
          {COPY.monthlyValue.cards.map((c) => (
            <div
              key={c.title}
              onClick={() => track(ANALYTICS_EVENT_MAP.monthlyValueCardClick, { card: c.title })}
              style={{
                background: "#fafafa",
                borderRadius: 16,
                padding: 22,
                border: "1px solid #e5e5e5",
              }}
            >
              <div
                style={{
                  width: 38,
                  height: 38,
                  borderRadius: 10,
                  background: "rgba(249,115,22,0.10)",
                  border: "1px solid rgba(249,115,22,0.25)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  marginBottom: 14,
                }}
              >
                {iconMap[c.icon]}
              </div>
              <h4
                style={{
                  fontFamily: "'Plus Jakarta Sans', sans-serif",
                  fontWeight: 700,
                  fontSize: 16,
                  margin: "0 0 8px",
                  color: "#0a0a0a",
                }}
              >
                {c.title}
              </h4>
              <p
                style={{
                  fontFamily: "'Plus Jakarta Sans', sans-serif",
                  fontSize: 14,
                  color: "#525252",
                  margin: 0,
                  lineHeight: 1.55,
                }}
              >
                {c.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ──────────────────────────────────────────────────────────────
// 9. OfferPricingCards — reads from getActiveTiers()
// ──────────────────────────────────────────────────────────────
function OfferPricingCards() {
  const tiers = getActiveTiers();
  return (
    <section id="pricing" style={{ background: "#0a0a0a", padding: "80px 24px" }}>
      <div className="mx-auto" style={{ maxWidth: 1180 }}>
        <SectionEyebrow text={COPY.pricing.eyebrow} />
        <SectionHeadline text={COPY.pricing.headline} />
        <SectionSub text={COPY.pricing.sub} />

        <div
          className="grid gap-6"
          style={{
            marginTop: 40,
            gridTemplateColumns: `repeat(${Math.min(tiers.length, 3)}, minmax(0,1fr))`,
          }}
        >
          {tiers.map((t) => (
            <div
              key={t.id}
              style={{
                background: t.highlight
                  ? "linear-gradient(180deg, rgba(249,115,22,0.10), rgba(249,115,22,0.02))"
                  : "rgba(255,255,255,0.03)",
                border: t.highlight
                  ? "1px solid rgba(249,115,22,0.40)"
                  : "1px solid rgba(255,255,255,0.10)",
                borderRadius: 20,
                padding: 28,
                position: "relative",
              }}
            >
              {t.highlight && (
                <span
                  style={{
                    position: "absolute",
                    top: -10,
                    left: 20,
                    background: "linear-gradient(135deg, #F97316, #ea580c)",
                    color: "white",
                    fontFamily: "'Plus Jakarta Sans', sans-serif",
                    fontWeight: 700,
                    fontSize: 11,
                    letterSpacing: "0.08em",
                    textTransform: "uppercase",
                    borderRadius: 999,
                    padding: "4px 12px",
                  }}
                >
                  Recommended
                </span>
              )}
              <h3
                style={{
                  fontFamily: "'Plus Jakarta Sans', sans-serif",
                  fontWeight: 700,
                  fontSize: 18,
                  color: "white",
                  margin: "0 0 8px",
                }}
              >
                {t.label}
              </h3>
              <p
                style={{
                  fontFamily: "'Plus Jakarta Sans', sans-serif",
                  fontSize: 14,
                  color: "rgba(255,255,255,0.65)",
                  margin: "0 0 22px",
                  lineHeight: 1.55,
                }}
              >
                {t.shortTagline}
              </p>
              <div
                style={{
                  display: "flex",
                  alignItems: "baseline",
                  gap: 8,
                  marginBottom: 6,
                }}
              >
                <span
                  style={{
                    fontFamily: "'Plus Jakarta Sans', sans-serif",
                    fontWeight: 800,
                    fontSize: 36,
                    color: "white",
                    letterSpacing: "-0.02em",
                  }}
                >
                  {formatPrice(t.setupCents)}
                </span>
                <span
                  style={{
                    fontFamily: "'Plus Jakarta Sans', sans-serif",
                    fontSize: 14,
                    color: "rgba(255,255,255,0.6)",
                  }}
                >
                  to start
                </span>
              </div>
              {t.monthlyCents > 0 ? (
                <div
                  style={{
                    fontFamily: "'Plus Jakarta Sans', sans-serif",
                    fontSize: 15,
                    color: "rgba(255,255,255,0.8)",
                    marginBottom: 18,
                  }}
                >
                  Then {formatPrice(t.monthlyCents)} / month —{" "}
                  <span style={{ color: "#fdba74" }}>only after we mark you live</span>
                </div>
              ) : (
                <div
                  style={{
                    fontFamily: "'Plus Jakarta Sans', sans-serif",
                    fontSize: 13,
                    color: "rgba(255,255,255,0.55)",
                    marginBottom: 18,
                  }}
                >
                  One-time
                </div>
              )}
              <ul style={{ listStyle: "none", padding: 0, margin: "16px 0 18px", display: "grid", gap: 8 }}>
                {t.includes.map((i, idx) => (
                  <li
                    key={idx}
                    style={{
                      display: "flex",
                      alignItems: "flex-start",
                      gap: 8,
                      fontFamily: "'Plus Jakarta Sans', sans-serif",
                      fontSize: 14,
                      color: "rgba(255,255,255,0.85)",
                      lineHeight: 1.55,
                    }}
                  >
                    <Check size={14} color="#22C55E" style={{ marginTop: 4, flexShrink: 0 }} /> {i}
                  </li>
                ))}
              </ul>
              {t.notIncluded.length > 0 && (
                <ul style={{ listStyle: "none", padding: 0, margin: "0 0 22px", display: "grid", gap: 8 }}>
                  {t.notIncluded.map((i, idx) => (
                    <li
                      key={idx}
                      style={{
                        display: "flex",
                        alignItems: "flex-start",
                        gap: 8,
                        fontFamily: "'Plus Jakarta Sans', sans-serif",
                        fontSize: 13,
                        color: "rgba(255,255,255,0.5)",
                        lineHeight: 1.5,
                      }}
                    >
                      <X size={13} color="#a3a3a3" style={{ marginTop: 4, flexShrink: 0 }} /> {i}
                    </li>
                  ))}
                </ul>
              )}
              <a
                href="#hero-scan"
                onClick={() => track(ANALYTICS_EVENT_MAP.pricingCardCtaClick, { tier: t.id })}
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 8,
                  width: "100%",
                  padding: "12px 18px",
                  borderRadius: 12,
                  background: t.highlight
                    ? "linear-gradient(135deg, #F97316, #ea580c)"
                    : "transparent",
                  border: t.highlight ? "none" : "1px solid rgba(255,255,255,0.25)",
                  fontFamily: "'Plus Jakarta Sans', sans-serif",
                  fontWeight: 700,
                  fontSize: 14,
                  color: "white",
                  textDecoration: "none",
                }}
              >
                Start with a free scan <ArrowRight size={14} />
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ──────────────────────────────────────────────────────────────
// 10. FAQAccordion
// ──────────────────────────────────────────────────────────────
function FAQAccordion() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section style={{ background: "white", padding: "80px 24px" }}>
      <div className="mx-auto" style={{ maxWidth: 880 }}>
        <SectionEyebrow text={COPY.faq.eyebrow} dark />
        <SectionHeadline text={COPY.faq.headline} dark />

        <div style={{ marginTop: 36, display: "grid", gap: 10 }}>
          {FAQ_ENTRIES.map((f, idx) => (
            <div
              key={idx}
              style={{
                background: "#fafafa",
                border: "1px solid #e5e5e5",
                borderRadius: 12,
              }}
            >
              <button
                onClick={() => {
                  const next = open === idx ? null : idx;
                  setOpen(next);
                  if (next !== null) track(ANALYTICS_EVENT_MAP.faqExpand, { index: idx });
                }}
                style={{
                  width: "100%",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: 12,
                  padding: "16px 18px",
                  background: "transparent",
                  border: "none",
                  textAlign: "left",
                  cursor: "pointer",
                  fontFamily: "'Plus Jakarta Sans', sans-serif",
                  fontWeight: 600,
                  fontSize: 15,
                  color: "#0a0a0a",
                }}
              >
                <span>{f.q}</span>
                <ChevronDown
                  size={18}
                  style={{
                    transition: "transform 0.2s",
                    transform: open === idx ? "rotate(180deg)" : "rotate(0deg)",
                    color: "#737373",
                  }}
                />
              </button>
              {open === idx && (
                <div
                  style={{
                    padding: "0 18px 16px",
                    fontFamily: "'Plus Jakarta Sans', sans-serif",
                    fontSize: 14,
                    color: "#525252",
                    lineHeight: 1.65,
                  }}
                >
                  {f.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ──────────────────────────────────────────────────────────────
// 11. TermsTransparencySection — public-approved terms only
// ──────────────────────────────────────────────────────────────
function TermsTransparencySection() {
  const publicTerms = getPublicTerms();
  const draftCount = TERMS.length - publicTerms.length;
  return (
    <section style={{ background: "#fafafa", padding: "60px 24px" }}>
      <div className="mx-auto" style={{ maxWidth: 980 }}>
        <SectionEyebrow text="Terms — what you get and what you don't" dark />
        <SectionHeadline text="Plain English. No fine print." dark />

        <div
          style={{
            marginTop: 28,
            background: "white",
            border: "1px solid #e5e5e5",
            borderRadius: 16,
            padding: 24,
          }}
        >
          <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "grid", gap: 14 }}>
            {publicTerms.map((t) => (
              <li
                key={t.id}
                style={{
                  display: "grid",
                  gridTemplateColumns: "auto 1fr",
                  gap: 12,
                  alignItems: "flex-start",
                }}
                onClick={() => track(ANALYTICS_EVENT_MAP.termsLinkClick, { id: t.id })}
              >
                <Check size={16} color="#22C55E" style={{ marginTop: 4 }} />
                <div>
                  <div
                    style={{
                      fontFamily: "'Plus Jakarta Sans', sans-serif",
                      fontWeight: 700,
                      fontSize: 14,
                      color: "#0a0a0a",
                      marginBottom: 3,
                    }}
                  >
                    {t.label}
                  </div>
                  <div
                    style={{
                      fontFamily: "'Plus Jakarta Sans', sans-serif",
                      fontSize: 14,
                      color: "#525252",
                      lineHeight: 1.55,
                    }}
                  >
                    {t.body}
                  </div>
                </div>
              </li>
            ))}
          </ul>
          {draftCount > 0 && (
            <div
              style={{
                marginTop: 18,
                padding: "12px 14px",
                background: "#fef3c7",
                border: "1px solid #fcd34d",
                borderRadius: 10,
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontSize: 13,
                color: "#78350f",
                lineHeight: 1.55,
              }}
            >
              <strong>{draftCount} additional term{draftCount > 1 ? "s" : ""} drafted, pending founder's approval before public display.</strong>{" "}
              Refund window, cancellation, and ownership language are written and reviewable in the staging config but not yet shown to public visitors.
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

// ──────────────────────────────────────────────────────────────
// 12. ProofSection — placeholder until items approved
// ──────────────────────────────────────────────────────────────
function ProofSection() {
  const items = getDisplayableProof();
  if (items.length > 0) {
    return null; // real proof renders here when approved; until then show placeholder
  }
  return (
    <section style={{ background: "#0a0a0a", padding: "60px 24px" }}>
      <div className="mx-auto" style={{ maxWidth: 880, textAlign: "center" }}>
        <SectionEyebrow text="Proof" />
        <SectionHeadline text="Verified customer case studies coming soon." />
        <p
          style={{
            fontFamily: "'Plus Jakarta Sans', sans-serif",
            fontSize: 14,
            color: "rgba(255,255,255,0.5)",
            margin: "16px auto 0",
            maxWidth: 620,
            lineHeight: 1.6,
            fontStyle: "italic",
          }}
        >
          We don't publish testimonials or statistics that haven't been verified and approved by the customer.
          Approved case studies will be added here as they become available.
        </p>
      </div>
    </section>
  );
}

// ──────────────────────────────────────────────────────────────
// 13. AlmaIntroSection — clarifies AI as intelligence, not replacement
// ──────────────────────────────────────────────────────────────
function AlmaIntroSection() {
  useEffect(() => {
    track(ANALYTICS_EVENT_MAP.almaSectionView);
  }, []);
  return (
    <section style={{ background: "white", padding: "72px 24px" }}>
      <div className="mx-auto" style={{ maxWidth: 980 }}>
        <SectionEyebrow text={COPY.alma.eyebrow} dark />
        <SectionHeadline text={COPY.alma.headline} dark />
        <SectionSub text={COPY.alma.sub} dark />

        <div className="grid md:grid-cols-3 gap-4" style={{ marginTop: 32 }}>
          {[
            { icon: <Sparkles size={18} color="#F97316" />, t: "Drafts", b: "Alma drafts page copy faster than a writer." },
            { icon: <Layers size={18} color="#F97316" />, t: "Organizes", b: "Alma keeps audience pages, FAQs, and offers in sync." },
            { icon: <Users size={18} color="#F97316" />, t: "Answers", b: "Alma answers customer questions on your live pages." },
          ].map((c) => (
            <div
              key={c.t}
              style={{
                background: "#fafafa",
                borderRadius: 14,
                padding: 20,
                border: "1px solid #e5e5e5",
              }}
            >
              <div style={{ marginBottom: 10 }}>{c.icon}</div>
              <div
                style={{
                  fontFamily: "'Plus Jakarta Sans', sans-serif",
                  fontWeight: 700,
                  fontSize: 15,
                  color: "#0a0a0a",
                  marginBottom: 4,
                }}
              >
                {c.t}
              </div>
              <p
                style={{
                  fontFamily: "'Plus Jakarta Sans', sans-serif",
                  fontSize: 13.5,
                  color: "#525252",
                  margin: 0,
                  lineHeight: 1.55,
                }}
              >
                {c.b}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ──────────────────────────────────────────────────────────────
// 14. HumanTrustAndContactSection
// ──────────────────────────────────────────────────────────────
function HumanTrustAndContactSection() {
  return (
    <section style={{ background: "#0a0a0a", padding: "72px 24px", color: "white" }}>
      <div className="mx-auto" style={{ maxWidth: 980 }}>
        <SectionEyebrow text={COPY.trust.eyebrow} />
        <SectionHeadline text={COPY.trust.headline} />
        <SectionSub text={COPY.trust.sub} />

        <div className="grid md:grid-cols-2 gap-6" style={{ marginTop: 36 }}>
          <a
            href={`tel:${CONTACT_CONFIG.phoneE164}`}
            onClick={() => track(ANALYTICS_EVENT_MAP.heroPhoneCta, { source: "trust" })}
            style={{
              background: "rgba(255,255,255,0.04)",
              border: "1px solid rgba(255,255,255,0.10)",
              borderRadius: 16,
              padding: 22,
              textDecoration: "none",
              color: "white",
              display: "flex",
              alignItems: "center",
              gap: 14,
            }}
          >
            <Phone size={22} color="#F97316" />
            <div>
              <div
                style={{
                  fontFamily: "'Plus Jakarta Sans', sans-serif",
                  fontSize: 13,
                  color: "rgba(255,255,255,0.55)",
                }}
              >
                Call
              </div>
              <div
                style={{
                  fontFamily: "'Plus Jakarta Sans', sans-serif",
                  fontWeight: 700,
                  fontSize: 18,
                }}
              >
                {CONTACT_CONFIG.phoneDisplay}
              </div>
            </div>
          </a>
          <a
            href={`mailto:${CONTACT_CONFIG.email}`}
            style={{
              background: "rgba(255,255,255,0.04)",
              border: "1px solid rgba(255,255,255,0.10)",
              borderRadius: 16,
              padding: 22,
              textDecoration: "none",
              color: "white",
              display: "flex",
              alignItems: "center",
              gap: 14,
            }}
          >
            <Mail size={22} color="#F97316" />
            <div>
              <div
                style={{
                  fontFamily: "'Plus Jakarta Sans', sans-serif",
                  fontSize: 13,
                  color: "rgba(255,255,255,0.55)",
                }}
              >
                Email
              </div>
              <div
                style={{
                  fontFamily: "'Plus Jakarta Sans', sans-serif",
                  fontWeight: 700,
                  fontSize: 18,
                }}
              >
                {CONTACT_CONFIG.email}
              </div>
            </div>
          </a>
        </div>

        <div
          style={{
            marginTop: 22,
            fontFamily: "'Plus Jakarta Sans', sans-serif",
            fontSize: 13,
            color: "rgba(255,255,255,0.5)",
            textAlign: "center",
          }}
        >
          {CONTACT_CONFIG.ownerName} — {CONTACT_CONFIG.ownerTitle}
        </div>
      </div>
    </section>
  );
}

// ──────────────────────────────────────────────────────────────
// 15. FoundingPartnerSection — gated by PARTNER_CONFIG
// ──────────────────────────────────────────────────────────────
function FoundingPartnerSection() {
  if (PARTNER_CONFIG.commissionLanguage === "withheld") return null;
  const isPublic = PARTNER_CONFIG.commissionLanguage === "approved-public";
  return (
    <section style={{ background: "#fafafa", padding: "72px 24px" }}>
      <div className="mx-auto" style={{ maxWidth: 980 }}>
        <SectionEyebrow text={COPY.founder.eyebrow} dark />
        <SectionHeadline text={COPY.founder.headline} dark />
        <SectionSub text={COPY.founder.sub} dark />

        {!isPublic && (
          <div
            style={{
              marginTop: 28,
              padding: "14px 18px",
              background: "#fef3c7",
              border: "1px solid #fcd34d",
              borderRadius: 10,
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              fontSize: 13,
              color: "#78350f",
              lineHeight: 1.55,
            }}
          >
            <strong>Internal draft (staging view):</strong> {PARTNER_CONFIG.draftCommissionPercent}% commission, {PARTNER_CONFIG.draftDurationLabel}. Public commission language is hidden until the founder marks <code>commissionLanguage: "approved-public"</code> in the staging config.
          </div>
        )}

        {PARTNER_CONFIG.applicationFormActive && (
          <div style={{ marginTop: 24, textAlign: "center" }}>
            <Link
              href="/audience-revenue-partners-preview"
              onClick={() => track(ANALYTICS_EVENT_MAP.partnerApplyClick)}
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                padding: "12px 22px",
                borderRadius: 12,
                background: "#0a0a0a",
                color: "white",
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontWeight: 700,
                fontSize: 14,
                textDecoration: "none",
              }}
            >
              View partner program <ArrowRight size={14} />
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}

// ──────────────────────────────────────────────────────────────
// 16. FinalOpportunityCTA
// ──────────────────────────────────────────────────────────────
function FinalOpportunityCTA() {
  return (
    <section style={{ background: "#0a0a0a", padding: "96px 24px" }}>
      <div className="mx-auto" style={{ maxWidth: 880, textAlign: "center" }}>
        <SectionEyebrow text={COPY.finalCta.eyebrow} />
        <h2
          style={{
            fontFamily: "'Plus Jakarta Sans', sans-serif",
            fontWeight: 800,
            fontSize: "clamp(28px, 4.4vw, 44px)",
            lineHeight: 1.1,
            letterSpacing: "-0.03em",
            color: "white",
            margin: "12px 0 16px",
          }}
        >
          {COPY.finalCta.headline}
        </h2>
        <p
          style={{
            fontFamily: "'Plus Jakarta Sans', sans-serif",
            fontSize: 17,
            color: "rgba(255,255,255,0.7)",
            margin: "0 auto 28px",
            maxWidth: 560,
            lineHeight: 1.6,
          }}
        >
          {COPY.finalCta.sub}
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          <a
            href="#hero-scan"
            onClick={() => track(ANALYTICS_EVENT_MAP.finalCtaClick, { variant: "primary" })}
            style={{
              padding: "14px 26px",
              borderRadius: 12,
              background: "linear-gradient(135deg, #F97316, #ea580c)",
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              fontWeight: 700,
              fontSize: 15,
              color: "white",
              textDecoration: "none",
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
              boxShadow: "0 12px 28px rgba(249,115,22,0.4)",
            }}
          >
            {COPY.finalCta.primary} <ArrowRight size={16} />
          </a>
          <a
            href={COPY.finalCta.secondaryHref}
            onClick={() => track(ANALYTICS_EVENT_MAP.finalCtaClick, { variant: "secondary" })}
            style={{
              padding: "14px 26px",
              borderRadius: 12,
              background: "transparent",
              border: "1px solid rgba(255,255,255,0.25)",
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              fontWeight: 600,
              fontSize: 15,
              color: "white",
              textDecoration: "none",
            }}
          >
            {COPY.finalCta.secondary}
          </a>
        </div>
      </div>
    </section>
  );
}

// ──────────────────────────────────────────────────────────────
// 17. FocusedFooter
// ──────────────────────────────────────────────────────────────
function FocusedFooter() {
  return (
    <footer
      style={{
        background: "#050505",
        padding: "40px 24px 80px",
        borderTop: "1px solid rgba(255,255,255,0.08)",
      }}
    >
      <div
        className="mx-auto"
        style={{
          maxWidth: 1180,
          display: "grid",
          gap: 18,
          textAlign: "center",
        }}
      >
        <p
          style={{
            fontFamily: "'Plus Jakarta Sans', sans-serif",
            fontSize: 14,
            color: "rgba(255,255,255,0.6)",
            margin: 0,
            lineHeight: 1.65,
            maxWidth: 720,
            marginInline: "auto",
          }}
        >
          {COPY.footer.tagline}
        </p>
        <div
          style={{
            fontFamily: "'Plus Jakarta Sans', sans-serif",
            fontSize: 12,
            color: "rgba(255,255,255,0.4)",
            lineHeight: 1.55,
          }}
        >
          © {new Date().getFullYear()} {COPY.brand}. {COPY.footer.legalDraftLine}
        </div>
      </div>
    </footer>
  );
}

// ──────────────────────────────────────────────────────────────
// 18. MobileStickyCTA
// ──────────────────────────────────────────────────────────────
function MobileStickyCTA() {
  return (
    <div
      className="md:hidden"
      style={{
        position: "fixed",
        bottom: 0,
        left: 0,
        right: 0,
        background: "rgba(10,10,10,0.95)",
        borderTop: "1px solid rgba(255,255,255,0.10)",
        backdropFilter: "blur(12px)",
        padding: "10px 12px",
        zIndex: 60,
        display: "flex",
        gap: 8,
      }}
    >
      <a
        href={`tel:${CONTACT_CONFIG.phoneE164}`}
        onClick={() => track(ANALYTICS_EVENT_MAP.mobileStickyCtaClick, { variant: "call" })}
        style={{
          flex: "0 0 auto",
          padding: "12px 14px",
          borderRadius: 10,
          background: "rgba(255,255,255,0.06)",
          border: "1px solid rgba(255,255,255,0.12)",
          color: "white",
          textDecoration: "none",
          fontFamily: "'Plus Jakarta Sans', sans-serif",
          fontWeight: 600,
          fontSize: 13,
          display: "inline-flex",
          alignItems: "center",
          gap: 6,
        }}
      >
        <Phone size={14} /> Call
      </a>
      <a
        href="#hero-scan"
        onClick={() => track(ANALYTICS_EVENT_MAP.mobileStickyCtaClick, { variant: "scan" })}
        style={{
          flex: 1,
          padding: "12px 14px",
          borderRadius: 10,
          background: "linear-gradient(135deg, #F97316, #ea580c)",
          color: "white",
          textDecoration: "none",
          fontFamily: "'Plus Jakarta Sans', sans-serif",
          fontWeight: 700,
          fontSize: 13.5,
          display: "inline-flex",
          alignItems: "center",
          justifyContent: "center",
          gap: 6,
        }}
      >
        Find My Missed Audiences <ArrowRight size={14} />
      </a>
    </div>
  );
}

// ──────────────────────────────────────────────────────────────
// Small typographic helpers
// ──────────────────────────────────────────────────────────────
function SectionEyebrow({ text, dark = false }: { text: string; dark?: boolean }) {
  return (
    <div
      style={{
        display: "inline-block",
        fontFamily: "'Plus Jakarta Sans', sans-serif",
        fontSize: 12,
        fontWeight: 700,
        letterSpacing: "0.08em",
        color: dark ? "#F97316" : "#fdba74",
        textTransform: "uppercase",
        marginBottom: 10,
      }}
    >
      {text}
    </div>
  );
}
function SectionHeadline({ text, dark = false }: { text: string; dark?: boolean }) {
  return (
    <h2
      style={{
        fontFamily: "'Plus Jakarta Sans', sans-serif",
        fontWeight: 800,
        fontSize: "clamp(26px, 3.6vw, 38px)",
        lineHeight: 1.15,
        letterSpacing: "-0.03em",
        color: dark ? "#0a0a0a" : "white",
        margin: "0 0 12px",
        maxWidth: 820,
      }}
    >
      {text}
    </h2>
  );
}
function SectionSub({ text, dark = false }: { text: string; dark?: boolean }) {
  return (
    <p
      style={{
        fontFamily: "'Plus Jakarta Sans', sans-serif",
        fontSize: 16,
        color: dark ? "#525252" : "rgba(255,255,255,0.65)",
        margin: 0,
        maxWidth: 720,
        lineHeight: 1.65,
      }}
    >
      {text}
    </p>
  );
}

// ──────────────────────────────────────────────────────────────
// Page export — composes every section in order
// ──────────────────────────────────────────────────────────────
export default function AudienceRevenueSystemPreview() {
  useEffect(() => {
    track(ANALYTICS_EVENT_MAP.pageView, { route: COPY.staging.privatePath });
  }, []);

  return (
    <div style={{ background: "white", minHeight: "100vh" }}>
      <StagingBanner />
      <FocusedHeader />
      <HeroAudienceScan />
      <ComparisonSection />
      <OpportunityBranchVisual />
      <AudienceDemoCards />
      <ProcessSteps />
      <SampleOpportunityReport />
      <MonthlyValueSection />
      <OfferPricingCards />
      <FAQAccordion />
      <TermsTransparencySection />
      <ProofSection />
      <AlmaIntroSection />
      <HumanTrustAndContactSection />
      <FoundingPartnerSection />
      <FinalOpportunityCTA />
      <FocusedFooter />
      <MobileStickyCTA />
    </div>
  );
}
