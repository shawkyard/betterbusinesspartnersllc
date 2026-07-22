/* ============================================================
   SystemCard — Notion-inspired
   Pastel card top per category, emoji icon, clean type.
   Font: Plus Jakarta Sans. Accent: orange #F97316.
   ============================================================ */
import { Link } from "wouter";
import type { System } from "@/lib/systems-data";

const CATEGORY_STYLES: Record<string, { bg: string; border: string; emoji: string }> = {
  "ROI & Revenue":        { bg: "#FFF7ED", border: "#FED7AA", emoji: "💰" },
  "GPS & Tracking":       { bg: "#EFF6FF", border: "#BFDBFE", emoji: "📍" },
  "Loyalty & Retention":  { bg: "#F5F3FF", border: "#DDD6FE", emoji: "🎁" },
  "Contractor Tools":     { bg: "#F0FDF4", border: "#BBF7D0", emoji: "🔧" },
  "Healthcare":           { bg: "#ECFEFF", border: "#A5F3FC", emoji: "🏥" },
  "AI-Powered":           { bg: "#EEF2FF", border: "#C7D2FE", emoji: "🤖" },
  "Data & Analytics":     { bg: "#FEFCE8", border: "#FDE68A", emoji: "📊" },
  "Retail & E-commerce":  { bg: "#FFF1F2", border: "#FECDD3", emoji: "🛍️" },
  "Directory":            { bg: "#F0FDF4", border: "#BBF7D0", emoji: "📋" },
  "PLR & Content":        { bg: "#FFF7ED", border: "#FED7AA", emoji: "📚" },
  "AI Tools":             { bg: "#EEF2FF", border: "#C7D2FE", emoji: "🤖" },
  "ROI / Analytics":      { bg: "#FFF7ED", border: "#FED7AA", emoji: "💰" },
  "Lead Generation":      { bg: "#FFF7ED", border: "#FED7AA", emoji: "🎯" },
  "Local / Directory":    { bg: "#EFF6FF", border: "#BFDBFE", emoji: "📍" },
  "Loyalty / CRM":        { bg: "#F5F3FF", border: "#DDD6FE", emoji: "🎁" },
  "Contractor / Services":{ bg: "#F0FDF4", border: "#BBF7D0", emoji: "🔧" },
  "Content / Publishing": { bg: "#FFF1F2", border: "#FECDD3", emoji: "📚" },
  "Utility / SaaS":       { bg: "#EFF6FF", border: "#BFDBFE", emoji: "⚙️" },
  "GPS / Tracking":       { bg: "#EFF6FF", border: "#BFDBFE", emoji: "📍" },
  "Data Intelligence":    { bg: "#FEFCE8", border: "#FDE68A", emoji: "📊" },
  "Landing Pages":        { bg: "#FFF7ED", border: "#FED7AA", emoji: "🚀" },
};

const STATUS_STYLES: Record<string, { bg: string; color: string; dot?: string }> = {
  "Live":           { bg: "#ECFDF5", color: "#059669", dot: "#10B981" },
  "In Development": { bg: "#FFF7ED", color: "#D97706" },
  "Coming Soon":    { bg: "#F9FAFB", color: "#9CA3AF" },
};

interface SystemCardProps {
  system: System;
  variant?: "grid" | "list";
}

