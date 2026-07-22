/* ============================================================
   Platform — Notion-inspired
   Clean white, generous spacing, pastel category cards.
   Font: Plus Jakarta Sans. Accent: orange #F97316.
   ============================================================ */
import { Link } from "wouter";
const CATEGORIES = [
  { emoji: "💻", title: "Managed IT & Tech Services", body: "Professional websites for IT companies, MSPs, and tech consultants that turn visitors into service contracts.", bg: "#EFF6FF", border: "#BFDBFE" },
  { emoji: "📍", title: "GPS & Fleet Tracking", body: "Lead generation sites for fleet management and GPS tracking companies — built to capture demo requests.", bg: "#F0FDF4", border: "#BBF7D0" },
  { emoji: "🎁", title: "Loyalty & CRM Platforms", body: "Customer retention and loyalty program sites with interactive calculators and ROI tools.", bg: "#FFF7ED", border: "#FED7AA" },
  { emoji: "🏥", title: "Healthcare & Medical", body: "HIPAA-conscious sites for clinics, practices, and wellness businesses that build trust and book appointments.", bg: "#F5F3FF", border: "#DDD6FE" },
  { emoji: "🔨", title: "Contractors & Trades", body: "High-converting sites for plumbers, electricians, roofers, and HVAC companies — built to get the phone ringing.", bg: "#ECFEFF", border: "#A5F3FC" },
  { emoji: "🛍️", title: "Retail & E-commerce", body: "Product-focused sites for local retailers and online stores that turn browsers into buyers.", bg: "#FDF2F8", border: "#F9A8D4" },
  { emoji: "🍕", title: "Restaurants & Food Service", body: "Menu-forward sites for restaurants, cafes, and food businesses that drive reservations and orders.", bg: "#FEFCE8", border: "#FDE68A" },
  { emoji: "🏠", title: "Real Estate", body: "Property showcase sites for agents, brokers, and developers that generate qualified buyer and seller leads.", bg: "#F0FDF4", border: "#BBF7D0" },
  { emoji: "⚖️", title: "Professional Services", body: "Authority-building sites for lawyers, accountants, consultants, and coaches that establish credibility and book calls.", bg: "#F9FAFB", border: "#E5E7EB" },
];

const DEPLOYMENT = [
  { title: "Subdomain launch", body: "Every site goes live on yourbusiness.betterbusinesspartnersllc.com within 1–3 days of your brief.", icon: "🚀" },
  { title: "Custom domain", body: "Connect your own domain (e.g. yourbusiness.com) at any time — we handle the DNS setup.", icon: "🌐" },
  { title: "Monthly maintenance", body: "We keep your site updated, optimized, and improving every month for a flat monthly fee.", icon: "🔁" },
  { title: "Scale as you grow", body: "Add new pages, locations, or services as your business grows. The platform scales with you.", icon: "📈" },
];

const INCLUDED = [
  "Custom design — no templates", "Mobile-friendly & fast", "SEO-ready from day one",
  "Contact forms & CTAs", "Hosting included", "Your own subdomain",
  "Ongoing monthly support", "Easy content updates",
];

