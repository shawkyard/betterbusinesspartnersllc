/* ============================================================
   System Detail — Notion-inspired
   Clean white, generous spacing, pastel badges.
   Font: Plus Jakarta Sans. Accent: orange #F97316.
   ============================================================ */
import { Link, useParams } from "wouter";
import SystemCard from "@/components/SystemCard";
import { getSystemBySlug, SYSTEMS } from "@/lib/systems-data";

const CAT_COLORS: Record<string, { bg: string; text: string; border: string }> = {
  "AI Tools":              { bg: "#F5F3FF", text: "#7C3AED", border: "#DDD6FE" },
  "ROI / Analytics":       { bg: "#ECFDF5", text: "#059669", border: "#A7F3D0" },
  "Lead Generation":       { bg: "#FFF7ED", text: "#EA580C", border: "#FED7AA" },
  "Local / Directory":     { bg: "#EFF6FF", text: "#2563EB", border: "#BFDBFE" },
  "Loyalty / CRM":         { bg: "#FDF4FF", text: "#A21CAF", border: "#F0ABFC" },
  "Contractor / Services": { bg: "#FFFBEB", text: "#D97706", border: "#FDE68A" },
  "Healthcare":            { bg: "#F0FDF4", text: "#16A34A", border: "#BBF7D0" },
  "GPS / Tracking":        { bg: "#FFF7ED", text: "#C2410C", border: "#FED7AA" },
  "Data Intelligence":     { bg: "#F8FAFC", text: "#475569", border: "#CBD5E1" },
};
const DEFAULT_CAT = { bg: "#F9FAFB", text: "#6B7280", border: "#E5E7EB" };

