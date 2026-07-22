/**
 * IndustryPage — betterbusinesspartnersllc.com
 * Reusable template for all 20 industry landing pages.
 * Includes: Hero, Stats, Pain/Solution, ROI Calculator, Packages, Lead Form, Dark CTA
 */
import { useState } from "react";
import Navbar from "./Navbar";
import Footer from "./Footer";
import { Link } from "wouter";
import { CheckCircle, ArrowRight, Play, X, Phone, Mail, Calculator, TrendingUp, DollarSign } from "lucide-react";

interface Vertical { name: string; desc: string; }

interface RoiConfig {
  label1: string;
  label2: string;
  label3: string;
  default1: number;
  default2: number;
  default3: number;
  max1?: number;
  max2?: number;
}

interface IndustryPageProps {
  name: string;
  tagline: string;
  description: string;
  heroImage: string;
  videoUrl: string;
  accentColor: string;
  accentColorRgb: string;
  icon: string;
  verticals: Vertical[];
  painPoints: string[];
  solutions: string[];
  stats: { value: string; label: string }[];
  caseStudy?: { title: string; result: string; metric: string };
  roiConfig?: RoiConfig;
  hipaaCompliant?: boolean;
}

const DEFAULT_ROI: RoiConfig = {
  label1: "Monthly Leads from Website",
  label2: "Average Job Value ($)",
  label3: "Close Rate (%)",
  default1: 15,
  default2: 2500,
  default3: 35,
  max1: 100,
  max2: 50000,
};

const PACKAGES = [
  {
    name: "Full-Service Website",
    setup: "$0",
    setupOriginal: "$1,500",
    monthly: "$395/mo",
    featured: true,
    description: "We build everything for you — industry-specific design, AI chatbot, lead capture, ROI calculator, and SEO. First draft in 24 hours.",
    features: [
      "Custom industry-specific design",
      "Mobile-responsive, fast-loading",
      "AI chatbot (Alma AI) included",
      "Lead capture forms + ROI calculator",
      "Google Analytics + SEO setup",
      "CRM integration available",
      "First draft delivered in 24 hours",
      "Ongoing support + monthly updates",
    ],
  },
  {
    name: "AI Agent Add-On",
    setup: "$199 down",
    setupOriginal: "$500",
    monthly: "$99/mo",
    description: "Add a custom AI agent to your website — phone, chat, email, or social media automation. Works 24/7 while you sleep.",
    features: [
      "AI phone agent (24/7 answering)",
      "AI chat + lead qualification",
      "Email + SMS follow-up automation",
      "CRM sync and appointment booking",
      "Custom trained on your business",
      "Monthly performance reports",
    ],
  },
];