export default function Platform() {
  return (
    <div style={{ background: "white", minHeight: "100vh" }}>
      {/* Hero */}
      <section style={{ paddingTop: "5rem", paddingBottom: "4rem", borderBottom: "2px solid #E5E7EB" }}>
        <div style={{ maxWidth: 760, margin: "0 auto", padding: "0 1.5rem", textAlign: "center" }}>
          <span style={{ display: "inline-block", padding: "0.3rem 0.875rem", borderRadius: 9999, background: "#FFF7ED", border: "1px solid #FED7AA", fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 600, fontSize: "0.75rem", color: "#F97316", marginBottom: "1.25rem" }}>
            The platform
          </span>
          <h1 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 800, fontSize: "clamp(2rem, 5vw, 3rem)", color: "#111827", lineHeight: 1.15, marginBottom: "1.25rem", letterSpacing: "-0.025em" }}>
            A proven website system<br />for every industry.
          </h1>
          <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: "1.0625rem", color: "#6B7280", lineHeight: 1.7, maxWidth: 540, margin: "0 auto 2.5rem" }}>
            We've built a library of conversion-focused website blueprints — one for each major industry. We customize each one for your specific business and launch it fast.
          </p>
          <Link href="/request">
            <button style={{ padding: "0.75rem 1.75rem", borderRadius: "0.625rem", background: "#111827", color: "white", fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: "0.9375rem", border: "none", cursor: "pointer" }}>
              Start your site →
            </button>
          </Link>
        </div>
      </section>

      {/* Categories */}
      <section style={{ padding: "5rem 1.5rem", borderBottom: "2px solid #E5E7EB" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <div style={{ marginBottom: "3rem" }}>
            <span style={{ display: "inline-block", padding: "0.3rem 0.875rem", borderRadius: 9999, background: "#F9FAFB", border: "1px solid #E5E7EB", fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 600, fontSize: "0.75rem", color: "#6B7280", marginBottom: "1rem" }}>
              Industry systems
            </span>
            <h2 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 800, fontSize: "clamp(1.5rem, 4vw, 2.25rem)", color: "#111827", letterSpacing: "-0.02em" }}>
              We build for every industry.
            </h2>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(1, 1fr)", gap: "1rem" }} className="sm:grid-cols-2 lg:grid-cols-3">
            {CATEGORIES.map(cat => (
              <div key={cat.title} style={{ background: cat.bg, border: `1px solid ${cat.border}`, borderRadius: "0.875rem", padding: "1.5rem" }}>
                <span style={{ fontSize: "1.75rem", display: "block", marginBottom: "0.875rem" }}>{cat.emoji}</span>
                <h3 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: "1rem", color: "#111827", marginBottom: "0.5rem" }}>{cat.title}</h3>
                <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: "0.875rem", color: "#6B7280", lineHeight: 1.6 }}>{cat.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How deployment works */}
      <section style={{ padding: "5rem 1.5rem", borderBottom: "2px solid #E5E7EB" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <div style={{ marginBottom: "3rem" }}>
            <span style={{ display: "inline-block", padding: "0.3rem 0.875rem", borderRadius: 9999, background: "#F9FAFB", border: "1px solid #E5E7EB", fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 600, fontSize: "0.75rem", color: "#6B7280", marginBottom: "1rem" }}>
              How it works
            </span>
            <h2 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 800, fontSize: "clamp(1.5rem, 4vw, 2.25rem)", color: "#111827", letterSpacing: "-0.02em" }}>
              From brief to live in days.
            </h2>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(1, 1fr)", gap: "1rem" }} className="sm:grid-cols-2 lg:grid-cols-4">
            {DEPLOYMENT.map((d, i) => (
              <div key={d.title} style={{ padding: "1.5rem", borderRadius: "0.875rem", background: "#F9FAFB", border: "1.5px solid #E5E7EB" }}>
                <span style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 800, fontSize: "0.75rem", color: "#D1D5DB", display: "block", marginBottom: "0.75rem" }}>0{i + 1}</span>
                <span style={{ fontSize: "1.5rem", display: "block", marginBottom: "0.75rem" }}>{d.icon}</span>
                <h3 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: "0.9375rem", color: "#111827", marginBottom: "0.375rem" }}>{d.title}</h3>
                <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: "0.8125rem", color: "#6B7280", lineHeight: 1.6 }}>{d.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* What's included */}
      <section style={{ padding: "5rem 1.5rem", borderBottom: "2px solid #E5E7EB" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto", display: "grid", gridTemplateColumns: "1fr", gap: "3rem", alignItems: "center" }} className="lg:grid-cols-2">
          <div>
            <span style={{ display: "inline-block", padding: "0.3rem 0.875rem", borderRadius: 9999, background: "#F9FAFB", border: "1px solid #E5E7EB", fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 600, fontSize: "0.75rem", color: "#6B7280", marginBottom: "1.25rem" }}>
              What's included
            </span>
            <h2 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 800, fontSize: "clamp(1.5rem, 4vw, 2.25rem)", color: "#111827", lineHeight: 1.2, marginBottom: "1.5rem", letterSpacing: "-0.02em" }}>
              Everything you need.<br />Nothing you don't.
            </h2>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.625rem" }}>
              {INCLUDED.map(item => (
                <div key={item} style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                  <span style={{ color: "#22C55E", fontSize: "1rem", flexShrink: 0 }}>✓</span>
                  <span style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: "0.875rem", color: "#374151", fontWeight: 500 }}>{item}</span>
                </div>
              ))}
            </div>
          </div>
          <div style={{ background: "#F9FAFB", borderRadius: "1rem", border: "1px solid #E5E7EB", padding: "2rem" }}>
            <h3 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 800, fontSize: "1.25rem", color: "#111827", marginBottom: "0.75rem" }}>Simple pricing.</h3>
            <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: "0.9375rem", color: "#6B7280", lineHeight: 1.7, marginBottom: "1.5rem" }}>
              One setup fee to build your site. One flat monthly fee to keep it growing. No surprise invoices.
            </p>
            <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem", marginBottom: "1.5rem" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "0.875rem 1rem", background: "white", borderRadius: "0.625rem", border: "1.5px solid #E5E7EB" }}>
                <span style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 600, fontSize: "0.875rem", color: "#374151" }}>Setup fee</span>
                <span style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 800, fontSize: "1rem", color: "#111827" }}>$500–$1,000</span>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "0.875rem 1rem", background: "#FFF7ED", borderRadius: "0.625rem", border: "1px solid #FED7AA" }}>
                <span style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 600, fontSize: "0.875rem", color: "#374151" }}>Monthly support</span>
                <span style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 800, fontSize: "1rem", color: "#F97316" }}>$500/mo</span>
              </div>
            </div>
            <Link href="/request">
              <button style={{ width: "100%", padding: "0.875rem", borderRadius: "0.625rem", background: "#111827", color: "white", fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: "0.9375rem", border: "none", cursor: "pointer" }}>
                Get your site built →
              </button>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ padding: "5rem 1.5rem" }}>
        <div style={{ maxWidth: 600, margin: "0 auto", textAlign: "center" }}>
          <h2 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 800, fontSize: "clamp(1.5rem, 4vw, 2.25rem)", color: "#111827", lineHeight: 1.2, marginBottom: "1rem", letterSpacing: "-0.02em" }}>
            Don't see your industry?
          </h2>
          <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: "1rem", color: "#6B7280", lineHeight: 1.7, marginBottom: "2rem" }}>
            We build custom sites for any business. If you have customers, we can build you a site that gets more of them.
          </p>
          <Link href="/request">
            <button style={{ padding: "0.875rem 2rem", borderRadius: "0.625rem", background: "#F97316", color: "white", fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: "1rem", border: "none", cursor: "pointer" }}>
              Tell us about your business →
            </button>
          </Link>
        </div>
      </section>
    </div>
  );
}
