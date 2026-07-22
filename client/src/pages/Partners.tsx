/**
 * /partners — Better Business Partners Referral Partner Program (public marketing page)
 *
 * IMPORTANT: This is a *closed-recruit* program. Only Alma (and the platform
 * owner under the hood) can recruit new partners. The public /partners page
 * therefore does NOT have an "Apply" button. Instead, every CTA points at
 * "Talk to Alma" so a self-motivated prospect reaches a human who can decide
 * whether to issue them a recruit code.
 *
 * Commission contract (locked May 23, 2026):
 *   - 30% of the $495 setup fee  → $148.50 the month after the customer's card clears
 *   - 10% of every $495/mo invoice for the LIFETIME of the customer → $49.50/mo
 *   - Activity rule: partner must bring ≥1 paying referral whose lifetime billing
 *     in any rolling 12-month window is ≥$3,000, otherwise their subscription
 *     commissions pause until they do.
 *
 * All commission numbers on this page are sourced from shared/pricing.ts so they
 * stay in lockstep with the engine. (Resellable Platform Rule: when we tenant-ize,
 * these constants will move to a per-tenant program_config row.)
 *
 * Brand literals are tagged with TENANT-LITERAL so they're easy to find when we
 * tenant-ize this for resale to customers (e.g. GPS 365).
 */
import { Link } from "wouter";
import { ArrowRight, Check, DollarSign, Repeat, ShieldCheck, Zap, Phone, Mail } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PartnerEarningsCalculator from "@/components/PartnerEarningsCalculator";
import {
  PARTNER_SETUP_COMMISSION_DOLLARS,
  PARTNER_SUBSCRIPTION_COMMISSION_DOLLARS,
  PARTNER_ACTIVITY_RULE_MIN_DOLLARS,
  PARTNER_ACTIVITY_RULE_WINDOW_DAYS,
  WEBSITE_SETUP_DOLLARS,
  WEBSITE_MONTHLY_DOLLARS,
} from "@shared/pricing";

const FONT = "'Plus Jakarta Sans', sans-serif";
const ORANGE = "#F97316";
const ORANGE_DARK = "#ea580c";
const DARK = "#0a0a14";

// TENANT-LITERAL — replace with tenants[i].support_phone when multi-tenant
const SUPPORT_PHONE_DISPLAY = "801-624-8688";
const SUPPORT_PHONE_TEL = "+18016248688";
// TENANT-LITERAL — replace with tenants[i].support_email when multi-tenant
const SUPPORT_EMAIL = "sales@wastachgroiai.com";
// TENANT-LITERAL — replace with tenants[i].name when multi-tenant
const BRAND_NAME = "Better Business Partners";

// Earnings illustrated for 10 active referrals over 12 months.
const TEN_REFERRAL_YEAR_ONE =
  10 * PARTNER_SETUP_COMMISSION_DOLLARS +
  10 * PARTNER_SUBSCRIPTION_COMMISSION_DOLLARS * 12;
const TEN_REFERRAL_YEAR_TWO_PASSIVE =
  10 * PARTNER_SUBSCRIPTION_COMMISSION_DOLLARS * 12;

