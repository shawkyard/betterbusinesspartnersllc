/**
 * IndustriesHub — betterbusinesspartnersllc.com
 * GPS365-inspired: white bg, bold headline, industry grid with hover, dark CTA
 */

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { Link } from "wouter";
import { ArrowRight, ChevronRight } from "lucide-react";

const INDUSTRIES = [
  { label: "Software & SaaS", slug: "software", icon: "💻", color: "#2563EB", desc: "AI agents for SaaS growth, demo booking & churn prevention" },
  { label: "Healthcare", slug: "healthcare", icon: "🏥", color: "#16A34A", desc: "Patient acquisition, appointment booking & no-show reduction" },
  { label: "Real Estate", slug: "real-estate", icon: "🏠", color: "#D97706", desc: "Instant lead response, showing booking & long-term nurture" },
  { label: "Legal", slug: "legal", icon: "⚖️", color: "#7C3AED", desc: "24/7 intake, case qualification & consultation booking" },
  { label: "Finance", slug: "finance", icon: "📈", color: "#0EA5E9", desc: "Prospect qualification, discovery calls & AUM growth" },
  { label: "Construction", slug: "construction", icon: "🏗️", color: "#F97316", desc: "Estimate booking, bid follow-up & review generation" },
  { label: "Automotive", slug: "automotive", icon: "🚗", color: "#EF4444", desc: "Test drive booking, trade-in qualification & service reminders" },
  { label: "Restaurants", slug: "restaurants", icon: "🍽️", color: "#F59E0B", desc: "Reservations, loyalty campaigns & review automation" },
  { label: "Home Services", slug: "home-services", icon: "🔧", color: "#22C55E", desc: "Emergency lead capture, job booking & 5-star reviews" },
  { label: "Insurance", slug: "insurance", icon: "🛡️", color: "#0891B2", desc: "Instant quotes, renewal automation & cross-sell campaigns" },
  { label: "Dental", slug: "dental", icon: "🦷", color: "#06B6D4", desc: "New patient acquisition, recall & no-show reduction" },
  { label: "Fitness & Gyms", slug: "fitness", icon: "💪", color: "#65A30D", desc: "Trial conversion, member retention & PT upsell" },
  { label: "Education", slug: "education", icon: "🎓", color: "#9333EA", desc: "Enrollment automation, dropout prevention & student support" },
  { label: "Retail", slug: "retail", icon: "🛍️", color: "#DB2777", desc: "Cart recovery, loyalty programs & repeat purchase automation" },
  { label: "Logistics", slug: "logistics", icon: "🚚", color: "#EA580C", desc: "Freight quotes, load booking & tracking automation" },
  { label: "Manufacturing", slug: "manufacturing", icon: "🏭", color: "#475569", desc: "RFQ capture, trade show follow-up & distributor qualification" },
  { label: "Hospitality", slug: "hospitality", icon: "🏨", color: "#B45309", desc: "Direct bookings, room upsell & guest loyalty automation" },
  { label: "Nonprofits", slug: "nonprofits", icon: "❤️", color: "#E11D48", desc: "Donor conversion, volunteer recruitment & retention" },
  { label: "Marketing Agencies", slug: "marketing-agencies", icon: "📣", color: "#6D28D9", desc: "Client acquisition, reporting automation & scale" },
  { label: "E-commerce", slug: "ecommerce", icon: "🛒", color: "#F43F5E", desc: "Cart recovery, LTV optimization & loyalty automation" },
];