function RoiCalculator({ name, roiConfig, accentColor }: { name: string; roiConfig: RoiConfig; accentColor: string }) {
  const [val1, setVal1] = useState(roiConfig.default1);
  const [val2, setVal2] = useState(roiConfig.default2);
  const [val3, setVal3] = useState(roiConfig.default3);

  const monthlyRevenue = Math.round(val1 * val2 * (val3 / 100));
  const annualRevenue = monthlyRevenue * 12;
  const websiteCost = 395 * 12; // Full-service website: $395/mo × 12 months, $0 setup fee
  const roi = websiteCost > 0 ? Math.round(((annualRevenue - websiteCost) / websiteCost) * 100) : 0;
  const max1 = roiConfig.max1 || 100;
  const max2 = roiConfig.max2 || 50000;

  return (
    <div style={{ background: "white", borderRadius: "20px", padding: "32px", border: "1.5px solid #E5E7EB", boxShadow: "0 4px 24px rgba(0,0,0,0.06)" }}>
      <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "24px" }}>
        <div style={{ width: "40px", height: "40px", background: "#FFF7ED", borderRadius: "10px", display: "flex", alignItems: "center", justifyContent: "center" }}>
          <Calculator size={20} color="#F97316" />
        </div>
        <div>
          <h3 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 800, fontSize: "17px", color: "#111827", margin: 0 }}>Your {name} ROI Calculator</h3>
          <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", color: "#9CA3AF", fontSize: "12px", margin: 0 }}>Drag sliders to see your projected return</p>
        </div>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: "20px", marginBottom: "24px" }}>
        <div>
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "4px" }}>
            <label style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: "13px", color: "#374151" }}>{roiConfig.label1}</label>
            <span style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 800, fontSize: "14px", color: accentColor }}>{val1}</span>
          </div>
          <input type="range" min={1} max={max1} value={val1} onChange={e => setVal1(Number(e.target.value))}
            style={{ width: "100%", accentColor, cursor: "pointer" }} />
          <div style={{ display: "flex", justifyContent: "space-between", fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: "11px", color: "#9CA3AF" }}>
            <span>1</span><span>{max1}</span>
          </div>
        </div>
        <div>
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "4px" }}>
            <label style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: "13px", color: "#374151" }}>{roiConfig.label2}</label>
            <span style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 800, fontSize: "14px", color: accentColor }}>${val2.toLocaleString()}</span>
          </div>
          <input type="range" min={100} max={max2} step={100} value={val2} onChange={e => setVal2(Number(e.target.value))}
            style={{ width: "100%", accentColor, cursor: "pointer" }} />
          <div style={{ display: "flex", justifyContent: "space-between", fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: "11px", color: "#9CA3AF" }}>
            <span>$100</span><span>${(max2).toLocaleString()}</span>
          </div>
        </div>
        <div>
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "4px" }}>
            <label style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: "13px", color: "#374151" }}>{roiConfig.label3}</label>
            <span style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 800, fontSize: "14px", color: accentColor }}>{val3}%</span>
          </div>
          <input type="range" min={1} max={100} value={val3} onChange={e => setVal3(Number(e.target.value))}
            style={{ width: "100%", accentColor, cursor: "pointer" }} />
          <div style={{ display: "flex", justifyContent: "space-between", fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: "11px", color: "#9CA3AF" }}>
            <span>1%</span><span>100%</span>
          </div>
        </div>
      </div>

      <div style={{ background: "#F9FAFB", borderRadius: "14px", padding: "20px", border: "1.5px solid #E5E7EB", marginBottom: "16px" }}>
        <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: "11px", letterSpacing: "0.07em", textTransform: "uppercase", color: "#9CA3AF", marginBottom: "14px", margin: "0 0 14px" }}>Your Projected Results</p>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "12px" }}>
          {[
            { icon: <DollarSign size={14} color="#F97316" />, value: `$${monthlyRevenue.toLocaleString()}`, label: "Monthly Revenue" },
            { icon: <TrendingUp size={14} color="#16A34A" />, value: `$${annualRevenue.toLocaleString()}`, label: "Annual Revenue" },
            { icon: null, value: `${roi > 0 ? "+" : ""}${roi.toLocaleString()}%`, label: "First-Year ROI", color: roi > 0 ? "#16A34A" : "#EF4444" },
          ].map((item, i) => (
            <div key={i} style={{ textAlign: "center", borderRight: i < 2 ? "1px solid #E5E7EB" : "none", paddingRight: i < 2 ? "12px" : 0 }}>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "4px", marginBottom: "4px" }}>
                {item.icon}
                <span style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 900, fontSize: "20px", color: item.color || "#111827" }}>{item.value}</span>
              </div>
              <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", color: "#6B7280", fontSize: "11px", fontWeight: 600, margin: 0 }}>{item.label}</p>
            </div>
          ))}
        </div>
        <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", color: "#9CA3AF", fontSize: "11px", textAlign: "center", margin: "12px 0 0" }}>
Based on our website service ($395/mo · $0 setup fee · 12-month initial agreement). Projections are illustrative only, not guarantees.
        </p>
      </div>

      <Link href="/pricing">
        <button style={{ width: "100%", background: accentColor, color: "white", border: "none", borderRadius: "50px", padding: "14px", fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 800, fontSize: "15px", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: "8px" }}>
          Start My {name} Site — $395/mo <ArrowRight size={15} />
        </button>
      </Link>
    </div>
  );
}

