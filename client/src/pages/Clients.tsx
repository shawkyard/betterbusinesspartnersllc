/**
 * Our Work — Client Portfolio Showcase
 * Clean card grid with real static screenshots for live sites.
 * Pricing: $395/mo · $0 setup fee · 12-month initial agreement (canonical offer, May 2026)
 */
import { useState } from "react";
import { Link } from "wouter";
import { ExternalLink, ArrowRight, Globe, CheckCircle, Clock } from "lucide-react";

interface ClientCard {
  id: string;
  name: string;
  tagline: string;
  description: string;
  url: string;
  siteType: string;
  status: "Live" | "In Development";
  accent: string;
  screenshot?: string;
}

const LIVE_SITES: ClientCard[] = [
  {
    id: "cs-001",
    name: "Spartan Funding",
    tagline: "Fast capital for businesses that mean business.",
    description: "High-converting business funding site with multi-step application, funding calculator, and trust architecture built for merchant cash advance.",
    url: "https://spartanfunding.betterbusinesspartnersllc.com",
    siteType: "Finance Lead Generation",
    status: "Live",
    accent: "#EF4444",
    screenshot: "/manus-storage/live-spartan_e2db0920.png",
  },
  {
    id: "cs-002",
    name: "Cornerstone Regenerative",
    tagline: "Regenerative medicine consultations for real people.",
    description: "Trust-first regenerative medicine site with 7-step patient journey, educational dinner model, and soft-sell consultation booking flow.",
    url: "https://cornerstone.hawktech.agency",
    siteType: "Healthcare Consultation",
    status: "Live",
    accent: "#00ACC1",
    screenshot: "/manus-storage/live-cornerstone_3c9c1ad0.png",
  },
  {
    id: "cs-003",
    name: "Tom Hawkyard",
    tagline: "Real estate expertise. Personal service.",
    description: "Premium real estate agent site with property showcase, buyer/seller resources, and lead capture built for high-intent local search traffic.",
    url: "https://tomhawkyard.hawktech.agency",
    siteType: "Real Estate Lead Site",
    status: "Live",
    accent: "#D4AF37",
    screenshot: "/manus-storage/live-tomhawkyard_878df57d.png",
  },
  {
    id: "cs-004",
    name: "GPS365",
    tagline: "Real-time GPS tracking. Every asset. Every day.",
    description: "SaaS lead generation site with live map demo, ROI calculator, 3-tier pricing, and free trial capture for fleet operators.",
    url: "https://gps365.hawktech.agency",
    siteType: "SaaS Lead Site",
    status: "Live",
    accent: "#22C55E",
    screenshot: "/manus-storage/gps365-new_41e65325.png",
  },
  {
    id: "cs-005",
    name: "Raidius IT Solutions",
    tagline: "Managed IT services that scale with your business.",
    description: "High-converting managed IT services site with trust architecture, service showcase, and multi-step lead capture targeting SMBs.",
    url: "https://raidius-it.hawktech.agency",
    siteType: "Managed IT Lead Site",
    status: "Live",
    accent: "#3B82F6",
    screenshot: "/manus-storage/raidius-new_5648ea96.png",
  },
  {
    id: "cs-006",
    name: "PLR Kingdom",
    tagline: "Private label rights. Ready to sell. Ready to scale.",
    description: "PLR content and licensing platform showcasing digital product libraries, licensing options, and reseller opportunities for entrepreneurs.",
    url: "https://plr.hawktech.agency",
    siteType: "Digital Product & Licensing",
    status: "Live",
    accent: "#F59E0B",
    screenshot: "/manus-storage/live-plr_72ae2417.png",
  },
];

