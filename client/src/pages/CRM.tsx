/**
 * CRM — betterbusinesspartnersllc.com/crm
 * Owner-only lightweight contact management dashboard.
 * Features: contact list, search/filter, add/edit/delete, status pipeline, notes.
 */
import { useState, useMemo } from "react";
import { trpc } from "@/lib/trpc";
import { useAuth } from "@/_core/hooks/useAuth";
import { getLoginUrl } from "@/const";
import {
  Plus, Search, X, Edit2, Trash2, Phone, Mail, Building2,
  MapPin, Tag, User, ChevronDown, CheckCircle, Clock,
  TrendingUp, Users, Filter, Save, RefreshCw, ExternalLink,
} from "lucide-react";
import { toast } from "sonner";

type ContactStatus = "New" | "Contacted" | "Interested" | "Closed" | "Not Interested";

const STATUS_COLORS: Record<ContactStatus, { bg: string; text: string; border: string }> = {
  "New":           { bg: "rgba(14,165,233,0.12)",  text: "#38bdf8", border: "rgba(14,165,233,0.3)" },
  "Contacted":     { bg: "rgba(249,115,22,0.12)",  text: "#fb923c", border: "rgba(249,115,22,0.3)" },
  "Interested":    { bg: "rgba(34,197,94,0.12)",   text: "#4ade80", border: "rgba(34,197,94,0.3)" },
  "Closed":        { bg: "rgba(168,85,247,0.12)",  text: "#c084fc", border: "rgba(168,85,247,0.3)" },
  "Not Interested":{ bg: "rgba(239,68,68,0.1)",    text: "#f87171", border: "rgba(239,68,68,0.25)" },
};

const STATUSES: ContactStatus[] = ["New", "Contacted", "Interested", "Closed", "Not Interested"];

const INDUSTRIES = [
  "Roofing", "Plumbing", "HVAC", "Electrical", "Landscaping",
  "Window Cleaning", "Pest Control", "Painting", "Flooring", "General Contractors",
  "Dental", "Chiropractic", "Med Spa", "Physical Therapy", "Mental Health",
  "Real Estate", "Mortgage", "Insurance", "Law Firm", "Accounting",
  "Restaurant", "Fitness", "Auto Repair", "Cleaning Services", "Moving Companies",
  "Photography", "Veterinary", "Marketing Agency", "Other",
];

interface ContactFormData {
  name: string;
  email: string;
  phone: string;
  business: string;
  industry: string;
  city: string;
  status: ContactStatus;
  source: string;
  notes: string;
}

const EMPTY_FORM: ContactFormData = {
  name: "", email: "", phone: "", business: "",
  industry: "", city: "", status: "New", source: "manual", notes: "",
};

