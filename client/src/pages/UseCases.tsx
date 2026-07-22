/**
 * Use Cases — /use-cases
 *
 * Organized into THREE LAYERS of difficulty businesses face:
 *
 *   Layer 1 — "What do you even DO?"
 *     For businesses that are hard to explain at the concept level.
 *     (Consultants, Credit Reporting Agencies, niche B2B, specialty firms.)
 *
 *   Layer 2 — "Easy to explain, but many audiences"
 *     For businesses everyone understands, but who serve many distinct
 *     customer types that need different conversations.
 *     (Mortgage, Real Estate, HVAC, Plumbing, Roofing, Dental, Fitness,
 *      Legal, Insurance.)
 *
 *   Layer 3 — "Both at once"
 *     For complex businesses that are hard to explain AND serve many audiences.
 *     (Software Startups, Multi-Service Operators.)
 *
 * Every tile follows the same shape so visitors always know what they're
 * looking at:
 *   - "EXAMPLE WEBSITE — INDUSTRY: …" eyebrow
 *   - "For …" plain-English headline
 *   - "What's wrong with most sites today" card
 *   - "What we replace it with" orange card
 *   - CTA → live demo
 *
 * Visual separators between layers are bold; tiles inside each layer
 * alternate black/white so each example is unmistakably its own block.
 */
import { Link } from "wouter";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { ArrowRight, Globe, AlertTriangle, Layers, Users } from "lucide-react";
import type { ReactNode } from "react";

interface Example {
  industry: string;             // small caps label (also used in faux URL)
  headline: string;             // plain-English "For …" headline
  mostSitesLookLike: string;    // before
  weReplaceWith: string;        // after
  cta: string;
  href: string;
}

interface Layer {
  number: 1 | 2 | 3;
  badge: string;                // small label
  title: string;                // section h2
  intro: string;                // explainer paragraph
  icon: ReactNode;
  accent: string;               // ring color
  examples: Example[];
}

// ─── Layer 1: Hard to even explain ────────────────────────────────────────────
const LAYER_1: Layer = {
  number: 1,
  badge: "Layer 1 — Hard To Even Explain",
  title: "If your business is hard to even EXPLAIN",
  intro:
    "Some businesses are hard for outsiders to wrap their head around. Consultants, Credit Reporting Agencies, niche B2B, specialty firms — the kind of company where even your own customers can't fully describe what you do. A homepage can't carry that explanation on its own. But audience-specific pages can: 'Are you THIS? → here's how we help. Are you THAT? → here's how we help.' That sidesteps the explanation problem entirely.",
  icon: <AlertTriangle size={14} />,
  accent: "#DC2626",
  examples: [
    {
      industry: "Consultants",
      headline: "For Independent Consultants & Boutique Advisory Firms",
      mostSitesLookLike:
        "Most consultants' sites say 'We help companies grow' or 'Strategic advisory for leaders' — vague phrases that could describe a thousand other firms, so visitors can't tell what you actually do or whether to call you.",
      weReplaceWith:
        "Instead of one foggy homepage, we build a page per engagement type: 'For CEOs facing a turnaround,' 'For boards evaluating a CFO,' 'For private equity holding companies,' 'For government contractors.' Each page shows the exact problem you solve and the result the buyer can expect.",
      cta: "See the Consultant example",
      href: "/industries/marketing-agency",
    },
    {
      industry: "Credit Reporting Agencies",
      headline: "For Credit Reporting Agencies (CRAs) & Bureau Resellers",
      mostSitesLookLike:
        "Credit Reporting Agencies sit in the background of the mortgage and lending world — even loan officers who use them daily can't really describe what a CRA does or how they differ from another. So CRA websites tend to be a wall of jargon (tri-merge, soft pull, hard pull, supplements) with no sense of which customer it's for.",
      weReplaceWith:
        "We split it into the audiences that actually buy: 'For Mortgage Brokers,' 'For Property Management Firms,' 'For Auto Dealers & F&I Managers,' 'For Employment Background Screeners,' 'For Commercial Lenders,' 'For Credit Repair Companies.' Each page speaks that buyer's language and lists exactly the products they pull.",
      cta: "See the CRA example",
      href: "/industries/finance",
    },
    {
      industry: "Niche B2B & Specialty",
      headline: "For Niche B2B Companies With Few Direct Competitors",
      mostSitesLookLike:
        "When you do something rare — specialty manufacturing, regulated services, government-adjacent work — there's no shorthand in the market for what you sell, so visitors land on your homepage with no frame of reference and bounce in 8 seconds.",
      weReplaceWith:
        "We build a page per buyer persona: 'If you're a government program manager,' 'If you're a prime contractor,' 'If you're a procurement officer at a hospital system.' Each page meets that buyer where they already are and explains the value in their language — not yours.",
      cta: "See the Niche B2B example",
      href: "/industries/manufacturing",
    },
  ],
};