export default function SystemCard({ system, variant = "grid" }: SystemCardProps) {
  const catStyle = CATEGORY_STYLES[system.category] || { bg: "#F9FAFB", border: "#E5E7EB", emoji: "🌐" };
  const statusStyle = STATUS_STYLES[system.status] || STATUS_STYLES["Coming Soon"];

  if (variant === "list") {
    return (
      <Link href={`/systems/${system.slug}`}>
        <div style={{
          display: "flex",
          alignItems: "center",
          gap: "1rem",
          padding: "1rem 1.25rem",
          background: "white",
          borderRadius: "0.75rem",
          border: "1px solid #F3F4F6",
          cursor: "pointer",
          transition: "box-shadow 0.2s ease",
        }}
        onMouseEnter={e => (e.currentTarget as HTMLElement).style.boxShadow = "0 4px 16px rgba(0,0,0,0.06)"}
        onMouseLeave={e => (e.currentTarget as HTMLElement).style.boxShadow = "none"}
        >
          <div style={{
            width: 44, height: 44,
            borderRadius: "0.625rem",
            background: catStyle.bg,
            border: `1px solid ${catStyle.border}`,
            display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: "1.375rem",
            flexShrink: 0,
          }}>
            {catStyle.emoji}
          </div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: "0.9375rem", color: "#111827", marginBottom: "0.125rem" }}>
              {system.title}
            </p>
            <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: "0.8125rem", color: "#9CA3AF", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
              {system.description}
            </p>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", flexShrink: 0 }}>
            <span style={{
              display: "inline-flex", alignItems: "center", gap: "0.3rem",
              padding: "0.2rem 0.625rem",
              borderRadius: 9999,
              background: statusStyle.bg,
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              fontWeight: 600,
              fontSize: "0.6875rem",
              color: statusStyle.color,
            }}>
              {statusStyle.dot && <span style={{ width: 6, height: 6, borderRadius: "50%", background: statusStyle.dot, display: "inline-block" }} />}
              {system.status}
            </span>
            <span style={{ color: "#D1D5DB" }}>→</span>
          </div>
        </div>
      </Link>
    );
  }

  return (
    <Link href={`/systems/${system.slug}`}>
      <div style={{
        background: "white",
        borderRadius: "0.875rem",
        border: "1px solid #F3F4F6",
        overflow: "hidden",
        cursor: "pointer",
        transition: "box-shadow 0.2s ease, transform 0.2s ease",
        height: "100%",
        display: "flex",
        flexDirection: "column",
      }}
      onMouseEnter={e => {
        (e.currentTarget as HTMLElement).style.boxShadow = "0 8px 32px rgba(0,0,0,0.08)";
        (e.currentTarget as HTMLElement).style.transform = "translateY(-2px)";
      }}
      onMouseLeave={e => {
        (e.currentTarget as HTMLElement).style.boxShadow = "none";
        (e.currentTarget as HTMLElement).style.transform = "translateY(0)";
      }}
      >
        {/* Pastel top */}
        <div style={{
          background: catStyle.bg,
          borderBottom: `1px solid ${catStyle.border}`,
          padding: "1.125rem 1.25rem 0.875rem",
          display: "flex",
          alignItems: "flex-start",
          justifyContent: "space-between",
        }}>
          <span style={{ fontSize: "1.875rem" }}>{catStyle.emoji}</span>
          <span style={{
            display: "inline-flex", alignItems: "center", gap: "0.3rem",
            padding: "0.2rem 0.625rem",
            borderRadius: 9999,
            background: statusStyle.bg,
            fontFamily: "'Plus Jakarta Sans', sans-serif",
            fontWeight: 600,
            fontSize: "0.6875rem",
            color: statusStyle.color,
          }}>
            {statusStyle.dot && <span style={{ width: 6, height: 6, borderRadius: "50%", background: statusStyle.dot, display: "inline-block" }} />}
            {system.status}
          </span>
        </div>

        {/* Body */}
        <div style={{ padding: "1rem 1.25rem 1.25rem", flex: 1, display: "flex", flexDirection: "column" }}>
          <span style={{
            fontFamily: "'Plus Jakarta Sans', sans-serif",
            fontWeight: 600,
            fontSize: "0.6875rem",
            letterSpacing: "0.05em",
            textTransform: "uppercase",
            color: "#F97316",
            display: "block",
            marginBottom: "0.25rem",
          }}>
            {system.category}
          </span>
          <h3 style={{
            fontFamily: "'Plus Jakarta Sans', sans-serif",
            fontWeight: 700,
            fontSize: "1rem",
            color: "#111827",
            marginBottom: "0.5rem",
            lineHeight: 1.3,
          }}>
            {system.title}
          </h3>
          <p style={{
            fontFamily: "'Plus Jakarta Sans', sans-serif",
            fontSize: "0.8125rem",
            color: "#6B7280",
            lineHeight: 1.6,
            flex: 1,
            marginBottom: "1rem",
          }}>
            {system.description}
          </p>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <span style={{
              padding: "0.2rem 0.5rem",
              borderRadius: 6,
              background: "#F9FAFB",
              border: "1px solid #E5E7EB",
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              fontWeight: 500,
              fontSize: "0.6875rem",
              color: "#9CA3AF",
            }}>
              {system.revenueModel}
            </span>
            <span style={{ color: "#D1D5DB", fontSize: "0.875rem" }}>→</span>
          </div>
        </div>
      </div>
    </Link>
  );
}
