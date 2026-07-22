/**
 * PlatformTicker — betterbusinesspartnersllc.com
 * Scrolling ticker of popular business platforms we integrate with
 * E-commerce, CRM, payment, marketing, booking, and productivity tools
 */

import { useState } from "react";

interface LogoItem {
  name: string;
  type: "icon" | "text";
  slug?: string;
  brandColor: string;
  bgGradient?: string;
}

const PLATFORMS: LogoItem[] = [
  // E-commerce
  { name: "Shopify", type: "icon", slug: "shopify", brandColor: "96BF48" },
  { name: "WooCommerce", type: "icon", slug: "woocommerce", brandColor: "7F54B3" },
  { name: "BigCommerce", type: "icon", slug: "bigcommerce", brandColor: "34313F" },
  { name: "Etsy", type: "icon", slug: "etsy", brandColor: "F16521" },
  { name: "Amazon", type: "icon", slug: "amazon", brandColor: "FF9900" },
  // Payments
  { name: "Stripe", type: "icon", slug: "stripe", brandColor: "635BFF" },
  { name: "Square", type: "icon", slug: "square", brandColor: "3E4348" },
  { name: "PayPal", type: "icon", slug: "paypal", brandColor: "00457C" },
  { name: "Venmo", type: "icon", slug: "venmo", brandColor: "3D95CE" },
  // CRM & Marketing
  { name: "HubSpot", type: "icon", slug: "hubspot", brandColor: "FF7A59" },
  { name: "Salesforce", type: "icon", slug: "salesforce", brandColor: "00A1E0" },
  { name: "Mailchimp", type: "icon", slug: "mailchimp", brandColor: "FFE01B" },
  { name: "Klaviyo", type: "text", brandColor: "000000", bgGradient: "linear-gradient(135deg, #000000, #1a1a1a)" },
  { name: "ActiveCampaign", type: "text", brandColor: "356AE6", bgGradient: "linear-gradient(135deg, #356AE6, #1a4acc)" },
  { name: "Constant Contact", type: "text", brandColor: "1C75BC", bgGradient: "linear-gradient(135deg, #1C75BC, #0d5a9e)" },
  // Booking & Scheduling
  { name: "Calendly", type: "icon", slug: "calendly", brandColor: "006BFF" },
  { name: "Acuity", type: "text", brandColor: "4A90D9", bgGradient: "linear-gradient(135deg, #4A90D9, #2a6db5)" },
  { name: "Mindbody", type: "text", brandColor: "00B2A9", bgGradient: "linear-gradient(135deg, #00B2A9, #008a82)" },
  // Accounting
  { name: "QuickBooks", type: "icon", slug: "intuit", brandColor: "2CA01C" },
  { name: "Xero", type: "icon", slug: "xero", brandColor: "13B5EA" },
  { name: "FreshBooks", type: "text", brandColor: "1DA462", bgGradient: "linear-gradient(135deg, #1DA462, #128048)" },
  // Social & Ads
  { name: "Facebook", type: "icon", slug: "facebook", brandColor: "1877F2" },
  { name: "Instagram", type: "icon", slug: "instagram", brandColor: "E4405F" },
  { name: "Google Ads", type: "icon", slug: "googleads", brandColor: "4285F4" },
  { name: "TikTok", type: "icon", slug: "tiktok", brandColor: "000000" },
  // Productivity & Ops
  { name: "Zapier", type: "icon", slug: "zapier", brandColor: "FF4A00" },
  { name: "Slack", type: "icon", slug: "slack", brandColor: "4A154B" },
  { name: "Google Workspace", type: "icon", slug: "google", brandColor: "4285F4" },
  { name: "Microsoft 365", type: "icon", slug: "microsoft", brandColor: "0078D4" },
  { name: "Notion", type: "icon", slug: "notion", brandColor: "000000" },
  // Reviews & Local
  { name: "Google", type: "icon", slug: "google", brandColor: "4285F4" },
  { name: "Yelp", type: "icon", slug: "yelp", brandColor: "D32323" },
  { name: "Trustpilot", type: "icon", slug: "trustpilot", brandColor: "00B67A" },
  // Delivery & Logistics
  { name: "DoorDash", type: "icon", slug: "doordash", brandColor: "FF3008" },
  { name: "Uber Eats", type: "icon", slug: "ubereats", brandColor: "06C167" },
  // Design
  { name: "Canva", type: "icon", slug: "canva", brandColor: "00C4CC" },
  { name: "Adobe", type: "icon", slug: "adobe", brandColor: "FF0000" },
  // AI
  { name: "OpenAI", type: "icon", slug: "openai", brandColor: "10A37F" },
  { name: "Google Gemini", type: "icon", slug: "googlegemini", brandColor: "8E75B2" },
  // Hosting & Tech
  { name: "WordPress", type: "icon", slug: "wordpress", brandColor: "21759B" },
  { name: "Wix", type: "icon", slug: "wix", brandColor: "0C6EFC" },
  { name: "Squarespace", type: "icon", slug: "squarespace", brandColor: "000000" },
  { name: "GoDaddy", type: "icon", slug: "godaddy", brandColor: "1BDBDB" },
  // Misc
  { name: "Twilio", type: "icon", slug: "twilio", brandColor: "F22F46" },
  { name: "Zendesk", type: "icon", slug: "zendesk", brandColor: "03363D" },
  { name: "Intercom", type: "icon", slug: "intercom", brandColor: "6AFDEF" },
  { name: "Typeform", type: "icon", slug: "typeform", brandColor: "262627" },
  { name: "Monday.com", type: "icon", slug: "mondaydotcom", brandColor: "FF3750" },
  { name: "Airtable", type: "icon", slug: "airtable", brandColor: "18BFFF" },
  { name: "Podium", type: "text", brandColor: "6C2BD9", bgGradient: "linear-gradient(135deg, #6C2BD9, #4a1a9e)" },
];