const DEV_SITES: ClientCard[] = [
  {
    id: "cs-007",
    name: "Engman Mortgage",
    tagline: "Home loans made simple. Rates you can trust.",
    description: "High-converting mortgage lead generation site capturing purchase and refinance leads, showcasing loan programs, and building trust with first-time homebuyers.",
    url: "#",
    siteType: "Mortgage Lead Generation",
    status: "In Development",
    accent: "#0EA5E9",
  },
  {
    id: "cs-008",
    name: "Loyalty Intelligence Engine",
    tagline: "Stop losing customers. Start keeping them.",
    description: "Analytics and consulting platform for retail loyalty programs with interactive ROI calculator, benchmarking quiz, and free audit lead capture.",
    url: "#",
    siteType: "Consulting Platform",
    status: "In Development",
    accent: "#EC4899",
  },
  {
    id: "cs-009",
    name: "Tomahawk Yard",
    tagline: "Outdoor living spaces built to last.",
    description: "Bold landscaping and yard services site with lead capture forms, project gallery, and mobile-first responsive layout.",
    url: "#",
    siteType: "Contractor Lead Site",
    status: "In Development",
    accent: "#F97316",
  },
  {
    id: "cs-010",
    name: "Mutina",
    tagline: "Premium tile and surface design for modern spaces.",
    description: "High-end tile and surface design brand site with visual product showcase, project gallery, and trade professional portal.",
    url: "#",
    siteType: "Brand & Lead Site",
    status: "In Development",
    accent: "#A78BFA",
  },
  {
    id: "cs-011",
    name: "Steinberg Residences",
    tagline: "Luxury residential properties. Curated living.",
    description: "Premium real estate site with luxury property showcase, virtual tour integration, buyer and investor inquiry capture, and market insights.",
    url: "#",
    siteType: "Real Estate Lead Site",
    status: "In Development",
    accent: "#D4AF37",
  },
  {
    id: "cs-012",
    name: "Personal Lake",
    tagline: "Your private lake retreat. Designed for you.",
    description: "Premium lakefront property and retreat experience site with visual showcase, availability calendar, private booking inquiry, and luxury amenity highlights.",
    url: "#",
    siteType: "Luxury Property & Booking",
    status: "In Development",
    accent: "#0EA5E9",
  },
];

function SiteCard({ card, clickable }: { card: ClientCard; clickable?: boolean }) {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        borderRadius: "16px",
        overflow: "hidden",
        border: hovered ? `1px solid ${card.accent}60` : "1px solid rgba(255,255,255,0.08)",
        background: "#0d0d1a",
        transition: "all 0.25s ease",
        transform: hovered ? "translateY(-4px)" : "none",
        boxShadow: hovered
          ? `0 20px 50px rgba(0,0,0,0.5), 0 0 0 1px ${card.accent}30`
          : "0 4px 20px rgba(0,0,0,0.3)",
        cursor: clickable ? "pointer" : "default",
      }}
    >
      {/* Thumbnail */}
      <div style={{ position: "relative", aspectRatio: "16/9", overflow: "hidden", background: "#111" }}>
        {card.screenshot ? (
          <img
            src={card.screenshot}
            alt={card.name}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              objectPosition: "top",
              transition: "transform 0.4s ease",
              transform: hovered ? "scale(1.04)" : "scale(1)",
            }}
          />
        ) : (
          <div style={{
            width: "100%",
            height: "100%",
            background: `linear-gradient(135deg, #0d0d1a 0%, ${card.accent}15 100%)`,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: "12px",
          }}>
            <div style={{
              width: "56px",
              height: "56px",
              borderRadius: "50%",
              background: `${card.accent}20`,
              border: `2px solid ${card.accent}40`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}>
              <Globe size={24} color={card.accent} />
            </div>
            <div style={{
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              fontSize: "12px",
              color: "rgba(255,255,255,0.4)",
              fontWeight: 600,
              letterSpacing: "0.08em",
              textTransform: "uppercase",
            }}>Preview Coming Soon</div>
          </div>
        )}
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg, transparent 50%, rgba(0,0,0,0.7) 100%)" }} />
        {/* Status badge */}
        <div style={{
          position: "absolute",
          top: "10px",
          right: "10px",
          display: "flex",
          alignItems: "center",
          gap: "5px",
          padding: "4px 10px",
          background: "rgba(0,0,0,0.7)",
          backdropFilter: "blur(8px)",
          borderRadius: "100px",
          border: `1px solid ${card.status === "Live" ? "#22C55E40" : "#F59E0B40"}`,
        }}>
          {card.status === "Live"
            ? <CheckCircle size={10} color="#22C55E" />
            : <Clock size={10} color="#F59E0B" />
          }
          <span style={{
            fontFamily: "'Plus Jakarta Sans', sans-serif",
            fontWeight: 700,
            fontSize: "10px",
            color: card.status === "Live" ? "#22C55E" : "#F59E0B",
            letterSpacing: "0.05em",
          }}>{card.status}</span>
        </div>
        {/* Site type badge */}
        <div style={{
          position: "absolute",
          bottom: "10px",
          left: "10px",
          padding: "3px 8px",
          background: `${card.accent}25`,
          border: `1px solid ${card.accent}50`,
          borderRadius: "6px",
          fontFamily: "'Plus Jakarta Sans', sans-serif",
          fontSize: "10px",
          fontWeight: 700,
          color: card.accent,
          letterSpacing: "0.04em",
        }}>{card.siteType}</div>
      </div>

      {/* Card body */}
      <div style={{ padding: "16px 18px 18px" }}>
        <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 800, fontSize: "15px", color: "white", marginBottom: "4px" }}>{card.name}</div>
        <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: "12px", color: card.accent, fontWeight: 600, marginBottom: "8px" }}>{card.tagline}</div>
        <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: "12px", color: "rgba(255,255,255,0.5)", lineHeight: 1.6, marginBottom: "14px" }}>{card.description}</div>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", borderTop: "1px solid rgba(255,255,255,0.07)", paddingTop: "12px" }}>
          <div>
            <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: "11px", color: "rgba(255,255,255,0.4)", marginBottom: "2px" }}>Full-Service Build</div>
            <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 800, fontSize: "14px", color: "white" }}>
              <span style={{ color: "#F97316" }}>$395</span>
              <span style={{ color: "rgba(255,255,255,0.5)", fontWeight: 500, fontSize: "12px" }}>/mo · </span>
              <span style={{ color: "#F97316" }}>$0</span>
              <span style={{ color: "rgba(255,255,255,0.5)", fontWeight: 500, fontSize: "12px" }}> setup</span>
            </div>
          </div>
          {card.status === "Live" ? (
            <div style={{
              display: "flex",
              alignItems: "center",
              gap: "5px",
              padding: "7px 14px",
              background: `${card.accent}20`,
              border: `1px solid ${card.accent}50`,
              borderRadius: "8px",
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              fontWeight: 700,
              fontSize: "12px",
              color: card.accent,
            }}>
              View Live <ExternalLink size={11} />
            </div>
          ) : (
            <div style={{
              padding: "7px 14px",
              background: "rgba(255,255,255,0.05)",
              border: "1px solid rgba(255,255,255,0.1)",
              borderRadius: "8px",
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              fontWeight: 600,
              fontSize: "12px",
              color: "rgba(255,255,255,0.35)",
            }}>In Progress</div>
          )}
        </div>
      </div>
    </div>
  );
}

