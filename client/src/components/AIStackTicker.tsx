/**
 * AIStackTicker — betterbusinesspartnersllc.com
 * Premium AI Stack Logo Ticker
 * Uses verified Simple Icons CDN slugs + styled text badges for tools without icons
 * Full brand color always — no monochrome
 */

import { useState } from "react";

interface LogoItem {
  name: string;
  type: "icon" | "text";
  // For type="icon": Simple Icons slug
  slug?: string;
  // Brand hex color (no #)
  brandColor: string;
  // For type="text": background gradient
  bgGradient?: string;
}

// Only verified working Simple Icons slugs + text badges for the rest
const AI_TOOLS: LogoItem[] = [
  // Verified working icons
  { name: "OpenAI", type: "icon", slug: "openai", brandColor: "10a37f" },
  { name: "Anthropic", type: "icon", slug: "anthropic", brandColor: "d97757" },
  { name: "Google Gemini", type: "icon", slug: "googlegemini", brandColor: "8E75B2" },
  { name: "Zapier", type: "icon", slug: "zapier", brandColor: "FF4A00" },
  { name: "Grammarly", type: "icon", slug: "grammarly", brandColor: "15C39A" },
  { name: "Adobe", type: "icon", slug: "adobe", brandColor: "FF0000" },
  { name: "Notion", type: "icon", slug: "notion", brandColor: "ffffff" },
  { name: "Webflow", type: "icon", slug: "webflow", brandColor: "4353FF" },
  { name: "Framer", type: "icon", slug: "framer", brandColor: "0055FF" },
  { name: "Replit", type: "icon", slug: "replit", brandColor: "F26207" },
  { name: "GitHub Copilot", type: "icon", slug: "githubcopilot", brandColor: "ffffff" },
  { name: "Asana", type: "icon", slug: "asana", brandColor: "F06A6A" },
  { name: "ClickUp", type: "icon", slug: "clickup", brandColor: "7B68EE" },
  { name: "Monday.com", type: "icon", slug: "mondaydotcom", brandColor: "FF3750" },
  { name: "HubSpot", type: "icon", slug: "hubspot", brandColor: "FF7A59" },
  { name: "Salesforce", type: "icon", slug: "salesforce", brandColor: "00A1E0" },
  { name: "Slack", type: "icon", slug: "slack", brandColor: "4A154B" },
  { name: "Airtable", type: "icon", slug: "airtable", brandColor: "18BFFF" },
  { name: "Figma", type: "icon", slug: "figma", brandColor: "F24E1E" },
  { name: "Vercel", type: "icon", slug: "vercel", brandColor: "ffffff" },
  { name: "Supabase", type: "icon", slug: "supabase", brandColor: "3ECF8E" },
  { name: "n8n", type: "icon", slug: "n8n", brandColor: "EA4B71" },
  { name: "Meta AI", type: "icon", slug: "meta", brandColor: "0082FB" },
  { name: "Microsoft", type: "icon", slug: "microsoft", brandColor: "0078d4" },
  { name: "Hugging Face", type: "icon", slug: "huggingface", brandColor: "FFD21E" },
  // Text badges for tools without reliable icons
  { name: "Claude", type: "text", brandColor: "d97757", bgGradient: "linear-gradient(135deg, #d97757, #c4623e)" },
  { name: "Midjourney", type: "text", brandColor: "ffffff", bgGradient: "linear-gradient(135deg, #1a1a2e, #16213e)" },
  { name: "ElevenLabs", type: "text", brandColor: "F5A623", bgGradient: "linear-gradient(135deg, #F5A623, #e09010)" },
  { name: "Runway", type: "text", brandColor: "00E5FF", bgGradient: "linear-gradient(135deg, #00E5FF, #0099bb)" },
  { name: "Perplexity", type: "text", brandColor: "20808D", bgGradient: "linear-gradient(135deg, #20808D, #156068)" },
  { name: "Cursor", type: "text", brandColor: "ffffff", bgGradient: "linear-gradient(135deg, #1c1c1c, #2d2d2d)" },
  { name: "Suno", type: "text", brandColor: "FF6B6B", bgGradient: "linear-gradient(135deg, #FF6B6B, #cc4444)" },
  { name: "Synthesia", type: "text", brandColor: "5B4EFF", bgGradient: "linear-gradient(135deg, #5B4EFF, #3d33cc)" },
  { name: "Descript", type: "text", brandColor: "4353FF", bgGradient: "linear-gradient(135deg, #4353FF, #2233dd)" },
  { name: "Lovable", type: "text", brandColor: "FF4785", bgGradient: "linear-gradient(135deg, #FF4785, #cc2255)" },
  { name: "Bolt.new", type: "text", brandColor: "FACC15", bgGradient: "linear-gradient(135deg, #FACC15, #d4a800)" },
  { name: "v0.dev", type: "text", brandColor: "ffffff", bgGradient: "linear-gradient(135deg, #111, #222)" },
  { name: "Make", type: "text", brandColor: "6D00CC", bgGradient: "linear-gradient(135deg, #6D00CC, #4a0099)" },
  { name: "LangChain", type: "text", brandColor: "1C3C3C", bgGradient: "linear-gradient(135deg, #1C7A4A, #145c38)" },
  { name: "Pinecone", type: "text", brandColor: "000000", bgGradient: "linear-gradient(135deg, #1B1F3B, #0d1022)" },
  { name: "Cohere", type: "text", brandColor: "39594D", bgGradient: "linear-gradient(135deg, #39594D, #1e3329)" },
  { name: "Mistral AI", type: "text", brandColor: "FF7000", bgGradient: "linear-gradient(135deg, #FF7000, #cc5500)" },
  { name: "DeepSeek", type: "text", brandColor: "4D6BFE", bgGradient: "linear-gradient(135deg, #4D6BFE, #2244cc)" },
  { name: "Grok", type: "text", brandColor: "ffffff", bgGradient: "linear-gradient(135deg, #000, #1a1a1a)" },
  { name: "HeyGen", type: "text", brandColor: "6366F1", bgGradient: "linear-gradient(135deg, #6366F1, #4338CA)" },
  { name: "Jasper", type: "text", brandColor: "FF5733", bgGradient: "linear-gradient(135deg, #FF5733, #cc3311)" },
  { name: "Copy.ai", type: "text", brandColor: "6C63FF", bgGradient: "linear-gradient(135deg, #6C63FF, #4433cc)" },
  { name: "Stable Diffusion", type: "text", brandColor: "CF6C2A", bgGradient: "linear-gradient(135deg, #CF6C2A, #a04e18)" },
  { name: "DALL·E", type: "text", brandColor: "10a37f", bgGradient: "linear-gradient(135deg, #10a37f, #0a7a5e)" },
  { name: "Kling AI", type: "text", brandColor: "FF2D55", bgGradient: "linear-gradient(135deg, #FF2D55, #cc1133)" },
];

