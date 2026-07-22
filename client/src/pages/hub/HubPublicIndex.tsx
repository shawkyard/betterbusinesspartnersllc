/**
 * Step 9: Public Hub Index — /hub/[slug]
 * Shows all approved audience landing pages for a business
 */
import { useRoute, useLocation } from "wouter";
import { trpc } from "@/lib/trpc";
import { Loader2, Globe, ArrowRight, Zap } from "lucide-react";

export default function HubPublicIndex() {
  const [, params] = useRoute("/hub/:slug");
  const [, navigate] = useLocation();
  const slug = params?.slug || "";

  const { data, isLoading } = trpc.hub.getPublicHub.useQuery({ orderSlug: slug }, { enabled: !!slug });

  if (isLoading) return (
    <div style={{ background: "#080810", minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <Loader2 size={32} style={{ color: "#F97316", animation: "spin 1s linear infinite" }} />
      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </div>
  );

  if (!data) return (
    <div style={{ background: "#080810", minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
      <div style={{ textAlign: "center" }}>
        <Globe size={40} style={{ color: "rgba(255,255,255,0.2)", marginBottom: "16px" }} />
        <div style={{ color: "white", fontWeight: 700, fontSize: "20px" }}>Hub Not Found</div>
        <div style={{ color: "rgba(255,255,255,0.4)", fontSize: "14px", marginTop: "8px" }}>This hub is not available yet.</div>
      </div>
    </div>
  );

  const { order, pages } = data;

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
          <span style={{ fontWeight: 800, fontSize: "16px", color: "white" }}>{order.businessName || order.businessUrl}</span>
        </div>
        <span style={{ fontSize: "13px", color: "rgba(255,255,255,0.3)" }}>Revenue Page Hub</span>
      </nav>

      <div style={{ maxWidth: "1100px", margin: "0 auto", padding: "60px 24px 80px" }}>
        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: "60px" }}>
          <div style={{
            display: "inline-flex", alignItems: "center", gap: "8px",
            background: "rgba(34,197,94,0.1)", border: "1px solid rgba(34,197,94,0.25)",
            borderRadius: "100px", padding: "6px 16px", marginBottom: "24px",
          }}>
            <span style={{ width: "7px", height: "7px", background: "#22C55E", borderRadius: "50%" }} />
            <span style={{ fontWeight: 600, fontSize: "13px", color: "#22C55E" }}>Live Hub</span>
          </div>
          <h1 style={{ fontWeight: 800, fontSize: "clamp(32px, 5vw, 52px)", color: "white", margin: "0 0 16px", lineHeight: 1.1 }}>
            {pages.length} Audience-Specific<br />
            <span style={{ background: "linear-gradient(135deg, #F97316, #fb923c)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
              Landing Pages
            </span>
          </h1>
          <p style={{ fontSize: "18px", color: "rgba(255,255,255,0.5)", margin: 0, maxWidth: "540px", marginLeft: "auto", marginRight: "auto", lineHeight: 1.6 }}>
            Each page is crafted for a specific customer type — with tailored messaging, pain points, and calls to action.
          </p>
        </div>

        {/* Pages grid */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: "16px" }}>
          {pages.map((page, i) => (
            <div
              key={page.id}
              onClick={() => navigate(`/hub/${slug}/${page.audienceSlug}`)}
              style={{
                background: i === 0 ? "rgba(249,115,22,0.06)" : "rgba(255,255,255,0.02)",
                border: i === 0 ? "1px solid rgba(249,115,22,0.2)" : "1px solid rgba(255,255,255,0.07)",
                borderRadius: "16px", padding: "24px", cursor: "pointer",
                transition: "all 0.2s ease",
              }}
              onMouseEnter={e => { (e.currentTarget as HTMLDivElement).style.transform = "translateY(-3px)"; (e.currentTarget as HTMLDivElement).style.borderColor = "rgba(249,115,22,0.35)"; }}
              onMouseLeave={e => { (e.currentTarget as HTMLDivElement).style.transform = "none"; (e.currentTarget as HTMLDivElement).style.borderColor = i === 0 ? "rgba(249,115,22,0.2)" : "rgba(255,255,255,0.07)"; }}
            >
              <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: "12px" }}>
                <div style={{
                  width: "36px", height: "36px", borderRadius: "9px",
                  background: i === 0 ? "rgba(249,115,22,0.15)" : "rgba(255,255,255,0.05)",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontWeight: 800, fontSize: "14px",
                  color: i === 0 ? "#F97316" : "rgba(255,255,255,0.3)",
                }}>{i + 1}</div>
                {i === 0 && (
                  <span style={{ background: "rgba(249,115,22,0.15)", color: "#F97316", border: "1px solid rgba(249,115,22,0.3)", borderRadius: "100px", padding: "3px 10px", fontSize: "10px", fontWeight: 700 }}>TOP AUDIENCE</span>
                )}
              </div>
              <div style={{ fontWeight: 700, fontSize: "17px", color: "white", marginBottom: "6px" }}>{page.audienceName}</div>
              <div style={{ fontSize: "13px", color: "rgba(255,255,255,0.35)", marginBottom: "16px" }}>/hub/{slug}/{page.audienceSlug}</div>
              <div style={{ display: "flex", alignItems: "center", gap: "6px", color: "#F97316", fontWeight: 600, fontSize: "13px" }}>
                View Page <ArrowRight size={14} />
              </div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap');
        @keyframes spin { to { transform: rotate(360deg); } }
      `}</style>
    </div>
  );
}
