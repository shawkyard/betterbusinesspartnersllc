/* ============================================================
   Web Apps — Product page, Notion-inspired, Plus Jakarta Sans
   What web apps are, types, examples, link to pricing.
   Accent: blue #3B82F6. Headlines: #111827.
   ============================================================ */
import { Link } from "wouter";
import { Cpu, Check } from "lucide-react";

const APP_TYPES = [
  { emoji: "📅", name: "Booking & Scheduling Systems", desc: "Let customers book appointments, classes, or consultations online — 24/7. Syncs with your calendar.", color: "#EFF6FF", border: "#BFDBFE" },
  { emoji: "🗂️", name: "Customer Portals", desc: "Give your clients a secure login to view invoices, files, project status, or their account info.", color: "#F0FDF4", border: "#BBF7D0" },
  { emoji: "📊", name: "Business Dashboards", desc: "Track your KPIs, leads, revenue, or inventory in a real-time dashboard built just for your business.", color: "#FFF7ED", border: "#FED7AA" },
  { emoji: "🛒", name: "E-Commerce & Ordering", desc: "Sell products or services online with a custom store, cart, and checkout — no Shopify fees.", color: "#F5F3FF", border: "#DDD6FE" },
  { emoji: "📋", name: "Quote & Proposal Tools", desc: "Let prospects fill out a form and instantly receive a custom quote or proposal — automated.", color: "#ECFEFF", border: "#A5F3FC" },
  { emoji: "🗺️", name: "Directory & Listing Apps", desc: "Build a searchable directory of businesses, properties, professionals, or services in your area.", color: "#FEF9C3", border: "#FDE68A" },
];

const PROCESS = [
  { step: "1", title: "Discovery call", body: "We spend 30 minutes understanding exactly what you need the app to do and who will use it." },
  { step: "2", title: "Scope & quote", body: "We send you a clear scope document and fixed price — no hourly billing, no surprise invoices." },
  { step: "3", title: "Build & review", body: "We build in sprints and show you progress every few days. You give feedback as we go." },
  { step: "4", title: "Launch & support", body: "We launch your app, train your team, and provide ongoing support and updates." },
];