function hexToRgb(hex: string): string {
  const r = parseInt(hex.slice(0, 2), 16);
  const g = parseInt(hex.slice(2, 4), 16);
  const b = parseInt(hex.slice(4, 6), 16);
  return `${r},${g},${b}`;
}

function LogoBadge({ tool }: { tool: LogoItem }) {
  const [hovered, setHovered] = useState(false);
  const isWhite = tool.brandColor === "000000" || tool.brandColor === "ffffff";

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: "6px",
        padding: "0 20px",
        flexShrink: 0,
        cursor: "default",
        transition: "transform 0.2s ease",
        transform: hovered ? "scale(1.1)" : "scale(1)",
      }}
    >
      {tool.type === "icon" ? (
        <div style={{
          width: "44px",
          height: "44px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          borderRadius: "10px",
          background: hovered ? `rgba(${hexToRgb(tool.brandColor)}, 0.12)` : "rgba(0,0,0,0.04)",
          border: hovered ? `1px solid rgba(${hexToRgb(tool.brandColor)}, 0.35)` : "1px solid rgba(0,0,0,0.08)",
          transition: "background 0.2s, border 0.2s, box-shadow 0.2s",
          boxShadow: hovered ? `0 0 14px rgba(${hexToRgb(tool.brandColor)}, 0.25)` : "none",
        }}>
          <img
            src={`https://cdn.simpleicons.org/${tool.slug}/${tool.brandColor}`}
            alt={tool.name}
            loading="lazy"
            width="26"
            height="26"
            style={{ objectFit: "contain", display: "block" }}
            onError={(e) => {
              const parent = (e.target as HTMLImageElement).parentElement;
              if (parent) {
                parent.innerHTML = `<span style="font-size:9px;font-weight:800;color:#${tool.brandColor};text-align:center;line-height:1.1;padding:2px">${tool.name.split(' ')[0]}</span>`;
              }
            }}
          />
        </div>
      ) : (
        <div style={{
          width: "68px",
          height: "44px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          borderRadius: "10px",
          background: hovered ? (tool.bgGradient || "#f0f0f0") : "rgba(0,0,0,0.04)",
          border: hovered ? `1px solid rgba(${hexToRgb(tool.brandColor)}, 0.4)` : "1px solid rgba(0,0,0,0.08)",
          transition: "background 0.2s, border 0.2s",
          padding: "0 6px",
        }}>
          <span style={{
            fontSize: tool.name.length > 8 ? "8px" : "10px",
            fontWeight: 800,
            color: hovered ? (isWhite ? "#fff" : `#${tool.brandColor}`) : "#374151",
            letterSpacing: "-0.01em",
            textAlign: "center",
            lineHeight: 1.2,
            fontFamily: "'Plus Jakarta Sans', sans-serif",
          }}>
            {tool.name}
          </span>
        </div>
      )}
      <span style={{
        fontSize: "9px",
        fontFamily: "'Plus Jakarta Sans', sans-serif",
        fontWeight: 600,
        color: hovered ? "#111827" : "rgba(0,0,0,0.4)",
        whiteSpace: "nowrap",
        letterSpacing: "0.02em",
        transition: "color 0.2s",
        maxWidth: "80px",
        overflow: "hidden",
        textOverflow: "ellipsis",
        textAlign: "center",
      }}>
        {tool.name}
      </span>
    </div>
  );
}

