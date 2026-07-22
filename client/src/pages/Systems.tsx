/* ============================================================
   Systems Directory — Notion-inspired
   Clean white, filter chips, generous spacing.
   Font: Plus Jakarta Sans. Accent: orange #F97316.
   ============================================================ */
import { useState, useMemo } from "react";
import { Search, Grid3X3, List, X } from "lucide-react";
import SystemCard from "@/components/SystemCard";
import { SYSTEMS, CATEGORIES } from "@/lib/systems-data";

export default function Systems() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [status, setStatus] = useState("All");
  const [view, setView] = useState<"grid" | "list">("grid");

  const filtered = useMemo(() => {
    return SYSTEMS.filter(s => {
      const q = search.toLowerCase();
      const matchSearch = !q || s.title.toLowerCase().includes(q) || s.description.toLowerCase().includes(q) || s.category.toLowerCase().includes(q) || (s.tags || []).some(t => t.toLowerCase().includes(q));
      const matchCat = category === "All" || s.category === category;
      const matchStatus = status === "All" || s.status === status;
      return matchSearch && matchCat && matchStatus;
    });
  }, [search, category, status]);

  const liveCount = SYSTEMS.filter(s => s.status === "Live").length;

  return (
    <div style={{ background: "white", minHeight: "100vh" }}>
      {/* Header */}
      <section style={{ background: "white", paddingTop: "4rem", paddingBottom: "3rem", borderBottom: "2px solid #E5E7EB" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 1.5rem" }}>
          <div style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem", padding: "0.3rem 0.75rem", borderRadius: 9999, background: "#ECFDF5", border: "1px solid #A7F3D0", marginBottom: "0.875rem" }}>
            <span style={{ width: 7, height: 7, borderRadius: "50%", background: "#10B981", display: "inline-block" }} />
            <span style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 600, fontSize: "0.75rem", color: "#059669" }}>{liveCount} live now</span>
          </div>
          <h1 className="ht-headline-lg" style={{ marginBottom: "0.75rem" }}>
            Every system we build.
          </h1>
          <p className="ht-body" style={{ maxWidth: 520, marginBottom: "2rem" }}>
            {SYSTEMS.length} proven website systems across {CATEGORIES.length - 1} industries. Pick one and we'll customize it for your business.
          </p>

          {/* Search */}
          <div style={{ position: "relative", maxWidth: 480, marginBottom: "1.25rem" }}>
            <Search size={16} style={{ position: "absolute", left: "0.875rem", top: "50%", transform: "translateY(-50%)", color: "#9CA3AF", pointerEvents: "none" }} />
            <input
              type="text"
              placeholder="Search by name, category, or industry..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              style={{
                width: "100%",
                padding: "0.625rem 2.25rem 0.625rem 2.5rem",
                borderRadius: "0.625rem",
                border: "1.5px solid #E5E7EB",
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontSize: "0.9375rem",
                color: "#111827",
                background: "white",
                outline: "none",
              }}
              onFocus={e => (e.target as HTMLInputElement).style.borderColor = "#F97316"}
              onBlur={e => (e.target as HTMLInputElement).style.borderColor = "#E5E7EB"}
            />
            {search && (
              <button onClick={() => setSearch("")} style={{ position: "absolute", right: "0.75rem", top: "50%", transform: "translateY(-50%)", background: "none", border: "none", cursor: "pointer", color: "#9CA3AF", display: "flex" }}>
                <X size={15} />
              </button>
            )}
          </div>

          {/* Category chips */}
          <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem" }}>
            {CATEGORIES.map(cat => (
              <button
                key={cat}
                onClick={() => setCategory(cat)}
                style={{
                  padding: "0.3rem 0.75rem",
                  borderRadius: 9999,
                  border: "1.5px solid",
                  borderColor: category === cat ? "#F97316" : "#E5E7EB",
                  background: category === cat ? "#FFF7ED" : "white",
                  fontFamily: "'Plus Jakarta Sans', sans-serif",
                  fontWeight: 600,
                  fontSize: "0.8125rem",
                  color: category === cat ? "#F97316" : "#6B7280",
                  cursor: "pointer",
                  transition: "all 0.15s ease",
                }}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Results */}
      <section style={{ paddingTop: "2.5rem", paddingBottom: "5rem" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 1.5rem" }}>

          {/* Toolbar */}
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "1.5rem", flexWrap: "wrap", gap: "0.75rem" }}>
            <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: "0.875rem", color: "#9CA3AF" }}>
              <span style={{ fontWeight: 700, color: "#111827" }}>{filtered.length}</span> system{filtered.length !== 1 ? "s" : ""}
              {(search || category !== "All" || status !== "All") && (
                <button onClick={() => { setSearch(""); setCategory("All"); setStatus("All"); }} style={{ marginLeft: "0.75rem", fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 600, fontSize: "0.8125rem", color: "#F97316", background: "none", border: "none", cursor: "pointer" }}>
                  Clear filters
                </button>
              )}
            </p>
            <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
              <select
                value={status}
                onChange={e => setStatus(e.target.value)}
                style={{ padding: "0.375rem 0.75rem", borderRadius: "0.5rem", border: "1.5px solid #E5E7EB", fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: "0.8125rem", color: "#374151", background: "white", cursor: "pointer", outline: "none" }}
              >
                <option value="All">All statuses</option>
                <option value="Live">Live</option>
                <option value="In Development">In Development</option>
                <option value="Coming Soon">Coming Soon</option>
              </select>
              <div style={{ display: "flex", border: "1.5px solid #E5E7EB", borderRadius: "0.5rem", overflow: "hidden" }}>
                {(["grid", "list"] as const).map(v => (
                  <button key={v} onClick={() => setView(v)} style={{ padding: "0.375rem 0.625rem", background: view === v ? "#F9FAFB" : "white", border: "none", cursor: "pointer", color: view === v ? "#111827" : "#9CA3AF", display: "flex", alignItems: "center" }}>
                    {v === "grid" ? <Grid3X3 size={15} /> : <List size={15} />}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Results */}
          {filtered.length === 0 ? (
            <div style={{ textAlign: "center", padding: "5rem 1rem" }}>
              <span style={{ fontSize: "3rem", display: "block", marginBottom: "1rem" }}>🔍</span>
              <h3 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: "1.25rem", color: "#111827", marginBottom: "0.5rem" }}>No systems found</h3>
              <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: "0.9375rem", color: "#9CA3AF" }}>Try adjusting your search or filters.</p>
            </div>
          ) : view === "grid" ? (
            <div style={{ display: "grid", gridTemplateColumns: "repeat(1, 1fr)", gap: "1.25rem" }} className="sm:grid-cols-2 lg:grid-cols-3">
              {filtered.map(system => <SystemCard key={system.id} system={system} />)}
            </div>
          ) : (
            <div style={{ display: "flex", flexDirection: "column", gap: "0.625rem" }}>
              {filtered.map(system => <SystemCard key={system.id} system={system} variant="list" />)}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
