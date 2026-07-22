/**
 * Home — Better Business Partners LLC
 *
 * The homepage now leads with the Audience Revenue System category positioning.
 * Six canonical retail packages live at /pricing. The homepage summarizes them
 * and routes the visitor to the catalog or the $495 Revenue Opportunity Audit.
 *
 * Design rules (per Alma):
 *   - Alternating pure-black and pure-white sections. No brown. No hazy gradients.
 *   - Offer plastered everywhere — hero, sticky, mid-page, FAQ, footer.
 *   - Sales Page Formula is up TOP — anatomy graphics with the breakdown.
 *   - Interactive 20-page pick list sits high above the fold of the second screen.
 *   - 2 sharp customer proof points only. The 10-industry showcase moves to /use-cases.
 *   - Simple. Sales-first. No fluff.
 */
import { useState } from "react";
import { Link } from "wouter";
import SiteRoiCalculator from "@/components/SiteRoiCalculator";
import SectionArrow from "@/components/SectionArrow";
import { useScan } from "@/contexts/ScanContext";

const FONT = "'Plus Jakarta Sans', sans-serif";
const ORANGE = "#F97316";
const ORANGE_DARK = "#ea580c";
const BLACK = "#000000";
const WHITE = "#ffffff";

const GRAPHIC_ANATOMY = "https://d2xsxph8kpxj0f.cloudfront.net/310519663573907938/doJSz6onn7XNh5Ld5TMCTT/graphic-website-showcase-8aYZ9pPd6vi8vBG2JMmoFL.webp";
const GRAPHIC_FLOW = "https://d2xsxph8kpxj0f.cloudfront.net/310519663573907938/doJSz6onn7XNh5Ld5TMCTT/graphic-automation-flow-ZDpo6brDBB3tgQsKCKoMMk.webp";

// ─── Static section data ─────────────────────────────────────────────────────
const ANATOMY_PARTS = [
  { n: "1", t: "Bold promise headline", d: "The visitor knows in 2 seconds what you do and who it's for. No generic taglines." },
  { n: "2", t: "Audience-matched subhead", d: "Speaks directly to their pain — the same words they Google. Bounce rate drops 30–50%." },
  { n: "3", t: "One primary CTA", d: "Above the fold. Same color. Same shape. Everywhere. No 14 buttons fighting." },
  { n: "4", t: "Proof strip", d: "Star rating, real testimonials, real industries. Builds trust before they scroll." },
  { n: "5", t: "Pain → fix block", d: "We name their exact problem in their words, then show the fix. This is what closes." },
  { n: "6", t: "Feature ladder", d: "Not features — outcomes. \"More leads,\" not \"AI-powered form builder.\"" },
  { n: "7", t: "Sticky CTA", d: "Follows them as they scroll. Always 1 click from saying yes." },
  { n: "8", t: "Risk-reversal close", d: "Transparent retail pricing, real human you can call, and a clear scope on every package. Removes the last objection." },
];