// ─── Layer 2: Easy to explain, many audiences ─────────────────────────────────
const LAYER_2: Layer = {
  number: 2,
  badge: "Layer 2 — Many Audiences",
  title: "If your business is easy to explain, but serves many audiences",
  intro:
    "Everyone understands what a plumber, a realtor, or a dentist does. But every one of these businesses still serves multiple distinct customer types — and most sites pitch all of them the same way. A panicking homeowner with a burst pipe needs a completely different page than a property manager comparing maintenance contracts. Same plumber, two different conversations.",
  icon: <Users size={14} />,
  accent: "#F97316",
  examples: [
    {
      industry: "Real Estate",
      headline: "For Realtors, Brokers & Buyer's Agents",
      mostSitesLookLike:
        "Most realtor sites are one generic page that talks to first-time buyers, downsizers, and investors the exact same way — so nobody feels like it's for them.",
      weReplaceWith:
        "Separate pages for first-time buyers, sellers, investors, luxury, and relocation — every visitor lands on a page written for their situation.",
      cta: "See the Realtor example",
      href: "/industries/real-estate-agents",
    },
    {
      industry: "Mortgage & Lending",
      headline: "For Loan Officers, Mortgage Brokers & Lenders",
      mostSitesLookLike:
        "Most mortgage sites speak to every borrower the same way — first-time buyer, refinance, FHA, jumbo, self-employed — all on one homepage.",
      weReplaceWith:
        "Each borrower type gets their own page with their numbers, their docs list, and the right loan products front and center — not buried in a dropdown.",
      cta: "See the Mortgage example",
      href: "/industries/mortgage-brokers",
    },
    {
      industry: "Heating & Cooling",
      headline: "For Heating, Cooling & Air-Quality Companies",
      mostSitesLookLike:
        "Most HVAC sites lump residential service, commercial maintenance contracts, and emergency repair onto one homepage that talks to nobody specifically.",
      weReplaceWith:
        "A residential homeowner with a broken AC sees one page. A property manager with a 50-unit building sees a completely different page. Same company, right message.",
      cta: "See the HVAC example",
      href: "/industries/hvac",
    },
    {
      industry: "Plumbing",
      headline: "For Plumbers, Drain Cleaners & Water-Heater Pros",
      mostSitesLookLike:
        "Most plumbing sites just say 'Residential and Commercial — 24/7 Service' and hope the visitor figures out the rest.",
      weReplaceWith:
        "Emergency burst-pipe gets a panic-friendly page with a one-tap call button. A homeowner planning a remodel gets a calm pricing-and-scheduling page. Different jobs, different pages.",
      cta: "See the Plumbing example",
      href: "/industries/plumbing",
    },
    {
      industry: "Roofing",
      headline: "For Roofers, Storm-Damage & Repair Crews",
      mostSitesLookLike:
        "Most roofers' sites can't tell the difference between an insurance-claim storm lead and a homeowner shopping for a re-roof, so they pitch both the same way.",
      weReplaceWith:
        "Storm-damage visitors get a 'we work with your insurance' page. Re-roof shoppers get a financing-and-warranty page. Insurance leads close faster, retail leads stop ghosting.",
      cta: "See the Roofing example",
      href: "/industries/roofing",
    },
    {
      industry: "Dental",
      headline: "For Dentists, Orthodontists & Pediatric Practices",
      mostSitesLookLike:
        "Most dental sites mash family dentistry, cosmetic veneers, kids' visits, and emergency tooth pain onto the same homepage carousel.",
      weReplaceWith:
        "Parents booking their kid's first visit see a kid-friendly page. Adults shopping veneers see a smile-gallery page. Emergencies see a same-day-appointment page. Each audience, its own front door.",
      cta: "See the Dental example",
      href: "/industries/dental-practice",
    },
    {
      industry: "Fitness",
      headline: "For Gyms, Personal Trainers & Group-Class Studios",
      mostSitesLookLike:
        "Most gym sites pitch a $19 membership at the top and assume that one offer fits everyone from beginners to athletes to seniors.",
      weReplaceWith:
        "Beginners get a 'first 30 days' page. Athletes get a programming page. Seniors get a low-impact-classes page. Personal-training prospects get their own page entirely.",
      cta: "See the Fitness example",
      href: "/industries/fitness-gym",
    },
    {
      industry: "Legal",
      headline: "For Attorneys, Family Law & Personal-Injury Firms",
      mostSitesLookLike:
        "Most law firm sites list 8 practice areas on the homepage and make a stressed-out person figure out which one they need.",
      weReplaceWith:
        "Someone in a car accident lands on a calm 'we take care of the insurance company' page. Someone going through a divorce lands on a private, plain-English family-law page. Two completely different conversations.",
      cta: "See the Legal example",
      href: "/industries/law-firm",
    },
    {
      industry: "Insurance",
      headline: "For Auto, Home, Life & Commercial Insurance Agents",
      mostSitesLookLike:
        "Most agency sites list every line of coverage on one page so a shopper has to figure out which form to fill out and which icon means them.",
      weReplaceWith:
        "Auto shoppers see an auto page with the right form. Small-business owners see a commercial page with their coverages. Life-insurance shoppers don't get pitched homeowners. The right form on the right page = more bound policies.",
      cta: "See the Insurance example",
      href: "/industries/insurance-agency",
    },
  ],
};

