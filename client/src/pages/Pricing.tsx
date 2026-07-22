/**
 * /pricing — Centralized retail pricing catalog
 *
 * One canonical price per package, posted publicly for everyone:
 *   • Customers buying directly from BBP or Wasatch ROI AI
 *   • Customers buying through any whitelabeled referral-partner site
 *
 * All numbers come from `shared/retailPricing.ts`. If a price is wrong,
 * fix it there — every public surface reads from that file.
 *
 * Source: BBP_Wasatch_ROI_AI_Pricing_and_Package_Reset.xlsx
 */
import { Link } from "wouter";
import { Check, ArrowRight, Star, Sparkles, Loader2 } from "lucide-react";
import {
  RETAIL_ADDONS,
  POSITIONING,
  formatUsd,
  headlinePrice,
  type RetailPackage,
  type RetailAddOn,
} from "@shared/retailPricing";
import { usePricingCatalog } from "@/hooks/usePricingCatalog";

const FONT = "'Plus Jakarta Sans', sans-serif";
const ORANGE = "#F97316";
const ORANGE_DARK = "#ea580c";
const DARK = "#080810";
const DARK_PANEL = "#0d0d1a";
const BORDER = "rgba(255,255,255,0.08)";
const BORDER_HI = "rgba(249,115,22,0.4)";
const TEXT_DIM = "rgba(255,255,255,0.65)";

// ─── Hero ─────────────────────────────────────────────────────────────────
function Hero() {
  return (
    <section
      style={{
        position: "relative",
        background: `linear-gradient(180deg, ${DARK_PANEL} 0%, ${DARK} 100%)`,
        padding: "96px 24px 72px",
        overflow: "hidden",
      }}
    >
      <div
        style={{
          position: "absolute",
          top: -120,
          left: "50%",
          transform: "translateX(-50%)",
          width: 800,
          height: 500,
          background:
            "radial-gradient(ellipse, rgba(249,115,22,0.15) 0%, transparent 70%)",
          pointerEvents: "none",
        }}
      />
      <div
        style={{
          maxWidth: 1100,
          margin: "0 auto",
          textAlign: "center",
          position: "relative",
        }}
      >
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 8,
            background: "rgba(249,115,22,0.1)",
            border: "1px solid rgba(249,115,22,0.3)",
            borderRadius: 100,
            padding: "6px 14px",
            marginBottom: 24,
          }}
        >
          <Sparkles size={14} color={ORANGE} />
          <span
            style={{
              fontFamily: FONT,
              fontWeight: 600,
              fontSize: 13,
              color: ORANGE,
              letterSpacing: 0.3,
            }}
          >
            One canonical retail price · Everywhere · For everyone
          </span>
        </div>
        <h1
          style={{
            fontFamily: FONT,
            fontWeight: 800,
            fontSize: "clamp(36px, 5vw, 60px)",
            lineHeight: 1.1,
            letterSpacing: "-0.03em",
            color: "white",
            margin: "0 0 20px",
          }}
        >
          The {POSITIONING.category}.
          <br />
          <span
            style={{
              background: `linear-gradient(135deg, ${ORANGE}, #fb923c)`,
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            Honest pricing. No tiers per buyer.
          </span>
        </h1>
        <p
          style={{
            fontFamily: FONT,
            fontSize: 18,
            color: TEXT_DIM,
            lineHeight: 1.7,
            margin: "0 auto",
            maxWidth: 720,
          }}
        >
          {POSITIONING.promise} Whether you find us on this site, on Wasatch ROI
          AI, or through a referral partner&apos;s page, you pay the same retail
          price. No haggling. No mystery quotes.
        </p>
      </div>
    </section>
  );
}

