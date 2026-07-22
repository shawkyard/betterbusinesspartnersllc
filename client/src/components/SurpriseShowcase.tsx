/**
 * SurpriseShowcase — betterbusinesspartnersllc.com
 * Subtle background drifters — low opacity, fast auto-fade, behind content.
 * 1. Flipbook drifts across the screen after 8s idle
 * 2. PPT slide preview pops from bottom-left after 22s
 * 3. Scroll-triggered wow card slides in from right
 */

import { useEffect, useState, useRef } from "react";

// ── Flipbook Pages ──────────────────────────────────────────────────────────
const FLIPBOOK_PAGES = [
  {
    bg: "linear-gradient(135deg, #0f0c29, #302b63, #24243e)",
    title: "Q2 2026",
    subtitle: "Business Growth Report",
    content: "📈 Revenue up 47%",
    accent: "#6366f1",
    detail: "Powered by AI Automation",
  },
  {
    bg: "linear-gradient(135deg, #0f2027, #203a43, #2c5364)",
    title: "AI Lead Gen",
    subtitle: "Results Dashboard",
    content: "🎯 312 New Leads",
    accent: "#06b6d4",
    detail: "This month alone",
  },
  {
    bg: "linear-gradient(135deg, #1a0533, #2d1b69, #11998e)",
    title: "Website Traffic",
    subtitle: "Monthly Overview",
    content: "🚀 +189% Visitors",
    accent: "#10b981",
    detail: "vs. last quarter",
  },
  {
    bg: "linear-gradient(135deg, #2d1b00, #5c3d11, #f59e0b22)",
    title: "ROI Calculator",
    subtitle: "Client Savings Report",
    content: "💰 $84K Saved",
    accent: "#f59e0b",
    detail: "In operational costs",
  },
];

// ── PPT Slides ───────────────────────────────────────────────────────────────
const PPT_SLIDES = [
  {
    title: "Your Business + AI",
    bullets: ["24/7 Lead Capture", "Automated Follow-Up", "AI Phone Agents", "Smart Scheduling"],
    color: "#6366f1",
    icon: "🤖",
  },
  {
    title: "What We Build",
    bullets: ["Custom Websites (50 pages)", "AI Chatbots & Agents", "ROI Calculators", "Automation Workflows"],
    color: "#f59e0b",
    icon: "🏗️",
  },
  {
    title: "You Own It All",
    bullets: ["Setup fee + 1-year plan", "Full source code after year 1", "No lock-in contracts", "Transparent pricing"],
    color: "#10b981",
    icon: "🔑",
  },
];

// Auto-fade duration in ms — how long before each widget fades out on its own
const AUTO_FADE_MS = 4000;