// ─── Layer 3: Both at once ────────────────────────────────────────────────────
const LAYER_3: Layer = {
  number: 3,
  badge: "Layer 3 — Hard To Explain AND Many Audiences",
  title: "If your business is BOTH hard to explain AND serves many audiences",
  intro:
    "This is the worst combination — and the most common one for software companies and multi-service operators. You're trying to explain what you even do AND show four different buyer types why it matters to them, all on one homepage. Most try to do it with a logo wall and a vague headline. We split the conversations.",
  icon: <Layers size={14} />,
  accent: "#0d1b2a",
  examples: [
    {
      industry: "Software Startups",
      headline: "For SaaS Founders, B2B Software & Tech Startups",
      mostSitesLookLike:
        "Most startup sites try to talk to investors, end users, IT buyers, and recruits all on one homepage — so nobody is sure if the product is for them.",
      weReplaceWith:
        "Separate pages: 'If you're an end user,' 'If you're an IT decision-maker,' 'If you're an investor,' 'If you're considering joining the team.' Each one speaks the language that audience actually uses.",
      cta: "See the Software Startup example",
      href: "/industries/software",
    },
    {
      industry: "Complex Multi-Service Companies",
      headline: "For Companies Selling Multiple Services To Multiple Industries",
      mostSitesLookLike:
        "Most of these sites cram 12 services, 8 industries served, 5 product lines, and a wall of logos onto one homepage — every visitor has to dig past everything that doesn't apply to them, and most of them just leave.",
      weReplaceWith:
        "One audience-specific page per service per industry. A hospital looking at facilities-management lands on a hospital-facilities page. A school district lands on a schools page. Same company, completely different conversations — and far higher close rates.",
      cta: "See the Multi-Service example",
      href: "/industries/manufacturing",
    },
  ],
};

const LAYERS: Layer[] = [LAYER_1, LAYER_2, LAYER_3];

