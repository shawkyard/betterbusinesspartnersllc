/**
 * /start — TWO TIERS. Pick one. Pay first month. Done.
 *
 * The 10th-grade test: still no math, no proposals, no calls. The only choice
 * is which tier — Starter (10 pages, $245/mo) or Flagship (20 pages, $395/mo,
 * the "20 for 20" anchor offer). Tier is preselected from ?plan= or defaults
 * to Flagship. Customer pays only the first month at checkout.
 */
import { useEffect, useMemo, useState } from "react";
import { trpc } from "@/lib/trpc";
import { toast } from "sonner";
import { useScan } from "@/contexts/ScanContext";
import { Check } from "lucide-react";
import TrustBadgeRow from "@/components/TrustBadgeRow";
import { PLAN_LIST, PLANS, type PlanSlug, DEFAULT_PLAN } from "@shared/pricing";

const FONT = "'Plus Jakarta Sans', sans-serif";
const ORANGE = "#F97316";
const ORANGE_DARK = "#ea580c";
const WHITE = "#ffffff";
const DARK = "#080810";

function readPlanFromQuery(): PlanSlug {
  if (typeof window === "undefined") return DEFAULT_PLAN;
  const q = new URLSearchParams(window.location.search).get("plan");
  if (q === "starter" || q === "flagship") return q;
  return DEFAULT_PLAN;
}

