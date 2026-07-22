/**
 * Contact — betterbusinesspartnersllc.com
 * GPS365-inspired: white bg, bold headline, contact cards, form, dark CTA
 */
import { useState } from "react";
import { Phone, Mail, MessageSquare, Clock, CheckCircle, ArrowRight, Zap } from "lucide-react";
const CONTACT_METHODS = [
  { icon: Phone, color: "#16A34A", bg: "#F0FDF4", label: "Text", value: "801-624-8688", href: "sms:+18016248688", desc: "Our team answers personally. Text is fastest." },
  { icon: Mail, color: "#2563EB", bg: "#EFF6FF", label: "Email", value: "sales@wastachgroiai.com", href: "mailto:sales@wastachgroiai.com", desc: "For detailed project inquiries." },
  { icon: MessageSquare, color: "#F97316", bg: "#FFF7ED", label: "AI Chat (24/7)", value: "Chat on the site", href: "#", desc: "Click the avatar in the bottom-right corner." },
  { icon: Clock, color: "#7C3AED", bg: "#FAF5FF", label: "Response Time", value: "Within a few hours", href: null as string | null, desc: "We respond fast — usually same day." },
];

const SERVICES = ["Website Design & Build", "AI Chatbot", "AI Phone Agent", "LinkedIn Automation", "Email Automation", "Lead Generation", "CRM Integration", "Social Media Agent", "Web App / Dashboard", "Custom / Not sure"];

const STEPS = [
  { num: "01", text: "Our team reviews your message personally — usually within a few hours." },
  { num: "02", text: "She'll reach out by phone or text to learn more about your business." },
  { num: "03", text: "We'll recommend the right solution and give you a clear quote." },
  { num: "04", text: "If it's a fit, we start building. Most sites go live in 48 hours." },
];

