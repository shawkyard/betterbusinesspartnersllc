/**
 * ServicesHub — betterbusinesspartnersllc.com
 * GPS365-inspired: bold headline, service grid, feature lists, dark CTA
 */

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { Link } from "wouter";
import { CheckCircle, ArrowRight } from "lucide-react";

const SERVICES = [
  {
    slug: "ai-websites",
    icon: "🌐",
    title: "AI Websites",
    color: "#2563EB",
    bg: "#EFF6FF",
    tagline: "Beautiful, fast, conversion-optimized websites",
    desc: "We build websites that don't just look great — they actively capture leads, answer questions, and book appointments 24/7.",
    features: ["AI chatbot built-in", "Lead capture forms", "Mobile-first design", "SEO optimized", "Fast load times", "Analytics dashboard"],
    startingAt: "$495 setup",
  },
  {
    slug: "ai-chatbots",
    icon: "🤖",
    title: "AI Chatbots",
    color: "#16A34A",
    bg: "#F0FDF4",
    tagline: "24/7 lead capture & customer support",
    desc: "AI chatbots that qualify leads, answer questions, and book appointments — even when you're asleep. Trained on your business.",
    features: ["Trained on your business", "Lead qualification", "Appointment booking", "CRM integration", "Multi-language support", "Handoff to human"],
    startingAt: "$497 setup",
  },
  {
    slug: "ai-phone-agents",
    icon: "📞",
    title: "AI Phone Agents",
    color: "#D97706",
    bg: "#FFFBEB",
    tagline: "Outbound & inbound calling automation",
    desc: "AI phone agents that make outbound calls, follow up on leads, and handle inbound inquiries — at scale, 24/7, without a sales team.",
    features: ["Outbound lead calling", "Inbound call handling", "Appointment booking", "Lead qualification", "Call recording & transcripts", "CRM sync"],
    startingAt: "$1,497 setup",
  },
  {
    slug: "lead-generation",
    icon: "🎯",
    title: "Lead Generation",
    color: "#F97316",
    bg: "#FFF7ED",
    tagline: "LinkedIn, email & outbound campaigns",
    desc: "AI-powered outbound campaigns on LinkedIn and email that find your ideal customers, start conversations, and book discovery calls.",
    features: ["LinkedIn outbound", "Email campaigns", "Lead scoring", "Personalized messaging", "CRM integration", "Weekly reporting"],
    startingAt: "$797/month",
  },
  {
    slug: "automation",
    icon: "⚡",
    title: "Automation",
    color: "#7C3AED",
    bg: "#FAF5FF",
    tagline: "CRM, scheduling & workflow automation",
    desc: "Connect your tools and automate repetitive tasks — from CRM updates to appointment reminders to follow-up sequences.",
    features: ["CRM automation", "Appointment reminders", "Follow-up sequences", "Review requests", "Reporting automation", "Zapier/Make integration"],
    startingAt: "$697 setup",
  },
  {
    slug: "web-apps",
    icon: "📱",
    title: "Web Apps",
    color: "#DB2777",
    bg: "#FDF2F8",
    tagline: "Custom portals, dashboards & tools",
    desc: "Custom web applications built for your specific workflow — client portals, internal dashboards, booking systems, and more.",
    features: ["Custom development", "Client portals", "Admin dashboards", "API integrations", "Mobile responsive", "Full source code"],
    startingAt: "$495 setup",
  },
  {
    slug: "ai-agents-service",
    icon: "🧠",
    title: "AI Agents",
    color: "#0891B2",
    bg: "#F0F9FF",
    tagline: "Full AI automation stack",
    desc: "The complete package — website, agents, lead systems, and data all working together. Your business runs while you sleep.",
    features: ["Phone + email + LinkedIn agents", "Lead extraction", "CRM automation", "Social media automation", "Analytics reports", "Dedicated account manager"],
    startingAt: "$2,497/month",
  },
];

const STATS = [
  { value: "48hrs", label: "Average build time" },
  { value: "1,200+", label: "Sites delivered" },
  { value: "7", label: "Core services" },
  { value: "24/7", label: "AI always working" },
];

