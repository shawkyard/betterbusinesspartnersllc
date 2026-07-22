// ============================================================================
// PageArchitectureCompare — two-column "old structure → new structure" view
// ============================================================================
//
// Spec: SHOWCASE brief, page 26 — "Comparison of Original Public Website
// Structure vs BBP Concept Structure (Two Columns)" + "page-count summary"
// + "narrative takeaway."
//
// Renders a side-by-side numbered list. The left column is the existing
// public site as inventoried by BBP; the right column is the concept
// expansion. Numbering on the right column resets so the visitor sees
// "1. Home … 20. Cosmetic Dentistry" — the brief's exact pattern.

import type { PageArchitecture } from "@shared/transformations";

const ORANGE = "#F97316";
const FONT = "'Plus Jakarta Sans', sans-serif";

function Column({
  side,
  tone,
}: {
  side: PageArchitecture["before"];
  tone: "before" | "after";
}) {
  const isAfter = tone === "after";
  return (
    <div
      data-testid={`pa-column-${tone}`}
      style={{
        background: isAfter ? "rgba(249,115,22,0.06)" : "rgba(255,255,255,0.03)",
        border: `1px solid ${
          isAfter ? "rgba(249,115,22,0.35)" : "rgba(255,255,255,0.08)"
        }`,
        borderRadius: 16,
        padding: "26px 28px",
      }}
    >
      <div
        style={{
          fontFamily: FONT,
          fontSize: 11,
          fontWeight: 700,
          letterSpacing: "0.1em",
          textTransform: "uppercase",
          color: isAfter ? ORANGE : "rgba(255,255,255,0.55)",
          marginBottom: 6,
        }}
      >
        {isAfter ? "After" : "Before"}
      </div>
      <h3
        style={{
          margin: 0,
          fontFamily: FONT,
          fontWeight: 800,
          fontSize: 22,
          color: "white",
          lineHeight: 1.25,
        }}
      >
        {side.heading}
      </h3>
      <p
        style={{
          marginTop: 8,
          marginBottom: 18,
          fontFamily: FONT,
          fontSize: 14,
          color: "rgba(255,255,255,0.6)",
          lineHeight: 1.6,
        }}
      >
        {side.caption}
      </p>
      <ol
        data-testid={`pa-list-${tone}`}
        style={{
          listStyle: "none",
          counterReset: "page-arch",
          padding: 0,
          margin: 0,
          display: "grid",
          gap: 10,
        }}
      >
        {side.pages.map((page, idx) => (
          <li
            key={`${page}-${idx}`}
            style={{
              display: "flex",
              gap: 14,
              alignItems: "baseline",
              fontFamily: FONT,
              fontSize: 15,
              color: "white",
            }}
          >
            <span
              style={{
                minWidth: 28,
                textAlign: "right",
                fontWeight: 800,
                color: isAfter ? ORANGE : "rgba(255,255,255,0.4)",
                fontVariantNumeric: "tabular-nums",
              }}
            >
              {String(idx + 1).padStart(2, "0")}
            </span>
            <span>{page}</span>
          </li>
        ))}
      </ol>
      <div
        style={{
          marginTop: 22,
          paddingTop: 14,
          borderTop: "1px solid rgba(255,255,255,0.08)",
          fontFamily: FONT,
          fontSize: 12,
          fontWeight: 700,
          letterSpacing: "0.1em",
          textTransform: "uppercase",
          color: isAfter ? ORANGE : "rgba(255,255,255,0.5)",
        }}
      >
        {side.pages.length} pages
      </div>
    </div>
  );
}

export default function PageArchitectureCompare({ data }: { data: PageArchitecture }) {
  return (
    <section data-testid="page-architecture" style={{ width: "100%" }}>
      <h2
        style={{
          fontFamily: FONT,
          fontWeight: 900,
          fontSize: "clamp(26px, 3vw, 36px)",
          lineHeight: 1.15,
          letterSpacing: "-0.02em",
          color: "white",
          margin: 0,
          textAlign: "center",
          maxWidth: 880,
          marginInline: "auto",
        }}
      >
        {data.headline}
      </h2>
      {data.takeaway && (
        <p
          style={{
            fontFamily: FONT,
            fontSize: 16,
            color: "rgba(255,255,255,0.7)",
            lineHeight: 1.7,
            margin: "14px auto 36px",
            maxWidth: 760,
            textAlign: "center",
          }}
        >
          {data.takeaway}
        </p>
      )}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: 24,
          alignItems: "start",
        }}
        className="pa-grid"
      >
        <Column side={data.before} tone="before" />
        <Column side={data.after} tone="after" />
      </div>
      {/* Mobile collapse rule (single-column under 720px). The grid above
          is the desktop default; this stylesheet flips it on small screens
          without forcing a runtime measurement. */}
      <style>{`
        @media (max-width: 720px) {
          .pa-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}
