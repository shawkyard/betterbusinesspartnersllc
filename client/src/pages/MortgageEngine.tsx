/**
 * AI Mortgage Opportunity Engine — Better Business Partners
 * Design: Dark navy/charcoal, electric blue + gold + orange accents
 * Premium, financial, compliance-first, conversion-focused
 * SEO: AI Mortgage Lead Engine for Licensed Mortgage Brokers
 */

import { useState } from "react";
import { Link } from "wouter";
import {
  MapPin, TrendingUp, Shield, CheckCircle, ArrowRight, Building2,
  DollarSign, Users, BarChart3, Target, Zap, FileText, Phone, Mail,
  AlertTriangle, Star, ChevronDown, ChevronUp, Lock, Globe
} from "lucide-react";

const HERO_IMAGE = "https://d2xsxph8kpxj0f.cloudfront.net/310519663573907938/doJSz6onn7XNh5Ld5TMCTT/graphic-mortgage-engine-hero-TeM8FNzucypeoytxhxqUTf.webp";

const SCORECARD_FACTORS = [
  { label: "Estimated Home Value", value: "$487,000", score: 92, color: "#3b82f6" },
  { label: "Estimated Equity Position", value: "~$214,000", score: 88, color: "#3b82f6" },
  { label: "Loan Age", value: "8 Years", score: 85, color: "#f59e0b" },
  { label: "Current Rate Environment", value: "Favorable", score: 79, color: "#f59e0b" },
  { label: "Cash-Out Opportunity", value: "~$150K Available", score: 91, color: "#10b981" },
  { label: "Refinance Logic", value: "Strong", score: 87, color: "#10b981" },
  { label: "Property Appreciation", value: "+34% (5yr)", score: 93, color: "#3b82f6" },
  { label: "ZIP Code Trend", value: "Rising Market", score: 82, color: "#f59e0b" },
  { label: "Likelihood to Benefit", value: "High", score: 89, color: "#10b981" },
];

const WORKFLOW_STEPS = [
  { step: 1, icon: MapPin, title: "Territory Selection", desc: "Licensed broker selects and approves their target territory by state, county, or ZIP code. Exclusivity options available.", color: "#3b82f6" },
  { step: 2, icon: BarChart3, title: "Data Assembly", desc: "Property ownership, estimated value, mortgage signals, and market data collected from permitted public sources.", color: "#6366f1" },
  { step: 3, icon: Target, title: "Financial Filtering", desc: "AI scoring removes low-fit prospects. Only homeowners where the math may make sense move forward.", color: "#8b5cf6" },
  { step: 4, icon: Users, title: "Contact Enrichment", desc: "Only qualified prospects are enriched with permitted contact data. No mass blasting.", color: "#f59e0b" },
  { step: 5, icon: Shield, title: "Compliance Review", desc: "All messaging reviewed and approved by the licensed broker and compliance counsel before launch.", color: "#f97316" },
  { step: 6, icon: Zap, title: "Outreach Launch", desc: "Email, landing page, and follow-up workflows go live under the licensed broker's approved identity and NMLS disclosure.", color: "#10b981" },
  { step: 7, icon: DollarSign, title: "Lead Conversion", desc: "Interested homeowners book a consultation or request a mortgage review. Broker closes the qualified conversation.", color: "#22c55e" },
];

const PRICING_TIERS = [
  {
    name: "Pilot Partner",
    badge: "Limited Availability",
    badgeColor: "#f59e0b",
    setup: "Custom Setup",
    monthly: "Reduced / Waived",
    features: [
      "Trusted partner / limited territory pilots",
      "Revenue share available",
      "Case study requested",
      "Dedicated onboarding",
      "Compliance review included",
    ],
    cta: "Apply for Pilot",
    highlight: false,
  },
  {
    name: "Standard Territory Engine",
    badge: "Most Popular",
    badgeColor: "#3b82f6",
    setup: "$4,995 – $9,995",
    monthly: "$1,500 – $3,500/mo",
    features: [
      "Territory-based exclusivity available",
      "AI financial opportunity scoring",
      "Compliant email outreach workflows",
      "Personalized broker landing page",
      "Optional success fee structure",
      "Monthly performance reporting",
    ],
    cta: "Request Territory Review",
    highlight: true,
  },
  {
    name: "Enterprise / Multi-State",
    badge: "Custom",
    badgeColor: "#10b981",
    setup: "Custom Pricing",
    monthly: "Custom Pricing",
    features: [
      "Multiple territories",
      "Multiple agent inboxes",
      "Dedicated AI workflows",
      "Advanced reporting dashboard",
      "White-label option available",
      "Priority compliance support",
    ],
    cta: "Contact Us",
    highlight: false,
  },
];

const FAQS = [
  { q: "Do you sell leads?", a: "No. We build a territory-based AI lead engine that identifies homeowners where the financial math may make sense. We do not sell shared, purchased, or recycled lead lists." },
  { q: "Who sends the outreach?", a: "All campaigns are sent on behalf of the licensed mortgage professional. The broker must approve all messaging before launch. We never send under our own identity." },
  { q: "Is this compliant with CAN-SPAM and mortgage regulations?", a: "Compliance is our first priority. All campaigns include required disclosures, opt-out mechanisms, and are reviewed before launch. We do not make rate claims or unapproved promises. Brokers are responsible for final compliance review with their legal counsel." },
  { q: "What data sources do you use?", a: "We use permitted public property records, county assessor data, and market signals. We do not use credit bureau data or non-public personal financial information." },
  { q: "Can I get exclusivity in my territory?", a: "Yes. Territory exclusivity is available on Standard and Enterprise plans. Once a ZIP code or county is claimed, we do not onboard a competing broker in that territory." },
  { q: "What loan types can you target?", a: "Refinance, cash-out refinance, HELOC, purchase loans, VA loans, FHA loans — based on the financial signals available in your territory." },
];