export default function Clients() {
  return (
    <div style={{ background: "#080810", minHeight: "100vh" }}>
      {/* HERO */}
      <section style={{
        padding: "100px 24px 60px",
        background: "linear-gradient(180deg, #0d0d1f 0%, #080810 100%)",
        position: "relative",
        overflow: "hidden",
      }}>
        <div style={{
          position: "absolute", top: "-80px", left: "50%", transform: "translateX(-50%)",
          width: "700px", height: "400px",
          background: "radial-gradient(ellipse, rgba(249,115,22,0.1) 0%, transparent 70%)",
          pointerEvents: "none",
        }} />
        <div style={{ maxWidth: "1200px", margin: "0 auto", textAlign: "center", position: "relative" }}>
          <div style={{
            display: "inline-flex", alignItems: "center", gap: "8px",
            background: "rgba(249,115,22,0.1)", border: "1px solid rgba(249,115,22,0.25)",
            borderRadius: "100px", padding: "6px 16px", marginBottom: "20px",
          }}>
            <span style={{ width: "7px", height: "7px", background: "#22C55E", borderRadius: "50%", animation: "pulse 2s infinite" }} />
            <span style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 600, fontSize: "13px", color: "#F97316" }}>
              6 Sites Live & Running — More Launching Weekly
            </span>
          </div>
          <h1 style={{
            fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 800,
            fontSize: "clamp(36px, 5vw, 58px)", lineHeight: 1.1,
            letterSpacing: "-0.03em", color: "white", margin: "0 0 16px",
          }}>
            Real Sites. Real Results.<br />
            <span style={{
              background: "linear-gradient(135deg, #F97316, #fb923c)",
              WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text",
            }}>Built to Make You Money.</span>
          </h1>
          <p style={{
            fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: "18px",
            color: "rgba(255,255,255,0.6)", lineHeight: 1.7, margin: "0 auto 32px", maxWidth: "560px",
          }}>
            Every site below is a full-service AI-powered sales system — built, trained, and handed to you. Pick any style. We build everything.
          </p>
          <div style={{ display: "flex", justifyContent: "center", gap: "40px", flexWrap: "wrap", marginBottom: "40px" }}>
            {[
              { value: "6", label: "Live & Running" },
              { value: "12+", label: "Sites in Pipeline" },
              { value: "$395", label: "Monthly — All Sites" },
              { value: "$0", label: "Setup Fee" },
            ].map(stat => (
              <div key={stat.label} style={{ textAlign: "center" }}>
                <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 800, fontSize: "32px", color: "#F97316", lineHeight: 1 }}>{stat.value}</div>
                <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: "13px", color: "rgba(255,255,255,0.5)", fontWeight: 500, marginTop: "4px" }}>{stat.label}</div>
              </div>
            ))}
          </div>
          <Link href="/pricing">
            <button style={{
              padding: "14px 32px", borderRadius: "12px",
              background: "linear-gradient(135deg, #F97316, #ea580c)", border: "none", cursor: "pointer",
              fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: "16px", color: "white",
              boxShadow: "0 6px 25px rgba(249,115,22,0.4)", display: "inline-flex", alignItems: "center", gap: "8px",
            }}>
              Order Full-Service Website <ArrowRight size={16} />
            </button>
          </Link>
        </div>
      </section>

      {/* LIVE SITES */}
      <section style={{ padding: "60px 24px", maxWidth: "1200px", margin: "0 auto" }}>
        <div style={{ marginBottom: "32px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "8px" }}>
            <div style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#22C55E", boxShadow: "0 0 8px #22C55E" }} />
            <span style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: "12px", color: "#22C55E", letterSpacing: "0.1em", textTransform: "uppercase" }}>Live & Running</span>
          </div>
          <h2 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 800, fontSize: "clamp(24px, 3vw, 36px)", color: "white", margin: 0 }}>Sites We Have Built</h2>
          <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: "15px", color: "rgba(255,255,255,0.5)", marginTop: "8px" }}>
            Click any card to visit the live site. Every one is a full-service AI sales system.
          </p>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "20px" }} className="clients-grid">
          {LIVE_SITES.map(card => (
            <a key={card.id} href={card.url} target="_blank" rel="noopener noreferrer" style={{ textDecoration: "none" }}>
              <SiteCard card={card} clickable />
            </a>
          ))}
        </div>
      </section>

      {/* IN DEVELOPMENT */}
      <section style={{ padding: "0 24px 60px", maxWidth: "1200px", margin: "0 auto" }}>
        <div style={{ marginBottom: "32px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "8px" }}>
            <div style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#F59E0B" }} />
            <span style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: "12px", color: "#F59E0B", letterSpacing: "0.1em", textTransform: "uppercase" }}>In Development</span>
          </div>
          <h2 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 800, fontSize: "clamp(24px, 3vw, 36px)", color: "white", margin: 0 }}>Coming Soon</h2>
          <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: "15px", color: "rgba(255,255,255,0.5)", marginTop: "8px" }}>
            These sites are currently being built. Previews will be live soon.
          </p>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "20px" }} className="clients-grid">
          {DEV_SITES.map(card => (
            <SiteCard key={card.id} card={card} />
          ))}
        </div>
      </section>

      {/* BOTTOM CTA */}
      <section style={{ padding: "80px 24px", background: "linear-gradient(180deg, #080810 0%, #0d0d1f 100%)", textAlign: "center" }}>
        <div style={{ maxWidth: "640px", margin: "0 auto" }}>
          <h2 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 800, fontSize: "clamp(28px, 4vw, 44px)", color: "white", margin: "0 0 16px", lineHeight: 1.15 }}>
            Ready to Join the List?
          </h2>
          <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: "17px", color: "rgba(255,255,255,0.6)", lineHeight: 1.7, margin: "0 0 32px" }}>
