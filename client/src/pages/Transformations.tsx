// ============================================================================
// /transformations — gallery landing page
// ============================================================================
//
// Spec: SHOWCASE brief, pages 9–11 + 26.
//
// Page sections (top → bottom):
//   1. Hero ribbon + headline + brief description + CTA to request preview.
//   2. Filter row: industry + customer goal + status + free-text search.
//   3. Card grid of every published case (featured first).
//   4. "More transformation examples are being added" footnote.
//   5. Universal disclosure paragraph (mandatory per the brief).
//
// Cards always show: business name, industry tag, status ribbon, one-line
// transformation idea, and a small "before → after" thumbnail set. Cards
// in placeholder mode are clearly labeled "Concept In Development" so we
// never falsely imply a published rebuild.

import { Link } from "wouter";
import { useMemo, useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import {
  TRANSFORMATION_GOAL_LABELS,
  TRANSFORMATION_STATUS_LABELS,
  getPublishedTransformations,
  getTransformationIndustries,
  type TransformationCase,
  type TransformationGoal,
  type TransformationStatus,
} from "@shared/transformations";

const ORANGE = "#F97316";
const BG = "#080810";
const FONT = "'Plus Jakarta Sans', sans-serif";

// ── Status ribbon shown on each card ────────────────────────────────────────
function StatusRibbon({ status }: { status: TransformationStatus }) {
  const tone =
    status === "verified-results-case-study"
      ? { bg: "rgba(34,197,94,0.15)", fg: "#22c55e", border: "rgba(34,197,94,0.45)" }
      : status === "live-client-website"
      ? { bg: "rgba(59,130,246,0.15)", fg: "#3b82f6", border: "rgba(59,130,246,0.45)" }
      : status === "approved-client-build"
      ? { bg: "rgba(168,85,247,0.15)", fg: "#a855f7", border: "rgba(168,85,247,0.45)" }
      : status === "private-prospect-preview"
      ? { bg: "rgba(255,255,255,0.06)", fg: "rgba(255,255,255,0.85)", border: "rgba(255,255,255,0.2)" }
      : { bg: "rgba(249,115,22,0.15)", fg: ORANGE, border: "rgba(249,115,22,0.45)" };
  return (
    <span
      data-testid="card-status-ribbon"
      data-status={status}
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 6,
        padding: "4px 10px",
        borderRadius: 100,
        background: tone.bg,
        color: tone.fg,
        border: `1px solid ${tone.border}`,
        fontFamily: FONT,
        fontSize: 11,
        fontWeight: 700,
        letterSpacing: "0.06em",
        textTransform: "uppercase",
      }}
    >
      {TRANSFORMATION_STATUS_LABELS[status]}
    </span>
  );
}

