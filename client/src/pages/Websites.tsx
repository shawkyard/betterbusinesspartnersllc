/* ============================================================
   Websites — Product page, Notion-inspired, Plus Jakarta Sans
   What's included, who it's for, examples, link to pricing.
   Accent: orange #F97316. Headlines: #111827.
   ============================================================ */
import { Link } from "wouter";
import { Check, Globe } from "lucide-react";

const WHAT_INCLUDED = [
  { emoji: "📄", title: "Up to 30 pages", body: "Home, About, Services, Contact, FAQs, Blog, and more — as many pages as your business needs." },
  { emoji: "🎨", title: "Custom design & branding", body: "A unique look built around your brand. Logo included in Standard and Premium packages." },
  { emoji: "📱", title: "Mobile-responsive", body: "Looks perfect on every device — phone, tablet, and desktop." },
  { emoji: "🔍", title: "Full SEO setup", body: "Meta tags, sitemaps, Google Analytics, and local SEO so customers can actually find you." },
  { emoji: "📬", title: "Forms & lead capture", body: "Contact forms, quote request forms, booking forms — whatever your business needs to capture leads." },
  { emoji: "🏷️", title: "Fully white-label", body: "Your brand, your domain, your site. No mention of Better Business Partners anywhere." },
  { emoji: "🔒", title: "You own it", body: "Your domain is registered in your name. Your code is yours. No lock-in, ever." },
  { emoji: "🔄", title: "Monthly updates included", body: "We keep your site fresh — new content, new pages, seasonal changes — every month." },
];

const USE_CASES = [
  { emoji: "🏥", industry: "Healthcare & Wellness", example: "Cornerstone Regenerative — stem cell consultation site with 7 pages, booking form, and patient education content.", color: "#ECFEFF", border: "#A5F3FC" },
  { emoji: "💻", industry: "IT & Technology", example: "Radius IT Solutions — managed IT services site with service pages, pricing, and a free assessment form.", color: "#EFF6FF", border: "#BFDBFE" },
  { emoji: "📍", industry: "Fleet & Logistics", example: "GPS Fleet Pro — fleet tracking SaaS site with features, pricing tiers, and a live demo request form.", color: "#F0FDF4", border: "#BBF7D0" },
  { emoji: "🏠", industry: "Home Services", example: "Contractor sites for roofing, plumbing, HVAC, and landscaping — with quote forms and service area maps.", color: "#FFF7ED", border: "#FED7AA" },
  { emoji: "🍽️", industry: "Restaurants & Food", example: "Menu pages, online ordering integration, reservation forms, and location pages.", color: "#FEF9C3", border: "#FDE68A" },
  { emoji: "🏋️", industry: "Fitness & Gyms", example: "Class schedules, membership pricing, trainer bios, and trial signup forms.", color: "#F5F3FF", border: "#DDD6FE" },
];

const PROCESS = [
  { step: "1", title: "You tell us about your business", body: "Fill out our simple intake form — your industry, goals, and what you need. Takes 5 minutes." },
  { step: "2", title: "We design and build", body: "Our team builds your site using a proven system for your industry. Most sites are ready in 1–3 days." },
  { step: "3", title: "You review and approve", body: "We send you a preview. You give feedback. We make revisions until you're happy." },
  { step: "4", title: "We launch and support", body: "Your site goes live on your domain. We handle hosting, updates, and support every month." },
];

