/**
 * Step 8: Hub Admin Review Dashboard
 * Admin-only: review orders, approve/reject pages, publish hubs
 */
import { useState } from "react";
import { useLocation } from "wouter";
import { trpc } from "@/lib/trpc";
import { useAuth } from "@/_core/hooks/useAuth";
import { toast } from "sonner";
import {
  CheckCircle, XCircle, RefreshCw, Globe, Loader2, ChevronDown, ChevronRight,
  Eye, Edit3, Send, Zap, Users, Clock, AlertCircle, ExternalLink
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";

const STATUS_BADGE: Record<string, { label: string; color: string; bg: string }> = {
  paid: { label: "Paid", color: "#F59E0B", bg: "rgba(245,158,11,0.1)" },
  scanning: { label: "Scanning", color: "#8B5CF6", bg: "rgba(139,92,246,0.1)" },
  generating: { label: "Generating", color: "#F97316", bg: "rgba(249,115,22,0.1)" },
  pending_review: { label: "Pending Review", color: "#F59E0B", bg: "rgba(245,158,11,0.1)" },
  approved: { label: "Approved", color: "#22C55E", bg: "rgba(34,197,94,0.1)" },
  live: { label: "Live", color: "#22C55E", bg: "rgba(34,197,94,0.1)" },
  failed: { label: "Failed", color: "#EF4444", bg: "rgba(239,68,68,0.1)" },
};

const PAGE_STATUS_BADGE: Record<string, { label: string; color: string }> = {
  generating: { label: "Generating", color: "#F97316" },
  draft: { label: "Draft", color: "#8B5CF6" },
  pending_review: { label: "Pending Review", color: "#F59E0B" },
  approved: { label: "Approved", color: "#22C55E" },
  live: { label: "Live", color: "#22C55E" },
  rejected: { label: "Rejected", color: "#EF4444" },
};

function PageReviewCard({ page, orderId, businessSlug }: {
  page: {
    id: number;
    audienceName: string;
    audienceSlug: string;
    status: string;
    pageHtml?: string | null;
    adminNotes?: string | null;
    isFirstPage?: boolean | null;
  };
  orderId: number;
  businessSlug: string;
}) {
  const [expanded, setExpanded] = useState(false);
  const [editHtml, setEditHtml] = useState(false);
  const [htmlContent, setHtmlContent] = useState(page.pageHtml || "");
  const [rejectNote, setRejectNote] = useState("");
  const [showRejectInput, setShowRejectInput] = useState(false);
  const utils = trpc.useUtils();

  const approve = trpc.hub.approvePage.useMutation({
    onSuccess: () => { toast.success(`✓ "${page.audienceName}" approved`); utils.hub.getOrderAdmin.invalidate(); },
    onError: (err) => toast.error(err.message),
  });
  const reject = trpc.hub.rejectPage.useMutation({
    onSuccess: () => { toast.success("Page sent back for revision"); utils.hub.getOrderAdmin.invalidate(); setShowRejectInput(false); },
    onError: (err) => toast.error(err.message),
  });
  const updateHtml = trpc.hub.updatePageHtml.useMutation({
    onSuccess: () => { toast.success("HTML saved"); setEditHtml(false); utils.hub.getOrderAdmin.invalidate(); },
    onError: (err) => toast.error(err.message),
  });
  const regenerate = trpc.hub.regeneratePage.useMutation({
    onSuccess: () => { toast.success("Regenerating..."); utils.hub.getOrderAdmin.invalidate(); },
    onError: (err) => toast.error(err.message),
  });

  const badge = PAGE_STATUS_BADGE[page.status] || PAGE_STATUS_BADGE["draft"];

  return (
    <div style={{
      background: page.isFirstPage ? "rgba(249,115,22,0.04)" : "rgba(255,255,255,0.02)",
      border: page.isFirstPage ? "1px solid rgba(249,115,22,0.2)" : "1px solid rgba(255,255,255,0.06)",
      borderRadius: "12px", overflow: "hidden",
    }}>
      {/* Header row */}
      <div
        onClick={() => setExpanded(!expanded)}
        style={{ padding: "14px 18px", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "space-between", gap: "12px" }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
          {expanded ? <ChevronDown size={16} style={{ color: "rgba(255,255,255,0.3)", flexShrink: 0 }} /> : <ChevronRight size={16} style={{ color: "rgba(255,255,255,0.3)", flexShrink: 0 }} />}
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
              <span style={{ fontWeight: 700, fontSize: "14px", color: "white" }}>{page.audienceName}</span>
              {page.isFirstPage && (
                <span style={{ background: "rgba(249,115,22,0.15)", color: "#F97316", border: "1px solid rgba(249,115,22,0.3)", borderRadius: "100px", padding: "2px 8px", fontSize: "10px", fontWeight: 700 }}>HOOK PAGE</span>
              )}
            </div>
            <div style={{ fontSize: "11px", color: "rgba(255,255,255,0.3)", marginTop: "2px" }}>/hub/{businessSlug}/{page.audienceSlug}</div>
          </div>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
          <span style={{ color: badge.color, background: `${badge.color}15`, border: `1px solid ${badge.color}30`, borderRadius: "100px", padding: "3px 10px", fontSize: "11px", fontWeight: 700 }}>{badge.label}</span>
          {page.status === "draft" || page.status === "pending_review" ? (
            <div style={{ display: "flex", gap: "6px" }} onClick={e => e.stopPropagation()}>
              <button
                onClick={() => approve.mutate({ pageId: page.id })}
                disabled={approve.isPending}
                style={{ padding: "5px 12px", background: "rgba(34,197,94,0.15)", border: "1px solid rgba(34,197,94,0.3)", borderRadius: "7px", cursor: "pointer", fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: "12px", color: "#22C55E", display: "flex", alignItems: "center", gap: "4px" }}
              >
                {approve.isPending ? <Loader2 size={11} style={{ animation: "spin 1s linear infinite" }} /> : <CheckCircle size={11} />} Approve
              </button>
              <button
                onClick={() => setShowRejectInput(!showRejectInput)}
                style={{ padding: "5px 10px", background: "rgba(239,68,68,0.1)", border: "1px solid rgba(239,68,68,0.2)", borderRadius: "7px", cursor: "pointer", fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: "12px", color: "#EF4444", display: "flex", alignItems: "center", gap: "4px" }}
              >
                <XCircle size={11} /> Reject
              </button>
            </div>
          ) : null}
        </div>
      </div>

      {/* Reject input */}
      {showRejectInput && (
        <div style={{ padding: "0 18px 14px", display: "flex", gap: "8px" }} onClick={e => e.stopPropagation()}>
          <input
            value={rejectNote}
            onChange={e => setRejectNote(e.target.value)}
            placeholder="Reason for rejection (optional)..."
            style={{ flex: 1, background: "rgba(255,255,255,0.05)", border: "1px solid rgba(239,68,68,0.3)", borderRadius: "8px", padding: "8px 12px", color: "white", fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: "13px" }}
          />
          <button
            onClick={() => reject.mutate({ pageId: page.id, adminNotes: rejectNote })}
            disabled={reject.isPending}
            style={{ padding: "8px 14px", background: "rgba(239,68,68,0.15)", border: "1px solid rgba(239,68,68,0.3)", borderRadius: "8px", cursor: "pointer", fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: "12px", color: "#EF4444" }}
          >
            Confirm
          </button>
        </div>
      )}

      {/* Expanded content */}
      {expanded && (
        <div style={{ borderTop: "1px solid rgba(255,255,255,0.06)", padding: "16px 18px" }}>
          {/* Action buttons */}
          <div style={{ display: "flex", gap: "8px", marginBottom: "16px", flexWrap: "wrap" }}>
            {page.pageHtml && (
              <a
                href={`/hub/${businessSlug}/${page.audienceSlug}`}
                target="_blank"
                rel="noreferrer"
                style={{ padding: "7px 14px", background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "8px", cursor: "pointer", fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 600, fontSize: "12px", color: "rgba(255,255,255,0.6)", textDecoration: "none", display: "flex", alignItems: "center", gap: "5px" }}
              >
                <Eye size={12} /> Preview
              </a>
            )}
            <button
              onClick={() => { setEditHtml(!editHtml); setHtmlContent(page.pageHtml || ""); }}
              style={{ padding: "7px 14px", background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "8px", cursor: "pointer", fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 600, fontSize: "12px", color: "rgba(255,255,255,0.6)", display: "flex", alignItems: "center", gap: "5px" }}
            >
              <Edit3 size={12} /> Edit HTML
            </button>
            <button
              onClick={() => regenerate.mutate({ pageId: page.id })}
              disabled={regenerate.isPending}
              style={{ padding: "7px 14px", background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "8px", cursor: "pointer", fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 600, fontSize: "12px", color: "rgba(255,255,255,0.6)", display: "flex", alignItems: "center", gap: "5px" }}
            >
              {regenerate.isPending ? <Loader2 size={12} style={{ animation: "spin 1s linear infinite" }} /> : <RefreshCw size={12} />} Regenerate
            </button>
          </div>

          {/* HTML Editor */}
          {editHtml && (
            <div style={{ marginBottom: "12px" }}>
              <Textarea
                value={htmlContent}
                onChange={e => setHtmlContent(e.target.value)}
                rows={12}
                style={{ width: "100%", background: "rgba(0,0,0,0.4)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "8px", padding: "12px", color: "#22C55E", fontFamily: "monospace", fontSize: "12px", resize: "vertical" }}
              />
              <div style={{ display: "flex", gap: "8px", marginTop: "8px" }}>
                <button
                  onClick={() => updateHtml.mutate({ pageId: page.id, html: htmlContent })}
                  disabled={updateHtml.isPending}
                  style={{ padding: "7px 14px", background: "rgba(34,197,94,0.15)", border: "1px solid rgba(34,197,94,0.3)", borderRadius: "8px", cursor: "pointer", fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: "12px", color: "#22C55E" }}
                >
                  {updateHtml.isPending ? "Saving..." : "Save HTML"}
                </button>
                <button onClick={() => setEditHtml(false)} style={{ padding: "7px 14px", background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: "8px", cursor: "pointer", fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 600, fontSize: "12px", color: "rgba(255,255,255,0.4)" }}>
                  Cancel
                </button>
              </div>
            </div>
          )}

          {/* Admin notes */}
          {page.adminNotes && (
            <div style={{ background: "rgba(239,68,68,0.05)", border: "1px solid rgba(239,68,68,0.15)", borderRadius: "8px", padding: "10px 14px", fontSize: "13px", color: "rgba(255,255,255,0.5)" }}>
              <strong style={{ color: "#EF4444" }}>Notes:</strong> {page.adminNotes}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default function HubAdminDashboard() {
  const { user, loading } = useAuth();
  const [, navigate] = useLocation();
  const [expandedOrder, setExpandedOrder] = useState<number | null>(null);
  const [adminNotes, setAdminNotes] = useState<Record<number, string>>({});
  const utils = trpc.useUtils();

  const { data: orders, isLoading } = trpc.hub.listOrders.useQuery(undefined, {
    refetchInterval: 10000,
  });

  const publishHub = trpc.hub.publishHub.useMutation({
    onSuccess: (data) => {
      toast.success("Hub is now LIVE!");
      utils.hub.listOrders.invalidate();
      if (data.slug) window.open(`/hub/${data.slug}`, "_blank");
    },
    onError: (err) => toast.error(err.message),
  });

  const updateNotes = trpc.hub.updateAdminNotes.useMutation({
    onSuccess: () => toast.success("Notes saved"),
    onError: (err) => toast.error(err.message),
  });

  if (loading) return (
    <div style={{ background: "#080810", minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <Loader2 size={32} style={{ color: "#F97316", animation: "spin 1s linear infinite" }} />
    </div>
  );

  if (!user || user.role !== "admin") return (
    <div style={{ background: "#080810", minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
      <div style={{ textAlign: "center" }}>
        <AlertCircle size={40} style={{ color: "#EF4444", marginBottom: "16px" }} />
        <div style={{ color: "white", fontWeight: 700, fontSize: "20px" }}>Admin Access Required</div>
        <div style={{ color: "rgba(255,255,255,0.4)", fontSize: "14px", marginTop: "8px" }}>You need admin privileges to view this page.</div>
      </div>
    </div>
  );

  const pendingReview = orders?.filter(o => o.progressStatus === "pending_review" || o.progressStatus === "generating" || o.progressStatus === "page1_generating") || [];
  const liveOrders = orders?.filter(o => o.status === "live") || [];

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
          <span style={{ fontWeight: 800, fontSize: "16px", color: "white" }}>Hub Admin Dashboard</span>
        </div>
        <div style={{ display: "flex", gap: "8px" }}>
          {pendingReview.length > 0 && (
            <span style={{ background: "rgba(249,115,22,0.15)", color: "#F97316", border: "1px solid rgba(249,115,22,0.3)", borderRadius: "100px", padding: "4px 12px", fontSize: "12px", fontWeight: 700 }}>
              {pendingReview.length} Needs Review
            </span>
          )}
        </div>
      </nav>

      <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "32px 24px 80px" }}>
        {/* Stats row */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "16px", marginBottom: "32px" }}>
          {[
            { label: "Total Orders", value: orders?.length || 0, color: "#F97316", icon: <Users size={18} /> },
            { label: "Needs Review", value: pendingReview.length, color: "#F59E0B", icon: <Clock size={18} /> },
            { label: "Live Hubs", value: liveOrders.length, color: "#22C55E", icon: <Globe size={18} /> },
            { label: "Total Pages", value: orders?.reduce((acc, o) => acc + (o.pageCount || 0), 0) || 0, color: "#8B5CF6", icon: <Zap size={18} /> },
          ].map((stat, i) => (
            <div key={i} style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.07)", borderRadius: "14px", padding: "18px" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "8px", color: stat.color }}>{stat.icon}</div>
              <div style={{ fontWeight: 800, fontSize: "28px", color: stat.color, lineHeight: 1 }}>{stat.value}</div>
              <div style={{ fontSize: "12px", color: "rgba(255,255,255,0.4)", marginTop: "4px" }}>{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Orders list */}
        {isLoading ? (
          <div style={{ textAlign: "center", padding: "60px", color: "rgba(255,255,255,0.3)" }}>
            <Loader2 size={32} style={{ animation: "spin 1s linear infinite", marginBottom: "16px" }} />
            <div>Loading orders...</div>
          </div>
        ) : !orders?.length ? (
          <div style={{ textAlign: "center", padding: "60px", color: "rgba(255,255,255,0.3)" }}>
            <Users size={40} style={{ marginBottom: "16px", opacity: 0.3 }} />
            <div style={{ fontSize: "16px" }}>No orders yet</div>
            <div style={{ fontSize: "13px", marginTop: "8px" }}>Orders will appear here after customers complete checkout</div>
          </div>
        ) : (
          <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
            {orders.map(order => {
              const badge = STATUS_BADGE[order.progressStatus || order.status] || STATUS_BADGE["paid"];
              const isExpanded = expandedOrder === order.id;

              return (
                <div key={order.id} style={{
                  background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.07)",
                  borderRadius: "16px", overflow: "hidden",
                }}>
                  {/* Order header */}
                  <div
                    onClick={() => setExpandedOrder(isExpanded ? null : order.id)}
                    style={{ padding: "20px 24px", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "space-between", gap: "16px" }}
                  >
                    <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
                      {isExpanded ? <ChevronDown size={18} style={{ color: "rgba(255,255,255,0.3)" }} /> : <ChevronRight size={18} style={{ color: "rgba(255,255,255,0.3)" }} />}
                      <div>
                        <div style={{ fontWeight: 700, fontSize: "16px", color: "white" }}>{order.businessName || order.businessUrl}</div>
                        <div style={{ fontSize: "13px", color: "rgba(255,255,255,0.4)", marginTop: "3px" }}>
                          {order.email} · {order.businessUrl} · Order #{order.id}
                        </div>
                      </div>
                    </div>
                    <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                      <span style={{ background: badge.bg, color: badge.color, border: `1px solid ${badge.color}30`, borderRadius: "100px", padding: "4px 12px", fontSize: "12px", fontWeight: 700 }}>
                        {badge.label}
                      </span>
                      {order.status !== "live" && order.progressStatus === "pending_review" && (
                        <button
                          onClick={e => { e.stopPropagation(); publishHub.mutate({ orderId: order.id }); }}
                          disabled={publishHub.isPending}
                          style={{ padding: "7px 16px", background: "rgba(34,197,94,0.15)", border: "1px solid rgba(34,197,94,0.3)", borderRadius: "9px", cursor: "pointer", fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: "13px", color: "#22C55E", display: "flex", alignItems: "center", gap: "6px" }}
                        >
                          {publishHub.isPending ? <Loader2 size={13} style={{ animation: "spin 1s linear infinite" }} /> : <Send size={13} />} Publish Hub
                        </button>
                      )}
                      {order.status === "live" && (
                        <a
                          href={`/hub/${order.businessSlug}`}
                          target="_blank"
                          rel="noreferrer"
                          onClick={e => e.stopPropagation()}
                          style={{ padding: "7px 14px", background: "rgba(34,197,94,0.1)", border: "1px solid rgba(34,197,94,0.2)", borderRadius: "9px", cursor: "pointer", fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 600, fontSize: "12px", color: "#22C55E", textDecoration: "none", display: "flex", alignItems: "center", gap: "5px" }}
                        >
                          <ExternalLink size={12} /> View Live
                        </a>
                      )}
                    </div>
                  </div>

                  {/* Expanded order detail */}
                  {isExpanded && (
                    <OrderDetail orderId={order.id} businessSlug={order.businessSlug || ""} adminNotes={adminNotes[order.id] || order.adminNotes || ""} onNotesChange={v => setAdminNotes(n => ({ ...n, [order.id]: v }))} onSaveNotes={() => updateNotes.mutate({ orderId: order.id, notes: adminNotes[order.id] || "" })} />
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap');
        @keyframes spin { to { transform: rotate(360deg); } }
      `}</style>
    </div>
  );
}

function OrderDetail({ orderId, businessSlug, adminNotes, onNotesChange, onSaveNotes }: {
  orderId: number;
  businessSlug: string;
  adminNotes: string;
  onNotesChange: (v: string) => void;
  onSaveNotes: () => void;
}) {
  const { data } = trpc.hub.getOrderAdmin.useQuery({ orderId });

  if (!data) return (
    <div style={{ padding: "24px", borderTop: "1px solid rgba(255,255,255,0.06)", textAlign: "center", color: "rgba(255,255,255,0.3)" }}>
      <Loader2 size={20} style={{ animation: "spin 1s linear infinite" }} />
    </div>
  );

  const scanResult = data.order.scanResultJson ? JSON.parse(data.order.scanResultJson) : {};
  const customerUploads = data.order.customerUploadsJson ? JSON.parse(data.order.customerUploadsJson) : null;

  return (
    <div style={{ borderTop: "1px solid rgba(255,255,255,0.06)", padding: "24px" }}>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "24px", marginBottom: "24px" }}>
        {/* Scan summary */}
        <div>
          <div style={{ fontWeight: 700, fontSize: "14px", color: "rgba(255,255,255,0.6)", marginBottom: "12px" }}>Scan Summary</div>
          {scanResult.websiteSummary && (
            <p style={{ fontSize: "13px", color: "rgba(255,255,255,0.45)", lineHeight: 1.6, margin: "0 0 12px" }}>{scanResult.websiteSummary}</p>
          )}
          {scanResult.audiences && (
            <div>
              <div style={{ fontSize: "12px", fontWeight: 600, color: "rgba(255,255,255,0.4)", marginBottom: "6px" }}>Identified Audiences</div>
              {scanResult.audiences.slice(0, 5).map((a: { name: string }, i: number) => (
                <div key={i} style={{ fontSize: "12px", color: "rgba(255,255,255,0.5)", padding: "3px 0" }}>• {a.name}</div>
              ))}
            </div>
          )}
        </div>
        {/* Customer uploads */}
        {customerUploads && (
          <div>
            <div style={{ fontWeight: 700, fontSize: "14px", color: "rgba(255,255,255,0.6)", marginBottom: "12px" }}>Customer Materials</div>
            {Object.entries(customerUploads).filter(([, v]) => v).map(([k, v]) => (
              <div key={k} style={{ fontSize: "12px", color: "rgba(255,255,255,0.45)", marginBottom: "6px" }}>
                <strong style={{ color: "rgba(255,255,255,0.6)" }}>{k}:</strong> {String(v)}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Pages */}
      <div style={{ marginBottom: "20px" }}>
        <div style={{ fontWeight: 700, fontSize: "14px", color: "rgba(255,255,255,0.6)", marginBottom: "12px" }}>
          Pages ({data.pages.length})
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
          {data.pages.map(page => (
            <PageReviewCard key={page.id} page={page} orderId={orderId} businessSlug={businessSlug} />
          ))}
        </div>
      </div>

      {/* Admin notes */}
      <div>
        <div style={{ fontWeight: 700, fontSize: "14px", color: "rgba(255,255,255,0.6)", marginBottom: "8px" }}>Admin Notes</div>
        <Textarea
          value={adminNotes}
          onChange={e => onNotesChange(e.target.value)}
          placeholder="Internal notes about this order..."
          rows={3}
          style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: "10px", padding: "10px 14px", color: "white", fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: "13px", resize: "vertical", width: "100%" }}
        />
        <button
          onClick={onSaveNotes}
          style={{ marginTop: "8px", padding: "7px 16px", background: "rgba(255,255,255,0.07)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "8px", cursor: "pointer", fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 600, fontSize: "12px", color: "rgba(255,255,255,0.5)" }}
        >
          Save Notes
        </button>
      </div>
    </div>
  );
}