// ─── Package card ─────────────────────────────────────────────────────────
function PackageCard({ pkg }: { pkg: RetailPackage }) {
  const isFeatured = !!pkg.featured;
  return (
    <article
      style={{
        background: isFeatured
          ? `linear-gradient(160deg, ${DARK_PANEL} 0%, rgba(249,115,22,0.08) 100%)`
          : DARK_PANEL,
        border: isFeatured ? `1px solid ${BORDER_HI}` : `1px solid ${BORDER}`,
        borderRadius: 20,
        padding: 28,
        display: "flex",
        flexDirection: "column",
        position: "relative",
        boxShadow: isFeatured
          ? "0 24px 60px rgba(249,115,22,0.18)"
          : "0 8px 24px rgba(0,0,0,0.3)",
      }}
    >
      {pkg.badge && (
        <div
          style={{
            position: "absolute",
            top: 16,
            right: 16,
            display: "inline-flex",
            alignItems: "center",
            gap: 6,
            background: isFeatured
              ? `linear-gradient(135deg, ${ORANGE}, ${ORANGE_DARK})`
              : "rgba(255,255,255,0.08)",
            color: isFeatured ? "white" : TEXT_DIM,
            fontFamily: FONT,
            fontWeight: 700,
            fontSize: 11,
            letterSpacing: 0.6,
            textTransform: "uppercase",
            padding: "5px 10px",
            borderRadius: 100,
          }}
        >
          {isFeatured && <Star size={11} fill="white" />}
          {pkg.badge}
        </div>
      )}

      <div
        style={{
          fontFamily: FONT,
          fontSize: 12,
          letterSpacing: 0.5,
          textTransform: "uppercase",
          color: ORANGE,
          fontWeight: 700,
          marginBottom: 8,
        }}
      >
        {pkg.bestFit}
      </div>
      <h3
        style={{
          fontFamily: FONT,
          fontSize: 24,
          fontWeight: 800,
          color: "white",
          margin: "0 0 8px",
          lineHeight: 1.2,
        }}
      >
        {pkg.name}
      </h3>
      <p
        style={{
          fontFamily: FONT,
          fontSize: 14,
          color: TEXT_DIM,
          margin: "0 0 20px",
          lineHeight: 1.5,
        }}
      >
        {pkg.tagline}
      </p>

      {/* Price block */}
      <div
        style={{
          background: "rgba(255,255,255,0.03)",
          border: `1px solid ${BORDER}`,
          borderRadius: 12,
          padding: 16,
          marginBottom: 20,
        }}
      >
        <div
          style={{
            fontFamily: FONT,
            fontSize: 28,
            fontWeight: 800,
            color: "white",
            lineHeight: 1.1,
          }}
        >
          {headlinePrice(pkg)}
        </div>
        {pkg.setupUsd > 0 && pkg.monthlyUsd > 0 && (
          <div
            style={{
              fontFamily: FONT,
              fontSize: 12,
              color: TEXT_DIM,
              marginTop: 4,
            }}
          >
            One-time setup, then {formatUsd(pkg.monthlyUsd)}/month
          </div>
        )}
      </div>

      {/* Scope list */}
      <ul
        style={{
          listStyle: "none",
          padding: 0,
          margin: "0 0 24px",
          flex: 1,
        }}
      >
        {pkg.scope.map((line, i) => (
          <li
            key={i}
            style={{
              display: "flex",
              gap: 10,
              alignItems: "flex-start",
              fontFamily: FONT,
              fontSize: 14,
              color: "rgba(255,255,255,0.85)",
              lineHeight: 1.5,
              marginBottom: 10,
            }}
          >
            <Check
              size={16}
              color={ORANGE}
              style={{ marginTop: 2, flexShrink: 0 }}
            />
            <span>{line}</span>
          </li>
        ))}
      </ul>

      {/* CTA */}
      <Link
        href={`/contact?package=${pkg.id}`}
        style={{ textDecoration: "none" }}
      >
        <button
          type="button"
          style={{
            width: "100%",
            padding: "14px 20px",
            background: isFeatured
              ? `linear-gradient(135deg, ${ORANGE}, ${ORANGE_DARK})`
              : "rgba(255,255,255,0.06)",
            border: isFeatured ? "none" : `1px solid ${BORDER}`,
            borderRadius: 12,
            color: "white",
            fontFamily: FONT,
            fontWeight: 700,
            fontSize: 15,
            cursor: "pointer",
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 8,
            boxShadow: isFeatured ? "0 6px 20px rgba(249,115,22,0.35)" : "none",
          }}
        >
          {pkg.ctaLabel}
          <ArrowRight size={16} />
        </button>
      </Link>

      {pkg.notes && (
        <p
          style={{
            fontFamily: FONT,
            fontSize: 12,
            color: "rgba(255,255,255,0.5)",
            marginTop: 14,
            lineHeight: 1.5,
            fontStyle: "italic",
          }}
        >
          {pkg.notes}
        </p>
      )}
    </article>
  );
}