function LogoBadge({ tool }: { tool: LogoItem }) {
  const [hovered, setHovered] = useState(false);
  const isWhite = tool.brandColor === "ffffff";

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: "7px",
        padding: "0 24px",
        flexShrink: 0,
        cursor: "default",
        transition: "transform 0.2s ease",
        transform: hovered ? "scale(1.12)" : "scale(1)",
      }}
    >
      {tool.type === "icon" ? (
        <div style={{
          width: "48px",
          height: "48px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          borderRadius: "12px",
          background: hovered ? `rgba(${hexToRgb(tool.brandColor)}, 0.15)` : "rgba(255,255,255,0.04)",
          border: hovered ? `1px solid rgba(${hexToRgb(tool.brandColor)}, 0.4)` : "1px solid rgba(255,255,255,0.07)",
          transition: "background 0.2s, border 0.2s, box-shadow 0.2s",
          boxShadow: hovered ? `0 0 16px rgba(${hexToRgb(tool.brandColor)}, 0.35)` : "none",
        }}>
          <img
            src={`https://cdn.simpleicons.org/${tool.slug}/${isWhite ? "ffffff" : tool.brandColor}`}
            alt={tool.name}
            loading="lazy"
            width="28"
            height="28"
            style={{
              objectFit: "contain",
              display: "block",
              filter: isWhite ? "brightness(1.5)" : "saturate(1.1) brightness(1.05)",
            }}
            onError={(e) => {
              // Fallback: show text badge if icon fails
              const parent = (e.target as HTMLImageElement).parentElement;
              if (parent) {
                parent.innerHTML = `<span style="font-size:10px;font-weight:800;color:#${tool.brandColor};letter-spacing:-0.02em;text-align:center;line-height:1.1;padding:2px">${tool.name.split(' ')[0]}</span>`;
              }
            }}
          />
        </div>
      ) : (
        // Text badge for tools without icons
        <div style={{
          width: "72px",
          height: "48px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          borderRadius: "12px",
          background: hovered ? tool.bgGradient : "rgba(255,255,255,0.04)",
          border: hovered ? `1px solid rgba(${hexToRgb(tool.brandColor)}, 0.5)` : "1px solid rgba(255,255,255,0.07)",
          transition: "background 0.2s, border 0.2s, box-shadow 0.2s",
          boxShadow: hovered ? `0 0 16px rgba(${hexToRgb(tool.brandColor)}, 0.3)` : "none",
          padding: "0 6px",
        }}>
          <span style={{
            fontSize: tool.name.length > 8 ? "8px" : "10px",
            fontWeight: 800,
            color: isWhite ? "#fff" : `#${tool.brandColor}`,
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
        color: hovered ? "#fff" : "rgba(255,255,255,0.5)",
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

function hexToRgb(hex: string): string {
  const r = parseInt(hex.slice(0, 2), 16);
  const g = parseInt(hex.slice(2, 4), 16);
  const b = parseInt(hex.slice(4, 6), 16);
  return `${r},${g},${b}`;
}

function TickerRow({ tools, direction = "left", speed = 50, paused }: {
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
      animation: `ticker-${direction} ${duration}s linear infinite`,
      animationPlayState: paused ? "paused" : "running",
      willChange: "transform",
    }}>
      {items.map((tool, i) => (
        <LogoBadge key={`${tool.name}-${i}`} tool={tool} />
      ))}
    </div>
  );
}

export default function AIStackTicker() {
  const [paused, setPaused] = useState(false);

  return (
    <section style={{
      background: "#0B0B0F",
      borderTop: "1px solid rgba(255,255,255,0.05)",
      borderBottom: "1px solid rgba(255,255,255,0.05)",
      padding: "44px 0",
      overflow: "hidden",
    }}>
      <style>{`
        @keyframes ticker-left {
          from { transform: translateX(0); }
          to   { transform: translateX(-33.333%); }
        }
        @keyframes ticker-right {
          from { transform: translateX(-33.333%); }
          to   { transform: translateX(0); }
        }
      `}</style>

      {/* Header */}
      <div style={{ textAlign: "center", marginBottom: "32px", padding: "0 24px" }}>
        <p style={{
          fontFamily: "'Plus Jakarta Sans', sans-serif",
          fontSize: "11px",
          fontWeight: 700,
          letterSpacing: "0.14em",
          textTransform: "uppercase",
          color: "rgba(191,199,213,0.45)",
          margin: 0,
        }}>
          Powered By The World's Best AI Tools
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
          position: "absolute", left: 0, top: 0, bottom: 0, width: "140px",
          background: "linear-gradient(to right, #0B0B0F 0%, transparent 100%)",
          zIndex: 2, pointerEvents: "none",
        }} />
        {/* Right fade */}
        <div style={{
          position: "absolute", right: 0, top: 0, bottom: 0, width: "140px",
          background: "linear-gradient(to left, #0B0B0F 0%, transparent 100%)",
          zIndex: 2, pointerEvents: "none",
        }} />

        {/* Row 1: left */}
        <div style={{ overflow: "hidden", marginBottom: "16px" }}>
          <TickerRow tools={AI_TOOLS.slice(0, 25)} direction="left" speed={50} paused={paused} />
        </div>
        {/* Row 2: right (reverse direction for depth) */}
        <div style={{ overflow: "hidden" }}>
          <TickerRow tools={AI_TOOLS.slice(25)} direction="right" speed={50} paused={paused} />
        </div>
      </div>

      {/* Footer label */}
      <div style={{ textAlign: "center", marginTop: "28px", padding: "0 24px" }}>
        <p style={{
          fontFamily: "'Plus Jakarta Sans', sans-serif",
          fontSize: "10px",
          fontWeight: 500,
          color: "rgba(191,199,213,0.25)",
          margin: 0,
          letterSpacing: "0.04em",
        }}>
          We stay at the cutting edge so your business doesn't have to
        </p>
      </div>
    </section>
  );
}
