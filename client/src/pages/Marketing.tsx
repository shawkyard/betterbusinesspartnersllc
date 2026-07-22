/* ============================================================
   Marketing Collateral — Product page, Notion-inspired
   Logos, brand guides, social graphics, print, flyers.
   Accent: green #16A34A. Headlines: #111827.
   ============================================================ */
import { Link } from "wouter";
import { Megaphone } from "lucide-react";

const SERVICES = [
  { emoji: "✏️", name: "Logo Design", desc: "A professional logo that represents your brand — delivered in all formats (PNG, SVG, PDF) for print and digital.", color: "#F0FDF4", border: "#BBF7D0" },
  { emoji: "📖", name: "Brand Style Guide", desc: "Your colors, fonts, logo rules, and voice — documented so every piece of content looks consistent.", color: "#EFF6FF", border: "#BFDBFE" },
  { emoji: "📱", name: "Social Media Graphics", desc: "Profile images, cover photos, post templates, and story templates sized for every platform.", color: "#FFF7ED", border: "#FED7AA" },
  { emoji: "🖨️", name: "Print Materials", desc: "Business cards, flyers, brochures, postcards, and door hangers — print-ready files included.", color: "#F5F3FF", border: "#DDD6FE" },
  { emoji: "📧", name: "Email Templates", desc: "Branded email templates for newsletters, promotions, and follow-up sequences.", color: "#ECFEFF", border: "#A5F3FC" },
  { emoji: "🪟", name: "Presentation Decks", desc: "Investor decks, sales presentations, and pitch decks — professionally designed and on-brand.", color: "#FEF9C3", border: "#FDE68A" },
];

export default function Marketing() {
  return (
    <div style={{ background: "white", minHeight: "100vh" }}>
      {/* Hero */}
      <section style={{ paddingTop: "5rem", paddingBottom: "4rem", textAlign: "center", borderBottom: "2px solid #E5E7EB" }}>
        <div style={{ maxWidth: 720, margin: "0 auto", padding: "0 1.5rem" }}>
          <span style={{ display: "inline-flex", alignItems: "center", gap: "0.375rem", padding: "0.3rem 0.875rem", borderRadius: 9999, background: "#F0FDF4", border: "1px solid #BBF7D0", fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 600, fontSize: "0.75rem", color: "#16A34A", marginBottom: "1.25rem" }}>
            <Megaphone size={12} /> Marketing Collateral
          </span>
          <h1 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 800, fontSize: "clamp(2rem, 5vw, 3rem)", color: "#111827", lineHeight: 1.15, marginBottom: "1.25rem", letterSpacing: "-0.025em" }}>
            Look like a million-dollar brand.<br />Without the million-dollar budget.
          </h1>
          <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: "1.0625rem", color: "#6B7280", lineHeight: 1.7, maxWidth: 520, margin: "0 auto 2rem" }}>
            We design logos, brand guides, social graphics, print materials, and everything else your business needs to look professional and consistent — everywhere.
          </p>
          <Link href="/request">
            <button style={{ padding: "0.75rem 1.75rem", borderRadius: "0.625rem", background: "#16A34A", color: "white", fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: "0.9375rem", border: "none", cursor: "pointer" }}>
              Request a quote →
            </button>
          </Link>
        </div>
      </section>

      {/* Services */}
      <section style={{ padding: "5rem 1.5rem", borderBottom: "2px solid #E5E7EB" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: "3rem" }}>
            <h2 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 800, fontSize: "clamp(1.5rem, 4vw, 2.25rem)", color: "#111827", letterSpacing: "-0.02em" }}>
              What we design.
            </h2>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(1, 1fr)", gap: "1rem" }} className="sm:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map(svc => (
              <div key={svc.name} style={{ background: svc.color, border: `1.5px solid ${svc.border}`, borderRadius: "0.875rem", padding: "1.5rem" }}>
                <span style={{ fontSize: "1.75rem", display: "block", marginBottom: "0.75rem" }}>{svc.emoji}</span>
                <h3 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: "0.9375rem", color: "#111827", marginBottom: "0.375rem" }}>{svc.name}</h3>
                <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: "0.8125rem", color: "#6B7280", lineHeight: 1.6 }}>{svc.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Note on pricing */}
      <section style={{ padding: "5rem 1.5rem", background: "#F9FAFB", borderBottom: "2px solid #E5E7EB" }}>
        <div style={{ maxWidth: 760, margin: "0 auto", textAlign: "center" }}>
          <span style={{ fontSize: "2.5rem", display: "block", marginBottom: "1rem" }}>💡</span>
          <h2 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 800, fontSize: "clamp(1.25rem, 3vw, 1.75rem)", color: "#111827", letterSpacing: "-0.02em", marginBottom: "1rem" }}>
            Collateral is included in our website packages.
          </h2>
          <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: "1rem", color: "#6B7280", lineHeight: 1.7, marginBottom: "1.5rem" }}>
            If you're getting a Standard or Premium website, logo design and basic brand setup are already included. Need standalone collateral — like a new logo, business cards, or social templates — without a website? We price those individually. Just tell us what you need.
          </p>
          <div style={{ display: "flex", justifyContent: "center", gap: "0.75rem", flexWrap: "wrap" }}>
            <Link href="/request">
              <button style={{ padding: "0.75rem 1.75rem", borderRadius: "0.625rem", background: "#16A34A", color: "white", fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: "0.9375rem", border: "none", cursor: "pointer" }}>
                Request a quote →
              </button>
            </Link>
            <Link href="/pricing">
              <button style={{ padding: "0.75rem 1.75rem", borderRadius: "0.625rem", background: "white", color: "#374151", fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 600, fontSize: "0.9375rem", border: "1.5px solid #E5E7EB", cursor: "pointer" }}>
                See website packages
              </button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
