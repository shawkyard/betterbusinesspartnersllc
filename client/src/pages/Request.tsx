/* ============================================================
   Request a Build — Notion-inspired
   Clean white, simple honest form, Plus Jakarta Sans.
   Accent: orange #F97316.
   ============================================================ */
import { useState } from "react";
import { Link } from "wouter";
const SYSTEM_TYPES = [
  "Managed IT / Tech Services", "GPS / Fleet Tracking", "Loyalty / CRM Platform",
  "Healthcare / Medical Practice", "Contractor / Trades", "Retail / E-commerce",
  "Restaurant / Food Service", "Real Estate", "Professional Services", "Other / Custom",
];

const TIMELINES = ["ASAP (1–3 days)", "This week", "This month", "Just exploring"];

const STEPS = [
  { num: "01", title: "Tell us about your business", body: "Fill out the form below. Takes about 2 minutes." },
  { num: "02", title: "We recommend the right system", body: "We'll match you with the best website blueprint for your industry." },
  { num: "03", title: "We customize and launch", body: "Your site is live in 1–3 days. Then we maintain it monthly." },
];

export default function Request() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: "", company: "", email: "", phone: "", systemType: "", timeline: "", summary: "" });

  const set = (k: string, v: string) => setForm(f => ({ ...f, [k]: v }));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const inputStyle: React.CSSProperties = {
    width: "100%",
    padding: "0.625rem 0.875rem",
    borderRadius: "0.5rem",
    border: "1.5px solid #E5E7EB",
    fontFamily: "'Plus Jakarta Sans', sans-serif",
    fontSize: "0.9375rem",
    color: "#111827",
    background: "white",
    outline: "none",
    transition: "border-color 0.15s ease",
    boxSizing: "border-box",
  };

  const labelStyle: React.CSSProperties = {
    display: "block",
    fontFamily: "'Plus Jakarta Sans', sans-serif",
    fontWeight: 600,
    fontSize: "0.875rem",
    color: "#374151",
    marginBottom: "0.375rem",
  };

  return (
    <div style={{ background: "white", minHeight: "100vh" }}>
      {/* Header */}
      <section style={{ paddingTop: "4rem", paddingBottom: "3rem", borderBottom: "2px solid #E5E7EB" }}>
        <div style={{ maxWidth: 760, margin: "0 auto", padding: "0 1.5rem" }}>
          <span style={{ display: "inline-block", padding: "0.3rem 0.875rem", borderRadius: 9999, background: "#FFF7ED", border: "1px solid #FED7AA", fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 600, fontSize: "0.75rem", color: "#F97316", marginBottom: "1.25rem" }}>
            Get started
          </span>
          <h1 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 800, fontSize: "clamp(2rem, 5vw, 2.75rem)", color: "#111827", lineHeight: 1.15, marginBottom: "1rem", letterSpacing: "-0.025em" }}>
            Let's build your site.
          </h1>
          <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: "1.0625rem", color: "#6B7280", lineHeight: 1.7, maxWidth: 520 }}>
            Tell us about your business and we'll have your AI Website Sales System ready in as little as 24 hours. Starting at $495 setup + $199/month — we build everything and hand you the keys.
          </p>
        </div>
      </section>

      {/* How it works */}
      <section style={{ padding: "2.5rem 1.5rem", borderBottom: "2px solid #E5E7EB" }}>
        <div style={{ maxWidth: 900, margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(1, 1fr)", gap: "1rem" }} className="sm:grid-cols-3">
          {STEPS.map(step => (
            <div key={step.num} style={{ padding: "1.25rem", borderRadius: "0.75rem", background: "#F9FAFB", border: "1.5px solid #E5E7EB" }}>
              <span style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 800, fontSize: "1.5rem", color: "#F97316", display: "block", marginBottom: "0.5rem" }}>{step.num}</span>
              <h3 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: "0.9375rem", color: "#111827", marginBottom: "0.375rem" }}>{step.title}</h3>
              <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: "0.8125rem", color: "#6B7280", lineHeight: 1.6 }}>{step.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Form */}
      <section style={{ padding: "4rem 1.5rem" }}>
        <div style={{ maxWidth: 640, margin: "0 auto" }}>
          {submitted ? (
            <div style={{ textAlign: "center", padding: "4rem 2rem", background: "#F0FDF4", borderRadius: "1rem", border: "1px solid #BBF7D0" }}>
              <span style={{ fontSize: "3rem", display: "block", marginBottom: "1rem" }}>🎉</span>
              <h2 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 800, fontSize: "1.5rem", color: "#111827", marginBottom: "0.75rem" }}>
                We got it! Talk soon.
              </h2>
              <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: "1rem", color: "#6B7280", lineHeight: 1.7, marginBottom: "2rem" }}>
                We'll review your request and reach out within 1 business day to discuss your site and get things moving.
              </p>
              <div style={{ display: "flex", justifyContent: "center", gap: "0.75rem", flexWrap: "wrap" }}>
                <Link href="/clients">
                  <button style={{ padding: "0.75rem 1.5rem", borderRadius: "0.625rem", background: "#111827", color: "white", fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: "0.9375rem", border: "none", cursor: "pointer" }}>
                    See our work →
                  </button>
                </Link>
                <Link href="/">
                  <button style={{ padding: "0.75rem 1.5rem", borderRadius: "0.625rem", background: "white", color: "#374151", fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 600, fontSize: "0.9375rem", border: "1.5px solid #E5E7EB", cursor: "pointer" }}>
                    Back to home
                  </button>
                </Link>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
                <div>
                  <label style={labelStyle}>Your name</label>
                  <input required type="text" value={form.name} onChange={e => set("name", e.target.value)} placeholder="Jane Smith" style={inputStyle}
                    onFocus={e => (e.target as HTMLInputElement).style.borderColor = "#F97316"}
                    onBlur={e => (e.target as HTMLInputElement).style.borderColor = "#E5E7EB"} />
                </div>
                <div>
                  <label style={labelStyle}>Business name</label>
                  <input required type="text" value={form.company} onChange={e => set("company", e.target.value)} placeholder="Acme Co." style={inputStyle}
                    onFocus={e => (e.target as HTMLInputElement).style.borderColor = "#F97316"}
                    onBlur={e => (e.target as HTMLInputElement).style.borderColor = "#E5E7EB"} />
                </div>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
                <div>
                  <label style={labelStyle}>Email</label>
                  <input required type="email" value={form.email} onChange={e => set("email", e.target.value)} placeholder="jane@acme.com" style={inputStyle}
                    onFocus={e => (e.target as HTMLInputElement).style.borderColor = "#F97316"}
                    onBlur={e => (e.target as HTMLInputElement).style.borderColor = "#E5E7EB"} />
                </div>
                <div>
                  <label style={labelStyle}>Phone (optional)</label>
                  <input type="tel" value={form.phone} onChange={e => set("phone", e.target.value)} placeholder="(801) 555-0100" style={inputStyle}
                    onFocus={e => (e.target as HTMLInputElement).style.borderColor = "#F97316"}
                    onBlur={e => (e.target as HTMLInputElement).style.borderColor = "#E5E7EB"} />
                </div>
              </div>
              <div>
                <label style={labelStyle}>What type of site do you need?</label>
                <select required value={form.systemType} onChange={e => set("systemType", e.target.value)} style={{ ...inputStyle, cursor: "pointer" }}
                  onFocus={e => (e.target as HTMLSelectElement).style.borderColor = "#F97316"}
                  onBlur={e => (e.target as HTMLSelectElement).style.borderColor = "#E5E7EB"}>
                  <option value="">Select a category...</option>
                  {SYSTEM_TYPES.map(t => <option key={t} value={t}>{t}</option>)}
                </select>
              </div>
              <div>
                <label style={labelStyle}>When do you need it?</label>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem" }}>
                  {TIMELINES.map(t => (
                    <button key={t} type="button" onClick={() => set("timeline", t)} style={{
                      padding: "0.4rem 0.875rem",
                      borderRadius: 9999,
                      border: "1.5px solid",
                      borderColor: form.timeline === t ? "#F97316" : "#E5E7EB",
                      background: form.timeline === t ? "#FFF7ED" : "white",
                      fontFamily: "'Plus Jakarta Sans', sans-serif",
                      fontWeight: 600,
                      fontSize: "0.8125rem",
                      color: form.timeline === t ? "#F97316" : "#6B7280",
                      cursor: "pointer",
                    }}>
                      {t}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <label style={labelStyle}>Tell us about your business</label>
                <textarea required value={form.summary} onChange={e => set("summary", e.target.value)}
                  placeholder="What does your business do? Who are your customers? What's your biggest goal for the website?"
                  rows={4} style={{ ...inputStyle, resize: "vertical" }}
                  onFocus={e => (e.target as HTMLTextAreaElement).style.borderColor = "#F97316"}
                  onBlur={e => (e.target as HTMLTextAreaElement).style.borderColor = "#E5E7EB"} />
              </div>

              {/* Pricing note */}
              <div style={{ padding: "1rem", borderRadius: "0.625rem", background: "#F9FAFB", border: "1px solid #E5E7EB" }}>
                <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: "0.8125rem", color: "#6B7280", lineHeight: 1.6 }}>
                  <strong style={{ color: "#111827" }}>Pricing:</strong> AI Website Sales System: $495 setup + $199/month. AI Agents: $199 down + $99/month each. Custom enterprise builds may require a custom quote.
                </p>
              </div>

              <button type="submit" style={{ padding: "0.875rem 2rem", borderRadius: "0.625rem", background: "#111827", color: "white", fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: "1rem", border: "none", cursor: "pointer", width: "100%" }}>
                Submit request →
              </button>
            </form>
          )}
        </div>
      </section>
    </div>
  );
}
