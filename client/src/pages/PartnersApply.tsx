/**
 * /partners/apply — Quick Referral Partner Application
 *
 * Single-screen 60-second form, optimized for conversion.
 * Backed by `referralPartners.selfServeJoin` tRPC mutation.
 *
 * Flow:
 *   1. User fills 4 fields (name, email, phone, optional company).
 *   2. We POST → tRPC → DB insert + owner notification (Alma + Alma).
 *   3. Success screen surfaces their unique partner slug + commission terms.
 */
import { useMemo, useState } from "react";
import { Link } from "wouter";
import { ArrowRight, CheckCircle, DollarSign, Users, Zap, Mail, Phone, Lock, Loader2 } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PartnerKit from "@/components/PartnerKit";
import { trpc } from "@/lib/trpc";

/** Read ?rc=<code> from the current URL (client-side only). */
function useRecruitCodeFromUrl(): string {
  return useMemo(() => {
    if (typeof window === "undefined") return "";
    return new URL(window.location.href).searchParams.get("rc") ?? "";
  }, []);
}

const FONT = "'Plus Jakarta Sans', sans-serif";
const ORANGE = "#F97316";
const DARK = "#0a0a14";

export default function PartnersApply() {
  const recruitCode = useRecruitCodeFromUrl();
  const codeCheck = trpc.referralPartners.validateRecruitCode.useQuery(
    { code: recruitCode },
    { enabled: recruitCode.length > 0, retry: false }
  );

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [company, setCompany] = useState("");
  const [successSlug, setSuccessSlug] = useState<string | null>(null);

  const apply = trpc.referralPartners.selfServeJoin.useMutation({
    onSuccess: (res) => {
      if (res?.slug) setSuccessSlug(res.slug);
    },
  });

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !email.trim()) return;
    apply.mutate({
      fullName: fullName.trim(),
      email: email.trim(),
      phone: phone.trim() || undefined,
      company: company.trim() || undefined,
      recruitCode,
    });
  };

  // ----- Gate: invitation-only -----
  const showGate =
    recruitCode.length === 0 || (codeCheck.isFetched && codeCheck.data?.valid !== true);
  const gateLoading = recruitCode.length > 0 && codeCheck.isLoading;

  if (gateLoading) {
    return (
      <div style={{ background: "#fafafa", minHeight: "100vh" }}>
        <Navbar />
        <div style={{ minHeight: "60vh", display: "flex", alignItems: "center", justifyContent: "center" }}>
          <Loader2 size={28} className="animate-spin" color={ORANGE} />
        </div>
        <Footer />
      </div>
    );
  }

  if (showGate && !successSlug) {
    return (
      <div style={{ background: "#fafafa", minHeight: "100vh" }}>
        <Navbar />
        <section style={{ padding: "80px 24px", background: "linear-gradient(180deg, #fff7ed 0%, #ffffff 100%)" }}>
          <div style={{ maxWidth: 640, margin: "0 auto", textAlign: "center" }}>
            <div style={{ width: 72, height: 72, borderRadius: "50%", background: "rgba(249,115,22,0.12)", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 20px" }}>
              <Lock size={32} color={ORANGE} />
            </div>
            <h1 style={{ fontFamily: FONT, fontWeight: 900, fontSize: "clamp(28px, 4.5vw, 40px)", color: DARK, marginBottom: 12, letterSpacing: "-0.02em" }}>
              {recruitCode.length === 0 ? "This page is invitation only." : "This invite link is no longer active."}
            </h1>
            <p style={{ fontFamily: FONT, fontSize: 17, color: "rgba(0,0,0,0.65)", marginBottom: 28, lineHeight: 1.7 }}>
              The Better Business Partners referral program is closed-recruit — every partner is personally invited by Alma. If you'd like to be considered, send Alma a quick note and she'll get back to you the same day.
            </p>
            <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
              <a href="mailto:sales@wastachgroiai.com?subject=I'd like to be a Better Business Partners referral partner" style={{ padding: "14px 24px", borderRadius: 12, background: `linear-gradient(135deg, ${ORANGE}, #ea580c)`, border: "none", color: "white", fontFamily: FONT, fontWeight: 800, fontSize: 15, cursor: "pointer", textDecoration: "none", display: "inline-flex", alignItems: "center", gap: 8 }}>
                <Mail size={16} /> Email Alma
              </a>
              <a href="tel:+18016248688" style={{ padding: "14px 24px", borderRadius: 12, background: "transparent", border: `1.5px solid ${DARK}`, color: DARK, fontFamily: FONT, fontWeight: 700, fontSize: 15, cursor: "pointer", textDecoration: "none", display: "inline-flex", alignItems: "center", gap: 8 }}>
                <Phone size={16} /> 801-624-8688
              </a>
            </div>
            <Link href="/partners" style={{ display: "inline-block", marginTop: 24, color: ORANGE, fontFamily: FONT, fontSize: 14, fontWeight: 700, textDecoration: "none" }}>
              ← Read about the program
            </Link>
          </div>
        </section>
        <Footer />
      </div>
    );
  }

  if (successSlug) {
    return (
      <div style={{ background: "#fafafa", minHeight: "100vh" }}>
        <Navbar />
        <section style={{ padding: "60px 24px", background: "linear-gradient(180deg, #fff7ed 0%, #ffffff 100%)" }}>
          <div style={{ maxWidth: 720, margin: "0 auto", textAlign: "center" }}>
            <div style={{ width: 72, height: 72, borderRadius: "50%", background: "rgba(34,197,94,0.12)", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 20px" }}>
              <CheckCircle size={36} color="#22C55E" />
            </div>
            <h1 style={{ fontFamily: FONT, fontWeight: 900, fontSize: "clamp(32px, 5vw, 48px)", color: DARK, marginBottom: 12, letterSpacing: "-0.02em" }}>
              You're in. Start referring today.
            </h1>
            <p style={{ fontFamily: FONT, fontSize: 18, color: "rgba(0,0,0,0.65)", marginBottom: 28, lineHeight: 1.6 }}>
              Your partner card is live. Share the link or QR code with any business owner — we'll handle the rest.
            </p>
            <div style={{ background: DARK, color: "white", borderRadius: 14, padding: "20px 24px", marginBottom: 28, display: "inline-block" }}>
              <div style={{ fontFamily: FONT, fontSize: 11, textTransform: "uppercase", letterSpacing: "0.15em", color: ORANGE, marginBottom: 6 }}>Your Partner Link</div>
              <code style={{ fontFamily: "'Fira Code', monospace", fontSize: 16, fontWeight: 700 }}>betterbusinesspartnersllc.com/p/{successSlug}</code>
            </div>
            <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
              <Link href={`/p/${successSlug}`}>
                <button style={{ padding: "14px 24px", borderRadius: 12, background: `linear-gradient(135deg, ${ORANGE}, #ea580c)`, border: "none", color: "white", fontFamily: FONT, fontWeight: 800, fontSize: 15, cursor: "pointer", display: "inline-flex", alignItems: "center", gap: 8 }}>
                  View My Partner Card <ArrowRight size={16} />
                </button>
              </Link>
              <Link href={`/p/${successSlug}/dashboard`}>
                <button style={{ padding: "14px 24px", borderRadius: 12, background: "transparent", border: `1.5px solid ${DARK}`, color: DARK, fontFamily: FONT, fontWeight: 700, fontSize: 15, cursor: "pointer" }}>
                  Open Dashboard
                </button>
              </Link>
            </div>
          </div>
        </section>
        <PartnerKit slug={successSlug} />
        <Footer />
      </div>
    );
  }

  return (
    <div style={{ background: "#fafafa", minHeight: "100vh" }}>
      <Navbar />

      {/* Hero band */}
      <section style={{ padding: "60px 24px 30px", background: `linear-gradient(135deg, ${DARK} 0%, #1a0a05 100%)`, color: "white" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto", textAlign: "center" }}>
          <div style={{ display: "inline-flex", alignItems: "center", gap: 8, background: "rgba(249,115,22,0.15)", border: "1px solid rgba(249,115,22,0.35)", borderRadius: 999, padding: "6px 14px", marginBottom: 18 }}>
            <DollarSign size={14} color={ORANGE} />
            <span style={{ fontFamily: FONT, fontWeight: 700, fontSize: 12, color: ORANGE, letterSpacing: "0.08em", textTransform: "uppercase" }}>Referral Partner Program</span>
          </div>
          <h1 style={{ fontFamily: FONT, fontWeight: 900, fontSize: "clamp(34px, 5.5vw, 56px)", lineHeight: 1.05, letterSpacing: "-0.025em", margin: 0 }}>
            Get paid every time a business you refer signs up.
          </h1>
          <p style={{ fontFamily: FONT, fontSize: 18, color: "rgba(255,255,255,0.75)", maxWidth: 720, margin: "18px auto 0", lineHeight: 1.6 }}>
<strong style={{ color: "white" }}>30% of the $495 setup ($148.50)</strong> the month after their card clears, then <strong style={{ color: "white" }}>10% of every $495/mo ($49.50/mo) for the lifetime of the customer</strong>. Paid via Stripe — setup commissions monthly, recurring commissions quarterly. Stay active with one $3,000+ referral per year.
          </p>
        </div>
      </section>

      {/* Quick form */}
      <section style={{ padding: "40px 24px 60px" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto", display: "grid", gridTemplateColumns: "1.1fr 1fr", gap: 32, alignItems: "start" }} className="apply-grid">
          {/* Left: form */}
          <form onSubmit={onSubmit} style={{ background: "white", borderRadius: 16, padding: "28px 28px 24px", boxShadow: "0 12px 40px rgba(0,0,0,0.08)", border: "1px solid rgba(0,0,0,0.06)" }}>
            <h2 style={{ fontFamily: FONT, fontWeight: 800, fontSize: 24, color: DARK, marginBottom: 6, letterSpacing: "-0.01em" }}>Apply in 60 seconds</h2>
            <p style={{ fontFamily: FONT, fontSize: 14, color: "rgba(0,0,0,0.55)", marginBottom: 22 }}>No résumé, no interview. <strong>Instant approval</strong> — your partner card and link go live the moment you submit.</p>

            <label style={{ display: "block", fontFamily: FONT, fontSize: 12, fontWeight: 700, color: DARK, textTransform: "uppercase", letterSpacing: "0.07em", marginBottom: 6 }}>Full Name *</label>
            <input value={fullName} onChange={(e) => setFullName(e.target.value)} required minLength={2} maxLength={255} placeholder="Jane Smith" style={inputStyle} />

            <label style={{ display: "block", fontFamily: FONT, fontSize: 12, fontWeight: 700, color: DARK, textTransform: "uppercase", letterSpacing: "0.07em", marginBottom: 6, marginTop: 14 }}>Email *</label>
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required maxLength={320} placeholder="jane@example.com" style={inputStyle} />

            <label style={{ display: "block", fontFamily: FONT, fontSize: 12, fontWeight: 700, color: DARK, textTransform: "uppercase", letterSpacing: "0.07em", marginBottom: 6, marginTop: 14 }}>Phone (optional)</label>
            <input type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} maxLength={32} placeholder="(555) 123-4567" style={inputStyle} />

            <label style={{ display: "block", fontFamily: FONT, fontSize: 12, fontWeight: 700, color: DARK, textTransform: "uppercase", letterSpacing: "0.07em", marginBottom: 6, marginTop: 14 }}>Company (optional)</label>
            <input value={company} onChange={(e) => setCompany(e.target.value)} maxLength={255} placeholder="Smith Realty Group" style={inputStyle} />

            {apply.isError && (
              <div style={{ marginTop: 14, padding: "10px 12px", borderRadius: 10, background: "#fef2f2", border: "1px solid #fecaca", color: "#b91c1c", fontFamily: FONT, fontSize: 13 }}>
                Something went wrong: {apply.error?.message ?? "please try again"}
              </div>
            )}

            <button type="submit" disabled={apply.isPending} style={{ marginTop: 22, width: "100%", padding: "16px 24px", borderRadius: 12, background: apply.isPending ? "#9ca3af" : `linear-gradient(135deg, ${ORANGE}, #ea580c)`, border: "none", color: "white", fontFamily: FONT, fontWeight: 800, fontSize: 16, cursor: apply.isPending ? "wait" : "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: 8, boxShadow: "0 6px 20px rgba(249,115,22,0.35)" }}>
              {apply.isPending ? "Submitting…" : (<>Become a Partner <ArrowRight size={18} /></>)}
            </button>
            <p style={{ fontFamily: FONT, fontSize: 12, color: "rgba(0,0,0,0.45)", textAlign: "center", marginTop: 10 }}>
              By applying you agree to honest, opt-in referrals only.
            </p>
          </form>

          {/* Right: payout structure + perks */}
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            {[
              { icon: <DollarSign size={22} color={ORANGE} />, t: "30% setup + 10% lifetime", d: "$148.50 the month after your referral's $495 setup card clears, then $49.50 every month they pay — for as long as they stay a client. Setup commissions paid monthly, recurring paid quarterly via Stripe direct deposit." },
              { icon: <Users size={22} color={ORANGE} />, t: "Stay active with one $3,000+ referral per year", d: "Refer at least one paying customer who bills $3,000+ in a rolling 12 months and your subscription commissions keep flowing. New blood keeps you in." },
              { icon: <Zap size={22} color={ORANGE} />, t: "We close. You just refer.", d: "Send the lead, share your card, or scan their site — Alma runs the call, builds the offer, and closes. You collect for the life of the customer." },
            ].map((b) => (
              <div key={b.t} style={{ background: "white", borderRadius: 14, padding: "18px 20px", border: "1px solid rgba(0,0,0,0.06)", display: "flex", gap: 14, alignItems: "flex-start" }}>
                <div style={{ width: 42, height: 42, borderRadius: 10, background: "rgba(249,115,22,0.1)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>{b.icon}</div>
                <div>
                  <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 16, color: DARK }}>{b.t}</div>
                  <div style={{ fontFamily: FONT, fontSize: 13.5, color: "rgba(0,0,0,0.6)", lineHeight: 1.55, marginTop: 4 }}>{b.d}</div>
                </div>
              </div>
            ))}
            <div style={{ background: DARK, color: "white", borderRadius: 14, padding: "20px 22px" }}>
              <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 16 }}>Questions? Talk to Alma directly.</div>
              <div style={{ display: "flex", gap: 16, marginTop: 12, flexWrap: "wrap" }}>
                <a href="tel:+18016248688" style={{ display: "inline-flex", alignItems: "center", gap: 6, color: "white", textDecoration: "none", fontFamily: FONT, fontWeight: 700, fontSize: 14 }}>
                  <Phone size={14} color={ORANGE} /> 801-624-8688
                </a>
                <a href="mailto:sales@wastachgroiai.com" style={{ display: "inline-flex", alignItems: "center", gap: 6, color: "white", textDecoration: "none", fontFamily: FONT, fontWeight: 700, fontSize: 14 }}>
                  <Mail size={14} color={ORANGE} /> sales@wastachgroiai.com
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <style>{`
        @media (max-width: 900px) {
          .apply-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>

      <Footer />
    </div>
  );
}

const inputStyle: React.CSSProperties = {
  width: "100%",
  padding: "12px 14px",
  border: "1.5px solid rgba(0,0,0,0.12)",
  borderRadius: 10,
  fontFamily: FONT,
  fontSize: 15,
  color: "#0a0a14",
  background: "white",
  outline: "none",
  boxSizing: "border-box",
};
