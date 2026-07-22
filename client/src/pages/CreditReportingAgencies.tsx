// ============================================================
// /credit-reporting-agencies — Alma's homecoming page
// Targets independent credit reporting agencies (CRAs)
// The foundation industry of BBP. Founder's Foundation Deal.
// ============================================================

import { useState } from "react";
import { Link } from "wouter";
import { Phone, Mail, ArrowRight, CheckCircle2, Award, History, Users, Target, Sparkles, ShieldCheck } from "lucide-react";

const FONT = "'Plus Jakarta Sans', sans-serif";
const ORANGE = "#F97316";
const DARK = "#0d1b2a";
const WHITE = "#ffffff";
const GRAY = "#4b5563";
const BORDER = "rgba(15,23,42,0.10)";
const TEXT = "#111827";

export default function CreditReportingAgenciesPage() {
  const [email, setEmail] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div style={{ background: WHITE, minHeight: "100vh", paddingTop: 68 }}>
      {/* ── HERO — WELCOME BACK ─────────────────────────────────────────────── */}
      <section style={{ position: "relative", overflow: "hidden", background: `linear-gradient(135deg, #0a1320 0%, ${DARK} 60%, #1a2538 100%)`, padding: "100px 24px 80px" }}>
        {/* Soft orange glow */}
        <div style={{ position: "absolute", top: -120, right: -120, width: 520, height: 520, background: "radial-gradient(circle, rgba(249,115,22,0.18) 0%, transparent 70%)", filter: "blur(20px)", pointerEvents: "none" }} />
        <div style={{ position: "absolute", bottom: -100, left: -100, width: 420, height: 420, background: "radial-gradient(circle, rgba(34,197,94,0.10) 0%, transparent 70%)", filter: "blur(20px)", pointerEvents: "none" }} />

        <div style={{ maxWidth: 1160, margin: "0 auto", position: "relative", zIndex: 2 }}>
          <div style={{ textAlign: "center", marginBottom: 36 }}>
            <div style={{ display: "inline-flex", alignItems: "center", gap: 8, background: "rgba(249,115,22,0.14)", border: "1px solid rgba(249,115,22,0.35)", borderRadius: 100, padding: "6px 18px", marginBottom: 20 }}>
              <Sparkles size={14} color={ORANGE} />
              <span style={{ fontFamily: FONT, fontWeight: 800, fontSize: 12, color: ORANGE, letterSpacing: "0.12em", textTransform: "uppercase" }}>Founder's Foundation Deal — For Credit Reporting Agencies</span>
            </div>

            <h1 style={{ fontFamily: FONT, fontWeight: 900, fontSize: "clamp(40px, 6vw, 72px)", color: WHITE, lineHeight: 1.05, letterSpacing: "-0.025em", margin: "0 0 20px" }}>
              Welcome Back.
              <br />
              <span style={{ color: ORANGE }}>It's Been a While.</span>
            </h1>

            <p style={{ fontFamily: FONT, fontSize: "clamp(16px, 1.8vw, 20px)", color: "rgba(255,255,255,0.82)", lineHeight: 1.65, maxWidth: 820, margin: "0 auto 14px" }}>
              Better Business Partners was <strong style={{ color: WHITE }}>born for you</strong> in 1998. Our entire playbook came from helping
              independent credit reporting agencies dominate the mortgage broker market. <strong style={{ color: WHITE }}>We're coming home.</strong>
            </p>
            <p style={{ fontFamily: FONT, fontSize: 16, color: "rgba(255,255,255,0.65)", lineHeight: 1.6, maxWidth: 760, margin: "0 auto" }}>
              And we're building you a website that does today exactly what our system did in 1998 — but at AI speed.
            </p>
          </div>

          {/* Hero stat band */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 14, marginTop: 44, maxWidth: 900, margin: "44px auto 0" }} className="cra-hero-stats">
            {[
              { value: "1998", label: "Year BBP was founded — for CRAs" },
              { value: "28 yrs", label: "Same engine. Different tech." },
              { value: "~300K+/mo", label: "Est. extra reports the system drove industry-wide" },
              { value: "NCRA", label: "Acknowledged across the National Credit Reporting Association community" },
            ].map((s) => (
              <div key={s.label} style={{ background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.12)", borderRadius: 14, padding: "18px 16px", textAlign: "center", backdropFilter: "blur(8px)" }}>
                <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 26, color: ORANGE, lineHeight: 1 }}>{s.value}</div>
                <div style={{ fontFamily: FONT, fontSize: 12, color: "rgba(255,255,255,0.72)", marginTop: 8, lineHeight: 1.4 }}>{s.label}</div>
              </div>
            ))}
          </div>

          {/* CTAs */}
          <div style={{ display: "flex", justifyContent: "center", gap: 12, marginTop: 36, flexWrap: "wrap" }}>
            <a href="#claim" style={{ textDecoration: "none" }}>
              <button style={{ padding: "16px 30px", background: `linear-gradient(135deg, ${ORANGE}, #ea580c)`, color: WHITE, border: "none", borderRadius: 12, fontFamily: FONT, fontWeight: 800, fontSize: 16, cursor: "pointer", boxShadow: "0 10px 32px rgba(249,115,22,0.42)", display: "inline-flex", alignItems: "center", gap: 8 }}>
                Claim My Founder's Foundation Deal <ArrowRight size={18} />
              </button>
            </a>
            <a href="tel:+18016248688" style={{ textDecoration: "none" }}>
              <button style={{ padding: "16px 26px", background: "transparent", color: WHITE, border: "1.5px solid rgba(255,255,255,0.35)", borderRadius: 12, fontFamily: FONT, fontWeight: 700, fontSize: 16, cursor: "pointer", display: "inline-flex", alignItems: "center", gap: 8 }}>
                <Phone size={16} /> 801-624-8688
              </button>
            </a>
          </div>
        </div>

        <style>{`@media(max-width:840px){.cra-hero-stats{grid-template-columns:repeat(2,1fr)!important}}`}</style>
      </section>

      {/* ── THE HOMECOMING / ORIGIN ABBREVIATED ──────────────────────────────── */}
      <section style={{ padding: "80px 24px", background: WHITE }}>
        <div style={{ maxWidth: 1080, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 40 }}>
            <div style={{ display: "inline-flex", alignItems: "center", gap: 8, background: "rgba(249,115,22,0.08)", border: `1px solid rgba(249,115,22,0.25)`, borderRadius: 100, padding: "5px 16px", marginBottom: 16 }}>
              <History size={13} color={ORANGE} />
              <span style={{ fontFamily: FONT, fontWeight: 800, fontSize: 12, color: ORANGE, letterSpacing: "0.1em", textTransform: "uppercase" }}>Our Origin Is Your Industry</span>
            </div>
            <h2 style={{ fontFamily: FONT, fontWeight: 900, fontSize: "clamp(28px, 4vw, 44px)", color: TEXT, lineHeight: 1.1, letterSpacing: "-0.02em", margin: "0 0 16px" }}>
              BBP didn't start with marketing.
              <br />
              <span style={{ color: ORANGE }}>It started with credit reports.</span>
            </h2>
            <p style={{ fontFamily: FONT, fontSize: 17, color: GRAY, lineHeight: 1.65, maxWidth: 760, margin: "0 auto" }}>
              In 1998 the repositories rolled out remote-disc technology that let mortgage brokers pull three-bureau credit 24/7. Brand-new tech. Nobody knew how to sell it. We built the system that did — and that system put independent CRAs on the map across the country.
            </p>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24, marginTop: 40 }} className="cra-origin-grid">
            <div style={{ background: "#fafbff", border: `1px solid ${BORDER}`, borderRadius: 18, padding: 28 }}>
              <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 11, color: ORANGE, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 10 }}>What We Built — 1998</div>
              <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
                {[
                  "The $113,000 playbook — How to Sell More Credit Reports",
                  "13 sales techniques refined on the floor",
                  "Fax broadcast lead-gen for mortgage brokers",
                  "Training, seminars, conferences for CRAs",
                  "A proven proving-ground in San Jose — 0 → ~7,000 reports/month, 80–90 mortgage cos. in 60 days",
                ].map((item) => (
                  <li key={item} style={{ display: "flex", gap: 10, marginBottom: 10, fontFamily: FONT, fontSize: 14.5, color: "#374151", lineHeight: 1.6 }}>
                    <CheckCircle2 size={18} color={ORANGE} style={{ flexShrink: 0, marginTop: 2 }} />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div style={{ background: `linear-gradient(135deg, ${DARK} 0%, #1a2538 100%)`, borderRadius: 18, padding: 28, color: WHITE, boxShadow: "0 14px 40px rgba(0,0,0,0.2)" }}>
              <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 11, color: ORANGE, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 10 }}>What We're Building For You — 2026</div>
              <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
                {[
                  "A premium AI sales website built only for credit reporting agencies",
                  "Audience-specific pages: mortgage brokers, auto dealers, finance offices, landlords",
                  "Built-in AI chatbot that pre-qualifies broker inquiries 24/7",
                  "Lead capture wired to your existing software (Bourne, MeridianLink, Factual Data, etc.)",
                  "SEO foundation aimed at brokers actively shopping for a CRA partner",
                ].map((item) => (
                  <li key={item} style={{ display: "flex", gap: 10, marginBottom: 10, fontFamily: FONT, fontSize: 14.5, color: "rgba(255,255,255,0.85)", lineHeight: 1.6 }}>
                    <CheckCircle2 size={18} color={ORANGE} style={{ flexShrink: 0, marginTop: 2 }} />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div style={{ marginTop: 32, textAlign: "center" }}>
            <Link href="/#origin" style={{ fontFamily: FONT, fontWeight: 700, fontSize: 15, color: ORANGE, textDecoration: "none", display: "inline-flex", alignItems: "center", gap: 6 }}>
              Read the full 1998 origin story <ArrowRight size={15} />
            </Link>
          </div>
        </div>
        <style>{`@media(max-width:840px){.cra-origin-grid{grid-template-columns:1fr!important}}`}</style>
      </section>

      {/* ── THE ORIGINAL PLAYBOOK — ARTIFACT ─────────────────────────────── */}
      <section style={{ padding: "80px 24px", background: "#f8fafc", borderTop: `1px solid ${BORDER}` }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 36 }}>
            <div style={{ display: "inline-flex", alignItems: "center", gap: 8, background: "rgba(249,115,22,0.08)", border: `1px solid rgba(249,115,22,0.25)`, borderRadius: 100, padding: "5px 16px", marginBottom: 16 }}>
              <Sparkles size={13} color={ORANGE} />
              <span style={{ fontFamily: FONT, fontWeight: 800, fontSize: 12, color: ORANGE, letterSpacing: "0.1em", textTransform: "uppercase" }}>The Original Playbook — 1998</span>
            </div>
            <h2 style={{ fontFamily: FONT, fontWeight: 900, fontSize: "clamp(28px, 4vw, 42px)", color: TEXT, lineHeight: 1.1, margin: "0 0 14px" }}>
              The actual document that started this company.
            </h2>
            <p style={{ fontFamily: FONT, fontSize: 17, color: GRAY, lineHeight: 1.6, maxWidth: 760, margin: "0 auto" }}>
              Hand-built. Unrefined. It worked anyway. Acknowledged across the <strong style={{ color: TEXT }}>NCRA community</strong> and used by independent CRAs across the country to add an estimated <strong style={{ color: TEXT }}>300,000–400,000 extra credit reports per month</strong> to their volume.
            </p>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "minmax(0, 1fr) minmax(0, 1.4fr)", gap: 32, alignItems: "center" }} className="cra-manuscript-grid">
            {/* Manuscript artifact */}
            <div style={{ position: "relative" }}>
              <div style={{ position: "absolute", top: -10, left: -10, right: -10, bottom: -10, background: "linear-gradient(135deg, rgba(249,115,22,0.12), rgba(249,115,22,0.04))", borderRadius: 18, transform: "rotate(-1.5deg)" }} />
              <div style={{ position: "relative", background: WHITE, border: `1px solid ${BORDER}`, borderRadius: 14, padding: 14, boxShadow: "0 24px 50px rgba(15,23,42,0.18)" }}>
                <img
                  src="/manus-storage/manuscript-cover-1_b35ad16a.png"
                  alt="Original 1998 Credit Vision sales manuscript cover by Alma, President of Better Business Partners"
                  style={{ display: "block", width: "100%", height: "auto", borderRadius: 8, border: `1px solid ${BORDER}` }}
                  loading="lazy"
                />
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 10, padding: "0 4px" }}>
                  <span style={{ fontFamily: FONT, fontSize: 12, fontWeight: 700, color: "#6b7280", letterSpacing: "0.08em", textTransform: "uppercase" }}>Cover Page — 9-Page Original</span>
                  <span style={{ fontFamily: FONT, fontSize: 12, color: "#6b7280" }}>Monrovia, CA — 1998</span>
                </div>
              </div>
              <p style={{ fontFamily: FONT, fontSize: 13, color: "#6b7280", lineHeight: 1.5, margin: "14px 6px 0", fontStyle: "italic" }}>
                Author: Alma, President, Better Business Partners. Originally distributed via Credit Vision out of Monrovia, CA. Later expanded into a ~100-page edition with proven results.
              </p>
            </div>

            {/* Real techniques pulled from the manuscript */}
            <div>
              <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 12, color: ORANGE, letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: 14 }}>What was actually inside</div>
              <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "grid", gap: 14 }}>
                {[
                  { h: "Telemarketing Survey System", d: "A pre-planned qualifying script that grouped every prospect into buckets: Not Interested / Wants More Info / Wants to Talk / Very Interested. The same call-classification logic an SDR uses today — in 1998." },
                  { h: "The Buyer-Type Database", d: "Every contact was tagged Value / Marketer / Craftsman / Entrepreneur / Businessman / Independent. Audience-specific selling on day one — 30 years before everyone else got to it." },
                  { h: "The 616-Contacts-a-Month Math", d: "Documented how one telemarketer at 6–8 prospects per hour generates 616 contacts/month, 61 qualified, ~6 new customers — the original predictable revenue model." },
                  { h: "Product Comparison Sheets", d: "Side-by-side pages putting your features against competitors. The same conversion device top sales sites still use today — lifted directly from this playbook." },
                  { h: "Press Releases & Email Newsletters", d: "A multi-channel outreach loop — free press releases, email blasts with attached docs, fax broadcasts. Same pattern we now run with AI sites + automated email/text follow-up." },
                ].map((t) => (
                  <li key={t.h} style={{ background: WHITE, border: `1px solid ${BORDER}`, borderRadius: 12, padding: "14px 16px" }}>
                    <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 15, color: TEXT, marginBottom: 4 }}>{t.h}</div>
                    <div style={{ fontFamily: FONT, fontSize: 13.5, color: GRAY, lineHeight: 1.55 }}>{t.d}</div>
                  </li>
                ))}
              </ul>
              <div style={{ marginTop: 18, background: "rgba(249,115,22,0.06)", border: `1px solid rgba(249,115,22,0.22)`, borderRadius: 12, padding: "14px 16px" }}>
                <div style={{ fontFamily: FONT, fontSize: 14, color: TEXT, lineHeight: 1.6 }}>
                  <strong>Why this matters for you in 2026:</strong> the system in this manuscript is the same system we now build into your AI website. Telemarketing scripts → chatbot flows. Buyer-type tags → audience-specific landing pages. Comparison sheets → competitor-aware copy. Same engine. New medium.
                </div>
              </div>
            </div>
          </div>
        </div>
        <style>{`@media(max-width:900px){.cra-manuscript-grid{grid-template-columns:1fr!important}}`}</style>
      </section>

      {/* ── THE INDUSTRY TODAY — PAIN POINTS ─────────────────────────────────── */}
      <section style={{ padding: "80px 24px", background: "#f8fafc", borderTop: `1px solid ${BORDER}` }}>
        <div style={{ maxWidth: 1080, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 36 }}>
            <h2 style={{ fontFamily: FONT, fontWeight: 900, fontSize: "clamp(26px, 3.6vw, 38px)", color: TEXT, lineHeight: 1.15, margin: "0 0 14px" }}>
              We know exactly what you're dealing with.
            </h2>
            <p style={{ fontFamily: FONT, fontSize: 17, color: GRAY, lineHeight: 1.6, maxWidth: 720, margin: "0 auto" }}>
              We've been in this industry for 28 years. We've watched it consolidate, regulate, and squeeze. Most CRAs we talk to are dealing with the same five problems.
            </p>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 16 }}>
            {[
              { title: "Software vendors stopped marketing for you", desc: "The big LOS and credit platforms used to push for you. Now they're focused on the bureaus, not the resellers. You're on your own." },
              { title: "Mortgage brokers don't know you exist", desc: "Brokers go to whoever's website ranks first or whoever calls them first. Your competitor has a sales site. You have a brochure from 2014." },
              { title: "Auto dealers and finance offices are underserved", desc: "You can sell to dealers, BHPH, finance offices, landlords — but you have no funnel to reach them. They don't know they need a relationship CRA." },
              { title: "The bureaus are squeezing your margins", desc: "Repositories raise prices. Brokers shop you. You can't differentiate on price — you have to differentiate on speed, accuracy, and relationship. That requires marketing." },
              { title: "Compliance pressure on every page you build", desc: "FCRA, GLBA, CRA-specific disclosures. Generic web agencies don't know any of this. Your last vendor probably wrote copy that got you a cease-and-desist." },
              { title: "Your phone rings less every year", desc: "Brokers used to call. Now they Google. If you're not on page one for 'credit reporting agency near me' or '<your-state> mortgage credit reports' — you don't exist." },
            ].map((p) => (
              <div key={p.title} style={{ background: WHITE, border: `1px solid ${BORDER}`, borderRadius: 14, padding: 22 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 10 }}>
                  <div style={{ width: 8, height: 8, background: "#ef4444", borderRadius: "50%" }} />
                  <h3 style={{ fontFamily: FONT, fontWeight: 800, fontSize: 16, color: TEXT, margin: 0, lineHeight: 1.3 }}>{p.title}</h3>
                </div>
                <p style={{ fontFamily: FONT, fontSize: 14, color: GRAY, lineHeight: 1.6, margin: 0 }}>{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── WHAT WE BUILD FOR CRAs ───────────────────────────────────────────── */}
      <section style={{ padding: "80px 24px", background: WHITE, borderTop: `1px solid ${BORDER}` }}>
        <div style={{ maxWidth: 1080, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 40 }}>
            <div style={{ display: "inline-flex", alignItems: "center", gap: 8, background: "rgba(249,115,22,0.08)", border: `1px solid rgba(249,115,22,0.25)`, borderRadius: 100, padding: "5px 16px", marginBottom: 16 }}>
              <Target size={13} color={ORANGE} />
              <span style={{ fontFamily: FONT, fontWeight: 800, fontSize: 12, color: ORANGE, letterSpacing: "0.1em", textTransform: "uppercase" }}>Built for Credit Reporting Agencies</span>
            </div>
            <h2 style={{ fontFamily: FONT, fontWeight: 900, fontSize: "clamp(28px, 4vw, 42px)", color: TEXT, lineHeight: 1.1, margin: "0 0 14px" }}>
              A complete sales website system —
              <br />
              <span style={{ color: ORANGE }}>tuned for your industry.</span>
            </h2>
            <p style={{ fontFamily: FONT, fontSize: 17, color: GRAY, lineHeight: 1.6, maxWidth: 760, margin: "0 auto" }}>
              Not a generic site with your logo slapped on. A purpose-built sales engine for an independent credit reporting agency in 2026.
            </p>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 18, marginTop: 8 }}>
            {[
              { title: "Audience-specific landing pages", desc: "Separate pages for mortgage brokers, auto dealers, BHPH, finance offices, landlords. Each one closes a different buyer in their language." },
              { title: "AI broker-acquisition chatbot", desc: "Trained on FCRA, your turn times, your edit/dispute process, and your pricing. Answers 24/7 like your best account rep." },
              { title: "Speed-to-edit positioning", desc: "Your #1 advantage over going direct to the bureaus is edit/dispute turnaround. We build the page that proves it before they even call." },
              { title: "Compliance-aware copy", desc: "Every page reviewed against FCRA, GLBA, and your state's CRA rules. No reckless promises. No regulator headaches." },
              { title: "LOS / software integration", desc: "Lead capture wired to Bourne, MeridianLink, Factual Data, or whatever stack you run. No copy-paste between systems." },
              { title: "Local SEO foundation", desc: "Optimized for 'mortgage credit report <city>', 'tri-merge credit <state>', and broker-shopping keywords. You show up where brokers actually search." },
              { title: "Endorsement & directory listings", desc: "We help you get listed and endorsed by the relevant industry associations and software partners. (We're working on bringing back broad endorsements ourselves.)" },
              { title: "Lead nurture sequences", desc: "Auto follow-up emails and texts for every broker who fills the form. We close them while you're closing your day." },
            ].map((s, i) => (
              <div key={s.title} style={{ background: i % 2 === 0 ? "#fafbff" : WHITE, border: `1px solid ${BORDER}`, borderRadius: 14, padding: 22, transition: "transform 0.2s ease, box-shadow 0.2s ease" }}>
                <CheckCircle2 size={20} color={ORANGE} style={{ marginBottom: 10 }} />
                <h3 style={{ fontFamily: FONT, fontWeight: 800, fontSize: 16, color: TEXT, margin: "0 0 8px", lineHeight: 1.3 }}>{s.title}</h3>
                <p style={{ fontFamily: FONT, fontSize: 14, color: GRAY, lineHeight: 1.6, margin: 0 }}>{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FOUNDER'S FOUNDATION DEAL ───────────────────────────────────────── */}
      <section id="claim" style={{ padding: "90px 24px", background: `linear-gradient(135deg, ${DARK} 0%, #1a2538 100%)`, position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", top: -120, right: -120, width: 480, height: 480, background: "radial-gradient(circle, rgba(249,115,22,0.18) 0%, transparent 70%)", pointerEvents: "none" }} />

        <div style={{ maxWidth: 1080, margin: "0 auto", position: "relative", zIndex: 2 }}>
          <div style={{ textAlign: "center", marginBottom: 40 }}>
            <div style={{ display: "inline-flex", alignItems: "center", gap: 8, background: ORANGE, borderRadius: 100, padding: "6px 18px", marginBottom: 18 }}>
              <Award size={14} color={WHITE} />
              <span style={{ fontFamily: FONT, fontWeight: 800, fontSize: 12, color: WHITE, letterSpacing: "0.12em", textTransform: "uppercase" }}>The Founder's Foundation Deal</span>
            </div>
            <h2 style={{ fontFamily: FONT, fontWeight: 900, fontSize: "clamp(30px, 4vw, 46px)", color: WHITE, lineHeight: 1.1, margin: "0 0 16px" }}>
              We're investing our own money to get you back on top.
            </h2>
            <p style={{ fontFamily: FONT, fontSize: 17, color: "rgba(255,255,255,0.75)", lineHeight: 1.6, maxWidth: 760, margin: "0 auto" }}>
              This isn't a discount. This is a deal we're putting our money behind because we believe in this industry. We want <strong style={{ color: WHITE }}>at least 100 independent CRAs</strong> on this system. We'll spend our own dollars to make sure each one works.
            </p>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(270px, 1fr))", gap: 16, marginTop: 32 }}>
            {[
              { title: "Premium custom build", desc: "Not template. Not cheap. A purpose-built CRA site. Worth the price brokers will pay you to fix their files." },
              { title: "Foundation-rate locked for life", desc: "Get in now and your founding rate never goes up. As we add 100 more CRAs and prices rise, you stay locked." },
              { title: "We co-invest in your launch", desc: "We'll spend our own ad dollars during your launch window — running broker-acquisition campaigns alongside your site." },
              { title: "Dedicated CRA team", desc: "Same people who've been in this industry since 1998. No junior account rep. Direct line to leadership." },
            ].map((d) => (
              <div key={d.title} style={{ background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.14)", borderRadius: 16, padding: 22 }}>
                <ShieldCheck size={22} color={ORANGE} style={{ marginBottom: 12 }} />
                <h3 style={{ fontFamily: FONT, fontWeight: 800, fontSize: 16, color: WHITE, margin: "0 0 8px", lineHeight: 1.3 }}>{d.title}</h3>
                <p style={{ fontFamily: FONT, fontSize: 14, color: "rgba(255,255,255,0.78)", lineHeight: 1.6, margin: 0 }}>{d.desc}</p>
              </div>
            ))}
          </div>

          {/* Inline lead capture */}
          <div style={{ marginTop: 48, background: WHITE, borderRadius: 18, padding: 32, maxWidth: 720, margin: "48px auto 0", boxShadow: "0 20px 60px rgba(0,0,0,0.25)" }}>
            {!submitted ? (
              <>
                <h3 style={{ fontFamily: FONT, fontWeight: 900, fontSize: 22, color: TEXT, margin: "0 0 8px", textAlign: "center" }}>
                  Tell us about your agency.
                </h3>
                <p style={{ fontFamily: FONT, fontSize: 14, color: GRAY, lineHeight: 1.6, textAlign: "center", margin: "0 0 22px" }}>
                  One of the founders will personally call you back. No sales rep. No bot. Just a real conversation about your market.
                </p>
                <form onSubmit={handleSubmit} style={{ display: "grid", gap: 12 }}>
                  <input type="text" placeholder="Your agency name" value={companyName} onChange={(e) => setCompanyName(e.target.value)} required style={{ padding: "13px 16px", border: `1px solid ${BORDER}`, borderRadius: 10, fontFamily: FONT, fontSize: 15, color: TEXT, outline: "none" }} />
                  <input type="email" placeholder="Your email" value={email} onChange={(e) => setEmail(e.target.value)} required style={{ padding: "13px 16px", border: `1px solid ${BORDER}`, borderRadius: 10, fontFamily: FONT, fontSize: 15, color: TEXT, outline: "none" }} />
                  <button type="submit" style={{ padding: "14px 22px", background: `linear-gradient(135deg, ${ORANGE}, #ea580c)`, color: WHITE, border: "none", borderRadius: 10, fontFamily: FONT, fontWeight: 800, fontSize: 15, cursor: "pointer", boxShadow: "0 8px 24px rgba(249,115,22,0.32)" }}>
                    Claim My Founder's Foundation Deal →
                  </button>
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 14, marginTop: 6, flexWrap: "wrap" }}>
                    <span style={{ fontFamily: FONT, fontSize: 13, color: GRAY }}>Or text us directly:</span>
                    <a href="tel:+18016248688" style={{ fontFamily: FONT, fontWeight: 800, fontSize: 14, color: ORANGE, textDecoration: "none", display: "inline-flex", alignItems: "center", gap: 6 }}>
                      <Phone size={14} /> 801-624-8688
                    </a>
                  </div>
                </form>
              </>
            ) : (
              <div style={{ textAlign: "center", padding: "20px 0" }}>
                <CheckCircle2 size={48} color={ORANGE} style={{ margin: "0 auto 14px" }} />
                <h3 style={{ fontFamily: FONT, fontWeight: 900, fontSize: 22, color: TEXT, margin: "0 0 10px" }}>Welcome home.</h3>
                <p style={{ fontFamily: FONT, fontSize: 15, color: GRAY, lineHeight: 1.6, margin: 0 }}>
                  One of the founders will personally reach out within 24 hours. If you can't wait — text us at <strong style={{ color: TEXT }}>801-624-8688</strong>.
                </p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* ── ENDORSEMENT PLACEHOLDER + CREDIBILITY ────────────────────────────── */}
      <section style={{ padding: "70px 24px", background: WHITE }}>
        <div style={{ maxWidth: 1080, margin: "0 auto" }}>
          <div style={{ background: "#fafbff", border: `1px solid ${BORDER}`, borderLeft: `5px solid ${ORANGE}`, borderRadius: 14, padding: 26 }}>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1.6fr", gap: 28, alignItems: "center" }} className="cra-endorse-grid">
              <div>
                <div style={{ display: "inline-flex", alignItems: "center", gap: 6, background: "rgba(249,115,22,0.10)", borderRadius: 100, padding: "4px 12px", marginBottom: 10 }}>
                  <Users size={12} color={ORANGE} />
                  <span style={{ fontFamily: FONT, fontWeight: 800, fontSize: 11, color: ORANGE, letterSpacing: "0.1em", textTransform: "uppercase" }}>Industry Endorsements — Inbound</span>
                </div>
                <h3 style={{ fontFamily: FONT, fontWeight: 900, fontSize: 22, color: TEXT, margin: 0, lineHeight: 1.25 }}>
                  We're working with the industry associations again.
                </h3>
              </div>
              <div>
                <p style={{ fontFamily: FONT, fontSize: 15, color: GRAY, lineHeight: 1.65, margin: "0 0 8px" }}>
                  In 1998 our system was acknowledged and shared across the NCRA community. We're reconnecting with the relevant industry associations and software partners now — and working to bring back broad endorsements that benefit every CRA on this platform.
                </p>
                <p style={{ fontFamily: FONT, fontSize: 13.5, color: "#6b7280", lineHeight: 1.6, margin: 0, fontStyle: "italic" }}>
                  Want to be one of the first agencies named in the endorsement announcements? Get in now.
                </p>
              </div>
            </div>
          </div>
        </div>
        <style>{`@media(max-width:840px){.cra-endorse-grid{grid-template-columns:1fr!important}}`}</style>
      </section>

      {/* ── CLOSING ──────────────────────────────────────────────────────────── */}
      <section style={{ padding: "80px 24px", background: "#0a1320", textAlign: "center" }}>
        <div style={{ maxWidth: 840, margin: "0 auto" }}>
          <h2 style={{ fontFamily: FONT, fontWeight: 900, fontSize: "clamp(28px, 4vw, 44px)", color: WHITE, lineHeight: 1.1, margin: "0 0 16px" }}>
            This industry made BBP.
            <br />
            <span style={{ color: ORANGE }}>Let us return the favor.</span>
          </h2>
          <p style={{ fontFamily: FONT, fontSize: 17, color: "rgba(255,255,255,0.75)", lineHeight: 1.65, margin: "0 0 28px" }}>
            We want to see independent credit reporting agencies dominate again — winning brokers, dealers, finance offices, and landlords back from the direct-to-bureau channel. We have the playbook. We've got 28 years of receipts. And we're putting our own money on the line to do it.
          </p>
          <a href="#claim" style={{ textDecoration: "none" }}>
            <button style={{ padding: "16px 32px", background: `linear-gradient(135deg, ${ORANGE}, #ea580c)`, color: WHITE, border: "none", borderRadius: 12, fontFamily: FONT, fontWeight: 800, fontSize: 16, cursor: "pointer", boxShadow: "0 12px 36px rgba(249,115,22,0.42)", display: "inline-flex", alignItems: "center", gap: 8 }}>
              Claim My Founder's Foundation Deal <ArrowRight size={18} />
            </button>
          </a>
          <div style={{ marginTop: 18 }}>
            <a href="mailto:sales@wastachgroiai.com" style={{ fontFamily: FONT, fontSize: 14, color: "rgba(255,255,255,0.75)", textDecoration: "none", display: "inline-flex", alignItems: "center", gap: 6, marginRight: 22 }}>
              <Mail size={14} /> sales@wastachgroiai.com
            </a>
            <a href="tel:+18016248688" style={{ fontFamily: FONT, fontSize: 14, color: "rgba(255,255,255,0.75)", textDecoration: "none", display: "inline-flex", alignItems: "center", gap: 6 }}>
              <Phone size={14} /> 801-624-8688
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
