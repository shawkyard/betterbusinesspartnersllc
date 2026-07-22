/* ============================================================
   ClientSiteCard — Notion-inspired
   Clean white card, simple border, Plus Jakarta Sans.
   ============================================================ */
import type { ClientSite } from "@/lib/systems-data";

interface Props { site: ClientSite; variant?: "grid" | "featured"; }

const IND_COLORS: Record<string, { bg: string; text: string; border: string }> = {
  "Technology":        { bg: "#EFF6FF", text: "#2563EB", border: "#BFDBFE" },
  "IT Services":       { bg: "#EFF6FF", text: "#2563EB", border: "#BFDBFE" },
  "Healthcare":        { bg: "#F0FDF4", text: "#16A34A", border: "#BBF7D0" },
  "Contractors":       { bg: "#FFFBEB", text: "#D97706", border: "#FDE68A" },
  "Loyalty / CRM":     { bg: "#FDF4FF", text: "#A21CAF", border: "#F0ABFC" },
  "GPS / Fleet":       { bg: "#FFF7ED", text: "#C2410C", border: "#FED7AA" },
  "Real Estate":       { bg: "#F0FDF4", text: "#059669", border: "#A7F3D0" },
  "Retail":            { bg: "#FDF2F8", text: "#BE185D", border: "#F9A8D4" },
  "Restaurant":        { bg: "#FEFCE8", text: "#A16207", border: "#FDE68A" },
  "Professional":      { bg: "#F5F3FF", text: "#7C3AED", border: "#DDD6FE" },
};
const DEFAULT = { bg: "#F9FAFB", text: "#6B7280", border: "#E5E7EB" };

export default function ClientSiteCard({ site }: Props) {
  const isLive = site.status === "Live";
  const isDev = site.status === "In Development";
  const indColor = IND_COLORS[site.industry] || DEFAULT;

  return (
    <div
      style={{
        background: "white",
        border: "1px solid #E5E7EB",
        borderRadius: "0.875rem",
        padding: "1.25rem",
        transition: "box-shadow 0.15s ease, transform 0.15s ease",
      }}
      onMouseEnter={e => {
        (e.currentTarget as HTMLElement).style.boxShadow = "0 4px 24px rgba(0,0,0,0.08)";
        (e.currentTarget as HTMLElement).style.transform = "translateY(-2px)";
      }}
      onMouseLeave={e => {
        (e.currentTarget as HTMLElement).style.boxShadow = "none";
        (e.currentTarget as HTMLElement).style.transform = "translateY(0)";
      }}
    >
      {/* Top row */}
      <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: "0.875rem", gap: "0.75rem" }}>
        <div style={{ width: 44, height: 44, borderRadius: "0.625rem", background: indColor.bg, border: `1px solid ${indColor.border}`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: "1.25rem", flexShrink: 0 }}>
          🌐
        </div>
        <span style={{ padding: "0.2rem 0.625rem", borderRadius: 9999, background: isLive ? "#F0FDF4" : "#F9FAFB", border: `1px solid ${isLive ? "#BBF7D0" : "#E5E7EB"}`, fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 600, fontSize: "0.6875rem", color: isLive ? "#16A34A" : "#6B7280", whiteSpace: "nowrap" }}>
          {isLive ? "● Live" : isDev ? "In Dev" : "Coming Soon"}
        </span>
      </div>

      <h3 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: "0.9375rem", color: "#111827", marginBottom: "0.25rem" }}>
        {site.clientName}
      </h3>
      <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: "0.8125rem", color: "#6B7280", lineHeight: 1.5, marginBottom: "0.875rem" }}>
        {site.tagline}
      </p>

      <div style={{ marginBottom: "1rem" }}>
        <span style={{ padding: "0.2rem 0.625rem", borderRadius: 9999, background: indColor.bg, border: `1px solid ${indColor.border}`, fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 600, fontSize: "0.6875rem", color: indColor.text }}>
          {site.industry}
        </span>
      </div>

      <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: "0.75rem", color: "#9CA3AF", marginBottom: "1rem", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
        {site.subdomain}
      </p>

      {isLive ? (
        <a href={`https://${site.subdomain}`} target="_blank" rel="noopener noreferrer" style={{ display: "block", width: "100%", padding: "0.5rem", borderRadius: "0.5rem", background: "#111827", color: "white", fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: "0.8125rem", textAlign: "center", textDecoration: "none" }}>
          Visit site ↗
        </a>
      ) : (
        <div style={{ padding: "0.5rem", borderRadius: "0.5rem", background: "#F9FAFB", border: "1px solid #E5E7EB", textAlign: "center" }}>
          <span style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: "0.75rem", color: "#9CA3AF" }}>{isDev ? "In progress" : "Coming soon"}</span>
        </div>
      )}
    </div>
  );
}
