/**
 * Step 4: Hub Demo — Checkout Page
 * Shows the full hub offering and initiates Stripe checkout
 */
import { useRoute, useLocation } from "wouter";
import { trpc } from "@/lib/trpc";
import { toast } from "sonner";
import { ArrowRight, Zap, CheckCircle, Star, Shield, Clock, Users, BarChart3, Globe, Lock } from "lucide-react";

const FEATURES = [
  { icon: <BarChart3 size={18} />, title: "18 Audience Landing Pages", desc: "One for every customer type your business should be targeting" },
  { icon: <Globe size={18} />, title: "Hosted on Our Domain", desc: "Live at betterbusinesspartnersllc.com/hub/[your-business]/" },
  { icon: <Star size={18} />, title: "Expert Review & Approval", desc: "Our team reviews every page before it goes live" },
  { icon: <Users size={18} />, title: "Customer Dashboard", desc: "Upload assets, request edits, track page status" },
  { icon: <Shield size={18} />, title: "Brand-Matched Design", desc: "Every page uses your exact colors, fonts, and logo" },
  { icon: <Clock size={18} />, title: "48-Hour Turnaround", desc: "From payment to approved hub in 2 business days" },
];

export default function HubCheckout() {
  const [, params] = useRoute("/hub-demo/checkout/:orderId");
  const [, navigate] = useLocation();
  const orderId = parseInt(params?.orderId || "0");

  const { data: order } = trpc.hub.getOrder.useQuery({ orderId }, { enabled: !!orderId });

  const createCheckout = trpc.hub.createCheckout.useMutation({
    onSuccess: (data) => {
      toast.success("Redirecting to secure checkout...");
      window.open(data.checkoutUrl, "_blank");
    },
    onError: (err) => {
      toast.error(err.message || "Could not start checkout");
    },
  });

  const scanResult: {
    audiences?: Array<{ name: string }>;
    estimatedPageCount?: number;
  } = order?.scanResultJson ? JSON.parse(order.scanResultJson) : {};

  const handleCheckout = () => {
    if (!orderId) return;
    createCheckout.mutate({ orderId });
  };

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
        <span style={{ fontSize: "13px", color: "rgba(255,255,255,0.4)" }}>Step 4 of 5 — Secure Checkout</span>
      </nav>

      <div style={{ maxWidth: "1000px", margin: "0 auto", padding: "60px 24px 80px" }}>
        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: "56px" }}>
          <div style={{
            display: "inline-flex", alignItems: "center", gap: "8px",
            background: "rgba(249,115,22,0.1)", border: "1px solid rgba(249,115,22,0.25)",
            borderRadius: "100px", padding: "6px 16px", marginBottom: "20px",
          }}>
            <Lock size={13} style={{ color: "#F97316" }} />
            <span style={{ fontSize: "13px", fontWeight: 600, color: "#F97316" }}>Secure Checkout · Stripe Test Mode</span>
          </div>
          <h1 style={{ fontWeight: 800, fontSize: "clamp(32px, 4vw, 52px)", color: "white", margin: "0 0 16px", lineHeight: 1.1 }}>
            Unlock Your Full<br />
            <span style={{ background: "linear-gradient(135deg, #F97316, #fb923c)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
              Audience Landing Page Hub
            </span>
          </h1>
          <p style={{ fontSize: "18px", color: "rgba(255,255,255,0.55)", maxWidth: "560px", margin: "0 auto", lineHeight: 1.6 }}>
            {scanResult.estimatedPageCount || 18} brand-matched landing pages for {order?.businessName || "your business"}, reviewed and hosted by our team.
          </p>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 400px", gap: "32px", alignItems: "start" }}>
          {/* Left: Features */}
          <div>
            <div style={{ marginBottom: "32px" }}>
              <h2 style={{ fontWeight: 800, fontSize: "20px", color: "white", margin: "0 0 20px" }}>What's Included</h2>
              <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
                {FEATURES.map((feat, i) => (
                  <div key={i} style={{ display: "flex", gap: "14px", alignItems: "flex-start" }}>
                    <div style={{
                      width: "40px", height: "40px", borderRadius: "10px", flexShrink: 0,
                      background: "rgba(249,115,22,0.12)", display: "flex", alignItems: "center", justifyContent: "center",
                      color: "#F97316",
                    }}>{feat.icon}</div>
                    <div>
                      <div style={{ fontWeight: 700, fontSize: "15px", color: "white", marginBottom: "3px" }}>{feat.title}</div>
                      <div style={{ fontSize: "13px", color: "rgba(255,255,255,0.5)", lineHeight: 1.5 }}>{feat.desc}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Audience list preview */}
            {scanResult.audiences && scanResult.audiences.length > 0 && (
              <div style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.07)", borderRadius: "16px", padding: "20px" }}>
                <div style={{ fontWeight: 700, fontSize: "14px", color: "white", marginBottom: "14px" }}>
                  Your {scanResult.audiences.length} Audience Pages
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "8px" }}>
                  {scanResult.audiences.slice(0, 10).map((aud, i) => (
                    <div key={i} style={{ display: "flex", alignItems: "center", gap: "7px" }}>
                      <CheckCircle size={12} style={{ color: "#22C55E", flexShrink: 0 }} />
                      <span style={{ fontSize: "12px", color: "rgba(255,255,255,0.55)" }}>{aud.name}</span>
                    </div>
                  ))}
                  {scanResult.audiences.length > 10 && (
                    <div style={{ fontSize: "12px", color: "rgba(255,255,255,0.3)", gridColumn: "1/-1" }}>
                      + {scanResult.audiences.length - 10} more...
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Right: Pricing Card */}
          <div style={{
            background: "rgba(255,255,255,0.04)", border: "1px solid rgba(249,115,22,0.2)",
            borderRadius: "20px", padding: "32px", position: "sticky", top: "80px",
          }}>
            {/* Pricing */}
            <div style={{ textAlign: "center", marginBottom: "28px" }}>
              <div style={{ fontSize: "13px", color: "rgba(255,255,255,0.4)", marginBottom: "8px" }}>Revenue Pages Hub — Starter</div>
              <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "center", gap: "4px", marginBottom: "4px" }}>
                <span style={{ fontWeight: 800, fontSize: "48px", color: "white", lineHeight: 1 }}>$995</span>
                <span style={{ fontSize: "15px", color: "rgba(255,255,255,0.4)", paddingBottom: "8px" }}>setup</span>
              </div>
              <div style={{ fontSize: "15px", color: "rgba(255,255,255,0.5)" }}>
                then <strong style={{ color: "white" }}>$199/month</strong> hosting
              </div>
            </div>

            {/* What you get summary */}
            <div style={{ display: "flex", flexDirection: "column", gap: "10px", marginBottom: "24px" }}>
              {[
                `${scanResult.estimatedPageCount || 18} audience landing pages`,
                "Brand-matched design",
                "Expert review & approval",
                "Hosted on our domain",
                "Customer dashboard",
                "30-day money-back guarantee",
              ].map((item, i) => (
                <div key={i} style={{ display: "flex", alignItems: "center", gap: "9px" }}>
                  <CheckCircle size={14} style={{ color: "#22C55E", flexShrink: 0 }} />
                  <span style={{ fontSize: "14px", color: "rgba(255,255,255,0.7)" }}>{item}</span>
                </div>
              ))}
            </div>

            {/* CTA Button */}
            <button
              onClick={handleCheckout}
              disabled={createCheckout.isPending}
              style={{
                width: "100%", padding: "16px",
                background: createCheckout.isPending ? "rgba(249,115,22,0.5)" : "linear-gradient(135deg, #F97316, #ea580c)",
                border: "none", borderRadius: "12px",
                cursor: createCheckout.isPending ? "not-allowed" : "pointer",
                fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 800, fontSize: "16px", color: "white",
                display: "flex", alignItems: "center", justifyContent: "center", gap: "10px",
                boxShadow: "0 6px 30px rgba(249,115,22,0.35)",
                marginBottom: "12px",
              }}
            >
              {createCheckout.isPending ? (
                <>
                  <div style={{ width: "18px", height: "18px", border: "2px solid rgba(255,255,255,0.3)", borderTop: "2px solid white", borderRadius: "50%", animation: "spin 0.8s linear infinite" }} />
                  Opening Checkout...
                </>
              ) : (
                <>
                  Unlock My Hub — $995 <ArrowRight size={18} />
                </>
              )}
            </button>

            <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "6px", marginBottom: "16px" }}>
              <Lock size={12} style={{ color: "rgba(255,255,255,0.3)" }} />
              <span style={{ fontSize: "12px", color: "rgba(255,255,255,0.3)" }}>Secured by Stripe · Test Mode</span>
            </div>

            {/* Test card hint */}
            <div style={{
              background: "rgba(34,197,94,0.08)", border: "1px solid rgba(34,197,94,0.15)",
              borderRadius: "10px", padding: "12px 14px",
            }}>
              <div style={{ fontSize: "11px", fontWeight: 700, color: "#22C55E", marginBottom: "4px" }}>TEST MODE — Use Test Card</div>
              <div style={{ fontSize: "12px", color: "rgba(255,255,255,0.5)", fontFamily: "monospace" }}>4242 4242 4242 4242</div>
              <div style={{ fontSize: "12px", color: "rgba(255,255,255,0.4)", marginTop: "2px" }}>Any future date · Any CVC · Any ZIP</div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap');
        @keyframes spin { to { transform: rotate(360deg); } }
      `}</style>
    </div>
  );
}
