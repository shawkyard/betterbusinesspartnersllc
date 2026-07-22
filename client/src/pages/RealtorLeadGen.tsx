/**
 * RealtorLeadGen — betterbusinesspartnersllc.com
 * Premium dark landing page targeting real estate agents.
 * Message: We build state-of-the-art websites + landing pages + AI outreach
 * to dominate your territory. You bring the license. We bring the leads.
 */

import { useState } from "react";
import {
  Phone, Mail, CheckCircle, ArrowRight, MapPin, Home,
  Target, MessageSquare, BarChart3, Users, Globe, Star,
  TrendingUp, Zap, Calendar, Camera
} from "lucide-react";

function LeadForm({ title }: { title: string }) {
  const [form, setForm] = useState({ name: "", brokerage: "", phone: "", email: "", market: "", specialty: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Realtor lead gen inquiry:", form);
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div style={{ textAlign: "center", padding: "40px 20px" }}>
        <div style={{ fontSize: "48px", marginBottom: "16px" }}>🏡</div>
        <h3 style={{ color: "#fff", fontSize: "22px", fontWeight: 800, marginBottom: "10px" }}>You're On Our Radar</h3>
        <p style={{ color: "rgba(255,255,255,0.6)", fontSize: "14px", lineHeight: 1.6 }}>
          We'll review your market and reach out within 24 hours to talk territory strategy.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
      <h3 style={{ color: "#fff", fontSize: "20px", fontWeight: 800, marginBottom: "4px" }}>{title}</h3>
      <p style={{ color: "rgba(255,255,255,0.5)", fontSize: "13px", marginBottom: "8px" }}>
        Tell us your market and we'll show you what's possible.
      </p>
      {[
        { key: "name", label: "Your Name", placeholder: "Sarah Johnson" },
        { key: "brokerage", label: "Brokerage / Team", placeholder: "Keller Williams Sacramento" },
        { key: "phone", label: "Phone", placeholder: "(555) 000-0000" },
        { key: "email", label: "Email", placeholder: "sarah@kwsacramento.com" },
        { key: "market", label: "Your Primary Market", placeholder: "Sacramento, CA" },
        { key: "specialty", label: "Specialty (Residential, Luxury, Commercial…)", placeholder: "Residential / First-Time Buyers" },
      ].map(f => (
        <div key={f.key}>
          <label style={{ display: "block", fontSize: "11px", fontWeight: 700, color: "rgba(255,255,255,0.5)", marginBottom: "5px", textTransform: "uppercase", letterSpacing: "0.08em" }}>
            {f.label}
          </label>
          <input
            type="text"
            placeholder={f.placeholder}
            value={(form as Record<string, string>)[f.key]}
            onChange={e => setForm(prev => ({ ...prev, [f.key]: e.target.value }))}
            style={{
              width: "100%", padding: "10px 14px",
              background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.12)",
              borderRadius: "8px", color: "#fff", fontSize: "14px",
              outline: "none", boxSizing: "border-box",
              fontFamily: "'Plus Jakarta Sans', sans-serif",
            }}
          />
        </div>
      ))}
      <button type="submit" style={{
        padding: "14px", marginTop: "4px",
        background: "linear-gradient(135deg, #6366f1, #8b5cf6)",
        border: "none", borderRadius: "10px",
        color: "#fff", fontSize: "15px", fontWeight: 800,
        cursor: "pointer", fontFamily: "'Plus Jakarta Sans', sans-serif",
        boxShadow: "0 8px 24px rgba(99,102,241,0.35)",
        transition: "transform 0.15s",
      }}
        onMouseEnter={e => (e.currentTarget.style.transform = "translateY(-2px)")}
        onMouseLeave={e => (e.currentTarget.style.transform = "translateY(0)")}
      >
        Let's Dominate My Market →
      </button>
      <p style={{ fontSize: "11px", color: "rgba(255,255,255,0.3)", textAlign: "center" }}>
        No spam. No obligation. Just a real conversation about your territory.
      </p>
    </form>
  );
}

