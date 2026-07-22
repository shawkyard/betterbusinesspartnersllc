// ============================================================================
// /transformations/:slug — per-case template page
// ============================================================================
//
// Spec: SHOWCASE brief, pages 22–28.
//
// One reusable template renders every case. Sections that don't have data
// in the case object are skipped. Sections rendered (top → bottom):
//
//   1. Status ribbon + headline + meta (industry, location, reviewed-on).
//   2. Hero before/after pair (wide BeforeAfterViewer).
//   3. Mandatory disclosure paragraph.
//   4. "What works" + "Missed opportunity" two-column module.
//   5. Visual difference breakdown (categorized blocks).
//   6. Page architecture comparison (PageArchitectureCompare component).
//   7. Annotated callout list (1–8 hero callouts).
//   8. Concept pages gallery (filterable card grid).
//   9. Business-value section + business-value disclosure.
//   10. Verified results (only if any).
//   11. Image authenticity statement.
//   12. CTA (button → /transformations/request-preview?slug=…).
//   13. Source ledger footer (official URL + concept URL + reviewed-on).
//
// Placeholder cases skip sections 4–10 and instead show a clearly labeled
// "Concept In Development" panel + the official-website link.

import { Link, useRoute } from "wouter";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import BeforeAfterViewer from "@/components/transformations/BeforeAfterViewer";
import PageArchitectureCompare from "@/components/transformations/PageArchitectureCompare";
import ConceptPagesGallery from "@/components/transformations/ConceptPagesGallery";
import {
  TRANSFORMATION_STATUS_LABELS,
  VISUAL_DIFFERENCE_CATEGORY_LABELS,
  findTransformationBySlug,
  DEFAULT_CTA_BODY,
  DEFAULT_CTA_BUTTON_LABEL,
  DEFAULT_CTA_HEADLINE,
  type TransformationCase,
} from "@shared/transformations";

const ORANGE = "#F97316";
const BG = "#080810";
const FONT = "'Plus Jakarta Sans', sans-serif";

// ── Section helpers ─────────────────────────────────────────────────────────
function Section({
  id,
  bg,
  children,
  testid,
}: {
  id?: string;
  bg?: string;
  children: React.ReactNode;
  testid?: string;
}) {
  return (
    <section
      id={id}
      data-testid={testid}
      style={{
        background: bg ?? BG,
        padding: "80px 24px",
      }}
    >
      <div style={{ maxWidth: 1180, margin: "0 auto" }}>{children}</div>
    </section>
  );
}

function SectionTitle({ kicker, title }: { kicker: string; title: string }) {
  return (
    <div style={{ textAlign: "center", marginBottom: 36 }}>
      <div
        style={{
          fontFamily: FONT,
          fontSize: 12,
          fontWeight: 700,
          letterSpacing: "0.16em",
          textTransform: "uppercase",
          color: ORANGE,
          marginBottom: 8,
        }}
      >
        {kicker}
      </div>
      <h2
        style={{
          fontFamily: FONT,
          fontWeight: 900,
          fontSize: "clamp(26px, 3vw, 40px)",
          lineHeight: 1.15,
          letterSpacing: "-0.02em",
          color: "white",
          margin: 0,
          maxWidth: 880,
          marginInline: "auto",
        }}
      >
        {title}
      </h2>
    </div>
  );
}

function StatusPill({ status }: { status: TransformationCase["status"] }) {
  return (
    <span
      data-testid="case-status-pill"
      style={{
        display: "inline-block",
        background: "rgba(249,115,22,0.15)",
        border: "1px solid rgba(249,115,22,0.4)",
        color: ORANGE,
        padding: "5px 12px",
        borderRadius: 100,
        fontFamily: FONT,
        fontSize: 11,
        fontWeight: 700,
        letterSpacing: "0.1em",
        textTransform: "uppercase",
      }}
    >
      {TRANSFORMATION_STATUS_LABELS[status]}
    </span>
  );
}