export default function MortgageEngine() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [formData, setFormData] = useState({
    name: "", company: "", nmls: "", states: "", territory: "",
    loanFocus: "", email: "", phone: "", message: ""
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div style={{ background: "#060612", minHeight: "100vh", color: "#fff", fontFamily: "'Inter', sans-serif" }}>
      {/* SEO Meta */}
      <title>AI Mortgage Lead Engine for Licensed Mortgage Brokers | Better Business Partners</title>

      {/* ── HERO ── */}
      <section style={{ position: "relative", overflow: "hidden", paddingTop: "120px", paddingBottom: "80px" }}>
        <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse 80% 60% at 50% 0%, rgba(59,130,246,0.12) 0%, transparent 70%)" }} />
        <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 24px", position: "relative", zIndex: 1 }}>
          {/* Compliance badge */}
          <div style={{ display: "inline-flex", alignItems: "center", gap: "8px", background: "rgba(245,158,11,0.1)", border: "1px solid rgba(245,158,11,0.3)", borderRadius: "100px", padding: "6px 16px", marginBottom: "24px" }}>
            <Shield size={14} color="#f59e0b" />
            <span style={{ fontSize: "13px", color: "#f59e0b", fontWeight: 600, letterSpacing: "0.05em" }}>COMPLIANCE-FIRST · LICENSED-PROFESSIONAL-LED · DATA-DRIVEN</span>
          </div>

          <h1 style={{ fontSize: "clamp(32px, 5vw, 60px)", fontWeight: 800, lineHeight: 1.1, marginBottom: "24px", maxWidth: "900px" }}>
            AI-Powered Mortgage Lead Engines Built Around{" "}
            <span style={{ background: "linear-gradient(135deg, #3b82f6, #f59e0b)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
              Financial Logic
            </span>{" "}
            — Not Random Lists.
          </h1>

          <p style={{ fontSize: "clamp(16px, 2vw, 20px)", color: "#94a3b8", lineHeight: 1.7, maxWidth: "750px", marginBottom: "40px" }}>
            Better Business Partners helps licensed mortgage professionals identify homeowners who may have a real financial reason to refinance, access equity, consolidate debt, or explore a new loan option.
          </p>

          <div style={{ display: "flex", gap: "16px", flexWrap: "wrap", marginBottom: "48px" }}>
            <a href="#contact" style={{ display: "inline-flex", alignItems: "center", gap: "8px", background: "linear-gradient(135deg, #3b82f6, #1d4ed8)", color: "#fff", padding: "14px 28px", borderRadius: "8px", fontWeight: 700, fontSize: "16px", textDecoration: "none", boxShadow: "0 0 30px rgba(59,130,246,0.4)" }}>
              Request a Territory Review <ArrowRight size={18} />
            </a>
            <a href="#workflow" style={{ display: "inline-flex", alignItems: "center", gap: "8px", background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.15)", color: "#fff", padding: "14px 28px", borderRadius: "8px", fontWeight: 600, fontSize: "16px", textDecoration: "none" }}>
              See How the Engine Works
            </a>
          </div>

          {/* Hero image */}
          <div style={{ borderRadius: "16px", overflow: "hidden", border: "1px solid rgba(59,130,246,0.2)", boxShadow: "0 0 60px rgba(59,130,246,0.15)" }}>
            <img src={HERO_IMAGE} alt="AI Mortgage Opportunity Engine — territory map, homeowner scoring, pipeline funnel" style={{ width: "100%", display: "block" }} />
          </div>

          {/* Compliance box */}
          <div style={{ marginTop: "32px", background: "rgba(245,158,11,0.06)", border: "1px solid rgba(245,158,11,0.25)", borderRadius: "12px", padding: "20px 24px", display: "flex", gap: "16px", alignItems: "flex-start" }}>
            <AlertTriangle size={20} color="#f59e0b" style={{ flexShrink: 0, marginTop: "2px" }} />
            <p style={{ fontSize: "13px", color: "#94a3b8", lineHeight: 1.7, margin: 0 }}>
              <strong style={{ color: "#f59e0b" }}>Important Compliance Notice:</strong> Better Business Partners is a marketing technology and lead intelligence provider. We do not originate loans, quote rates, provide credit decisions, or act as a mortgage lender or broker. Campaigns must be reviewed and approved by the licensed mortgage professional and, where appropriate, legal/compliance counsel before launch.
            </p>
          </div>
        </div>
      </section>

      {/* ── THE PROBLEM ── */}
      <section style={{ padding: "80px 24px", maxWidth: "1200px", margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: "60px" }}>
          <div style={{ display: "inline-block", background: "rgba(239,68,68,0.1)", border: "1px solid rgba(239,68,68,0.3)", borderRadius: "100px", padding: "6px 16px", marginBottom: "16px" }}>
            <span style={{ fontSize: "12px", color: "#ef4444", fontWeight: 700, letterSpacing: "0.1em" }}>THE PROBLEM</span>
          </div>
          <h2 style={{ fontSize: "clamp(28px, 4vw, 44px)", fontWeight: 800, marginBottom: "16px" }}>Most Mortgage Marketing Wastes Money</h2>
          <p style={{ color: "#94a3b8", fontSize: "18px", maxWidth: "600px", margin: "0 auto" }}>Brokers contact too many people who have no financial reason to act.</p>
        </div>

        {/* Funnel visualization */}
        <div style={{ background: "rgba(239,68,68,0.04)", border: "1px solid rgba(239,68,68,0.15)", borderRadius: "16px", padding: "48px", marginBottom: "48px" }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "0", flexWrap: "wrap" }}>
            {[
              { label: "10,000 Homeowners", sub: "Random list", color: "#ef4444", width: "200px" },
              { label: "→ Generic Ads", sub: "No financial logic", color: "#f97316", width: "160px" },
              { label: "→ Low Response", sub: "< 0.5% reply rate", color: "#f59e0b", width: "140px" },
              { label: "→ Wasted Time", sub: "Unqualified calls", color: "#94a3b8", width: "120px" },
            ].map((item, i) => (
              <div key={i} style={{ textAlign: "center", padding: "16px 24px" }}>
                <div style={{ fontSize: "clamp(14px, 2vw, 18px)", fontWeight: 700, color: item.color, marginBottom: "4px" }}>{item.label}</div>
                <div style={{ fontSize: "12px", color: "#64748b" }}>{item.sub}</div>
              </div>
            ))}
          </div>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: "24px" }}>
          {[
            { icon: "💸", title: "Purchased Leads Are Stale", desc: "Shared lists sold to 5–10 brokers simultaneously. By the time you call, they've already heard from your competitors." },
            { icon: "🎯", title: "No Financial Logic", desc: "Generic ads reach homeowners who locked in a 3% rate in 2021. There's no reason for them to act — and they won't." },
            { icon: "⏰", title: "Broker Time Wasted", desc: "Hours spent calling people who were never a fit. Your time is worth more than chasing cold, unqualified contacts." },
            { icon: "📉", title: "Low ROI on Ad Spend", desc: "Broad digital campaigns generate clicks, not conversations. Without financial targeting, cost-per-funded-loan is brutal." },
          ].map((item, i) => (
            <div key={i} style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: "12px", padding: "28px" }}>
              <div style={{ fontSize: "32px", marginBottom: "12px" }}>{item.icon}</div>
              <h3 style={{ fontSize: "17px", fontWeight: 700, marginBottom: "8px" }}>{item.title}</h3>
              <p style={{ fontSize: "14px", color: "#64748b", lineHeight: 1.6 }}>{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── THE HAWKTECH APPROACH ── */}
      <section style={{ padding: "80px 24px", background: "rgba(59,130,246,0.03)", borderTop: "1px solid rgba(59,130,246,0.1)", borderBottom: "1px solid rgba(59,130,246,0.1)" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: "60px" }}>
            <div style={{ display: "inline-block", background: "rgba(59,130,246,0.1)", border: "1px solid rgba(59,130,246,0.3)", borderRadius: "100px", padding: "6px 16px", marginBottom: "16px" }}>
              <span style={{ fontSize: "12px", color: "#3b82f6", fontWeight: 700, letterSpacing: "0.1em" }}>THE HAWKTECH APPROACH</span>
            </div>
            <h2 style={{ fontSize: "clamp(28px, 4vw, 44px)", fontWeight: 800, marginBottom: "16px" }}>We Start With a Market, Not an Ad</h2>
            <p style={{ color: "#94a3b8", fontSize: "18px", maxWidth: "650px", margin: "0 auto" }}>A territory-first, data-driven, financially-scored approach to mortgage lead generation.</p>
          </div>

          {/* Territory drill-down */}
          <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "8px", flexWrap: "wrap", marginBottom: "60px" }}>
            {["US Map", "→ State", "→ County", "→ ZIP Codes", "→ Homeowner Nodes", "→ AI Scoring", "→ Qualified Opportunities"].map((step, i) => (
              <div key={i} style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                <div style={{
                  background: i === 6 ? "linear-gradient(135deg, #3b82f6, #1d4ed8)" : "rgba(59,130,246,0.1)",
                  border: `1px solid ${i === 6 ? "transparent" : "rgba(59,130,246,0.3)"}`,
                  borderRadius: "8px", padding: "10px 16px",
                  fontSize: "13px", fontWeight: 600,
                  color: i === 6 ? "#fff" : "#3b82f6",
                  boxShadow: i === 6 ? "0 0 20px rgba(59,130,246,0.4)" : "none"
                }}>
                  {step.replace("→ ", "")}
                </div>
              </div>
            ))}
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "24px" }}>
            {[
              { icon: MapPin, title: "Build a Territory Grid", desc: "We map your market at the ZIP code level. You own your territory — no competing broker gets the same engine in your area.", color: "#3b82f6" },
              { icon: BarChart3, title: "Ingest Property & Homeowner Data", desc: "Public property records, estimated values, ownership history, and market signals assembled from permitted sources.", color: "#6366f1" },
              { icon: Target, title: "Estimate Financial Opportunity", desc: "AI scoring evaluates equity position, loan age, rate environment, and cash-out potential for every homeowner in your territory.", color: "#f59e0b" },
              { icon: TrendingUp, title: "Rank & Filter Prospects", desc: "Only the top-scoring homeowners — those where the math may genuinely make sense — move forward to enrichment.", color: "#10b981" },
              { icon: Mail, title: "Compliant Outreach", desc: "Personalized, broker-approved email campaigns with proper disclosures, opt-out mechanisms, and NMLS identification.", color: "#f97316" },
              { icon: DollarSign, title: "Qualified Conversations", desc: "Interested homeowners book a consultation or request a mortgage review. You close the conversation — we built the pipeline.", color: "#22c55e" },
            ].map((item, i) => (
              <div key={i} style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: "12px", padding: "28px" }}>
                <div style={{ width: "48px", height: "48px", borderRadius: "12px", background: `${item.color}20`, display: "flex", alignItems: "center", justifyContent: "center", marginBottom: "16px" }}>
                  <item.icon size={22} color={item.color} />
                </div>
                <h3 style={{ fontSize: "17px", fontWeight: 700, marginBottom: "8px" }}>{item.title}</h3>
                <p style={{ fontSize: "14px", color: "#64748b", lineHeight: 1.6 }}>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── MORTGAGE OPPORTUNITY SCORECARD ── */}
      <section style={{ padding: "80px 24px", maxWidth: "1200px", margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: "60px" }}>
          <div style={{ display: "inline-block", background: "rgba(16,185,129,0.1)", border: "1px solid rgba(16,185,129,0.3)", borderRadius: "100px", padding: "6px 16px", marginBottom: "16px" }}>
            <span style={{ fontSize: "12px", color: "#10b981", fontWeight: 700, letterSpacing: "0.1em" }}>OPPORTUNITY SCORECARD</span>
          </div>
          <h2 style={{ fontSize: "clamp(28px, 4vw, 44px)", fontWeight: 800, marginBottom: "16px" }}>The Mortgage Opportunity Score</h2>
          <p style={{ color: "#94a3b8", fontSize: "18px", maxWidth: "650px", margin: "0 auto" }}>A sample scorecard showing how we evaluate each homeowner. All data below is fictional and for illustration only.</p>
        </div>

        <div style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: "20px", padding: "40px", maxWidth: "900px", margin: "0 auto" }}>
          {/* Sample homeowner header */}
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "32px", flexWrap: "wrap", gap: "16px" }}>
            <div>
              <div style={{ fontSize: "12px", color: "#64748b", marginBottom: "4px", textTransform: "uppercase", letterSpacing: "0.1em" }}>Sample Homeowner — Illustrative Only</div>
              <div style={{ fontSize: "20px", fontWeight: 700 }}>J. Sample · ZIP 94102 · Sacramento, CA</div>
            </div>
            <div style={{ background: "linear-gradient(135deg, #10b981, #059669)", borderRadius: "12px", padding: "16px 24px", textAlign: "center" }}>
              <div style={{ fontSize: "12px", color: "rgba(255,255,255,0.7)", marginBottom: "4px" }}>Overall Score</div>
              <div style={{ fontSize: "36px", fontWeight: 900, color: "#fff" }}>87</div>
              <div style={{ fontSize: "11px", color: "rgba(255,255,255,0.7)" }}>High Opportunity</div>
            </div>
          </div>

          <div style={{ display: "grid", gap: "16px" }}>
            {SCORECARD_FACTORS.map((factor, i) => (
              <div key={i} style={{ display: "flex", alignItems: "center", gap: "16px" }}>
                <div style={{ width: "200px", fontSize: "14px", color: "#94a3b8", flexShrink: 0 }}>{factor.label}</div>
                <div style={{ flex: 1, height: "8px", background: "rgba(255,255,255,0.06)", borderRadius: "4px", overflow: "hidden" }}>
                  <div style={{ width: `${factor.score}%`, height: "100%", background: `linear-gradient(90deg, ${factor.color}, ${factor.color}aa)`, borderRadius: "4px", transition: "width 1s ease" }} />
                </div>
                <div style={{ width: "120px", fontSize: "14px", fontWeight: 600, color: "#fff", textAlign: "right" }}>{factor.value}</div>
                <div style={{ width: "40px", fontSize: "13px", fontWeight: 700, color: factor.color, textAlign: "right" }}>{factor.score}</div>
              </div>
            ))}
          </div>

          <div style={{ marginTop: "24px", padding: "16px", background: "rgba(245,158,11,0.06)", border: "1px solid rgba(245,158,11,0.2)", borderRadius: "8px" }}>
            <p style={{ fontSize: "12px", color: "#94a3b8", margin: 0, lineHeight: 1.6 }}>
              <strong style={{ color: "#f59e0b" }}>Disclaimer:</strong> Exact data availability varies by market, source, and compliance requirements. All financial examples are illustrative and must be validated by a licensed professional. Do not use this scorecard as a basis for any lending or financial decision.
            </p>
          </div>
        </div>
      </section>

      {/* ── 7-STEP WORKFLOW ── */}
      <section id="workflow" style={{ padding: "80px 24px", background: "rgba(99,102,241,0.03)", borderTop: "1px solid rgba(99,102,241,0.1)", borderBottom: "1px solid rgba(99,102,241,0.1)" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: "60px" }}>
            <div style={{ display: "inline-block", background: "rgba(99,102,241,0.1)", border: "1px solid rgba(99,102,241,0.3)", borderRadius: "100px", padding: "6px 16px", marginBottom: "16px" }}>
              <span style={{ fontSize: "12px", color: "#6366f1", fontWeight: 700, letterSpacing: "0.1em" }}>THE AI AGENT WORKFLOW</span>
            </div>
            <h2 style={{ fontSize: "clamp(28px, 4vw, 44px)", fontWeight: 800, marginBottom: "16px" }}>How the Engine Works</h2>
            <p style={{ color: "#94a3b8", fontSize: "18px", maxWidth: "600px", margin: "0 auto" }}>A 7-step process from territory selection to funded loan conversation.</p>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "24px" }}>
            {WORKFLOW_STEPS.map((step) => (
              <div key={step.step} style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: "16px", padding: "32px", position: "relative", overflow: "hidden" }}>
                <div style={{ position: "absolute", top: "16px", right: "20px", fontSize: "64px", fontWeight: 900, color: `${step.color}08`, lineHeight: 1 }}>{step.step}</div>
                <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "16px" }}>
                  <div style={{ width: "44px", height: "44px", borderRadius: "12px", background: `${step.color}20`, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                    <step.icon size={20} color={step.color} />
                  </div>
                  <div>
                    <div style={{ fontSize: "11px", color: step.color, fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase" }}>Step {step.step}</div>
                    <div style={{ fontSize: "17px", fontWeight: 700 }}>{step.title}</div>
                  </div>
                </div>
                <p style={{ fontSize: "14px", color: "#64748b", lineHeight: 1.7, margin: 0 }}>{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── EXAMPLE MATH ── */}
      <section style={{ padding: "80px 24px", maxWidth: "1200px", margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: "60px" }}>
          <div style={{ display: "inline-block", background: "rgba(245,158,11,0.1)", border: "1px solid rgba(245,158,11,0.3)", borderRadius: "100px", padding: "6px 16px", marginBottom: "16px" }}>
            <span style={{ fontSize: "12px", color: "#f59e0b", fontWeight: 700, letterSpacing: "0.1em" }}>ILLUSTRATIVE EXAMPLE ONLY — NOT A GUARANTEE</span>
          </div>
          <h2 style={{ fontSize: "clamp(28px, 4vw, 44px)", fontWeight: 800, marginBottom: "16px" }}>The Math Behind the Engine</h2>
          <p style={{ color: "#94a3b8", fontSize: "18px", maxWidth: "600px", margin: "0 auto" }}>A sample batch model showing how financial filtering changes the economics of mortgage marketing.</p>
        </div>

        <div style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: "20px", padding: "48px", maxWidth: "800px", margin: "0 auto" }}>
          <div style={{ display: "flex", flexDirection: "column", gap: "0" }}>
            {[
              { label: "Homeowner Records in Territory", value: "10,000", color: "#3b82f6", width: "100%" },
              { label: "Financially Relevant Prospects (AI Filtered)", value: "3,000", color: "#6366f1", width: "30%" },
              { label: "Enriched Contacts (Permitted Data)", value: "1,500", color: "#8b5cf6", width: "15%" },
              { label: "Delivered Outreach Contacts", value: "750", color: "#f59e0b", width: "7.5%" },
              { label: "Interested Responses (~2%)", value: "15", color: "#f97316", width: "3%" },
              { label: "Closed Loans (~50% Close Rate)", value: "7", color: "#10b981", width: "1.5%" },
              { label: "Avg. Broker Revenue per Funded Loan", value: "$12,000", color: "#22c55e", width: null },
              { label: "Estimated Broker Revenue (Illustrative)", value: "$84,000", color: "#22c55e", width: null, highlight: true },
            ].map((row, i) => (
              <div key={i} style={{ display: "flex", alignItems: "center", gap: "16px", padding: "16px 0", borderBottom: i < 7 ? "1px solid rgba(255,255,255,0.05)" : "none" }}>
                <div style={{ flex: 1, fontSize: "15px", color: "#94a3b8" }}>
                  {i < 6 && <span style={{ color: "#64748b", marginRight: "8px" }}>→</span>}
                  {row.label}
                </div>
                <div style={{
                  fontSize: row.highlight ? "24px" : "18px",
                  fontWeight: row.highlight ? 900 : 700,
                  color: row.color,
                  background: row.highlight ? `${row.color}15` : "transparent",
                  padding: row.highlight ? "8px 16px" : "0",
                  borderRadius: row.highlight ? "8px" : "0",
                  border: row.highlight ? `1px solid ${row.color}40` : "none",
                }}>
                  {row.value}
                </div>
              </div>
            ))}
          </div>
          <div style={{ marginTop: "24px", padding: "16px", background: "rgba(245,158,11,0.06)", border: "1px solid rgba(245,158,11,0.2)", borderRadius: "8px" }}>
            <p style={{ fontSize: "12px", color: "#94a3b8", margin: 0, lineHeight: 1.6 }}>
              <strong style={{ color: "#f59e0b" }}>Illustrative Example Only — Not a Guarantee.</strong> Actual results vary significantly based on market conditions, territory, data availability, broker performance, compliance requirements, and outreach execution. Past performance does not guarantee future results.
            </p>
          </div>
        </div>
      </section>

      {/* ── LANDING PAGE EXPERIENCE ── */}
      <section style={{ padding: "80px 24px", background: "rgba(16,185,129,0.03)", borderTop: "1px solid rgba(16,185,129,0.1)", borderBottom: "1px solid rgba(16,185,129,0.1)" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: "60px" }}>
            <div style={{ display: "inline-block", background: "rgba(16,185,129,0.1)", border: "1px solid rgba(16,185,129,0.3)", borderRadius: "100px", padding: "6px 16px", marginBottom: "16px" }}>
              <span style={{ fontSize: "12px", color: "#10b981", fontWeight: 700, letterSpacing: "0.1em" }}>BROKER LANDING PAGE</span>
            </div>
            <h2 style={{ fontSize: "clamp(28px, 4vw, 44px)", fontWeight: 800, marginBottom: "16px" }}>What Homeowners See</h2>
            <p style={{ color: "#94a3b8", fontSize: "18px", maxWidth: "600px", margin: "0 auto" }}>A personalized, compliant landing page built for your territory — under your brand and NMLS identity.</p>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "20px" }}>
            {[
              { icon: "🏠", title: "Personalized Territory Page", desc: "Branded to your ZIP code market — feels local and relevant to the homeowner." },
              { icon: "💰", title: "Financial Review CTA", desc: '"See if a refinance or cash-out review makes financial sense for your home."' },
              { icon: "📚", title: "Homeowner Education", desc: "Clear, compliant content explaining equity access, refi options, and HELOC basics." },
              { icon: "📋", title: "Mortgage Review Request Form", desc: "Simple form capturing name, property address, and preferred contact method." },
              { icon: "👤", title: "Broker Profile & NMLS", desc: "Your photo, bio, license number, and state disclosures prominently displayed." },
              { icon: "❓", title: "FAQs & Opt-Out Links", desc: "Compliant FAQ section with privacy policy, terms, and easy unsubscribe option." },
            ].map((item, i) => (
              <div key={i} style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: "12px", padding: "24px" }}>
                <div style={{ fontSize: "28px", marginBottom: "12px" }}>{item.icon}</div>
                <h3 style={{ fontSize: "15px", fontWeight: 700, marginBottom: "8px" }}>{item.title}</h3>
                <p style={{ fontSize: "13px", color: "#64748b", lineHeight: 1.6 }}>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── COMPLIANCE-FIRST MODEL ── */}
      <section style={{ padding: "80px 24px", maxWidth: "1200px", margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: "60px" }}>
          <div style={{ display: "inline-block", background: "rgba(59,130,246,0.1)", border: "1px solid rgba(59,130,246,0.3)", borderRadius: "100px", padding: "6px 16px", marginBottom: "16px" }}>
            <span style={{ fontSize: "12px", color: "#3b82f6", fontWeight: 700, letterSpacing: "0.1em" }}>COMPLIANCE-FIRST OPERATING MODEL</span>
          </div>
          <h2 style={{ fontSize: "clamp(28px, 4vw, 44px)", fontWeight: 800, marginBottom: "16px" }}>How We Keep You Protected</h2>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "20px" }}>
          {[
            { icon: Shield, title: "Broker-Approved Messaging", desc: "All campaigns sent on behalf of the licensed mortgage professional. Broker must approve all messaging before launch.", color: "#3b82f6" },
            { icon: Lock, title: "No Misleading Claims", desc: "We never make unapproved rate claims, payment promises, or guaranteed savings statements in any outreach.", color: "#6366f1" },
            { icon: FileText, title: "Required Disclosures", desc: "NMLS license number, broker identity, and required state disclosures included in all communications.", color: "#8b5cf6" },
            { icon: Mail, title: "CAN-SPAM Compliant", desc: "Every email includes a clear, functional unsubscribe mechanism and physical mailing address.", color: "#f59e0b" },
            { icon: Phone, title: "No Robocalls Without Consent", desc: "We do not initiate robocalls or unsolicited text messages without proper consumer consent.", color: "#f97316" },
            { icon: CheckCircle, title: "Records Retained", desc: "All campaign records, approvals, and opt-out logs retained for compliance review and audit purposes.", color: "#10b981" },
          ].map((item, i) => (
            <div key={i} style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: "12px", padding: "28px", display: "flex", gap: "16px" }}>
              <div style={{ width: "44px", height: "44px", borderRadius: "12px", background: `${item.color}20`, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                <item.icon size={20} color={item.color} />
              </div>
              <div>
                <h3 style={{ fontSize: "15px", fontWeight: 700, marginBottom: "6px" }}>{item.title}</h3>
                <p style={{ fontSize: "13px", color: "#64748b", lineHeight: 1.6, margin: 0 }}>{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── PRICING ── */}
      <section style={{ padding: "80px 24px", background: "rgba(59,130,246,0.03)", borderTop: "1px solid rgba(59,130,246,0.1)", borderBottom: "1px solid rgba(59,130,246,0.1)" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: "60px" }}>
            <div style={{ display: "inline-block", background: "rgba(59,130,246,0.1)", border: "1px solid rgba(59,130,246,0.3)", borderRadius: "100px", padding: "6px 16px", marginBottom: "16px" }}>
              <span style={{ fontSize: "12px", color: "#3b82f6", fontWeight: 700, letterSpacing: "0.1em" }}>PRICING</span>
            </div>
            <h2 style={{ fontSize: "clamp(28px, 4vw, 44px)", fontWeight: 800, marginBottom: "16px" }}>Territory Engine Plans</h2>
            <p style={{ color: "#94a3b8", fontSize: "18px", maxWidth: "600px", margin: "0 auto" }}>Built for licensed mortgage professionals who are serious about territory-based growth.</p>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "24px" }}>
            {PRICING_TIERS.map((tier, i) => (
              <div key={i} style={{
                background: tier.highlight ? "rgba(59,130,246,0.08)" : "rgba(255,255,255,0.03)",
                border: `1px solid ${tier.highlight ? "rgba(59,130,246,0.4)" : "rgba(255,255,255,0.08)"}`,
                borderRadius: "16px", padding: "36px",
                boxShadow: tier.highlight ? "0 0 40px rgba(59,130,246,0.15)" : "none",
                position: "relative"
              }}>
                {tier.highlight && (
                  <div style={{ position: "absolute", top: "-12px", left: "50%", transform: "translateX(-50%)", background: "linear-gradient(135deg, #3b82f6, #1d4ed8)", borderRadius: "100px", padding: "4px 16px", fontSize: "12px", fontWeight: 700, color: "#fff", whiteSpace: "nowrap" }}>
                    Most Popular
                  </div>
                )}
                <div style={{ display: "inline-block", background: `${tier.badgeColor}15`, border: `1px solid ${tier.badgeColor}40`, borderRadius: "100px", padding: "4px 12px", fontSize: "11px", fontWeight: 700, color: tier.badgeColor, marginBottom: "16px" }}>
                  {tier.badge}
                </div>
                <h3 style={{ fontSize: "22px", fontWeight: 800, marginBottom: "8px" }}>{tier.name}</h3>
                <div style={{ marginBottom: "8px" }}>
                  <span style={{ fontSize: "13px", color: "#64748b" }}>Setup: </span>
                  <span style={{ fontSize: "18px", fontWeight: 700, color: "#fff" }}>{tier.setup}</span>
                </div>
                <div style={{ marginBottom: "28px" }}>
                  <span style={{ fontSize: "13px", color: "#64748b" }}>Monthly: </span>
                  <span style={{ fontSize: "18px", fontWeight: 700, color: tier.badgeColor }}>{tier.monthly}</span>
                </div>
                <ul style={{ listStyle: "none", padding: 0, margin: "0 0 32px 0", display: "flex", flexDirection: "column", gap: "10px" }}>
                  {tier.features.map((f, j) => (
                    <li key={j} style={{ display: "flex", alignItems: "flex-start", gap: "10px", fontSize: "14px", color: "#94a3b8" }}>
                      <CheckCircle size={16} color="#10b981" style={{ flexShrink: 0, marginTop: "2px" }} />
                      {f}
                    </li>
                  ))}
                </ul>
                <a href="#contact" style={{
                  display: "block", textAlign: "center", padding: "14px",
                  background: tier.highlight ? "linear-gradient(135deg, #3b82f6, #1d4ed8)" : "rgba(255,255,255,0.06)",
                  border: tier.highlight ? "none" : "1px solid rgba(255,255,255,0.15)",
                  borderRadius: "8px", color: "#fff", fontWeight: 700, fontSize: "15px", textDecoration: "none",
                  boxShadow: tier.highlight ? "0 0 20px rgba(59,130,246,0.3)" : "none"
                }}>
                  {tier.cta}
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section style={{ padding: "80px 24px", maxWidth: "800px", margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: "48px" }}>
          <h2 style={{ fontSize: "clamp(28px, 4vw, 40px)", fontWeight: 800, marginBottom: "12px" }}>Frequently Asked Questions</h2>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
          {FAQS.map((faq, i) => (
            <div key={i} style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: "12px", overflow: "hidden" }}>
              <button onClick={() => setOpenFaq(openFaq === i ? null : i)} style={{ width: "100%", display: "flex", alignItems: "center", justifyContent: "space-between", padding: "20px 24px", background: "none", border: "none", color: "#fff", cursor: "pointer", textAlign: "left", gap: "16px" }}>
                <span style={{ fontSize: "16px", fontWeight: 600 }}>{faq.q}</span>
                {openFaq === i ? <ChevronUp size={18} color="#64748b" /> : <ChevronDown size={18} color="#64748b" />}
              </button>
              {openFaq === i && (
                <div style={{ padding: "0 24px 20px", fontSize: "15px", color: "#94a3b8", lineHeight: 1.7 }}>{faq.a}</div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* ── FINAL CTA + CONTACT FORM ── */}
      <section id="contact" style={{ padding: "80px 24px", background: "linear-gradient(135deg, rgba(59,130,246,0.08) 0%, rgba(99,102,241,0.06) 100%)", borderTop: "1px solid rgba(59,130,246,0.15)" }}>
        <div style={{ maxWidth: "800px", margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: "48px" }}>
            <h2 style={{ fontSize: "clamp(28px, 4vw, 44px)", fontWeight: 800, marginBottom: "16px" }}>
              Turn Mortgage Marketing Into a{" "}
              <span style={{ background: "linear-gradient(135deg, #3b82f6, #f59e0b)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
                Financial Opportunity Engine
              </span>
            </h2>
            <p style={{ color: "#94a3b8", fontSize: "18px" }}>Request a territory review. We'll analyze your market and show you what's possible.</p>
          </div>

          {submitted ? (
            <div style={{ textAlign: "center", padding: "60px", background: "rgba(16,185,129,0.08)", border: "1px solid rgba(16,185,129,0.3)", borderRadius: "16px" }}>
              <CheckCircle size={48} color="#10b981" style={{ marginBottom: "16px" }} />
              <h3 style={{ fontSize: "24px", fontWeight: 700, marginBottom: "8px" }}>Territory Review Requested</h3>
              <p style={{ color: "#94a3b8" }}>We'll analyze your market and follow up within 1 business day.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: "20px", padding: "48px", display: "flex", flexDirection: "column", gap: "20px" }}>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px" }}>
                {[
                  { label: "Full Name *", key: "name", placeholder: "John Smith", type: "text" },
                  { label: "Company / Brokerage", key: "company", placeholder: "Smith Mortgage Group", type: "text" },
                  { label: "NMLS ID *", key: "nmls", placeholder: "123456", type: "text" },
                  { label: "State(s) Licensed *", key: "states", placeholder: "CA, NV, AZ", type: "text" },
                  { label: "Email Address *", key: "email", placeholder: "john@smithmortgage.com", type: "email" },
                  { label: "Phone Number", key: "phone", placeholder: "801-624-8688", type: "tel" },
                ].map((field) => (
                  <div key={field.key}>
                    <label style={{ display: "block", fontSize: "13px", fontWeight: 600, color: "#94a3b8", marginBottom: "8px" }}>{field.label}</label>
                    <input
                      type={field.type}
                      placeholder={field.placeholder}
                      value={formData[field.key as keyof typeof formData]}
                      onChange={(e) => setFormData({ ...formData, [field.key]: e.target.value })}
                      style={{ width: "100%", background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "8px", padding: "12px 16px", color: "#fff", fontSize: "14px", outline: "none", boxSizing: "border-box" }}
                    />
                  </div>
                ))}
              </div>

              <div>
                <label style={{ display: "block", fontSize: "13px", fontWeight: 600, color: "#94a3b8", marginBottom: "8px" }}>Target Counties / ZIP Codes</label>
                <input
                  type="text"
                  placeholder="Sacramento County, ZIP 94102, ZIP 94103..."
                  value={formData.territory}
                  onChange={(e) => setFormData({ ...formData, territory: e.target.value })}
                  style={{ width: "100%", background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "8px", padding: "12px 16px", color: "#fff", fontSize: "14px", outline: "none", boxSizing: "border-box" }}
                />
              </div>

              <div>
                <label style={{ display: "block", fontSize: "13px", fontWeight: 600, color: "#94a3b8", marginBottom: "8px" }}>Loan Focus</label>
                <select
                  value={formData.loanFocus}
                  onChange={(e) => setFormData({ ...formData, loanFocus: e.target.value })}
                  style={{ width: "100%", background: "rgba(30,41,59,0.9)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "8px", padding: "12px 16px", color: "#fff", fontSize: "14px", outline: "none" }}
                >
                  <option value="">Select loan focus...</option>
                  <option value="refinance">Refinance</option>
                  <option value="cashout">Cash-Out Refinance</option>
                  <option value="heloc">HELOC</option>
                  <option value="purchase">Purchase Loans</option>
                  <option value="va">VA Loans</option>
                  <option value="fha">FHA Loans</option>
                  <option value="all">All of the Above</option>
                </select>
              </div>

              <div>
                <label style={{ display: "block", fontSize: "13px", fontWeight: 600, color: "#94a3b8", marginBottom: "8px" }}>Message / Additional Details</label>
                <textarea
                  rows={4}
                  placeholder="Tell us about your territory goals, current marketing challenges, or any questions..."
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  style={{ width: "100%", background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "8px", padding: "12px 16px", color: "#fff", fontSize: "14px", outline: "none", resize: "vertical", boxSizing: "border-box" }}
                />
              </div>

              <button type="submit" style={{ background: "linear-gradient(135deg, #3b82f6, #1d4ed8)", color: "#fff", border: "none", borderRadius: "10px", padding: "16px 32px", fontSize: "16px", fontWeight: 700, cursor: "pointer", boxShadow: "0 0 30px rgba(59,130,246,0.4)", display: "flex", alignItems: "center", justifyContent: "center", gap: "8px" }}>
                Request a Territory Review <ArrowRight size={18} />
              </button>

              <p style={{ fontSize: "12px", color: "#475569", textAlign: "center", lineHeight: 1.6 }}>
                By submitting, you agree to be contacted by Better Business Partners. We do not share your information with third parties. All campaigns require broker approval before launch.
              </p>
            </form>
          )}
        </div>
      </section>

      {/* ── FOOTER DISCLAIMER ── */}
      <section style={{ padding: "40px 24px", borderTop: "1px solid rgba(255,255,255,0.06)" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
          <div style={{ display: "flex", gap: "24px", flexWrap: "wrap", justifyContent: "center", marginBottom: "20px" }}>
            {["Privacy Policy", "Terms of Service", "Contact", "Disclaimer"].map((link) => (
              <Link key={link} href="/contact" style={{ fontSize: "13px", color: "#475569", textDecoration: "none" }}>{link}</Link>
            ))}
          </div>
          <p style={{ fontSize: "12px", color: "#334155", textAlign: "center", maxWidth: "800px", margin: "0 auto", lineHeight: 1.7 }}>
            <strong style={{ color: "#475569" }}>Better Business Partners</strong> — Compliance-first AI lead systems. Better Business Partners is not a lender, mortgage broker, real estate broker, credit repair organization, or financial advisor. All campaigns are subject to professional, legal, and regulatory review. Results vary. All financial examples are illustrative only and do not constitute a guarantee of performance.
          </p>
        </div>
      </section>
    </div>
  );
}
