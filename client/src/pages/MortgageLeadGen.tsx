/**
 * MortgageLeadGen — betterbusinesspartnersllc.com
 * Premium dark landing page targeting mortgage brokers.
 * Message: We don't just randomly market. We analyze title company lists,
 * score refi opportunities, and deliver the top 10% of qualified homeowners
 * via SMS + email outreach — with personalized loan math in every message.
 */

import { useState } from "react";
import {
  Phone, Mail, CheckCircle, ArrowRight, TrendingUp, Database,
  Target, MessageSquare, BarChart3, Zap, DollarSign, Users,
  FileText, Search, Filter, Send, Globe
} from "lucide-react";

// ── Lead Form ────────────────────────────────────────────────────────────────
function LeadForm({ title }: { title: string }) {
  const [form, setForm] = useState({ name: "", company: "", phone: "", email: "", territory: "", volume: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Mortgage lead gen inquiry:", form);
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div style={{ textAlign: "center", padding: "40px 20px" }}>
        <div style={{ fontSize: "48px", marginBottom: "16px" }}>🎯</div>
        <h3 style={{ color: "#fff", fontSize: "22px", fontWeight: 800, marginBottom: "10px" }}>
          We'll Be In Touch Shortly
        </h3>
        <p style={{ color: "rgba(255,255,255,0.6)", fontSize: "14px", lineHeight: 1.6 }}>
          We'll review your territory and reach out within 24 hours to discuss your lead pipeline strategy.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
      <h3 style={{ color: "#fff", fontSize: "20px", fontWeight: 800, marginBottom: "4px" }}>{title}</h3>
      <p style={{ color: "rgba(255,255,255,0.5)", fontSize: "13px", marginBottom: "8px" }}>
        Tell us your territory and we'll show you what's possible.
      </p>
      {[
        { key: "name", label: "Your Name", placeholder: "John Smith" },
        { key: "company", label: "Company / Brokerage", placeholder: "Smith Mortgage Group" },
        { key: "phone", label: "Phone", placeholder: "(555) 000-0000" },
        { key: "email", label: "Email", placeholder: "john@smithmortgage.com" },
        { key: "territory", label: "Your Territory / Market Area", placeholder: "Sacramento, CA" },
        { key: "volume", label: "Monthly Loan Volume (approx.)", placeholder: "$2M – $5M" },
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
        background: "linear-gradient(135deg, #f59e0b, #ef4444)",
        border: "none", borderRadius: "10px",
        color: "#fff", fontSize: "15px", fontWeight: 800,
        cursor: "pointer", fontFamily: "'Plus Jakarta Sans', sans-serif",
        boxShadow: "0 8px 24px rgba(245,158,11,0.35)",
        transition: "transform 0.15s",
      }}
        onMouseEnter={e => (e.currentTarget.style.transform = "translateY(-2px)")}
        onMouseLeave={e => (e.currentTarget.style.transform = "translateY(0)")}
      >
        Let's Talk Strategy →
      </button>
      <p style={{ fontSize: "11px", color: "rgba(255,255,255,0.3)", textAlign: "center" }}>
        No spam. No obligation. Just a real conversation about your market.
      </p>
    </form>
  );
}

// ── Process Step ─────────────────────────────────────────────────────────────
function Step({ num, icon, title, desc, accent }: { num: string; icon: React.ReactNode; title: string; desc: string; accent: string }) {
  return (
    <div style={{
      display: "flex", gap: "20px", alignItems: "flex-start",
      padding: "24px", borderRadius: "16px",
      background: "rgba(255,255,255,0.03)",
      border: "1px solid rgba(255,255,255,0.07)",
    }}>
      <div style={{
        width: "52px", height: "52px", borderRadius: "14px", flexShrink: 0,
        background: `${accent}18`, border: `1px solid ${accent}35`,
        display: "flex", alignItems: "center", justifyContent: "center",
        color: accent, fontSize: "22px",
      }}>
        {icon}
      </div>
      <div>
        <div style={{ fontSize: "11px", fontWeight: 700, color: accent, marginBottom: "4px", letterSpacing: "0.08em" }}>
          STEP {num}
        </div>
        <div style={{ fontSize: "16px", fontWeight: 800, color: "#fff", marginBottom: "6px" }}>{title}</div>
        <div style={{ fontSize: "13px", color: "rgba(255,255,255,0.55)", lineHeight: 1.6 }}>{desc}</div>
      </div>
    </div>
  );
}

// ── Main Page ────────────────────────────────────────────────────────────────
export default function MortgageLeadGen() {
  return (
    <div style={{ background: "#060612", minHeight: "100vh", fontFamily: "'Plus Jakarta Sans', sans-serif", color: "#fff" }}>
      {/* ── Hero ─────────────────────────────────────────────────────── */}
      <section style={{ padding: "120px 24px 80px", maxWidth: "1200px", margin: "0 auto" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 420px", gap: "60px", alignItems: "center" }}>
          <div>
            <div style={{
              display: "inline-flex", alignItems: "center", gap: "8px",
              background: "rgba(245,158,11,0.12)", border: "1px solid rgba(245,158,11,0.3)",
              borderRadius: "100px", padding: "6px 16px", marginBottom: "24px",
            }}>
              <div style={{ width: "7px", height: "7px", borderRadius: "50%", background: "#f59e0b" }} />
              <span style={{ fontSize: "12px", fontWeight: 700, color: "#f59e0b", letterSpacing: "0.06em" }}>
                MORTGAGE BROKER LEAD GENERATION
              </span>
            </div>

            <h1 style={{ fontSize: "clamp(36px, 5vw, 58px)", fontWeight: 900, lineHeight: 1.1, marginBottom: "20px" }}>
              We Find the{" "}
              <span style={{ color: "#f59e0b" }}>1,000 Homeowners</span>
              <br />Who Are Ready to Refi
              <br /><span style={{ color: "rgba(255,255,255,0.4)", fontSize: "0.7em" }}>Out of 10,000 on Your List</span>
            </h1>

            <p style={{ fontSize: "17px", color: "rgba(255,255,255,0.65)", lineHeight: 1.7, marginBottom: "32px", maxWidth: "560px" }}>
              We don't randomly blast your market. We take your title company data, run it through our AI scoring formula in 1–2 hours, and hand you a precision list of homeowners who would <strong style={{ color: "#fff" }}>actually save money or cash out equity</strong> if they refinanced today — with personalized loan math in every message.
            </p>

            <div style={{ display: "flex", gap: "12px", flexWrap: "wrap", marginBottom: "40px" }}>
              {[
                { icon: "🎯", text: "Title company list analysis" },
                { icon: "📊", text: "Refi opportunity scoring" },
                { icon: "💬", text: "Personalized SMS + email" },
                { icon: "🔑", text: "Top 10% only — no waste" },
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
                background: "linear-gradient(135deg, #f59e0b, #ef4444)",
                border: "none", borderRadius: "12px",
                color: "#fff", fontSize: "15px", fontWeight: 800,
                textDecoration: "none", cursor: "pointer",
                boxShadow: "0 8px 24px rgba(245,158,11,0.35)",
              }}>
                Get My Lead Pipeline <ArrowRight size={16} />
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

          {/* Stats card */}
          <div style={{
            background: "linear-gradient(135deg, rgba(245,158,11,0.08), rgba(239,68,68,0.05))",
            border: "1px solid rgba(245,158,11,0.2)",
            borderRadius: "24px", padding: "36px",
          }}>
            <div style={{ fontSize: "13px", fontWeight: 700, color: "#f59e0b", marginBottom: "24px", letterSpacing: "0.06em" }}>
              📈 WHAT THIS LOOKS LIKE IN PRACTICE
            </div>
            {[
              { label: "Title company list received", value: "10,000", sub: "homeowners in your territory", color: "#94a3b8" },
              { label: "AI scoring & analysis", value: "1–2 hrs", sub: "loan-to-value, rate delta, equity", color: "#60a5fa" },
              { label: "Qualified refi candidates", value: "~1,000", sub: "would save money or cash out", color: "#34d399" },
              { label: "Outreach sent (SMS + email)", value: "1,000", sub: "personalized with their actual numbers", color: "#f59e0b" },
              { label: "Expected responses", value: "5–12%", sub: "warm, data-qualified leads", color: "#f472b6" },
              { label: "Avg. loan value", value: "$350K+", sub: "per funded deal", color: "#a78bfa" },
            ].map((s, i) => (
              <div key={i} style={{
                display: "flex", justifyContent: "space-between", alignItems: "center",
                padding: "14px 0",
                borderBottom: i < 5 ? "1px solid rgba(255,255,255,0.06)" : "none",
              }}>
                <div>
                  <div style={{ fontSize: "12px", color: "rgba(255,255,255,0.45)", marginBottom: "2px" }}>{s.label}</div>
                  <div style={{ fontSize: "11px", color: "rgba(255,255,255,0.3)" }}>{s.sub}</div>
                </div>
                <div style={{ fontSize: "20px", fontWeight: 900, color: s.color, textAlign: "right", flexShrink: 0, marginLeft: "16px" }}>
                  {s.value}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── How It Works ─────────────────────────────────────────────── */}
      <section style={{ padding: "80px 24px", background: "rgba(255,255,255,0.02)", borderTop: "1px solid rgba(255,255,255,0.05)" }}>
        <div style={{ maxWidth: "900px", margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: "56px" }}>
            <div style={{ fontSize: "12px", fontWeight: 700, color: "#f59e0b", letterSpacing: "0.1em", marginBottom: "12px" }}>
              THE PROCESS
            </div>
            <h2 style={{ fontSize: "clamp(28px, 4vw, 42px)", fontWeight: 900, marginBottom: "16px" }}>
              From Raw List to Funded Loans
            </h2>
            <p style={{ fontSize: "16px", color: "rgba(255,255,255,0.5)", maxWidth: "560px", margin: "0 auto" }}>
              We take your title company data and turn it into a precision strike list — not a spray-and-pray blast.
            </p>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
            <Step num="01" icon={<Database size={22} />} accent="#60a5fa"
              title="You Get the List from Your Title Company"
              desc="Ask your title rep for a list of homeowners in your territory with loan amounts, origination dates, and interest rates. Most title companies provide this for free or low cost. You share it with us."
            />
            <Step num="02" icon={<Search size={22} />} accent="#f59e0b"
              title="We Analyze Every Record in 1–2 Hours"
              desc="Our AI formula calculates current estimated home value, loan-to-value ratio, rate delta vs. today's rates, estimated monthly savings, and potential cash-out amount. We score every homeowner on a 1–10 refi opportunity scale."
            />
            <Step num="03" icon={<Filter size={22} />} accent="#34d399"
              title="We Isolate the Top 10% — Your Real Opportunities"
              desc="We strip out the 90% who wouldn't benefit from a refi right now. What's left is roughly 1,000 homeowners who would genuinely save money, lower their payment, or pull out significant equity. These are your real leads."
            />
            <Step num="04" icon={<MessageSquare size={22} />} accent="#a78bfa"
              title="We Enrich the List — Phone, Email, Address"
              desc="We run the qualified list through our data enrichment pipeline to append cell phone numbers, email addresses, and mailing addresses. Now you have full contact info for every warm prospect."
            />
            <Step num="05" icon={<Send size={22} />} accent="#f472b6"
              title="Personalized SMS + Email with Their Actual Numbers"
              desc="Every message includes their actual loan balance, estimated current rate, today's rate, and what their new payment could be. It's not generic — it says 'Based on your $387,000 loan at 7.1%, you could save $412/month.' That's what gets responses."
            />
            <Step num="06" icon={<Phone size={22} />} accent="#fb923c"
              title="Warm Leads Come to You — You Close Them"
              desc="Interested homeowners respond or opt in. We hand them off to you. You do what you do best — consult, qualify, and close. We handle all the marketing, outreach, and follow-up automation."
            />
          </div>
        </div>
      </section>

      {/* ── What We Build For You ─────────────────────────────────────── */}
      <section style={{ padding: "80px 24px" }}>
        <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: "56px" }}>
            <h2 style={{ fontSize: "clamp(28px, 4vw, 42px)", fontWeight: 900, marginBottom: "16px" }}>
              Your Complete Lead Generation Machine
            </h2>
            <p style={{ fontSize: "16px", color: "rgba(255,255,255,0.5)", maxWidth: "560px", margin: "0 auto" }}>
              We build everything. You focus on closing loans.
            </p>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "20px" }}>
            {[
              { icon: <Globe size={24} />, color: "#6366f1", title: "Your Personal Brand Website", desc: "A state-of-the-art, mobile-first mortgage broker website with your photo, credentials, testimonials, loan calculators, and multiple lead capture forms. Built to rank locally." },
              { icon: <Target size={24} />, color: "#f59e0b", title: "Targeted Landing Pages", desc: "Dedicated pages for refi, purchase, first-time buyers, VA loans, jumbo loans — each optimized for a specific audience and designed to convert." },
              { icon: <BarChart3 size={24} />, color: "#10b981", title: "Refi Opportunity Calculator", desc: "An interactive tool on your site where homeowners can enter their current loan info and instantly see their savings potential. Captures their info when they see the result." },
              { icon: <MessageSquare size={24} />, color: "#a78bfa", title: "SMS + Email Outreach Campaigns", desc: "Personalized outreach to your qualified list with their actual loan numbers. Automated follow-up sequences for non-responders. Opt-in compliance built in." },
              { icon: <Users size={24} />, color: "#f472b6", title: "AI Phone Agent for Inbound Calls", desc: "An AI agent answers your phone 24/7, qualifies callers, answers common questions, and books appointments directly to your calendar — even at 2am." },
              { icon: <FileText size={24} />, color: "#fb923c", title: "CRM + Pipeline Automation", desc: "Every lead gets logged, tagged, and followed up automatically. No leads fall through the cracks. You see your entire pipeline in one dashboard." },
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

      {/* ── Partnership Model ─────────────────────────────────────────── */}
      <section style={{ padding: "80px 24px", background: "rgba(245,158,11,0.04)", borderTop: "1px solid rgba(245,158,11,0.1)" }}>
        <div style={{ maxWidth: "900px", margin: "0 auto", textAlign: "center" }}>
          <div style={{ fontSize: "12px", fontWeight: 700, color: "#f59e0b", letterSpacing: "0.1em", marginBottom: "12px" }}>
            PARTNERSHIP MODEL
          </div>
          <h2 style={{ fontSize: "clamp(28px, 4vw, 42px)", fontWeight: 900, marginBottom: "20px" }}>
            We're Not a Vendor. We're Your Marketing Partner.
          </h2>
          <p style={{ fontSize: "16px", color: "rgba(255,255,255,0.6)", lineHeight: 1.7, marginBottom: "48px", maxWidth: "680px", margin: "0 auto 48px" }}>
            We invest our time, technology, and marketing expertise into your territory. In return, we work on a setup fee plus monthly retainer model — with optional performance-based arrangements for high-volume partners. We want you to win because when you win, we win.
          </p>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "20px", marginBottom: "48px" }}>
            {[
              { icon: "🏗️", title: "We Build Everything", desc: "Website, landing pages, calculators, outreach campaigns, AI agents — all done for you." },
              { icon: "📊", title: "We Analyze Your List", desc: "1–2 hour turnaround on any title company list. You get a scored, enriched, ready-to-contact file." },
              { icon: "📱", title: "We Run the Outreach", desc: "SMS, email, and follow-up sequences. Compliant, personalized, and automated." },
              { icon: "🤝", title: "You Close the Loans", desc: "Warm, qualified leads come to you. You do what you're great at — building relationships and closing." },
            ].map((item, i) => (
              <div key={i} style={{
                padding: "28px 20px", borderRadius: "16px",
                background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)",
                textAlign: "center",
              }}>
                <div style={{ fontSize: "36px", marginBottom: "12px" }}>{item.icon}</div>
                <h3 style={{ fontSize: "15px", fontWeight: 800, color: "#fff", marginBottom: "8px" }}>{item.title}</h3>
                <p style={{ fontSize: "12px", color: "rgba(255,255,255,0.5)", lineHeight: 1.6 }}>{item.desc}</p>
              </div>
            ))}
          </div>

          <div style={{
            background: "linear-gradient(135deg, rgba(245,158,11,0.12), rgba(239,68,68,0.08))",
            border: "1px solid rgba(245,158,11,0.25)",
            borderRadius: "20px", padding: "32px",
          }}>
            <div style={{ fontSize: "14px", fontWeight: 700, color: "#f59e0b", marginBottom: "12px" }}>💡 THE MATH</div>
            <p style={{ fontSize: "15px", color: "rgba(255,255,255,0.75)", lineHeight: 1.7 }}>
              If we send 1,000 personalized messages and get a 7% response rate, that's <strong style={{ color: "#fff" }}>70 warm leads</strong>. If you close 20% of those, that's <strong style={{ color: "#fff" }}>14 funded loans</strong>. At an average commission of $3,500 per loan, that's <strong style={{ color: "#f59e0b" }}>$49,000 in commissions</strong> from one list campaign. That's the math.
            </p>
          </div>
        </div>
      </section>

      {/* ── Why Better Business Partners ─────────────────────────────────────────────── */}
      <section style={{ padding: "80px 24px" }}>
        <div style={{ maxWidth: "1000px", margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: "48px" }}>
            <h2 style={{ fontSize: "clamp(26px, 4vw, 38px)", fontWeight: 900, marginBottom: "12px" }}>
              Why Mortgage Brokers Choose Better Business Partners
            </h2>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: "16px" }}>
            {[
              "We understand mortgage math — loan-to-value, rate deltas, cash-out scenarios",
              "We build the website AND run the marketing — one team, one relationship",
              "Every outreach message includes the homeowner's actual numbers — not generic copy",
              "AI phone agent answers your calls 24/7 so you never miss a lead",
              "You own all the source code after year 1 — no lock-in",
              "Transparent pricing: setup fee + monthly retainer, no hidden costs",
              "We specialize in high-ticket verticals — we know what it takes to generate $350K+ leads",
              "35% discount for nonprofit and government lending programs",
            ].map((item, i) => (
              <div key={i} style={{
                display: "flex", gap: "12px", alignItems: "flex-start",
                padding: "18px", borderRadius: "12px",
                background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.06)",
              }}>
                <CheckCircle size={16} style={{ color: "#10b981", flexShrink: 0, marginTop: "2px" }} />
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
            <div style={{ fontSize: "12px", fontWeight: 700, color: "#f59e0b", letterSpacing: "0.1em", marginBottom: "16px" }}>
              READY TO DOMINATE YOUR TERRITORY?
            </div>
            <h2 style={{ fontSize: "clamp(28px, 4vw, 40px)", fontWeight: 900, marginBottom: "20px", lineHeight: 1.2 }}>
              Let's Build Your<br />Mortgage Lead Machine
            </h2>
            <p style={{ fontSize: "15px", color: "rgba(255,255,255,0.6)", lineHeight: 1.7, marginBottom: "32px" }}>
              Tell us your territory and monthly volume. We'll show you exactly what's possible with your title company data and our AI scoring system.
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
                  <div style={{ color: "#f59e0b" }}>{c.icon}</div>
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
            <LeadForm title="Get Your Free Territory Analysis" />
          </div>
        </div>
      </section>
    </div>
  );
}
