/**
 * Step 5: Hub Demo — Payment Confirmation Page
 * Shows progress tracker after Stripe payment
 */
import { useRoute, useLocation } from "wouter";
import { trpc } from "@/lib/trpc";
import { CheckCircle, Clock, Zap, ArrowRight, Loader2 } from "lucide-react";

const STEPS = [
  { key: "paid", label: "Payment Received", desc: "Your payment has been confirmed" },
  { key: "scanning", label: "Website Scan Completed", desc: "We've analyzed your site and identified all missed audiences" },
  { key: "audiences_identified", label: "Audiences Identified", desc: "Found your top customer segments" },
  { key: "page1_generating", label: "First Hook Page Created", desc: "Your #1 audience landing page is built and ready for review" },
  { key: "generating", label: "Remaining Pages Generating", desc: "All 18 audience pages are being created" },
  { key: "pending_review", label: "Pending Expert Review", desc: "Our team is reviewing your pages for quality" },
  { key: "approved", label: "Ready for You", desc: "Your hub is approved and live" },
];

const STATUS_ORDER = ["paid", "scanning", "audiences_identified", "page1_generating", "generating", "pending_review", "approved", "live"];

function getStepStatus(stepKey: string, currentStatus: string): "done" | "active" | "pending" {
  const stepIdx = STATUS_ORDER.indexOf(stepKey);
  const currentIdx = STATUS_ORDER.indexOf(currentStatus);
  if (stepIdx < currentIdx) return "done";
  if (stepIdx === currentIdx) return "active";
  return "pending";
}