// ─── Tile ─────────────────────────────────────────────────────────────────────
function ExampleTile({ ex, dark }: { ex: Example; dark: boolean }) {
  const bg = dark ? "#0a0a0a" : "#ffffff";
  const fg = dark ? "#ffffff" : "#0a0a0a";
  const muted = dark ? "rgba(255,255,255,0.65)" : "rgba(0,0,0,0.65)";
  const border = dark ? "rgba(255,255,255,0.12)" : "rgba(0,0,0,0.12)";
  const accent = "#F97316";

  return (
    <article
      style={{
        background: bg,
        color: fg,
        padding: "64px 24px",
      }}
    >
      <div style={{ maxWidth: 1180, margin: "0 auto" }}>
        {/* EXAMPLE WEBSITE eyebrow */}
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 8,
            padding: "6px 12px",
            border: `1px solid ${accent}`,
            color: accent,
            borderRadius: 999,
            fontSize: 11,
            fontWeight: 800,
            letterSpacing: "0.16em",
            textTransform: "uppercase",
            marginBottom: 18,
          }}
        >
          <Globe size={12} />
          Example Website — Industry: {ex.industry}
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1.3fr 1fr",
            gap: 56,
            alignItems: "center",
          }}
          className="usecase-grid"
        >
          {/* LEFT: copy */}
          <div>
            <h3
              style={{
                fontSize: "clamp(26px, 3vw, 36px)",
                fontWeight: 800,
                lineHeight: 1.15,
                letterSpacing: "-0.02em",
                margin: "0 0 22px",
              }}
            >
              {ex.headline}
            </h3>

            <div
              style={{
                background: dark ? "rgba(255,255,255,0.04)" : "rgba(0,0,0,0.04)",
                border: `1px solid ${border}`,
                borderRadius: 12,
                padding: "16px 18px",
                marginBottom: 14,
              }}
            >
              <div
                style={{
                  fontSize: 11,
                  fontWeight: 800,
                  letterSpacing: "0.14em",
                  textTransform: "uppercase",
                  color: muted,
                  marginBottom: 6,
                }}
              >
                What's wrong with most sites today
              </div>
              <div style={{ fontSize: 16, lineHeight: 1.6 }}>{ex.mostSitesLookLike}</div>
            </div>

            <div
              style={{
                background: dark ? "rgba(249,115,22,0.10)" : "rgba(249,115,22,0.08)",
                border: `1px solid ${accent}`,
                borderRadius: 12,
                padding: "16px 18px",
                marginBottom: 22,
              }}
            >
              <div
                style={{
                  fontSize: 11,
                  fontWeight: 800,
                  letterSpacing: "0.14em",
                  textTransform: "uppercase",
                  color: accent,
                  marginBottom: 6,
                }}
              >
                What we replace it with
              </div>
              <div style={{ fontSize: 16, lineHeight: 1.6 }}>{ex.weReplaceWith}</div>
            </div>

            <Link href={ex.href}>
              <a
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 8,
                  padding: "12px 22px",
                  borderRadius: 10,
                  background: accent,
                  color: "#fff",
                  fontWeight: 700,
                  fontSize: 15,
                  textDecoration: "none",
                  boxShadow: "0 4px 18px rgba(249,115,22,0.35)",
                }}
              >
                {ex.cta} <ArrowRight size={16} />
              </a>
            </Link>
          </div>

          {/* RIGHT: faux browser preview */}
          <div>
            <BrowserPreview industry={ex.industry} dark={dark} />
          </div>
        </div>
      </div>
    </article>
  );
}

