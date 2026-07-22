// ============================================================================
// /case-studies/:slug — long-form "10 Spots" teardown detail page.
// ============================================================================
//
// Data-driven: pulls the entire case study record from shared/caseStudies.ts
// and renders the same layout for any future case study.
//
// SiteLayout already provides the BBP Navbar and Footer; this page renders
// only the case content. Branded with BBP's existing dark + orange + Plus
// Jakarta Sans system, NOT the gold/cream serif aesthetic of the original
// source HTML.

import { Link, useParams } from "wouter";
import { ArrowRight, Check, X } from "lucide-react";
import { getCaseStudyBySlug, type CaseStudySpot } from "@shared/caseStudies";

const ORANGE = "#F97316";
const ORANGE_DARK = "#ea580c";
const BG = "#080810";
const FONT = "'Plus Jakarta Sans', sans-serif";

// ── Tiny inline-italic renderer ─────────────────────────────────────────────
// Source content uses *…* for italics and **…** for bold.
function richText(text: string): React.ReactNode {
  // First split on bold pairs **…**, then on italic pairs *…*.
  const parts: React.ReactNode[] = [];
  let remaining = text;
  let key = 0;
  // Bold first
  while (true) {
    const m = remaining.match(/\*\*([^*]+)\*\*/);
    if (!m || m.index === undefined) break;
    if (m.index > 0) parts.push(remaining.slice(0, m.index));
    parts.push(
      <strong key={`b${key++}`} style={{ color: "white", fontWeight: 700 }}>
        {italicize(m[1], key)}
      </strong>
    );
    remaining = remaining.slice(m.index + m[0].length);
  }
  parts.push(italicize(remaining, key));
  return parts;
}
function italicize(text: string, baseKey: number): React.ReactNode {
  const parts: React.ReactNode[] = [];
  let remaining = text;
  let key = baseKey * 100;
  while (true) {
    const m = remaining.match(/\*([^*]+)\*/);
    if (!m || m.index === undefined) break;
    if (m.index > 0) parts.push(remaining.slice(0, m.index));
    parts.push(
      <em key={`i${key++}`} style={{ color: ORANGE, fontStyle: "italic" }}>
        {m[1]}
      </em>
    );
    remaining = remaining.slice(m.index + m[0].length);
  }
  if (remaining) parts.push(remaining);
  return parts;
}

// ── 404 ─────────────────────────────────────────────────────────────────────
function NotFoundPanel() {
  return (
    <section
      style={{
        background: BG,
        minHeight: "70vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "80px 24px",
      }}
    >
      <div style={{ textAlign: "center", maxWidth: 640 }}>
        <div
          style={{
            display: "inline-block",
            padding: "6px 14px",
            background: "rgba(249,115,22,0.1)",
            border: "1px solid rgba(249,115,22,0.25)",
            borderRadius: 100,
            color: ORANGE,
            fontFamily: FONT,
            fontSize: 12,
            fontWeight: 700,
            letterSpacing: "0.06em",
            textTransform: "uppercase",
            marginBottom: 18,
          }}
        >
          Case study not found
        </div>
        <h1
          style={{
            fontFamily: FONT,
            fontWeight: 800,
            fontSize: 36,
            color: "white",
            letterSpacing: "-0.02em",
            margin: "0 0 16px",
          }}
        >
          We couldn't find that teardown.
        </h1>
        <p
          style={{
            fontFamily: FONT,
            fontSize: 16,
            color: "rgba(255,255,255,0.6)",
            lineHeight: 1.6,
            marginBottom: 28,
          }}
        >
          It may not be published yet, or the link is out of date.
        </p>
        <Link
          href="/case-studies"
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 8,
            background: `linear-gradient(135deg, ${ORANGE}, ${ORANGE_DARK})`,
            color: "white",
            padding: "14px 22px",
            borderRadius: 12,
            fontFamily: FONT,
            fontWeight: 700,
            fontSize: 15,
            textDecoration: "none",
            boxShadow: "0 6px 20px rgba(249,115,22,0.4)",
          }}
        >
          See all case studies <ArrowRight size={16} />
        </Link>
      </div>
    </section>
  );
}