// ─── Add-on row ───────────────────────────────────────────────────────────
function AddOnRow({ addon }: { addon: RetailAddOn }) {
  const tierLabel: Record<RetailAddOn["tier"], string> = {
    included: "Included in core",
    optional: "Optional",
    premium: "Premium",
    "partner-quoted": "Partner-quoted",
  };
  const tierColor: Record<RetailAddOn["tier"], string> = {
    included: "#22C55E",
    optional: "#60A5FA",
    premium: ORANGE,
    "partner-quoted": "#A78BFA",
  };
  const priceLabel =
    addon.setupUsd === 0 && addon.monthlyUsd === 0
      ? "Quoted by partner"
      : addon.setupUsd > 0 && addon.monthlyUsd > 0
        ? `${formatUsd(addon.setupUsd)} + ${formatUsd(addon.monthlyUsd)}/mo`
        : addon.setupUsd > 0
          ? `${formatUsd(addon.setupUsd)} (one-time)`
          : `${formatUsd(addon.monthlyUsd)}/mo`;
  return (
    <div
      style={{
        background: DARK_PANEL,
        border: `1px solid ${BORDER}`,
        borderRadius: 14,
        padding: 22,
        display: "grid",
        gridTemplateColumns: "1fr auto",
        gap: 24,
        alignItems: "start",
      }}
    >
      <div>
        <div
          style={{
            display: "inline-block",
            fontFamily: FONT,
            fontSize: 11,
            letterSpacing: 0.5,
            textTransform: "uppercase",
            color: tierColor[addon.tier],
            background: "rgba(255,255,255,0.05)",
            padding: "3px 8px",
            borderRadius: 6,
            fontWeight: 700,
            marginBottom: 8,
          }}
        >
          {tierLabel[addon.tier]}
        </div>
        <h4
          style={{
            fontFamily: FONT,
            fontSize: 17,
            fontWeight: 700,
            color: "white",
            margin: "0 0 4px",
          }}
        >
          {addon.name}
        </h4>
        <p
          style={{
            fontFamily: FONT,
            fontSize: 13,
            color: TEXT_DIM,
            margin: "0 0 8px",
            lineHeight: 1.5,
          }}
        >
          {addon.useCase}
        </p>
        <div
          style={{
            fontFamily: FONT,
            fontSize: 12,
            color: "rgba(255,255,255,0.5)",
            lineHeight: 1.6,
          }}
        >
          <strong style={{ color: "rgba(255,255,255,0.75)" }}>
            What&apos;s included:
          </strong>{" "}
          {addon.allowance}.{" "}
          <strong style={{ color: "rgba(255,255,255,0.75)" }}>
            Beyond that:
          </strong>{" "}
          {addon.overagePolicy}.
        </div>
      </div>
      <div
        style={{
          fontFamily: FONT,
          fontWeight: 800,
          fontSize: 18,
          color: "white",
          textAlign: "right",
          whiteSpace: "nowrap",
        }}
      >
        {priceLabel}
      </div>
    </div>
  );
}