export default function Websites() {
  return (
    <div style={{ background: "white", minHeight: "100vh" }}>
      {/* Hero */}
      <section style={{ paddingTop: "5rem", paddingBottom: "4rem", textAlign: "center", borderBottom: "2px solid #E5E7EB" }}>
        <div style={{ maxWidth: 720, margin: "0 auto", padding: "0 1.5rem" }}>
          <span style={{ display: "inline-flex", alignItems: "center", gap: "0.375rem", padding: "0.3rem 0.875rem", borderRadius: 9999, background: "#FFF7ED", border: "1px solid #FED7AA", fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 600, fontSize: "0.75rem", color: "#F97316", marginBottom: "1.25rem" }}>
            <Globe size={12} /> Websites
          </span>
          <h1 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 800, fontSize: "clamp(2rem, 5vw, 3rem)", color: "#111827", lineHeight: 1.15, marginBottom: "1.25rem", letterSpacing: "-0.025em" }}>
            A professional website,<br />live in days — not months.
          </h1>
          <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: "1.0625rem", color: "#6B7280", lineHeight: 1.7, maxWidth: 520, margin: "0 auto 2rem" }}>
            We build custom, conversion-focused websites for small businesses and startups. Fast turnaround, honest pricing, and everything included — design, hosting, SEO, and monthly support.
          </p>
          <div style={{ display: "flex", justifyContent: "center", gap: "0.75rem", flexWrap: "wrap" }}>
            <Link href="/pricing">
              <button style={{ padding: "0.75rem 1.75rem", borderRadius: "0.625rem", background: "#F97316", color: "white", fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: "0.9375rem", border: "none", cursor: "pointer" }}>
                See pricing →
              </button>
            </Link>
            <Link href="/request">
              <button style={{ padding: "0.75rem 1.75rem", borderRadius: "0.625rem", background: "white", color: "#374151", fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 600, fontSize: "0.9375rem", border: "1.5px solid #E5E7EB", cursor: "pointer" }}>
                Start your site
              </button>
            </Link>
          </div>
        </div>
      </section>

      {/* What's included */}
      <section style={{ padding: "5rem 1.5rem", borderBottom: "2px solid #E5E7EB" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: "3rem" }}>
            <h2 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 800, fontSize: "clamp(1.5rem, 4vw, 2.25rem)", color: "#111827", letterSpacing: "-0.02em" }}>
              Everything you need. Nothing you don't.
            </h2>
            <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: "1rem", color: "#6B7280", marginTop: "0.75rem" }}>
              Every website we build includes these features as standard.
            </p>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(1, 1fr)", gap: "1rem" }} className="sm:grid-cols-2 lg:grid-cols-4">
            {WHAT_INCLUDED.map(item => (
              <div key={item.title} style={{ background: "#F9FAFB", border: "1.5px solid #E5E7EB", borderRadius: "0.875rem", padding: "1.5rem" }}>
                <span style={{ fontSize: "1.75rem", display: "block", marginBottom: "0.75rem" }}>{item.emoji}</span>
                <h3 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: "0.9375rem", color: "#111827", marginBottom: "0.375rem" }}>{item.title}</h3>
                <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: "0.8125rem", color: "#6B7280", lineHeight: 1.6 }}>{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Industries */}
      <section style={{ padding: "5rem 1.5rem", background: "#F9FAFB", borderBottom: "2px solid #E5E7EB" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: "3rem" }}>
            <h2 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 800, fontSize: "clamp(1.5rem, 4vw, 2.25rem)", color: "#111827", letterSpacing: "-0.02em" }}>
              We've built sites for every industry.
            </h2>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(1, 1fr)", gap: "1rem" }} className="sm:grid-cols-2 lg:grid-cols-3">
            {USE_CASES.map(uc => (
              <div key={uc.industry} style={{ background: uc.color, border: `1.5px solid ${uc.border}`, borderRadius: "0.875rem", padding: "1.5rem" }}>
                <span style={{ fontSize: "1.75rem", display: "block", marginBottom: "0.75rem" }}>{uc.emoji}</span>
                <h3 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: "0.9375rem", color: "#111827", marginBottom: "0.5rem" }}>{uc.industry}</h3>
                <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: "0.8125rem", color: "#6B7280", lineHeight: 1.6 }}>{uc.example}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section style={{ padding: "5rem 1.5rem", borderBottom: "2px solid #E5E7EB" }}>
        <div style={{ maxWidth: 760, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: "3rem" }}>
            <h2 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 800, fontSize: "clamp(1.5rem, 4vw, 2.25rem)", color: "#111827", letterSpacing: "-0.02em" }}>
              How it works.
            </h2>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: "0" }}>
            {PROCESS.map((step, i) => (
              <div key={i} style={{ display: "flex", gap: "1.5rem", paddingTop: "1.75rem", paddingBottom: "1.75rem", borderTop: i === 0 ? "2px solid #E5E7EB" : "1px solid #F3F4F6" }}>
                <span style={{ width: 36, height: 36, borderRadius: "50%", background: "#F97316", color: "white", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 800, fontSize: "0.875rem", flexShrink: 0 }}>{step.step}</span>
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
            Ready for a website that works?
          </h2>
          <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: "1rem", color: "#6B7280", lineHeight: 1.7, marginBottom: "2rem" }}>
            Tell us about your business and we'll have a custom site ready in days.
          </p>
          <div style={{ display: "flex", justifyContent: "center", gap: "0.75rem", flexWrap: "wrap" }}>
            <Link href="/request">
              <button style={{ padding: "0.875rem 2rem", borderRadius: "0.625rem", background: "#F97316", color: "white", fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: "1rem", border: "none", cursor: "pointer" }}>
                Start your site →
              </button>
            </Link>
            <Link href="/pricing">
              <button style={{ padding: "0.875rem 2rem", borderRadius: "0.625rem", background: "white", color: "#374151", fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 600, fontSize: "1rem", border: "1.5px solid #E5E7EB", cursor: "pointer" }}>
                See pricing
              </button>
            </Link>
          </div>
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