// ── Card ────────────────────────────────────────────────────────────────────
function CaseCard({ c }: { c: TransformationCase }) {
  const isPlaceholder = c.placeholder === true;
  return (
    <Link
      href={`/transformations/${c.slug}`}
      data-testid="case-card"
      data-slug={c.slug}
      data-placeholder={isPlaceholder}
      style={{
        textDecoration: "none",
        color: "inherit",
        display: "block",
      }}
    >
      <article
        style={{
          background: "#0d0d1a",
          border: `1px solid ${
            c.featured && !isPlaceholder
              ? "rgba(249,115,22,0.4)"
              : "rgba(255,255,255,0.08)"
          }`,
          borderRadius: 16,
          overflow: "hidden",
          transition: "transform 200ms ease, border-color 200ms ease, box-shadow 200ms ease",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          opacity: isPlaceholder ? 0.92 : 1,
        }}
        onMouseEnter={(e) => {
          (e.currentTarget as HTMLDivElement).style.transform = "translateY(-3px)";
          (e.currentTarget as HTMLDivElement).style.boxShadow =
            "0 24px 60px rgba(0,0,0,0.45), 0 0 0 1px rgba(249,115,22,0.25)";
        }}
        onMouseLeave={(e) => {
          (e.currentTarget as HTMLDivElement).style.transform = "translateY(0)";
          (e.currentTarget as HTMLDivElement).style.boxShadow = "none";
        }}
      >
        {/* Before/after micro-pair */}
        <div
          style={{
            position: "relative",
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 0,
            background: "#000",
          }}
        >
          <img
            src={c.hero.before.url}
            alt={c.hero.before.alt}
            loading="lazy"
            style={{
              width: "100%",
              aspectRatio: "16 / 10",
              objectFit: "cover",
              display: "block",
              opacity: 0.85,
            }}
          />
          <img
            src={c.hero.after.url}
            alt={c.hero.after.alt}
            loading="lazy"
            style={{
              width: "100%",
              aspectRatio: "16 / 10",
              objectFit: "cover",
              display: "block",
              borderLeft: `2px solid ${ORANGE}`,
            }}
          />
          {/* Before/after labels */}
          <span
            style={{
              position: "absolute",
              top: 10,
              left: 10,
              background: "rgba(0,0,0,0.65)",
              color: "rgba(255,255,255,0.85)",
              fontFamily: FONT,
              fontWeight: 700,
              fontSize: 10,
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              padding: "3px 8px",
              borderRadius: 4,
            }}
          >
            Before
          </span>
          <span
            style={{
              position: "absolute",
              top: 10,
              right: 10,
              background: "rgba(249,115,22,0.92)",
              color: "white",
              fontFamily: FONT,
              fontWeight: 700,
              fontSize: 10,
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              padding: "3px 8px",
              borderRadius: 4,
            }}
          >
            After
          </span>
        </div>
        {/* Body */}
        <div
          style={{
            padding: "18px 20px 20px",
            display: "flex",
            flexDirection: "column",
            gap: 10,
            flex: 1,
          }}
        >
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            <span
              style={{
                fontFamily: FONT,
                fontSize: 11,
                fontWeight: 700,
                letterSpacing: "0.08em",
                textTransform: "uppercase",
                color: ORANGE,
              }}
            >
              {c.industry}
            </span>
          </div>
          <h3
            style={{
              fontFamily: FONT,
              fontWeight: 800,
              fontSize: 19,
              lineHeight: 1.25,
              color: "white",
              margin: 0,
            }}
          >
            {c.business}
          </h3>
          <p
            style={{
              fontFamily: FONT,
              fontSize: 13.5,
              color: "rgba(255,255,255,0.65)",
              lineHeight: 1.55,
              margin: 0,
              flex: 1,
            }}
          >
            {c.oneLine}
          </p>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginTop: 4,
            }}
          >
            <StatusRibbon status={c.status} />
            <span
              style={{
                fontFamily: FONT,
                fontSize: 12,
                fontWeight: 700,
                color: ORANGE,
              }}
            >
              View case →
            </span>
          </div>
        </div>
      </article>
    </Link>
  );
}