function TickerRow({ tools, direction = "left", speed = 55, paused }: {
  tools: LogoItem[];
  direction?: "left" | "right";
  speed?: number;
  paused: boolean;
}) {
  const items = [...tools, ...tools, ...tools];
  const duration = tools.length * speed * 0.1;

  return (
    <div style={{
      display: "flex",
      alignItems: "center",
      width: "max-content",
      animation: `platform-ticker-${direction} ${duration}s linear infinite`,
      animationPlayState: paused ? "paused" : "running",
      willChange: "transform",
    }}>
      {items.map((tool, i) => (
        <LogoBadge key={`${tool.name}-${i}`} tool={tool} />
      ))}
    </div>
  );
}

export default function PlatformTicker() {
  const [paused, setPaused] = useState(false);
  const half = Math.ceil(PLATFORMS.length / 2);

  return (
    <section style={{
      background: "white",
      borderTop: "1px solid #E5E7EB",
      borderBottom: "1px solid #E5E7EB",
      padding: "3rem 0",
      overflow: "hidden",
    }}>
      <style>{`
        @keyframes platform-ticker-left {
          from { transform: translateX(0); }
          to   { transform: translateX(-33.333%); }
        }
        @keyframes platform-ticker-right {
          from { transform: translateX(-33.333%); }
          to   { transform: translateX(0); }
        }
      `}</style>

      {/* Header */}
      <div style={{ textAlign: "center", marginBottom: "1.75rem", padding: "0 24px" }}>
        <p style={{
          fontFamily: "'Plus Jakarta Sans', sans-serif",
          fontSize: "11px",
          fontWeight: 700,
          letterSpacing: "0.12em",
          textTransform: "uppercase",
          color: "#9CA3AF",
          margin: 0,
        }}>
          We integrate with the tools your business already uses
        </p>
      </div>

      {/* Ticker with edge fades */}
      <div
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        style={{ position: "relative", overflow: "hidden" }}
      >
        {/* Left fade */}
        <div style={{
          position: "absolute", left: 0, top: 0, bottom: 0, width: "120px",
          background: "linear-gradient(to right, white 0%, transparent 100%)",
          zIndex: 2, pointerEvents: "none",
        }} />
        {/* Right fade */}
        <div style={{
          position: "absolute", right: 0, top: 0, bottom: 0, width: "120px",
          background: "linear-gradient(to left, white 0%, transparent 100%)",
          zIndex: 2, pointerEvents: "none",
        }} />

        {/* Row 1: left */}
        <div style={{ overflow: "hidden", marginBottom: "14px" }}>
          <TickerRow tools={PLATFORMS.slice(0, half)} direction="left" speed={55} paused={paused} />
        </div>
        {/* Row 2: right */}
        <div style={{ overflow: "hidden" }}>
          <TickerRow tools={PLATFORMS.slice(half)} direction="right" speed={55} paused={paused} />
        </div>
      </div>

      {/* Footer */}
      <div style={{ textAlign: "center", marginTop: "1.5rem", padding: "0 24px" }}>
        <p style={{
          fontFamily: "'Plus Jakarta Sans', sans-serif",
          fontSize: "10px",
          fontWeight: 500,
          color: "#D1D5DB",
          margin: 0,
          letterSpacing: "0.04em",
        }}>
          Shopify · Stripe · HubSpot · Mailchimp · QuickBooks · Calendly · and 50+ more
        </p>
      </div>
    </section>
  );
}
