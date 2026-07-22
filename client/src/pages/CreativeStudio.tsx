/**
 * CreativeStudio — Better Business Partners
 * Design: Dark premium (#060612 bg), orange (#F97316) + electric blue (#3B82F6) accents
 * Services: PowerPoint, Flipbooks, Business Plans, Go-to-Market, Marketing Collateral
 * Pricing: 4 slide subscription tiers + one-off + setup fee
 */

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

const HERO_IMG = "https://d2xsxph8kpxj0f.cloudfront.net/310519663573907938/doJSz6onn7XNh5Ld5TMCTT/graphic-creative-studio-hero-DmJW6y5QYKge4Tb5dFErvv.webp";
const FLIPBOOK_IMG = "https://d2xsxph8kpxj0f.cloudfront.net/310519663573907938/doJSz6onn7XNh5Ld5TMCTT/graphic-flipbook-demo-DDs4T7bEryLRpXkczna8y9.webp";
const SLIDES_IMG = "https://d2xsxph8kpxj0f.cloudfront.net/310519663573907938/doJSz6onn7XNh5Ld5TMCTT/graphic-presentation-samples-A2BV8P4tYznBayYa42JhBm.webp";

const services = [
  {
    icon: "📊",
    title: "PowerPoint Presentations",
    desc: "Stunning slide decks with deep graphics, custom infographics, and your brand identity. Investor-ready, sales-ready, boardroom-ready.",
    tags: ["Infographics", "Data Viz", "Brand Kit"],
  },
  {
    icon: "📖",
    title: "Interactive Flipbooks",
    desc: "Transform any presentation or PDF into a beautiful page-turning flipbook. Embeddable on your website, shareable via link, available as JPEG/PNG/PDF.",
    tags: ["Embeddable", "Shareable Link", "Any Format"],
  },
  {
    icon: "📋",
    title: "Business Plans",
    desc: "Full executive business plans with financial projections, market analysis, competitive landscape, and go-to-market strategy. Investor-grade quality.",
    tags: ["Executive Summary", "Financials", "Market Analysis"],
  },
  {
    icon: "🚀",
    title: "Go-To-Market Plans",
    desc: "Detailed GTM strategy decks covering target audience, channels, messaging, KPIs, and launch timeline. Built to win.",
    tags: ["GTM Strategy", "KPI Dashboards", "Launch Plans"],
  },
  {
    icon: "🎨",
    title: "Marketing Collateral",
    desc: "One-sheets, brochures, social media graphics, email headers, and brand kits. Delivered in any format: JPEG, PNG, PDF, SVG, or editable source files.",
    tags: ["One-Sheets", "Social Graphics", "Brand Kits"],
  },
  {
    icon: "📈",
    title: "Infographic Reports",
    desc: "Turn complex data into beautiful visual stories. Annual reports, case studies, research summaries, and industry insights — all visually compelling.",
    tags: ["Data Stories", "Annual Reports", "Case Studies"],
  },
];

const slideTiers = [
  {
    name: "Starter",
    slides: "10 slides/mo",
    price: "$149",
    setup: "$299 setup",
    color: "from-blue-600/20 to-blue-800/10",
    border: "border-blue-500/30",
    accent: "#3B82F6",
    features: [
      "10 professionally designed slides per month",
      "Your brand colors & fonts",
      "1 revision round per batch",
      "Delivered as PPTX + PDF",
      "1-year subscription",
    ],
    flipbook: false,
    popular: false,
  },
  {
    name: "Growth",
    slides: "15 slides/mo",
    price: "$199",
    setup: "$299 setup",
    color: "from-orange-600/20 to-orange-800/10",
    border: "border-orange-500/40",
    accent: "#F97316",
    features: [
      "15 professionally designed slides per month",
      "Your brand colors & fonts",
      "2 revision rounds per batch",
      "Delivered as PPTX + PDF",
      "Flipbook version included",
      "1-year subscription",
    ],
    flipbook: true,
    popular: true,
  },
  {
    name: "Pro",
    slides: "30 slides/mo",
    price: "$349",
    setup: "$299 setup",
    color: "from-purple-600/20 to-purple-800/10",
    border: "border-purple-500/30",
    accent: "#A855F7",
    features: [
      "30 professionally designed slides per month",
      "Custom brand kit creation",
      "3 revision rounds per batch",
      "Delivered as PPTX + PDF + PNG",
      "Flipbook version included",
      "Priority 48-hour turnaround",
      "1-year subscription",
    ],
    flipbook: true,
    popular: false,
  },
  {
    name: "Agency",
    slides: "60 slides/mo",
    price: "$599",
    setup: "$299 setup",
    color: "from-emerald-600/20 to-emerald-800/10",
    border: "border-emerald-500/30",
    accent: "#10B981",
    features: [
      "60 professionally designed slides per month",
      "Full brand kit + style guide",
      "Unlimited revisions",
      "All formats: PPTX, PDF, PNG, SVG",
      "Flipbook version included",
      "Same-day rush available",
      "Dedicated design contact",
      "1-year subscription",
    ],
    flipbook: true,
    popular: false,
  },
];