const fmtUSD = (n: number) =>
  n.toLocaleString("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });
const fmtUSDCents = (n: number) =>
  n.toLocaleString("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 2 });

const HOW_IT_WORKS = [
  {
    n: "1",
    title: "We invite you in",
    body: `${BRAND_NAME} runs a closed referral program — Alma issues you a one-time invite link after a quick conversation. No résumé, no interview, just a yes from a human.`,
  },
  {
    n: "2",
    title: "60-second sign-up + Stripe Connect",
    body: "Your link takes you to a 60-second form. Stripe Connect handles your W-9, 1099-NEC, identity check, and bank deposit setup so you get paid clean and on time.",
  },
  {
    n: "3",
    title: "Refer. We close. You collect for life.",
    body: "Send your personal link, QR, or e-card to anyone you think needs an audience-revenue website. We close the deal, build the site, and pay you for the lifetime of the customer.",
  },
];

const FAQ = [
  {
    q: "How is the commission calculated?",
    a: `30% of the ${fmtUSD(WEBSITE_SETUP_DOLLARS)} setup fee (${fmtUSDCents(PARTNER_SETUP_COMMISSION_DOLLARS)}) the month after your referral's card clears, plus 10% of every ${fmtUSD(WEBSITE_MONTHLY_DOLLARS)}/mo invoice (${fmtUSDCents(PARTNER_SUBSCRIPTION_COMMISSION_DOLLARS)}/mo) for as long as that customer stays a client. No cap.`,
  },
  {
    q: "When do I get paid?",
    a: "Setup commissions: paid monthly, the month after the customer's card clears (we hold 30 days for refund / chargeback risk). Subscription commissions: paid quarterly via Stripe Connect direct deposit. Stripe issues your 1099-NEC at year-end automatically.",
  },
  {
    q: "Why a closed program? Can I refer a friend who wants to be a partner too?",
    a: `For now, only Alma recruits new partners — we're protecting the quality of the program. If you have someone you think would be a great fit, please introduce them to ${SUPPORT_EMAIL} and we'll take it from there.`,
  },
  {
    q: "Is there an activity rule?",
    a: `Yes — to keep your subscription commissions flowing, you need at least one paying referral whose lifetime billing in any rolling ${PARTNER_ACTIVITY_RULE_WINDOW_DAYS}-day window is at least ${fmtUSD(PARTNER_ACTIVITY_RULE_MIN_DOLLARS)}. If you go quiet for a year, your monthlies pause until you bring in new business. Setup commissions you've already earned are never clawed back.`,
  },
  {
    q: "What if my referral cancels?",
    a: "Setup commission stays yours once the 30-day clearance window passes. Subscription commissions stop the month they cancel. Fair both ways, no clawback.",
  },
  {
    q: "Do I need to be in tech, marketing, or sales?",
    a: "No. Our most successful partners are realtors, accountants, chamber-of-commerce members, and franchise owners who already know lots of small-business owners. You introduce, we close.",
  },
];

export default function Partners() {
  return (
    <div style={{ background: "#fafafa", minHeight: "100vh" }}>
      <Navbar />

      {/* HERO */}
      <section
        style={{
          padding: "80px 24px 48px",
          background: `linear-gradient(180deg, ${DARK} 0%, #1a0a05 100%)`,
          color: "white",
          textAlign: "center",
        }}
      >
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 8,
            background: "rgba(249,115,22,0.15)",
            border: "1px solid rgba(249,115,22,0.35)",
            borderRadius: 100,
            padding: "6px 14px",
            fontFamily: FONT,
            fontSize: 12.5,
            fontWeight: 800,
            color: "#fbbf24",
            letterSpacing: "0.06em",
            textTransform: "uppercase",
            marginBottom: 20,
          }}
        >
          <Zap size={14} /> Closed Referral Partner Program
        </div>
        <h1
          style={{
            fontFamily: FONT,
            fontWeight: 900,
            fontSize: "clamp(36px, 6vw, 64px)",
            lineHeight: 1.05,
            letterSpacing: "-0.03em",
            margin: "0 auto 16px",
            maxWidth: 920,
          }}
        >
          Refer businesses to us.{" "}
          <span
            style={{
              background: `linear-gradient(135deg, ${ORANGE}, #fb923c)`,
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            We pay you for life.
          </span>
        </h1>
        <p
          style={{
            fontFamily: FONT,
            fontSize: "clamp(16px, 1.7vw, 20px)",
            color: "rgba(255,255,255,0.78)",
            lineHeight: 1.55,
            margin: "0 auto 28px",
            maxWidth: 720,
          }}
        >
          <strong style={{ color: "white" }}>30% of the {fmtUSD(WEBSITE_SETUP_DOLLARS)} setup ({fmtUSDCents(PARTNER_SETUP_COMMISSION_DOLLARS)})</strong> the month after their card clears, plus <strong style={{ color: "white" }}>10% of every {fmtUSD(WEBSITE_MONTHLY_DOLLARS)}/mo invoice ({fmtUSDCents(PARTNER_SUBSCRIPTION_COMMISSION_DOLLARS)}/mo) for the lifetime of the customer</strong>. Paid via Stripe Connect.
        </p>

        {/* Talk-to-a-human CTA — replaces the old public Apply button */}
        <div style={{ display: "inline-flex", gap: 12, flexWrap: "wrap", justifyContent: "center" }}>
          <a href={`tel:${SUPPORT_PHONE_TEL}`} style={{ textDecoration: "none" }}>
            <button
              data-testid="partners-cta-call"
              style={{
                padding: "16px 28px",
                fontFamily: FONT,
                fontWeight: 900,
                fontSize: 17,
                borderRadius: 14,
                background: `linear-gradient(135deg, ${ORANGE}, ${ORANGE_DARK})`,
                color: "white",
                border: "none",
                cursor: "pointer",
                boxShadow: "0 12px 30px rgba(249,115,22,0.45)",
                display: "inline-flex",
                alignItems: "center",
                gap: 10,
                letterSpacing: "-0.01em",
              }}
            >
              <Phone size={17} /> Talk to {BRAND_NAME}
            </button>
          </a>
          <a href={`mailto:${SUPPORT_EMAIL}?subject=Partner%20program%20interest`} style={{ textDecoration: "none" }}>
            <button
              data-testid="partners-cta-email"
              style={{
                padding: "16px 28px",
                fontFamily: FONT,
                fontWeight: 800,
                fontSize: 17,
                borderRadius: 14,
                background: "rgba(255,255,255,0.08)",
                color: "white",
                border: "1.5px solid rgba(255,255,255,0.35)",
                cursor: "pointer",
                display: "inline-flex",
                alignItems: "center",
                gap: 10,
                letterSpacing: "-0.01em",
              }}
            >
              <Mail size={17} /> Email Alma
            </button>
          </a>
        </div>

        <div
          style={{
            marginTop: 16,
            fontFamily: FONT,
            fontSize: 13.5,
            color: "rgba(255,255,255,0.55)",
          }}
        >
          {SUPPORT_PHONE_DISPLAY} · {SUPPORT_EMAIL} · By invitation only · Stripe Connect direct deposit
        </div>
      </section>

      {/* AT-A-GLANCE PAY SHEET RIBBON — 5-second scan */}
      <section
        data-testid="partners-pay-sheet-ribbon"
        style={{
          padding: "24px 16px",
          background:
            "linear-gradient(180deg, rgba(249,115,22,0.06) 0%, rgba(249,115,22,0.02) 100%)",
          borderTop: "1px solid rgba(249,115,22,0.18)",
          borderBottom: "1px solid rgba(249,115,22,0.18)",
        }}
      >
        <div
          style={{
            maxWidth: 1100,
            margin: "0 auto",
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
            gap: 16,
            fontFamily: FONT,
          }}
        >
          {[
            { k: "30%", v: "of every setup", sub: `${fmtUSDCents(PARTNER_SETUP_COMMISSION_DOLLARS)} per ${fmtUSD(WEBSITE_SETUP_DOLLARS)} site` },
            { k: "10%", v: "of every monthly", sub: `${fmtUSDCents(PARTNER_SUBSCRIPTION_COMMISSION_DOLLARS)}/mo — lifetime of customer` },
            { k: "Quarterly", v: "Stripe payouts", sub: "Mar 31 · Jun 30 · Sep 30 · Dec 31" },
            { k: "By invite", v: "closed program", sub: "Alma issues you a one-time code" },
          ].map((c) => (
            <div
              key={c.k}
              style={{
                padding: "14px 16px",
                background: "rgba(0,0,0,0.25)",
                border: "1px solid rgba(249,115,22,0.25)",
                borderRadius: 12,
                textAlign: "center",
              }}
            >
              <div style={{ fontWeight: 900, fontSize: 22, color: ORANGE, letterSpacing: "-0.02em" }}>{c.k}</div>
              <div style={{ fontWeight: 700, fontSize: 13.5, color: "white", marginTop: 2 }}>{c.v}</div>
              <div style={{ fontSize: 12, color: "rgba(255,255,255,0.6)", marginTop: 4, lineHeight: 1.45 }}>{c.sub}</div>
            </div>
          ))}
        </div>
      </section>

      {/* INTERACTIVE EARNINGS CALCULATOR — Phase 2 of recruiting clarity */}
      <PartnerEarningsCalculator />

      {/* EARNINGS CARD */}
      <section style={{ padding: "40px 24px" }}>
        <div
          style={{
            maxWidth: 760,
            margin: "0 auto",
            background: "white",
            borderRadius: 24,
            boxShadow: "0 24px 70px rgba(0,0,0,0.08), 0 0 0 2px rgba(249,115,22,0.20)",
            padding: 32,
            textAlign: "center",
          }}
        >
          <div style={{ fontFamily: FONT, fontSize: 13, fontWeight: 800, letterSpacing: "0.16em", textTransform: "uppercase", color: ORANGE_DARK, marginBottom: 6 }}>
            What 10 active referrals pays you in year one
          </div>
          <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: "clamp(56px, 9vw, 96px)", lineHeight: 1, color: DARK, letterSpacing: "-0.03em" }}>
            {fmtUSD(TEN_REFERRAL_YEAR_ONE)}<span style={{ fontSize: "0.4em", color: "#6b7280", fontWeight: 700 }}>/yr</span>
          </div>
          <div style={{ fontFamily: FONT, fontSize: 15.5, color: "#6b7280", marginTop: 10, lineHeight: 1.55 }}>
            10 setup commissions ({fmtUSD(10 * PARTNER_SETUP_COMMISSION_DOLLARS)}) + 10 active customers × {fmtUSDCents(PARTNER_SUBSCRIPTION_COMMISSION_DOLLARS)}/mo × 12 months ({fmtUSD(10 * PARTNER_SUBSCRIPTION_COMMISSION_DOLLARS * 12)})
          </div>
          <div
            style={{
              marginTop: 18,
              padding: "12px 16px",
              background: "rgba(34,197,94,0.08)",
              borderRadius: 12,
              fontFamily: FONT,
              fontSize: 14,
              color: "#166534",
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
            }}
          >
            <Repeat size={16} /> Year 2 (same 10 customers stay): <strong>{fmtUSD(TEN_REFERRAL_YEAR_TWO_PASSIVE)} completely passive</strong>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section style={{ padding: "32px 24px 48px" }}>
        <div style={{ maxWidth: 960, margin: "0 auto" }}>
          <h2
            style={{
              fontFamily: FONT,
              fontWeight: 900,
              fontSize: "clamp(22px, 3.4vw, 32px)",
              color: DARK,
              textAlign: "center",
              margin: 0,
              letterSpacing: "-0.025em",
              marginBottom: 26,
            }}
          >
            How it works (3 steps, no fluff)
          </h2>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
              gap: 16,
            }}
          >
            {HOW_IT_WORKS.map((s) => (
              <div
                key={s.n}
                style={{
                  background: "white",
                  borderRadius: 16,
                  padding: 22,
                  border: "1.5px solid #e5e7eb",
                }}
              >
                <div
                  style={{
                    width: 36,
                    height: 36,
                    borderRadius: "50%",
                    background: `linear-gradient(135deg, ${ORANGE}, ${ORANGE_DARK})`,
                    color: "white",
                    fontFamily: FONT,
                    fontWeight: 900,
                    fontSize: 18,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    marginBottom: 14,
                  }}
                >
                  {s.n}
                </div>
                <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 17, color: DARK, marginBottom: 6 }}>
                  {s.title}
                </div>
                <div style={{ fontFamily: FONT, fontSize: 14.5, color: "#4b5563", lineHeight: 1.55 }}>
                  {s.body}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WHY THIS PAYS BETTER STRIP */}
      <section style={{ padding: "16px 24px 48px" }}>
        <div
          style={{
            maxWidth: 960,
            margin: "0 auto",
            background: DARK,
            color: "white",
            borderRadius: 20,
            padding: 32,
          }}
        >
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
              gap: 20,
            }}
          >
            {[
              { icon: DollarSign, t: "Real money, real schedule", b: "Setup commissions paid monthly the month after the card clears. Subscription commissions paid quarterly." },
              { icon: Repeat, t: "Pays for the customer's life", b: `${fmtUSDCents(PARTNER_SUBSCRIPTION_COMMISSION_DOLLARS)}/mo every month they stay. Year 2 onward = pure passive.` },
              { icon: ShieldCheck, t: "Stripe Connect handles taxes", b: "W-9, 1099-NEC, identity verification, and direct deposit are all managed by Stripe — not paperwork on you." },
              { icon: Zap, t: "Zero sales work on your end", b: "Send the link. We pitch, we close, we build, we support, you get paid." },
            ].map((b) => (
              <div key={b.t} style={{ display: "flex", gap: 12, alignItems: "flex-start" }}>
                <div
                  style={{
                    width: 36,
                    height: 36,
                    borderRadius: 10,
                    background: "rgba(249,115,22,0.18)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: ORANGE,
                    flexShrink: 0,
                  }}
                >
                  <b.icon size={18} />
                </div>
                <div>
                  <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 15, marginBottom: 2 }}>{b.t}</div>
                  <div style={{ fontFamily: FONT, fontSize: 13.5, color: "rgba(255,255,255,0.7)", lineHeight: 1.5 }}>{b.b}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section style={{ padding: "32px 24px 56px" }}>
        <div style={{ maxWidth: 760, margin: "0 auto" }}>
          <h2
            style={{
              fontFamily: FONT,
              fontWeight: 900,
              fontSize: "clamp(22px, 3.4vw, 32px)",
              color: DARK,
              textAlign: "center",
              letterSpacing: "-0.025em",
              margin: "0 0 22px",
            }}
          >
            Honest answers
          </h2>
          <div style={{ display: "grid", gap: 12 }}>
            {FAQ.map((f) => (
              <details
                key={f.q}
                style={{
                  background: "white",
                  borderRadius: 14,
                  padding: "16px 20px",
                  border: "1px solid #e5e7eb",
                  fontFamily: FONT,
                }}
              >
                <summary
                  style={{
                    fontWeight: 800,
                    fontSize: 16,
                    color: DARK,
                    cursor: "pointer",
                    listStyle: "none",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    gap: 12,
                  }}
                >
                  {f.q}
                  <span style={{ color: ORANGE, fontWeight: 900 }}>+</span>
                </summary>
                <p style={{ marginTop: 10, color: "#4b5563", fontSize: 15, lineHeight: 1.6 }}>{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA — Talk to a human, not an open form */}
      <section
        style={{
          padding: "48px 24px 64px",
          background: `linear-gradient(180deg, #fff7ed 0%, #fafafa 100%)`,
        }}
      >
        <div
          style={{
            maxWidth: 720,
            margin: "0 auto",
            textAlign: "center",
            background: "white",
            borderRadius: 22,
            padding: 36,
            border: `2px solid ${ORANGE}`,
            boxShadow: "0 24px 60px rgba(249,115,22,0.18)",
          }}
        >
          <h2
            style={{
              fontFamily: FONT,
              fontWeight: 900,
              fontSize: "clamp(24px, 3.6vw, 36px)",
              color: DARK,
              letterSpacing: "-0.025em",
              margin: "0 0 12px",
              lineHeight: 1.1,
            }}
          >
            Want in? Talk to {BRAND_NAME}.
          </h2>
          <p style={{ fontFamily: FONT, fontSize: 16, color: "#6b7280", margin: "0 0 22px", lineHeight: 1.55 }}>
            We invite partners by hand to keep the program tight. A 10-minute call, a one-time invite link, and you're live.
          </p>
          <div style={{ display: "inline-flex", gap: 12, flexWrap: "wrap", justifyContent: "center" }}>
            <a href={`tel:${SUPPORT_PHONE_TEL}`} style={{ textDecoration: "none" }}>
              <button
                data-testid="partners-final-cta-call"
                style={{
                  padding: "16px 28px",
                  fontFamily: FONT,
                  fontWeight: 900,
                  fontSize: 17,
                  borderRadius: 14,
                  background: `linear-gradient(135deg, ${ORANGE}, ${ORANGE_DARK})`,
                  color: "white",
                  border: "none",
                  cursor: "pointer",
                  boxShadow: "0 12px 30px rgba(249,115,22,0.40)",
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 10,
                }}
              >
                <Phone size={17} /> {SUPPORT_PHONE_DISPLAY}
              </button>
            </a>
            <a href={`mailto:${SUPPORT_EMAIL}?subject=Partner%20program%20interest`} style={{ textDecoration: "none" }}>
              <button
                data-testid="partners-final-cta-email"
                style={{
                  padding: "16px 28px",
                  fontFamily: FONT,
                  fontWeight: 800,
                  fontSize: 17,
                  borderRadius: 14,
                  background: "white",
                  color: DARK,
                  border: `1.5px solid ${DARK}`,
                  cursor: "pointer",
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 10,
                }}
              >
                <Mail size={17} /> {SUPPORT_EMAIL}
              </button>
            </a>
          </div>
          <div style={{ marginTop: 12, fontFamily: FONT, fontSize: 13, color: "#9ca3af" }}>
            <Check size={12} style={{ display: "inline", marginRight: 4, color: "#22C55E" }} />
            We never share your info · By invitation only · Stripe Connect direct deposit
          </div>
        </div>
      </section>

      {/* Sales-rep tip strip — funnel ambitious partners toward closing roles */}
      <section style={{ padding: "0 24px 56px" }}>
        <div
          style={{
            maxWidth: 760,
            margin: "0 auto",
            padding: "16px 20px",
            borderRadius: 14,
            border: "1px dashed #e5e7eb",
            background: "white",
            fontFamily: FONT,
            fontSize: 14,
            color: "#4b5563",
            textAlign: "center",
          }}
        >
          Want to close deals yourself instead of just refer?{" "}
          <Link href="/sales-reps" style={{ color: ORANGE_DARK, fontWeight: 800, textDecoration: "none" }}>
            See the sales-rep program <ArrowRight size={12} style={{ display: "inline", marginLeft: 2 }} />
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
}
