/**
 * Steps 6 & 7: Hub Demo — Customer Portal / Dashboard
 * Shows order status, page list, and upload/edit area
 */
import { useState } from "react";
import { useRoute, useLocation } from "wouter";
import { trpc } from "@/lib/trpc";
import { toast } from "sonner";
import { ArrowRight, Zap, CheckCircle, Clock, Loader2, Upload, MessageSquare, ExternalLink, Globe, Users, Edit3 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

const STATUS_BADGE: Record<string, { label: string; color: string; bg: string }> = {
  generating: { label: "Generating", color: "#F97316", bg: "rgba(249,115,22,0.1)" },
  draft: { label: "Draft", color: "#8B5CF6", bg: "rgba(139,92,246,0.1)" },
  pending_review: { label: "Pending Review", color: "#F59E0B", bg: "rgba(245,158,11,0.1)" },
  approved: { label: "Approved", color: "#22C55E", bg: "rgba(34,197,94,0.1)" },
  live: { label: "Live", color: "#22C55E", bg: "rgba(34,197,94,0.1)" },
  rejected: { label: "Needs Revision", color: "#EF4444", bg: "rgba(239,68,68,0.1)" },
};

const CHANGE_REQUESTS = [
  "Change headline",
  "Make it more professional",
  "Make it more aggressive",
  "Add another audience",
  "Change CTA",
  "Update offer",
  "Add testimonial",
  "Revise colors/images",
  "Custom request...",
];

export default function HubCustomerPortal() {
  const [, params] = useRoute("/hub-demo/portal/:orderId");
  const [, navigate] = useLocation();
  const orderId = parseInt(params?.orderId || "0");
  const [activeTab, setActiveTab] = useState<"overview" | "pages" | "uploads" | "changes">("overview");
  const [uploads, setUploads] = useState({
    logoUrl: "", brandColors: "", testimonials: "", phoneNumber: "",
    emailAddress: "", calendarLink: "", offerPromotion: "", targetLocations: "",
    specialInstructions: "", preferredCta: "",
  });
  const [selectedChanges, setSelectedChanges] = useState<string[]>([]);
  const [changeNote, setChangeNote] = useState("");

  const { data: order } = trpc.hub.getOrder.useQuery({ orderId }, { enabled: !!orderId });
  const { data: pages } = trpc.hub.getPages.useQuery({ orderId }, { enabled: !!orderId });

  const saveUploads = trpc.hub.saveCustomerUploads.useMutation({
    onSuccess: () => toast.success("Saved! Our team will incorporate your materials."),
    onError: (err) => toast.error(err.message),
  });

  const submitChange = trpc.hub.submitChangeRequest.useMutation({
    onSuccess: () => {
      toast.success("Change request submitted!");
      setSelectedChanges([]);
      setChangeNote("");
    },
    onError: (err) => toast.error(err.message),
  });

  const scanResult: { audiences?: Array<{ name: string; slug: string }> } =
    order?.scanResultJson ? JSON.parse(order.scanResultJson) : {};

  const tabs = [
    { key: "overview", label: "Overview" },
    { key: "pages", label: `Pages (${pages?.length || 0})` },
    { key: "uploads", label: "My Materials" },
    { key: "changes", label: "Request Changes" },
  ];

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
          <span style={{ fontWeight: 800, fontSize: "16px", color: "white" }}>My Hub Dashboard</span>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
          {order?.status === "live" && (
            <button
              onClick={() => navigate(`/hub/${order.businessSlug}`)}
              style={{
                padding: "8px 16px", background: "rgba(34,197,94,0.15)", border: "1px solid rgba(34,197,94,0.3)",
                borderRadius: "8px", cursor: "pointer", fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontWeight: 700, fontSize: "13px", color: "#22C55E",
                display: "flex", alignItems: "center", gap: "6px",
              }}
            >
              View Live Hub <ExternalLink size={13} />
            </button>
          )}
        </div>
      </nav>

      <div style={{ maxWidth: "1100px", margin: "0 auto", padding: "32px 24px 80px" }}>
        {/* Header */}
        <div style={{ marginBottom: "32px" }}>
          <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: "16px", flexWrap: "wrap" }}>
            <div>
              <h1 style={{ fontWeight: 800, fontSize: "28px", color: "white", margin: "0 0 6px" }}>
                {order?.businessName || "Your Business"} Hub
              </h1>
              <div style={{ display: "flex", alignItems: "center", gap: "12px", flexWrap: "wrap" }}>
                <span style={{ fontSize: "14px", color: "rgba(255,255,255,0.4)" }}>{order?.businessUrl}</span>
                {order?.progressStatus && (
                  <span style={{
                    background: STATUS_BADGE[order.progressStatus]?.bg || "rgba(255,255,255,0.05)",
                    color: STATUS_BADGE[order.progressStatus]?.color || "rgba(255,255,255,0.5)",
                    border: `1px solid ${STATUS_BADGE[order.progressStatus]?.color || "rgba(255,255,255,0.1)"}30`,
                    borderRadius: "100px", padding: "3px 12px", fontSize: "12px", fontWeight: 700,
                  }}>
                    {STATUS_BADGE[order.progressStatus]?.label || order.progressStatus}
                  </span>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div style={{ display: "flex", gap: "4px", marginBottom: "28px", borderBottom: "1px solid rgba(255,255,255,0.06)", paddingBottom: "0" }}>
          {tabs.map(tab => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key as typeof activeTab)}
              style={{
                padding: "10px 18px", background: "none",
                border: "none", borderBottom: activeTab === tab.key ? "2px solid #F97316" : "2px solid transparent",
                cursor: "pointer", fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontWeight: activeTab === tab.key ? 700 : 500,
                fontSize: "14px",
                color: activeTab === tab.key ? "#F97316" : "rgba(255,255,255,0.45)",
                transition: "all 0.15s ease",
                marginBottom: "-1px",
              }}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Overview Tab */}
        {activeTab === "overview" && (
          <div>
            {/* Stats */}
            <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "16px", marginBottom: "28px" }}>
              {[
                { label: "Total Pages", value: pages?.length || 0, color: "#F97316" },
                { label: "Approved", value: pages?.filter(p => p.status === "approved" || p.status === "live").length || 0, color: "#22C55E" },
                { label: "In Review", value: pages?.filter(p => p.status === "pending_review" || p.status === "draft").length || 0, color: "#F59E0B" },
                { label: "Audiences Found", value: scanResult.audiences?.length || 0, color: "#8B5CF6" },
              ].map((stat, i) => (
                <div key={i} style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.07)", borderRadius: "14px", padding: "18px" }}>
                  <div style={{ fontWeight: 800, fontSize: "28px", color: stat.color, lineHeight: 1 }}>{stat.value}</div>
                  <div style={{ fontSize: "12px", color: "rgba(255,255,255,0.4)", marginTop: "4px" }}>{stat.label}</div>
                </div>
              ))}
            </div>

            {/* Scan Summary */}
            {order?.scanResultJson && (() => {
              const sr = JSON.parse(order.scanResultJson);
              return (
                <div style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.07)", borderRadius: "16px", padding: "24px", marginBottom: "24px" }}>
                  <div style={{ fontWeight: 700, fontSize: "15px", color: "white", marginBottom: "12px" }}>Scan Summary</div>
                  <p style={{ fontSize: "14px", color: "rgba(255,255,255,0.55)", lineHeight: 1.7, margin: 0 }}>
                    {sr.websiteSummary || sr.positioning || "Website analysis complete."}
                  </p>
                </div>
              );
            })()}

            {/* Quick actions */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
              <button onClick={() => setActiveTab("pages")} style={{ padding: "20px", background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.07)", borderRadius: "14px", cursor: "pointer", textAlign: "left" }}>
                <Users size={20} style={{ color: "#F97316", marginBottom: "10px" }} />
                <div style={{ fontWeight: 700, fontSize: "15px", color: "white", marginBottom: "4px" }}>View My Pages</div>
                <div style={{ fontSize: "13px", color: "rgba(255,255,255,0.4)" }}>See all {pages?.length || 0} audience landing pages</div>
              </button>
              <button onClick={() => setActiveTab("uploads")} style={{ padding: "20px", background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.07)", borderRadius: "14px", cursor: "pointer", textAlign: "left" }}>
                <Upload size={20} style={{ color: "#8B5CF6", marginBottom: "10px" }} />
                <div style={{ fontWeight: 700, fontSize: "15px", color: "white", marginBottom: "4px" }}>Add My Materials</div>
                <div style={{ fontSize: "13px", color: "rgba(255,255,255,0.4)" }}>Upload logo, colors, testimonials</div>
              </button>
              <button onClick={() => setActiveTab("changes")} style={{ padding: "20px", background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.07)", borderRadius: "14px", cursor: "pointer", textAlign: "left" }}>
                <Edit3 size={20} style={{ color: "#22C55E", marginBottom: "10px" }} />
                <div style={{ fontWeight: 700, fontSize: "15px", color: "white", marginBottom: "4px" }}>Request Changes</div>
                <div style={{ fontSize: "13px", color: "rgba(255,255,255,0.4)" }}>Ask us to revise headlines, CTAs, more</div>
              </button>
              {order?.status === "live" && (
                <button onClick={() => navigate(`/hub/${order.businessSlug}`)} style={{ padding: "20px", background: "rgba(34,197,94,0.06)", border: "1px solid rgba(34,197,94,0.2)", borderRadius: "14px", cursor: "pointer", textAlign: "left" }}>
                  <Globe size={20} style={{ color: "#22C55E", marginBottom: "10px" }} />
                  <div style={{ fontWeight: 700, fontSize: "15px", color: "white", marginBottom: "4px" }}>View Live Hub</div>
                  <div style={{ fontSize: "13px", color: "rgba(255,255,255,0.4)" }}>See your published pages</div>
                </button>
              )}
            </div>
          </div>
        )}

        {/* Pages Tab */}
        {activeTab === "pages" && (
          <div>
            <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
              {pages?.map((page, i) => {
                const badge = STATUS_BADGE[page.status] || STATUS_BADGE["draft"];
                return (
                  <div key={page.id} style={{
                    background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.07)",
                    borderRadius: "14px", padding: "18px 20px",
                    display: "flex", alignItems: "center", justifyContent: "space-between", gap: "16px",
                  }}>
                    <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
                      <div style={{
                        width: "36px", height: "36px", borderRadius: "9px",
                        background: i === 0 ? "rgba(249,115,22,0.15)" : "rgba(255,255,255,0.05)",
                        display: "flex", alignItems: "center", justifyContent: "center",
                        fontWeight: 800, fontSize: "14px",
                        color: i === 0 ? "#F97316" : "rgba(255,255,255,0.3)",
                        flexShrink: 0,
                      }}>{i + 1}</div>
                      <div>
                        <div style={{ fontWeight: 700, fontSize: "15px", color: "white" }}>{page.audienceName}</div>
                        <div style={{ fontSize: "12px", color: "rgba(255,255,255,0.35)", marginTop: "2px" }}>
                          /hub/{order?.businessSlug}/{page.audienceSlug}
                        </div>
                      </div>
                    </div>
                    <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                      <span style={{
                        background: badge.bg, color: badge.color,
                        border: `1px solid ${badge.color}30`,
                        borderRadius: "100px", padding: "3px 12px", fontSize: "12px", fontWeight: 700,
                      }}>{badge.label}</span>
                      {(page.status === "approved" || page.status === "live") && page.pageHtml && (
                        <button
                          onClick={() => navigate(`/hub/${order?.businessSlug}/${page.audienceSlug}`)}
                          style={{
                            padding: "6px 12px", background: "rgba(34,197,94,0.1)", border: "1px solid rgba(34,197,94,0.2)",
                            borderRadius: "7px", cursor: "pointer", fontFamily: "'Plus Jakarta Sans', sans-serif",
                            fontWeight: 600, fontSize: "12px", color: "#22C55E",
                            display: "flex", alignItems: "center", gap: "5px",
                          }}
                        >
                          View <ExternalLink size={11} />
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
              {(!pages || pages.length === 0) && (
                <div style={{ textAlign: "center", padding: "60px 24px", color: "rgba(255,255,255,0.3)" }}>
                  <Loader2 size={32} style={{ animation: "spin 1s linear infinite", marginBottom: "16px" }} />
                  <div>Pages are being generated...</div>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Uploads Tab */}
        {activeTab === "uploads" && (
          <div style={{ maxWidth: "680px" }}>
            <p style={{ fontSize: "15px", color: "rgba(255,255,255,0.5)", margin: "0 0 28px", lineHeight: 1.6 }}>
              Add your brand materials so we can personalize your pages. The more you provide, the better your pages will look.
            </p>
            <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
              {[
                { key: "logoUrl", label: "Logo URL", placeholder: "https://yoursite.com/logo.png" },
                { key: "brandColors", label: "Brand Colors", placeholder: "#F97316, #1a1a2e (hex codes)" },
                { key: "phoneNumber", label: "Phone Number", placeholder: "(801) 555-0100" },
                { key: "emailAddress", label: "Contact Email", placeholder: "contact@yourcompany.com" },
                { key: "calendarLink", label: "Calendar / Booking Link", placeholder: "https://calendly.com/yourname" },
                { key: "offerPromotion", label: "Current Offer or Promotion", placeholder: "Free 30-day trial, 10% off first month..." },
                { key: "targetLocations", label: "Target Locations", placeholder: "Salt Lake City, UT; Denver, CO; Phoenix, AZ" },
                { key: "preferredCta", label: "Preferred CTA Text", placeholder: "Get a Free Quote, Schedule a Demo, Start Free Trial..." },
              ].map(field => (
                <div key={field.key}>
                  <label style={{ display: "block", fontSize: "13px", fontWeight: 600, color: "rgba(255,255,255,0.65)", marginBottom: "8px" }}>
                    {field.label}
                  </label>
                  <Input
                    value={uploads[field.key as keyof typeof uploads]}
                    onChange={e => setUploads(u => ({ ...u, [field.key]: e.target.value }))}
                    placeholder={field.placeholder}
                    style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)", color: "white", borderRadius: "10px", padding: "12px 16px" }}
                  />
                </div>
              ))}
              <div>
                <label style={{ display: "block", fontSize: "13px", fontWeight: 600, color: "rgba(255,255,255,0.65)", marginBottom: "8px" }}>
                  Testimonials
                </label>
                <Textarea
                  value={uploads.testimonials}
                  onChange={e => setUploads(u => ({ ...u, testimonials: e.target.value }))}
                  placeholder="Paste customer testimonials here — name, company, and quote..."
                  rows={4}
                  style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)", color: "white", borderRadius: "10px", padding: "12px 16px", resize: "vertical" }}
                />
              </div>
              <div>
                <label style={{ display: "block", fontSize: "13px", fontWeight: 600, color: "rgba(255,255,255,0.65)", marginBottom: "8px" }}>
                  Special Instructions
                </label>
                <Textarea
                  value={uploads.specialInstructions}
                  onChange={e => setUploads(u => ({ ...u, specialInstructions: e.target.value }))}
                  placeholder="Any specific requirements, things to avoid, or important context for our team..."
                  rows={3}
                  style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)", color: "white", borderRadius: "10px", padding: "12px 16px", resize: "vertical" }}
                />
              </div>
              <button
                onClick={() => saveUploads.mutate({ orderId, uploads: { logoUrl: uploads.logoUrl, brandColors: uploads.brandColors, testimonials: uploads.testimonials ? [uploads.testimonials] : [], phone: uploads.phoneNumber, email: uploads.emailAddress, calendarLink: uploads.calendarLink, offer: uploads.offerPromotion, targetLocations: uploads.targetLocations, specialInstructions: uploads.specialInstructions, preferredCta: uploads.preferredCta } })}
                disabled={saveUploads.isPending}
                style={{
                  padding: "14px 28px", background: "linear-gradient(135deg, #F97316, #ea580c)",
                  border: "none", borderRadius: "12px", cursor: "pointer",
                  fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: "15px", color: "white",
                  display: "flex", alignItems: "center", gap: "8px",
                }}
              >
                {saveUploads.isPending ? <Loader2 size={16} style={{ animation: "spin 1s linear infinite" }} /> : <CheckCircle size={16} />}
                Save My Materials
              </button>
            </div>
          </div>
        )}

        {/* Change Requests Tab */}
        {activeTab === "changes" && (
          <div style={{ maxWidth: "680px" }}>
            <p style={{ fontSize: "15px", color: "rgba(255,255,255,0.5)", margin: "0 0 28px", lineHeight: 1.6 }}>
              Select the type of changes you'd like and add any specific notes. Our team will review and update your pages.
            </p>
            <div style={{ marginBottom: "24px" }}>
              <div style={{ fontSize: "13px", fontWeight: 600, color: "rgba(255,255,255,0.6)", marginBottom: "12px" }}>Select Change Types</div>
              <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
                {CHANGE_REQUESTS.map(req => (
                  <button
                    key={req}
                    onClick={() => setSelectedChanges(prev =>
                      prev.includes(req) ? prev.filter(r => r !== req) : [...prev, req]
                    )}
                    style={{
                      padding: "8px 14px",
                      background: selectedChanges.includes(req) ? "rgba(249,115,22,0.15)" : "rgba(255,255,255,0.04)",
                      border: selectedChanges.includes(req) ? "1px solid rgba(249,115,22,0.4)" : "1px solid rgba(255,255,255,0.08)",
                      borderRadius: "8px", cursor: "pointer",
                      fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 600, fontSize: "13px",
                      color: selectedChanges.includes(req) ? "#F97316" : "rgba(255,255,255,0.5)",
                    }}
                  >{req}</button>
                ))}
              </div>
            </div>
            <div style={{ marginBottom: "20px" }}>
              <label style={{ display: "block", fontSize: "13px", fontWeight: 600, color: "rgba(255,255,255,0.65)", marginBottom: "8px" }}>
                Additional Notes
              </label>
              <Textarea
                value={changeNote}
                onChange={e => setChangeNote(e.target.value)}
                placeholder="Describe the changes you'd like in detail..."
                rows={4}
                style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)", color: "white", borderRadius: "10px", padding: "12px 16px", resize: "vertical" }}
              />
            </div>
            <button
              onClick={() => submitChange.mutate({ orderId, type: selectedChanges.join(", ") || "Custom", message: changeNote })}
              disabled={submitChange.isPending || (selectedChanges.length === 0 && !changeNote)}
              style={{
                padding: "14px 28px", background: "linear-gradient(135deg, #F97316, #ea580c)",
                border: "none", borderRadius: "12px", cursor: "pointer",
                fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: "15px", color: "white",
                display: "flex", alignItems: "center", gap: "8px",
                opacity: (selectedChanges.length === 0 && !changeNote) ? 0.5 : 1,
              }}
            >
              {submitChange.isPending ? <Loader2 size={16} style={{ animation: "spin 1s linear infinite" }} /> : <MessageSquare size={16} />}
              Submit Change Request
            </button>
          </div>
        )}
      </div>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap');
        @keyframes spin { to { transform: rotate(360deg); } }
        input::placeholder, textarea::placeholder { color: rgba(255,255,255,0.2) !important; }
      `}</style>
    </div>
  );
}
