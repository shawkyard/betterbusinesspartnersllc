// ============================================================================
// /case-studies — index of long-form BBP "10 Spots" teardowns.
// ============================================================================
//
// SiteLayout already provides Navbar + Footer for this route, so this page
// renders content only. Cards link to /case-studies/<slug>.
//
// Branded with the BBP design system: dark #080810 background, orange #F97316
// accents, Plus Jakarta Sans typography — matching Transformations and the
// rest of the marketing site. No gold/cream serif aesthetic from the original
// HTML brief; that was source material, not the final brand.

import { Link } from "wouter";
import { ArrowRight, FileText, TrendingUp } from "lucide-react";
import { getPublishedCaseStudies, type CaseStudy } from "@shared/caseStudies";

const ORANGE = "#F97316";
const ORANGE_DARK = "#ea580c";
const BG = "#080810";
const FONT = "'Plus Jakarta Sans', sans-serif";

function CaseStudyCard({ study }: { study: CaseStudy }) {
  return (
    <Link
      href={`/case-studies/${study.slug}`}
      data-testid="case-study-card"
      data-slug={study.slug}
      style={{
        textDecoration: "none",
        background: "linear-gradient(180deg, rgba(20,22,32,0.85) 0%, rgba(13,13,26,0.95) 100%)",
        border: "1px solid rgba(255,255,255,0.08)",
        borderRadius: 18,
        padding: 0,
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
        transition: "all 0.25s ease",
        boxShadow: "0 4px 20px rgba(0,0,0,0.3)",
      }}
      onMouseEnter={(e) => {
        const el = e.currentTarget;
        el.style.transform = "translateY(-4px)";
        el.style.borderColor = "rgba(249,115,22,0.4)";
        el.style.boxShadow = "0 24px 60px rgba(0,0,0,0.5), 0 0 0 1px rgba(249,115,22,0.2)";
      }}
      onMouseLeave={(e) => {
        const el = e.currentTarget;
        el.style.transform = "none";
        el.style.borderColor = "rgba(255,255,255,0.08)";
        el.style.boxShadow = "0 4px 20px rgba(0,0,0,0.3)";
      }}
    >
      {/* Top: industry tag + before image (or gradient placeholder) */}
      <div
        style={{
          position: "relative",
          aspectRatio: "16/9",
          background: "linear-gradient(135deg, rgba(249,115,22,0.15), rgba(0,0,0,0.4))",
          borderBottom: "1px solid rgba(255,255,255,0.06)",
          overflow: "hidden",
        }}
      >
        {study.beforeImageUrl ? (
          <img
            src={study.beforeImageUrl}
            alt={`${study.client} — original site (before)`}
            loading="lazy"
            style={{
              position: "absolute",
              inset: 0,
              width: "100%",
              height: "100%",
              objectFit: "cover",
              objectPosition: "center top",
            }}
          />
        ) : null}
        {/* Subtle bottom-only fade so pills + bottom edge stay legible */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(180deg, rgba(8,8,16,0) 0%, rgba(8,8,16,0) 60%, rgba(8,8,16,0.6) 100%)",
          }}
        />
        {/* Top tint just under the pills for contrast */}
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            height: 56,
            background:
              "linear-gradient(180deg, rgba(8,8,16,0.55) 0%, rgba(8,8,16,0) 100%)",
          }}
        />
        {/* Industry pill */}
        <div
          style={{
            position: "absolute",
            top: 14,
            left: 14,
            padding: "6px 12px",
            borderRadius: 100,
            background: "rgba(249,115,22,0.15)",
            border: "1px solid rgba(249,115,22,0.45)",
            color: ORANGE,
            fontFamily: FONT,
            fontSize: 11,
            fontWeight: 700,
            letterSpacing: "0.06em",
            textTransform: "uppercase",
            maxWidth: "58%",
            whiteSpace: "nowrap",
            overflow: "hidden",
            textOverflow: "ellipsis",
          }}
        >
          {study.industry}
        </div>
        {/* Status pill */}
        <div
          style={{
            position: "absolute",
            top: 14,
            right: 14,
            display: "inline-flex",
            alignItems: "center",
            gap: 6,
            padding: "6px 12px",
            borderRadius: 100,
            background: "rgba(34,197,94,0.18)",
            border: "1px solid rgba(34,197,94,0.5)",
            color: "#22c55e",
            fontFamily: FONT,
            fontSize: 11,
            fontWeight: 700,
            letterSpacing: "0.06em",
            textTransform: "uppercase",
          }}
        >
          <FileText size={11} /> Full Teardown
        </div>
      </div>

      {/* Body */}
      <div style={{ padding: "22px 22px 24px", display: "flex", flexDirection: "column", gap: 12 }}>
        <div
          style={{
            fontFamily: FONT,
            fontSize: 11,
            fontWeight: 700,
            letterSpacing: "0.18em",
            textTransform: "uppercase",
            color: ORANGE,
          }}
        >
          Case Study · {study.spots.length} Spots Teardown
        </div>
        <h3
          style={{
            fontFamily: FONT,
            fontSize: 22,
            fontWeight: 800,
            color: "white",
            lineHeight: 1.2,
            letterSpacing: "-0.01em",
            margin: 0,
          }}
        >
          {study.client}
        </h3>
        <p
          style={{
            fontFamily: FONT,
            fontSize: 14,
            color: "rgba(255,255,255,0.62)",
            lineHeight: 1.55,
            margin: 0,
          }}
        >
          {study.tagline}
        </p>

        {/* Hero stats inline */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(2, 1fr)",
            gap: 8,
            marginTop: 4,
          }}
        >
          {study.heroStats.slice(0, 4).map((s) => (
            <div
              key={s.label}
              style={{
                background: "rgba(255,255,255,0.04)",
                border: "1px solid rgba(255,255,255,0.06)",
                borderRadius: 8,
                padding: "8px 10px",
              }}
            >
              <div
                style={{
                  fontFamily: FONT,
                  fontSize: 14,
                  fontWeight: 800,
                  color: "white",
                  letterSpacing: "-0.02em",
                }}
              >
                {s.before} <span style={{ color: ORANGE }}>→</span> {s.after}
              </div>
              <div
                style={{
                  fontFamily: FONT,
                  fontSize: 10,
                  color: "rgba(255,255,255,0.5)",
                  letterSpacing: "0.04em",
                  textTransform: "uppercase",
                  marginTop: 2,
                }}
              >
                {s.label}
              </div>
            </div>
          ))}
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 6,
            color: ORANGE,
            fontFamily: FONT,
            fontSize: 14,
            fontWeight: 700,
            marginTop: 8,
          }}
        >
          Read the full teardown <ArrowRight size={15} />
        </div>
      </div>
    </Link>
  );
}