export default function IndustryPage({
  name, tagline, description, heroImage, videoUrl,
  accentColor, accentColorRgb, icon, verticals,
  painPoints, solutions, stats, caseStudy, roiConfig, hipaaCompliant,
}: IndustryPageProps) {
  const [formData, setFormData] = useState({ name: "", business: "", phone: "", email: "" });
  const [submitted, setSubmitted] = useState(false);
  const [videoModal, setVideoModal] = useState(false);
  const roi = roiConfig || DEFAULT_ROI;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div style={{ background: "#f8f7f4", minHeight: "100vh", fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
      <Navbar />

      {/* ── HERO ─────────────────────────────────────────────────────────────── */}
      <section style={{ background: "white", padding: "5rem 1.5rem 4rem", borderBottom: "1px solid #E5E7EB" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", display: "grid", gridTemplateColumns: "1fr 1fr", gap: "4rem", alignItems: "center" }} className="grid-cols-1 lg:grid-cols-2">
          <div>
            <div style={{ display: "flex", gap: "8px", flexWrap: "wrap", marginBottom: "1.5rem" }}>
              <div style={{ display: "inline-flex", alignItems: "center", gap: "8px", background: "#FFF7ED", border: "1px solid #FED7AA", borderRadius: "100px", padding: "6px 14px" }}>
                <span style={{ fontSize: "16px" }}>{icon}</span>
                <span style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: "13px", color: "#F97316" }}>AI Solutions for {name}</span>
              </div>
              {hipaaCompliant && (
                <div style={{ display: "inline-flex", alignItems: "center", gap: "6px", background: "#ECFDF5", border: "1px solid #6EE7B7", borderRadius: "100px", padding: "6px 14px" }}>
                  <span style={{ fontSize: "14px" }}>🔒</span>
                  <span style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: "13px", color: "#059669" }}>HIPAA Compliant</span>
                </div>
              )}
            </div>
            <h1 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 900, fontSize: "clamp(2.25rem, 4.5vw, 3.5rem)", lineHeight: 1.08, letterSpacing: "-0.03em", color: "#111827", margin: "0 0 1.25rem" }}>
              YOUR {name.toUpperCase()}<br />
              <span style={{ color: accentColor, fontStyle: "italic" }}>DESERVES MORE LEADS.</span>
            </h1>
            <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: "1.0625rem", color: "#4B5563", lineHeight: 1.7, margin: "0 0 1rem", maxWidth: 480 }}>
              {tagline}
            </p>
            <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: "0.9375rem", color: "#6B7280", lineHeight: 1.7, margin: "0 0 2rem", maxWidth: 480 }}>
              {description}
            </p>
            <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}>
              <Link href="/pricing">
                <button style={{ background: "#F97316", color: "white", border: "none", borderRadius: "2rem", padding: "15px 30px", fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 800, fontSize: "16px", cursor: "pointer", display: "flex", alignItems: "center", gap: "8px", boxShadow: "0 6px 24px rgba(249,115,22,0.4)" }}>
                  Start My {name} Site — $395/mo <ArrowRight size={16} />
                </button>
              </Link>
              {videoUrl && (
                <button onClick={() => setVideoModal(true)} style={{ background: "transparent", color: "#111827", border: "2px solid #E5E7EB", borderRadius: "2rem", padding: "15px 28px", fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: "16px", cursor: "pointer", display: "flex", alignItems: "center", gap: "8px" }}>
                  <Play size={16} fill="currentColor" /> Watch Demo
                </button>
              )}
            </div>
          </div>
          <div style={{ position: "relative" }}>
            <img src={heroImage} alt={`${name} AI Platform`} style={{ width: "100%", borderRadius: "1.25rem", boxShadow: "0 24px 64px rgba(0,0,0,0.1)", border: "1px solid #E5E7EB" }} />
            {caseStudy && (
              <div style={{ position: "absolute", bottom: "-20px", left: "20px", right: "20px", background: "white", borderRadius: "14px", padding: "16px 20px", boxShadow: "0 8px 32px rgba(0,0,0,0.12)", border: "1px solid #E5E7EB", display: "flex", gap: "12px", alignItems: "center" }}>
                <div style={{ width: "44px", height: "44px", background: "#FFF7ED", borderRadius: "10px", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                  <TrendingUp size={20} color="#F97316" />
                </div>
                <div>
                  <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 800, fontSize: "13px", color: "#111827", margin: "0 0 2px" }}>{caseStudy.title}</p>
                  <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: "12px", color: "#6B7280", margin: "0 0 2px" }}>{caseStudy.result}</p>
                  <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 900, fontSize: "16px", color: "#16A34A", margin: 0 }}>{caseStudy.metric}</p>
                </div>
              </div>
            )}
            {videoUrl && (
              <button onClick={() => setVideoModal(true)} style={{ position: "absolute", inset: 0, background: "rgba(0,0,0,0.15)", borderRadius: "1.25rem", border: "none", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <div style={{ width: "64px", height: "64px", background: "#F97316", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 6px 24px rgba(249,115,22,0.5)" }}>
                  <Play size={24} color="white" fill="white" style={{ marginLeft: "3px" }} />
                </div>
              </button>
            )}
          </div>
        </div>
      </section>

      {/* ── STAT BAR ─────────────────────────────────────────────────────────── */}
      <div style={{ background: "#111827", padding: "2rem 1.5rem" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", display: "flex", justifyContent: "center", flexWrap: "wrap", gap: 0 }}>
          {stats.map((stat, i) => (
            <div key={stat.label} style={{ padding: "0 2.5rem", borderRight: i < stats.length - 1 ? "1px solid rgba(255,255,255,0.12)" : "none", textAlign: "center" }}>
              <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 900, fontSize: "clamp(1.75rem, 3vw, 2.5rem)", color: "#F97316", letterSpacing: "-0.03em", margin: 0 }}>{stat.value}</p>
              <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: "12px", color: "rgba(255,255,255,0.55)", fontWeight: 600, marginTop: "4px" }}>{stat.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* ── PAIN / SOLUTION ──────────────────────────────────────────────────── */}
      <section style={{ background: "#f8f7f4", padding: "5rem 1.5rem" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: "3rem" }}>
            <div style={{ display: "inline-flex", alignItems: "center", gap: "8px", fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: "12px", letterSpacing: "0.08em", textTransform: "uppercase", color: "#F97316", marginBottom: "1rem" }}>
              <span style={{ display: "block", width: "1.5rem", height: "2px", background: "#F97316", borderRadius: "1px" }} />
              The Problem & The Fix
              <span style={{ display: "block", width: "1.5rem", height: "2px", background: "#F97316", borderRadius: "1px" }} />
            </div>
            <h2 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 900, fontSize: "clamp(1.75rem, 3.5vw, 2.75rem)", color: "#111827", letterSpacing: "-0.025em", margin: 0 }}>
              PROBLEMS WE <span style={{ color: "#F97316", fontStyle: "italic" }}>SOLVE FOR {name.toUpperCase()}</span>
            </h2>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "2rem" }} className="grid-cols-1 md:grid-cols-2">
            <div style={{ background: "white", borderRadius: "1.25rem", padding: "2rem", border: "1.5px solid #FEE2E2" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "1.5rem" }}>
                <div style={{ width: "2rem", height: "2rem", background: "#FEF2F2", borderRadius: "0.5rem", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <X size={16} color="#EF4444" />
                </div>
                <h3 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 800, fontSize: "1rem", color: "#111827", margin: 0 }}>What's Costing You Money</h3>
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: "0.875rem" }}>
                {painPoints.map((p, i) => (
                  <div key={i} style={{ display: "flex", alignItems: "flex-start", gap: "10px" }}>
                    <div style={{ width: "20px", height: "20px", background: "#FEF2F2", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, marginTop: "1px" }}>
                      <X size={11} color="#EF4444" />
                    </div>
                    <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: "14px", color: "#374151", lineHeight: 1.6, margin: 0 }}>{p}</p>
                  </div>
                ))}
              </div>
            </div>
            <div style={{ background: "white", borderRadius: "1.25rem", padding: "2rem", border: "1.5px solid #BBF7D0" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "1.5rem" }}>
                <div style={{ width: "2rem", height: "2rem", background: "#F0FDF4", borderRadius: "0.5rem", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <CheckCircle size={16} color="#16A34A" />
                </div>
                <h3 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 800, fontSize: "1rem", color: "#111827", margin: 0 }}>How We Fix It</h3>
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: "0.875rem" }}>
                {solutions.map((s, i) => (
                  <div key={i} style={{ display: "flex", alignItems: "flex-start", gap: "10px" }}>
                    <CheckCircle size={16} color="#16A34A" style={{ flexShrink: 0, marginTop: "2px" }} />
                    <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: "14px", color: "#374151", lineHeight: 1.6, margin: 0 }}>{s}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── ROI CALCULATOR ───────────────────────────────────────────────────── */}
      <section style={{ background: "white", padding: "5rem 1.5rem" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: "3rem" }}>
            <div style={{ display: "inline-flex", alignItems: "center", gap: "8px", fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: "12px", letterSpacing: "0.08em", textTransform: "uppercase", color: "#F97316", marginBottom: "1rem" }}>
              <span style={{ display: "block", width: "1.5rem", height: "2px", background: "#F97316", borderRadius: "1px" }} />
              ROI Calculator — Included in Every Package
              <span style={{ display: "block", width: "1.5rem", height: "2px", background: "#F97316", borderRadius: "1px" }} />
            </div>
            <h2 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 900, fontSize: "clamp(1.75rem, 3.5vw, 2.75rem)", letterSpacing: "-0.025em", color: "#111827", margin: "0 0 12px" }}>
              See Your <span style={{ color: accentColor, fontStyle: "italic" }}>Real Return.</span>
            </h2>
            <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", color: "#6B7280", fontSize: "16px", maxWidth: 500, margin: "0 auto" }}>
              Every site we build includes a custom ROI calculator like this one — live on your website, converting visitors into leads 24/7.
            </p>
          </div>
          <div style={{ maxWidth: 680, margin: "0 auto" }}>
            <RoiCalculator name={name} roiConfig={roi} accentColor={accentColor} />
          </div>
        </div>
      </section>

      {/* ── VERTICALS ────────────────────────────────────────────────────────── */}
      {verticals.length > 0 && (
        <section style={{ background: "#f8f7f4", padding: "5rem 1.5rem" }}>
          <div style={{ maxWidth: 1200, margin: "0 auto" }}>
            <div style={{ textAlign: "center", marginBottom: "3rem" }}>
              <div style={{ display: "inline-flex", alignItems: "center", gap: "8px", fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: "12px", letterSpacing: "0.08em", textTransform: "uppercase", color: "#F97316", marginBottom: "1rem" }}>
                <span style={{ display: "block", width: "1.5rem", height: "2px", background: "#F97316", borderRadius: "1px" }} />
                Who We Serve
                <span style={{ display: "block", width: "1.5rem", height: "2px", background: "#F97316", borderRadius: "1px" }} />
              </div>
              <h2 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 900, fontSize: "clamp(1.75rem, 3.5vw, 2.75rem)", color: "#111827", letterSpacing: "-0.025em", margin: 0 }}>
                {name.toUpperCase()} <span style={{ color: "#F97316", fontStyle: "italic" }}>SPECIALTIES</span>
              </h2>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "1.25rem" }} className="grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
              {verticals.map((v, i) => (
                <div key={i} style={{ background: "white", borderRadius: "1rem", padding: "1.5rem", border: "1.5px solid #E5E7EB" }}>
                  <CheckCircle size={16} color={accentColor} style={{ marginBottom: "8px" }} />
                  <h3 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 800, fontSize: "14px", color: "#111827", marginBottom: "4px" }}>{v.name}</h3>
                  <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: "13px", color: "#6B7280", lineHeight: 1.55, margin: 0 }}>{v.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── PACKAGES ─────────────────────────────────────────────────────────── */}
      <section style={{ background: "white", padding: "5rem 1.5rem" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: "3rem" }}>
            <h2 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 900, fontSize: "clamp(1.75rem, 3.5vw, 2.5rem)", letterSpacing: "-0.025em", color: "#111827", margin: "0 0 12px" }}>
              Transparent Pricing. <span style={{ color: accentColor, fontStyle: "italic" }}>Everything Included.</span>
            </h2>
            <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", color: "#6B7280", fontSize: "15px", maxWidth: 500, margin: "0 auto" }}>
              Every package includes a custom ROI calculator, lead capture forms, mobile design, and support. No lock-in contracts.
            </p>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "20px" }} className="grid-cols-1 md:grid-cols-3">
            {PACKAGES.map((pkg) => (
              <div key={pkg.name} style={{ background: pkg.featured ? "#111827" : "white", borderRadius: "20px", padding: "32px 28px", border: pkg.featured ? "none" : "1.5px solid #E5E7EB", position: "relative", boxShadow: pkg.featured ? "0 24px 64px rgba(27,43,75,0.3)" : "0 2px 12px rgba(0,0,0,0.06)" }}>
                {pkg.featured && (
                  <div style={{ position: "absolute", top: "-14px", left: "50%", transform: "translateX(-50%)", background: "#F97316", color: "white", borderRadius: "100px", padding: "5px 18px", fontSize: "11px", fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 800, letterSpacing: "0.06em", textTransform: "uppercase", whiteSpace: "nowrap" }}>
                    Most Popular
                  </div>
                )}
                <h3 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", color: pkg.featured ? "white" : "#111827", fontWeight: 900, fontSize: "22px", margin: "0 0 6px" }}>{pkg.name}</h3>
                <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", color: pkg.featured ? "rgba(255,255,255,0.6)" : "#9CA3AF", fontSize: "13px", lineHeight: 1.5, margin: "0 0 20px" }}>{pkg.description}</p>
                <div style={{ marginBottom: "24px", paddingBottom: "20px", borderBottom: `1px solid ${pkg.featured ? "rgba(255,255,255,0.12)" : "#E5E7EB"}` }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "4px" }}>
                    <span style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: "12px", color: pkg.featured ? "rgba(255,255,255,0.4)" : "#9CA3AF", textDecoration: "line-through" }}>{(pkg as any).setupOriginal} setup</span>
                    <span style={{ background: "#F97316", color: "white", borderRadius: "4px", padding: "1px 6px", fontSize: "10px", fontWeight: 800 }}>25% OFF</span>
                  </div>
                  <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", color: "#F97316", fontWeight: 900, fontSize: "32px", margin: "0 0 2px", letterSpacing: "-0.02em" }}>{pkg.setup} <span style={{ fontSize: "14px", fontWeight: 600, color: pkg.featured ? "rgba(255,255,255,0.5)" : "#9CA3AF" }}>setup</span></p>
                  <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", color: pkg.featured ? "rgba(255,255,255,0.85)" : "#374151", fontWeight: 800, fontSize: "16px", margin: 0 }}>{pkg.monthly}</p>
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: "10px", marginBottom: "28px" }}>
                  {pkg.features.map((f, i) => (
                    <div key={i} style={{ display: "flex", alignItems: "flex-start", gap: "9px" }}>
                      <CheckCircle size={14} color="#F97316" style={{ flexShrink: 0, marginTop: "2px" }} />
                      <span style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", color: pkg.featured ? "rgba(255,255,255,0.8)" : "#374151", fontSize: "13.5px", lineHeight: 1.5 }}>{f}</span>
                    </div>
                  ))}
                </div>
                <Link href="/pricing">
                  <button style={{ width: "100%", background: pkg.featured ? "#F97316" : "#111827", color: "white", border: "none", borderRadius: "50px", padding: "14px", fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 800, fontSize: "14px", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: "6px" }}>
                    Order {pkg.name} — See Pricing <ArrowRight size={14} />
                  </button>
                </Link>
              </div>
            ))}
          </div>
          <div style={{ textAlign: "center", marginTop: "20px" }}>
            <a href="sms:+18016248688" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", color: "#F97316", fontWeight: 700, fontSize: "14px", textDecoration: "underline" }}>
              Questions? Text us at 801-624-8688 →
            </a>
          </div>
        </div>
      </section>

      {/* ── LEAD CAPTURE ─────────────────────────────────────────────────────── */}
      <section id="quote" style={{ background: "#f8f7f4", padding: "5rem 1.5rem", scrollMarginTop: "80px" }}>
        <div style={{ maxWidth: 700, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: "3rem" }}>
            <div style={{ display: "inline-flex", alignItems: "center", gap: "8px", fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: "12px", letterSpacing: "0.08em", textTransform: "uppercase", color: "#F97316", marginBottom: "1rem" }}>
              <span style={{ display: "block", width: "1.5rem", height: "2px", background: "#F97316", borderRadius: "1px" }} />
              Get Started
              <span style={{ display: "block", width: "1.5rem", height: "2px", background: "#F97316", borderRadius: "1px" }} />
            </div>
            <h2 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 900, fontSize: "clamp(1.75rem, 3.5vw, 2.5rem)", color: "#111827", letterSpacing: "-0.025em", margin: "0 0 1rem" }}>
              GET YOUR FREE <span style={{ color: "#F97316", fontStyle: "italic" }}>{name.toUpperCase()} SITE</span>
            </h2>
            <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: "1.0625rem", color: "#6B7280" }}>
              No commitment. We'll send a custom proposal within 24 hours.
            </p>
          </div>
          {submitted ? (
            <div style={{ background: "#F0FDF4", border: "1.5px solid #BBF7D0", borderRadius: "1rem", padding: "2.5rem", textAlign: "center" }}>
              <CheckCircle size={40} color="#16A34A" style={{ margin: "0 auto 1rem" }} />
              <h3 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 800, fontSize: "1.25rem", color: "#111827", marginBottom: "0.5rem" }}>You're on the list!</h3>
              <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", color: "#6B7280" }}>We'll reach out within 24 hours to get your {name.toLowerCase()} site started.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} style={{ background: "white", borderRadius: "1.25rem", padding: "2rem", border: "1.5px solid #E5E7EB", display: "flex", flexDirection: "column", gap: "1rem" }}>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }} className="grid-cols-1 sm:grid-cols-2">
                <div>
                  <label style={{ display: "block", fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 600, fontSize: "14px", color: "#374151", marginBottom: "6px" }}>Your Name *</label>
                  <input className="ht-input" required placeholder="John Smith" value={formData.name} onChange={e => setFormData(f => ({ ...f, name: e.target.value }))} />
                </div>
                <div>
                  <label style={{ display: "block", fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 600, fontSize: "14px", color: "#374151", marginBottom: "6px" }}>Business Name *</label>
                  <input className="ht-input" required placeholder="Your Business" value={formData.business} onChange={e => setFormData(f => ({ ...f, business: e.target.value }))} />
                </div>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }} className="grid-cols-1 sm:grid-cols-2">
                <div>
                  <label style={{ display: "block", fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 600, fontSize: "14px", color: "#374151", marginBottom: "6px" }}>Phone *</label>
                  <input className="ht-input" required placeholder="(555) 000-0000" value={formData.phone} onChange={e => setFormData(f => ({ ...f, phone: e.target.value }))} />
                </div>
                <div>
                  <label style={{ display: "block", fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 600, fontSize: "14px", color: "#374151", marginBottom: "6px" }}>Email *</label>
                  <input className="ht-input" type="email" required placeholder="you@business.com" value={formData.email} onChange={e => setFormData(f => ({ ...f, email: e.target.value }))} />
                </div>
              </div>
              <button type="submit" style={{ background: "#F97316", color: "white", border: "none", borderRadius: "2rem", padding: "15px 28px", fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 800, fontSize: "16px", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: "8px", boxShadow: "0 4px 16px rgba(249,115,22,0.35)" }}>
                Send My Request — We'll Follow Up Within 24 Hours <ArrowRight size={16} />
              </button>
              <div style={{ display: "flex", gap: "1.5rem", justifyContent: "center", flexWrap: "wrap" }}>
                <a href="sms:+18016248688" style={{ display: "flex", alignItems: "center", gap: "6px", fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 600, fontSize: "13px", color: "#6B7280", textDecoration: "none" }}>
                  <Phone size={13} color="#F97316" /> Text: 801-624-8688
                </a>
                <a href="mailto:sales@wastachgroiai.com" style={{ display: "flex", alignItems: "center", gap: "6px", fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 600, fontSize: "13px", color: "#6B7280", textDecoration: "none" }}>
                  <Mail size={13} color="#F97316" /> sales@wastachgroiai.com
                </a>
              </div>
            </form>
          )}
        </div>
      </section>

      {/* ── DARK CTA ─────────────────────────────────────────────────────────── */}
      <section style={{ background: "#111827", padding: "5rem 1.5rem", textAlign: "center" }}>
        <div style={{ maxWidth: 700, margin: "0 auto" }}>
          <h2 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 900, fontSize: "clamp(2rem, 4vw, 3rem)", color: "white", letterSpacing: "-0.025em", lineHeight: 1.1, marginBottom: "1rem" }}>
            READY TO STOP <span style={{ color: "#F97316", fontStyle: "italic" }}>LOSING CLIENTS?</span>
          </h2>
          <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: "1.125rem", color: "rgba(255,255,255,0.7)", marginBottom: "0.75rem" }}>