// ── Page ────────────────────────────────────────────────────────────────────
export default function Transformations() {
  const [industry, setIndustry] = useState<string>("all");
  const [goal, setGoal] = useState<TransformationGoal | "all">("all");
  const [statusFilter, setStatusFilter] = useState<TransformationStatus | "all">("all");
  const [q, setQ] = useState("");

  const allCases = useMemo(() => getPublishedTransformations(), []);
  const industries = useMemo(() => getTransformationIndustries(), []);

  const filtered = useMemo(() => {
    const term = q.trim().toLowerCase();
    return allCases.filter((c) => {
      if (industry !== "all" && c.industry !== industry) return false;
      if (goal !== "all" && !c.goals.includes(goal)) return false;
      if (statusFilter !== "all" && c.status !== statusFilter) return false;
      if (term) {
        const hay = [c.business, c.industry, c.oneLine, c.headline].join(" ").toLowerCase();
        if (!hay.includes(term)) return false;
      }
      return true;
    });
  }, [allCases, industry, goal, statusFilter, q]);

  return (
    <div style={{ background: BG, minHeight: "100vh", paddingTop: 68 }}>
      <Navbar />

      {/* ── Hero ─────────────────────────────────────────────────────── */}
      <section
        style={{
          position: "relative",
          padding: "84px 24px 40px",
          background: "linear-gradient(180deg, #0d0d1f 0%, #080810 100%)",
          overflow: "hidden",
        }}
      >
        <div
          aria-hidden
          style={{
            position: "absolute",
            top: -120,
            left: "50%",
            transform: "translateX(-50%)",
            width: 900,
            height: 540,
            background: "radial-gradient(ellipse, rgba(249,115,22,0.10) 0%, transparent 70%)",
            pointerEvents: "none",
          }}
        />
        <div style={{ maxWidth: 1180, margin: "0 auto", position: "relative" }}>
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
            <span
              aria-hidden
              style={{ width: 7, height: 7, background: "#22C55E", borderRadius: "50%" }}
            />
            <span
              style={{
                fontFamily: FONT,
                fontWeight: 600,
                fontSize: 13,
                color: ORANGE,
              }}
            >
              Public website transformation showcase
            </span>
          </div>
          <h1
            style={{
              fontFamily: FONT,
              fontWeight: 900,
              fontSize: "clamp(36px, 5.4vw, 64px)",
              lineHeight: 1.05,
              letterSpacing: "-0.03em",
              color: "white",
              margin: "0 0 18px",
              maxWidth: 980,
            }}
          >
            How a Real Business Website Becomes an
            <span
              style={{
                background: "linear-gradient(135deg, #F97316, #fb923c)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              {" "}Audience-Specific Sales Website
            </span>
          </h1>
          <p
            style={{
              fontFamily: FONT,
              fontSize: 18,
              color: "rgba(255,255,255,0.7)",
              lineHeight: 1.7,
              margin: "0 0 28px",
              maxWidth: 760,
            }}
          >
            Each transformation in this showcase takes a real business's existing
            website and reimagines it as a more complete sales website with
            dedicated pages for the customer types, services, and use cases their
            real buyers actually care about.
          </p>
          <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
            <Link
              href="/transformations/request-preview"
              style={{ textDecoration: "none" }}
            >
              <button
                style={{
                  padding: "14px 26px",
                  borderRadius: 12,
                  background: "linear-gradient(135deg, #F97316, #ea580c)",
                  border: "none",
                  cursor: "pointer",
                  fontFamily: FONT,
                  fontWeight: 700,
                  fontSize: 16,
                  color: "white",
                  boxShadow: "0 6px 25px rgba(249,115,22,0.45)",
                }}
              >
                Request My Website Transformation Preview
              </button>
            </Link>
            <a href="#cases" style={{ textDecoration: "none" }}>
              <button
                style={{
                  padding: "14px 26px",
                  borderRadius: 12,
                  background: "rgba(255,255,255,0.04)",
                  border: "1px solid rgba(255,255,255,0.18)",
                  color: "white",
                  fontFamily: FONT,
                  fontWeight: 700,
                  fontSize: 16,
                  cursor: "pointer",
                }}
              >
                Browse the showcase ↓
              </button>
            </a>
          </div>
        </div>
      </section>

      {/* ── Filters ──────────────────────────────────────────────────── */}
      <section
        id="cases"
        style={{ padding: "30px 24px 0", background: BG }}
        data-testid="transformations-filters"
      >
        <div style={{ maxWidth: 1180, margin: "0 auto" }}>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
              gap: 12,
              padding: "16px 18px",
              background: "rgba(255,255,255,0.03)",
              border: "1px solid rgba(255,255,255,0.08)",
              borderRadius: 14,
            }}
          >
            <input
              type="text"
              placeholder="Search business or transformation idea…"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              data-testid="filter-search"
              style={{
                background: "rgba(255,255,255,0.04)",
                border: "1px solid rgba(255,255,255,0.12)",
                color: "white",
                borderRadius: 8,
                padding: "10px 14px",
                fontFamily: FONT,
                fontSize: 14,
                outline: "none",
              }}
            />
            <select
              value={industry}
              onChange={(e) => setIndustry(e.target.value)}
              data-testid="filter-industry"
              style={selectStyle}
            >
              <option value="all">All industries</option>
              {industries.map((i) => (
                <option key={i} value={i}>
                  {i}
                </option>
              ))}
            </select>
            <select
              value={goal}
              onChange={(e) =>
                setGoal((e.target.value as TransformationGoal) || "all")
              }
              data-testid="filter-goal"
              style={selectStyle}
            >
              <option value="all">All customer goals</option>
              {Object.entries(TRANSFORMATION_GOAL_LABELS).map(([v, label]) => (
                <option key={v} value={v}>
                  {label}
                </option>
              ))}
            </select>
            <select
              value={statusFilter}
              onChange={(e) =>
                setStatusFilter((e.target.value as TransformationStatus) || "all")
              }
              data-testid="filter-status"
              style={selectStyle}
            >
              <option value="all">All statuses</option>
              {Object.entries(TRANSFORMATION_STATUS_LABELS).map(([v, label]) => (
                <option key={v} value={v}>
                  {label}
                </option>
              ))}
            </select>
          </div>
          {/* Result count + reset */}
          <div
            style={{
              padding: "14px 4px 0",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              fontFamily: FONT,
              fontSize: 13,
              color: "rgba(255,255,255,0.6)",
            }}
          >
            <span data-testid="results-count">
              Showing <strong style={{ color: "white" }}>{filtered.length}</strong>{" "}
              of {allCases.length} cases
            </span>
            {(industry !== "all" || goal !== "all" || statusFilter !== "all" || q) && (
              <button
                type="button"
                onClick={() => {
                  setIndustry("all");
                  setGoal("all");
                  setStatusFilter("all");
                  setQ("");
                }}
                style={{
                  background: "transparent",
                  border: "1px solid rgba(255,255,255,0.18)",
                  color: "white",
                  fontFamily: FONT,
                  fontSize: 12,
                  fontWeight: 700,
                  borderRadius: 100,
                  padding: "6px 12px",
                  cursor: "pointer",
                }}
              >
                Reset filters
              </button>
            )}
          </div>
        </div>
      </section>

      {/* ── Card grid ────────────────────────────────────────────────── */}
      <section style={{ padding: "28px 24px 40px", background: BG }}>
        <div style={{ maxWidth: 1180, margin: "0 auto" }}>
          {filtered.length === 0 ? (
            <div
              style={{
                background: "rgba(255,255,255,0.03)",
                border: "1px dashed rgba(255,255,255,0.15)",
                borderRadius: 14,
                padding: 40,
                textAlign: "center",
                fontFamily: FONT,
                color: "rgba(255,255,255,0.7)",
              }}
            >
              No cases match those filters yet. Try clearing them.
            </div>
          ) : (
            <div
              data-testid="cases-grid"
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))",
                gap: 22,
              }}
            >
              {filtered.map((c) => (
                <CaseCard key={c.slug} c={c} />
              ))}
            </div>
          )}

          <p
            style={{
              fontFamily: FONT,
              fontSize: 13,
              color: "rgba(255,255,255,0.5)",
              textAlign: "center",
              marginTop: 28,
            }}
          >
            More transformation examples are being added as they are completed.
          </p>
        </div>
      </section>

      {/* ── Universal disclosure ─────────────────────────────────────── */}
      <section
        style={{
          padding: "20px 24px 60px",
          background: BG,
        }}
      >
        <div
          style={{
            maxWidth: 980,
            margin: "0 auto",
            background: "rgba(255,255,255,0.03)",
            border: "1px solid rgba(255,255,255,0.08)",
            borderRadius: 14,
            padding: "22px 26px",
            fontFamily: FONT,
            fontSize: 13.5,
            color: "rgba(255,255,255,0.65)",
            lineHeight: 1.65,
          }}
        >
          <strong style={{ color: "white" }}>About these transformations.</strong>{" "}
          The work shown in the Transformations Showcase is presented as a
          combination of independent BBP redesign demonstrations created from
          publicly available business information, approved client builds, and
          live or measured client work — clearly labeled in each case. BBP does
          not present concept demonstrations as verified client outcomes.
        </div>
      </section>

      <Footer />
    </div>
  );
}

const selectStyle: React.CSSProperties = {
  background: "rgba(255,255,255,0.04)",
  border: "1px solid rgba(255,255,255,0.12)",
  color: "white",
  borderRadius: 8,
  padding: "10px 14px",
  fontFamily: FONT,
  fontSize: 14,
  outline: "none",
};
