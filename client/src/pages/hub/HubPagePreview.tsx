/**
 * Step 3: Hub Demo — First Hook Page Preview
 * Shows the AI-generated brand-matched landing page for the first audience
 * with a strong CTA to unlock the full hub
 */
import { useRoute, useLocation } from "wouter";
import { trpc } from "@/lib/trpc";
import { ArrowRight, Zap, ExternalLink, Loader2, Lock, CheckCircle, Users } from "lucide-react";

export default function HubPagePreview() {
  const [, params] = useRoute("/hub-demo/preview/:orderId");
  const [, navigate] = useLocation();
  const orderId = parseInt(params?.orderId || "0");

  const { data: order } = trpc.hub.getOrder.useQuery({ orderId }, { enabled: !!orderId });
  const { data: pages, isLoading: pagesLoading } = trpc.hub.getPages.useQuery(
    { orderId },
    {
      enabled: !!orderId,
      refetchInterval: (query) => {
        const pages = query.state.data as Array<{ status: string }> | undefined;
        const hasPage = pages && pages.length > 0 && pages[0].status !== "generating";
        return hasPage ? false : 3000;
      },
    }
  );

  const page1 = pages?.[0];
  const isGenerating = !page1 || page1.status === "generating";

  const scanResult: {
    audiences?: Array<{ name: string; slug: string; description: string }>;
    recommendedFirstAudience?: string;
    estimatedPageCount?: number;
  } = order?.scanResultJson ? JSON.parse(order.scanResultJson) : {};

  const audiences = scanResult.audiences || [];
  const otherAudiences = audiences.filter(a => a.slug !== scanResult.recommendedFirstAudience).slice(0, 5);

  return (
    <div style={{ background: "#080810", minHeight: "100vh", fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
      {/* Top Banner */}
      <div style={{
        background: "linear-gradient(135deg, rgba(249,115,22,0.95), rgba(234,88,12,0.95))",
        padding: "12px 24px",
        display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: "12px",
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <CheckCircle size={16} color="white" />
          <span style={{ fontWeight: 700, fontSize: "14px", color: "white" }}>
            Free Sample Page — {order?.businessName || "Your Business"} · {page1?.audienceName || "Top Audience"}
          </span>
        </div>
        <button
          onClick={() => navigate(`/hub-demo/checkout/${orderId}`)}
          style={{
            padding: "8px 20px", background: "white", border: "none", borderRadius: "8px",
            cursor: "pointer", fontFamily: "'Plus Jakarta Sans', sans-serif",
            fontWeight: 800, fontSize: "13px", color: "#ea580c",
            display: "flex", alignItems: "center", gap: "6px",
          }}
        >
          Unlock All 18 Pages <ArrowRight size={14} />
        </button>
      </div>

      {/* Sticky Navbar */}
      <nav style={{
        position: "sticky", top: 0, zIndex: 100,
        background: "rgba(8,8,16,0.97)", backdropFilter: "blur(12px)",
        borderBottom: "1px solid rgba(255,255,255,0.06)",
        padding: "0 24px", height: "60px",
        display: "flex", alignItems: "center", justifyContent: "space-between",
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <div style={{ width: "28px", height: "28px", borderRadius: "7px", background: "linear-gradient(135deg, #F97316, #ea580c)", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <Zap size={14} color="white" fill="white" />
          </div>
          <span style={{ fontWeight: 800, fontSize: "15px", color: "white" }}>Better Business Partners</span>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
          <span style={{ fontSize: "13px", color: "rgba(255,255,255,0.4)" }}>Step 3 of 5</span>
          <button
            onClick={() => navigate(`/hub-demo/checkout/${orderId}`)}
            style={{
              padding: "8px 20px", background: "linear-gradient(135deg, #F97316, #ea580c)",
              border: "none", borderRadius: "8px", cursor: "pointer",
              fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: "13px", color: "white",
              display: "flex", alignItems: "center", gap: "6px",
            }}
          >
            Unlock Full Hub <ArrowRight size={14} />
          </button>
        </div>
      </nav>

      {isGenerating ? (
        <div style={{ display: "flex", alignItems: "center", justifyContent: "center", minHeight: "60vh" }}>
          <div style={{ textAlign: "center", padding: "40px 24px" }}>
            <div style={{ position: "relative", width: "72px", height: "72px", margin: "0 auto 24px" }}>
              <div style={{ width: "72px", height: "72px", borderRadius: "50%", border: "3px solid rgba(249,115,22,0.2)", borderTop: "3px solid #F97316", animation: "spin 1s linear infinite" }} />
              <Zap size={24} style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%,-50%)", color: "#F97316" }} />
            </div>
            <h2 style={{ fontWeight: 800, fontSize: "22px", color: "white", margin: "0 0 10px" }}>Building Your Hook Page...</h2>
            <p style={{ fontSize: "14px", color: "rgba(255,255,255,0.5)", margin: 0 }}>
              Our AI is writing copy, designing the layout, and matching your brand. This takes 30–60 seconds.
            </p>
          </div>
        </div>
      ) : (
        <div style={{ display: "grid", gridTemplateColumns: "1fr 340px", gap: "0", minHeight: "calc(100vh - 120px)" }}>
          {/* Page Preview */}
          <div style={{ borderRight: "1px solid rgba(255,255,255,0.06)", position: "relative" }}>
            {page1?.pageHtml ? (
              <iframe
                srcDoc={page1.pageHtml}
                style={{ width: "100%", height: "100%", minHeight: "calc(100vh - 120px)", border: "none" }}
                title="Sample Landing Page"
              />
            ) : (
              <div style={{ display: "flex", alignItems: "center", justifyContent: "center", height: "100%", color: "rgba(255,255,255,0.3)" }}>
                <Loader2 size={32} style={{ animation: "spin 1s linear infinite" }} />
              </div>
            )}
          </div>

          {/* Right Sidebar */}
          <div style={{ padding: "28px 24px", overflowY: "auto", maxHeight: "calc(100vh - 120px)", position: "sticky", top: "120px" }}>
            {/* Page info */}
            <div style={{ marginBottom: "24px" }}>
              <div style={{
                background: "rgba(249,115,22,0.1)", border: "1px solid rgba(249,115,22,0.2)",
                borderRadius: "10px", padding: "14px 16px", marginBottom: "16px",
              }}>
                <div style={{ fontSize: "11px", fontWeight: 700, color: "#F97316", textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: "6px" }}>★ Your Free Hook Page</div>
                <div style={{ fontWeight: 700, fontSize: "16px", color: "white" }}>{page1?.audienceName}</div>
                <div style={{ fontSize: "13px", color: "rgba(255,255,255,0.5)", marginTop: "4px" }}>Brand-matched · Long-form · Conversion-optimized</div>
              </div>

              <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                {["Audience-specific headline", "Pain point section", "Value proposition", "ROI calculator", "Testimonials", "Lead capture CTA"].map((item, i) => (
                  <div key={i} style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                    <CheckCircle size={13} style={{ color: "#22C55E", flexShrink: 0 }} />
                    <span style={{ fontSize: "13px", color: "rgba(255,255,255,0.6)" }}>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Locked pages */}
            <div style={{ marginBottom: "24px" }}>
              <div style={{ fontSize: "12px", fontWeight: 700, color: "rgba(255,255,255,0.4)", textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: "12px" }}>
                {audiences.length - 1} More Pages Locked
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                {otherAudiences.map((aud, i) => (
                  <div key={i} style={{
                    background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.06)",
                    borderRadius: "10px", padding: "12px 14px",
                    display: "flex", alignItems: "center", justifyContent: "space-between",
                    opacity: 0.6,
                  }}>
                    <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                      <Users size={13} style={{ color: "rgba(255,255,255,0.3)" }} />
                      <span style={{ fontSize: "13px", color: "rgba(255,255,255,0.5)" }}>{aud.name}</span>
                    </div>
                    <Lock size={12} style={{ color: "rgba(255,255,255,0.2)" }} />
                  </div>
                ))}
                {audiences.length > 6 && (
                  <div style={{ fontSize: "12px", color: "rgba(255,255,255,0.3)", textAlign: "center", padding: "8px" }}>
                    + {audiences.length - 6} more audiences...
                  </div>
                )}
              </div>
            </div>

            {/* CTA */}
            <div style={{
              background: "linear-gradient(135deg, rgba(249,115,22,0.12), rgba(139,92,246,0.08))",
              border: "1px solid rgba(249,115,22,0.25)",
              borderRadius: "14px", padding: "20px",
            }}>
              <div style={{ fontWeight: 800, fontSize: "16px", color: "white", marginBottom: "8px" }}>
                Unlock Your Full Hub
              </div>
              <p style={{ fontSize: "13px", color: "rgba(255,255,255,0.55)", margin: "0 0 16px", lineHeight: 1.5 }}>
                Get all {scanResult.estimatedPageCount || 18} audience landing pages, hosted and reviewed by our team.
              </p>
              <div style={{ display: "flex", flexDirection: "column", gap: "6px", marginBottom: "16px" }}>
                {[
                  `${scanResult.estimatedPageCount || 18} brand-matched pages`,
                  "Hosted on betterbusinesspartnersllc.com",
                  "Expert review & approval",
                  "Customer dashboard access",
                ].map((item, i) => (
                  <div key={i} style={{ display: "flex", alignItems: "center", gap: "7px" }}>
                    <CheckCircle size={12} style={{ color: "#F97316", flexShrink: 0 }} />
                    <span style={{ fontSize: "12px", color: "rgba(255,255,255,0.6)" }}>{item}</span>
                  </div>
                ))}
              </div>
              <button
                onClick={() => navigate(`/hub-demo/checkout/${orderId}`)}
                style={{
                  width: "100%", padding: "14px",
                  background: "linear-gradient(135deg, #F97316, #ea580c)",
                  border: "none", borderRadius: "10px", cursor: "pointer",
                  fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 800, fontSize: "14px", color: "white",
                  display: "flex", alignItems: "center", justifyContent: "center", gap: "8px",
                  boxShadow: "0 4px 20px rgba(249,115,22,0.35)",
                }}
              >
                Unlock My Full Hub <ArrowRight size={15} />
              </button>
              <div style={{ textAlign: "center", marginTop: "10px", fontSize: "11px", color: "rgba(255,255,255,0.3)" }}>
                $995 setup + $199/mo · 30-day money-back guarantee
              </div>
            </div>
          </div>
        </div>
      )}

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap');
        @keyframes spin { to { transform: rotate(360deg); } }
      `}</style>
    </div>
  );
}