// ── Spot block ──────────────────────────────────────────────────────────────
function SpotBlock({ spot, idx }: { spot: CaseStudySpot; idx: number }) {
  const isAlt = idx % 2 === 1;
  return (
    <section
      data-testid="case-spot"
      style={{
        padding: "72px 24px",
        background: isAlt ? "#0a0a14" : "#080810",
        borderTop: "1px solid rgba(255,255,255,0.05)",
      }}
    >
      <div style={{ maxWidth: 1080, margin: "0 auto" }}>
        {/* Spot header */}
        <div style={{ display: "flex", flexDirection: "column", gap: 14, marginBottom: 36 }}>
          <div
            style={{
              fontFamily: FONT,
              fontWeight: 700,
              fontSize: 11,
              letterSpacing: "0.22em",
              textTransform: "uppercase",
              color: ORANGE,
            }}
          >
            {spot.number}
          </div>
          <h3
            style={{
              fontFamily: FONT,
              fontSize: "clamp(28px, 3.8vw, 38px)",
              fontWeight: 800,
              lineHeight: 1.18,
              letterSpacing: "-0.02em",
              color: "white",
              margin: 0,
            }}
          >
            {spot.title}: <span style={{ color: "rgba(255,255,255,0.55)", fontWeight: 500, fontStyle: "italic" }}>{spot.question}</span>
          </h3>

          {/* Lift card */}
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 14,
              alignSelf: "flex-start",
              background: "linear-gradient(135deg, rgba(249,115,22,0.12), rgba(249,115,22,0.04))",
              border: "1px solid rgba(249,115,22,0.35)",
              borderRadius: 14,
              padding: "12px 18px",
              marginTop: 6,
            }}
          >
            <div
              style={{
                fontFamily: FONT,
                fontWeight: 800,
                fontSize: 22,
                color: ORANGE,
                letterSpacing: "-0.02em",
                lineHeight: 1,
              }}
            >
              {spot.liftValue}
            </div>
            <div
              style={{
                fontFamily: FONT,
                fontSize: 12,
                color: "rgba(255,255,255,0.7)",
                fontWeight: 600,
              }}
            >
              {spot.liftLabel}
            </div>
          </div>
        </div>

        {/* Diagnosis vs Prescription */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
            gap: 20,
          }}
        >
          {/* Diagnosis */}
          <div
            style={{
              background: "rgba(220,38,38,0.04)",
              border: "1px solid rgba(220,38,38,0.25)",
              borderRadius: 14,
              padding: "24px 22px",
            }}
          >
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                fontFamily: FONT,
                fontSize: 11,
                fontWeight: 700,
                letterSpacing: "0.16em",
                textTransform: "uppercase",
                color: "#f87171",
                marginBottom: 14,
              }}
            >
              <X size={13} /> Diagnosis — what's broken
            </div>
            {spot.diagnosis.map((p, i) => (
              <p
                key={i}
                style={{
                  fontFamily: FONT,
                  fontSize: 15,
                  color: "rgba(255,255,255,0.78)",
                  lineHeight: 1.7,
                  margin: i === 0 ? "0 0 12px" : "0 0 12px",
                }}
              >
                {richText(p)}
              </p>
            ))}
          </div>
          {/* Prescription */}
          <div
            style={{
              background: "rgba(34,197,94,0.04)",
              border: "1px solid rgba(34,197,94,0.25)",
              borderRadius: 14,
              padding: "24px 22px",
            }}
          >
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                fontFamily: FONT,
                fontSize: 11,
                fontWeight: 700,
                letterSpacing: "0.16em",
                textTransform: "uppercase",
                color: "#4ade80",
                marginBottom: 14,
              }}
            >
              <Check size={13} /> Prescription — what we did
            </div>
            {spot.prescription.map((p, i) => (
              <p
                key={i}
                style={{
                  fontFamily: FONT,
                  fontSize: 15,
                  color: "rgba(255,255,255,0.85)",
                  lineHeight: 1.7,
                  margin: "0 0 12px",
                }}
              >
                {richText(p)}
              </p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// ── Main ────────────────────────────────────────────────────────────────────
export default function CaseStudyDetail() {
  const params = useParams<{ slug: string }>();
  const slug = params.slug;
  const study = slug ? getCaseStudyBySlug(slug) : undefined;

  if (!study) return <NotFoundPanel />;

  return (
    <div
      data-testid="case-study-detail"
      data-slug={study.slug}
      style={{ background: BG, color: "white", fontFamily: FONT }}
    >
      {/* HERO */}
      <section
        style={{
          position: "relative",
          padding: "80px 24px 64px",
          overflow: "hidden",
          background: "linear-gradient(180deg, #0d0d1f 0%, #080810 100%)",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: -120,
            left: "50%",
            transform: "translateX(-50%)",
            width: 900,
            height: 480,
            background: "radial-gradient(ellipse, rgba(249,115,22,0.16) 0%, transparent 70%)",
            pointerEvents: "none",
          }}
        />
        <div style={{ maxWidth: 1080, margin: "0 auto", position: "relative" }}>
          <Link
            href="/case-studies"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 6,
              fontFamily: FONT,
              fontSize: 13,
              fontWeight: 600,
              color: "rgba(255,255,255,0.5)",
              textDecoration: "none",
              marginBottom: 22,
            }}
          >
            ← All case studies
          </Link>

          <div
            style={{
              display: "inline-block",
              padding: "6px 14px",
              background: "rgba(249,115,22,0.1)",
              border: "1px solid rgba(249,115,22,0.25)",
              borderRadius: 100,
              color: ORANGE,
              fontSize: 12,
              fontWeight: 700,
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              marginBottom: 22,
            }}
          >
            {study.eyebrow}
          </div>

          <h1
            data-testid="case-headline"
            style={{
              fontFamily: FONT,
              fontWeight: 800,
              fontSize: "clamp(36px, 6vw, 72px)",
              lineHeight: 1.06,
              letterSpacing: "-0.03em",
              margin: "0 0 24px",
              maxWidth: 980,
            }}
            dangerouslySetInnerHTML={{
              __html: study.heroHeadline.replace(
                /<em>([^<]+)<\/em>/g,
                `<span style="background:linear-gradient(135deg,${ORANGE},#fb923c);-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text;font-style:italic;">$1</span>`
              ),
            }}
          />

          <p
            style={{
              fontSize: 18,
              color: "rgba(255,255,255,0.7)",
              lineHeight: 1.65,
              maxWidth: 760,
              margin: "0 0 36px",
            }}
          >
            {study.heroLede}
          </p>

          {/* Before / After URL bars */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
              gap: 14,
              marginBottom: 36,
            }}
          >
            <UrlBar tag="Before" url={study.beforeUrl} status="○ static brochure" tone="before" />
            <UrlBar tag="After" url={study.afterUrl} status="● conversion engine" tone="after" />
          </div>

          {/* Hero stats */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
              gap: 14,
            }}
          >
            {study.heroStats.map((s) => (
              <div
                key={s.label}
                style={{
                  background: "rgba(255,255,255,0.04)",
                  border: "1px solid rgba(255,255,255,0.08)",
                  borderRadius: 14,
                  padding: "20px 22px",
                }}
              >
                <div
                  style={{
                    fontFamily: FONT,
                    fontWeight: 800,
                    fontSize: 32,
                    color: "white",
                    letterSpacing: "-0.025em",
                    lineHeight: 1.05,
                  }}
                >
                  {s.before}{" "}
                  <span style={{ color: ORANGE, fontWeight: 700, fontSize: 24 }}>→</span>{" "}
                  {s.after}
                </div>
                <div
                  style={{
                    fontFamily: FONT,
                    fontSize: 12,
                    color: "rgba(255,255,255,0.5)",
                    marginTop: 6,
                    letterSpacing: "0.02em",
                  }}
                >
                  {s.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SCOREBOARD */}
      <section style={{ padding: "72px 24px", background: "#0a0a14" }}>
        <div style={{ maxWidth: 1080, margin: "0 auto" }}>
          <div style={{ marginBottom: 32 }}>
            <div
              style={{
                fontFamily: FONT,
                fontWeight: 700,
                fontSize: 11,
                letterSpacing: "0.22em",
                textTransform: "uppercase",
                color: ORANGE,
                marginBottom: 10,
              }}
            >
              01 / Overview
            </div>
            <h2
              style={{
                fontFamily: FONT,
                fontWeight: 800,
                fontSize: "clamp(28px, 4vw, 42px)",
                lineHeight: 1.15,
                letterSpacing: "-0.02em",
                color: "white",
                margin: "0 0 12px",
              }}
            >
              The <em style={{ color: ORANGE, fontStyle: "italic" }}>scoreboard</em> — at a glance.
            </h2>
            <p
              style={{
                fontFamily: FONT,
                fontSize: 16,
                color: "rgba(255,255,255,0.6)",
                lineHeight: 1.6,
                maxWidth: 720,
                margin: 0,
              }}
            >
              Before you scroll the spot-by-spot teardown, here's the high-altitude diff. If a
              website is judged by whether it makes money, the old one was a leaflet.
            </p>
          </div>

          <div
            style={{
              border: "1px solid rgba(255,255,255,0.08)",
              borderRadius: 14,
              overflow: "hidden",
              background: "rgba(255,255,255,0.02)",
            }}
          >
            <div style={{ overflowX: "auto" }}>
              <table style={{ width: "100%", borderCollapse: "collapse", fontFamily: FONT }}>
                <thead>
                  <tr style={{ background: "rgba(0,0,0,0.4)" }}>
                    <th style={thStyle}>Dimension</th>
                    <th style={thStyle}>Before — {study.beforeUrl}</th>
                    <th style={{ ...thStyle, color: ORANGE }}>After — {study.afterUrl}</th>
                  </tr>
                </thead>
                <tbody>
                  {study.scoreboard.map((row, i) => (
                    <tr
                      key={i}
                      style={{
                        borderTop: "1px solid rgba(255,255,255,0.05)",
                      }}
                    >
                      <td style={{ ...tdStyle, color: "rgba(255,255,255,0.55)", fontWeight: 700 }}>
                        {row.dimension}
                      </td>
                      <td style={{ ...tdStyle, color: "rgba(255,255,255,0.5)" }}>{row.before}</td>
                      <td style={{ ...tdStyle, color: "white", fontWeight: 600 }}>{row.after}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* SPOTS */}
      <div>
        {study.spots.map((spot, i) => (
          <SpotBlock key={spot.number} spot={spot} idx={i} />
        ))}
      </div>

      {/* RESULTS */}
      <section style={{ padding: "84px 24px", background: "#0a0a14" }}>
        <div style={{ maxWidth: 1080, margin: "0 auto" }}>
          <div style={{ marginBottom: 36 }}>
            <div
              style={{
                fontFamily: FONT,
                fontWeight: 700,
                fontSize: 11,
                letterSpacing: "0.22em",
                textTransform: "uppercase",
                color: ORANGE,
                marginBottom: 10,
              }}
            >
              02 / Results
            </div>
            <h2
              style={{
                fontFamily: FONT,
                fontWeight: 800,
                fontSize: "clamp(28px, 4vw, 42px)",
                lineHeight: 1.15,
                letterSpacing: "-0.02em",
                color: "white",
                margin: "0 0 12px",
              }}
            >
              By the <em style={{ color: ORANGE, fontStyle: "italic" }}>numbers.</em>
            </h2>
            <p
              style={{
                fontFamily: FONT,
                fontSize: 16,
                color: "rgba(255,255,255,0.6)",
                lineHeight: 1.6,
                maxWidth: 720,
                margin: 0,
              }}
            >
              A site is a financial instrument. The right question isn't "is it pretty?" — it's
              "what's the lift?"
            </p>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
              gap: 16,
              marginBottom: 40,
            }}
          >
            {study.resultsGrid.map((r) => (
              <div
                key={r.label}
                style={{
                  background: "linear-gradient(180deg, rgba(20,22,32,0.85) 0%, rgba(13,13,26,0.95) 100%)",
                  border: "1px solid rgba(255,255,255,0.08)",
                  borderRadius: 14,
                  padding: "24px 22px",
                }}
              >
                <div
                  style={{
                    fontFamily: FONT,
                    fontSize: 11,
                    fontWeight: 700,
                    letterSpacing: "0.16em",
                    textTransform: "uppercase",
                    color: "rgba(255,255,255,0.5)",
                    marginBottom: 12,
                  }}
                >
                  {r.label}
                </div>
                <div style={{ display: "flex", alignItems: "baseline", gap: 14, marginBottom: 12 }}>
                  <div
                    style={{
                      fontFamily: FONT,
                      fontWeight: 800,
                      fontSize: 36,
                      color: "rgba(255,255,255,0.32)",
                      letterSpacing: "-0.03em",
                      textDecoration: "line-through",
                      textDecorationColor: "rgba(220,38,38,0.6)",
                    }}
                  >
                    {r.before}
                  </div>
                  <div style={{ color: ORANGE, fontWeight: 800, fontSize: 24 }}>→</div>
                  <div
                    style={{
                      fontFamily: FONT,
                      fontWeight: 800,
                      fontSize: 36,
                      color: ORANGE,
                      letterSpacing: "-0.03em",
                    }}
                  >
                    {r.after}
                  </div>
                </div>
                <p
                  style={{
                    fontFamily: FONT,
                    fontSize: 14,
                    color: "rgba(255,255,255,0.6)",
                    lineHeight: 1.55,
                    margin: 0,
                  }}
                >
                  {r.description}
                </p>
              </div>
            ))}
          </div>

          {/* Big picture */}
          <div
            style={{
              background: "linear-gradient(135deg, rgba(249,115,22,0.06), rgba(0,0,0,0.4))",
              border: "1px solid rgba(249,115,22,0.25)",
              borderRadius: 18,
              padding: "36px 32px",
            }}
          >
            <div
              style={{
                fontFamily: FONT,
                fontWeight: 700,
                fontSize: 11,
                letterSpacing: "0.22em",
                textTransform: "uppercase",
                color: ORANGE,
                marginBottom: 14,
              }}
            >
              The big picture
            </div>
            <p
              style={{
                fontFamily: FONT,
                fontSize: "clamp(20px, 2.4vw, 30px)",
                lineHeight: 1.3,
                color: "white",
                fontWeight: 500,
                letterSpacing: "-0.01em",
                margin: "0 0 16px",
              }}
            >
              The old site was a{" "}
              <span
                style={{
                  textDecoration: "line-through",
                  textDecorationColor: "#dc2626",
                  textDecorationThickness: 2,
                  color: "rgba(255,255,255,0.5)",
                }}
              >
                {study.bigPicture.strikethrough}
              </span>
              {study.bigPicture.rest}
              <br />
              <em
                style={{
                  fontStyle: "italic",
                  background: `linear-gradient(135deg, ${ORANGE}, #fb923c)`,
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                {study.bigPicture.emphasis}
              </em>
            </p>
            <p
              style={{
                fontFamily: FONT,
                fontSize: 15,
                color: "rgba(255,255,255,0.62)",
                lineHeight: 1.6,
                maxWidth: 760,
                margin: 0,
              }}
            >
              Same expertise. Same certifications. Same talented field staff. The only thing we
              changed was the part of the business that touches a prospect <em>before</em> they
              call you. And that's the part that decides whether they call you at all.
            </p>
          </div>
        </div>
      </section>

      {/* CLOSING CTA */}
      <section
        style={{
          padding: "84px 24px",
          background: "linear-gradient(180deg, #080810 0%, #0d0d1f 100%)",
          textAlign: "center",
        }}
      >
        <div style={{ maxWidth: 760, margin: "0 auto" }}>
          <div
            style={{
              display: "inline-block",
              padding: "6px 14px",
              background: "rgba(249,115,22,0.1)",
              border: "1px solid rgba(249,115,22,0.25)",
              borderRadius: 100,
              color: ORANGE,
              fontSize: 12,
              fontWeight: 700,
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              marginBottom: 22,
            }}
          >
            For founders & operators
          </div>
          <h2
            style={{
              fontFamily: FONT,
              fontWeight: 800,
              fontSize: "clamp(30px, 4.2vw, 50px)",
              lineHeight: 1.12,
              letterSpacing: "-0.03em",
              color: "white",
              margin: "0 0 18px",
            }}
          >
            Your website is either a <em style={{ color: "rgba(255,255,255,0.5)", fontStyle: "italic" }}>cost</em>
            <br />
            or a{" "}
            <span
              style={{
                background: `linear-gradient(135deg, ${ORANGE}, #fb923c)`,
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
                fontStyle: "italic",
              }}
            >
              revenue engine.
            </span>
            <br />
            It can't be both.
          </h2>
          <p
            style={{
              fontFamily: FONT,
              fontSize: 17,
              color: "rgba(255,255,255,0.65)",
              lineHeight: 1.6,
              margin: "0 0 32px",
            }}
          >
            We'll show you exactly how much revenue your current site is leaving on the table —
            and what it would look like to build the engine instead. It's free. It takes 30
            minutes. You'll see numbers.
          </p>
          <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
            <Link
              href="/start"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                background: `linear-gradient(135deg, ${ORANGE}, ${ORANGE_DARK})`,
                color: "white",
                padding: "16px 26px",
                borderRadius: 12,
                fontFamily: FONT,
                fontWeight: 700,
                fontSize: 16,
                textDecoration: "none",
                boxShadow: "0 8px 28px rgba(249,115,22,0.45)",
              }}
            >
              Get my free revenue audit <ArrowRight size={16} />
            </Link>
            <Link
              href="/case-studies"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                background: "transparent",
                color: "rgba(255,255,255,0.85)",
                padding: "16px 26px",
                borderRadius: 12,
                border: "1px solid rgba(255,255,255,0.18)",
                fontFamily: FONT,
                fontWeight: 600,
                fontSize: 16,
                textDecoration: "none",
              }}
            >
              See more case studies
            </Link>
          </div>
          <div
            style={{
              marginTop: 26,
              fontFamily: FONT,
              fontSize: 12,
              letterSpacing: "0.16em",
              textTransform: "uppercase",
              color: ORANGE,
              fontWeight: 700,
            }}
          >
            → No deck. No discovery-call gauntlet. Just your numbers.
          </div>
        </div>
      </section>
    </div>
  );
}