const FAQS = [
  { q: "What exactly do I get?", a: "It depends on the package you choose. We offer six: Revenue Opportunity Audit ($495 one-time), Restricted Landing-Page Pilot ($595 + $95/mo), Audience Revenue Launch ($2,295 + $449/mo), Audience Revenue Engine ($3,595 + $695/mo — our most popular), AI Growth System ($7,495 + $1,395/mo), and Custom AI Revenue Platform ($14,995 + $2,795/mo). Each package's deliverables, audience pages, AI features, and included support hours are listed in full at /pricing." },
  { q: "How does billing work?", a: "Each package has a one-time setup fee plus a monthly retainer, both stated up front on the /pricing page. The setup is paid at kickoff and we start building the same week. The monthly retainer covers hosting, ongoing improvements, AI/automation infrastructure, and the support hours included in your package. There are no surprise fees — if a scope change is needed mid-engagement we quote it before any work happens." },
  { q: "Is the price locked in?", a: "Yes — the retail price you sign up at is your rate. We use one canonical retail price list across BBP, Wasatch ROI AI, and any referral partner site that hosts our catalog. You can scale up to a larger package at any time and we'll credit the work already done; no double-charging, no resetting." },
  { q: "What about email — do I get a business email too?", a: "Domain hosting is included in your monthly. Your business email (you@yourbusiness.com) lives on Google Workspace, Microsoft 365, or Zoho — you set up that account directly with the provider, in your own name, so it stays in your control. We walk you through the whole setup the day your domain points at the new site — it's about a 10-minute job." },
  { q: "Can I add more pages or features later?", a: "Yes — every package has add-ons listed at /pricing: extra audience pages, AI chatbot, lead-router forms, ROI calculator, CRM-light workflow, dashboard/portal, AI sales messaging, AI phone agent, and managed IT/cybersecurity. Add them anytime; we'll quote and roll them into your next billing cycle." },
  { q: "How fast do you actually launch?", a: "First draft goes live in days for the smaller packages and within 2–4 weeks for the Engine and Growth tiers. The Custom AI Revenue Platform is scoped per-engagement. Timeline is committed in writing at kickoff." },
  { q: "Do I keep my content and domain?", a: "Your domain, your business content, and your brand stay yours. We host and maintain the site as part of the monthly retainer. If you ever leave, we hand off your content cleanly." },
  { q: "Why are sales pages different from regular pages?", a: "A regular About page tries to please everyone. A sales page is built for ONE type of buyer — their pain, their proof, their CTA. Done right, sales pages convert 2–4× better than a generic homepage. That's why every package builds around audience-targeted pages." },
  { q: "What if I already have a website?", a: "Even better — you keep your URL and any SEO you've built. We rebuild around audience-targeted sales pages, migrate the domain, and turn off the old one in one move." },
];