export default function SystemDetail() {
  const params = useParams<{ slug: string }>();
  const system = getSystemBySlug(params.slug || "");
  const related = system ? SYSTEMS.filter(s => s.id !== system.id && s.category === system.category).slice(0, 3) : [];

  if (!system) {
    return (
      <div style={{ background: "white", minHeight: "100vh" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "center", minHeight: "60vh", padding: "2rem" }}>
          <div style={{ textAlign: "center" }}>
            <span style={{ fontSize: "3rem", display: "block", marginBottom: "1rem" }}>🔍</span>
            <h2 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 800, fontSize: "1.5rem", color: "#111827", marginBottom: "0.75rem" }}>System not found</h2>
            <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: "1rem", color: "#6B7280", marginBottom: "1.5rem" }}>That system doesn't exist yet — but it might soon!</p>
            <Link href="/systems">
              <button style={{ padding: "0.75rem 1.5rem", borderRadius: "0.625rem", background: "#111827", color: "white", fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: "0.9375rem", border: "none", cursor: "pointer" }}>
                ← Browse all systems
              </button>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const catColor = CAT_COLORS[system.category] || DEFAULT_CAT;

  return (
    <div style={{ background: "white", minHeight: "100vh" }}>
      {/* Breadcrumb */}
      <div style={{ borderBottom: "2px solid #E5E7EB", padding: "0.875rem 1.5rem" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto", display: "flex", alignItems: "center", gap: "0.5rem" }}>
          <Link href="/systems">
            <span style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: "0.875rem", color: "#6B7280", cursor: "pointer" }}>Systems</span>
          </Link>
          <span style={{ color: "#D1D5DB", fontSize: "0.875rem" }}>/</span>
          <span style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: "0.875rem", color: "#111827", fontWeight: 600 }}>{system.title}</span>
        </div>
      </div>

      {/* Header */}
      <section style={{ padding: "3rem 1.5rem", borderBottom: "2px solid #E5E7EB" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem", marginBottom: "1.25rem", alignItems: "center" }}>
            <span style={{ padding: "0.25rem 0.75rem", borderRadius: 9999, background: catColor.bg, border: `1px solid ${catColor.border}`, fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 600, fontSize: "0.75rem", color: catColor.text }}>
              {system.category}
            </span>
            <span style={{ padding: "0.25rem 0.75rem", borderRadius: 9999, background: system.status === "Live" ? "#F0FDF4" : "#F9FAFB", border: `1px solid ${system.status === "Live" ? "#BBF7D0" : "#E5E7EB"}`, fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 600, fontSize: "0.75rem", color: system.status === "Live" ? "#16A34A" : "#6B7280" }}>
              {system.status === "Live" ? "● Live" : system.status}
            </span>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr", gap: "3rem", alignItems: "start" }} className="lg:grid-cols-3">
            <div style={{ gridColumn: "span 2" }}>
              <h1 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 800, fontSize: "clamp(1.75rem, 4vw, 2.5rem)", color: "#111827", lineHeight: 1.15, marginBottom: "1rem", letterSpacing: "-0.025em" }}>
                {system.title}
              </h1>
              <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: "1.0625rem", color: "#6B7280", lineHeight: 1.7 }}>
                {system.description}
              </p>
            </div>
            <div style={{ background: "#F9FAFB", borderRadius: "0.875rem", border: "1px solid #E5E7EB", padding: "1.5rem" }}>
              <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem", marginBottom: "1.25rem" }}>
                {[
                  { label: "Industry", value: system.industry },
                  { label: "Category", value: system.category },
                  { label: "Status", value: system.status },
                ].map(item => (
                  <div key={item.label} style={{ display: "flex", justifyContent: "space-between" }}>
                    <span style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: "0.8125rem", color: "#9CA3AF" }}>{item.label}</span>
                    <span style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: "0.8125rem", color: "#374151", fontWeight: 600 }}>{item.value}</span>
                  </div>
                ))}
              </div>
              {system.externalUrl ? (
                <a href={system.externalUrl} target="_blank" rel="noopener noreferrer" style={{ display: "block", width: "100%", padding: "0.75rem", borderRadius: "0.5rem", background: "#111827", color: "white", fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: "0.875rem", textAlign: "center", textDecoration: "none" }}>
                  Open live site ↗
                </a>
              ) : (
                <Link href="/request">
                  <button style={{ width: "100%", padding: "0.75rem", borderRadius: "0.5rem", background: "#F97316", color: "white", fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: "0.875rem", border: "none", cursor: "pointer" }}>
                    Request this system →
                  </button>
                </Link>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Features + Outcomes */}
      <section style={{ padding: "4rem 1.5rem", borderBottom: "2px solid #E5E7EB" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto", display: "grid", gridTemplateColumns: "1fr", gap: "2rem" }} className="lg:grid-cols-2">
          {/* Features */}
          <div>
            <h2 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 800, fontSize: "1.25rem", color: "#111827", marginBottom: "1.25rem", letterSpacing: "-0.01em" }}>
              What's included
            </h2>
            <div style={{ display: "flex", flexDirection: "column", gap: "0.625rem" }}>
              {system.features.map((f, i) => (
                <div key={i} style={{ display: "flex", alignItems: "flex-start", gap: "0.625rem", padding: "0.75rem", borderRadius: "0.625rem", background: "#F9FAFB", border: "1.5px solid #E5E7EB" }}>
                  <span style={{ color: "#22C55E", fontSize: "0.9375rem", flexShrink: 0, marginTop: "0.1rem" }}>✓</span>
                  <span style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: "0.875rem", color: "#374151", lineHeight: 1.5 }}>{f}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Outcomes */}
          <div>
            <h2 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 800, fontSize: "1.25rem", color: "#111827", marginBottom: "1.25rem", letterSpacing: "-0.01em" }}>
              Expected outcomes
            </h2>
            <div style={{ display: "flex", flexDirection: "column", gap: "0.625rem" }}>
              {system.outcomes.map((o, i) => (
                <div key={i} style={{ display: "flex", alignItems: "flex-start", gap: "0.625rem", padding: "0.75rem", borderRadius: "0.625rem", background: "#FFF7ED", border: "1px solid #FED7AA" }}>
                  <span style={{ color: "#F97316", fontSize: "0.9375rem", flexShrink: 0, marginTop: "0.1rem" }}>→</span>
                  <span style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: "0.875rem", color: "#374151", lineHeight: 1.5 }}>{o}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Related systems */}
      {related.length > 0 && (
        <section style={{ padding: "4rem 1.5rem", borderBottom: "2px solid #E5E7EB" }}>
          <div style={{ maxWidth: 1100, margin: "0 auto" }}>
            <h2 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 800, fontSize: "1.25rem", color: "#111827", marginBottom: "1.5rem", letterSpacing: "-0.01em" }}>
              More in {system.category}
            </h2>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(1, 1fr)", gap: "1rem" }} className="sm:grid-cols-2 lg:grid-cols-3">
              {related.map(s => <SystemCard key={s.id} system={s} />)}
            </div>
          </div>
        </section>
      )}

      {/* CTA */}
      <section style={{ padding: "4rem 1.5rem" }}>
        <div style={{ maxWidth: 600, margin: "0 auto", textAlign: "center" }}>
          <h2 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 800, fontSize: "clamp(1.25rem, 3vw, 1.75rem)", color: "#111827", lineHeight: 1.2, marginBottom: "0.875rem", letterSpacing: "-0.02em" }}>
            Want this system for your business?
          </h2>
          <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: "1rem", color: "#6B7280", lineHeight: 1.7, marginBottom: "1.75rem" }}>
            We'll customize it for your industry, your market, and your goals — and have it live in days.
          </p>
          <Link href="/request">
            <button style={{ padding: "0.875rem 2rem", borderRadius: "0.625rem", background: "#111827", color: "white", fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: "1rem", border: "none", cursor: "pointer" }}>
              Request this system →
            </button>
          </Link>
        </div>
      </section>
    </div>
  );
}