Right now, every full-service AI website is <strong style={{ color: "white" }}>$395/month · $0 setup fee · 12-month initial agreement</strong>. We build everything for you.
          </p>
          <div style={{ display: "flex", gap: "12px", justifyContent: "center", flexWrap: "wrap" }}>
            <Link href="/pricing">
              <button style={{
                padding: "14px 32px", borderRadius: "12px",
                background: "linear-gradient(135deg, #F97316, #ea580c)", border: "none", cursor: "pointer",
                fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: "16px", color: "white",
                boxShadow: "0 6px 25px rgba(249,115,22,0.4)", display: "inline-flex", alignItems: "center", gap: "8px",
              }}>
                Order Full-Service Website <ArrowRight size={16} />
              </button>
            </Link>
            <a href="tel:+18016248688" style={{ textDecoration: "none" }}>
              <button style={{
                padding: "14px 32px", borderRadius: "12px",
                background: "transparent", border: "1px solid rgba(255,255,255,0.2)",
                cursor: "pointer", fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontWeight: 700, fontSize: "16px", color: "white",
              }}>
                Call 801-624-8688
              </button>
            </a>
          </div>
          <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: "13px", color: "rgba(255,255,255,0.35)", marginTop: "20px" }}>
            Pay upfront for the year — $2,388 total, setup fee waived, 2 months free.
          </p>
        </div>
      </section>

      <style>{`
        @keyframes pulse { 0%, 100% { opacity: 1; transform: scale(1); } 50% { opacity: 0.6; transform: scale(1.3); } }
        @media (max-width: 900px) { .clients-grid { grid-template-columns: repeat(2, 1fr) !important; } }
        @media (max-width: 600px) { .clients-grid { grid-template-columns: 1fr !important; } }
      `}</style>
    </div>
  );
}