export default function Start() {
  const { openScan } = useScan();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [planSlug, setPlanSlug] = useState<PlanSlug>(() => readPlanFromQuery());

  // Keep ?plan= in sync with the picker so reloads / shares preserve the choice.
  useEffect(() => {
    if (typeof window === "undefined") return;
    const url = new URL(window.location.href);
    url.searchParams.set("plan", planSlug);
    window.history.replaceState({}, "", url.toString());
  }, [planSlug]);

  const plan = useMemo(() => PLANS[planSlug], [planSlug]);

  const checkout = trpc.stripe.createPlanCheckout.useMutation({
    onSuccess: (data) => {
      if (data.url) {
        window.open(data.url, "_blank", "noopener,noreferrer");
        toast.success("Opening secure Stripe checkout in a new tab\u2026");
      } else {
        toast.error("Could not start checkout. Please try again.");
      }
    },
    onError: () => {
      toast.error("Checkout temporarily unavailable. Call 801-624-8688.");
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) {
      toast.error("Please enter your email so we can send your receipt.");
      return;
    }
    checkout.mutate({
      planSlug,
      origin: window.location.origin,
      customerName: name || undefined,
      customerEmail: email,
    });
  };

  return (
    <div style={{ background: DARK, minHeight: "100vh", paddingTop: 88, paddingBottom: 80, fontFamily: FONT }}>
      {/* Hero */}
      <section style={{ padding: "32px 24px 16px" }}>
        <div style={{ maxWidth: 760, margin: "0 auto", textAlign: "center" }}>
          <div style={pill}>Start Today</div>
          <h1 style={h1}>
            Pay your first month. <span style={{ color: ORANGE }}>We start tomorrow.</span>
          </h1>
          <p style={sub}>
            No setup fee. No proposals. No 30-page contracts. Type your email,
            pay your <strong style={{ color: WHITE }}>first month</strong> in
            Stripe, and Alma calls you within 24 hours to kick off your site.
            12-month commitment, then cancel anytime.
          </p>
          <div
            style={{
              marginTop: 18,
              display: "inline-flex",
              alignItems: "center",
              gap: 10,
              flexWrap: "wrap",
              justifyContent: "center",
              fontFamily: FONT,
              fontSize: 13.5,
              color: "rgba(255,255,255,0.7)",
            }}
          >
            <span style={{ color: ORANGE, fontWeight: 900, letterSpacing: 1 }}>★★★★★</span>
            <span><strong style={{ color: WHITE }}>4.9/5</strong> from hundreds of small-business owners</span>
          </div>
        </div>
      </section>

      {/* Tier picker */}
      <section style={{ padding: "16px 24px 0" }} data-testid="start-tier-picker">
        <div
          style={{
            maxWidth: 760,
            margin: "0 auto",
            display: "grid",
            gridTemplateColumns: "repeat(2, 1fr)",
            gap: 14,
          }}
          className="start-tier-grid"
        >
          {PLAN_LIST.map((p) => {
            const active = p.slug === planSlug;
            return (
              <button
                key={p.slug}
                type="button"
                onClick={() => setPlanSlug(p.slug)}
                aria-pressed={active}
                data-testid={`start-tier-${p.slug}`}
                style={{
                  textAlign: "left",
                  cursor: "pointer",
                  background: active
                    ? "linear-gradient(180deg, rgba(249,115,22,0.10), rgba(249,115,22,0.04))"
                    : "rgba(255,255,255,0.025)",
                  border: active ? `2px solid ${ORANGE}` : "1px solid rgba(255,255,255,0.10)",
                  borderRadius: 16,
                  padding: 18,
                  color: WHITE,
                  fontFamily: FONT,
                  position: "relative",
                  transition: "all 120ms ease",
                  boxShadow: active ? "0 18px 40px rgba(249,115,22,0.22)" : "none",
                }}
              >
                {p.slug === "flagship" && (
                  <div
                    style={{
                      position: "absolute",
                      top: -10,
                      right: 12,
                      background: ORANGE,
                      color: WHITE,
                      fontSize: 10.5,
                      fontWeight: 900,
                      letterSpacing: "0.12em",
                      padding: "3px 10px",
                      borderRadius: 100,
                      textTransform: "uppercase",
                    }}
                  >
                    Best Value
                  </div>
                )}
                <div style={{ fontSize: 12, fontWeight: 800, letterSpacing: "0.14em", color: ORANGE, textTransform: "uppercase" }}>
                  {p.brandLabel}
                </div>
                <div style={{ fontSize: 22, fontWeight: 900, marginTop: 4 }}>{p.name}</div>
                <div style={{ fontSize: 14, color: "rgba(255,255,255,0.65)", marginTop: 6, lineHeight: 1.5 }}>
                  {p.tagline}
                </div>
                <div style={{ display: "flex", alignItems: "baseline", gap: 8, marginTop: 14 }}>
                  <span style={{ fontSize: 38, fontWeight: 900, letterSpacing: "-0.03em" }}>${p.monthly}</span>
                  <span style={{ fontSize: 14, color: "rgba(255,255,255,0.6)" }}>/mo</span>
                </div>
                <div style={{ fontSize: 12.5, color: "rgba(255,255,255,0.55)", marginTop: 2 }}>
                  {p.pages} pages · ${p.perPage.toFixed(2)}/page
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* The card */}
      <section style={{ padding: "16px 24px 0" }}>
        <form
          onSubmit={handleSubmit}
          style={{
            maxWidth: 560,
            margin: "20px auto 0",
            background: "linear-gradient(180deg, #0e0e1f 0%, #0a0a16 100%)",
            border: `2px solid ${ORANGE}`,
            borderRadius: 22,
            padding: 28,
            boxShadow: "0 26px 60px rgba(249,115,22,0.18)",
          }}
        >
          {/* Price band */}
          <div style={{ textAlign: "center", marginBottom: 22 }}>
            <div
              style={{
                fontFamily: FONT,
                fontWeight: 800,
                fontSize: 11,
                letterSpacing: "0.16em",
                color: ORANGE,
                textTransform: "uppercase",
                marginBottom: 8,
              }}
            >
              Pay Today — Your First Month
            </div>
            <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: "clamp(56px, 9vw, 88px)", color: WHITE, lineHeight: 1, letterSpacing: "-0.04em" }}>
              ${plan.monthly}
            </div>
            <div style={{ fontFamily: FONT, fontSize: 16, color: "rgba(255,255,255,0.78)", fontWeight: 700, marginTop: 8 }}>
              Then ${plan.monthly} / month — {plan.pages} pages · 12-month commitment
            </div>
          </div>

          {/* What you get */}
          <ul style={{ listStyle: "none", padding: 0, margin: "0 0 22px", display: "grid", gap: 9 }}>
            {plan.features.map((it) => (
              <li
                key={it}
                style={{
                  display: "flex",
                  gap: 10,
                  alignItems: "flex-start",
                  fontFamily: FONT,
                  fontSize: 14.5,
                  color: "rgba(255,255,255,0.85)",
                  lineHeight: 1.5,
                }}
              >
                <span
                  style={{
                    flexShrink: 0,
                    width: 22,
                    height: 22,
                    borderRadius: "50%",
                    background: "rgba(34,197,94,0.18)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    marginTop: 1,
                  }}
                >
                  <Check size={13} color="#22C55E" strokeWidth={3} />
                </span>
                <span>{it}</span>
              </li>
            ))}
          </ul>

          {/* Fields */}
          <label style={{ display: "block", marginBottom: 12 }}>
            <div style={fieldLabel}>Your name (optional)</div>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Jane Smith"
              style={fieldInput}
            />
          </label>

          <label style={{ display: "block", marginBottom: 16 }}>
            <div style={fieldLabel}>Email *</div>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@yourbusiness.com"
              required
              style={fieldInput}
            />
          </label>

          <button
            type="submit"
            disabled={checkout.isPending}
            style={{
              width: "100%",
              padding: "18px 22px",
              borderRadius: 14,
              background: checkout.isPending ? "#6b7280" : `linear-gradient(135deg, ${ORANGE}, ${ORANGE_DARK})`,
              border: "none",
              cursor: checkout.isPending ? "wait" : "pointer",
              fontFamily: FONT,
              fontWeight: 900,
              fontSize: 18,
              color: WHITE,
              boxShadow: "0 12px 28px rgba(249,115,22,0.45)",
              letterSpacing: "-0.01em",
            }}
          >
            {checkout.isPending ? "Opening Stripe\u2026" : `Pay $${plan.monthly} & start \u2192`}
          </button>

          <TrustBadgeRow style={{ marginTop: 14 }} testId="start-trust-row" />

          <div
            style={{
              marginTop: 18,
              padding: 12,
              borderRadius: 10,
              background: "rgba(255,255,255,0.03)",
              border: "1px solid rgba(255,255,255,0.07)",
              fontFamily: FONT,
              fontSize: 12.5,
              color: "rgba(255,255,255,0.65)",
              lineHeight: 1.55,
              textAlign: "center",
            }}
          >
            Not ready to buy?{" "}
            <button
              type="button"
              onClick={() => openScan()}
              style={{ background: "none", border: "none", padding: 0, color: ORANGE, fontFamily: FONT, fontWeight: 800, cursor: "pointer", textDecoration: "underline" }}
            >
              Get the free executive audit
            </button>{" "}
            first. Alma replies in 24 hours.
          </div>
        </form>
      </section>

      {/* Trust row */}
      <section style={{ padding: "32px 24px 0" }}>
        <div
          style={{
            maxWidth: 720,
            margin: "0 auto",
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: 12,
          }}
          className="start-trust"
        >
          {[
            { t: "24-hour kickoff", d: "Alma calls you the next business day." },
            { t: "No sales calls", d: "We work async. Send us your URL and audiences \u2014 we build." },
            { t: "Premium quality", d: "30+ years. Hand-reviewed. No AI slop." },
          ].map((x) => (
            <div
              key={x.t}
              style={{
                padding: 16,
                background: "#0d0d1f",
                border: "1px solid rgba(255,255,255,0.08)",
                borderRadius: 14,
              }}
            >
              <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 14, color: WHITE }}>{x.t}</div>
              <div style={{ fontFamily: FONT, fontSize: 13, color: "rgba(255,255,255,0.6)", marginTop: 4, lineHeight: 1.5 }}>
                {x.d}
              </div>
            </div>
          ))}
        </div>
      </section>

      <style>{`
        @media (max-width: 720px) {
          .start-trust { grid-template-columns: 1fr !important; }
          .start-tier-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  );
}

const pill: React.CSSProperties = {
  display: "inline-block",
  background: "rgba(249,115,22,0.12)",
  border: "1px solid rgba(249,115,22,0.3)",
  borderRadius: 100,
  padding: "5px 14px",
  fontFamily: FONT,
  fontWeight: 800,
  fontSize: 12,
  letterSpacing: "0.1em",
  color: ORANGE,
  textTransform: "uppercase",
  marginBottom: 18,
};
const h1: React.CSSProperties = {
  fontFamily: FONT,
  fontWeight: 900,
  fontSize: "clamp(30px, 5vw, 50px)",
  lineHeight: 1.05,
  letterSpacing: "-0.03em",
  color: WHITE,
  margin: "0 0 14px",
};
const sub: React.CSSProperties = {
  fontFamily: FONT,
  fontSize: 16.5,
  color: "rgba(255,255,255,0.7)",
  lineHeight: 1.6,
  maxWidth: 620,
  margin: "0 auto",
};
const fieldLabel: React.CSSProperties = {
  fontFamily: FONT,
  fontSize: 11.5,
  color: "rgba(255,255,255,0.55)",
  fontWeight: 800,
  letterSpacing: "0.08em",
  textTransform: "uppercase",
  marginBottom: 6,
};
const fieldInput: React.CSSProperties = {
  width: "100%",
  background: "rgba(255,255,255,0.06)",
  border: "1px solid rgba(255,255,255,0.14)",
  borderRadius: 10,
  padding: "13px 14px",
  fontFamily: FONT,
  fontSize: 15,
  fontWeight: 600,
  color: WHITE,
  outline: "none",
  boxSizing: "border-box",
};
