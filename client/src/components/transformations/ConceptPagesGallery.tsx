// ============================================================================
// ConceptPagesGallery — filterable card grid of every concept page in a case
// ============================================================================
//
// Spec: SHOWCASE brief, page 26 — "Concept Pages Gallery: card per page,
// page name, page purpose, optional thumbnail, link if live, category
// filter (Core / Audience Sales / Conversion / Trust)."
//
// Renders a category filter pill bar across the top, followed by a grid
// of cards. Every card carries a short purpose statement so the visitor
// understands *why* the page exists, not just that it does.

import { useMemo, useState } from "react";
import {
  CONCEPT_PAGE_CATEGORIES,
  CONCEPT_PAGE_CATEGORY_LABELS,
  type ConceptPage,
  type ConceptPageCategory,
} from "@shared/transformations";

const ORANGE = "#F97316";
const FONT = "'Plus Jakarta Sans', sans-serif";

type FilterValue = "all" | ConceptPageCategory;

export default function ConceptPagesGallery({ pages }: { pages: ConceptPage[] }) {
  const [filter, setFilter] = useState<FilterValue>("all");

  // Pre-compute counts so the filter pills can show "(7)" next to each label.
  const counts = useMemo(() => {
    const c: Record<string, number> = { all: pages.length };
    for (const cat of CONCEPT_PAGE_CATEGORIES) c[cat] = 0;
    for (const p of pages) c[p.category] = (c[p.category] ?? 0) + 1;
    return c;
  }, [pages]);

  const visible = filter === "all" ? pages : pages.filter((p) => p.category === filter);

  return (
    <section data-testid="concept-pages-gallery" style={{ width: "100%" }}>
      {/* Filter pills */}
      <div
        data-testid="cp-filter"
        style={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          gap: 8,
          marginBottom: 28,
        }}
      >
        {(["all", ...CONCEPT_PAGE_CATEGORIES] as FilterValue[]).map((value) => {
          const active = value === filter;
          const label =
            value === "all" ? "All pages" : CONCEPT_PAGE_CATEGORY_LABELS[value];
          const count = counts[value] ?? 0;
          return (
            <button
              key={value}
              type="button"
              data-testid={`cp-filter-${value}`}
              data-active={active}
              onClick={() => setFilter(value)}
              style={{
                border: `1px solid ${active ? ORANGE : "rgba(255,255,255,0.12)"}`,
                background: active ? "rgba(249,115,22,0.18)" : "rgba(255,255,255,0.03)",
                color: active ? ORANGE : "rgba(255,255,255,0.8)",
                padding: "8px 14px",
                borderRadius: 100,
                fontFamily: FONT,
                fontWeight: 700,
                fontSize: 13,
                cursor: "pointer",
              }}
            >
              {label}{" "}
              <span style={{ opacity: 0.6, marginLeft: 4 }}>({count})</span>
            </button>
          );
        })}
      </div>

      {/* Card grid */}
      <div
        data-testid="cp-grid"
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
          gap: 18,
        }}
      >
        {visible.map((p, idx) => {
          const Card = (
            <div
              key={`${p.name}-${idx}`}
              data-testid="cp-card"
              data-category={p.category}
              style={{
                background: "rgba(255,255,255,0.03)",
                border: "1px solid rgba(255,255,255,0.08)",
                borderRadius: 14,
                padding: 20,
                display: "flex",
                flexDirection: "column",
                gap: 10,
                height: "100%",
              }}
            >
              {p.thumbnail?.url && (
                <img
                  src={p.thumbnail.url}
                  alt={p.thumbnail.alt}
                  loading="lazy"
                  style={{
                    width: "100%",
                    aspectRatio: "16 / 10",
                    objectFit: "cover",
                    borderRadius: 8,
                    background: "#050509",
                  }}
                />
              )}
              <div
                style={{
                  fontFamily: FONT,
                  fontSize: 11,
                  fontWeight: 700,
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                  color: ORANGE,
                }}
              >
                {CONCEPT_PAGE_CATEGORY_LABELS[p.category]}
              </div>
              <div
                style={{
                  fontFamily: FONT,
                  fontSize: 17,
                  fontWeight: 800,
                  color: "white",
                  lineHeight: 1.25,
                }}
              >
                {p.name}
              </div>
              <div
                style={{
                  fontFamily: FONT,
                  fontSize: 13.5,
                  color: "rgba(255,255,255,0.65)",
                  lineHeight: 1.55,
                  flex: 1,
                }}
              >
                {p.purpose}
              </div>
              {p.liveUrl && (
                <a
                  href={p.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    fontFamily: FONT,
                    fontSize: 13,
                    fontWeight: 700,
                    color: ORANGE,
                    textDecoration: "underline",
                  }}
                >
                  View live page →
                </a>
              )}
            </div>
          );
          return Card;
        })}
      </div>
      {visible.length === 0 && (
        <div
          style={{
            fontFamily: FONT,
            color: "rgba(255,255,255,0.6)",
            textAlign: "center",
            padding: 28,
          }}
        >
          No pages in this category for this case.
        </div>
      )}
    </section>
  );
}