// ─── Faux browser preview ─────────────────────────────────────────────────────
function BrowserPreview({ industry, dark }: { industry: string; dark: boolean }) {
  const cardBg = dark ? "#0d0d0d" : "#f6f6f6";
  const cardBorder = dark ? "rgba(255,255,255,0.14)" : "rgba(0,0,0,0.12)";
  const tileBg = dark ? "rgba(255,255,255,0.06)" : "rgba(0,0,0,0.04)";
  const tileBorder = dark ? "rgba(255,255,255,0.10)" : "rgba(0,0,0,0.08)";
  const muted = dark ? "rgba(255,255,255,0.5)" : "rgba(0,0,0,0.5)";
  const text = dark ? "rgba(255,255,255,0.85)" : "rgba(0,0,0,0.85)";

  return (
    <div
      style={{
        background: cardBg,
        border: `1px solid ${cardBorder}`,
        borderRadius: 14,
        boxShadow: dark
          ? "0 18px 50px rgba(0,0,0,0.55)"
          : "0 18px 50px rgba(0,0,0,0.10)",
        overflow: "hidden",
        position: "relative",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 10,
          padding: "10px 14px",
          borderBottom: `1px solid ${cardBorder}`,
          background: dark ? "rgba(255,255,255,0.03)" : "rgba(0,0,0,0.03)",
        }}
      >
        <span style={{ width: 10, height: 10, borderRadius: 999, background: "#FF5F56" }} />
        <span style={{ width: 10, height: 10, borderRadius: 999, background: "#FFBD2E" }} />
        <span style={{ width: 10, height: 10, borderRadius: 999, background: "#27C93F" }} />
        <div
          style={{
            marginLeft: 8,
            flex: 1,
            background: dark ? "rgba(255,255,255,0.06)" : "rgba(0,0,0,0.06)",
            color: muted,
            borderRadius: 6,
            padding: "4px 10px",
            fontSize: 11,
            fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace",
          }}
        >
          example.com/{industry.toLowerCase().replace(/[^a-z]+/g, "-")}
        </div>
      </div>

      <div style={{ padding: 18 }}>
        <div
          style={{
            height: 14,
            width: "55%",
            background: text,
            opacity: 0.85,
            borderRadius: 4,
            marginBottom: 8,
          }}
        />
        <div
          style={{
            height: 9,
            width: "78%",
            background: muted,
            borderRadius: 4,
            marginBottom: 16,
          }}
        />
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: 8,
            marginBottom: 12,
          }}
        >
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              style={{
                background: tileBg,
                border: `1px solid ${tileBorder}`,
                borderRadius: 8,
                padding: 10,
              }}
            >
              <div
                style={{ height: 7, width: "70%", background: muted, borderRadius: 4, marginBottom: 6 }}
              />
              <div style={{ height: 7, width: "40%", background: muted, borderRadius: 4 }} />
            </div>
          ))}
        </div>
        <div
          style={{
            display: "inline-block",
            padding: "8px 14px",
            background: "#F97316",
            color: "#fff",
            borderRadius: 6,
            fontSize: 11,
            fontWeight: 700,
            letterSpacing: "0.04em",
          }}
        >
          GET MY FREE QUOTE
        </div>
      </div>
    </div>
  );
}

// ─── Layer Header ─────────────────────────────────────────────────────────────
function LayerHeader({ layer }: { layer: Layer }) {
  return (
    <section
      style={{
        background: layer.accent,
        color: "#fff",
        padding: "56px 24px",
        position: "relative",
        textAlign: "center",
      }}
    >
      <div style={{ maxWidth: 980, margin: "0 auto" }}>
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 8,
            padding: "6px 14px",
            background: "rgba(255,255,255,0.14)",
            border: "1px solid rgba(255,255,255,0.35)",
            borderRadius: 999,
            fontSize: 11,
            fontWeight: 800,
            letterSpacing: "0.16em",
            textTransform: "uppercase",
            marginBottom: 18,
          }}
        >
          {layer.icon}
          {layer.badge}
        </div>
        <h2
          style={{
            fontSize: "clamp(28px, 3.8vw, 44px)",
            fontWeight: 800,
            lineHeight: 1.15,
            letterSpacing: "-0.02em",
            margin: "0 0 14px",
          }}
        >
          {layer.title}
        </h2>
        <p
          style={{
            fontSize: 17,
            lineHeight: 1.65,
            color: "rgba(255,255,255,0.92)",
            margin: 0,
            maxWidth: 820,
            marginInline: "auto",
          }}
        >
          {layer.intro}
        </p>
      </div>
    </section>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────
