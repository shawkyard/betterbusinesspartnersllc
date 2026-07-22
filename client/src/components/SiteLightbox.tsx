/* ============================================================
   SiteLightbox — Full-screen portfolio lightbox
   Click any client site card to expand it beautifully.
   Notion-inspired, Plus Jakarta Sans, clean white + dark overlay.
   ============================================================ */
import { useEffect } from "react";
import { X, ExternalLink, Globe, Tag, Calendar } from "lucide-react";
import type { ClientSite } from "@/lib/systems-data";

interface SiteLightboxProps {
  site: ClientSite | null;
  onClose: () => void;
}

const INDUSTRY_COLORS: Record<string, { bg: string; text: string }> = {
  "Healthcare": { bg: "#EFF6FF", text: "#1D4ED8" },
  "Home Services": { bg: "#F0FDF4", text: "#15803D" },
  "Professional Services": { bg: "#FFF7ED", text: "#C2410C" },
  "Retail": { bg: "#FDF4FF", text: "#7E22CE" },
  "Fitness": { bg: "#FFF1F2", text: "#BE123C" },
  "Automotive": { bg: "#F0F9FF", text: "#0369A1" },
  "Food & Beverage": { bg: "#FEFCE8", text: "#A16207" },
  "Technology": { bg: "#F8FAFC", text: "#334155" },
  "Real Estate": { bg: "#FFF7ED", text: "#C2410C" },
  "Transportation": { bg: "#EFF6FF", text: "#1D4ED8" },
};

