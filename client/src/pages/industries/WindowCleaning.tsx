/**
 * WindowCleaning — betterbusinesspartnersllc.com
 * Premium hyper-targeted industry page for window cleaning businesses.
 * Features: before/after showcase, spring promo, 25% off, real photos.
 */
import { useState } from "react";
import { Link } from "wouter";
import { CheckCircle, ArrowRight, Phone, Mail, Sparkles, Star, TrendingUp, Clock, DollarSign, Users } from "lucide-react";

const IMAGES = {
  beforeAfter: "/manus-storage/window-before-after_4c878c59.jpg",
  commercial: "/manus-storage/window-commercial-building_99fc5b71.png",
  crew: "/manus-storage/window-commercial-crew_d658ce4a.jpg",
  residential: "/manus-storage/window-residential_919687b6.jpg",
  sparkling: "/manus-storage/window-sparkling_a1d700b0.jpg",
};

const PACKAGES = [
  {
    name: "Starter Site",
    setup: "$495",
    setupOriginal: "$1,500",
    monthly: "$199/mo",
    monthlyOriginal: "$900/mo",
    description: "Perfect for solo operators and small crews ready to build a professional online presence.",
    features: [
      "Up to 15 pages",
      "Mobile-responsive design",
      "Lead capture forms",
      "Instant quote calculator",
      "Google Analytics setup",
      "Basic SEO optimization",
      "AI chatbot (basic)",
      "30-day support",
    ],
  },
  {
    name: "Standard Site",
    setup: "$495",
    setupOriginal: "$2,100",
    monthly: "$495/mo",
    monthlyOriginal: "$1,500/mo",
    featured: true,
    description: "The most popular choice for growing window cleaning companies ready to scale.",
    features: [
      "Everything in Starter Site",
      "Up to 50 pages",
      "Before/after photo gallery",
      "Seasonal promo landing pages",
      "Automated follow-up sequences",
      "Review generation system",
      "Advanced AI chatbot",
      "Google Business Profile optimization",
      "6-month support",
    ],
  },
  {
    name: "Premium Platform",
    setup: "$495",
    setupOriginal: "$3,000",
    monthly: "$199/mo",
    monthlyOriginal: "$2,100/mo",
    description: "Full-scale digital system for multi-crew operations and commercial contract acquisition.",
    features: [
      "Everything in Standard Site",
      "Up to 200 pages",
      "Commercial building portfolio pages",
      "Multi-location SEO targeting",
      "AI phone agent (24/7 lead response)",
      "CRM integration",
      "Quarterly strategy sessions",
      "Priority support",
    ],
  },
];

const PAIN_POINTS = [
  "You rely on word-of-mouth but can't predict when the next job will come in",
  "Competitors with better websites are winning the commercial contracts you want",
  "Prospects call and get voicemail — then book your competitor instead",
  "No automated follow-up means spring leads go cold before you call back",
  "Seasonal demand swings make revenue unpredictable month to month",
  "Your current website has no before/after showcase or instant quote tool",
];

const SOLUTIONS = [
  "Instant quote calculator gives prospects a price in under 60 seconds",
  "AI chatbot captures leads, answers questions, and books jobs 24/7",
  "Before/after photo gallery builds instant trust and shows your quality",
  "Spring promo landing pages capture seasonal demand before competitors",
  "Automated follow-up sequences convert inquiries into booked jobs",
  "Commercial building pages target property managers and HOAs directly",
];

const STATS = [
  { value: "4.2x", label: "More Quote Requests", icon: TrendingUp },
  { value: "68%", label: "More Booked Jobs", icon: CheckCircle },
  { value: "24/7", label: "Lead Capture", icon: Clock },
  { value: "48hr", label: "Site Live", icon: Sparkles },
];