export default function RealtorLeadGen() {
  return (
    <div style={{ background: "#060612", minHeight: "100vh", fontFamily: "'Plus Jakarta Sans', sans-serif", color: "#fff" }}>
      {/* ── Hero ─────────────────────────────────────────────────────── */}
      <section style={{ padding: "120px 24px 80px", maxWidth: "1200px", margin: "0 auto" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 420px", gap: "60px", alignItems: "center" }}>
          <div>
            <div style={{
              display: "inline-flex", alignItems: "center", gap: "8px",
              background: "rgba(99,102,241,0.12)", border: "1px solid rgba(99,102,241,0.3)",
              borderRadius: "100px", padding: "6px 16px", marginBottom: "24px",
            }}>
              <div style={{ width: "7px", height: "7px", borderRadius: "50%", background: "#6366f1" }} />
              <span style={{ fontSize: "12px", fontWeight: 700, color: "#a5b4fc", letterSpacing: "0.06em" }}>
                REALTOR LEAD GENERATION
              </span>
            </div>

            <h1 style={{ fontSize: "clamp(36px, 5vw, 58px)", fontWeight: 900, lineHeight: 1.1, marginBottom: "20px" }}>
              Dominate Your Territory.<br />
              <span style={{ color: "#6366f1" }}>We Build the Machine.</span><br />
              <span style={{ color: "rgba(255,255,255,0.4)", fontSize: "0.65em" }}>You Bring the License.</span>
            </h1>

            <p style={{ fontSize: "17px", color: "rgba(255,255,255,0.65)", lineHeight: 1.7, marginBottom: "32px", maxWidth: "560px" }}>
              We build state-of-the-art websites, targeted landing pages, and AI-powered outreach campaigns designed to flood your pipeline with qualified buyers and sellers — in your specific market, with your name on everything.
            </p>

            <div style={{ display: "flex", gap: "12px", flexWrap: "wrap", marginBottom: "40px" }}>
              {[
                { icon: "🏡", text: "Territory-specific landing pages" },
                { icon: "🤖", text: "AI outreach to qualified buyers" },
                { icon: "📱", text: "SMS + email campaigns" },
                { icon: "📞", text: "AI phone agent 24/7" },
              ].map((item, i) => (
                <div key={i} style={{
                  display: "flex", alignItems: "center", gap: "8px",
                  background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)",
                  borderRadius: "100px", padding: "8px 16px",
                  fontSize: "13px", color: "rgba(255,255,255,0.8)", fontWeight: 600,
                }}>
                  <span>{item.icon}</span> {item.text}
                </div>
              ))}
            </div>

            <div style={{ display: "flex", gap: "16px", flexWrap: "wrap" }}>
              <a href="#contact" style={{
                display: "inline-flex", alignItems: "center", gap: "8px",
                padding: "14px 28px",
                background: "linear-gradient(135deg, #6366f1, #8b5cf6)",
                border: "none", borderRadius: "12px",
                color: "#fff", fontSize: "15px", fontWeight: 800,
                textDecoration: "none",
                boxShadow: "0 8px 24px rgba(99,102,241,0.35)",
              }}>
                Dominate My Market <ArrowRight size={16} />
              </a>
              <a href="tel:+18016248688" style={{
                display: "inline-flex", alignItems: "center", gap: "8px",
                padding: "14px 24px",
                background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.15)",
                borderRadius: "12px", color: "#fff", fontSize: "15px", fontWeight: 700,
                textDecoration: "none",
              }}>
                <Phone size={15} /> 801-624-8688
              </a>
            </div>
          </div>

          {/* Market stats card */}
          <div style={{
            background: "linear-gradient(135deg, rgba(99,102,241,0.08), rgba(139,92,246,0.05))",
            border: "1px solid rgba(99,102,241,0.2)",
            borderRadius: "24px", padding: "36px",
          }}>
            <div style={{ fontSize: "13px", fontWeight: 700, color: "#a5b4fc", marginBottom: "24px", letterSpacing: "0.06em" }}>
              🏆 WHAT WE DELIVER FOR REALTORS
            </div>
            {[
              { label: "Custom website built for you", value: "✅ Done", color: "#34d399" },
              { label: "Territory-specific landing pages", value: "5–10 pages", color: "#60a5fa" },
              { label: "Buyer/seller lead capture forms", value: "On every page", color: "#a78bfa" },
              { label: "AI phone agent (24/7 answering)", value: "Always on", color: "#f59e0b" },
              { label: "Outreach list (enriched)", value: "1,000–5,000", color: "#f472b6" },
              { label: "SMS + email campaigns", value: "Automated", color: "#fb923c" },
              { label: "Monthly lead reports", value: "Every month", color: "#34d399" },
              { label: "Source code ownership", value: "After year 1", color: "#94a3b8" },
            ].map((s, i) => (
              <div key={i} style={{
                display: "flex", justifyContent: "space-between", alignItems: "center",
                padding: "12px 0",
                borderBottom: i < 7 ? "1px solid rgba(255,255,255,0.06)" : "none",
              }}>
                <div style={{ fontSize: "12px", color: "rgba(255,255,255,0.5)" }}>{s.label}</div>
                <div style={{ fontSize: "13px", fontWeight: 800, color: s.color, flexShrink: 0, marginLeft: "12px" }}>
                  {s.value}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── What We Build ─────────────────────────────────────────────── */}
      <section style={{ padding: "80px 24px", background: "rgba(255,255,255,0.02)", borderTop: "1px solid rgba(255,255,255,0.05)" }}>
        <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: "56px" }}>
            <h2 style={{ fontSize: "clamp(28px, 4vw, 42px)", fontWeight: 900, marginBottom: "16px" }}>
              Your Complete Real Estate Marketing System
            </h2>
            <p style={{ fontSize: "16px", color: "rgba(255,255,255,0.5)", maxWidth: "560px", margin: "0 auto" }}>
              Not just a website. A full lead generation machine with your name on it.
            </p>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "20px" }}>
            {[
              { icon: <Globe size={24} />, color: "#6366f1", title: "Your Personal Brand Website", desc: "A premium, mobile-first real estate website with your photo, bio, listings, testimonials, neighborhood guides, and multiple lead capture forms. Built to rank in your local market." },
              { icon: <Target size={24} />, color: "#f59e0b", title: "Targeted Landing Pages", desc: "Separate pages for buyers, sellers, first-time buyers, luxury listings, specific neighborhoods, and relocation. Each one optimized for a specific audience and designed to convert." },
              { icon: <Home size={24} />, color: "#10b981", title: "Listing Showcase Pages", desc: "Beautiful, individual pages for each of your listings with full photo galleries, virtual tour embeds, neighborhood data, school ratings, and a direct contact form." },
              { icon: <MessageSquare size={24} />, color: "#a78bfa", title: "AI-Powered Outreach Campaigns", desc: "We build your prospect list, enrich it with contact info, and send personalized SMS and email campaigns to buyers and sellers in your territory. Automated follow-up included." },
              { icon: <Phone size={24} />, color: "#f472b6", title: "AI Phone Agent (24/7)", desc: "An AI agent answers your phone around the clock, qualifies callers, answers questions about listings, and books showings directly to your calendar — even at midnight." },
              { icon: <BarChart3 size={24} />, color: "#fb923c", title: "Home Value Calculator", desc: "An interactive tool where homeowners can get an instant estimate of their home's value. When they see the number, they leave their info. You get a warm seller lead." },
            ].map((item, i) => (
              <div key={i} style={{
                padding: "28px", borderRadius: "18px",
                background: "rgba(255,255,255,0.03)",
                border: "1px solid rgba(255,255,255,0.07)",
                transition: "border-color 0.2s, transform 0.2s",
              }}
                onMouseEnter={e => { (e.currentTarget as HTMLElement).style.borderColor = `${item.color}40`; (e.currentTarget as HTMLElement).style.transform = "translateY(-3px)"; }}
                onMouseLeave={e => { (e.currentTarget as HTMLElement).style.borderColor = "rgba(255,255,255,0.07)"; (e.currentTarget as HTMLElement).style.transform = "translateY(0)"; }}
              >
                <div style={{
                  width: "50px", height: "50px", borderRadius: "14px",
                  background: `${item.color}18`, border: `1px solid ${item.color}30`,
                  display: "flex", alignItems: "center", justifyContent: "center",
                  color: item.color, marginBottom: "16px",
                }}>
                  {item.icon}
                </div>
                <h3 style={{ fontSize: "16px", fontWeight: 800, color: "#fff", marginBottom: "10px" }}>{item.title}</h3>
                <p style={{ fontSize: "13px", color: "rgba(255,255,255,0.55)", lineHeight: 1.6 }}>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Who This Is For ───────────────────────────────────────────── */}
      <section style={{ padding: "80px 24px" }}>
        <div style={{ maxWidth: "1000px", margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: "48px" }}>
            <h2 style={{ fontSize: "clamp(26px, 4vw, 38px)", fontWeight: 900, marginBottom: "12px" }}>
              Built for Every Type of Real Estate Professional
            </h2>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "16px" }}>
            {[
              { icon: "🏠", title: "Residential Agents", desc: "Buyers, sellers, first-time homeowners — dominate your zip codes." },
              { icon: "🏢", title: "Commercial Brokers", desc: "Office, retail, industrial — reach business owners and investors." },
              { icon: "🏖️", title: "Vacation & Luxury", desc: "Lake Tahoe, beach markets, resort areas — attract high-net-worth buyers." },
              { icon: "🔑", title: "Property Managers", desc: "Fill vacancies faster with targeted landlord and tenant outreach." },
              { icon: "📈", title: "Real Estate Investors", desc: "Find motivated sellers, off-market deals, and wholesale opportunities." },
              { icon: "🤝", title: "Referral Networks", desc: "Build a referral machine with automated follow-up for past clients." },
            ].map((item, i) => (
              <div key={i} style={{
                padding: "24px 20px", borderRadius: "16px", textAlign: "center",
                background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.07)",
              }}>
                <div style={{ fontSize: "32px", marginBottom: "10px" }}>{item.icon}</div>
                <h3 style={{ fontSize: "14px", fontWeight: 800, color: "#fff", marginBottom: "6px" }}>{item.title}</h3>
                <p style={{ fontSize: "12px", color: "rgba(255,255,255,0.5)", lineHeight: 1.5 }}>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Partnership Model ─────────────────────────────────────────── */}
      <section style={{ padding: "80px 24px", background: "rgba(99,102,241,0.04)", borderTop: "1px solid rgba(99,102,241,0.1)" }}>
        <div style={{ maxWidth: "900px", margin: "0 auto", textAlign: "center" }}>
          <div style={{ fontSize: "12px", fontWeight: 700, color: "#a5b4fc", letterSpacing: "0.1em", marginBottom: "12px" }}>
            PARTNERSHIP MODEL
          </div>
          <h2 style={{ fontSize: "clamp(28px, 4vw, 42px)", fontWeight: 900, marginBottom: "20px" }}>
            We're Your Marketing Department.<br />Not Just a Vendor.
          </h2>
          <p style={{ fontSize: "16px", color: "rgba(255,255,255,0.6)", lineHeight: 1.7, marginBottom: "48px", maxWidth: "680px", margin: "0 auto 48px" }}>
            We invest in your territory. We build your brand. We run your marketing. You focus on what you do best — showing homes, building relationships, and closing deals. We handle everything else.
          </p>

          <div style={{
            background: "linear-gradient(135deg, rgba(99,102,241,0.12), rgba(139,92,246,0.08))",
            border: "1px solid rgba(99,102,241,0.25)",
            borderRadius: "20px", padding: "32px", marginBottom: "32px",
          }}>
            <div style={{ fontSize: "14px", fontWeight: 700, color: "#a5b4fc", marginBottom: "12px" }}>💡 THE MATH FOR REALTORS</div>
            <p style={{ fontSize: "15px", color: "rgba(255,255,255,0.75)", lineHeight: 1.7 }}>
              If we run a campaign to 2,000 potential buyers and sellers in your territory and get a 6% response rate, that's <strong style={{ color: "#fff" }}>120 warm leads</strong>. If you convert 15% of those to clients and close half of them, that's <strong style={{ color: "#fff" }}>9 transactions</strong>. At an average commission of $12,000 per deal, that's <strong style={{ color: "#a5b4fc" }}>$108,000 in GCI</strong> from one campaign.
            </p>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "16px" }}>
            {[
              { icon: "🏗️", title: "We Build Everything", desc: "Website, landing pages, calculators, outreach — all done for you." },
              { icon: "📊", title: "We Find Your Prospects", desc: "We build and enrich your territory list with buyers and sellers." },
              { icon: "📱", title: "We Run the Outreach", desc: "SMS, email, and follow-up sequences — automated and compliant." },
              { icon: "🤝", title: "You Close the Deals", desc: "Warm leads come to you. You do what you're great at." },
            ].map((item, i) => (
              <div key={i} style={{
                padding: "24px 20px", borderRadius: "16px",
                background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)",
                textAlign: "center",
              }}>
                <div style={{ fontSize: "32px", marginBottom: "10px" }}>{item.icon}</div>
                <h3 style={{ fontSize: "14px", fontWeight: 800, color: "#fff", marginBottom: "6px" }}>{item.title}</h3>
                <p style={{ fontSize: "12px", color: "rgba(255,255,255,0.5)", lineHeight: 1.5 }}>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Why Better Business Partners ─────────────────────────────────────────────── */}
      <section style={{ padding: "80px 24px" }}>
        <div style={{ maxWidth: "1000px", margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: "48px" }}>
            <h2 style={{ fontSize: "clamp(26px, 4vw, 38px)", fontWeight: 900, marginBottom: "12px" }}>
              Why Top Agents Choose Better Business Partners
            </h2>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: "16px" }}>
            {[
              "We specialize in high-ticket lead generation — we know real estate",
              "We build the website AND run the marketing — one team, one relationship",
              "Territory-exclusive — we won't work with your direct competitors in your market",
              "AI phone agent answers 24/7 so you never miss a buyer or seller call",
              "You own all the source code after year 1 — no lock-in, no hostage websites",
              "Transparent pricing: setup fee + monthly retainer, no hidden costs",
              "Every outreach message is personalized to the recipient — not generic blasts",
              "We work with residential, commercial, luxury, and investment specialists",
            ].map((item, i) => (
              <div key={i} style={{
                display: "flex", gap: "12px", alignItems: "flex-start",
                padding: "18px", borderRadius: "12px",
                background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.06)",
              }}>
                <CheckCircle size={16} style={{ color: "#6366f1", flexShrink: 0, marginTop: "2px" }} />
                <span style={{ fontSize: "13px", color: "rgba(255,255,255,0.7)", lineHeight: 1.5 }}>{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Contact Form ─────────────────────────────────────────────── */}
      <section id="contact" style={{ padding: "80px 24px", background: "rgba(255,255,255,0.02)", borderTop: "1px solid rgba(255,255,255,0.05)" }}>
        <div style={{ maxWidth: "900px", margin: "0 auto", display: "grid", gridTemplateColumns: "1fr 420px", gap: "60px", alignItems: "start" }}>
          <div>
            <div style={{ fontSize: "12px", fontWeight: 700, color: "#a5b4fc", letterSpacing: "0.1em", marginBottom: "16px" }}>
              READY TO OWN YOUR MARKET?
            </div>
            <h2 style={{ fontSize: "clamp(28px, 4vw, 40px)", fontWeight: 900, marginBottom: "20px", lineHeight: 1.2 }}>
              Let's Build Your<br />Real Estate Lead Machine
            </h2>
            <p style={{ fontSize: "15px", color: "rgba(255,255,255,0.6)", lineHeight: 1.7, marginBottom: "32px" }}>
              Tell us your market and specialty. We'll show you exactly what we can build for your territory and what kind of lead volume to expect.
            </p>
            <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
              {[
                { icon: <Phone size={16} />, label: "Call us", value: "801-624-8688", href: "tel:8016248688" },
                { icon: <Mail size={16} />, label: "Email us", value: "sales@wastachgroiai.com", href: "mailto:sales@wastachgroiai.com" },
              ].map((c, i) => (
                <a key={i} href={c.href} style={{
                  display: "flex", alignItems: "center", gap: "14px",
                  padding: "16px 20px", borderRadius: "12px",
                  background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)",
                  textDecoration: "none", color: "#fff",
                }}>
                  <div style={{ color: "#6366f1" }}>{c.icon}</div>
                  <div>
                    <div style={{ fontSize: "11px", color: "rgba(255,255,255,0.4)", marginBottom: "2px" }}>{c.label}</div>
                    <div style={{ fontSize: "14px", fontWeight: 700 }}>{c.value}</div>
                  </div>
                </a>
              ))}
            </div>
          </div>

          <div style={{
            background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.1)",
            borderRadius: "20px", padding: "32px",
          }}>
            <LeadForm title="Get Your Free Market Analysis" />
          </div>
        </div>
      </section>
    </div>
  );
}