export default function UseCases() {
  return (
    <div style={{ background: "#fff", color: "#000", minHeight: "100vh", paddingTop: 68 }}>
      <Navbar />

      {/* Intro */}
      <section
        style={{
          background: "#fff",
          color: "#000",
          padding: "80px 24px 56px",
          textAlign: "center",
          borderBottom: "1px solid rgba(0,0,0,0.10)",
        }}
      >
        <div style={{ maxWidth: 980, margin: "0 auto" }}>
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
              padding: "6px 14px",
              border: "1px solid rgba(0,0,0,0.15)",
              borderRadius: 999,
              fontSize: 12,
              fontWeight: 700,
              letterSpacing: "0.14em",
              textTransform: "uppercase",
              color: "rgba(0,0,0,0.65)",
              marginBottom: 18,
            }}
          >
            Use Cases — Live Sample Websites
          </div>
          <h1
            style={{
              fontSize: "clamp(34px, 5vw, 56px)",
              fontWeight: 800,
              lineHeight: 1.1,
              letterSpacing: "-0.02em",
              margin: "0 0 18px",
            }}
          >
            Each tile below is a sample website.
          </h1>
          <p
            style={{
              fontSize: 18,
              lineHeight: 1.6,
              color: "rgba(0,0,0,0.65)",
              margin: "0 0 28px",
            }}
          >
            Click any one to see a live example of the audience-specific website we'd build for
            that industry.
          </p>

          {/* The three layers of hard */}
          <div
            style={{
              maxWidth: 920,
              margin: "0 auto",
              background: "#fafafa",
              border: "1px solid rgba(0,0,0,0.08)",
              borderRadius: 14,
              padding: "22px 26px",
              textAlign: "left",
            }}
          >
            <div
              style={{
                fontSize: 12,
                fontWeight: 800,
                letterSpacing: "0.14em",
                textTransform: "uppercase",
                color: "rgba(0,0,0,0.6)",
                marginBottom: 8,
              }}
            >
              The Three Layers Of Hard
            </div>
            <ol
              style={{
                margin: 0,
                paddingLeft: 22,
                fontSize: 15.5,
                lineHeight: 1.65,
                color: "rgba(0,0,0,0.78)",
              }}
            >
              <li>
                <strong>Hard to even explain</strong> what your business actually is — consultants,
                CRAs (Credit Reporting Agencies), niche B2B.
              </li>
              <li>
                <strong>Easy to explain, but you serve many audiences</strong> — a plumber, a
                realtor, a dentist all serve very different customer types.
              </li>
              <li>
                <strong>Both at once</strong> — software startups, multi-service operators selling
                many products to many industries.
              </li>
            </ol>
            <p
              style={{
                margin: "12px 0 0",
                fontSize: 14.5,
                color: "rgba(0,0,0,0.65)",
                lineHeight: 1.6,
              }}
            >
              Audience-specific pages solve all three: instead of explaining everything on a
              homepage, each page asks <em>"Are you this? → here's what we do for you."</em>
            </p>
          </div>
        </div>
      </section>

      {/* The three layers, in order */}
      {LAYERS.map((layer) => (
        <div key={layer.number}>
          <LayerHeader layer={layer} />
          {layer.examples.map((ex, i) => (
            <ExampleTile key={ex.industry} ex={ex} dark={i % 2 === 0} />
          ))}
        </div>
      ))}

      {/* Closing CTA band */}
      <section
        style={{
          background: "#F97316",
          color: "#fff",
          padding: "64px 24px",
          textAlign: "center",
        }}
      >
        <div style={{ maxWidth: 880, margin: "0 auto" }}>
          <h2
            style={{
              fontSize: "clamp(26px, 3.6vw, 38px)",
              fontWeight: 800,
              margin: "0 0 14px",
              lineHeight: 1.15,
            }}
          >
            Want one of these built for your business?
          </h2>
          <p style={{ fontSize: 17, lineHeight: 1.6, opacity: 0.95, margin: "0 0 24px" }}>
            We'll scan your current site, find every audience you should be talking to, and show
            you the exact sample-website set we'd build — free, in 24 hours.
          </p>
          <Link href="/start">
            <a
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                padding: "14px 28px",
                background: "#000",
                color: "#fff",
                borderRadius: 10,
                fontWeight: 700,
                fontSize: 16,
                textDecoration: "none",
              }}
            >
              Get my free audit <ArrowRight size={16} />
            </a>
          </Link>
        </div>
      </section>

      {/* Responsive grid override */}
      <style>{`
        @media (max-width: 880px) {
          .usecase-grid { grid-template-columns: 1fr !important; gap: 32px !important; }
        }
      `}</style>

      <Footer />
    </div>
  );
}
