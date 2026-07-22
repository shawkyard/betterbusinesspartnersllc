/**
 * HighTicketVerticals — betterbusinesspartnersllc.com
 * Hub page for high-commission industries where AI lead gen delivers
 * the biggest ROI: Mortgage, Real Estate, Solar, Insurance, Legal, etc.
 */

import { Link } from "wouter";
import { ArrowRight, DollarSign, TrendingUp, CheckCircle } from "lucide-react";

const VERTICALS = [
  {
    icon: "🏦",
    title: "Mortgage Brokers",
    subtitle: "Refi Opportunity Lead Gen",
    color: "#f59e0b",
    href: "/mortgage-lead-gen",
    avgDeal: "$3,500",
    dealType: "avg. commission",
    pitch: "We analyze your title company list, score every homeowner for refi potential in 1–2 hours, and deliver the top 10% via personalized SMS + email with their actual loan math.",
    bullets: ["Title company list analysis", "Refi opportunity scoring", "Personalized outreach", "AI phone agent 24/7"],
  },
  {
    icon: "🏡",
    title: "Real Estate Agents",
    subtitle: "Territory Domination Lead Gen",
    color: "#6366f1",
    href: "/realtor-lead-gen",
    avgDeal: "$12,000",
    dealType: "avg. GCI per deal",
    pitch: "We build your brand website, territory landing pages, and AI outreach campaigns to flood your pipeline with qualified buyers and sellers in your specific market.",
    bullets: ["Premium brand website", "Territory landing pages", "Buyer + seller outreach", "Home value calculator"],
  },
  {
    icon: "☀️",
    title: "Solar Companies",
    subtitle: "Homeowner Lead Generation",
    color: "#f59e0b",
    href: "/contact",
    avgDeal: "$8,000",
    dealType: "avg. install commission",
    pitch: "We identify homeowners with high electricity bills, south-facing roofs, and good credit — then send personalized outreach showing their estimated solar savings and payback period.",
    bullets: ["Homeowner targeting", "Savings calculator", "Personalized outreach", "AI appointment setter"],
  },
  {
    icon: "🛡️",
    title: "Insurance Agents",
    subtitle: "Policy Renewal & New Client Lead Gen",
    color: "#10b981",
    href: "/contact",
    avgDeal: "$1,200",
    dealType: "avg. annual premium",
    pitch: "We target homeowners and businesses approaching policy renewal dates with personalized comparison messaging — and build you a premium website that generates inbound quote requests.",
    bullets: ["Renewal date targeting", "Quote request forms", "Multi-line upsell flows", "AI follow-up sequences"],
  },
  {
    icon: "⚖️",
    title: "Personal Injury Attorneys",
    subtitle: "Case Lead Generation",
    color: "#ef4444",
    href: "/contact",
    avgDeal: "$15,000+",
    dealType: "avg. case value",
    pitch: "We build high-converting landing pages for specific case types (auto accidents, slip & fall, workers comp) and run targeted outreach to people who recently filed accident reports.",
    bullets: ["Case-specific landing pages", "Accident report targeting", "24/7 intake AI agent", "Instant case evaluation form"],
  },
  {
    icon: "💎",
    title: "Luxury Goods & Services",
    subtitle: "High-Net-Worth Client Acquisition",
    color: "#a78bfa",
    href: "/contact",
    avgDeal: "$25,000+",
    dealType: "avg. transaction value",
    pitch: "We build premium brand experiences and targeted outreach to high-net-worth individuals for luxury real estate, jewelry, yachts, private aviation, and concierge services.",
    bullets: ["Premium brand website", "HNW prospect targeting", "White-glove AI concierge", "Exclusive event invites"],
  },
  {
    icon: "🏗️",
    title: "Home Improvement Contractors",
    subtitle: "Homeowner Project Lead Gen",
    color: "#fb923c",
    href: "/contact",
    avgDeal: "$18,000",
    dealType: "avg. project value",
    pitch: "We target homeowners in your service area who have the equity, income profile, and home age that correlates with needing your services — kitchens, roofs, HVAC, additions.",
    bullets: ["Equity-based targeting", "Project cost calculators", "Before/after showcase", "AI appointment booking"],
  },
  {
    icon: "🚗",
    title: "Auto Dealerships",
    subtitle: "Vehicle Sales & Service Lead Gen",
    color: "#60a5fa",
    href: "/contact",
    avgDeal: "$3,200",
    dealType: "avg. front-end gross",
    pitch: "We target vehicle owners approaching lease-end dates, high-mileage drivers, and buyers in your market with personalized trade-in valuations and new model offers.",
    bullets: ["Lease-end targeting", "Trade-in value tool", "Model-specific landing pages", "AI sales agent"],
  },
];