const faqs = [
  {
    q: "What formats do you deliver?",
    a: "We deliver in any format you need: PPTX, PDF, PNG, JPEG, SVG, or interactive flipbook. Just tell us what you need and we'll make it happen.",
  },
  {
    q: "Can I embed the flipbook on my website?",
    a: "Yes. Every flipbook comes with an embed code you can drop into any website. It works on all devices and browsers.",
  },
  {
    q: "Do I own the files?",
    a: "100%. After your 1-year subscription, all source files, designs, and assets belong to you. No lock-in, no licensing fees.",
  },
  {
    q: "What if I need more slides one month?",
    a: "You can purchase additional slides at the one-off rate for your plan tier. Or upgrade to the next plan at any time.",
  },
  {
    q: "How fast is turnaround?",
    a: "Standard turnaround is 3-5 business days per batch. Pro plan gets 48-hour priority. Agency plan has same-day rush available.",
  },
  {
    q: "Can you match our existing brand?",
    a: "Absolutely. Send us your brand guide, logo, fonts, and colors and we'll match everything perfectly. If you don't have a brand guide, we'll create one for you.",
  },
];

export default function CreativeStudio() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [form, setForm] = useState({ name: "", email: "", phone: "", company: "", service: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    toast.success("We'll be in touch within 24 hours!");
  };

  return (
    <div style={{ background: "#060612", minHeight: "100vh", color: "#fff", fontFamily: "'Inter', sans-serif" }}>
      {/* HERO */}
      <section style={{ position: "relative", overflow: "hidden", paddingTop: "100px" }}>
        <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse 80% 60% at 60% 40%, rgba(249,115,22,0.08) 0%, transparent 70%)" }} />
        <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "80px 24px 60px", display: "grid", gridTemplateColumns: "1fr 1fr", gap: "60px", alignItems: "center" }}>
          <div>
            <div style={{ display: "inline-flex", alignItems: "center", gap: "8px", background: "rgba(249,115,22,0.1)", border: "1px solid rgba(249,115,22,0.3)", borderRadius: "100px", padding: "6px 16px", marginBottom: "24px" }}>
              <span style={{ color: "#F97316", fontSize: "12px", fontWeight: 700, letterSpacing: "0.1em" }}>✦ CREATIVE STUDIO</span>
            </div>
            <h1 style={{ fontSize: "clamp(2.2rem, 4vw, 3.5rem)", fontWeight: 900, lineHeight: 1.1, marginBottom: "24px" }}>
              Presentations &amp; Marketing<br />
              <span style={{ color: "#F97316" }}>That Actually Win Business</span>
            </h1>
            <p style={{ fontSize: "1.15rem", color: "#94A3B8", lineHeight: 1.7, marginBottom: "32px", maxWidth: "500px" }}>
              We build PowerPoint decks, interactive flipbooks, business plans, go-to-market strategies, and marketing collateral that make your brand look like a Fortune 500 — at a fraction of the cost.
            </p>
            <div style={{ display: "flex", gap: "16px", flexWrap: "wrap" }}>
              <a href="#plans">
                <Button style={{ background: "linear-gradient(135deg, #F97316, #EA580C)", color: "#fff", padding: "14px 32px", fontSize: "1rem", fontWeight: 700, borderRadius: "8px", border: "none", cursor: "pointer" }}>
                  See Slide Plans →
                </Button>
              </a>
              <a href="#contact">
                <Button variant="outline" style={{ background: "transparent", border: "1px solid rgba(255,255,255,0.2)", color: "#fff", padding: "14px 32px", fontSize: "1rem", borderRadius: "8px", cursor: "pointer" }}>
                  Get a Quote
                </Button>
              </a>
            </div>
            <div style={{ display: "flex", gap: "32px", marginTop: "40px" }}>
              {[["500+", "Decks Delivered"], ["48hr", "Avg Turnaround"], ["100%", "Source Owned"]].map(([num, label]) => (
                <div key={label}>
                  <div style={{ fontSize: "1.8rem", fontWeight: 900, color: "#F97316" }}>{num}</div>
                  <div style={{ fontSize: "0.8rem", color: "#64748B", textTransform: "uppercase", letterSpacing: "0.08em" }}>{label}</div>
                </div>
              ))}
            </div>
          </div>
          <div style={{ position: "relative" }}>
            <img src={HERO_IMG} alt="Creative Studio" style={{ width: "100%", borderRadius: "16px", boxShadow: "0 0 60px rgba(249,115,22,0.2)" }} />
          </div>
        </div>
      </section>

      {/* SERVICES GRID */}
      <section style={{ maxWidth: "1280px", margin: "0 auto", padding: "80px 24px" }}>
        <div style={{ textAlign: "center", marginBottom: "60px" }}>
          <h2 style={{ fontSize: "2.5rem", fontWeight: 900, marginBottom: "16px" }}>What We Create</h2>
          <p style={{ color: "#94A3B8", fontSize: "1.1rem", maxWidth: "600px", margin: "0 auto" }}>
            From investor decks to interactive flipbooks — every deliverable is built to make you money and make you look great.
          </p>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: "24px" }}>
          {services.map((s) => (
            <div key={s.title} style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: "16px", padding: "32px", transition: "all 0.3s", cursor: "default" }}
              onMouseEnter={e => { (e.currentTarget as HTMLDivElement).style.borderColor = "rgba(249,115,22,0.4)"; (e.currentTarget as HTMLDivElement).style.background = "rgba(249,115,22,0.05)"; }}
              onMouseLeave={e => { (e.currentTarget as HTMLDivElement).style.borderColor = "rgba(255,255,255,0.08)"; (e.currentTarget as HTMLDivElement).style.background = "rgba(255,255,255,0.03)"; }}>
              <div style={{ fontSize: "2.5rem", marginBottom: "16px" }}>{s.icon}</div>
              <h3 style={{ fontSize: "1.2rem", fontWeight: 700, marginBottom: "12px" }}>{s.title}</h3>
              <p style={{ color: "#94A3B8", fontSize: "0.95rem", lineHeight: 1.6, marginBottom: "16px" }}>{s.desc}</p>
              <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
                {s.tags.map(t => (
                  <span key={t} style={{ background: "rgba(249,115,22,0.1)", border: "1px solid rgba(249,115,22,0.2)", color: "#F97316", fontSize: "0.75rem", fontWeight: 600, padding: "4px 10px", borderRadius: "100px" }}>{t}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* FLIPBOOK DEMO */}
      <section style={{ background: "rgba(255,255,255,0.02)", borderTop: "1px solid rgba(255,255,255,0.06)", borderBottom: "1px solid rgba(255,255,255,0.06)", padding: "80px 0" }}>
        <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "0 24px", display: "grid", gridTemplateColumns: "1fr 1fr", gap: "60px", alignItems: "center" }}>
          <div>
            <div style={{ display: "inline-flex", alignItems: "center", gap: "8px", background: "rgba(59,130,246,0.1)", border: "1px solid rgba(59,130,246,0.3)", borderRadius: "100px", padding: "6px 16px", marginBottom: "24px" }}>
              <span style={{ color: "#3B82F6", fontSize: "12px", fontWeight: 700, letterSpacing: "0.1em" }}>📖 FLIPBOOKS</span>
            </div>
            <h2 style={{ fontSize: "2.2rem", fontWeight: 900, lineHeight: 1.2, marginBottom: "20px" }}>
              Turn Any Presentation Into an<br />
              <span style={{ color: "#3B82F6" }}>Interactive Flipbook</span>
            </h2>
            <p style={{ color: "#94A3B8", fontSize: "1.05rem", lineHeight: 1.7, marginBottom: "24px" }}>
              Flipbooks are the modern way to share presentations. They look stunning, work on any device, and can be embedded directly on your website — giving visitors an immersive experience instead of a boring PDF download.
            </p>
            <ul style={{ listStyle: "none", padding: 0, margin: "0 0 32px" }}>
              {[
                "Embeddable on any website with one line of code",
                "Shareable via link — no download required",
                "Available in all formats: PDF, JPEG, PNG, interactive HTML",
                "Mobile-friendly page-turn animation",
                "Included on Growth, Pro, and Agency plans",
              ].map(item => (
                <li key={item} style={{ display: "flex", alignItems: "flex-start", gap: "10px", marginBottom: "12px", color: "#CBD5E1", fontSize: "0.95rem" }}>
                  <span style={{ color: "#3B82F6", marginTop: "2px", flexShrink: 0 }}>✓</span>
                  {item}
                </li>
              ))}
            </ul>
            <a href="#plans">
              <Button style={{ background: "linear-gradient(135deg, #3B82F6, #2563EB)", color: "#fff", padding: "14px 32px", fontSize: "1rem", fontWeight: 700, borderRadius: "8px", border: "none", cursor: "pointer" }}>
                Get Flipbooks Included →
              </Button>
            </a>
          </div>
          <div>
            <img src={FLIPBOOK_IMG} alt="Interactive Flipbook Demo" style={{ width: "100%", borderRadius: "16px", boxShadow: "0 0 60px rgba(59,130,246,0.2)" }} />
          </div>
        </div>
      </section>

      {/* SLIDE SAMPLES */}
      <section style={{ maxWidth: "1280px", margin: "0 auto", padding: "80px 24px" }}>
        <div style={{ textAlign: "center", marginBottom: "48px" }}>
          <h2 style={{ fontSize: "2.2rem", fontWeight: 900, marginBottom: "16px" }}>Sample Slide Designs</h2>
          <p style={{ color: "#94A3B8", fontSize: "1.05rem" }}>Every deck is custom-designed to your brand. These are just a taste of what we build.</p>
        </div>
        <img src={SLIDES_IMG} alt="Sample Presentation Slides" style={{ width: "100%", borderRadius: "16px", boxShadow: "0 0 40px rgba(0,0,0,0.4)" }} />
      </section>

      {/* SLIDE SUBSCRIPTION PLANS */}
      <section id="plans" style={{ background: "rgba(255,255,255,0.02)", borderTop: "1px solid rgba(255,255,255,0.06)", padding: "80px 0" }}>
        <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "0 24px" }}>
          <div style={{ textAlign: "center", marginBottom: "60px" }}>
            <h2 style={{ fontSize: "2.5rem", fontWeight: 900, marginBottom: "16px" }}>Slide Subscription Plans</h2>
            <p style={{ color: "#94A3B8", fontSize: "1.1rem", maxWidth: "600px", margin: "0 auto 16px" }}>
              All plans require a 1-year commitment and a one-time $299 setup fee. After 1 year, all files and source assets are 100% yours.
            </p>
            <div style={{ display: "inline-flex", alignItems: "center", gap: "8px", background: "rgba(249,115,22,0.1)", border: "1px solid rgba(249,115,22,0.2)", borderRadius: "100px", padding: "8px 20px" }}>
              <span style={{ color: "#F97316", fontSize: "0.85rem", fontWeight: 600 }}>💡 One-off slides available at $75–$150/slide — subscriptions save 60%+</span>
            </div>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: "24px" }}>
            {slideTiers.map((tier) => (
              <div key={tier.name} style={{ position: "relative", background: `linear-gradient(135deg, ${tier.color.replace("from-", "").replace(" to-", ", ")})`, border: `1px solid ${tier.border.replace("border-", "").replace("/30", "").replace("/40", "")}`, borderRadius: "20px", padding: "32px", transition: "transform 0.3s", cursor: "default" }}
                onMouseEnter={e => { (e.currentTarget as HTMLDivElement).style.transform = "translateY(-4px)"; }}
                onMouseLeave={e => { (e.currentTarget as HTMLDivElement).style.transform = "translateY(0)"; }}>
                {tier.popular && (
                  <div style={{ position: "absolute", top: "-12px", left: "50%", transform: "translateX(-50%)", background: "linear-gradient(135deg, #F97316, #EA580C)", color: "#fff", fontSize: "0.75rem", fontWeight: 700, padding: "4px 16px", borderRadius: "100px", whiteSpace: "nowrap" }}>
                    MOST POPULAR
                  </div>
                )}
                <div style={{ marginBottom: "8px", fontSize: "0.85rem", color: "#94A3B8", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.08em" }}>{tier.name}</div>
                <div style={{ fontSize: "2.5rem", fontWeight: 900, color: tier.accent, marginBottom: "4px" }}>{tier.price}<span style={{ fontSize: "1rem", color: "#64748B" }}>/mo</span></div>
                <div style={{ fontSize: "0.85rem", color: "#64748B", marginBottom: "4px" }}>{tier.setup} · 1-year commitment</div>
                <div style={{ fontSize: "1rem", fontWeight: 700, color: "#E2E8F0", marginBottom: "24px", paddingBottom: "24px", borderBottom: "1px solid rgba(255,255,255,0.08)" }}>{tier.slides}</div>
                <ul style={{ listStyle: "none", padding: 0, margin: "0 0 28px" }}>
                  {tier.features.map(f => (
                    <li key={f} style={{ display: "flex", alignItems: "flex-start", gap: "8px", marginBottom: "10px", color: "#CBD5E1", fontSize: "0.9rem" }}>
                      <span style={{ color: tier.accent, flexShrink: 0, marginTop: "2px" }}>✓</span>
                      {f}
                    </li>
                  ))}
                  {tier.flipbook && (
                    <li style={{ display: "flex", alignItems: "flex-start", gap: "8px", marginBottom: "10px", color: "#CBD5E1", fontSize: "0.9rem" }}>
                      <span style={{ color: tier.accent, flexShrink: 0, marginTop: "2px" }}>📖</span>
                      Interactive flipbook included
                    </li>
                  )}
                </ul>
                <a href="#contact">
                  <button style={{ width: "100%", background: `linear-gradient(135deg, ${tier.accent}, ${tier.accent}cc)`, color: "#fff", padding: "12px", fontSize: "0.95rem", fontWeight: 700, borderRadius: "8px", border: "none", cursor: "pointer" }}>
                    Get Started →
                  </button>
                </a>
              </div>
            ))}
          </div>

          {/* Nonprofit / Gov discount */}
          <div style={{ marginTop: "48px", background: "linear-gradient(135deg, rgba(16,185,129,0.1), rgba(59,130,246,0.1))", border: "1px solid rgba(16,185,129,0.3)", borderRadius: "16px", padding: "32px", textAlign: "center" }}>
            <div style={{ fontSize: "2rem", marginBottom: "12px" }}>🏛️</div>
            <h3 style={{ fontSize: "1.4rem", fontWeight: 800, marginBottom: "8px" }}>Nonprofit &amp; Government: 35% Off All Plans</h3>
            <p style={{ color: "#94A3B8", marginBottom: "20px" }}>We believe in giving back. Verified nonprofits and government agencies receive 35% off all slide subscription plans and one-off pricing.</p>
            <a href="#contact">
              <button style={{ background: "linear-gradient(135deg, #10B981, #059669)", color: "#fff", padding: "12px 32px", fontSize: "0.95rem", fontWeight: 700, borderRadius: "8px", border: "none", cursor: "pointer" }}>
                Apply for Discount →
              </button>
            </a>
          </div>
        </div>
      </section>

      {/* ONE-OFF PRICING */}
      <section style={{ maxWidth: "1280px", margin: "0 auto", padding: "80px 24px" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "48px", alignItems: "center" }}>
          <div>
            <h2 style={{ fontSize: "2rem", fontWeight: 900, marginBottom: "16px" }}>Need Something One-Time?</h2>
            <p style={{ color: "#94A3B8", fontSize: "1.05rem", lineHeight: 1.7, marginBottom: "24px" }}>
              We do one-off projects, but we price them honestly. Subscriptions exist because they're better for both of us — you get consistent, high-quality output and we can plan our capacity. One-offs are available, but they're priced to reflect the setup overhead.
            </p>
            <div style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: "12px", padding: "24px", marginBottom: "24px" }}>
              <table style={{ width: "100%", borderCollapse: "collapse" }}>
                <thead>
                  <tr style={{ borderBottom: "1px solid rgba(255,255,255,0.08)" }}>
                    <th style={{ textAlign: "left", padding: "8px 0", color: "#64748B", fontSize: "0.8rem", textTransform: "uppercase", letterSpacing: "0.08em" }}>Service</th>
                    <th style={{ textAlign: "right", padding: "8px 0", color: "#64748B", fontSize: "0.8rem", textTransform: "uppercase", letterSpacing: "0.08em" }}>One-Off Rate</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    ["Single slide design", "$75–$150/slide"],
                    ["10-slide deck", "$999"],
                    ["20-slide deck", "$1,799"],
                    ["Full business plan (30+ slides)", "$2,499+"],
                    ["Flipbook conversion", "$299"],
                    ["Infographic (single)", "$399"],
                  ].map(([service, price]) => (
                    <tr key={service} style={{ borderBottom: "1px solid rgba(255,255,255,0.04)" }}>
                      <td style={{ padding: "12px 0", color: "#CBD5E1", fontSize: "0.95rem" }}>{service}</td>
                      <td style={{ padding: "12px 0", color: "#F97316", fontSize: "0.95rem", fontWeight: 700, textAlign: "right" }}>{price}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p style={{ color: "#64748B", fontSize: "0.85rem" }}>
              💡 The Growth plan ($199/mo) pays for itself in just 2 one-off slides. Most clients switch to subscriptions after their first project.
            </p>
          </div>
          <div style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: "16px", padding: "40px" }}>
            <h3 style={{ fontSize: "1.4rem", fontWeight: 800, marginBottom: "8px" }}>How It Works</h3>
            <p style={{ color: "#94A3B8", marginBottom: "28px", fontSize: "0.95rem" }}>Simple 4-step process from kickoff to delivery.</p>
            {[
              { step: "01", title: "Brand Intake", desc: "Share your logo, colors, fonts, and any existing materials. We build your brand kit." },
              { step: "02", title: "Content Brief", desc: "Tell us what the presentation needs to say. Bullet points are fine — we handle the writing and design." },
              { step: "03", title: "Design & Review", desc: "We design your slides and send for review. You give feedback, we revise." },
              { step: "04", title: "Delivery", desc: "Receive your finished files in all requested formats. Flipbook embed code included if applicable." },
            ].map((item, i) => (
              <div key={item.step} style={{ display: "flex", gap: "16px", marginBottom: i < 3 ? "24px" : "0" }}>
                <div style={{ flexShrink: 0, width: "40px", height: "40px", borderRadius: "50%", background: "rgba(249,115,22,0.15)", border: "1px solid rgba(249,115,22,0.3)", display: "flex", alignItems: "center", justifyContent: "center", color: "#F97316", fontWeight: 800, fontSize: "0.8rem" }}>{item.step}</div>
                <div>
                  <div style={{ fontWeight: 700, marginBottom: "4px" }}>{item.title}</div>
                  <div style={{ color: "#94A3B8", fontSize: "0.9rem", lineHeight: 1.5 }}>{item.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section style={{ background: "rgba(255,255,255,0.02)", borderTop: "1px solid rgba(255,255,255,0.06)", padding: "80px 0" }}>
        <div style={{ maxWidth: "800px", margin: "0 auto", padding: "0 24px" }}>
          <h2 style={{ fontSize: "2.2rem", fontWeight: 900, textAlign: "center", marginBottom: "48px" }}>Frequently Asked Questions</h2>
          {faqs.map((faq, i) => (
            <div key={i} style={{ borderBottom: "1px solid rgba(255,255,255,0.08)", overflow: "hidden" }}>
              <button
                onClick={() => setOpenFaq(openFaq === i ? null : i)}
                style={{ width: "100%", background: "none", border: "none", color: "#fff", textAlign: "left", padding: "20px 0", fontSize: "1rem", fontWeight: 600, cursor: "pointer", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                {faq.q}
                <span style={{ color: "#F97316", fontSize: "1.2rem", transition: "transform 0.3s", transform: openFaq === i ? "rotate(45deg)" : "rotate(0)" }}>+</span>
              </button>
              {openFaq === i && (
                <div style={{ color: "#94A3B8", fontSize: "0.95rem", lineHeight: 1.7, paddingBottom: "20px" }}>{faq.a}</div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* LEAD CAPTURE */}
      <section id="contact" style={{ maxWidth: "800px", margin: "0 auto", padding: "80px 24px" }}>
        <div style={{ background: "linear-gradient(135deg, rgba(249,115,22,0.08), rgba(59,130,246,0.08))", border: "1px solid rgba(249,115,22,0.2)", borderRadius: "24px", padding: "60px 48px", textAlign: "center" }}>
          <h2 style={{ fontSize: "2rem", fontWeight: 900, marginBottom: "12px" }}>Ready to Elevate Your Presentations?</h2>
          <p style={{ color: "#94A3B8", marginBottom: "40px", fontSize: "1.05rem" }}>Tell us about your project and we'll get back to you within 24 hours with a custom quote.</p>
          {submitted ? (
            <div style={{ padding: "40px", textAlign: "center" }}>
              <div style={{ fontSize: "3rem", marginBottom: "16px" }}>🎉</div>
              <h3 style={{ fontSize: "1.5rem", fontWeight: 800, marginBottom: "8px" }}>We'll be in touch soon!</h3>
              <p style={{ color: "#94A3B8" }}>Expect a response within 24 hours.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px", textAlign: "left" }}>
              {[
                { key: "name", label: "Your Name", placeholder: "Jane Smith", col: 1 },
                { key: "email", label: "Email Address", placeholder: "jane@company.com", col: 1 },
                { key: "phone", label: "Phone Number", placeholder: "(555) 000-0000", col: 1 },
                { key: "company", label: "Company Name", placeholder: "Acme Corp", col: 1 },
              ].map(field => (
                <div key={field.key}>
                  <label style={{ display: "block", fontSize: "0.85rem", fontWeight: 600, color: "#94A3B8", marginBottom: "6px" }}>{field.label}</label>
                  <input
                    type="text"
                    placeholder={field.placeholder}
                    value={(form as any)[field.key]}
                    onChange={e => setForm(f => ({ ...f, [field.key]: e.target.value }))}
                    style={{ width: "100%", background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "8px", padding: "12px 16px", color: "#fff", fontSize: "0.95rem", outline: "none", boxSizing: "border-box" }}
                  />
                </div>
              ))}
              <div style={{ gridColumn: "1 / -1" }}>
                <label style={{ display: "block", fontSize: "0.85rem", fontWeight: 600, color: "#94A3B8", marginBottom: "6px" }}>Service Interested In</label>
                <select
                  value={form.service}
                  onChange={e => setForm(f => ({ ...f, service: e.target.value }))}
                  style={{ width: "100%", background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "8px", padding: "12px 16px", color: "#fff", fontSize: "0.95rem", outline: "none" }}>
                  <option value="">Select a service...</option>
                  <option value="starter">Starter Plan — 10 slides/mo ($199/mo)</option>
                  <option value="growth">Growth Plan — 15 slides/mo ($199/mo)</option>
                  <option value="pro">Pro Plan — 30 slides/mo ($349/mo)</option>
                  <option value="agency">Agency Plan — 60 slides/mo ($599/mo)</option>
                  <option value="oneoff">One-Off Project</option>
                  <option value="flipbook">Flipbook Conversion</option>
                  <option value="bizplan">Business Plan</option>
                  <option value="gtm">Go-To-Market Plan</option>
                  <option value="nonprofit">Nonprofit / Government Discount</option>
                </select>
              </div>
              <div style={{ gridColumn: "1 / -1" }}>
                <label style={{ display: "block", fontSize: "0.85rem", fontWeight: 600, color: "#94A3B8", marginBottom: "6px" }}>Tell us about your project</label>
                <textarea
                  placeholder="What do you need? How many slides? What's the purpose? Any existing brand materials?"
                  value={form.message}
                  onChange={e => setForm(f => ({ ...f, message: e.target.value }))}
                  rows={4}
                  style={{ width: "100%", background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "8px", padding: "12px 16px", color: "#fff", fontSize: "0.95rem", outline: "none", resize: "vertical", boxSizing: "border-box" }}
                />
              </div>
              <div style={{ gridColumn: "1 / -1" }}>
                <button type="submit" style={{ width: "100%", background: "linear-gradient(135deg, #F97316, #EA580C)", color: "#fff", padding: "16px", fontSize: "1rem", fontWeight: 700, borderRadius: "8px", border: "none", cursor: "pointer" }}>
                  Get My Custom Quote →
                </button>
              </div>
            </form>
          )}
        </div>
      </section>
    </div>
  );
}