export default function IndustriesHub() {
  return (
    <div style={{ background: "#f8f7f4", minHeight: "100vh" }}>
      {/* ── HERO ─────────────────────────────────────────────────────────────── */}
      <section style={{ background: "white", padding: "5rem 1.5rem 4rem", borderBottom: "1px solid #E5E7EB", textAlign: "center" }}>
        <div style={{ maxWidth: 700, margin: "0 auto" }}>
          <div style={{ display: "inline-flex", alignItems: "center", gap: "8px", background: "#FFF7ED", border: "1px solid #FED7AA", borderRadius: "100px", padding: "6px 14px", marginBottom: "1.5rem" }}>
            <span style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: "13px", color: "#F97316" }}>20 industries served</span>
          </div>
          <h1 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 900, fontSize: "clamp(2.25rem, 4.5vw, 3.5rem)", lineHeight: 1.08, letterSpacing: "-0.03em", color: "#111827", margin: "0 0 1.25rem" }}>
            AI BUILT FOR <span style={{ color: "#F97316", fontStyle: "italic" }}>YOUR INDUSTRY</span>
          </h1>
          <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: "1.125rem", color: "#6B7280", lineHeight: 1.7, maxWidth: 520, margin: "0 auto" }}>
            We don't build generic websites. We build industry-specific AI systems that understand your customers, your sales cycle, and your growth goals.
          </p>
        </div>
      </section>

      {/* ── INDUSTRIES GRID ──────────────────────────────────────────────────── */}
      <section style={{ background: "#f8f7f4", padding: "5rem 1.5rem" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "1rem" }} className="grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
            {INDUSTRIES.map(ind => (
              <Link key={ind.slug} href={`/industries/${ind.slug}`} style={{ textDecoration: "none" }}>
                <div style={{ background: "white", borderRadius: "1rem", padding: "1.5rem", border: "1.5px solid #E5E7EB", cursor: "pointer", transition: "all 0.2s ease", height: "100%" }}
                  onMouseEnter={e => { (e.currentTarget as HTMLElement).style.borderColor = ind.color; (e.currentTarget as HTMLElement).style.boxShadow = `0 8px 24px ${ind.color}18`; (e.currentTarget as HTMLElement).style.transform = "translateY(-3px)"; }}
                  onMouseLeave={e => { (e.currentTarget as HTMLElement).style.borderColor = "#E5E7EB"; (e.currentTarget as HTMLElement).style.boxShadow = "none"; (e.currentTarget as HTMLElement).style.transform = "none"; }}>
                  <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: "0.75rem" }}>
                    <div style={{ fontSize: "28px" }}>{ind.icon}</div>
                    <ChevronRight size={16} color={ind.color} />
                  </div>
                  <h3 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 800, fontSize: "14px", color: "#111827", marginBottom: "4px" }}>{ind.label}</h3>
                  <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: "12.5px", color: "#6B7280", lineHeight: 1.55 }}>{ind.desc}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── DARK CTA ─────────────────────────────────────────────────────────── */}
      <section style={{ background: "#111827", padding: "5rem 1.5rem", textAlign: "center" }}>
        <div style={{ maxWidth: 700, margin: "0 auto" }}>
          <h2 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 900, fontSize: "clamp(2rem, 4vw, 3rem)", color: "white", letterSpacing: "-0.025em", lineHeight: 1.1, marginBottom: "1rem" }}>
            DON'T SEE YOUR <span style={{ color: "#F97316", fontStyle: "italic" }}>INDUSTRY?</span>
          </h2>
          <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: "1.125rem", color: "rgba(255,255,255,0.7)", marginBottom: "2.5rem" }}>
            We build custom AI solutions for any business. Tell us what you need.
          </p>
          <Link href="/contact">
            <button style={{ background: "#F97316", color: "white", border: "none", borderRadius: "2rem", padding: "16px 32px", fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 800, fontSize: "16px", cursor: "pointer", display: "inline-flex", alignItems: "center", gap: "8px", boxShadow: "0 6px 24px rgba(249,115,22,0.4)", transition: "all 0.15s ease" }}
              onMouseEnter={e => { (e.currentTarget as HTMLElement).style.transform = "translateY(-2px)"; }}
              onMouseLeave={e => { (e.currentTarget as HTMLElement).style.transform = "none"; }}>
              Talk to Us <ArrowRight size={16} />
            </button>
          </Link>
        </div>
      </section>
    </div>
  );
}