// ─── FAQ items ────────────────────────────────────────────────────────────
const FAQS: ReadonlyArray<{ q: string; a: string }> = [
  {
    q: "Are these prices the same on every site I might see — BBP, Wasatch ROI AI, partner sites?",
    a: "Yes. This is one canonical retail price list. Whether you buy direct or through a referral partner who has whitelabeled our catalog, you pay the same retail number. No partner markups, no hidden upcharges.",
  },
  {
    q: "Do I have to start at the most expensive package?",
    a: "No. The Revenue Opportunity Audit ($495 one-time) is built for buyers who want a full diagnosis before committing to a build. The Restricted Landing-Page Pilot ($595 + $95/mo) is a deliberately limited entry point to prove demand for one offer.",
  },
  {
    q: "What's the difference between Audience Revenue Launch and Audience Revenue Engine?",
    a: "Launch is 5 core pages plus 3 audience-specific sales pages — the floor for serious work. Engine is 10 pages (5 core + 5 audience-specific), adds a premium audit-style proof page, lead-router forms across audiences, and a monthly optimization reserve. Engine is what most growth businesses pick.",
  },
  {
    q: "When would I need the AI Growth System or the Custom AI Revenue Platform?",
    a: "Growth System is for established businesses with multiple lead paths who need calculators, qualification flows, and CRM-light automation. The Custom Platform is for businesses where a website isn't enough — they need a portal, dashboards, role-based access, or governance over AI agents.",
  },
  {
    q: "How do add-ons work?",
    a: "Add-ons are modular — extend any core package. Lead-router forms come included in Launch and above. Premium add-ons (ROI calculators, dashboards, CRM-light workflow, sales messaging engine) are sold separately. Partner-quoted add-ons (AI phone agents, managed IT/cybersecurity) are scoped after vendor selection.",
  },
  {
    q: "Are there overage charges I should know about?",
    a: "Yes — and we disclose them up front. Heavy AI usage, unusual third-party API volume, telephony minutes, and large email volumes are passed through with a stated usage policy. We don't bury those inside a flat plan.",
  },
  {
    q: "Why don't you guarantee specific revenue numbers?",
    a: "Because nobody can. We sell a system and we set KPI targets together. Any ROI numbers you see on the site are labeled as scenarios. We only publish performance claims tied to verified case studies.",
  },
];

