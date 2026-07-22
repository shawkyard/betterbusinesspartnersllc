/**
 * Hub Scan Results — Rebuilt as a clean executive summary + opportunity center
 * Story: We scanned → Here's what you're missing → Here's the money → Here's one example page → Activate the rest
 * Design: Premium BBP brand, plain English for business owners, no dashboard overload
 */
import { useState } from "react";
import { useRoute, useLocation } from "wouter";
import { trpc } from "@/lib/trpc";
import {
  ArrowRight, Globe, Zap, Users, TrendingUp, CheckCircle,
  Loader2, ChevronDown, ChevronUp, Star, DollarSign, Target, Lightbulb
} from "lucide-react";

const PRIORITY_CONFIG: Record<string, { color: string; label: string; bg: string }> = {
  high:   { color: "#EF4444", label: "High Priority",   bg: "rgba(239,68,68,0.1)"   },
  medium: { color: "#F97316", label: "Medium Priority", bg: "rgba(249,115,22,0.1)"  },
  low:    { color: "#22C55E", label: "Good Opportunity",bg: "rgba(34,197,94,0.1)"   },
};

export default function HubScanResults() {
  const [, params] = useRoute("/hub-demo/results/:orderId");
  const [, navigate] = useLocation();
  const orderId = parseInt(params?.orderId || "0");
  const [showAllOpps, setShowAllOpps] = useState(false);

  const { data: order, isLoading: orderLoading } = trpc.hub.getOrder.useQuery(
    { orderId },
    {
      enabled: !!orderId,
      refetchInterval: (query) => {
        const status = (query.state.data as { progressStatus?: string } | undefined)?.progressStatus;
        if (!status || status === "paid" || status === "scanning") return 2000;
        return false;
      },
    }
  );

  const isScanning = !order || order.progressStatus === "paid" || order.progressStatus === "scanning";

  const scanResult: {
    businessName?: string;
    businessType?: string;
    websiteSummary?: string;
    brandSummary?: string;
    positioning?: string;
    detectedServices?: string[];
    missedOpportunities?: string[];
    audiences?: Array<{
      name: string; slug: string; description: string;
      opportunity: string; urgency: string; estimatedValue: string;
    }>;
    recommendedFirstAudience?: string;
    estimatedPageCount?: number;
  } = order?.scanResultJson ? JSON.parse(order.scanResultJson) : {};

  const audiences = scanResult.audiences || [];
  const firstAudience = audiences.find(a => a.slug === scanResult.recommendedFirstAudience) || audiences[0];
  const topOpps = audiences.slice(0, 3);
  const allOpps = audiences;
  const visibleOpps = showAllOpps ? allOpps : topOpps;
  const highPriority = audiences.filter(a => a.urgency === "high").length;

  // ─── SCANNING STATE ────────────────────────────────────────────────────────
  if (orderLoading || isScanning) {
    return (
      <div style={{
        background: "#080810", minHeight: "100vh", fontFamily: "'Plus Jakarta Sans', sans-serif",
        display: "flex", alignItems: "center", justifyContent: "center",
      }}>
        <div style={{ textAlign: "center", maxWidth: "520px", padding: "40px 24px" }}>
          {/* Animated scanner ring */}
          <div style={{ position: "relative", width: "96px", height: "96px", margin: "0 auto 36px" }}>
            <div style={{
              position: "absolute", inset: 0, borderRadius: "50%",
              border: "3px solid rgba(249,115,22,0.15)",
              borderTop: "3px solid #F97316",
              animation: "spin 1.2s linear infinite",
            }} />
            <div style={{
              position: "absolute", inset: "12px", borderRadius: "50%",
              border: "2px solid rgba(249,115,22,0.08)",
              borderBottom: "2px solid rgba(249,115,22,0.4)",
              animation: "spin 2s linear infinite reverse",
            }} />
            <Globe size={32} style={{
              position: "absolute", top: "50%", left: "50%",
              transform: "translate(-50%,-50%)", color: "#F97316",
            }} />
          </div>

          <div style={{
            display: "inline-flex", alignItems: "center", gap: "8px",
            background: "rgba(249,115,22,0.1)", border: "1px solid rgba(249,115,22,0.25)",
            borderRadius: "100px", padding: "6px 16px", marginBottom: "20px",
          }}>
            <span style={{ width: "7px", height: "7px", background: "#F97316", borderRadius: "50%", animation: "pulse 1.5s ease-in-out infinite" }} />
            <span style={{ fontSize: "13px", fontWeight: 600, color: "#F97316" }}>AI Analysis In Progress</span>
          </div>

          <h2 style={{ fontWeight: 800, fontSize: "28px", color: "white", margin: "0 0 14px", lineHeight: 1.2 }}>
            Scanning {order?.businessName || "Your Website"}
          </h2>
          <p style={{ fontSize: "16px", color: "rgba(255,255,255,0.5)", margin: "0 0 36px", lineHeight: 1.7 }}>
            We're analyzing your website to find the customer groups you're not speaking to — and calculating what that's costing you.
          </p>

          <div style={{ display: "flex", flexDirection: "column", gap: "14px", textAlign: "left" }}>
            {[
              { step: "Reading your website content and messaging", done: true },
              { step: "Identifying who you currently speak to", done: true },
              { step: "Finding customer types you're missing", done: false },
              { step: "Calculating the revenue opportunity", done: false },
              { step: "Building your free sample page", done: false },
            ].map((item, i) => (
              <div key={i} style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                <div style={{
                  width: "24px", height: "24px", borderRadius: "50%", flexShrink: 0,
                  background: item.done ? "rgba(34,197,94,0.15)" : "rgba(249,115,22,0.1)",
                  border: item.done ? "1px solid rgba(34,197,94,0.3)" : "1px solid rgba(249,115,22,0.25)",
                  display: "flex", alignItems: "center", justifyContent: "center",
                }}>
                  {item.done
                    ? <CheckCircle size={12} style={{ color: "#22C55E" }} />
                    : <Loader2 size={11} style={{ color: "#F97316", animation: "spin 1s linear infinite" }} />
                  }
                </div>
                <span style={{ fontSize: "14px", color: item.done ? "rgba(255,255,255,0.7)" : "rgba(255,255,255,0.4)" }}>
                  {item.step}
                </span>
              </div>
            ))}
          </div>
        </div>
        <style>{`
          @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap');
          @keyframes spin { to { transform: rotate(360deg); } }
          @keyframes pulse { 0%,100% { opacity:1; } 50% { opacity:0.4; } }
        `}</style>
      </div>
    );
  }

  // ─── RESULTS PAGE ──────────────────────────────────────────────────────────
  return (
    <div style={{ background: "#080810", minHeight: "100vh", fontFamily: "'Plus Jakarta Sans', sans-serif" }}>

      {/* ── STICKY NAV ── */}
      <nav style={{
        position: "sticky", top: 0, zIndex: 100,
        background: "rgba(8,8,16,0.97)", backdropFilter: "blur(16px)",
        borderBottom: "1px solid rgba(255,255,255,0.06)",
        padding: "0 24px", height: "64px",
        display: "flex", alignItems: "center", justifyContent: "space-between",
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <div style={{
            width: "32px", height: "32px", borderRadius: "8px",
            background: "linear-gradient(135deg, #F97316, #ea580c)",
            display: "flex", alignItems: "center", justifyContent: "center",
          }}>
            <Zap size={16} color="white" fill="white" />
          </div>
          <span style={{ fontWeight: 800, fontSize: "16px", color: "white" }}>Better Business Partners</span>
        </div>
        <button
          onClick={() => navigate(`/hub-demo/preview/${orderId}`)}
          style={{
            padding: "10px 22px",
            background: "linear-gradient(135deg, #F97316, #ea580c)",
            border: "none", borderRadius: "9px", cursor: "pointer",
            fontFamily: "'Plus Jakarta Sans', sans-serif",
            fontWeight: 700, fontSize: "14px", color: "white",
            display: "flex", alignItems: "center", gap: "8px",
            boxShadow: "0 4px 18px rgba(249,115,22,0.42)",
          }}
        >
          View My Free Sample Page <ArrowRight size={15} />
        </button>
      </nav>

      {/* ── SECTION 1: HERO / EXECUTIVE SUMMARY ── */}
      <section style={{
        background: "linear-gradient(160deg, #0a0a14 0%, #0f1a2e 60%, #1a0a05 100%)",
        padding: "72px 24px 64px",
        position: "relative", overflow: "hidden",
      }}>
        {/* Glow */}
        <div style={{
          position: "absolute", top: "-80px", left: "50%", transform: "translateX(-50%)",
          width: "700px", height: "400px",
          background: "radial-gradient(ellipse, rgba(249,115,22,0.1) 0%, transparent 70%)",
          pointerEvents: "none",
        }} />

        <div style={{ maxWidth: "900px", margin: "0 auto", position: "relative" }}>
          {/* Scan complete badge */}
          <div style={{
            display: "inline-flex", alignItems: "center", gap: "8px",
            background: "rgba(34,197,94,0.1)", border: "1px solid rgba(34,197,94,0.25)",
            borderRadius: "100px", padding: "6px 16px", marginBottom: "28px",
          }}>
            <CheckCircle size={14} style={{ color: "#22C55E" }} />
            <span style={{ fontSize: "13px", fontWeight: 600, color: "#22C55E" }}>
              Scan Complete — {order?.businessName || "Your Business"}
            </span>
          </div>

          <h1 style={{
            fontWeight: 800,
            fontSize: "clamp(32px, 5vw, 58px)",
            color: "white", lineHeight: 1.1,
            letterSpacing: "-0.025em",
            margin: "0 0 20px",
          }}>
            Your Website Is Missing<br />
            <span style={{
              background: "linear-gradient(135deg, #F97316, #fb923c)",
              WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}>Revenue Opportunities</span>
          </h1>

          <p style={{
            fontSize: "18px", color: "rgba(255,255,255,0.6)",
            lineHeight: 1.7, margin: "0 0 48px", maxWidth: "620px",
          }}>
            We scanned your website and found customer groups you are not speaking to clearly enough.
            We also built one free sample page to show how your messaging could be improved.
          </p>

          {/* 4 Summary Cards */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: "16px", marginBottom: "40px", maxWidth: "680px" }}>
            {[
              {
                icon: <Users size={20} />,
                color: "#F97316",
                bg: "rgba(249,115,22,0.1)",
                border: "rgba(249,115,22,0.25)",
                label: "Missed Customer Types",
                value: `${audiences.length} Found`,
                sub: "Customer groups not in your current messaging",
              },
              {
                icon: <TrendingUp size={20} />,
                color: "#22C55E",
                bg: "rgba(34,197,94,0.08)",
                border: "rgba(34,197,94,0.2)",
                label: "Biggest Opportunity",
                value: firstAudience?.name || "High-Value Segment",
                sub: firstAudience?.opportunity || "Top missed audience identified",
              },
              {
                icon: <Lightbulb size={20} />,
                color: "#8B5CF6",
                bg: "rgba(139,92,246,0.08)",
                border: "rgba(139,92,246,0.2)",
                label: "Quick Wins",
                value: `${Math.min(highPriority + 2, 5)} Available`,
                sub: "Improvements you can activate right away",
              },
              {
                icon: <Star size={20} />,
                color: "#F59E0B",
                bg: "rgba(245,158,11,0.08)",
                border: "rgba(245,158,11,0.2)",
                label: "Free Sample Page Created",
                value: "1 Page Built",
                sub: `Built for: ${firstAudience?.name || "Your top audience"}`,
              },
            ].map((card, i) => (
              <div key={i} style={{
                background: card.bg,
                border: `1px solid ${card.border}`,
                borderRadius: "16px", padding: "22px",
              }}>
                <div style={{ color: card.color, marginBottom: "12px" }}>{card.icon}</div>
                <div style={{ fontSize: "11px", fontWeight: 700, color: "rgba(255,255,255,0.4)", textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: "6px" }}>
                  {card.label}
                </div>
                <div style={{ fontWeight: 800, fontSize: "18px", color: "white", marginBottom: "4px" }}>
                  {card.value}
                </div>
                <div style={{ fontSize: "12px", color: "rgba(255,255,255,0.45)", lineHeight: 1.5 }}>
                  {card.sub}
                </div>
              </div>
            ))}
          </div>

          {/* Hero CTAs */}
          <div style={{ display: "flex", gap: "14px", flexWrap: "wrap" }}>
            <button
              onClick={() => navigate(`/hub-demo/preview/${orderId}`)}
              style={{
                padding: "16px 32px",
                background: "linear-gradient(135deg, #F97316, #ea580c)",
                border: "none", borderRadius: "12px", cursor: "pointer",
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontWeight: 800, fontSize: "16px", color: "white",
                display: "flex", alignItems: "center", gap: "10px",
                boxShadow: "0 6px 30px rgba(249,115,22,0.45)",
              }}
            >
              View My Free Sample Page <ArrowRight size={17} />
            </button>
            <button
              onClick={() => navigate(`/hub-demo/checkout/${orderId}`)}
              style={{
                padding: "16px 32px",
                background: "transparent",
                border: "1px solid rgba(255,255,255,0.2)",
                borderRadius: "12px", cursor: "pointer",
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontWeight: 700, fontSize: "16px", color: "white",
                display: "flex", alignItems: "center", gap: "10px",
              }}
            >
              Activate My Full Revenue Hub
            </button>
          </div>
        </div>
      </section>

      {/* ── SECTION 2: WHAT THIS MEANS ── */}
      <section style={{ background: "#ffffff", padding: "80px 24px" }}>
        <div style={{ maxWidth: "900px", margin: "0 auto" }}>
          <div style={{
            fontSize: "11px", fontWeight: 700, letterSpacing: "0.16em",
            textTransform: "uppercase", color: "#F97316", marginBottom: "16px",
          }}>
            — PLAIN ENGLISH EXPLANATION —
          </div>
          <h2 style={{
            fontWeight: 800, fontSize: "clamp(28px, 4vw, 44px)",
            color: "#111827", lineHeight: 1.2, letterSpacing: "-0.025em",
            margin: "0 0 20px",
          }}>
            What This Means for {order?.businessName || "Your Business"}
          </h2>

          <div style={{
            background: "#F9FAFB", border: "1px solid rgba(0,0,0,0.07)",
            borderRadius: "20px", padding: "36px",
          }}>
            <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
              {[
                `Your website currently speaks best to the customers you already serve — and that's a good foundation.`,
                `But there are ${audiences.length} additional customer types actively searching for solutions like yours who may not see themselves reflected in your messaging.`,
                `That means you may be losing qualified leads before they ever call or fill out a form — not because your service is wrong, but because the right message isn't reaching the right people.`,
                `We identified the customer groups most likely to produce new business for you, and ranked them by opportunity size.`,
                `We also built one free sample page to show exactly how this can be fixed — so you can see the difference before you commit to anything.`,
              ].map((text, i) => (
                <div key={i} style={{ display: "flex", gap: "16px", alignItems: "flex-start" }}>
                  <div style={{
                    width: "28px", height: "28px", borderRadius: "50%", flexShrink: 0,
                    background: "rgba(249,115,22,0.1)", border: "1px solid rgba(249,115,22,0.2)",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    fontSize: "12px", fontWeight: 800, color: "#F97316",
                    marginTop: "1px",
                  }}>
                    {i + 1}
                  </div>
                  <p style={{ fontSize: "16px", color: "#374151", lineHeight: 1.7, margin: 0 }}>
                    {text}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── SECTION 3: TOP MISSED OPPORTUNITIES ── */}
      <section style={{ background: "#111827", padding: "80px 24px" }}>
        <div style={{ maxWidth: "900px", margin: "0 auto" }}>
          <div style={{
            fontSize: "11px", fontWeight: 700, letterSpacing: "0.16em",
            textTransform: "uppercase", color: "#F97316", marginBottom: "16px",
          }}>
            — YOUR MISSED OPPORTUNITIES —
          </div>
          <h2 style={{
            fontWeight: 800, fontSize: "clamp(28px, 4vw, 44px)",
            color: "white", lineHeight: 1.2, letterSpacing: "-0.025em",
            margin: "0 0 12px",
          }}>
            Your Best Missed Customer Opportunities
          </h2>
          <p style={{ fontSize: "17px", color: "rgba(255,255,255,0.5)", margin: "0 0 48px", lineHeight: 1.6 }}>
            These are the customer groups most likely to bring you new business — and most likely to be slipping through the cracks right now.
          </p>

          <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
            {visibleOpps.map((aud, i) => {
              const cfg = PRIORITY_CONFIG[aud.urgency] || PRIORITY_CONFIG.medium;
              return (
                <div key={i} style={{
                  background: "rgba(255,255,255,0.03)",
                  border: i === 0 ? "1px solid rgba(249,115,22,0.3)" : "1px solid rgba(255,255,255,0.07)",
                  borderRadius: "20px", padding: "28px 32px",
                  position: "relative", overflow: "hidden",
                }}>
                  {i === 0 && (
                    <div style={{
                      position: "absolute", top: 0, left: 0, right: 0, height: "3px",
                      background: "linear-gradient(90deg, #F97316, #fb923c)",
                    }} />
                  )}
                  <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: "16px", marginBottom: "16px", flexWrap: "wrap" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                      <div style={{
                        width: "36px", height: "36px", borderRadius: "10px",
                        background: "rgba(249,115,22,0.1)", border: "1px solid rgba(249,115,22,0.2)",
                        display: "flex", alignItems: "center", justifyContent: "center",
                        fontSize: "14px", fontWeight: 800, color: "#F97316",
                      }}>
                        {String(i + 1).padStart(2, "0")}
                      </div>
                      <div>
                        <div style={{ fontWeight: 800, fontSize: "18px", color: "white" }}>{aud.name}</div>
                        {i === 0 && (
                          <div style={{ fontSize: "11px", fontWeight: 700, color: "#F97316", textTransform: "uppercase", letterSpacing: "0.08em", marginTop: "2px" }}>
                            ★ Top Recommended — Free Page Built
                          </div>
                        )}
                      </div>
                    </div>
                    <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                      <div style={{
                        background: cfg.bg, border: `1px solid ${cfg.color}40`,
                        borderRadius: "8px", padding: "4px 12px",
                        fontSize: "12px", fontWeight: 700, color: cfg.color,
                      }}>
                        {cfg.label}
                      </div>
                      <div style={{
                        background: "rgba(34,197,94,0.1)", border: "1px solid rgba(34,197,94,0.2)",
                        borderRadius: "8px", padding: "4px 12px",
                        fontSize: "13px", fontWeight: 700, color: "#22C55E",
                      }}>
                        {aud.estimatedValue}
                      </div>
                    </div>
                  </div>

                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
                    <div>
                      <div style={{ fontSize: "11px", fontWeight: 700, color: "rgba(255,255,255,0.35)", textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: "6px" }}>
                        Why They Matter
                      </div>
                      <p style={{ fontSize: "14px", color: "rgba(255,255,255,0.65)", lineHeight: 1.6, margin: 0 }}>
                        {aud.description}
                      </p>
                    </div>
                    <div>
                      <div style={{ fontSize: "11px", fontWeight: 700, color: "rgba(255,255,255,0.35)", textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: "6px" }}>
                        The Opportunity
                      </div>
                      <p style={{ fontSize: "14px", color: "rgba(255,255,255,0.65)", lineHeight: 1.6, margin: 0 }}>
                        {aud.opportunity}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Show more / less toggle */}
          {allOpps.length > 3 && (
            <button
              onClick={() => setShowAllOpps(!showAllOpps)}
              style={{
                marginTop: "24px", width: "100%",
                padding: "14px",
                background: "rgba(255,255,255,0.04)",
                border: "1px solid rgba(255,255,255,0.1)",
                borderRadius: "12px", cursor: "pointer",
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontWeight: 600, fontSize: "14px", color: "rgba(255,255,255,0.6)",
                display: "flex", alignItems: "center", justifyContent: "center", gap: "8px",
              }}
            >
              {showAllOpps
                ? <><ChevronUp size={16} /> Show Top 3 Only</>
                : <><ChevronDown size={16} /> View All {allOpps.length} Opportunities</>
              }
            </button>
          )}
        </div>
      </section>

      {/* ── SECTION 4: QUICK WINS ── */}
      <section style={{ background: "#F9FAFB", padding: "80px 24px" }}>
        <div style={{ maxWidth: "900px", margin: "0 auto" }}>
          <div style={{
            fontSize: "11px", fontWeight: 700, letterSpacing: "0.16em",
            textTransform: "uppercase", color: "#F97316", marginBottom: "16px",
          }}>
            — QUICK WINS —
          </div>
          <h2 style={{
            fontWeight: 800, fontSize: "clamp(28px, 4vw, 44px)",
            color: "#111827", lineHeight: 1.2, letterSpacing: "-0.025em",
            margin: "0 0 12px",
          }}>
            Quick Wins You Can Improve Right Away
          </h2>
          <p style={{ fontSize: "17px", color: "#6B7280", margin: "0 0 48px", lineHeight: 1.6 }}>
            These are the fastest ways to start converting more of the traffic you already have.
          </p>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: "16px" }}>
            {(scanResult.missedOpportunities && scanResult.missedOpportunities.length > 0
              ? scanResult.missedOpportunities.slice(0, 5)
              : [
                  "Add audience-specific headlines to your homepage",
                  "Create separate pages for each customer type",
                  "Add more trust signals and social proof",
                  "Improve your main call-to-action clarity",
                  "Add a lead capture form above the fold",
                ]
            ).map((win, i) => (
              <div key={i} style={{
                background: "white",
                border: "1px solid rgba(0,0,0,0.07)",
                borderRadius: "16px", padding: "22px",
                boxShadow: "0 2px 12px rgba(0,0,0,0.06)",
              }}>
                <div style={{
                  width: "36px", height: "36px", borderRadius: "10px",
                  background: "rgba(249,115,22,0.08)", border: "1px solid rgba(249,115,22,0.15)",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  marginBottom: "14px",
                }}>
                  <Target size={16} style={{ color: "#F97316" }} />
                </div>
                <p style={{ fontSize: "15px", color: "#374151", lineHeight: 1.6, margin: 0, fontWeight: 500 }}>
                  {win}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SECTION 5: FREE SAMPLE PAGE — THE STAR ── */}
      <section style={{
        background: "linear-gradient(160deg, #0d0d1f 0%, #0f1a2e 60%, #1a0a05 100%)",
        padding: "80px 24px",
        position: "relative", overflow: "hidden",
      }}>
        {/* Glow */}
        <div style={{
          position: "absolute", top: "50%", left: "50%", transform: "translate(-50%,-50%)",
          width: "600px", height: "400px",
          background: "radial-gradient(ellipse, rgba(249,115,22,0.12) 0%, transparent 70%)",
          pointerEvents: "none",
        }} />

        <div style={{ maxWidth: "900px", margin: "0 auto", position: "relative", textAlign: "center" }}>
          <div style={{
            display: "inline-flex", alignItems: "center", gap: "8px",
            background: "rgba(249,115,22,0.1)", border: "1px solid rgba(249,115,22,0.25)",
            borderRadius: "100px", padding: "6px 16px", marginBottom: "24px",
          }}>
            <Star size={13} style={{ color: "#F97316" }} fill="#F97316" />
            <span style={{ fontSize: "13px", fontWeight: 600, color: "#F97316" }}>We Already Built This for You</span>
          </div>

          <h2 style={{
            fontWeight: 800, fontSize: "clamp(32px, 5vw, 52px)",
            color: "white", lineHeight: 1.15, letterSpacing: "-0.025em",
            margin: "0 0 20px",
          }}>
            We Already Built<br />
            <span style={{
              background: "linear-gradient(135deg, #F97316, #fb923c)",
              WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}>One Page for You</span>
          </h2>

          <p style={{
            fontSize: "18px", color: "rgba(255,255,255,0.6)",
            lineHeight: 1.7, margin: "0 auto 40px", maxWidth: "560px",
          }}>
            To make this real, we created one audience-specific sample page that shows how your business could speak directly to one high-value customer type.
          </p>

          {/* Page preview card */}
          <div style={{
            background: "rgba(255,255,255,0.04)",
            border: "1px solid rgba(249,115,22,0.3)",
            borderRadius: "24px", padding: "36px",
            marginBottom: "36px",
            boxShadow: "0 20px 60px rgba(0,0,0,0.5), 0 0 0 1px rgba(249,115,22,0.1)",
          }}>
            {/* Browser chrome mockup */}
            <div style={{
              background: "rgba(255,255,255,0.06)", borderRadius: "12px",
              padding: "12px 16px", marginBottom: "20px",
              display: "flex", alignItems: "center", gap: "10px",
            }}>
              <div style={{ display: "flex", gap: "6px" }}>
                {["#EF4444", "#F59E0B", "#22C55E"].map((c, i) => (
                  <div key={i} style={{ width: "10px", height: "10px", borderRadius: "50%", background: c, opacity: 0.7 }} />
                ))}
              </div>
              <div style={{
                flex: 1, background: "rgba(255,255,255,0.08)", borderRadius: "6px",
                padding: "5px 12px", fontSize: "12px", color: "rgba(255,255,255,0.4)",
                textAlign: "left",
              }}>
                betterbusinesspartnersllc.com/hub/{order?.businessSlug || "your-business"}/{firstAudience?.slug || "top-audience"}
              </div>
            </div>

            {/* Page content preview */}
            <div style={{
              background: "rgba(0,0,0,0.3)", borderRadius: "12px",
              padding: "28px 24px", textAlign: "left",
            }}>
              <div style={{ fontSize: "11px", fontWeight: 700, color: "#F97316", textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: "10px" }}>
                Built for: {firstAudience?.name || "Your Top Audience"}
              </div>
              <div style={{ fontWeight: 800, fontSize: "22px", color: "white", marginBottom: "10px", lineHeight: 1.3 }}>
                Audience-specific headline that speaks directly to their pain and outcome
              </div>
              <p style={{ fontSize: "14px", color: "rgba(255,255,255,0.5)", margin: "0 0 20px", lineHeight: 1.6 }}>
                {firstAudience?.description || "A premium landing page built specifically for this customer type — with their language, their pain points, and their desired outcome."}
              </p>
              <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
                {["Pain-point hero", "Trust section", "How it works", "Lead capture", "ROI framing"].map((chip, i) => (
                  <span key={i} style={{
                    background: "rgba(249,115,22,0.1)", border: "1px solid rgba(249,115,22,0.2)",
                    borderRadius: "6px", padding: "4px 10px",
                    fontSize: "11px", fontWeight: 600, color: "#F97316",
                  }}>{chip}</span>
                ))}
              </div>
            </div>
          </div>

          <div style={{ display: "flex", gap: "14px", justifyContent: "center", flexWrap: "wrap" }}>
            <button
              onClick={() => navigate(`/hub-demo/preview/${orderId}`)}
              style={{
                padding: "18px 40px",
                background: "linear-gradient(135deg, #F97316, #ea580c)",
                border: "none", borderRadius: "12px", cursor: "pointer",
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontWeight: 800, fontSize: "17px", color: "white",
                display: "flex", alignItems: "center", gap: "10px",
                boxShadow: "0 8px 35px rgba(249,115,22,0.5)",
              }}
            >
              View My Free Page <ArrowRight size={18} />
            </button>
            <button
              onClick={() => navigate(`/hub-demo/checkout/${orderId}`)}
              style={{
                padding: "18px 40px",
                background: "rgba(255,255,255,0.08)",
                border: "1px solid rgba(255,255,255,0.2)",
                borderRadius: "12px", cursor: "pointer",
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontWeight: 700, fontSize: "17px", color: "white",
                display: "flex", alignItems: "center", gap: "10px",
              }}
            >
              Activate All My Pages
            </button>
          </div>
        </div>
      </section>

      {/* ── SECTION 6: WHY THIS MATTERS ── */}
      <section style={{ background: "white", padding: "80px 24px" }}>
        <div style={{ maxWidth: "900px", margin: "0 auto" }}>
          <div style={{
            fontSize: "11px", fontWeight: 700, letterSpacing: "0.16em",
            textTransform: "uppercase", color: "#F97316", marginBottom: "16px",
          }}>
            — WHY IT MATTERS —
          </div>
          <h2 style={{
            fontWeight: 800, fontSize: "clamp(28px, 4vw, 44px)",
            color: "#111827", lineHeight: 1.2, letterSpacing: "-0.025em",
            margin: "0 0 48px",
          }}>
            Why Audience-Specific Pages Matter
          </h2>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "20px" }}>
            {[
              { icon: <Target size={22} />, color: "#F97316", title: "Better Message-to-Market Fit", desc: "Each customer type sees messaging written specifically for them — not generic copy that speaks to everyone and resonates with no one." },
              { icon: <TrendingUp size={22} />, color: "#22C55E", title: "More Leads from the Same Traffic", desc: "When the right person lands on a page built for them, they're far more likely to call, fill out a form, or take the next step." },
              { icon: <Globe size={22} />, color: "#3B82F6", title: "Stronger SEO Presence", desc: "More pages targeting specific audiences means more ways for people to find you through search — without spending more on ads." },
              { icon: <DollarSign size={22} />, color: "#8B5CF6", title: "Better Fit for Paid Campaigns", desc: "Audience-specific pages dramatically improve ad performance — lower cost per lead, higher conversion rate." },
              { icon: <Users size={22} />, color: "#F59E0B", title: "Reach New Customer Types", desc: "You may be excellent at serving multiple types of customers — but if your website only speaks to one, the others will never know." },
              { icon: <CheckCircle size={22} />, color: "#EF4444", title: "More Lead Capture Opportunities", desc: "Each page can have its own offer, form, and CTA — giving you multiple ways to capture interest across different buyer types." },
            ].map((item, i) => (
              <div key={i} style={{
                background: "#F9FAFB", border: "1px solid rgba(0,0,0,0.07)",
                borderRadius: "18px", padding: "26px",
              }}>
                <div style={{
                  width: "44px", height: "44px", borderRadius: "12px",
                  background: `${item.color}15`, border: `1px solid ${item.color}30`,
                  display: "flex", alignItems: "center", justifyContent: "center",
                  color: item.color, marginBottom: "16px",
                }}>
                  {item.icon}
                </div>
                <div style={{ fontWeight: 700, fontSize: "16px", color: "#111827", marginBottom: "8px" }}>
                  {item.title}
                </div>
                <p style={{ fontSize: "14px", color: "#6B7280", lineHeight: 1.6, margin: 0 }}>
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SECTION 7: ACTIVATE THE FULL HUB ── */}
      <section style={{
        background: "linear-gradient(135deg, #0f1a2e 0%, #1a0a05 100%)",
        padding: "80px 24px",
        position: "relative", overflow: "hidden",
      }}>
        <div style={{
          position: "absolute", inset: 0,
          background: "radial-gradient(ellipse at center, rgba(249,115,22,0.08) 0%, transparent 70%)",
          pointerEvents: "none",
        }} />

        <div style={{ maxWidth: "800px", margin: "0 auto", position: "relative", textAlign: "center" }}>
          <div style={{
            display: "inline-flex", alignItems: "center", gap: "8px",
            background: "rgba(249,115,22,0.1)", border: "1px solid rgba(249,115,22,0.25)",
            borderRadius: "100px", padding: "6px 16px", marginBottom: "24px",
          }}>
            <Zap size={13} style={{ color: "#F97316" }} fill="#F97316" />
            <span style={{ fontSize: "13px", fontWeight: 600, color: "#F97316" }}>Ready to Activate</span>
          </div>

          <h2 style={{
            fontWeight: 800, fontSize: "clamp(32px, 5vw, 52px)",
            color: "white", lineHeight: 1.15, letterSpacing: "-0.025em",
            margin: "0 0 20px",
          }}>
            Turn One Free Sample Into a<br />
            <span style={{
              background: "linear-gradient(135deg, #F97316, #fb923c)",
              WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}>Full Revenue Page System</span>
          </h2>

          <p style={{
            fontSize: "18px", color: "rgba(255,255,255,0.6)",
            lineHeight: 1.7, margin: "0 auto 48px", maxWidth: "560px",
          }}>
            Activate the full page hub to launch all of your audience-specific pages — each designed to attract, explain, and convert a different type of customer.
          </p>

          {/* What's included */}
          <div style={{
            background: "rgba(255,255,255,0.04)",
            border: "1px solid rgba(255,255,255,0.1)",
            borderRadius: "20px", padding: "32px",
            marginBottom: "36px", textAlign: "left",
          }}>
            <div style={{ fontWeight: 700, fontSize: "16px", color: "white", marginBottom: "20px" }}>
              What's included when you activate:
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
              {[
                `${scanResult.estimatedPageCount || 18} audience-specific pages`,
                "Professionally written and designed",
                "Hosted and deployed for you",
                "Built around your exact business",
                "Strong CTA structure on every page",
                "Optional AI tools and add-ons",
                "Expert review and approval",
                "Customer dashboard access",
              ].map((item, i) => (
                <div key={i} style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                  <CheckCircle size={14} style={{ color: "#22C55E", flexShrink: 0 }} />
                  <span style={{ fontSize: "14px", color: "rgba(255,255,255,0.7)" }}>{item}</span>
                </div>
              ))}
            </div>
          </div>

          <button
            onClick={() => navigate(`/hub-demo/checkout/${orderId}`)}
            style={{
              padding: "20px 56px",
              background: "linear-gradient(135deg, #F97316, #ea580c)",
              border: "none", borderRadius: "14px", cursor: "pointer",
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              fontWeight: 800, fontSize: "18px", color: "white",
              display: "inline-flex", alignItems: "center", gap: "12px",
              boxShadow: "0 8px 40px rgba(249,115,22,0.5), 0 1px 0 rgba(255,255,255,0.15) inset",
            }}
          >
            Activate My Revenue Page Hub <ArrowRight size={20} />
          </button>

          <div style={{ marginTop: "16px", fontSize: "13px", color: "rgba(255,255,255,0.35)" }}>
            $995 setup · $199/month · 30-day money-back guarantee
          </div>
        </div>
      </section>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap');
        @keyframes spin { to { transform: rotate(360deg); } }
        @keyframes pulse { 0%,100% { opacity:1; } 50% { opacity:0.4; } }
        @media (max-width: 640px) {
          .opp-grid { grid-template-columns: 1fr !important; }
          .benefit-grid { grid-template-columns: 1fr 1fr !important; }
        }
      `}</style>
    </div>
  );
}