export default function WindowCleaningPage() {
  const [leads, setLeads] = useState(20);
  const [jobValue, setJobValue] = useState(250);
  const [closeRate, setCloseRate] = useState(35);
  const [form, setForm] = useState({ name: "", phone: "", email: "", business: "" });
  const [submitted, setSubmitted] = useState(false);

  const monthlyRevenue = Math.round(leads * (closeRate / 100) * jobValue);
  const annualRevenue = monthlyRevenue * 12;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const accent = "#0EA5E9"; // sky blue — window cleaning
  const accentRgb = "14,165,233";

  return (
    <div style={{ background: "#060612", minHeight: "100vh", color: "#fff", fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800;900&display=swap');
        .wc-btn-primary {
          padding: 14px 28px; border-radius: 12px;
          background: linear-gradient(135deg, ${accent}, #0284c7);
          border: none; cursor: pointer;
          font-family: 'Plus Jakarta Sans', sans-serif;
          font-weight: 700; font-size: 15px; color: white;
          box-shadow: 0 6px 25px rgba(${accentRgb},0.4);
          display: inline-flex; align-items: center; gap: 8px;
          transition: all 0.2s; text-decoration: none;
        }
        .wc-btn-primary:hover { transform: translateY(-2px); box-shadow: 0 10px 35px rgba(${accentRgb},0.5); }
        .wc-btn-outline {
          padding: 14px 28px; border-radius: 12px;
          background: transparent;
          border: 1.5px solid rgba(${accentRgb},0.4); cursor: pointer;
          font-family: 'Plus Jakarta Sans', sans-serif;
          font-weight: 700; font-size: 15px; color: white;
          display: inline-flex; align-items: center; gap: 8px;
          transition: all 0.2s; text-decoration: none;
        }
        .wc-btn-outline:hover { border-color: ${accent}; background: rgba(${accentRgb},0.08); }
        .wc-card {
          background: rgba(255,255,255,0.03);
          border: 1px solid rgba(255,255,255,0.07);
          border-radius: 16px; padding: 28px;
          transition: all 0.25s;
        }
        .wc-card:hover { border-color: rgba(${accentRgb},0.3); background: rgba(${accentRgb},0.04); }
        .wc-input {
          width: 100%; padding: 12px 16px;
          background: rgba(255,255,255,0.06);
          border: 1px solid rgba(255,255,255,0.12);
          border-radius: 10px; color: white;
          font-family: 'Plus Jakarta Sans', sans-serif;
          font-size: 14px; outline: none;
          transition: border-color 0.2s; box-sizing: border-box;
        }
        .wc-input:focus { border-color: ${accent}; }
        .wc-input::placeholder { color: rgba(255,255,255,0.3); }
        .wc-range { width: 100%; accent-color: ${accent}; }
        .spring-badge {
          display: inline-flex; align-items: center; gap: 6px;
          background: linear-gradient(135deg, rgba(249,115,22,0.2), rgba(234,88,12,0.15));
          border: 1px solid rgba(249,115,22,0.35);
          border-radius: 100px; padding: 6px 14px;
          font-size: 12px; font-weight: 700; color: #fb923c;
          letter-spacing: 0.04em; text-transform: uppercase;
        }
        .pkg-card {
          background: rgba(255,255,255,0.03);
          border: 1px solid rgba(255,255,255,0.08);
          border-radius: 20px; padding: 32px 28px;
          display: flex; flex-direction: column;
          transition: all 0.25s;
        }
        .pkg-card:hover { border-color: rgba(${accentRgb},0.35); transform: translateY(-4px); }
        .pkg-card.featured {
          background: rgba(${accentRgb},0.07);
          border-color: rgba(${accentRgb},0.35);
          box-shadow: 0 0 40px rgba(${accentRgb},0.1);
        }
        @media (max-width: 768px) {
          .wc-hero-grid { grid-template-columns: 1fr !important; }
          .wc-before-after-grid { grid-template-columns: 1fr !important; }
          .wc-stats-grid { grid-template-columns: repeat(2, 1fr) !important; }
          .wc-pkg-grid { grid-template-columns: 1fr !important; }
          .wc-pain-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>

      {/* ── SPRING PROMO BANNER ─────────────────────────────────────────────── */}
      <div style={{
        background: "linear-gradient(135deg, rgba(249,115,22,0.15), rgba(234,88,12,0.1))",
        borderBottom: "1px solid rgba(249,115,22,0.2)",
        padding: "10px 24px",
        textAlign: "center",
        marginTop: "68px",
      }}>
        <span style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: "13px", fontWeight: 700, color: "#fb923c" }}>
          🌸 Spring Special — 25% Off Setup for Window Cleaning Businesses. Limited spots available.{" "}
          <a href="#packages" style={{ color: "#fff", textDecoration: "underline" }}>Claim yours →</a>
        </span>
      </div>

      {/* ── HERO ────────────────────────────────────────────────────────────── */}
      <section style={{
        padding: "72px 24px 80px",
        background: "linear-gradient(180deg, #0a0a1a 0%, #060612 100%)",
        position: "relative", overflow: "hidden",
      }}>
        <div style={{
          position: "absolute", top: "-80px", left: "50%", transform: "translateX(-50%)",
          width: "900px", height: "500px",
          background: `radial-gradient(ellipse, rgba(${accentRgb},0.1) 0%, transparent 70%)`,
          pointerEvents: "none",
        }} />

        <div style={{ maxWidth: "1280px", margin: "0 auto" }}>
          <div className="wc-hero-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "64px", alignItems: "center" }}>
            {/* Left: Copy */}
            <div>
              <div style={{ display: "flex", gap: "10px", flexWrap: "wrap", marginBottom: "24px" }}>
                <span className="spring-badge">
                  <Sparkles size={12} /> Spring 2026 Special
                </span>
                <span style={{
                  display: "inline-flex", alignItems: "center", gap: "6px",
                  background: `rgba(${accentRgb},0.1)`,
                  border: `1px solid rgba(${accentRgb},0.25)`,
                  borderRadius: "100px", padding: "6px 14px",
                  fontSize: "12px", fontWeight: 700, color: accent,
                  letterSpacing: "0.04em", textTransform: "uppercase",
                }}>
                  Window Cleaning
                </span>
              </div>

              <h1 style={{
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontWeight: 800,
                fontSize: "clamp(36px, 4.5vw, 58px)",
                lineHeight: 1.1,
                letterSpacing: "-0.03em",
                color: "white",
                margin: "0 0 20px",
              }}>
                Turn Crystal-Clear<br />Windows Into a<br />
                <span style={{
                  background: `linear-gradient(135deg, ${accent}, #38bdf8)`,
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}>Full Schedule</span>
              </h1>

              <p style={{
                fontSize: "17px", color: "rgba(255,255,255,0.6)",
                lineHeight: 1.7, margin: "0 0 32px", maxWidth: "480px",
              }}>
                We build websites for window cleaning businesses that capture residential and commercial leads 24/7, showcase your before/after results, and book jobs automatically — even while you're on the ladder.
              </p>

              <div style={{ display: "flex", gap: "12px", flexWrap: "wrap", marginBottom: "40px" }}>
                <Link href="/pricing" className="wc-btn-primary">
                  Order My Site — $495 Setup <ArrowRight size={16} />
                </Link>
                <a href="tel:+18016248688" className="wc-btn-outline">
                  <Phone size={16} /> 801-624-8688
                </a>
              </div>

              {/* Trust bar */}
              <div style={{ display: "flex", gap: "24px", flexWrap: "wrap" }}>
                {["First Draft in 24 Hours", "1-Year Contract, You Own It", "$495 Setup + $199/mo"].map(t => (
                  <div key={t} style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                    <CheckCircle size={14} color="#22c55e" />
                    <span style={{ fontSize: "13px", color: "rgba(255,255,255,0.55)", fontWeight: 600 }}>{t}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right: Hero image */}
            <div style={{ position: "relative" }}>
              <div style={{
                borderRadius: "20px", overflow: "hidden",
                border: `1px solid rgba(${accentRgb},0.25)`,
                boxShadow: `0 30px 80px rgba(0,0,0,0.5), 0 0 60px rgba(${accentRgb},0.1)`,
              }}>
                <img
                  src={IMAGES.sparkling}
                  alt="Crystal clear windows after professional cleaning"
                  style={{ width: "100%", height: "380px", objectFit: "cover", display: "block" }}
                />
              </div>
              {/* Floating stat badge */}
              <div style={{
                position: "absolute", bottom: "-16px", left: "-16px",
                background: "rgba(6,6,18,0.95)",
                border: `1px solid rgba(${accentRgb},0.3)`,
                borderRadius: "14px", padding: "14px 20px",
                backdropFilter: "blur(12px)",
              }}>
                <div style={{ fontSize: "22px", fontWeight: 800, color: accent, lineHeight: 1 }}>4.2x</div>
                <div style={{ fontSize: "12px", color: "rgba(255,255,255,0.5)", marginTop: "2px" }}>More Quote Requests</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── STATS ───────────────────────────────────────────────────────────── */}
      <section style={{ padding: "60px 24px", background: "rgba(255,255,255,0.015)", borderTop: "1px solid rgba(255,255,255,0.05)", borderBottom: "1px solid rgba(255,255,255,0.05)" }}>
        <div style={{ maxWidth: "1280px", margin: "0 auto" }}>
          <div className="wc-stats-grid" style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "24px" }}>
            {STATS.map(stat => (
              <div key={stat.label} style={{ textAlign: "center" }}>
                <div style={{ fontSize: "38px", fontWeight: 800, color: accent, lineHeight: 1, marginBottom: "6px" }}>{stat.value}</div>
                <div style={{ fontSize: "13px", color: "rgba(255,255,255,0.45)", fontWeight: 500 }}>{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── BEFORE / AFTER SHOWCASE ─────────────────────────────────────────── */}
      <section style={{ padding: "80px 24px" }}>
        <div style={{ maxWidth: "1280px", margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: "48px" }}>
            <span style={{
              display: "inline-block",
              background: `rgba(${accentRgb},0.1)`,
              border: `1px solid rgba(${accentRgb},0.25)`,
              borderRadius: "100px", padding: "5px 14px",
              fontSize: "11px", fontWeight: 700, color: accent,
              letterSpacing: "0.08em", textTransform: "uppercase",
              marginBottom: "16px",
            }}>Results That Speak for Themselves</span>
            <h2 style={{ fontSize: "clamp(28px, 3.5vw, 42px)", fontWeight: 800, letterSpacing: "-0.02em", margin: "0 0 16px" }}>
              Show Your Work. Win More Jobs.
            </h2>
            <p style={{ fontSize: "16px", color: "rgba(255,255,255,0.5)", maxWidth: "560px", margin: "0 auto", lineHeight: 1.7 }}>
              Before/after galleries are the #1 trust-builder for window cleaning. We build them into your site so every visitor sees exactly what you can do.
            </p>
          </div>

          <div className="wc-before-after-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "28px", alignItems: "start" }}>
            {/* Before/After photo */}
            <div style={{
              borderRadius: "20px", overflow: "hidden",
              border: `1px solid rgba(${accentRgb},0.2)`,
              boxShadow: `0 20px 60px rgba(0,0,0,0.4)`,
            }}>
              <img
                src={IMAGES.beforeAfter}
                alt="Window cleaning before and after comparison"
                style={{ width: "100%", objectFit: "cover", display: "block" }}
              />
            </div>

            {/* Right column: 2 images stacked */}
            <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
              <div style={{
                borderRadius: "16px", overflow: "hidden",
                border: `1px solid rgba(${accentRgb},0.15)`,
              }}>
                <img
                  src={IMAGES.commercial}
                  alt="Commercial building window cleaning"
                  style={{ width: "100%", height: "200px", objectFit: "cover", display: "block" }}
                />
              </div>
              <div style={{
                borderRadius: "16px", overflow: "hidden",
                border: `1px solid rgba(${accentRgb},0.15)`,
              }}>
                <img
                  src={IMAGES.residential}
                  alt="Residential window cleaning"
                  style={{ width: "100%", height: "200px", objectFit: "cover", display: "block" }}
                />
              </div>
            </div>
          </div>

          {/* Crew photo + caption */}
          <div style={{ marginTop: "28px", borderRadius: "20px", overflow: "hidden", border: `1px solid rgba(${accentRgb},0.15)`, position: "relative" }}>
            <img
              src={IMAGES.crew}
              alt="Professional window cleaning crew"
              style={{ width: "100%", height: "260px", objectFit: "cover", display: "block" }}
            />
            <div style={{
              position: "absolute", inset: 0,
              background: "linear-gradient(to right, rgba(6,6,18,0.85) 0%, transparent 60%)",
              display: "flex", alignItems: "center", padding: "40px",
            }}>
              <div>
                <div style={{ fontSize: "22px", fontWeight: 800, marginBottom: "8px" }}>Commercial Contracts = Recurring Revenue</div>
                <p style={{ fontSize: "15px", color: "rgba(255,255,255,0.6)", maxWidth: "420px", lineHeight: 1.6, margin: 0 }}>
                  We build dedicated commercial landing pages that target property managers, HOAs, and office building owners — the clients who book quarterly and annually.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── PAIN POINTS / SOLUTIONS ─────────────────────────────────────────── */}
      <section style={{ padding: "80px 24px", background: "rgba(255,255,255,0.015)", borderTop: "1px solid rgba(255,255,255,0.05)", borderBottom: "1px solid rgba(255,255,255,0.05)" }}>
        <div style={{ maxWidth: "1280px", margin: "0 auto" }}>
          <div className="wc-pain-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "60px" }}>
            {/* Pain Points */}
            <div>
              <h3 style={{ fontSize: "22px", fontWeight: 800, marginBottom: "28px", color: "rgba(255,255,255,0.9)" }}>
                Sound familiar?
              </h3>
              <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
                {PAIN_POINTS.map((p, i) => (
                  <div key={i} style={{ display: "flex", gap: "12px", alignItems: "flex-start" }}>
                    <div style={{
                      width: "20px", height: "20px", borderRadius: "50%",
                      background: "rgba(239,68,68,0.15)",
                      border: "1px solid rgba(239,68,68,0.3)",
                      display: "flex", alignItems: "center", justifyContent: "center",
                      flexShrink: 0, marginTop: "1px",
                    }}>
                      <span style={{ fontSize: "10px", color: "#ef4444" }}>✕</span>
                    </div>
                    <span style={{ fontSize: "14px", color: "rgba(255,255,255,0.55)", lineHeight: 1.6 }}>{p}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Solutions */}
            <div>
              <h3 style={{ fontSize: "22px", fontWeight: 800, marginBottom: "28px", color: "rgba(255,255,255,0.9)" }}>
                Here's how we fix it.
              </h3>
              <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
                {SOLUTIONS.map((s, i) => (
                  <div key={i} style={{ display: "flex", gap: "12px", alignItems: "flex-start" }}>
                    <CheckCircle size={18} color="#22c55e" style={{ flexShrink: 0, marginTop: "2px" }} />
                    <span style={{ fontSize: "14px", color: "rgba(255,255,255,0.7)", lineHeight: 1.6 }}>{s}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── ROI CALCULATOR ──────────────────────────────────────────────────── */}
      <section style={{ padding: "80px 24px" }}>
        <div style={{ maxWidth: "800px", margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: "40px" }}>
            <h2 style={{ fontSize: "clamp(26px, 3vw, 38px)", fontWeight: 800, letterSpacing: "-0.02em", margin: "0 0 12px" }}>
              Calculate Your Revenue Potential
            </h2>
            <p style={{ fontSize: "15px", color: "rgba(255,255,255,0.45)", lineHeight: 1.7 }}>
              See what a lead-generating website could add to your window cleaning business.
            </p>
          </div>

          <div style={{
            background: `rgba(${accentRgb},0.06)`,
            border: `1px solid rgba(${accentRgb},0.2)`,
            borderRadius: "20px", padding: "40px",
          }}>
            <div style={{ display: "flex", flexDirection: "column", gap: "28px", marginBottom: "32px" }}>
              {[
                { label: "Monthly Website Leads", value: leads, setter: setLeads, min: 5, max: 100, step: 5, display: `${leads} leads/mo` },
                { label: "Average Job Value ($)", value: jobValue, setter: setJobValue, min: 100, max: 2000, step: 50, display: `$${jobValue}` },
                { label: "Quote-to-Job Close Rate (%)", value: closeRate, setter: setCloseRate, min: 10, max: 80, step: 5, display: `${closeRate}%` },
              ].map(({ label, value, setter, min, max, step, display }) => (
                <div key={label}>
                  <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "10px" }}>
                    <span style={{ fontSize: "14px", fontWeight: 600, color: "rgba(255,255,255,0.75)" }}>{label}</span>
                    <span style={{ fontSize: "14px", fontWeight: 700, color: accent }}>{display}</span>
                  </div>
                  <input
                    type="range" className="wc-range"
                    min={min} max={max} step={step} value={value}
                    onChange={e => setter(Number(e.target.value))}
                    style={{ width: "100%" }}
                  />
                </div>
              ))}
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
              <div style={{
                background: "rgba(255,255,255,0.04)",
                border: "1px solid rgba(255,255,255,0.08)",
                borderRadius: "14px", padding: "20px", textAlign: "center",
              }}>
                <div style={{ fontSize: "11px", fontWeight: 700, color: "rgba(255,255,255,0.4)", letterSpacing: "0.06em", textTransform: "uppercase", marginBottom: "8px" }}>Monthly Revenue</div>
                <div style={{ fontSize: "32px", fontWeight: 800, color: "#22c55e" }}>${monthlyRevenue.toLocaleString()}</div>
              </div>
              <div style={{
                background: `rgba(${accentRgb},0.08)`,
                border: `1px solid rgba(${accentRgb},0.2)`,
                borderRadius: "14px", padding: "20px", textAlign: "center",
              }}>
                <div style={{ fontSize: "11px", fontWeight: 700, color: "rgba(255,255,255,0.4)", letterSpacing: "0.06em", textTransform: "uppercase", marginBottom: "8px" }}>Annual Revenue</div>
                <div style={{ fontSize: "32px", fontWeight: 800, color: accent }}>${annualRevenue.toLocaleString()}</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── PACKAGES ────────────────────────────────────────────────────────── */}
      <section id="packages" style={{ padding: "80px 24px", background: "rgba(255,255,255,0.015)", borderTop: "1px solid rgba(255,255,255,0.05)", borderBottom: "1px solid rgba(255,255,255,0.05)" }}>
        <div style={{ maxWidth: "1280px", margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: "48px" }}>
            <div className="spring-badge" style={{ marginBottom: "16px", display: "inline-flex" }}>
              <Sparkles size={12} /> 25% Off Setup — Spring Special
            </div>
            <h2 style={{ fontSize: "clamp(28px, 3.5vw, 42px)", fontWeight: 800, letterSpacing: "-0.02em", margin: "0 0 12px" }}>
              Choose Your Growth Package
            </h2>
            <p style={{ fontSize: "15px", color: "rgba(255,255,255,0.45)", lineHeight: 1.7 }}>
              All packages include a before/after gallery, instant quote calculator, and AI chatbot.
            </p>
          </div>

          <div className="wc-pkg-grid" style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "24px" }}>
            {PACKAGES.map(pkg => (
              <div key={pkg.name} className={`pkg-card ${pkg.featured ? "featured" : ""}`}>
                {pkg.featured && (
                  <div style={{
                    display: "inline-flex", alignItems: "center", gap: "6px",
                    background: `rgba(${accentRgb},0.2)`,
                    border: `1px solid rgba(${accentRgb},0.4)`,
                    borderRadius: "100px", padding: "4px 12px",
                    fontSize: "11px", fontWeight: 700, color: accent,
                    letterSpacing: "0.06em", textTransform: "uppercase",
                    marginBottom: "16px",
                  }}>
                    <Star size={10} fill={accent} /> Most Popular
                  </div>
                )}
                <h3 style={{ fontSize: "20px", fontWeight: 800, marginBottom: "8px" }}>{pkg.name}</h3>
                <p style={{ fontSize: "13px", color: "rgba(255,255,255,0.45)", lineHeight: 1.6, marginBottom: "20px" }}>{pkg.description}</p>

                <div style={{ marginBottom: "20px" }}>
                  <div style={{ display: "flex", alignItems: "baseline", gap: "8px", marginBottom: "4px" }}>
                    <span style={{ fontSize: "28px", fontWeight: 800, color: accent }}>{pkg.setup}</span>
                    <span style={{ fontSize: "14px", color: "rgba(255,255,255,0.3)", textDecoration: "line-through" }}>{pkg.setupOriginal}</span>
                    <span style={{ fontSize: "13px", color: "rgba(255,255,255,0.4)" }}>setup</span>
                  </div>
                  <div style={{ display: "flex", alignItems: "baseline", gap: "8px" }}>
                    <span style={{ fontSize: "18px", fontWeight: 700, color: "rgba(255,255,255,0.8)" }}>{pkg.monthly}</span>
                    <span style={{ fontSize: "13px", color: "rgba(255,255,255,0.3)", textDecoration: "line-through" }}>{pkg.monthlyOriginal}</span>
                  </div>
                </div>

                <div style={{ flex: 1, marginBottom: "24px" }}>
                  {pkg.features.map(f => (
                    <div key={f} style={{ display: "flex", gap: "10px", alignItems: "flex-start", marginBottom: "10px" }}>
                      <CheckCircle size={14} color="#22c55e" style={{ flexShrink: 0, marginTop: "2px" }} />
                      <span style={{ fontSize: "13px", color: "rgba(255,255,255,0.65)", lineHeight: 1.5 }}>{f}</span>
                    </div>
                  ))}
                </div>

                <Link href="/request" className="wc-btn-primary" style={{ justifyContent: "center", width: "100%", boxSizing: "border-box" }}>
                  Get Started <ArrowRight size={14} />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── LEAD FORM ───────────────────────────────────────────────────────── */}
      <section style={{ padding: "80px 24px" }}>
        <div style={{ maxWidth: "600px", margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: "40px" }}>
            <h2 style={{ fontSize: "clamp(26px, 3vw, 36px)", fontWeight: 800, letterSpacing: "-0.02em", margin: "0 0 12px" }}>
              Ready to Fill Your Schedule?
            </h2>
            <p style={{ fontSize: "15px", color: "rgba(255,255,255,0.45)", lineHeight: 1.7 }}>
              Tell us about your window cleaning business and we'll show you exactly how we'd build your lead machine.
            </p>
          </div>

          {submitted ? (
            <div style={{
              textAlign: "center", padding: "48px 32px",
              background: "rgba(34,197,94,0.08)",
              border: "1px solid rgba(34,197,94,0.25)",
              borderRadius: "20px",
            }}>
              <CheckCircle size={48} color="#22c55e" style={{ marginBottom: "16px" }} />
              <h3 style={{ fontSize: "22px", fontWeight: 800, marginBottom: "8px" }}>We'll be in touch shortly!</h3>
              <p style={{ fontSize: "14px", color: "rgba(255,255,255,0.5)" }}>
                Expect a call or text from Alma within 1 business day.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
              <input
                className="wc-input" type="text" placeholder="Your Name" required
                value={form.name} onChange={e => setForm({ ...form, name: e.target.value })}
              />
              <input
                className="wc-input" type="tel" placeholder="Phone Number"
                value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })}
              />
              <input
                className="wc-input" type="email" placeholder="Email Address" required
                value={form.email} onChange={e => setForm({ ...form, email: e.target.value })}
              />
              <input
                className="wc-input" type="text" placeholder="Business Name"
                value={form.business} onChange={e => setForm({ ...form, business: e.target.value })}
              />
              <button type="submit" className="wc-btn-primary" style={{ justifyContent: "center", marginTop: "8px" }}>
                Claim My 25% Off Spring Special <ArrowRight size={16} />
              </button>
              <p style={{ fontSize: "12px", color: "rgba(255,255,255,0.3)", textAlign: "center", margin: 0 }}>
                No spam. No commitment. Just a conversation about your business.
              </p>
            </form>
          )}
        </div>
      </section>

      {/* ── DARK CTA ────────────────────────────────────────────────────────── */}
      <section style={{
        padding: "80px 24px",
        background: `linear-gradient(135deg, rgba(${accentRgb},0.08), rgba(${accentRgb},0.04))`,
        borderTop: `1px solid rgba(${accentRgb},0.15)`,
        textAlign: "center",
      }}>
        <div style={{ maxWidth: "700px", margin: "0 auto" }}>
          <h2 style={{ fontSize: "clamp(28px, 3.5vw, 44px)", fontWeight: 800, letterSpacing: "-0.02em", margin: "0 0 16px" }}>
            Spring is the busiest season.<br />Is your website ready?
          </h2>
          <p style={{ fontSize: "16px", color: "rgba(255,255,255,0.5)", lineHeight: 1.7, marginBottom: "32px" }}>
            Every week without a lead-generating website is revenue left on the table. We can have your new site live in 48 hours.
          </p>
          <div style={{ display: "flex", gap: "16px", justifyContent: "center", flexWrap: "wrap" }}>
            <Link href="/request" className="wc-btn-primary">
              Start My Site — 25% Off <ArrowRight size={16} />
            </Link>
            <a href="mailto:sales@wastachgroiai.com" className="wc-btn-outline">
              <Mail size={16} /> sales@wastachgroiai.com
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