function FaqAccordion() {
  return (
    <section style={{ background: DARK, padding: "80px 24px" }}>
      <div style={{ maxWidth: 900, margin: "0 auto" }}>
        <h2
          style={{
            fontFamily: FONT,
            fontSize: "clamp(28px, 4vw, 40px)",
            fontWeight: 800,
            color: "white",
            textAlign: "center",
            margin: "0 0 12px",
            letterSpacing: "-0.02em",
          }}
        >
          Pricing questions, answered straight.
        </h2>
        <p
          style={{
            fontFamily: FONT,
            fontSize: 16,
            color: TEXT_DIM,
            textAlign: "center",
            margin: "0 0 48px",
          }}
        >
          We&apos;d rather you read the fine print before we talk than after.
        </p>
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          {FAQS.map((f, i) => (
            <details
              key={i}
              style={{
                background: DARK_PANEL,
                border: `1px solid ${BORDER}`,
                borderRadius: 12,
                padding: "16px 20px",
              }}
            >
              <summary
                style={{
                  fontFamily: FONT,
                  fontSize: 16,
                  fontWeight: 700,
                  color: "white",
                  cursor: "pointer",
                  listStyle: "none",
                }}
              >
                {f.q}
              </summary>
              <p
                style={{
                  fontFamily: FONT,
                  fontSize: 15,
                  color: TEXT_DIM,
                  lineHeight: 1.7,
                  marginTop: 12,
                  marginBottom: 0,
                }}
              >
                {f.a}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Main ─────────────────────────────────────────────────────────────────
export default function Pricing() {
  // Live prices from the Master Pricing Control Center. Falls back to the typed
  // catalog if the broadcast API is unavailable, so the page never breaks.
  const { packages, loading } = usePricingCatalog();
  return (
    <div style={{ background: DARK, minHeight: "100vh" }}>
      <Hero />

      {/* CORE PACKAGES */}
      <section style={{ background: DARK, padding: "32px 24px 64px" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto" }}>
          <div
            style={{
              display: "flex",
              alignItems: "baseline",
              justifyContent: "space-between",
              flexWrap: "wrap",
              gap: 16,
              marginBottom: 32,
            }}
          >
            <h2
              style={{
                fontFamily: FONT,
                fontSize: "clamp(28px, 4vw, 40px)",
                fontWeight: 800,
                color: "white",
                margin: 0,
                letterSpacing: "-0.02em",
              }}
            >
              Core packages.
            </h2>
            <span
              style={{
                fontFamily: FONT,
                fontSize: 14,
                color: TEXT_DIM,
              }}
            >
              Pick a starting point. Add modules as you grow.
            </span>
          </div>

          {loading ? (
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 10,
                padding: "80px 0",
                fontFamily: FONT,
                color: TEXT_DIM,
              }}
            >
              <Loader2 size={20} color={ORANGE} className="animate-spin" />
              Loading live pricing…
            </div>
          ) : (
            <div
              style={{
                display: "grid",
                gap: 20,
                gridTemplateColumns: "repeat(auto-fit, minmax(310px, 1fr))",
              }}
            >
              {packages.map(pkg => (
                <PackageCard key={pkg.id} pkg={pkg} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* ADD-ONS */}
      <section
        style={{
          background: `linear-gradient(180deg, ${DARK} 0%, ${DARK_PANEL} 100%)`,
          padding: "64px 24px 80px",
        }}
      >
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <div
            style={{
              display: "flex",
              alignItems: "baseline",
              justifyContent: "space-between",
              flexWrap: "wrap",
              gap: 16,
              marginBottom: 32,
            }}
          >
            <h2
              style={{
                fontFamily: FONT,
                fontSize: "clamp(28px, 4vw, 40px)",
                fontWeight: 800,
                color: "white",
                margin: 0,
                letterSpacing: "-0.02em",
              }}
            >
              Add-ons & modular products.
            </h2>
            <span
              style={{
                fontFamily: FONT,
                fontSize: 14,
                color: TEXT_DIM,
              }}
            >
              Boundaries, allowances, and overage policies disclosed up front.
            </span>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            {RETAIL_ADDONS.map(addon => (
              <AddOnRow key={addon.id} addon={addon} />
            ))}
          </div>
        </div>
      </section>

      <FaqAccordion />

      {/* Closing CTA */}
      <section
        style={{
          background: `linear-gradient(135deg, ${ORANGE} 0%, ${ORANGE_DARK} 100%)`,
          padding: "72px 24px",
          textAlign: "center",
        }}
      >
        <div style={{ maxWidth: 720, margin: "0 auto" }}>
          <h2
            style={{
              fontFamily: FONT,
              fontSize: "clamp(28px, 4vw, 40px)",
              fontWeight: 800,
              color: "white",
              margin: "0 0 16px",
              letterSpacing: "-0.02em",
            }}
          >
            Not sure which package fits?
          </h2>
          <p
            style={{
              fontFamily: FONT,
              fontSize: 18,
              color: "rgba(255,255,255,0.92)",
              margin: "0 0 28px",
              lineHeight: 1.6,
            }}
          >
            Run the Revenue Opportunity Audit ($495 one-time). You get a real
            diagnosis, audience-gap analysis, and a scoped proposal. The credit
            applies toward a build when written into the proposal.
          </p>
          <Link
            href="/contact?package=revenue-opportunity-audit"
            style={{ textDecoration: "none" }}
          >
            <button
              type="button"
              style={{
                padding: "14px 32px",
                background: "white",
                border: "none",
                borderRadius: 12,
                color: ORANGE_DARK,
                fontFamily: FONT,
                fontWeight: 800,
                fontSize: 16,
                cursor: "pointer",
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                boxShadow: "0 6px 24px rgba(0,0,0,0.25)",
              }}
            >
              Run My Revenue Audit
              <ArrowRight size={18} />
            </button>
          </Link>
        </div>
      </section>
    </div>
  );
}