export default function CaseStudies() {
  const studies = getPublishedCaseStudies();

  return (
    <div style={{ background: BG, minHeight: "100vh", color: "white", fontFamily: FONT }}>
      {/* HERO */}
      <section
        style={{
          position: "relative",
          padding: "80px 24px 56px",
          overflow: "hidden",
          background: "linear-gradient(180deg, #0d0d1f 0%, #080810 100%)",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: -80,
            left: "50%",
            transform: "translateX(-50%)",
            width: 720,
            height: 420,
            background:
              "radial-gradient(ellipse, rgba(249,115,22,0.14) 0%, transparent 70%)",
            pointerEvents: "none",
          }}
        />

        <div style={{ maxWidth: 1280, margin: "0 auto", position: "relative" }}>
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
              background: "rgba(249,115,22,0.1)",
              border: "1px solid rgba(249,115,22,0.25)",
              borderRadius: 100,
              padding: "6px 14px",
              marginBottom: 22,
            }}
          >
            <TrendingUp size={14} color={ORANGE} />
            <span style={{ fontWeight: 700, fontSize: 12, color: ORANGE, letterSpacing: "0.06em", textTransform: "uppercase" }}>
              Long-form revenue teardowns
            </span>
          </div>

          <h1
            style={{
              fontFamily: FONT,
              fontWeight: 800,
              fontSize: "clamp(36px, 5vw, 60px)",
              lineHeight: 1.08,
              letterSpacing: "-0.03em",
              margin: "0 0 20px",
            }}
          >
            Case Studies.
            <br />
            <span
              style={{
                background: `linear-gradient(135deg, ${ORANGE}, #fb923c)`,
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              Spot-by-spot, dollar-by-dollar.
            </span>
          </h1>

          <p
            style={{
              fontSize: 18,
              color: "rgba(255,255,255,0.65)",
              lineHeight: 1.65,
              maxWidth: 720,
              margin: 0,
            }}
          >
            Every case study is a teardown of a real client's old site versus the new one we
            built — annotated with the conversion logic behind each change. Same business,
            same certifications, radically different math.
          </p>
        </div>
      </section>

      {/* GRID */}
      <section style={{ padding: "40px 24px 80px" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto" }}>
          {studies.length === 0 ? (
            <div
              style={{
                padding: "80px 24px",
                textAlign: "center",
                color: "rgba(255,255,255,0.55)",
                fontSize: 16,
              }}
            >
              First teardowns are being prepared. Check back soon.
            </div>
          ) : (
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fill, minmax(340px, 1fr))",
                gap: 24,
              }}
            >
              {studies.map((s) => (
                <CaseStudyCard key={s.slug} study={s} />
              ))}
            </div>
          )}

          <p
            style={{
              marginTop: 60,
              fontSize: 13,
              color: "rgba(255,255,255,0.45)",
              textAlign: "center",
              maxWidth: 720,
              marginLeft: "auto",
              marginRight: "auto",
              lineHeight: 1.6,
            }}
          >
            More teardowns are added as new client engagements ship and as the original
            owners give us permission to publish the strategic detail.
          </p>
        </div>
      </section>
    </div>
  );
}