// ─── Component ──────────────────────────────────────────────────────────────
export default function Home() {
  const { openScan } = useScan();
  return (
    <div style={{ fontFamily: FONT, background: WHITE }}>

      {/* ════════════════════════════════════════════════════════════════════ */}
      {/* 1. HERO — pure black with the offer                                  */}
      {/* ════════════════════════════════════════════════════════════════════ */}
      <Section bg={BLACK} pad="80px 24px 64px">
        <div style={{ maxWidth: 1100, margin: "0 auto", textAlign: "center" }}>
          <Pill>The Audience Revenue System</Pill>
          <h1
            style={{
              fontFamily: FONT,
              fontWeight: 900,
              fontSize: "clamp(40px, 6vw, 76px)",
              lineHeight: 1.02,
              letterSpacing: "-0.035em",
              color: WHITE,
              margin: "18px auto 14px",
              maxWidth: 980,
            }}
          >
            Websites engineered to <span style={{ color: ORANGE }}>turn audiences into revenue.</span>
          </h1>
          <p
            style={{
              fontFamily: FONT,
              fontSize: "clamp(18px, 1.8vw, 22px)",
              color: "rgba(255,255,255,0.78)",
              lineHeight: 1.55,
              maxWidth: 820,
              margin: "0 auto 28px",
            }}
          >
            Six packages, one canonical price list. From a $495 Revenue Opportunity Audit to a $14,995 Custom AI Revenue Platform — pick the system that fits your stage, scale as you grow.
          </p>
          <CTARow>
            <a href="/pricing" style={btnPrimary()}>See Pricing</a>
            <a href="/contact?package=revenue-opportunity-audit" style={{ ...btnGhostDark(), border: "1px solid rgba(255,255,255,0.18)", textDecoration: "none" }}>
              Run My Revenue Audit
            </a>
          </CTARow>
          <div style={{ fontFamily: FONT, fontSize: 14, color: "rgba(255,255,255,0.6)", marginTop: 20 }}>
            One retail price · Same on every site that hosts our catalog · Referral partners earn 20% for life
          </div>
        </div>
      </Section>

      {/* Big curved arrow taking the eye from the hero down to the ROI math. */}
      <SectionArrow direction="right" bg="#000000" />

      {/* ════════════════════════════════════════════════════════════════════ */}
      {/* 1.5. SITE ROI CALCULATOR — the math, right under the hero            */}
      {/* ════════════════════════════════════════════════════════════════════ */}
      <SiteRoiCalculator />

      {/* ════════════════════════════════════════════════════════════════════ */}
      {/* 2. SALES PAGE FORMULA — pure white, the anatomy + graphics           */}
      {/* ════════════════════════════════════════════════════════════════════ */}
      <Section bg={WHITE} pad="96px 24px">
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 56 }}>
            <Pill light>The Sales Page Formula</Pill>
            <h2
              style={{
                fontFamily: FONT,
                fontWeight: 900,
                fontSize: "clamp(32px, 4vw, 50px)",
                lineHeight: 1.08,
                letterSpacing: "-0.02em",
                color: BLACK,
                margin: "16px auto 12px",
                maxWidth: 880,
              }}
            >
              Why our pages convert when others don't.
            </h2>
            <p
              style={{
                fontFamily: FONT,
                fontSize: 18,
                color: "#555",
                lineHeight: 1.6,
                maxWidth: 720,
                margin: "0 auto",
              }}
            >
              Every sales page we build follows this exact anatomy — refined across hundreds of small-business websites. Each section has a job. Together they turn cold traffic into booked calls.
            </p>
          </div>

          {/* Two big graphics, side-by-side on desktop, stacked on mobile */}
          <div
            className="formula-grid"
            style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 32, marginBottom: 56 }}
          >
            <FormulaCard
              src={GRAPHIC_ANATOMY}
              alt="Anatomy of a high-converting sales page"
              title="The page anatomy"
              caption="Every block on the page has a single job. We diagram it so you can see why it converts."
            />
            <FormulaCard
              src={GRAPHIC_FLOW}
              alt="Customer journey flow across audience pages"
              title="The visitor journey"
              caption="Each audience page hands off to a chatbot or CTA matched to that buyer. No dead-ends."
            />
          </div>

          {/* 8-part breakdown */}
          <div
            className="formula-breakdown"
            style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 20 }}
          >
            {ANATOMY_PARTS.map((p) => (
              <div key={p.n} style={{ background: "#fafafa", padding: 22, borderRadius: 14, border: "1.5px solid #eee" }}>
                <div
                  style={{
                    width: 36, height: 36, borderRadius: 8,
                    background: `linear-gradient(135deg, ${ORANGE}, ${ORANGE_DARK})`,
                    color: WHITE, fontFamily: FONT, fontWeight: 900, fontSize: 16,
                    display: "flex", alignItems: "center", justifyContent: "center",
                    marginBottom: 12,
                  }}
                >
                  {p.n}
                </div>
                <h4 style={{ fontFamily: FONT, fontWeight: 800, fontSize: 16, color: BLACK, margin: "0 0 6px" }}>{p.t}</h4>
                <p style={{ fontFamily: FONT, fontSize: 13.5, color: "#555", lineHeight: 1.55, margin: 0 }}>{p.d}</p>
              </div>
            ))}
          </div>

          <div style={{ textAlign: "center", marginTop: 48 }}>
            <a href="/pricing" style={btnPrimary()}>See All Six Packages →</a>
            <p style={{ fontFamily: FONT, fontSize: 13, color: "#777", marginTop: 10 }}>
              Every package builds around audience-targeted sales pages. Pick the one that fits your stage.
            </p>
          </div>
        </div>
      </Section>

      {/* Zig: white → white, arrow swings left into the catalog summary. */}
      <SectionArrow direction="left" bg="#ffffff" />

      {/* ════════════════════════════════════════════════════════════════════ */}
      {/* 4. THE CATALOG — pure black, six packages summary                    */}
      {/* ════════════════════════════════════════════════════════════════════ */}
      <Section bg={BLACK} pad="96px 24px">
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 40 }}>
            <Pill>The catalog</Pill>
            <h2
              style={{
                fontFamily: FONT,
                fontWeight: 900,
                fontSize: "clamp(32px, 4vw, 50px)",
                lineHeight: 1.08,
                letterSpacing: "-0.02em",
                color: WHITE,
                margin: "16px auto 12px",
                maxWidth: 880,
              }}
            >
              Six packages. One canonical price list.
            </h2>
            <p style={{ fontFamily: FONT, fontSize: 18, color: "rgba(255,255,255,0.72)", lineHeight: 1.6, maxWidth: 720, margin: "0 auto" }}>
              From a single-session audit to a full custom AI revenue platform — every package shows its setup fee and monthly retainer up front. Same retail prices on BBP, Wasatch ROI AI, and any partner site.
            </p>
          </div>

          <div
            className="deal-grid"
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(3, 1fr)",
              gap: 16,
              alignItems: "stretch",
            }}
          >
            {[
              { name: "Revenue Opportunity Audit", setup: "$495", monthly: "one-time", note: "Full audit + ROI roadmap" },
              { name: "Restricted Landing-Page Pilot", setup: "$595", monthly: "+ $95/mo", note: "Single-page proof of concept" },
              { name: "Audience Revenue Launch", setup: "$2,295", monthly: "+ $449/mo", note: "Multi-page audience site" },
              { name: "Audience Revenue Engine", setup: "$3,595", monthly: "+ $695/mo", note: "Most popular — full system", featured: true },
              { name: "AI Growth System", setup: "$7,495", monthly: "+ $1,395/mo", note: "AI sales + automation stack" },
              { name: "Custom AI Revenue Platform", setup: "$14,995", monthly: "+ $2,795/mo", note: "Bespoke enterprise build" },
            ].map((p) => (
              <div key={p.name} style={{
                background: p.featured ? `linear-gradient(180deg, rgba(249,115,22,0.10), rgba(249,115,22,0.02))` : "rgba(255,255,255,0.04)",
                border: p.featured ? `2px solid ${ORANGE}` : "1.5px solid rgba(255,255,255,0.10)",
                borderRadius: 16,
                padding: 24,
                position: "relative",
              }}>
                {p.featured && (
                  <div style={{ position: "absolute", top: -10, left: "50%", transform: "translateX(-50%)", background: ORANGE, color: WHITE, fontFamily: FONT, fontWeight: 900, fontSize: 10, padding: "4px 10px", borderRadius: 100, letterSpacing: "0.08em" }}>
                    MOST POPULAR
                  </div>
                )}
                <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 16, color: WHITE, marginBottom: 10, lineHeight: 1.25 }}>{p.name}</div>
                <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 28, color: ORANGE, lineHeight: 1, marginBottom: 4 }}>{p.setup}</div>
                <div style={{ fontFamily: FONT, fontSize: 14, color: "rgba(255,255,255,0.65)", marginBottom: 12 }}>{p.monthly}</div>
                <div style={{ fontFamily: FONT, fontSize: 13.5, color: "rgba(255,255,255,0.55)", lineHeight: 1.5 }}>{p.note}</div>
              </div>
            ))}
          </div>

          <div style={{ textAlign: "center", marginTop: 40 }}>
            <a href="/pricing" style={btnPrimary({ big: true })}>See Full Catalog & Add-ons →</a>
            <p style={{ fontFamily: FONT, fontSize: 13, color: "rgba(255,255,255,0.5)", marginTop: 12 }}>
              All six packages, nine add-ons, and FAQ at /pricing.
            </p>
          </div>
        </div>
      </Section>

      {/* Zig: arrow swings left out of the black deal toward the white proof. */}
      <SectionArrow direction="left" bg="#000000" />

      {/* ════════════════════════════════════════════════════════════════════ */}
      {/* 5. PROOF — white, just 2 sharp customer quotes + a real stat strip   */}
      {/* ════════════════════════════════════════════════════════════════════ */}
      <Section bg={WHITE} pad="96px 24px">
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 48 }}>
            <Pill light>Proof</Pill>
            <h2
              style={{
                fontFamily: FONT,
                fontWeight: 900,
                fontSize: "clamp(32px, 4vw, 50px)",
                lineHeight: 1.08,
                letterSpacing: "-0.02em",
                color: BLACK,
                margin: "16px auto 0",
                maxWidth: 880,
              }}
            >
              Owners stop "doing marketing." Leads come anyway.
            </h2>
          </div>

          <div className="proof-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24, marginBottom: 40 }}>
            <Quote
              stars={5}
              quote="Leads doubled in the first month. The 10 audience pages just convert — finally a site that talks like a salesperson, not a brochure."
              who="Marcus T."
              title="Roofing Co. Owner — Tampa, FL"
            />
            <Quote
              stars={5}
              quote="Alma actually picks up the phone. We made our first month back the first week and the chatbot books 6+ consults a week now."
              who="Priya S."
              title="Med Spa CEO — Scottsdale, AZ"
            />
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(4, 1fr)",
              gap: 16,
              padding: 28,
              background: "#fafafa",
              borderRadius: 16,
              border: "1.5px solid #eee",
            }}
            className="stats-row"
          >
            <Stat n="2–4×" l="Conversion lift" />
            <Stat n="20" l="Pages built per site" />
            <Stat n="< 7 days" l="To go live" />
            <Stat n="$0" l="Hidden fees, ever" />
          </div>

          <div style={{ textAlign: "center", marginTop: 36 }}>
            <Link href="/use-cases" style={btnGhostLight()}>See full client examples →</Link>
          </div>
        </div>
      </Section>

      {/* Zag: arrow swings right out of the white proof toward the black HIW. */}
      <SectionArrow direction="right" bg="#ffffff" />

      {/* ════════════════════════════════════════════════════════════════════ */}
      {/* 6. HOW IT WORKS — pure black, four short steps                       */}
      {/* ════════════════════════════════════════════════════════════════════ */}
      <Section bg={BLACK} pad="96px 24px">
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 56 }}>
            <Pill>How it works</Pill>
            <h2
              style={{
                fontFamily: FONT,
                fontWeight: 900,
                fontSize: "clamp(32px, 4vw, 50px)",
                lineHeight: 1.08,
                letterSpacing: "-0.02em",
                color: WHITE,
                margin: "16px auto 0",
                maxWidth: 880,
              }}
            >
              Four steps. No proposals.
            </h2>
          </div>
          <div
            className="how-grid"
            style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 18 }}
          >
            {[
              { n: "1", t: "Pick your package", d: "Browse the catalog at /pricing and choose the package that fits your stage — from a $495 audit to a $14,995 platform." },
              { n: "2", t: "Kick off onboarding", d: "We confirm scope, collect the brief, and start building the same week. Setup fees and monthly retainers are stated up front for every package." },
              { n: "3", t: "First draft in days", d: "We build using the Audience Sales Page Formula. Iterate over the next 30 days based on what your real traffic does." },
              { n: "4", t: "We mark you live", d: "Hosting, updates, AI assistant, monthly consulting — all rolled into the package. Scale up at any time." },
            ].map((s) => (
              <div key={s.n} style={{ background: "rgba(255,255,255,0.04)", border: "1.5px solid rgba(255,255,255,0.10)", padding: 24, borderRadius: 14 }}>
                <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 40, color: ORANGE, lineHeight: 1, marginBottom: 10 }}>{s.n}</div>
                <h4 style={{ fontFamily: FONT, fontWeight: 800, fontSize: 18, color: WHITE, margin: "0 0 6px" }}>{s.t}</h4>
                <p style={{ fontFamily: FONT, fontSize: 14.5, color: "rgba(255,255,255,0.68)", lineHeight: 1.55, margin: 0 }}>{s.d}</p>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* Zig: arrow swings left out of the black HIW toward the white FAQ. */}
      <SectionArrow direction="left" bg="#000000" />

      {/* ════════════════════════════════════════════════════════════════════ */}
      {/* 7. FAQ — pure white                                                  */}
      {/* ════════════════════════════════════════════════════════════════════ */}
      <Section bg={WHITE} pad="96px 24px">
        <div style={{ maxWidth: 800, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 40 }}>
            <Pill light>FAQ</Pill>
            <h2
              style={{
                fontFamily: FONT,
                fontWeight: 900,
                fontSize: "clamp(32px, 4vw, 46px)",
                lineHeight: 1.08,
                letterSpacing: "-0.02em",
                color: BLACK,
                margin: "16px auto 0",
              }}
            >
              Quick answers.
            </h2>
          </div>
          <div>
            {FAQS.map((f, i) => <FAQItem key={i} q={f.q} a={f.a} />)}
          </div>
        </div>
      </Section>

      {/* Zag: final arrow swings right toward the black close. */}
      <SectionArrow direction="right" bg="#ffffff" />

      {/* ════════════════════════════════════════════════════════════════════ */}
      {/* 8. FINAL CTA — pure black                                            */}
      {/* ════════════════════════════════════════════════════════════════════ */}
      <Section bg={BLACK} pad="96px 24px">
        <div style={{ maxWidth: 880, margin: "0 auto", textAlign: "center" }}>
          <h2
            style={{
              fontFamily: FONT,
              fontWeight: 900,
              fontSize: "clamp(36px, 5vw, 62px)",
              lineHeight: 1.04,
              letterSpacing: "-0.03em",
              color: WHITE,
              margin: "0 auto 18px",
            }}
          >
            Six packages. One price list.<br />
            <span style={{ color: ORANGE }}>Pick yours.</span>
          </h2>
          <p style={{ fontFamily: FONT, fontSize: 18, color: "rgba(255,255,255,0.72)", lineHeight: 1.6, margin: "0 auto 28px", maxWidth: 640 }}>
            From a Revenue Opportunity Audit to a Custom AI Revenue Platform — the same canonical retail prices on every BBP and partner site.
          </p>
          <CTARow>
            <a href="/pricing" style={btnPrimary({ big: true })}>See All Packages →</a>
            <a href="tel:+18016248688" style={btnGhostDark()}>Or call Alma: 801-624-8688</a>
          </CTARow>
          <div style={{ fontFamily: FONT, fontSize: 13.5, color: "rgba(255,255,255,0.5)", marginTop: 16 }}>
            ✓ One canonical retail price &nbsp;·&nbsp; ✓ Setup + monthly stated up front &nbsp;·&nbsp; ✓ Scale up any time
          </div>
        </div>
      </Section>

      {/* Responsive */}
      <style>{`
        @media (max-width: 980px) {
          .formula-grid, .deal-grid, .proof-grid { grid-template-columns: 1fr !important; }
          .formula-breakdown { grid-template-columns: repeat(2, 1fr) !important; }
          .how-grid { grid-template-columns: repeat(2, 1fr) !important; }
          .stats-row { grid-template-columns: repeat(2, 1fr) !important; }
        }
        @media (max-width: 560px) {
          .formula-breakdown, .how-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  );
}

// ─── Local pieces ────────────────────────────────────────────────────────────
function Section({
  bg, pad, id, children,
}: { bg: string; pad: string; id?: string; children: React.ReactNode }) {
  return (
    <section id={id} style={{ background: bg, padding: pad }}>
      {children}
    </section>
  );
}

function Pill({ children, light }: { children: React.ReactNode; light?: boolean }) {
  return (
    <span
      style={{
        display: "inline-block",
        background: light ? "rgba(249,115,22,0.08)" : "rgba(249,115,22,0.12)",
        border: `1px solid ${light ? "rgba(249,115,22,0.25)" : "rgba(249,115,22,0.35)"}`,
        color: ORANGE,
        fontFamily: FONT,
        fontWeight: 800,
        fontSize: 12,
        letterSpacing: "0.12em",
        textTransform: "uppercase",
        padding: "6px 14px",
        borderRadius: 100,
      }}
    >
      {children}
    </span>
  );
}

function CTARow({ children }: { children: React.ReactNode }) {
  return (
    <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap", marginBottom: 12 }}>
      {children}
    </div>
  );
}

function btnPrimary(opts?: { big?: boolean; width?: string; textAlign?: "center" }): React.CSSProperties {
  return {
    display: "inline-block",
    background: `linear-gradient(135deg, ${ORANGE}, ${ORANGE_DARK})`,
    color: WHITE,
    fontFamily: FONT,
    fontWeight: 900,
    fontSize: opts?.big ? 18 : 16,
    padding: opts?.big ? "18px 32px" : "14px 24px",
    borderRadius: 12,
    textDecoration: "none",
    boxShadow: "0 10px 28px rgba(249,115,22,0.45)",
    letterSpacing: "0.01em",
    width: opts?.width,
    textAlign: opts?.textAlign,
  };
}

function btnGhostDark(): React.CSSProperties {
  return {
    display: "inline-block",
    background: "rgba(255,255,255,0.06)",
    border: "1.5px solid rgba(255,255,255,0.22)",
    color: WHITE,
    fontFamily: FONT,
    fontWeight: 700,
    fontSize: 15,
    padding: "13px 22px",
    borderRadius: 12,
    textDecoration: "none",
  };
}

function btnGhostLight(): React.CSSProperties {
  return {
    display: "inline-block",
    background: "#fff",
    border: "1.5px solid #e5e7eb",
    color: BLACK,
    fontFamily: FONT,
    fontWeight: 700,
    fontSize: 15,
    padding: "13px 22px",
    borderRadius: 12,
    textDecoration: "none",
  };
}

function Trust({ dark }: { dark?: boolean }) {
  const muted = dark ? "rgba(255,255,255,0.55)" : "#777";
  return (
    <div style={{ display: "flex", gap: 20, justifyContent: "center", flexWrap: "wrap", marginTop: 18, fontFamily: FONT, fontSize: 13.5, color: muted }}>
      <span>Six packages, one price list</span>
      <span>·</span>
      <span>Setup + monthly stated up front</span>
      <span>·</span>
      <span>Referral partners earn 20% for life</span>
      <span>·</span>
      <span>Built by the BBP team, with Alma in the chair</span>
    </div>
  );
}

function FormulaCard({ src, alt, title, caption }: { src: string; alt: string; title: string; caption: string }) {
  return (
    <div style={{ background: "#fff", border: "1.5px solid #eee", borderRadius: 18, overflow: "hidden", boxShadow: "0 6px 24px rgba(0,0,0,0.05)" }}>
      <div style={{ background: "#f7f7f9", padding: 14 }}>
        <img
          src={src}
          alt={alt}
          loading="lazy"
          style={{ display: "block", width: "100%", height: "auto", borderRadius: 10 }}
        />
      </div>
      <div style={{ padding: "20px 24px 24px" }}>
        <h3 style={{ fontFamily: FONT, fontWeight: 800, fontSize: 20, color: BLACK, margin: "0 0 6px" }}>{title}</h3>
        <p style={{ fontFamily: FONT, fontSize: 15, color: "#555", lineHeight: 1.55, margin: 0 }}>{caption}</p>
      </div>
    </div>
  );
}

function CompareRow({ label, value, sub }: { label: string; value: string; sub: string }) {
  return (
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", padding: "14px 0", borderBottom: "1px solid rgba(255,255,255,0.08)" }}>
      <div>
        <div style={{ fontFamily: FONT, fontWeight: 700, color: WHITE, fontSize: 15 }}>{label}</div>
        <div style={{ fontFamily: FONT, fontSize: 12.5, color: "rgba(255,255,255,0.5)", marginTop: 2 }}>{sub}</div>
      </div>
      <div style={{ fontFamily: FONT, fontWeight: 700, color: "rgba(255,255,255,0.85)", fontSize: 15, textAlign: "right", whiteSpace: "nowrap" }}>{value}</div>
    </div>
  );
}

function Quote({ stars, quote, who, title }: { stars: number; quote: string; who: string; title: string }) {
  return (
    <div style={{ background: "#fafafa", border: "1.5px solid #eee", borderRadius: 16, padding: 28 }}>
      <div style={{ color: ORANGE, marginBottom: 12, letterSpacing: 2, fontSize: 16 }}>{"★".repeat(stars)}</div>
      <p style={{ fontFamily: FONT, fontSize: 17, color: BLACK, lineHeight: 1.5, margin: "0 0 16px", fontStyle: "italic" }}>"{quote}"</p>
      <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 14.5, color: BLACK }}>{who}</div>
      <div style={{ fontFamily: FONT, fontSize: 13, color: "#777" }}>{title}</div>
    </div>
  );
}

function Stat({ n, l }: { n: string; l: string }) {
  return (
    <div style={{ textAlign: "center" }}>
      <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 32, color: BLACK, lineHeight: 1, marginBottom: 4, letterSpacing: "-0.02em" }}>{n}</div>
      <div style={{ fontFamily: FONT, fontSize: 13, color: "#666", fontWeight: 600 }}>{l}</div>
    </div>
  );
}

function FAQItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div style={{ borderBottom: "1px solid #e5e7eb" }}>
      <button
        onClick={() => setOpen(!open)}
        style={{ width: "100%", textAlign: "left", background: "none", border: "none", cursor: "pointer", padding: "20px 0", display: "flex", justifyContent: "space-between", alignItems: "center", gap: 16 }}
      >
        <span style={{ fontFamily: FONT, fontWeight: 700, fontSize: 17, color: BLACK, lineHeight: 1.4 }}>{q}</span>
        <span style={{ fontFamily: FONT, fontSize: 22, color: ORANGE, flexShrink: 0, transition: "transform 0.2s", transform: open ? "rotate(45deg)" : "none" }}>+</span>
      </button>
      {open && (
        <p style={{ fontFamily: FONT, fontSize: 15.5, color: "#444", lineHeight: 1.7, margin: "0 0 20px" }}>{a}</p>
      )}
    </div>
  );
}