// ── Disclosure block ────────────────────────────────────────────────────────
function DisclosureBlock({ text }: { text: string }) {
  return (
    <div
      data-testid="case-disclosure"
      style={{
        background: "rgba(255,255,255,0.03)",
        border: "1px solid rgba(249,115,22,0.25)",
        borderRadius: 12,
        padding: "16px 20px",
        fontFamily: FONT,
        fontSize: 13.5,
        color: "rgba(255,255,255,0.78)",
        lineHeight: 1.65,
        marginBottom: 20,
      }}
    >
      <strong style={{ color: ORANGE, marginRight: 8 }}>Important:</strong>
      {text}
    </div>
  );
}

// ── Not found ──────────────────────────────────────────────────────────────
function NotFound() {
  return (
    <div style={{ background: BG, minHeight: "100vh", paddingTop: 68 }}>
      <Navbar />
      <Section>
        <div style={{ textAlign: "center", padding: "80px 0" }}>
          <h1
            style={{
              fontFamily: FONT,
              color: "white",
              fontSize: 36,
              fontWeight: 900,
            }}
          >
            Transformation not found
          </h1>
          <p
            style={{
              fontFamily: FONT,
              color: "rgba(255,255,255,0.6)",
              marginTop: 12,
              fontSize: 16,
            }}
          >
            That slug doesn't match any published transformation.
          </p>
          <Link href="/transformations" style={{ textDecoration: "none" }}>
            <button
              style={{
                marginTop: 20,
                padding: "12px 22px",
                background: ORANGE,
                color: "white",
                border: "none",
                borderRadius: 10,
                fontFamily: FONT,
                fontWeight: 700,
                cursor: "pointer",
              }}
            >
              ← Back to the showcase
            </button>
          </Link>
        </div>
      </Section>
      <Footer />
    </div>
  );
}