export default function ServicesHub() {
  return (
    <div style={{ background: "#f8f7f4", minHeight: "100vh" }}>
      {/* ── HERO ─────────────────────────────────────────────────────────────── */}
      <section style={{ background: "white", padding: "5rem 1.5rem 4rem", borderBottom: "1px solid #E5E7EB", textAlign: "center" }}>
        <div style={{ maxWidth: 700, margin: "0 auto" }}>
          <div style={{ display: "inline-flex", alignItems: "center", gap: "8px", background: "#FFF7ED", border: "1px solid #FED7AA", borderRadius: "100px", padding: "6px 14px", marginBottom: "1.5rem" }}>
            <span style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: "13px", color: "#F97316" }}>Everything you need to grow</span>
          </div>
          <h1 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 900, fontSize: "clamp(2.25rem, 4.5vw, 3.5rem)", lineHeight: 1.08, letterSpacing: "-0.03em", color: "#111827", margin: "0 0 1.25rem" }}>
            SERVICES THAT <span style={{ color: "#F97316", fontStyle: "italic" }}>ACTUALLY MATTER</span>
          </h1>
          <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: "1.125rem", color: "#6B7280", lineHeight: 1.7, maxWidth: 520, margin: "0 auto" }}>
            Built for business owners, not software engineers. Every service is designed to save you money and make you money.
          </p>
        </div>
      </section>

      {/* ── STAT BAR ─────────────────────────────────────────────────────────── */}
      <div style={{ background: "white", borderBottom: "1px solid #E5E7EB", padding: "2rem 1.5rem" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "1rem", textAlign: "center" }}>
          {STATS.map(stat => (
            <div key={stat.label} style={{ padding: "0.5rem" }}>
              <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 900, fontSize: "clamp(1.75rem, 3vw, 2.5rem)", color: "#F97316", letterSpacing: "-0.03em", margin: 0 }}>{stat.value}</p>
              <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: "13px", color: "#6B7280", fontWeight: 500, marginTop: "4px" }}>{stat.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* ── SERVICE GRID ─────────────────────────────────────────────────────── */}
      <section style={{ background: "#f8f7f4", padding: "5rem 1.5rem" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "1.5rem" }} className="grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map(svc => (
              <div key={svc.slug} style={{ background: "white", borderRadius: "1.25rem", border: "1.5px solid #E5E7EB", overflow: "hidden", transition: "all 0.2s ease" }}
                onMouseEnter={e => { (e.currentTarget as HTMLElement).style.borderColor = svc.color; (e.currentTarget as HTMLElement).style.boxShadow = `0 8px 32px ${svc.color}18`; (e.currentTarget as HTMLElement).style.transform = "translateY(-4px)"; }}
                onMouseLeave={e => { (e.currentTarget as HTMLElement).style.borderColor = "#E5E7EB"; (e.currentTarget as HTMLElement).style.boxShadow = "none"; (e.currentTarget as HTMLElement).style.transform = "none"; }}>
                <div style={{ height: "4px", background: svc.color }} />
                <div style={{ padding: "1.75rem" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "1rem" }}>
                    <div style={{ width: "2.75rem", height: "2.75rem", background: svc.bg, borderRadius: "0.75rem", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "20px" }}>
                      {svc.icon}
                    </div>
                    <div>
                      <h3 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 800, fontSize: "1.0625rem", color: "#111827", margin: 0 }}>{svc.title}</h3>
                      <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: "12px", color: svc.color, margin: 0 }}>from {svc.startingAt}</p>
                    </div>
                  </div>
                  <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: "13px", color: "#6B7280", lineHeight: 1.6, marginBottom: "1rem" }}>{svc.desc}</p>
                  <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem", marginBottom: "1.25rem" }}>
                    {svc.features.map((f, i) => (
                      <div key={i} style={{ display: "flex", alignItems: "center", gap: "7px" }}>
                        <CheckCircle size={13} color="#22C55E" />
                        <span style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: "13px", color: "#374151" }}>{f}</span>
                      </div>
                    ))}
                  </div>
                  <Link href="/build">
                    <button style={{ width: "100%", background: "transparent", color: svc.color, border: `2px solid ${svc.color}`, borderRadius: "2rem", padding: "10px 18px", fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: "13px", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: "6px", transition: "all 0.15s ease" }}
                      onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = svc.color; (e.currentTarget as HTMLElement).style.color = "white"; }}
                      onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = "transparent"; (e.currentTarget as HTMLElement).style.color = svc.color; }}>
                      Get Started <ArrowRight size={13} />
                    </button>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── DARK CTA ─────────────────────────────────────────────────────────── */}
      <section style={{ background: "#111827", padding: "5rem 1.5rem", textAlign: "center" }}>
        <div style={{ maxWidth: 700, margin: "0 auto" }}>
          <h2 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 900, fontSize: "clamp(2rem, 4vw, 3rem)", color: "white", letterSpacing: "-0.025em", lineHeight: 1.1, marginBottom: "1rem" }}>
            NOT SURE WHERE <span style={{ color: "#F97316", fontStyle: "italic" }}>TO START?</span>
          </h2>
          <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: "1.125rem", color: "rgba(255,255,255,0.7)", marginBottom: "2.5rem" }}>
            Tell us about your business and we'll recommend the right combination of services.
          </p>
          <div style={{ display: "flex", gap: "1rem", justifyContent: "center", flexWrap: "wrap" }}>
            <Link href="/build">
              <button style={{ background: "#F97316", color: "white", border: "none", borderRadius: "2rem", padding: "16px 32px", fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 800, fontSize: "16px", cursor: "pointer", display: "flex", alignItems: "center", gap: "8px", boxShadow: "0 6px 24px rgba(249,115,22,0.4)", transition: "all 0.15s ease" }}
                onMouseEnter={e => { (e.currentTarget as HTMLElement).style.transform = "translateY(-2px)"; }}
                onMouseLeave={e => { (e.currentTarget as HTMLElement).style.transform = "none"; }}>
                See What We Build <ArrowRight size={16} />
              </button>
            </Link>
            <Link href="/contact">
              <button style={{ background: "transparent", color: "white", border: "2px solid rgba(255,255,255,0.3)", borderRadius: "2rem", padding: "16px 32px", fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: "16px", cursor: "pointer", transition: "all 0.15s ease" }}
                onMouseEnter={e => { (e.currentTarget as HTMLElement).style.borderColor = "white"; }}
                onMouseLeave={e => { (e.currentTarget as HTMLElement).style.borderColor = "rgba(255,255,255,0.3)"; }}>
                Talk to Our Team
              </button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