// ── Bits ────────────────────────────────────────────────────────────────────
function UrlBar({
  tag,
  url,
  status,
  tone,
}: {
  tag: string;
  url: string;
  status: string;
  tone: "before" | "after";
}) {
  const accent = tone === "after" ? ORANGE : "rgba(220,38,38,0.7)";
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: 12,
        padding: "10px 14px",
        background: tone === "after" ? "rgba(249,115,22,0.06)" : "rgba(255,255,255,0.04)",
        border: `1px solid ${tone === "after" ? "rgba(249,115,22,0.4)" : "rgba(255,255,255,0.1)"}`,
        borderRadius: 12,
        fontFamily: FONT,
      }}
    >
      <span
        style={{
          padding: "4px 10px",
          borderRadius: 100,
          background: tone === "after" ? "rgba(249,115,22,0.2)" : "rgba(220,38,38,0.2)",
          color: accent,
          fontSize: 10,
          fontWeight: 700,
          letterSpacing: "0.16em",
          textTransform: "uppercase",
        }}
      >
        {tag}
      </span>
      <div style={{ display: "flex", gap: 4 }}>
        <span style={{ width: 8, height: 8, borderRadius: "50%", background: "rgba(255,255,255,0.15)" }} />
        <span style={{ width: 8, height: 8, borderRadius: "50%", background: "rgba(255,255,255,0.15)" }} />
        <span style={{ width: 8, height: 8, borderRadius: "50%", background: "rgba(255,255,255,0.15)" }} />
      </div>
      <div style={{ flex: 1, minWidth: 0, color: "white", fontSize: 13, fontFamily: "ui-monospace, SFMono-Regular, monospace", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
        {url}
      </div>
      <div style={{ color: accent, fontSize: 11, fontWeight: 700, letterSpacing: "0.04em" }}>{status}</div>
    </div>
  );
}

const thStyle: React.CSSProperties = {
  textAlign: "left",
  padding: "14px 18px",
  fontFamily: FONT,
  fontSize: 11,
  fontWeight: 700,
  letterSpacing: "0.14em",
  textTransform: "uppercase",
  color: "rgba(255,255,255,0.55)",
};
const tdStyle: React.CSSProperties = {
  padding: "14px 18px",
  fontFamily: FONT,
  fontSize: 14,
  lineHeight: 1.5,
  verticalAlign: "top",
};