// ── Page ────────────────────────────────────────────────────────────────────
export default function TransformationCasePage() {
  const [, params] = useRoute<{ slug: string }>("/transformations/:slug");
  const slug = params?.slug ?? "";
  const c = findTransformationBySlug(slug);
  if (!c) return <NotFound />;

  const isPlaceholder = c.placeholder === true;

  return (
    <div style={{ background: BG, minHeight: "100vh", paddingTop: 68 }}>
      <Navbar />

      {/* ── Hero ─────────────────────────────────────────────────────── */}
      <section
        data-testid="case-hero"
        style={{
          padding: "60px 24px 30px",
          background: "linear-gradient(180deg, #0d0d1f 0%, #080810 100%)",
        }}
      >
        <div style={{ maxWidth: 1180, margin: "0 auto" }}>
          <Link
            href="/transformations"
            style={{
              fontFamily: FONT,
              fontSize: 13,
              fontWeight: 700,
              color: "rgba(255,255,255,0.6)",
              textDecoration: "none",
              display: "inline-block",
              marginBottom: 18,
            }}
          >
            ← All transformations
          </Link>
          <div style={{ marginBottom: 14 }}>
            <StatusPill status={c.status} />
          </div>
          <h1
            style={{
              fontFamily: FONT,
              fontWeight: 900,
              fontSize: "clamp(32px, 4.6vw, 56px)",
              lineHeight: 1.08,
              letterSpacing: "-0.02em",
              color: "white",
              margin: "0 0 18px",
              maxWidth: 980,
            }}
          >
            {c.headline}
          </h1>
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: 18,
              fontFamily: FONT,
              fontSize: 14,
              color: "rgba(255,255,255,0.65)",
              marginBottom: 22,
            }}
          >
            <span>
              <strong style={{ color: "white" }}>{c.business}</strong>
            </span>
            <span aria-hidden style={{ opacity: 0.4 }}>·</span>
            <span>{c.industry}</span>
            <span aria-hidden style={{ opacity: 0.4 }}>·</span>
            <span>{c.location}</span>
            <span aria-hidden style={{ opacity: 0.4 }}>·</span>
            <span>Reviewed {c.reviewedOn}</span>
          </div>

          <DisclosureBlock text={c.disclosure} />

          <BeforeAfterViewer
            desktop={c.hero}
            source={{ officialUrl: c.officialWebsiteUrl, conceptUrl: c.conceptWebsiteUrl }}
          />
        </div>
      </section>

      {/* ── Placeholder fallback (concept-in-development cases) ──────── */}
      {isPlaceholder && (
        <Section testid="case-placeholder-block">
          <div
            style={{
              background: "rgba(255,255,255,0.03)",
              border: "1px dashed rgba(249,115,22,0.35)",
              borderRadius: 16,
              padding: "32px 28px",
              textAlign: "center",
              fontFamily: FONT,
            }}
          >
            <h2
              style={{
                color: "white",
                fontWeight: 800,
                fontSize: 24,
                margin: "0 0 10px",
              }}
            >
              This transformation is in development
            </h2>
            <p
              style={{
                color: "rgba(255,255,255,0.7)",
                fontSize: 15,
                lineHeight: 1.7,
                maxWidth: 680,
                margin: "0 auto 18px",
              }}
            >
              {c.oneLine}
            </p>
            <a
              href={c.officialWebsiteUrl}
              target="_blank"
              rel="noopener noreferrer"
              style={{ textDecoration: "none" }}
            >
              <button
                style={{
                  background: ORANGE,
                  color: "white",
                  border: "none",
                  fontFamily: FONT,
                  fontWeight: 700,
                  fontSize: 14,
                  padding: "10px 20px",
                  borderRadius: 10,
                  cursor: "pointer",
                }}
              >
                Visit the official website ↗
              </button>
            </a>
          </div>
        </Section>
      )}

      {/* ── What works / Missed opportunity ──────────────────────────── */}
      {!isPlaceholder && (c.whatWorks?.length || c.missedOpportunity) && (
        <Section testid="case-context">
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: 22,
              alignItems: "stretch",
            }}
            className="case-2col"
          >
            {c.whatWorks?.length ? (
              <div
                style={{
                  background: "rgba(255,255,255,0.03)",
                  border: "1px solid rgba(255,255,255,0.08)",
                  borderRadius: 16,
                  padding: "26px 28px",
                }}
              >
                <h3
                  style={{
                    fontFamily: FONT,
                    fontWeight: 800,
                    fontSize: 22,
                    color: "white",
                    margin: "0 0 14px",
                  }}
                >
                  What the current website already does well
                </h3>
                <ul
                  style={{
                    listStyle: "none",
                    padding: 0,
                    margin: 0,
                    display: "grid",
                    gap: 10,
                  }}
                >
                  {c.whatWorks.map((p, i) => (
                    <li
                      key={i}
                      style={{
                        display: "flex",
                        gap: 12,
                        alignItems: "flex-start",
                        fontFamily: FONT,
                        fontSize: 15,
                        color: "rgba(255,255,255,0.85)",
                        lineHeight: 1.55,
                      }}
                    >
                      <span style={{ color: ORANGE, fontWeight: 800 }}>✓</span>
                      <span>{p}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
            {c.missedOpportunity && (
              <div
                style={{
                  background: "rgba(249,115,22,0.06)",
                  border: "1px solid rgba(249,115,22,0.3)",
                  borderRadius: 16,
                  padding: "26px 28px",
                }}
              >
                <h3
                  style={{
                    fontFamily: FONT,
                    fontWeight: 800,
                    fontSize: 22,
                    color: "white",
                    margin: "0 0 14px",
                  }}
                >
                  The missed sales-path opportunity
                </h3>
                <p
                  style={{
                    fontFamily: FONT,
                    fontSize: 15,
                    color: "rgba(255,255,255,0.85)",
                    lineHeight: 1.7,
                    margin: 0,
                  }}
                >
                  {c.missedOpportunity}
                </p>
              </div>
            )}
          </div>
          <style>{`
            @media (max-width: 720px) {
              .case-2col { grid-template-columns: 1fr !important; }
            }
          `}</style>
        </Section>
      )}

      {/* ── Wide before/after viewer with mobile toggle ──────────────── */}
      {!isPlaceholder && c.viewer && (
        <Section bg="#0d0d1f" testid="case-wide-viewer">
          <SectionTitle
            kicker="Side-by-side comparison"
            title="The original site and the BBP concept, frame for frame"
          />
          <BeforeAfterViewer
            desktop={{
              before: c.viewer.originalDesktop ?? c.hero.before,
              after: c.viewer.conceptDesktop ?? c.hero.after,
            }}
            mobile={
              c.viewer.originalMobile && c.viewer.conceptMobile
                ? {
                    before: c.viewer.originalMobile,
                    after: c.viewer.conceptMobile,
                  }
                : undefined
            }
            source={{
              officialUrl: c.officialWebsiteUrl,
              conceptUrl: c.conceptWebsiteUrl,
            }}
            initialMode="slider"
          />
        </Section>
      )}

      {/* ── Visual difference breakdown ──────────────────────────────── */}
      {!isPlaceholder && c.visualDifferences?.length ? (
        <Section testid="case-visual-differences">
          <SectionTitle
            kicker="What changed and why"
            title="Visual difference breakdown"
          />
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(360px, 1fr))",
              gap: 18,
            }}
          >
            {c.visualDifferences.map((b, i) => (
              <div
                key={i}
                data-testid="vd-block"
                data-category={b.category}
                style={{
                  background: "rgba(255,255,255,0.03)",
                  border: "1px solid rgba(255,255,255,0.08)",
                  borderRadius: 14,
                  padding: "22px 24px",
                }}
              >
                <div
                  style={{
                    fontFamily: FONT,
                    fontSize: 11,
                    fontWeight: 700,
                    letterSpacing: "0.1em",
                    textTransform: "uppercase",
                    color: ORANGE,
                    marginBottom: 8,
                  }}
                >
                  {VISUAL_DIFFERENCE_CATEGORY_LABELS[b.category]}
                </div>
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "1fr 1fr",
                    gap: 16,
                    marginTop: 4,
                  }}
                >
                  <div>
                    <div
                      style={{
                        fontFamily: FONT,
                        fontSize: 11,
                        fontWeight: 700,
                        color: "rgba(255,255,255,0.5)",
                        textTransform: "uppercase",
                        letterSpacing: "0.08em",
                        marginBottom: 6,
                      }}
                    >
                      Before
                    </div>
                    <p
                      style={{
                        fontFamily: FONT,
                        fontSize: 13.5,
                        color: "rgba(255,255,255,0.78)",
                        lineHeight: 1.55,
                        margin: 0,
                      }}
                    >
                      {b.before}
                    </p>
                  </div>
                  <div>
                    <div
                      style={{
                        fontFamily: FONT,
                        fontSize: 11,
                        fontWeight: 700,
                        color: ORANGE,
                        textTransform: "uppercase",
                        letterSpacing: "0.08em",
                        marginBottom: 6,
                      }}
                    >
                      After
                    </div>
                    <p
                      style={{
                        fontFamily: FONT,
                        fontSize: 13.5,
                        color: "white",
                        lineHeight: 1.55,
                        margin: 0,
                      }}
                    >
                      {b.after}
                    </p>
                  </div>
                </div>
                <div
                  style={{
                    marginTop: 14,
                    paddingTop: 12,
                    borderTop: "1px solid rgba(255,255,255,0.08)",
                    fontFamily: FONT,
                    fontSize: 13,
                    color: "rgba(255,255,255,0.65)",
                    lineHeight: 1.55,
                  }}
                >
                  <strong style={{ color: "white" }}>Why it matters:</strong>{" "}
                  {b.whyItMatters}
                </div>
              </div>
            ))}
          </div>
        </Section>
      ) : null}

      {/* ── Page architecture comparison ─────────────────────────────── */}
      {!isPlaceholder && c.pageArchitecture && (
        <Section bg="#0d0d1f" testid="case-page-architecture">
          <PageArchitectureCompare data={c.pageArchitecture} />
        </Section>
      )}

      {/* ── Annotated callouts ───────────────────────────────────────── */}
      {!isPlaceholder && c.callouts?.length ? (
        <Section testid="case-callouts">
          <SectionTitle
            kicker="Annotated highlights"
            title="What the concept emphasizes"
          />
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
              gap: 14,
            }}
          >
            {c.callouts.map((co) => (
              <div
                key={co.index}
                style={{
                  background: "rgba(255,255,255,0.03)",
                  border: "1px solid rgba(255,255,255,0.08)",
                  borderRadius: 12,
                  padding: "18px 20px",
                  display: "flex",
                  gap: 14,
                  alignItems: "flex-start",
                }}
              >
                <div
                  style={{
                    fontFamily: FONT,
                    fontWeight: 900,
                    fontSize: 22,
                    color: ORANGE,
                    minWidth: 30,
                  }}
                >
                  {String(co.index).padStart(2, "0")}
                </div>
                <div
                  style={{
                    fontFamily: FONT,
                    fontSize: 14.5,
                    color: "white",
                    lineHeight: 1.45,
                    fontWeight: 600,
                  }}
                >
                  {co.label}
                </div>
              </div>
            ))}
          </div>
        </Section>
      ) : null}

      {/* ── Concept pages gallery ────────────────────────────────────── */}
      {!isPlaceholder && c.conceptPages?.length ? (
        <Section bg="#0d0d1f" testid="case-concept-pages">
          <SectionTitle
            kicker="Every page in the concept"
            title="Concept pages gallery"
          />
          <ConceptPagesGallery pages={c.conceptPages} />
        </Section>
      ) : null}

      {/* ── Business value ───────────────────────────────────────────── */}
      {!isPlaceholder && c.businessValue && (
        <Section testid="case-business-value">
          <SectionTitle
            kicker="Why this matters"
            title={c.businessValue.headline}
          />
          <ul
            style={{
              listStyle: "none",
              padding: 0,
              margin: "0 auto 22px",
              maxWidth: 880,
              display: "grid",
              gap: 12,
            }}
          >
            {c.businessValue.points.map((p, i) => (
              <li
                key={i}
                style={{
                  background: "rgba(255,255,255,0.03)",
                  border: "1px solid rgba(255,255,255,0.08)",
                  borderRadius: 12,
                  padding: "14px 18px",
                  fontFamily: FONT,
                  fontSize: 15,
                  color: "white",
                  lineHeight: 1.55,
                  display: "flex",
                  gap: 10,
                  alignItems: "flex-start",
                }}
              >
                <span style={{ color: ORANGE, fontWeight: 900 }}>•</span>
                <span>{p}</span>
              </li>
            ))}
          </ul>
          <p
            style={{
              fontFamily: FONT,
              fontSize: 13,
              color: "rgba(255,255,255,0.55)",
              lineHeight: 1.65,
              maxWidth: 880,
              margin: "0 auto",
              textAlign: "center",
            }}
          >
            {c.businessValue.disclosure}
          </p>
        </Section>
      )}

      {/* ── Verified results ─────────────────────────────────────────── */}
      {!isPlaceholder && c.verifiedResults?.length ? (
        <Section bg="#0d0d1f" testid="case-verified-results">
          <SectionTitle
            kicker="Measured results"
            title="Verified outcomes after launch"
          />
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
              gap: 18,
              maxWidth: 1000,
              margin: "0 auto",
            }}
          >
            {c.verifiedResults.map((r, i) => (
              <div
                key={i}
                style={{
                  background: "rgba(34,197,94,0.06)",
                  border: "1px solid rgba(34,197,94,0.4)",
                  borderRadius: 14,
                  padding: "22px",
                  textAlign: "center",
                }}
              >
                <div
                  style={{
                    fontFamily: FONT,
                    fontWeight: 900,
                    fontSize: 32,
                    color: "#22c55e",
                  }}
                >
                  {r.metric}
                </div>
                <div
                  style={{
                    fontFamily: FONT,
                    fontSize: 13,
                    color: "rgba(255,255,255,0.75)",
                    marginTop: 4,
                  }}
                >
                  {r.label}
                </div>
                {r.verifiedBy && (
                  <div
                    style={{
                      fontFamily: FONT,
                      fontSize: 11,
                      color: "rgba(255,255,255,0.5)",
                      marginTop: 8,
                    }}
                  >
                    Verified by {r.verifiedBy}
                  </div>
                )}
              </div>
            ))}
          </div>
        </Section>
      ) : null}

      {/* ── Image authenticity statement ─────────────────────────────── */}
      {c.imageAuthenticityStatement && (
        <Section testid="case-image-authenticity">
          <div
            style={{
              maxWidth: 880,
              margin: "0 auto",
              fontFamily: FONT,
              fontSize: 13.5,
              color: "rgba(255,255,255,0.65)",
              lineHeight: 1.7,
              background: "rgba(255,255,255,0.03)",
              border: "1px solid rgba(255,255,255,0.08)",
              borderRadius: 12,
              padding: "18px 22px",
            }}
          >
            <strong style={{ color: "white", marginRight: 8 }}>Image authenticity.</strong>
            {c.imageAuthenticityStatement}
          </div>
        </Section>
      )}

      {/* ── CTA ──────────────────────────────────────────────────────── */}
      <Section bg="#0d0d1f" testid="case-cta">
        <div style={{ maxWidth: 820, margin: "0 auto", textAlign: "center" }}>
          <h2
            style={{
              fontFamily: FONT,
              fontWeight: 900,
              fontSize: "clamp(28px, 3.4vw, 42px)",
              lineHeight: 1.15,
              color: "white",
              margin: "0 0 14px",
            }}
          >
            {c.cta?.headline ?? DEFAULT_CTA_HEADLINE}
          </h2>
          <p
            style={{
              fontFamily: FONT,
              fontSize: 17,
              color: "rgba(255,255,255,0.72)",
              lineHeight: 1.7,
              margin: "0 0 22px",
            }}
          >
            {c.cta?.body ?? DEFAULT_CTA_BODY}
          </p>
          <Link
            href={`/transformations/request-preview?slug=${encodeURIComponent(c.slug)}`}
            style={{ textDecoration: "none" }}
          >
            <button
              style={{
                padding: "14px 28px",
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
              {c.cta?.buttonLabel ?? DEFAULT_CTA_BUTTON_LABEL}
            </button>
          </Link>
        </div>
      </Section>

      {/* ── Source ledger ────────────────────────────────────────────── */}
      <Section testid="case-source-ledger">
        <div
          style={{
            background: "rgba(255,255,255,0.03)",
            border: "1px solid rgba(255,255,255,0.08)",
            borderRadius: 14,
            padding: "20px 24px",
            fontFamily: FONT,
            fontSize: 13.5,
            color: "rgba(255,255,255,0.7)",
            lineHeight: 1.7,
          }}
        >
          <div style={{ display: "flex", flexWrap: "wrap", gap: 14 }}>
            <span>
              <strong style={{ color: "white" }}>Official website:</strong>{" "}
              <a
                href={c.officialWebsiteUrl}
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: ORANGE, textDecoration: "underline" }}
              >
                {c.officialWebsiteUrl}
              </a>
            </span>
            {c.conceptWebsiteUrl && (
              <span>
                <strong style={{ color: "white" }}>Concept URL:</strong>{" "}
                <a
                  href={c.conceptWebsiteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ color: ORANGE, textDecoration: "underline" }}
                >
                  {c.conceptWebsiteUrl}
                </a>
              </span>
            )}
            <span>
              <strong style={{ color: "white" }}>Reviewed:</strong> {c.reviewedOn}
            </span>
            <span>
              <strong style={{ color: "white" }}>Status:</strong>{" "}
              {TRANSFORMATION_STATUS_LABELS[c.status]}
            </span>
          </div>
        </div>
      </Section>

      <Footer />
    </div>
  );
}