export default function WebApps() {
  return (
    <div style={{ background: "white", minHeight: "100vh" }}>
      {/* Hero */}
      <section style={{ paddingTop: "5rem", paddingBottom: "4rem", textAlign: "center", borderBottom: "2px solid #E5E7EB" }}>
        <div style={{ maxWidth: 720, margin: "0 auto", padding: "0 1.5rem" }}>
          <span style={{ display: "inline-flex", alignItems: "center", gap: "0.375rem", padding: "0.3rem 0.875rem", borderRadius: 9999, background: "#EFF6FF", border: "1px solid #BFDBFE", fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 600, fontSize: "0.75rem", color: "#3B82F6", marginBottom: "1.25rem" }}>
            <Cpu size={12} /> Web Apps
          </span>
          <h1 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 800, fontSize: "clamp(2rem, 5vw, 3rem)", color: "#111827", lineHeight: 1.15, marginBottom: "1.25rem", letterSpacing: "-0.025em" }}>
            Custom software for<br />your business — without the big price tag.
          </h1>
          <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: "1.0625rem", color: "#6B7280", lineHeight: 1.7, maxWidth: 520, margin: "0 auto 2rem" }}>
            A web app is more than a website — it's an interactive tool that automates your business processes, serves your customers, and saves you hours every week. We build them fast and price them fairly.
          </p>
          <div style={{ display: "flex", justifyContent: "center", gap: "0.75rem", flexWrap: "wrap" }}>
            <Link href="/request">
              <button style={{ padding: "0.75rem 1.75rem", borderRadius: "0.625rem", background: "#3B82F6", color: "white", fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: "0.9375rem", border: "none", cursor: "pointer" }}>
                Tell us what you need →
              </button>
            </Link>
            <Link href="/pricing">
              <button style={{ padding: "0.75rem 1.75rem", borderRadius: "0.625rem", background: "white", color: "#374151", fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 600, fontSize: "0.9375rem", border: "1.5px solid #E5E7EB", cursor: "pointer" }}>
                See pricing
              </button>
            </Link>
          </div>
        </div>
      </section>

      {/* App types */}
      <section style={{ padding: "5rem 1.5rem", borderBottom: "2px solid #E5E7EB" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: "3rem" }}>
            <h2 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 800, fontSize: "clamp(1.5rem, 4vw, 2.25rem)", color: "#111827", letterSpacing: "-0.02em" }}>
              What kind of app do you need?
            </h2>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(1, 1fr)", gap: "1rem" }} className="sm:grid-cols-2 lg:grid-cols-3">
            {APP_TYPES.map(app => (
              <div key={app.name} style={{ background: app.color, border: `1.5px solid ${app.border}`, borderRadius: "0.875rem", padding: "1.5rem" }}>
                <span style={{ fontSize: "1.75rem", display: "block", marginBottom: "0.75rem" }}>{app.emoji}</span>
                <h3 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: "0.9375rem", color: "#111827", marginBottom: "0.375rem" }}>{app.name}</h3>
                <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: "0.8125rem", color: "#6B7280", lineHeight: 1.6 }}>{app.desc}</p>
              </div>
            ))}
          </div>
          <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: "0.9375rem", color: "#9CA3AF", textAlign: "center", marginTop: "2rem" }}>
            Don't see your idea? We build custom — just tell us what you need.
          </p>
        </div>
      </section>

      {/* Process */}
      <section style={{ padding: "5rem 1.5rem", background: "#F9FAFB", borderBottom: "2px solid #E5E7EB" }}>
        <div style={{ maxWidth: 760, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: "3rem" }}>
            <h2 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 800, fontSize: "clamp(1.5rem, 4vw, 2.25rem)", color: "#111827", letterSpacing: "-0.02em" }}>
              How we build it.
            </h2>
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            {PROCESS.map((step, i) => (
              <div key={i} style={{ display: "flex", gap: "1.5rem", paddingTop: "1.75rem", paddingBottom: "1.75rem", borderTop: i === 0 ? "2px solid #E5E7EB" : "1px solid #F3F4F6" }}>
                <span style={{ width: 36, height: 36, borderRadius: "50%", background: "#3B82F6", color: "white", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 800, fontSize: "0.875rem", flexShrink: 0 }}>{step.step}</span>
                <div>
                  <h3 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: "1rem", color: "#111827", marginBottom: "0.375rem" }}>{step.title}</h3>
                  <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: "0.9375rem", color: "#6B7280", lineHeight: 1.7 }}>{step.body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ padding: "5rem 1.5rem" }}>
        <div style={{ maxWidth: 600, margin: "0 auto", textAlign: "center" }}>
          <h2 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 800, fontSize: "clamp(1.5rem, 4vw, 2.25rem)", color: "#111827", lineHeight: 1.2, marginBottom: "1rem", letterSpacing: "-0.02em" }}>
            Have an app idea?
          </h2>
          <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: "1rem", color: "#6B7280", lineHeight: 1.7, marginBottom: "2rem" }}>
            Tell us what you want to build and we'll give you a scope and quote within 24 hours.
          </p>
          <Link href="/request">
            <button style={{ padding: "0.875rem 2rem", borderRadius: "0.625rem", background: "#3B82F6", color: "white", fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: "1rem", border: "none", cursor: "pointer" }}>
              Let's talk about your app →
            </button>
          </Link>
        </div>
      </section>


      {/* ── BOTTOM CTA STRIP ─────────────────────────────────────────────── */}
      <section style={{ background: 'linear-gradient(135deg, #0d0d1f 0%, #080810 100%)', padding: '60px 24px', borderTop: '1px solid rgba(255,255,255,0.06)' }}>
        <div style={{ maxWidth: '900px', margin: '0 auto', textAlign: 'center' }}>
          <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 900, fontSize: 'clamp(24px, 4vw, 40px)', color: 'white', letterSpacing: '-0.025em', marginBottom: '12px' }}>
            Ready to Get Started?
          </div>
          <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '17px', color: 'rgba(255,255,255,0.6)', lineHeight: 1.7, marginBottom: '32px', maxWidth: '600px', margin: '0 auto 32px' }}>
            Every website starts at <strong style={{ color: '#F97316' }}>$495 setup + $199/mo</strong>. AI agent add-ons start at <strong style={{ color: '#F97316' }}>$199 down + $99/mo</strong>. First draft in 24 hours.
          </p>
          <div style={{ display: 'flex', gap: '14px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <a href="/pricing" style={{ background: 'linear-gradient(135deg, #F97316, #ea580c)', color: 'white', textDecoration: 'none', borderRadius: '12px', padding: '14px 28px', fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: '16px', boxShadow: '0 6px 25px rgba(249,115,22,0.4)' }}>
              Order Now — $495 Setup + $199/mo →
            </a>
            <a href="sms:+18016248688" style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.15)', color: 'white', textDecoration: 'none', borderRadius: '12px', padding: '14px 28px', fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: '16px' }}>
              Text Us: 801-624-8688
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