export default function SiteLightbox({ site, onClose }: SiteLightboxProps) {
  // Close on Escape key
  useEffect(() => {
    if (!site) return;
    const handler = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", handler);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", handler);
      document.body.style.overflow = "";
    };
  }, [site, onClose]);

  if (!site) return null;

  const industryColor = INDUSTRY_COLORS[site.industry] || { bg: "#F9FAFB", text: "#374151" };
  const isLive = site.status === "Live";

  return (
    <div
      onClick={onClose}
      style={{
        position: "fixed", inset: 0, zIndex: 9999,
        background: "rgba(0,0,0,0.75)",
        backdropFilter: "blur(6px)",
        display: "flex", alignItems: "center", justifyContent: "center",
        padding: "1.5rem",
        animation: "fadeIn 0.2s ease",
      }}
    >
      <div
        onClick={e => e.stopPropagation()}
        style={{
          background: "white",
          borderRadius: "1.25rem",
          width: "100%",
          maxWidth: 920,
          maxHeight: "90vh",
          overflow: "hidden",
          display: "flex",
          flexDirection: "column",
          boxShadow: "0 32px 80px rgba(0,0,0,0.35)",
          animation: "slideUp 0.25s ease",
        }}
      >
        {/* Header bar */}
        <div style={{
          display: "flex", alignItems: "center", justifyContent: "space-between",
          padding: "1rem 1.5rem",
          borderBottom: "2px solid #E5E7EB",
          flexShrink: 0,
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
            {/* Browser chrome dots */}
            <div style={{ display: "flex", gap: "0.375rem" }}>
              <div style={{ width: 12, height: 12, borderRadius: "50%", background: "#FCA5A5" }} />
              <div style={{ width: 12, height: 12, borderRadius: "50%", background: "#FCD34D" }} />
              <div style={{ width: 12, height: 12, borderRadius: "50%", background: "#86EFAC" }} />
            </div>
            <div style={{
              background: "#F3F4F6", borderRadius: "0.375rem",
              padding: "0.25rem 0.75rem",
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              fontSize: "0.75rem", color: "#9CA3AF", fontWeight: 500,
              display: "flex", alignItems: "center", gap: "0.375rem",
            }}>
              <Globe size={11} />
              {site.subdomain}
            </div>
          </div>
          <button
            onClick={onClose}
            style={{
              width: 32, height: 32, borderRadius: "50%",
              background: "#F3F4F6", border: "none", cursor: "pointer",
              display: "flex", alignItems: "center", justifyContent: "center",
              transition: "background 0.15s",
            }}
            onMouseEnter={e => (e.currentTarget.style.background = "#E5E7EB")}
            onMouseLeave={e => (e.currentTarget.style.background = "#F3F4F6")}
          >
            <X size={16} color="#374151" />
          </button>
        </div>

        {/* Screenshot */}
        <div style={{
          background: "#F9FAFB",
          borderBottom: "2px solid #E5E7EB",
          flexShrink: 0,
          overflow: "hidden",
          maxHeight: 420,
          display: "flex", alignItems: "center", justifyContent: "center",
        }}>
          {site.screenshotUrl ? (
            <img
              src={site.screenshotUrl}
              alt={`${site.clientName} website screenshot`}
              style={{ width: "100%", objectFit: "cover", objectPosition: "top", display: "block" }}
            />
          ) : (
            /* Placeholder when no screenshot yet */
            <div style={{
              width: "100%", height: 320,
              display: "flex", flexDirection: "column",
              alignItems: "center", justifyContent: "center",
              gap: "1rem",
              background: `linear-gradient(135deg, ${industryColor.bg} 0%, white 100%)`,
            }}>
              <div style={{
                width: 80, height: 80, borderRadius: "1.25rem",
                background: "white",
                display: "flex", alignItems: "center", justifyContent: "center",
                boxShadow: "0 4px 16px rgba(0,0,0,0.1)",
                fontSize: "2.5rem",
              }}>
                {site.highlights?.[0]?.split(" ")[0] || "🌐"}
              </div>
              <div style={{ textAlign: "center" }}>
                <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: "1.125rem", color: "#111827", marginBottom: "0.25rem" }}>
                  {site.clientName}
                </p>
                <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: "0.875rem", color: "#9CA3AF" }}>
                  {isLive ? "Live at " : "Launching at "}{site.subdomain}
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Details */}
        <div style={{ padding: "1.5rem 1.75rem", overflowY: "auto" }}>
          <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: "1rem", flexWrap: "wrap", marginBottom: "1rem" }}>
            <div>
              <div style={{ display: "flex", alignItems: "center", gap: "0.625rem", marginBottom: "0.5rem", flexWrap: "wrap" }}>
                <span style={{
                  background: isLive ? "#F0FDF4" : "#FFF7ED",
                  color: isLive ? "#15803D" : "#C2410C",
                  fontFamily: "'Plus Jakarta Sans', sans-serif",
                  fontWeight: 700, fontSize: "0.6875rem",
                  letterSpacing: "0.05em", textTransform: "uppercase",
                  padding: "0.25rem 0.625rem", borderRadius: "999px",
                  border: `1px solid ${isLive ? "#BBF7D0" : "#FED7AA"}`,
                  display: "flex", alignItems: "center", gap: "0.3rem",
                }}>
                  <span style={{ width: 6, height: 6, borderRadius: "50%", background: isLive ? "#16A34A" : "#F97316", display: "inline-block" }} />
                  {site.status}
                </span>
                <span style={{
                  background: industryColor.bg, color: industryColor.text,
                  fontFamily: "'Plus Jakarta Sans', sans-serif",
                  fontWeight: 600, fontSize: "0.6875rem",
                  padding: "0.25rem 0.625rem", borderRadius: "999px",
                  border: `1px solid ${industryColor.bg}`,
                  display: "flex", alignItems: "center", gap: "0.3rem",
                }}>
                  <Tag size={10} /> {site.industry}
                </span>
                {site.launchDate && (
                  <span style={{
                    background: "#F9FAFB", color: "#6B7280",
                    fontFamily: "'Plus Jakarta Sans', sans-serif",
                    fontWeight: 500, fontSize: "0.6875rem",
                    padding: "0.25rem 0.625rem", borderRadius: "999px",
                    border: "1px solid #E5E7EB",
                    display: "flex", alignItems: "center", gap: "0.3rem",
                  }}>
                    <Calendar size={10} /> {site.launchDate}
                  </span>
                )}
              </div>
              <h2 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 800, fontSize: "1.5rem", color: "#111827", letterSpacing: "-0.02em", marginBottom: "0.375rem" }}>
                {site.clientName}
              </h2>
              <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: "0.9375rem", color: "#6B7280", lineHeight: 1.6, maxWidth: 520 }}>
                {site.description}
              </p>
            </div>

            {/* CTA buttons */}
            <div style={{ display: "flex", flexDirection: "column", gap: "0.625rem", flexShrink: 0 }}>
              {isLive && site.subdomain && (
                <a
                  href={`https://${site.subdomain}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    display: "flex", alignItems: "center", gap: "0.5rem",
                    background: "#111827", color: "white",
                    fontFamily: "'Plus Jakarta Sans', sans-serif",
                    fontWeight: 700, fontSize: "0.875rem",
                    padding: "0.625rem 1.25rem", borderRadius: "0.5rem",
                    textDecoration: "none", transition: "background 0.15s",
                    whiteSpace: "nowrap",
                  }}
                  onMouseEnter={e => (e.currentTarget.style.background = "#374151")}
                  onMouseLeave={e => (e.currentTarget.style.background = "#111827")}
                >
                  <ExternalLink size={14} />
                  Visit live site
                </a>
              )}
              <a
                href="/request"
                style={{
                  display: "flex", alignItems: "center", justifyContent: "center", gap: "0.5rem",
                  background: "#FFF7ED", color: "#C2410C",
                  fontFamily: "'Plus Jakarta Sans', sans-serif",
                  fontWeight: 700, fontSize: "0.875rem",
                  padding: "0.625rem 1.25rem", borderRadius: "0.5rem",
                  textDecoration: "none", transition: "background 0.15s",
                  border: "1.5px solid #FED7AA",
                  whiteSpace: "nowrap",
                }}
                onMouseEnter={e => (e.currentTarget.style.background = "#FFEDD5")}
                onMouseLeave={e => (e.currentTarget.style.background = "#FFF7ED")}
              >
                Want one like this? →
              </a>
            </div>
          </div>

          {/* Highlights */}
          {site.highlights && site.highlights.length > 0 && (
            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem", marginTop: "0.75rem" }}>
              {site.highlights.map((h, i) => (
                <span key={i} style={{
                  background: "#F9FAFB", border: "1.5px solid #E5E7EB",
                  fontFamily: "'Plus Jakarta Sans', sans-serif",
                  fontSize: "0.8125rem", color: "#374151", fontWeight: 600,
                  padding: "0.3125rem 0.75rem", borderRadius: "999px",
                }}>
                  {h}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>

      <style>{`
        @keyframes fadeIn { from { opacity: 0 } to { opacity: 1 } }
        @keyframes slideUp { from { transform: translateY(20px); opacity: 0 } to { transform: translateY(0); opacity: 1 } }
      `}</style>
    </div>
  );
}