export default function HubConfirmation() {
  const [, params] = useRoute("/hub-demo/confirmation/:orderId");
  const [, navigate] = useLocation();
  const orderId = parseInt(params?.orderId || "0");

  const { data: order } = trpc.hub.getOrder.useQuery(
    { orderId },
    {
      enabled: !!orderId,
      refetchInterval: (query) => {
        const status = (query.state.data as { progressStatus?: string } | undefined)?.progressStatus;
        if (status === "live" || status === "approved") return false;
        return 3000;
      },
    }
  );

  const progressStatus = order?.progressStatus || "paid";
  const isLive = progressStatus === "live" || progressStatus === "approved";

  return (
    <div style={{ background: "#080810", minHeight: "100vh", fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
      {/* Navbar */}
      <nav style={{
        position: "sticky", top: 0, zIndex: 100,
        background: "rgba(8,8,16,0.97)", backdropFilter: "blur(12px)",
        borderBottom: "1px solid rgba(255,255,255,0.06)",
        padding: "0 24px", height: "64px",
        display: "flex", alignItems: "center", justifyContent: "space-between",
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <div style={{ width: "32px", height: "32px", borderRadius: "8px", background: "linear-gradient(135deg, #F97316, #ea580c)", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <Zap size={16} color="white" fill="white" />
          </div>
          <span style={{ fontWeight: 800, fontSize: "16px", color: "white" }}>Better Business Partners</span>
        </div>
        <span style={{ fontSize: "13px", color: "rgba(255,255,255,0.4)" }}>Step 5 of 5 — Confirmation</span>
      </nav>

      <div style={{ maxWidth: "680px", margin: "0 auto", padding: "60px 24px 80px" }}>
        {/* Success header */}
        <div style={{ textAlign: "center", marginBottom: "48px" }}>
          <div style={{
            width: "72px", height: "72px", borderRadius: "50%",
            background: "rgba(34,197,94,0.15)", border: "2px solid rgba(34,197,94,0.3)",
            display: "flex", alignItems: "center", justifyContent: "center",
            margin: "0 auto 24px",
          }}>
            <CheckCircle size={32} style={{ color: "#22C55E" }} />
          </div>
          <h1 style={{ fontWeight: 800, fontSize: "clamp(28px, 4vw, 40px)", color: "white", margin: "0 0 12px", lineHeight: 1.2 }}>
            Payment Confirmed!
          </h1>
          <p style={{ fontSize: "17px", color: "rgba(255,255,255,0.55)", margin: "0 0 8px", lineHeight: 1.6 }}>
            Your AI Audience Hub is being generated for <strong style={{ color: "white" }}>{order?.businessName || "your business"}</strong>.
          </p>
          <p style={{ fontSize: "14px", color: "rgba(255,255,255,0.35)" }}>
            Confirmation sent to <strong style={{ color: "rgba(255,255,255,0.5)" }}>{order?.email}</strong>
          </p>
        </div>

        {/* Progress Tracker */}
        <div style={{
          background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.07)",
          borderRadius: "20px", padding: "32px", marginBottom: "32px",
        }}>
          <h2 style={{ fontWeight: 700, fontSize: "16px", color: "white", margin: "0 0 24px" }}>
            Hub Generation Progress
          </h2>
          <div style={{ display: "flex", flexDirection: "column", gap: "0" }}>
            {STEPS.map((step, i) => {
              const status = getStepStatus(step.key, progressStatus);
              return (
                <div key={step.key} style={{ display: "flex", gap: "16px", alignItems: "flex-start" }}>
                  {/* Icon + line */}
                  <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
                    <div style={{
                      width: "32px", height: "32px", borderRadius: "50%", flexShrink: 0,
                      background: status === "done" ? "rgba(34,197,94,0.2)" :
                                  status === "active" ? "rgba(249,115,22,0.2)" :
                                  "rgba(255,255,255,0.05)",
                      border: status === "done" ? "2px solid rgba(34,197,94,0.5)" :
                              status === "active" ? "2px solid rgba(249,115,22,0.5)" :
                              "2px solid rgba(255,255,255,0.08)",
                      display: "flex", alignItems: "center", justifyContent: "center",
                    }}>
                      {status === "done" ? (
                        <CheckCircle size={14} style={{ color: "#22C55E" }} />
                      ) : status === "active" ? (
                        <Loader2 size={14} style={{ color: "#F97316", animation: "spin 1s linear infinite" }} />
                      ) : (
                        <Clock size={14} style={{ color: "rgba(255,255,255,0.2)" }} />
                      )}
                    </div>
                    {i < STEPS.length - 1 && (
                      <div style={{
                        width: "2px", height: "24px",
                        background: status === "done" ? "rgba(34,197,94,0.3)" : "rgba(255,255,255,0.06)",
                        margin: "4px 0",
                      }} />
                    )}
                  </div>
                  {/* Content */}
                  <div style={{ paddingBottom: i < STEPS.length - 1 ? "20px" : "0" }}>
                    <div style={{
                      fontWeight: 700, fontSize: "14px",
                      color: status === "done" ? "#22C55E" :
                             status === "active" ? "#F97316" :
                             "rgba(255,255,255,0.3)",
                      marginBottom: "3px",
                    }}>{step.label}</div>
                    <div style={{ fontSize: "12px", color: status === "pending" ? "rgba(255,255,255,0.2)" : "rgba(255,255,255,0.45)", lineHeight: 1.4 }}>
                      {step.desc}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* What happens next */}
        <div style={{
          background: "rgba(249,115,22,0.06)", border: "1px solid rgba(249,115,22,0.15)",
          borderRadius: "16px", padding: "24px", marginBottom: "24px",
        }}>
          <h3 style={{ fontWeight: 700, fontSize: "15px", color: "white", margin: "0 0 12px" }}>What Happens Next</h3>
          <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
            {[
              "Our AI is scanning your website and identifying all missed audiences",
              "We'll build your first hook page and send it to our expert team for review",
              "Once approved, we'll generate all remaining audience pages",
              "You'll receive an email when your full hub is ready to review",
              "After your approval, your hub goes live at betterbusinesspartnersllc.com/hub/" + (order?.businessSlug || "[your-business]"),
            ].map((item, i) => (
              <div key={i} style={{ display: "flex", gap: "10px", alignItems: "flex-start" }}>
                <div style={{ width: "20px", height: "20px", borderRadius: "50%", background: "rgba(249,115,22,0.15)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, fontSize: "11px", fontWeight: 700, color: "#F97316" }}>{i + 1}</div>
                <span style={{ fontSize: "13px", color: "rgba(255,255,255,0.55)", lineHeight: 1.5 }}>{item}</span>
              </div>
            ))}
          </div>
        </div>

        {/* CTA Buttons */}
        <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
          <button
            onClick={() => navigate(`/hub-demo/portal/${orderId}`)}
            style={{
              flex: 1, padding: "14px 24px",
              background: "linear-gradient(135deg, #F97316, #ea580c)",
              border: "none", borderRadius: "12px", cursor: "pointer",
              fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: "15px", color: "white",
              display: "flex", alignItems: "center", justifyContent: "center", gap: "8px",
            }}
          >
            View My Dashboard <ArrowRight size={16} />
          </button>
          {isLive && (
            <button
              onClick={() => navigate(`/hub/${order?.businessSlug}`)}
              style={{
                flex: 1, padding: "14px 24px",
                background: "rgba(34,197,94,0.15)", border: "1px solid rgba(34,197,94,0.3)",
                borderRadius: "12px", cursor: "pointer",
                fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: "15px", color: "#22C55E",
                display: "flex", alignItems: "center", justifyContent: "center", gap: "8px",
              }}
            >
              View My Live Hub <ArrowRight size={16} />
            </button>
          )}
        </div>
      </div>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap');
        @keyframes spin { to { transform: rotate(360deg); } }
      `}</style>
    </div>
  );
}