export default function HighTicketVerticals() {
  return (
    <div style={{ background: "#060612", minHeight: "100vh", fontFamily: "'Plus Jakarta Sans', sans-serif", color: "#fff" }}>
      {/* ── Hero ─────────────────────────────────────────────────────── */}
      <section style={{ padding: "120px 24px 80px", maxWidth: "900px", margin: "0 auto", textAlign: "center" }}>
        <div style={{
          display: "inline-flex", alignItems: "center", gap: "8px",
          background: "rgba(245,158,11,0.12)", border: "1px solid rgba(245,158,11,0.3)",
          borderRadius: "100px", padding: "6px 16px", marginBottom: "24px",
        }}>
          <DollarSign size={14} style={{ color: "#f59e0b" }} />
          <span style={{ fontSize: "12px", fontWeight: 700, color: "#f59e0b", letterSpacing: "0.06em" }}>
            HIGH-TICKET LEAD GENERATION
          </span>
        </div>

        <h1 style={{ fontSize: "clamp(36px, 5vw, 60px)", fontWeight: 900, lineHeight: 1.1, marginBottom: "20px" }}>
          We Specialize in Industries<br />
          <span style={{ color: "#f59e0b" }}>Where Every Lead Is Worth Thousands</span>
        </h1>

        <p style={{ fontSize: "18px", color: "rgba(255,255,255,0.6)", lineHeight: 1.7, marginBottom: "40px", maxWidth: "680px", margin: "0 auto 40px" }}>
          Generic marketing doesn't work for high-ticket sales. We build precision lead generation systems — websites, landing pages, AI agents, and targeted outreach — specifically engineered for industries where one deal pays for months of marketing.
        </p>

        <div style={{ display: "flex", gap: "16px", justifyContent: "center", flexWrap: "wrap" }}>
          <a href="#verticals" style={{
            display: "inline-flex", alignItems: "center", gap: "8px",
            padding: "14px 28px",
            background: "linear-gradient(135deg, #f59e0b, #ef4444)",
            border: "none", borderRadius: "12px",
            color: "#fff", fontSize: "15px", fontWeight: 800,
            textDecoration: "none",
            boxShadow: "0 8px 24px rgba(245,158,11,0.35)",
          }}>
            See All Verticals <ArrowRight size={16} />
          </a>
          <a href="/contact" style={{
            display: "inline-flex", alignItems: "center", gap: "8px",
            padding: "14px 24px",
            background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.15)",
            borderRadius: "12px", color: "#fff", fontSize: "15px", fontWeight: 700,
            textDecoration: "none",
          }}>
            Talk to Us About Your Industry
          </a>
        </div>
      </section>

      {/* ── Stats Bar ─────────────────────────────────────────────────── */}
      <section style={{ padding: "40px 24px", background: "rgba(255,255,255,0.02)", borderTop: "1px solid rgba(255,255,255,0.05)", borderBottom: "1px solid rgba(255,255,255,0.05)" }}>
        <div style={{ maxWidth: "900px", margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: "32px", textAlign: "center" }}>
          {[
            { value: "8", label: "High-Ticket Verticals", color: "#f59e0b" },
            { value: "$350K+", label: "Avg. Deal Value Tracked", color: "#10b981" },
            { value: "5–12%", label: "Avg. Response Rate", color: "#6366f1" },
            { value: "1–2 hrs", label: "List Analysis Turnaround", color: "#a78bfa" },
          ].map((s, i) => (
            <div key={i}>
              <div style={{ fontSize: "36px", fontWeight: 900, color: s.color, marginBottom: "6px" }}>{s.value}</div>
              <div style={{ fontSize: "13px", color: "rgba(255,255,255,0.5)" }}>{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ── Verticals Grid ────────────────────────────────────────────── */}
      <section id="verticals" style={{ padding: "80px 24px" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: "56px" }}>
            <h2 style={{ fontSize: "clamp(28px, 4vw, 42px)", fontWeight: 900, marginBottom: "16px" }}>
              Pick Your Industry
            </h2>
            <p style={{ fontSize: "16px", color: "rgba(255,255,255,0.5)", maxWidth: "560px", margin: "0 auto" }}>
              Each vertical has its own precision lead generation strategy, custom-built for how deals actually get done in that industry.
            </p>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(340px, 1fr))", gap: "24px" }}>
            {VERTICALS.map((v, i) => (
              <div key={i} style={{
                borderRadius: "20px", overflow: "hidden",
                background: "rgba(255,255,255,0.03)",
                border: `1px solid ${v.color}25`,
                transition: "transform 0.2s, border-color 0.2s, box-shadow 0.2s",
              }}
                onMouseEnter={e => {
                  (e.currentTarget as HTMLElement).style.transform = "translateY(-4px)";
                  (e.currentTarget as HTMLElement).style.borderColor = `${v.color}50`;
                  (e.currentTarget as HTMLElement).style.boxShadow = `0 20px 60px ${v.color}12`;
                }}
                onMouseLeave={e => {
                  (e.currentTarget as HTMLElement).style.transform = "translateY(0)";
                  (e.currentTarget as HTMLElement).style.borderColor = `${v.color}25`;
                  (e.currentTarget as HTMLElement).style.boxShadow = "none";
                }}
              >
                {/* Header */}
                <div style={{
                  padding: "24px 24px 20px",
                  background: `linear-gradient(135deg, ${v.color}10, transparent)`,
                  borderBottom: `1px solid ${v.color}15`,
                }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "12px" }}>
                    <div style={{ fontSize: "36px" }}>{v.icon}</div>
                    <div style={{ textAlign: "right" }}>
                      <div style={{ fontSize: "22px", fontWeight: 900, color: v.color }}>{v.avgDeal}</div>
                      <div style={{ fontSize: "10px", color: "rgba(255,255,255,0.4)", fontWeight: 600 }}>{v.dealType}</div>
                    </div>
                  </div>
                  <h3 style={{ fontSize: "20px", fontWeight: 900, color: "#fff", marginBottom: "4px" }}>{v.title}</h3>
                  <div style={{ fontSize: "12px", fontWeight: 700, color: v.color, letterSpacing: "0.06em" }}>{v.subtitle}</div>
                </div>

                {/* Body */}
                <div style={{ padding: "20px 24px 24px" }}>
                  <p style={{ fontSize: "13px", color: "rgba(255,255,255,0.6)", lineHeight: 1.6, marginBottom: "16px" }}>
                    {v.pitch}
                  </p>
                  <div style={{ display: "flex", flexDirection: "column", gap: "6px", marginBottom: "20px" }}>
                    {v.bullets.map((b, j) => (
                      <div key={j} style={{ display: "flex", alignItems: "center", gap: "8px", fontSize: "12px", color: "rgba(255,255,255,0.65)" }}>
                        <CheckCircle size={12} style={{ color: v.color, flexShrink: 0 }} />
                        {b}
                      </div>
                    ))}
                  </div>
                  <Link href={v.href} style={{
                    display: "flex", alignItems: "center", justifyContent: "center", gap: "8px",
                    padding: "12px",
                    background: `${v.color}18`, border: `1px solid ${v.color}35`,
                    borderRadius: "10px", color: v.color, fontSize: "13px", fontWeight: 800,
                    textDecoration: "none", transition: "background 0.2s",
                  }}
                    onMouseEnter={e => (e.currentTarget.style.background = `${v.color}28`)}
                    onMouseLeave={e => (e.currentTarget.style.background = `${v.color}18`)}
                  >
                    {v.href === "/contact" ? "Get Started" : "Learn More"} <ArrowRight size={14} />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ───────────────────────────────────────────────────────── */}
      <section style={{ padding: "80px 24px", background: "rgba(255,255,255,0.02)", borderTop: "1px solid rgba(255,255,255,0.05)" }}>
        <div style={{ maxWidth: "700px", margin: "0 auto", textAlign: "center" }}>
          <h2 style={{ fontSize: "clamp(28px, 4vw, 42px)", fontWeight: 900, marginBottom: "16px" }}>
            Don't See Your Industry?
          </h2>
          <p style={{ fontSize: "16px", color: "rgba(255,255,255,0.6)", lineHeight: 1.7, marginBottom: "32px" }}>
            We work with any high-ticket business where one deal justifies serious marketing investment. Tell us your industry and average deal value — we'll tell you if we can build a lead machine for it.
          </p>
          <div style={{ display: "flex", gap: "16px", justifyContent: "center", flexWrap: "wrap" }}>
            <Link href="/contact" style={{
              display: "inline-flex", alignItems: "center", gap: "8px",
              padding: "14px 28px",
              background: "linear-gradient(135deg, #f59e0b, #ef4444)",
              border: "none", borderRadius: "12px",
              color: "#fff", fontSize: "15px", fontWeight: 800,
              textDecoration: "none",
              boxShadow: "0 8px 24px rgba(245,158,11,0.35)",
            }}>
              Tell Us About Your Business <ArrowRight size={16} />
            </Link>
            <a href="tel:+18016248688" style={{
              display: "inline-flex", alignItems: "center", gap: "8px",
              padding: "14px 24px",
              background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.15)",
              borderRadius: "12px", color: "#fff", fontSize: "15px", fontWeight: 700,
              textDecoration: "none",
            }}>
              801-624-8688
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