export default function SurpriseShowcase() {
  // ── Flipbook state ──────────────────────────────────────────────────────
  const [showFlipbook, setShowFlipbook] = useState(false);
  const [flipbookVisible, setFlipbookVisible] = useState(false); // controls opacity
  const [flipPage, setFlipPage] = useState(0);
  const [flipbookDismissed, setFlipbookDismissed] = useState(false);
  const [isFlipping, setIsFlipping] = useState(false);
  const [flipbookPos, setFlipbookPos] = useState({ x: 80, y: 200 });
  const [isDragging, setIsDragging] = useState(false);
  const dragOffset = useRef({ x: 0, y: 0 });

  // ── PPT state ───────────────────────────────────────────────────────────
  const [showPPT, setShowPPT] = useState(false);
  const [pptVisible, setPptVisible] = useState(false);
  const [pptSlide, setPptSlide] = useState(0);
  const [pptDismissed, setPptDismissed] = useState(false);

  // ── Scroll wow card ─────────────────────────────────────────────────────
  const [showWowCard, setShowWowCard] = useState(false);
  const [wowVisible, setWowVisible] = useState(false);
  const [wowDismissed, setWowDismissed] = useState(false);

  // Timers — show then auto-fade
  useEffect(() => {
    // Flipbook: show at 8s, fade at 8s + AUTO_FADE_MS
    const t1 = setTimeout(() => {
      if (!flipbookDismissed) {
        setShowFlipbook(true);
        setTimeout(() => setFlipbookVisible(true), 50); // trigger CSS transition
        setTimeout(() => {
          setFlipbookVisible(false);
          setTimeout(() => setShowFlipbook(false), 700);
        }, AUTO_FADE_MS);
      }
    }, 8000);

    // PPT: show at 22s, fade at 22s + AUTO_FADE_MS
    const t2 = setTimeout(() => {
      if (!pptDismissed) {
        setShowPPT(true);
        setTimeout(() => setPptVisible(true), 50);
        setTimeout(() => {
          setPptVisible(false);
          setTimeout(() => setShowPPT(false), 700);
        }, AUTO_FADE_MS);
      }
    }, 22000);

    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, []);

  // Auto-flip pages
  useEffect(() => {
    if (!showFlipbook) return;
    const interval = setInterval(() => {
      setIsFlipping(true);
      setTimeout(() => {
        setFlipPage(p => (p + 1) % FLIPBOOK_PAGES.length);
        setIsFlipping(false);
      }, 300);
    }, 3200);
    return () => clearInterval(interval);
  }, [showFlipbook]);

  // Auto-advance PPT
  useEffect(() => {
    if (!showPPT) return;
    const interval = setInterval(() => {
      setPptSlide(p => (p + 1) % PPT_SLIDES.length);
    }, 3500);
    return () => clearInterval(interval);
  }, [showPPT]);

  // Scroll trigger for wow card
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 600 && !wowDismissed && !showWowCard) {
        setShowWowCard(true);
        setTimeout(() => setWowVisible(true), 50);
        setTimeout(() => {
          setWowVisible(false);
          setTimeout(() => setShowWowCard(false), 700);
        }, AUTO_FADE_MS);
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [wowDismissed, showWowCard]);

  // Drag handlers for flipbook
  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true);
    dragOffset.current = {
      x: e.clientX - flipbookPos.x,
      y: e.clientY - flipbookPos.y,
    };
  };
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!isDragging) return;
      setFlipbookPos({
        x: Math.max(0, Math.min(window.innerWidth - 260, e.clientX - dragOffset.current.x)),
        y: Math.max(0, Math.min(window.innerHeight - 340, e.clientY - dragOffset.current.y)),
      });
    };
    const handleMouseUp = () => setIsDragging(false);
    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseup", handleMouseUp);
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseup", handleMouseUp);
    };
  }, [isDragging]);

  const page = FLIPBOOK_PAGES[flipPage];
  const slide = PPT_SLIDES[pptSlide];

  // Shared transition style for all widgets
  const fadeStyle = (visible: boolean): React.CSSProperties => ({
    opacity: visible ? 0.55 : 0,           // max opacity 55% — stays in background
    transition: "opacity 0.7s ease",
    pointerEvents: visible ? "auto" : "none",
  });

  return (
    <>
      <style>{`
        @keyframes flipbookFloat {
          from { transform: scale(0.85) translateY(20px); }
          to   { transform: scale(1) translateY(0); }
        }
        @keyframes pageFlip {
          0%   { transform: rotateY(0deg); opacity: 1; }
          50%  { transform: rotateY(-90deg); opacity: 0; }
          100% { transform: rotateY(0deg); opacity: 1; }
        }
        @keyframes pptSlideUp {
          from { transform: translateY(40px) scale(0.95); }
          to   { transform: translateY(0) scale(1); }
        }
        @keyframes wowSlideIn {
          from { transform: translateX(80px); }
          to   { transform: translateX(0); }
        }
        .flipbook-cta {
          display: block; width: 100%; padding: 8px;
          background: rgba(255,255,255,0.08);
          border: none; border-top: 1px solid rgba(255,255,255,0.08);
          color: rgba(255,255,255,0.6); font-size: 11px; font-weight: 700;
          cursor: pointer; transition: background 0.2s;
          text-align: center; letter-spacing: 0.04em;
          font-family: 'Plus Jakarta Sans', sans-serif;
        }
        .flipbook-cta:hover { background: rgba(255,255,255,0.14); color: #fff; }
        .flipbook-badge {
          position: absolute; top: -10px; right: -10px;
          background: linear-gradient(135deg, #f59e0b, #ef4444);
          color: #fff; font-size: 9px; font-weight: 800;
          padding: 3px 8px; border-radius: 100px;
          letter-spacing: 0.06em; text-transform: uppercase;
          box-shadow: 0 4px 12px rgba(245,158,11,0.4);
          pointer-events: none;
        }
      `}</style>

      {/* ── Floating Flipbook ─────────────────────────────────────────── */}
      {showFlipbook && !flipbookDismissed && (
        <div
          style={{
            position: "fixed",
            left: flipbookPos.x,
            top: flipbookPos.y,
            zIndex: 100,           // behind modals/nav (was 9000)
            cursor: isDragging ? "grabbing" : "grab",
            animation: "flipbookFloat 0.5s cubic-bezier(0.34,1.56,0.64,1) both",
            userSelect: "none",
            ...fadeStyle(flipbookVisible),
          }}
          onMouseDown={handleMouseDown}
        >
          {/* Shadow stack */}
          <div style={{
            position: "absolute", bottom: -5, left: 5, right: -5,
            height: "100%", borderRadius: "12px",
            background: "rgba(0,0,0,0.2)", zIndex: -1,
          }} />

          <div style={{
            width: "220px",
            borderRadius: "12px",
            overflow: "hidden",
            boxShadow: "0 16px 40px rgba(0,0,0,0.5), 0 0 0 1px rgba(255,255,255,0.06)",
            background: "#0a0a1a",
            position: "relative",
          }}>
            {/* Close */}
            <button
              onClick={(e) => { e.stopPropagation(); setFlipbookVisible(false); setTimeout(() => { setShowFlipbook(false); setFlipbookDismissed(true); }, 700); }}
              style={{
                position: "absolute", top: 8, right: 8, zIndex: 10,
                width: 20, height: 20, borderRadius: "50%",
                background: "rgba(0,0,0,0.5)", border: "1px solid rgba(255,255,255,0.15)",
                color: "rgba(255,255,255,0.6)", fontSize: "11px", fontWeight: 700,
                cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center",
              }}
            >×</button>

            <div className="flipbook-badge">✨ Sample</div>

            <div style={{
              background: page.bg,
              padding: "22px 18px 18px",
              minHeight: "160px",
              display: "flex", flexDirection: "column", justifyContent: "space-between",
              animation: isFlipping ? "pageFlip 0.6s ease" : "none",
            }}>
              <div>
                <div style={{ fontSize: "9px", fontWeight: 800, letterSpacing: "0.12em", textTransform: "uppercase", color: page.accent, marginBottom: "6px" }}>
                  Better Business Partners · {flipPage + 1}/{FLIPBOOK_PAGES.length}
                </div>
                <div style={{ fontSize: "16px", fontWeight: 900, color: "#fff", lineHeight: 1.2, marginBottom: "3px" }}>{page.title}</div>
                <div style={{ fontSize: "10px", color: "rgba(255,255,255,0.45)", marginBottom: "16px" }}>{page.subtitle}</div>
                <div style={{ fontSize: "24px", fontWeight: 900, color: "#fff", textShadow: `0 0 16px ${page.accent}` }}>{page.content}</div>
                <div style={{ fontSize: "10px", color: "rgba(255,255,255,0.4)", marginTop: "5px" }}>{page.detail}</div>
              </div>
              <div style={{ display: "flex", gap: "5px", marginTop: "14px" }}>
                {FLIPBOOK_PAGES.map((_, i) => (
                  <div key={i} style={{
                    width: i === flipPage ? "16px" : "5px", height: "3px", borderRadius: "2px",
                    background: i === flipPage ? page.accent : "rgba(255,255,255,0.15)",
                    transition: "all 0.3s",
                  }} />
                ))}
              </div>
            </div>

            <button className="flipbook-cta" onClick={(e) => { e.stopPropagation(); window.location.href = "/creative-studio"; }}>
              📖 Get a Flipbook Like This →
            </button>
          </div>
        </div>
      )}

      {/* ── PPT Slide Preview ─────────────────────────────────────────── */}
      {showPPT && !pptDismissed && (
        <div style={{
          position: "fixed",
          bottom: "100px",
          left: "24px",
          zIndex: 100,
          animation: "pptSlideUp 0.5s cubic-bezier(0.34,1.56,0.64,1) both",
          ...fadeStyle(pptVisible),
        }}>
          <div style={{
            width: "260px",
            background: "#0d0d1f",
            border: `1px solid ${slide.color}35`,
            borderRadius: "14px",
            overflow: "hidden",
            boxShadow: `0 20px 50px rgba(0,0,0,0.6), 0 0 0 1px rgba(255,255,255,0.05)`,
          }}>
            <div style={{
              background: `linear-gradient(135deg, ${slide.color}18, ${slide.color}08)`,
              borderBottom: `1px solid ${slide.color}20`,
              padding: "10px 14px",
              display: "flex", alignItems: "center", justifyContent: "space-between",
            }}>
              <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                <div style={{ display: "flex", gap: "4px" }}>
                  <div style={{ width: 7, height: 7, borderRadius: "50%", background: "#ef4444" }} />
                  <div style={{ width: 7, height: 7, borderRadius: "50%", background: "#f59e0b" }} />
                  <div style={{ width: 7, height: 7, borderRadius: "50%", background: "#22c55e" }} />
                </div>
                <span style={{ fontSize: "9px", color: "rgba(255,255,255,0.35)", fontWeight: 600 }}>WWE_Presentation.pptx</span>
              </div>
              <button
                onClick={() => { setPptVisible(false); setTimeout(() => { setShowPPT(false); setPptDismissed(true); }, 700); }}
                style={{ background: "none", border: "none", color: "rgba(255,255,255,0.35)", fontSize: "14px", cursor: "pointer" }}
              >×</button>
            </div>

            <div style={{ padding: "18px 18px 14px" }}>
              <div style={{ fontSize: "28px", marginBottom: "8px" }}>{slide.icon}</div>
              <div style={{ fontSize: "14px", fontWeight: 800, color: "#fff", marginBottom: "12px", lineHeight: 1.3 }}>{slide.title}</div>
              <div style={{ display: "flex", flexDirection: "column", gap: "6px", marginBottom: "14px" }}>
                {slide.bullets.map((b, i) => (
                  <div key={i} style={{ display: "flex", alignItems: "center", gap: "7px", fontSize: "11px", color: "rgba(255,255,255,0.65)" }}>
                    <div style={{ width: "4px", height: "4px", borderRadius: "50%", background: slide.color, flexShrink: 0 }} />
                    {b}
                  </div>
                ))}
              </div>
              <div style={{ display: "flex", gap: "5px", marginBottom: "12px" }}>
                {PPT_SLIDES.map((_, i) => (
                  <div key={i} style={{
                    width: i === pptSlide ? "14px" : "4px", height: "3px", borderRadius: "2px",
                    background: i === pptSlide ? slide.color : "rgba(255,255,255,0.12)",
                    transition: "all 0.3s",
                  }} />
                ))}
              </div>
              <button
                onClick={() => { setPptVisible(false); setTimeout(() => { setShowPPT(false); setPptDismissed(true); window.location.href = "/creative-studio"; }, 700); }}
                style={{
                  width: "100%", padding: "8px",
                  background: `linear-gradient(135deg, ${slide.color}, ${slide.color}cc)`,
                  border: "none", borderRadius: "8px",
                  color: "#fff", fontSize: "11px", fontWeight: 700,
                  cursor: "pointer", fontFamily: "'Plus Jakarta Sans', sans-serif",
                }}
              >
                🎨 Get Presentations Like This →
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ── Scroll Wow Card ───────────────────────────────────────────── */}
      {showWowCard && !wowDismissed && (
        <div style={{
          position: "fixed",
          bottom: "160px",
          right: "24px",
          zIndex: 100,
          animation: "wowSlideIn 0.5s cubic-bezier(0.34,1.56,0.64,1) both",
          ...fadeStyle(wowVisible),
        }}>
          <div style={{
            width: "240px",
            background: "linear-gradient(135deg, #0f0c29, #1a1040)",
            border: "1px solid rgba(99,102,241,0.25)",
            borderRadius: "16px", overflow: "hidden",
            boxShadow: "0 16px 50px rgba(0,0,0,0.5)",
          }}>
            <div style={{
              background: "linear-gradient(135deg, rgba(99,102,241,0.15), rgba(139,92,246,0.08))",
              borderBottom: "1px solid rgba(99,102,241,0.12)",
              padding: "12px 14px",
              display: "flex", alignItems: "center", justifyContent: "space-between",
            }}>
              <span style={{ fontSize: "11px", fontWeight: 800, color: "#a5b4fc", letterSpacing: "0.04em" }}>💡 Did You Know?</span>
              <button
                onClick={() => { setWowVisible(false); setTimeout(() => { setShowWowCard(false); setWowDismissed(true); }, 700); }}
                style={{ background: "none", border: "none", color: "rgba(255,255,255,0.35)", fontSize: "14px", cursor: "pointer" }}
              >×</button>
            </div>
            <div style={{ padding: "14px" }}>
              <div style={{ fontSize: "12px", color: "rgba(255,255,255,0.75)", lineHeight: 1.6, marginBottom: "12px" }}>
                Everything you see on this site — the animations, AI chat, videos, flipbooks —{" "}
                <strong style={{ color: "#fff" }}>we can build all of this for your business.</strong>
              </div>
              <div style={{ display: "flex", gap: "8px", fontSize: "10px", color: "rgba(255,255,255,0.4)", marginBottom: "12px" }}>
                <span>✅ Websites</span>
                <span>✅ AI Agents</span>
                <span>✅ Flipbooks</span>
              </div>
              <button
                onClick={() => { setWowVisible(false); setTimeout(() => { setShowWowCard(false); setWowDismissed(true); window.location.href = "/contact"; }, 700); }}
                style={{
                  width: "100%", padding: "9px",
                  background: "linear-gradient(135deg, #6366f1, #8b5cf6)",
                  border: "none", borderRadius: "10px",
                  color: "#fff", fontSize: "11px", fontWeight: 700,
                  cursor: "pointer", fontFamily: "'Plus Jakarta Sans', sans-serif",
                }}
              >
                Let's Build Yours →
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
