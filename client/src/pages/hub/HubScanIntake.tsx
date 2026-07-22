/**
 * Step 1: Hub Demo — Scan Intake Form
 * Customer enters their business info to start the Revenue Pages Hub demo
 */
import { useState } from "react";
import { useLocation } from "wouter";
import { trpc } from "@/lib/trpc";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";
import { Globe, Zap, BarChart3, Users, ArrowRight, CheckCircle, Star } from "lucide-react";

const INDUSTRIES = [
  "Construction & Contractors",
  "Fleet & Transportation",
  "Real Estate",
  "Healthcare & Medical",
  "Legal Services",
  "Financial Services",
  "Restaurants & Food Service",
  "Retail & E-commerce",
  "Home Services",
  "Technology & SaaS",
  "Manufacturing",
  "Education & Training",
  "Insurance",
  "Automotive",
  "Other",
];

export default function HubScanIntake() {
  const [, navigate] = useLocation();
  const [form, setForm] = useState({
    businessName: "",
    businessUrl: "",
    email: "",
    industry: "",
    notes: "",
  });

  const startScan = trpc.hub.startScan.useMutation({
    onSuccess: (data) => {
      navigate(`/hub-demo/results/${data.orderId}`);
    },
    onError: (err) => {
      toast.error(err.message || "Scan failed");
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.businessName || !form.businessUrl || !form.email) {
      toast.error("Please fill in all required fields");
      return;
    }
    startScan.mutate(form);
  };

  return (
    <div style={{ background: "#080810", minHeight: "100vh", fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
      {/* Navbar */}
      <nav style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
        background: "rgba(8,8,16,0.95)", backdropFilter: "blur(12px)",
        borderBottom: "1px solid rgba(255,255,255,0.06)",
        padding: "0 24px", height: "64px",
        display: "flex", alignItems: "center", justifyContent: "space-between",
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <div style={{
            width: "32px", height: "32px", borderRadius: "8px",
            background: "linear-gradient(135deg, #F97316, #ea580c)",
            display: "flex", alignItems: "center", justifyContent: "center",
          }}>
            <Zap size={16} color="white" fill="white" />
          </div>
          <span style={{ fontWeight: 800, fontSize: "16px", color: "white" }}>Better Business Partners</span>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
          <span style={{ fontSize: "13px", color: "rgba(255,255,255,0.5)" }}>Revenue Pages Hub</span>
          <div style={{
            background: "rgba(249,115,22,0.15)", border: "1px solid rgba(249,115,22,0.3)",
            borderRadius: "100px", padding: "4px 12px",
            fontSize: "12px", fontWeight: 700, color: "#F97316",
          }}>DEMO</div>
        </div>
      </nav>

      <div style={{ paddingTop: "64px" }}>
        {/* Hero */}
        <section style={{
          padding: "80px 24px 60px",
          background: "linear-gradient(180deg, #0d0d1f 0%, #080810 100%)",
          position: "relative", overflow: "hidden",
        }}>
          {/* Glow */}
          <div style={{
            position: "absolute", top: "-80px", left: "50%", transform: "translateX(-50%)",
            width: "700px", height: "400px",
            background: "radial-gradient(ellipse, rgba(249,115,22,0.1) 0%, transparent 70%)",
            pointerEvents: "none",
          }} />

          <div style={{ maxWidth: "760px", margin: "0 auto", textAlign: "center", position: "relative" }}>
            {/* Badge */}
            <div style={{
              display: "inline-flex", alignItems: "center", gap: "8px",
              background: "rgba(249,115,22,0.1)", border: "1px solid rgba(249,115,22,0.25)",
              borderRadius: "100px", padding: "6px 16px", marginBottom: "28px",
            }}>
              <span style={{ width: "7px", height: "7px", background: "#22C55E", borderRadius: "50%" }} />
              <span style={{ fontSize: "13px", fontWeight: 600, color: "#F97316" }}>Free AI Website Audit — No Credit Card Required</span>
            </div>

            <h1 style={{
              fontWeight: 800, fontSize: "clamp(36px, 5vw, 60px)", lineHeight: 1.1,
              letterSpacing: "-0.03em", color: "white", margin: "0 0 20px",
            }}>
              Discover the 18 Audiences<br />
              <span style={{
                background: "linear-gradient(135deg, #F97316, #fb923c)",
                WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
              }}>Your Website Is Missing</span>
            </h1>

            <p style={{
              fontSize: "18px", color: "rgba(255,255,255,0.6)", lineHeight: 1.7,
              margin: "0 0 40px", maxWidth: "560px", marginLeft: "auto", marginRight: "auto",
            }}>
              Enter your business URL and we'll scan your site, identify every missed audience, and build you a free sample landing page — in under 60 seconds.
            </p>

            {/* Trust chips */}
            <div style={{ display: "flex", justifyContent: "center", gap: "20px", flexWrap: "wrap", marginBottom: "48px" }}>
              {[
                { icon: <CheckCircle size={14} />, text: "Free scan, no signup" },
                { icon: <Star size={14} />, text: "4.9★ from 200+ businesses" },
                { icon: <Zap size={14} />, text: "Results in 60 seconds" },
              ].map((chip, i) => (
                <div key={i} style={{
                  display: "flex", alignItems: "center", gap: "6px",
                  color: "rgba(255,255,255,0.5)", fontSize: "13px",
                }}>
                  <span style={{ color: "#F97316" }}>{chip.icon}</span>
                  {chip.text}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Form Section */}
        <section style={{ padding: "0 24px 80px" }}>
          <div style={{ maxWidth: "680px", margin: "0 auto" }}>
            <div style={{
              background: "rgba(255,255,255,0.03)",
              border: "1px solid rgba(255,255,255,0.08)",
              borderRadius: "24px",
              padding: "40px",
            }}>
              <h2 style={{ fontWeight: 800, fontSize: "22px", color: "white", margin: "0 0 8px" }}>
                Scan My Website
              </h2>
              <p style={{ fontSize: "14px", color: "rgba(255,255,255,0.45)", margin: "0 0 32px" }}>
                Takes 30–60 seconds. We'll identify your missed audiences and build your first free page.
              </p>

              <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
                {/* Business Name */}
                <div>
                  <label style={{ display: "block", fontSize: "13px", fontWeight: 600, color: "rgba(255,255,255,0.7)", marginBottom: "8px" }}>
                    Business Name <span style={{ color: "#F97316" }}>*</span>
                  </label>
                  <Input
                    value={form.businessName}
                    onChange={e => setForm(f => ({ ...f, businessName: e.target.value }))}
                    placeholder="e.g. GPS365, Wasatch Web Experts"
                    style={{
                      background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)",
                      color: "white", borderRadius: "10px", padding: "12px 16px", fontSize: "15px",
                    }}
                  />
                </div>

                {/* Website URL */}
                <div>
                  <label style={{ display: "block", fontSize: "13px", fontWeight: 600, color: "rgba(255,255,255,0.7)", marginBottom: "8px" }}>
                    Website URL <span style={{ color: "#F97316" }}>*</span>
                  </label>
                  <div style={{ position: "relative" }}>
                    <Globe size={16} style={{ position: "absolute", left: "14px", top: "50%", transform: "translateY(-50%)", color: "rgba(255,255,255,0.3)" }} />
                    <Input
                      value={form.businessUrl}
                      onChange={e => setForm(f => ({ ...f, businessUrl: e.target.value }))}
                      placeholder="gps365.us or https://yoursite.com"
                      style={{
                        background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)",
                        color: "white", borderRadius: "10px", padding: "12px 16px 12px 40px", fontSize: "15px",
                      }}
                    />
                  </div>
                </div>

                {/* Email */}
                <div>
                  <label style={{ display: "block", fontSize: "13px", fontWeight: 600, color: "rgba(255,255,255,0.7)", marginBottom: "8px" }}>
                    Email Address <span style={{ color: "#F97316" }}>*</span>
                  </label>
                  <Input
                    type="email"
                    value={form.email}
                    onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
                    placeholder="you@yourcompany.com"
                    style={{
                      background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)",
                      color: "white", borderRadius: "10px", padding: "12px 16px", fontSize: "15px",
                    }}
                  />
                </div>

                {/* Industry */}
                <div>
                  <label style={{ display: "block", fontSize: "13px", fontWeight: 600, color: "rgba(255,255,255,0.7)", marginBottom: "8px" }}>
                    Industry / Category
                  </label>
                  <select
                    value={form.industry}
                    onChange={e => setForm(f => ({ ...f, industry: e.target.value }))}
                    style={{
                      width: "100%",
                      background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)",
                      color: form.industry ? "white" : "rgba(255,255,255,0.3)",
                      borderRadius: "10px", padding: "12px 16px", fontSize: "15px",
                      outline: "none", cursor: "pointer",
                    }}
                  >
                    <option value="" style={{ background: "#0d0d1a", color: "rgba(255,255,255,0.4)" }}>Select your industry...</option>
                    {INDUSTRIES.map(ind => (
                      <option key={ind} value={ind} style={{ background: "#0d0d1a", color: "white" }}>{ind}</option>
                    ))}
                  </select>
                </div>

                {/* Notes */}
                <div>
                  <label style={{ display: "block", fontSize: "13px", fontWeight: 600, color: "rgba(255,255,255,0.7)", marginBottom: "8px" }}>
                    Optional Notes
                  </label>
                  <Textarea
                    value={form.notes}
                    onChange={e => setForm(f => ({ ...f, notes: e.target.value }))}
                    placeholder="Any specific audiences you want to target? Products or services to highlight? Goals for the hub?"
                    rows={3}
                    style={{
                      background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)",
                      color: "white", borderRadius: "10px", padding: "12px 16px", fontSize: "15px",
                      resize: "vertical",
                    }}
                  />
                </div>

                {/* Submit */}
                <button
                  type="submit"
                  disabled={startScan.isPending}
                  style={{
                    padding: "16px 32px",
                    background: startScan.isPending ? "rgba(249,115,22,0.5)" : "linear-gradient(135deg, #F97316, #ea580c)",
                    border: "none", borderRadius: "12px", cursor: startScan.isPending ? "not-allowed" : "pointer",
                    fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 800, fontSize: "17px", color: "white",
                    display: "flex", alignItems: "center", justifyContent: "center", gap: "10px",
                    boxShadow: "0 6px 30px rgba(249,115,22,0.4)",
                    transition: "all 0.2s ease",
                  }}
                >
                  {startScan.isPending ? (
                    <>
                      <div style={{
                        width: "18px", height: "18px", border: "2px solid rgba(255,255,255,0.3)",
                        borderTop: "2px solid white", borderRadius: "50%",
                        animation: "spin 0.8s linear infinite",
                      }} />
                      Scanning Your Website...
                    </>
                  ) : (
                    <>
                      Scan My Website <ArrowRight size={18} />
                    </>
                  )}
                </button>
              </form>
            </div>

            {/* Social proof below form */}
            <div style={{
              display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "16px", marginTop: "24px",
            }}>
              {[
                { stat: "847+", label: "Businesses Scanned" },
                { stat: "18", label: "Avg Missed Audiences Found" },
                { stat: "$127K", label: "Avg Revenue Opportunity Identified" },
              ].map((item, i) => (
                <div key={i} style={{
                  background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.06)",
                  borderRadius: "12px", padding: "16px", textAlign: "center",
                }}>
                  <div style={{ fontWeight: 800, fontSize: "22px", color: "#F97316" }}>{item.stat}</div>
                  <div style={{ fontSize: "12px", color: "rgba(255,255,255,0.4)", marginTop: "4px" }}>{item.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* What You'll Get */}
        <section style={{ padding: "60px 24px 80px", borderTop: "1px solid rgba(255,255,255,0.05)" }}>
          <div style={{ maxWidth: "900px", margin: "0 auto" }}>
            <div style={{ textAlign: "center", marginBottom: "48px" }}>
              <h2 style={{ fontWeight: 800, fontSize: "32px", color: "white", margin: "0 0 12px" }}>
                What You'll Get in 60 Seconds
              </h2>
              <p style={{ fontSize: "16px", color: "rgba(255,255,255,0.5)" }}>
                A complete AI-powered audit of your website's audience gaps
              </p>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "20px" }}>
              {[
                { icon: <Globe size={20} />, title: "Website Analysis", desc: "Full scan of your current positioning, services, and messaging" },
                { icon: <Users size={20} />, title: "Missed Audiences", desc: "15–20 specific customer types your site is ignoring right now" },
                { icon: <BarChart3 size={20} />, title: "Revenue Opportunity", desc: "Estimated value of each missed audience segment" },
                { icon: <Zap size={20} />, title: "Free Sample Page", desc: "A brand-matched landing page for your #1 missed audience" },
              ].map((item, i) => (
                <div key={i} style={{
                  background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.07)",
                  borderRadius: "16px", padding: "24px",
                }}>
                  <div style={{
                    width: "40px", height: "40px", borderRadius: "10px",
                    background: "rgba(249,115,22,0.15)", display: "flex", alignItems: "center", justifyContent: "center",
                    color: "#F97316", marginBottom: "14px",
                  }}>{item.icon}</div>
                  <div style={{ fontWeight: 700, fontSize: "15px", color: "white", marginBottom: "6px" }}>{item.title}</div>
                  <div style={{ fontSize: "13px", color: "rgba(255,255,255,0.45)", lineHeight: 1.5 }}>{item.desc}</div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap');
        @keyframes spin { to { transform: rotate(360deg); } }
        input::placeholder, textarea::placeholder { color: rgba(255,255,255,0.25) !important; }
        input:focus, textarea:focus, select:focus { border-color: rgba(249,115,22,0.5) !important; outline: none !important; box-shadow: 0 0 0 3px rgba(249,115,22,0.1) !important; }
      `}</style>
    </div>
  );
}