export default function Contact() {
  const [form, setForm] = useState({ name: "", business: "", phone: "", email: "", website: "", service: "", message: "" });
  const [submitted, setSubmitted] = useState(false);
  const handleSubmit = (e: React.FormEvent) => { e.preventDefault(); setSubmitted(true); };

  return (
    <div style={{ background: "#f8f7f4", minHeight: "100vh" }}>
      {/* Buy-now band */}
      <div style={{ background: "linear-gradient(90deg, #F97316, #ea580c)", padding: "14px 24px", textAlign: "center" }}>
        <a href="/start" style={{ color: "white", textDecoration: "none", fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 800, fontSize: "15px" }}>
          Ready to buy? Skip the form — Start your $395/mo site now →
        </a>
      </div>
      {/* ── HERO ─────────────────────────────────────────────────────────────── */}
      <section style={{ background: "white", padding: "5rem 1.5rem 4rem", borderBottom: "1px solid #E5E7EB", textAlign: "center" }}>
        <div style={{ maxWidth: 700, margin: "0 auto" }}>
          <div style={{ display: "inline-flex", alignItems: "center", gap: "8px", background: "#FFF7ED", border: "1px solid #FED7AA", borderRadius: "100px", padding: "6px 14px", marginBottom: "1.5rem" }}>
            <Zap size={13} color="#F97316" />
            <span style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: "13px", color: "#F97316" }}>We respond fast — usually same day</span>
          </div>
          <h1 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 900, fontSize: "clamp(2.25rem, 4.5vw, 3.5rem)", lineHeight: 1.08, letterSpacing: "-0.03em", color: "#111827", margin: "0 0 1.25rem" }}>
            LET'S BUILD SOMETHING<br />
            <span style={{ color: "#F97316", fontStyle: "italic" }}>THAT MAKES YOU MONEY.</span>
          </h1>
          <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: "1.125rem", color: "#6B7280", lineHeight: 1.7, maxWidth: 520, margin: "0 auto" }}>
            Tell us about your business. No pressure, no sales pitch — just a real conversation about what you need.
          </p>
        </div>
      </section>

      {/* ── CONTACT CARDS ────────────────────────────────────────────────────── */}
      <section style={{ background: "#f8f7f4", padding: "3rem 1.5rem 0" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "1rem" }} className="grid-cols-2 lg:grid-cols-4">
          {CONTACT_METHODS.map(m => {
            const Icon = m.icon;
            return (
              <div key={m.label} style={{ background: "white", borderRadius: "1rem", padding: "1.5rem", border: "1.5px solid #E5E7EB", transition: "all 0.2s ease" }}
                onMouseEnter={e => { (e.currentTarget as HTMLElement).style.borderColor = m.color; (e.currentTarget as HTMLElement).style.boxShadow = `0 8px 24px ${m.color}18`; (e.currentTarget as HTMLElement).style.transform = "translateY(-3px)"; }}
                onMouseLeave={e => { (e.currentTarget as HTMLElement).style.borderColor = "#E5E7EB"; (e.currentTarget as HTMLElement).style.boxShadow = "none"; (e.currentTarget as HTMLElement).style.transform = "none"; }}>
                <div style={{ width: "2.5rem", height: "2.5rem", background: m.bg, borderRadius: "0.75rem", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: "0.875rem" }}>
                  <Icon size={18} color={m.color} />
                </div>
                <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: "11px", color: "#9CA3AF", textTransform: "uppercase", letterSpacing: "0.06em", marginBottom: "4px" }}>{m.label}</p>
                {m.href ? (
                  <a href={m.href} style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 800, fontSize: "15px", color: m.color, textDecoration: "none", display: "block", marginBottom: "4px" }}>{m.value}</a>
                ) : (
                  <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 800, fontSize: "15px", color: m.color, marginBottom: "4px" }}>{m.value}</p>
                )}
                <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: "12.5px", color: "#9CA3AF", lineHeight: 1.5 }}>{m.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* ── FORM + STEPS ─────────────────────────────────────────────────────── */}
      <section style={{ background: "#f8f7f4", padding: "3rem 1.5rem 5rem" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", display: "grid", gridTemplateColumns: "1fr 1fr", gap: "3rem", alignItems: "start" }} className="grid-cols-1 lg:grid-cols-2">
          {/* Form */}
          <div>
            <h2 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 900, fontSize: "1.75rem", color: "#111827", letterSpacing: "-0.025em", marginBottom: "0.5rem" }}>Send us a message</h2>
            <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: "0.9375rem", color: "#6B7280", marginBottom: "2rem" }}>We'll get back to you within a few hours.</p>

            {submitted ? (
              <div style={{ background: "#F0FDF4", border: "1.5px solid #BBF7D0", borderRadius: "1rem", padding: "2.5rem", textAlign: "center" }}>
                <CheckCircle size={40} color="#16A34A" style={{ margin: "0 auto 1rem" }} />
                <h3 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 800, fontSize: "1.25rem", color: "#111827", marginBottom: "0.5rem" }}>Message received!</h3>
                <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", color: "#6B7280" }}>Someone will reach out within a few hours. Check your phone.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} style={{ background: "white", borderRadius: "1.25rem", padding: "2rem", border: "1.5px solid #E5E7EB", display: "flex", flexDirection: "column", gap: "1rem" }}>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
                  <div>
                    <label style={{ display: "block", fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 600, fontSize: "14px", color: "#374151", marginBottom: "6px" }}>Your Name *</label>
                    <input className="ht-input" required placeholder="John Smith" value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} />
                  </div>
                  <div>
                    <label style={{ display: "block", fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 600, fontSize: "14px", color: "#374151", marginBottom: "6px" }}>Business Name *</label>
                    <input className="ht-input" required placeholder="Your Business" value={form.business} onChange={e => setForm(f => ({ ...f, business: e.target.value }))} />
                  </div>
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
                  <div>
                    <label style={{ display: "block", fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 600, fontSize: "14px", color: "#374151", marginBottom: "6px" }}>Phone *</label>
                    <input className="ht-input" required placeholder="(555) 000-0000" value={form.phone} onChange={e => setForm(f => ({ ...f, phone: e.target.value }))} />
                  </div>
                  <div>
                    <label style={{ display: "block", fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 600, fontSize: "14px", color: "#374151", marginBottom: "6px" }}>Email *</label>
                    <input className="ht-input" type="email" required placeholder="you@business.com" value={form.email} onChange={e => setForm(f => ({ ...f, email: e.target.value }))} />
                  </div>
                </div>
                <div>
                  <label style={{ display: "block", fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 600, fontSize: "14px", color: "#374151", marginBottom: "6px" }}>What do you need?</label>
                  <select className="ht-input" value={form.service} onChange={e => setForm(f => ({ ...f, service: e.target.value }))}>
                    <option value="">Select a service...</option>
                    {SERVICES.map(s => <option key={s} value={s}>{s}</option>)}
                  </select>
                </div>
                <div>
                  <label style={{ display: "block", fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 600, fontSize: "14px", color: "#374151", marginBottom: "6px" }}>Tell us about your business</label>
                  <textarea className="ht-input" rows={4} placeholder="What does your business do? What's your biggest challenge right now?" value={form.message} onChange={e => setForm(f => ({ ...f, message: e.target.value }))} style={{ resize: "vertical" }} />
                </div>
                <button type="submit" style={{ background: "#F97316", color: "white", border: "none", borderRadius: "2rem", padding: "15px 28px", fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 800, fontSize: "16px", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: "8px", boxShadow: "0 4px 16px rgba(249,115,22,0.35)", transition: "all 0.15s ease" }}
                  onMouseEnter={e => { (e.currentTarget as HTMLElement).style.transform = "translateY(-2px)"; }}
                  onMouseLeave={e => { (e.currentTarget as HTMLElement).style.transform = "none"; }}>
                  Send Message <ArrowRight size={16} />
                </button>
              </form>
            )}
          </div>

          {/* Steps */}
          <div>
            <h2 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 900, fontSize: "1.75rem", color: "#111827", letterSpacing: "-0.025em", marginBottom: "0.5rem" }}>What happens next?</h2>
            <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: "0.9375rem", color: "#6B7280", marginBottom: "2rem" }}>No runaround. No automated responses. Just real humans.</p>
            <div style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
              {STEPS.map((step, i) => (
                <div key={i} style={{ display: "flex", gap: "1rem", alignItems: "flex-start" }}>
                  <div style={{ width: "2.75rem", height: "2.75rem", background: "#F97316", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                    <span style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 900, fontSize: "13px", color: "white" }}>{step.num}</span>
                  </div>
                  <div style={{ background: "white", borderRadius: "1rem", padding: "1rem 1.25rem", border: "1.5px solid #E5E7EB", flex: 1 }}>
                    <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: "14.5px", color: "#374151", lineHeight: 1.6, margin: 0 }}>{step.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── DARK CTA ─────────────────────────────────────────────────────────── */}
      <section style={{ background: "#111827", padding: "5rem 1.5rem", textAlign: "center" }}>
        <div style={{ maxWidth: 700, margin: "0 auto" }}>
          <h2 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 900, fontSize: "clamp(2rem, 4vw, 3rem)", color: "white", letterSpacing: "-0.025em", lineHeight: 1.1, marginBottom: "1rem" }}>
            PREFER TO TALK? <span style={{ color: "#F97316", fontStyle: "italic" }}>CALL US.</span>
          </h2>
          <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: "1.125rem", color: "rgba(255,255,255,0.7)", marginBottom: "2.5rem" }}>
            Our team picks up. Real conversation, real answers, no scripts.
          </p>
          <a href="sms:+18016248688" style={{ display: "inline-flex", alignItems: "center", gap: "10px", background: "#F97316", color: "white", textDecoration: "none", borderRadius: "2rem", padding: "16px 32px", fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 800, fontSize: "18px", boxShadow: "0 6px 24px rgba(249,115,22,0.4)", transition: "all 0.15s ease" }}
            onMouseEnter={e => { (e.currentTarget as HTMLElement).style.transform = "translateY(-2px)"; }}
            onMouseLeave={e => { (e.currentTarget as HTMLElement).style.transform = "none"; }}>
            <Phone size={20} /> 801-624-8688
          </a>
        </div>
      </section>
    </div>
  );
}