$395/month · $0 setup fee · 12-month initial agreement. First draft in days. We build everything for you.
          </p>
          <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: "0.875rem", color: "rgba(255,255,255,0.4)", marginBottom: "2.5rem" }}>
            AI agent add-ons start at $199 down + $99/mo. Text us at 801-624-8688 to get started.
          </p>
          <div style={{ display: "flex", gap: "14px", justifyContent: "center", flexWrap: "wrap" }}>
            <Link href="/start">
              <button style={{ background: "#F97316", color: "white", border: "none", borderRadius: "2rem", padding: "16px 32px", fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 800, fontSize: "16px", cursor: "pointer", display: "inline-flex", alignItems: "center", gap: "8px", boxShadow: "0 6px 24px rgba(249,115,22,0.4)" }}>
                Start My Site — $395/mo <ArrowRight size={16} />
              </button>
            </Link>
            <a href="sms:+18016248688" style={{ textDecoration: "none" }}>
              <button style={{ background: "rgba(255,255,255,0.08)", color: "white", border: "1.5px solid rgba(255,255,255,0.25)", borderRadius: "2rem", padding: "16px 28px", fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: "15px", cursor: "pointer" }}>
                Text Us: 801-624-8688
              </button>
            </a>
          </div>
        </div>
      </section>

      <Footer />

      {/* Video modal */}
      {videoModal && videoUrl && (
        <div onClick={() => setVideoModal(false)} style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.85)", backdropFilter: "blur(8px)", zIndex: 9999, display: "flex", alignItems: "center", justifyContent: "center", padding: "20px" }}>
          <div onClick={e => e.stopPropagation()} style={{ width: "100%", maxWidth: 900 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "12px" }}>
              <h3 style={{ color: "white", fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: "18px", margin: 0 }}>AI for {name} — Live Demo</h3>
              <button onClick={() => setVideoModal(false)} style={{ background: "rgba(255,255,255,0.1)", border: "1px solid rgba(255,255,255,0.2)", borderRadius: "8px", color: "white", cursor: "pointer", padding: "6px 14px", fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: "13px" }}>✕ Close</button>
            </div>
            <video src={videoUrl} controls autoPlay style={{ width: "100%", borderRadius: "16px", border: "1px solid rgba(249,115,22,0.3)" }} />
          </div>
        </div>
      )}
    </div>
  );
}