export default function CRMPage() {
  const { user, loading, isAuthenticated } = useAuth();
  const [search, setSearch] = useState("");
  const [filterStatus, setFilterStatus] = useState<ContactStatus | "All">("All");
  const [showForm, setShowForm] = useState(false);
  const [editId, setEditId] = useState<number | null>(null);
  const [form, setForm] = useState<ContactFormData>(EMPTY_FORM);
  const [deleteId, setDeleteId] = useState<number | null>(null);
  const [expandedId, setExpandedId] = useState<number | null>(null);

  const utils = trpc.useUtils();

  const { data: contacts = [], isLoading: contactsLoading, refetch } = trpc.crm.list.useQuery(
    { search: search || undefined, status: filterStatus !== "All" ? filterStatus : undefined },
    { enabled: isAuthenticated && user?.role === "admin" }
  );

  const { data: stats } = trpc.crm.stats.useQuery(undefined, {
    enabled: isAuthenticated && user?.role === "admin",
  });

  const createMutation = trpc.crm.create.useMutation({
    onSuccess: () => {
      toast.success("Contact added");
      utils.crm.list.invalidate();
      utils.crm.stats.invalidate();
      setShowForm(false);
      setForm(EMPTY_FORM);
    },
    onError: (e) => toast.error(e.message),
  });

  const updateMutation = trpc.crm.update.useMutation({
    onSuccess: () => {
      toast.success("Contact updated");
      utils.crm.list.invalidate();
      utils.crm.stats.invalidate();
      setShowForm(false);
      setEditId(null);
      setForm(EMPTY_FORM);
    },
    onError: (e) => toast.error(e.message),
  });

  const deleteMutation = trpc.crm.delete.useMutation({
    onSuccess: () => {
      toast.success("Contact deleted");
      utils.crm.list.invalidate();
      utils.crm.stats.invalidate();
      setDeleteId(null);
    },
    onError: (e) => toast.error(e.message),
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editId !== null) {
      updateMutation.mutate({ id: editId, ...form });
    } else {
      createMutation.mutate(form);
    }
  };

  const handleEdit = (c: (typeof contacts)[0]) => {
    setForm({
      name: c.name,
      email: c.email || "",
      phone: c.phone || "",
      business: c.business || "",
      industry: c.industry || "",
      city: c.city || "",
      status: c.status as ContactStatus,
      source: c.source || "manual",
      notes: c.notes || "",
    });
    setEditId(c.id);
    setShowForm(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleStatusChange = (id: number, status: ContactStatus) => {
    updateMutation.mutate({ id, status });
  };

  // ── Auth guard ─────────────────────────────────────────────────────────────
  if (loading) {
    return (
      <div style={{ background: "#060612", minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center" }}>
        <RefreshCw size={32} color="#0EA5E9" style={{ animation: "spin 1s linear infinite" }} />
        <style>{`@keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }`}</style>
      </div>
    );
  }

  if (!isAuthenticated) {
    return (
      <div style={{ background: "#060612", minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", flexDirection: "column", gap: "16px" }}>
        <h2 style={{ color: "white", fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 800 }}>Please log in to access the CRM</h2>
        <a href={getLoginUrl()} style={{ padding: "12px 24px", background: "#0EA5E9", borderRadius: "10px", color: "white", fontWeight: 700, textDecoration: "none" }}>
          Log In
        </a>
      </div>
    );
  }

  if (user?.role !== "admin") {
    return (
      <div style={{ background: "#060612", minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", flexDirection: "column", gap: "12px" }}>
        <h2 style={{ color: "white", fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 800 }}>Access Restricted</h2>
        <p style={{ color: "rgba(255,255,255,0.5)" }}>The CRM is only accessible to admins.</p>
      </div>
    );
  }

  const accent = "#0EA5E9";

  return (
    <div style={{ background: "#060612", minHeight: "100vh", color: "#fff", fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
      <style>{`
        .crm-input {
          width: 100%; padding: 10px 14px;
          background: rgba(255,255,255,0.06);
          border: 1px solid rgba(255,255,255,0.1);
          border-radius: 8px; color: white;
          font-family: 'Plus Jakarta Sans', sans-serif;
          font-size: 14px; outline: none;
          transition: border-color 0.2s; box-sizing: border-box;
        }
        .crm-input:focus { border-color: ${accent}; }
        .crm-input::placeholder { color: rgba(255,255,255,0.25); }
        .crm-select {
          width: 100%; padding: 10px 14px;
          background: rgba(255,255,255,0.06);
          border: 1px solid rgba(255,255,255,0.1);
          border-radius: 8px; color: white;
          font-family: 'Plus Jakarta Sans', sans-serif;
          font-size: 14px; outline: none; cursor: pointer;
          appearance: none;
        }
        .crm-select:focus { border-color: ${accent}; }
        .crm-select option { background: #1a1a2e; color: white; }
        .crm-row {
          background: rgba(255,255,255,0.025);
          border: 1px solid rgba(255,255,255,0.06);
          border-radius: 12px; padding: 16px 20px;
          transition: all 0.2s; cursor: pointer;
        }
        .crm-row:hover { border-color: rgba(14,165,233,0.25); background: rgba(14,165,233,0.04); }
        @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
        @media (max-width: 768px) {
          .crm-grid { grid-template-columns: 1fr !important; }
          .crm-stats-grid { grid-template-columns: repeat(2,1fr) !important; }
        }
      `}</style>

      <div style={{ paddingTop: "88px", maxWidth: "1280px", margin: "0 auto", padding: "88px 24px 60px" }}>

        {/* ── Header ─────────────────────────────────────────────────────────── */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "32px", flexWrap: "wrap", gap: "16px" }}>
          <div>
            <h1 style={{ fontSize: "clamp(24px, 3vw, 36px)", fontWeight: 800, letterSpacing: "-0.02em", margin: "0 0 6px" }}>
              CRM Dashboard
            </h1>
            <p style={{ fontSize: "14px", color: "rgba(255,255,255,0.4)", margin: 0 }}>
              Manage leads and contacts for BetterBusinessPartners.com
            </p>
          </div>
          <button
            onClick={() => { setForm(EMPTY_FORM); setEditId(null); setShowForm(true); window.scrollTo({ top: 0, behavior: "smooth" }); }}
            style={{
              padding: "10px 20px", borderRadius: "10px",
              background: `linear-gradient(135deg, ${accent}, #0284c7)`,
              border: "none", cursor: "pointer",
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              fontWeight: 700, fontSize: "14px", color: "white",
              display: "flex", alignItems: "center", gap: "8px",
              boxShadow: "0 4px 16px rgba(14,165,233,0.35)",
            }}
          >
            <Plus size={16} /> Add Contact
          </button>
        </div>

        {/* ── Stats ──────────────────────────────────────────────────────────── */}
        <div className="crm-stats-grid" style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: "16px", marginBottom: "28px" }}>
          {[
            { label: "Total", value: stats?.total ?? 0, color: accent },
            ...STATUSES.map(s => ({
              label: s,
              value: stats?.byStatus?.[s] ?? 0,
              color: STATUS_COLORS[s].text,
            })),
          ].map(stat => (
            <div key={stat.label} style={{
              background: "rgba(255,255,255,0.03)",
              border: "1px solid rgba(255,255,255,0.07)",
              borderRadius: "12px", padding: "16px",
              textAlign: "center",
            }}>
              <div style={{ fontSize: "26px", fontWeight: 800, color: stat.color, lineHeight: 1 }}>{stat.value}</div>
              <div style={{ fontSize: "11px", color: "rgba(255,255,255,0.4)", marginTop: "4px", fontWeight: 600 }}>{stat.label}</div>
            </div>
          ))}
        </div>

        {/* ── Add / Edit Form ─────────────────────────────────────────────────── */}
        {showForm && (
          <div style={{
            background: "rgba(14,165,233,0.06)",
            border: "1px solid rgba(14,165,233,0.2)",
            borderRadius: "16px", padding: "28px",
            marginBottom: "28px",
          }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "20px" }}>
              <h3 style={{ fontSize: "18px", fontWeight: 800, margin: 0 }}>
                {editId !== null ? "Edit Contact" : "Add New Contact"}
              </h3>
              <button onClick={() => { setShowForm(false); setEditId(null); setForm(EMPTY_FORM); }}
                style={{ background: "none", border: "none", cursor: "pointer", color: "rgba(255,255,255,0.4)", padding: "4px" }}>
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSubmit}>
              <div className="crm-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "14px", marginBottom: "14px" }}>
                <div>
                  <label style={{ fontSize: "12px", fontWeight: 600, color: "rgba(255,255,255,0.5)", display: "block", marginBottom: "6px" }}>Name *</label>
                  <input className="crm-input" required placeholder="Full name" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
                </div>
                <div>
                  <label style={{ fontSize: "12px", fontWeight: 600, color: "rgba(255,255,255,0.5)", display: "block", marginBottom: "6px" }}>Email</label>
                  <input className="crm-input" type="email" placeholder="email@example.com" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} />
                </div>
                <div>
                  <label style={{ fontSize: "12px", fontWeight: 600, color: "rgba(255,255,255,0.5)", display: "block", marginBottom: "6px" }}>Phone</label>
                  <input className="crm-input" placeholder="(555) 000-0000" value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} />
                </div>
                <div>
                  <label style={{ fontSize: "12px", fontWeight: 600, color: "rgba(255,255,255,0.5)", display: "block", marginBottom: "6px" }}>Business</label>
                  <input className="crm-input" placeholder="Company name" value={form.business} onChange={e => setForm({ ...form, business: e.target.value })} />
                </div>
                <div>
                  <label style={{ fontSize: "12px", fontWeight: 600, color: "rgba(255,255,255,0.5)", display: "block", marginBottom: "6px" }}>Industry</label>
                  <select className="crm-select" value={form.industry} onChange={e => setForm({ ...form, industry: e.target.value })}>
                    <option value="">Select industry…</option>
                    {INDUSTRIES.map(i => <option key={i} value={i}>{i}</option>)}
                  </select>
                </div>
                <div>
                  <label style={{ fontSize: "12px", fontWeight: 600, color: "rgba(255,255,255,0.5)", display: "block", marginBottom: "6px" }}>City</label>
                  <input className="crm-input" placeholder="Salt Lake City, UT" value={form.city} onChange={e => setForm({ ...form, city: e.target.value })} />
                </div>
                <div>
                  <label style={{ fontSize: "12px", fontWeight: 600, color: "rgba(255,255,255,0.5)", display: "block", marginBottom: "6px" }}>Status</label>
                  <select className="crm-select" value={form.status} onChange={e => setForm({ ...form, status: e.target.value as ContactStatus })}>
                    {STATUSES.map(s => <option key={s} value={s}>{s}</option>)}
                  </select>
                </div>
                <div>
                  <label style={{ fontSize: "12px", fontWeight: 600, color: "rgba(255,255,255,0.5)", display: "block", marginBottom: "6px" }}>Source</label>
                  <select className="crm-select" value={form.source} onChange={e => setForm({ ...form, source: e.target.value })}>
                    {["manual", "website-form", "referral", "cold-outreach", "chamber", "social-media"].map(s => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div style={{ marginBottom: "16px" }}>
                <label style={{ fontSize: "12px", fontWeight: 600, color: "rgba(255,255,255,0.5)", display: "block", marginBottom: "6px" }}>Notes</label>
                <textarea
                  className="crm-input"
                  rows={3}
                  placeholder="Any notes about this contact…"
                  value={form.notes}
                  onChange={e => setForm({ ...form, notes: e.target.value })}
                  style={{ resize: "vertical", minHeight: "80px" }}
                />
              </div>

              <div style={{ display: "flex", gap: "10px" }}>
                <button type="submit"
                  disabled={createMutation.isPending || updateMutation.isPending}
                  style={{
                    padding: "10px 20px", borderRadius: "8px",
                    background: `linear-gradient(135deg, ${accent}, #0284c7)`,
                    border: "none", cursor: "pointer",
                    fontFamily: "'Plus Jakarta Sans', sans-serif",
                    fontWeight: 700, fontSize: "14px", color: "white",
                    display: "flex", alignItems: "center", gap: "8px",
                    opacity: (createMutation.isPending || updateMutation.isPending) ? 0.6 : 1,
                  }}>
                  <Save size={14} /> {editId !== null ? "Save Changes" : "Add Contact"}
                </button>
                <button type="button" onClick={() => { setShowForm(false); setEditId(null); setForm(EMPTY_FORM); }}
                  style={{
                    padding: "10px 20px", borderRadius: "8px",
                    background: "rgba(255,255,255,0.06)",
                    border: "1px solid rgba(255,255,255,0.1)", cursor: "pointer",
                    fontFamily: "'Plus Jakarta Sans', sans-serif",
                    fontWeight: 700, fontSize: "14px", color: "rgba(255,255,255,0.6)",
                  }}>
                  Cancel
                </button>
              </div>
            </form>
          </div>
        )}

        {/* ── Search & Filter ─────────────────────────────────────────────────── */}
        <div style={{ display: "flex", gap: "12px", marginBottom: "20px", flexWrap: "wrap" }}>
          <div style={{ position: "relative", flex: 1, minWidth: "200px" }}>
            <Search size={16} style={{ position: "absolute", left: "12px", top: "50%", transform: "translateY(-50%)", color: "rgba(255,255,255,0.3)" }} />
            <input
              className="crm-input"
              placeholder="Search by name, email, business, phone…"
              value={search}
              onChange={e => setSearch(e.target.value)}
              style={{ paddingLeft: "38px" }}
            />
          </div>
          <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
            {(["All", ...STATUSES] as const).map(s => (
              <button key={s} onClick={() => setFilterStatus(s as typeof filterStatus)}
                style={{
                  padding: "8px 14px", borderRadius: "8px", cursor: "pointer",
                  fontFamily: "'Plus Jakarta Sans', sans-serif",
                  fontWeight: 600, fontSize: "12px",
                  border: filterStatus === s ? `1px solid ${s === "All" ? accent : STATUS_COLORS[s as ContactStatus]?.text}` : "1px solid rgba(255,255,255,0.1)",
                  background: filterStatus === s ? (s === "All" ? `rgba(14,165,233,0.12)` : STATUS_COLORS[s as ContactStatus]?.bg) : "rgba(255,255,255,0.03)",
                  color: filterStatus === s ? (s === "All" ? accent : STATUS_COLORS[s as ContactStatus]?.text) : "rgba(255,255,255,0.45)",
                  transition: "all 0.15s",
                }}>
                {s}
              </button>
            ))}
          </div>
        </div>

        {/* ── Contact List ────────────────────────────────────────────────────── */}
        {contactsLoading ? (
          <div style={{ textAlign: "center", padding: "60px", color: "rgba(255,255,255,0.3)" }}>
            <RefreshCw size={28} style={{ animation: "spin 1s linear infinite", marginBottom: "12px" }} />
            <div>Loading contacts…</div>
          </div>
        ) : contacts.length === 0 ? (
          <div style={{
            textAlign: "center", padding: "60px 24px",
            background: "rgba(255,255,255,0.02)",
            border: "1px dashed rgba(255,255,255,0.1)",
            borderRadius: "16px",
          }}>
            <Users size={40} color="rgba(255,255,255,0.15)" style={{ marginBottom: "16px" }} />
            <h3 style={{ fontSize: "18px", fontWeight: 700, color: "rgba(255,255,255,0.4)", margin: "0 0 8px" }}>
              {search || filterStatus !== "All" ? "No contacts match your filters" : "No contacts yet"}
            </h3>
            <p style={{ fontSize: "14px", color: "rgba(255,255,255,0.25)", margin: 0 }}>
              {search || filterStatus !== "All" ? "Try adjusting your search or filter." : "Add your first contact to get started."}
            </p>
          </div>
        ) : (
          <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
            {contacts.map(c => {
              const statusStyle = STATUS_COLORS[c.status as ContactStatus] || STATUS_COLORS["New"];
              const isExpanded = expandedId === c.id;

              return (
                <div key={c.id} className="crm-row" onClick={() => setExpandedId(isExpanded ? null : c.id)}>
                  {/* Main row */}
                  <div style={{ display: "flex", alignItems: "center", gap: "16px", flexWrap: "wrap" }}>
                    {/* Avatar */}
                    <div style={{
                      width: "40px", height: "40px", borderRadius: "50%",
                      background: `rgba(14,165,233,0.15)`,
                      border: "1px solid rgba(14,165,233,0.25)",
                      display: "flex", alignItems: "center", justifyContent: "center",
                      flexShrink: 0, fontSize: "16px", fontWeight: 800, color: accent,
                    }}>
                      {c.name.charAt(0).toUpperCase()}
                    </div>

                    {/* Name + business */}
                    <div style={{ flex: 1, minWidth: "140px" }}>
                      <div style={{ fontWeight: 700, fontSize: "15px", marginBottom: "2px" }}>{c.name}</div>
                      {c.business && (
                        <div style={{ fontSize: "12px", color: "rgba(255,255,255,0.4)", display: "flex", alignItems: "center", gap: "4px" }}>
                          <Building2 size={10} /> {c.business}
                        </div>
                      )}
                    </div>

                    {/* Contact info */}
                    <div style={{ display: "flex", gap: "16px", flexWrap: "wrap" }}>
                      {c.phone && (
                        <a href={`tel:${c.phone}`} onClick={e => e.stopPropagation()}
                          style={{ fontSize: "13px", color: "rgba(255,255,255,0.5)", display: "flex", alignItems: "center", gap: "5px", textDecoration: "none" }}>
                          <Phone size={12} /> {c.phone}
                        </a>
                      )}
                      {c.email && (
                        <a href={`mailto:${c.email}`} onClick={e => e.stopPropagation()}
                          style={{ fontSize: "13px", color: "rgba(255,255,255,0.5)", display: "flex", alignItems: "center", gap: "5px", textDecoration: "none" }}>
                          <Mail size={12} /> {c.email}
                        </a>
                      )}
                      {c.city && (
                        <span style={{ fontSize: "13px", color: "rgba(255,255,255,0.35)", display: "flex", alignItems: "center", gap: "5px" }}>
                          <MapPin size={12} /> {c.city}
                        </span>
                      )}
                      {c.industry && (
                        <span style={{ fontSize: "13px", color: "rgba(255,255,255,0.35)", display: "flex", alignItems: "center", gap: "5px" }}>
                          <Tag size={12} /> {c.industry}
                        </span>
                      )}
                    </div>

                    {/* Status badge */}
                    <div style={{ display: "flex", alignItems: "center", gap: "8px", marginLeft: "auto" }}>
                      <select
                        value={c.status}
                        onClick={e => e.stopPropagation()}
                        onChange={e => { e.stopPropagation(); handleStatusChange(c.id, e.target.value as ContactStatus); }}
                        style={{
                          padding: "4px 10px", borderRadius: "100px",
                          background: statusStyle.bg,
                          border: `1px solid ${statusStyle.border}`,
                          color: statusStyle.text,
                          fontFamily: "'Plus Jakarta Sans', sans-serif",
                          fontWeight: 700, fontSize: "11px",
                          cursor: "pointer", appearance: "none",
                          outline: "none",
                        }}
                      >
                        {STATUSES.map(s => <option key={s} value={s} style={{ background: "#1a1a2e", color: "white" }}>{s}</option>)}
                      </select>

                      {/* Actions */}
                      <button onClick={e => { e.stopPropagation(); handleEdit(c); }}
                        style={{ background: "rgba(255,255,255,0.06)", border: "none", borderRadius: "6px", padding: "6px", cursor: "pointer", color: "rgba(255,255,255,0.5)" }}>
                        <Edit2 size={13} />
                      </button>
                      <button onClick={e => { e.stopPropagation(); setDeleteId(c.id); }}
                        style={{ background: "rgba(239,68,68,0.08)", border: "none", borderRadius: "6px", padding: "6px", cursor: "pointer", color: "#f87171" }}>
                        <Trash2 size={13} />
                      </button>
                    </div>
                  </div>

                  {/* Expanded notes */}
                  {isExpanded && (
                    <div style={{
                      marginTop: "14px", paddingTop: "14px",
                      borderTop: "1px solid rgba(255,255,255,0.06)",
                    }}>
                      <div style={{ display: "flex", gap: "24px", flexWrap: "wrap", marginBottom: "10px" }}>
                        <div>
                          <span style={{ fontSize: "11px", fontWeight: 700, color: "rgba(255,255,255,0.3)", textTransform: "uppercase", letterSpacing: "0.06em" }}>Source</span>
                          <div style={{ fontSize: "13px", color: "rgba(255,255,255,0.6)", marginTop: "2px" }}>{c.source || "manual"}</div>
                        </div>
                        <div>
                          <span style={{ fontSize: "11px", fontWeight: 700, color: "rgba(255,255,255,0.3)", textTransform: "uppercase", letterSpacing: "0.06em" }}>Added</span>
                          <div style={{ fontSize: "13px", color: "rgba(255,255,255,0.6)", marginTop: "2px" }}>
                            {new Date(c.createdAt).toLocaleDateString()}
                          </div>
                        </div>
                      </div>
                      {c.notes && (
                        <div>
                          <span style={{ fontSize: "11px", fontWeight: 700, color: "rgba(255,255,255,0.3)", textTransform: "uppercase", letterSpacing: "0.06em" }}>Notes</span>
                          <p style={{ fontSize: "13px", color: "rgba(255,255,255,0.55)", marginTop: "4px", lineHeight: 1.6, whiteSpace: "pre-wrap" }}>{c.notes}</p>
                        </div>
                      )}
                      {!c.notes && (
                        <p style={{ fontSize: "13px", color: "rgba(255,255,255,0.2)", fontStyle: "italic" }}>No notes yet. Click edit to add some.</p>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}

        {/* ── Delete Confirm Modal ─────────────────────────────────────────────── */}
        {deleteId !== null && (
          <div style={{
            position: "fixed", inset: 0, zIndex: 9000,
            background: "rgba(0,0,0,0.75)", backdropFilter: "blur(8px)",
            display: "flex", alignItems: "center", justifyContent: "center", padding: "20px",
          }} onClick={() => setDeleteId(null)}>
            <div onClick={e => e.stopPropagation()} style={{
              background: "#0d0d1f",
              border: "1px solid rgba(239,68,68,0.3)",
              borderRadius: "16px", padding: "32px",
              maxWidth: "400px", width: "100%", textAlign: "center",
            }}>
              <Trash2 size={36} color="#f87171" style={{ marginBottom: "16px" }} />
              <h3 style={{ fontSize: "20px", fontWeight: 800, marginBottom: "8px" }}>Delete Contact?</h3>
              <p style={{ fontSize: "14px", color: "rgba(255,255,255,0.5)", marginBottom: "24px", lineHeight: 1.6 }}>
                This action cannot be undone. The contact will be permanently removed.
              </p>
              <div style={{ display: "flex", gap: "10px", justifyContent: "center" }}>
                <button onClick={() => deleteMutation.mutate({ id: deleteId })}
                  disabled={deleteMutation.isPending}
                  style={{
                    padding: "10px 20px", borderRadius: "8px",
                    background: "rgba(239,68,68,0.15)",
                    border: "1px solid rgba(239,68,68,0.35)",
                    cursor: "pointer", fontFamily: "'Plus Jakarta Sans', sans-serif",
                    fontWeight: 700, fontSize: "14px", color: "#f87171",
                  }}>
                  Delete
                </button>
                <button onClick={() => setDeleteId(null)}
                  style={{
                    padding: "10px 20px", borderRadius: "8px",
                    background: "rgba(255,255,255,0.06)",
                    border: "1px solid rgba(255,255,255,0.1)",
                    cursor: "pointer", fontFamily: "'Plus Jakarta Sans', sans-serif",
                    fontWeight: 700, fontSize: "14px", color: "rgba(255,255,255,0.6)",
                  }}>
                  Cancel
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
