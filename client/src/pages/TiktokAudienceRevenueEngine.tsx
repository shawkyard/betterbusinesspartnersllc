/**
 * TikTok Limited Time Audience Revenue Engine™ Blowout Funnel
 *
 * Route: /tiktok-audience-revenue-engine
 *
 * This page is the destination for paid TikTok traffic ONLY. It is designed
 * for instant on-the-spot Stripe conversion at $695 setup + $395/mo for 12
 * months (regularly $3,595 setup + $695/mo).
 *
 * Hard rules enforced here, locked by Scott via paste 2026-05-30:
 *  - The countdown runs to a SINGLE FIXED admin-configured expiration
 *    timestamp in shared/tiktokBlowout.ts. It does NOT reset for each visitor.
 *  - When the campaign expires, every checkout CTA is hidden and replaced by
 *    "This limited time offer has ended" + a link to /pricing.
 *  - No chatbot is included in this package.
 *  - No fake testimonials, no fake customer counts, no fake slot limits.
 *  - The page does not redesign other parts of the site.
 *  - Stripe checkout works without scheduling a consultation first.
 */

import { useEffect, useMemo, useState } from "react";
import { Link } from "wouter";
import {
  ArrowRight,
  Check,
  Clock,
  Sparkles,
  Target,
  Zap,
  ShieldCheck,
  Phone,
  Mail,
  MessageSquare,
  X,
} from "lucide-react";
import { trpc } from "@/lib/trpc";
import {
  BLOWOUT_MONTHLY_BILL_CYCLES,
  BLOWOUT_MONTHLY_USD,
  BLOWOUT_SETUP_USD,
  CAMPAIGN_ENDS_AT_DISPLAY,
  CAMPAIGN_ENDS_AT_UTC,
  MONTHLY_SAVINGS_USD,
  REGULAR_MONTHLY_USD,
  REGULAR_SETUP_USD,
  SETUP_SAVINGS_USD,
  TIKTOK_COPY,
  breakdownCountdown,
  msUntilCampaignEnds,
  type TiktokIntakeFields,
  type TiktokUtmPayload,
} from "../../../shared/tiktokBlowout";

// ─── Design tokens (match BBP premium dark + orange) ─────────────────────────
const FONT = "'Plus Jakarta Sans', sans-serif";
const BG = "#080810";
const PANEL = "#0d0d1f";
const ORANGE = "#F97316";
const GREEN = "#22C55E";
const TEXT = "white";
const MUTED = "rgba(255,255,255,0.65)";
const DIM = "rgba(255,255,255,0.45)";

// ─── UTM capture helper (reads URL on first mount) ───────────────────────────
function captureUtmFromUrl(): TiktokUtmPayload {
  if (typeof window === "undefined") return {};
  const sp = new URLSearchParams(window.location.search);
  return {
    source: sp.get("utm_source") ?? undefined,
    medium: sp.get("utm_medium") ?? undefined,
    campaign: sp.get("utm_campaign") ?? undefined,
    creative: sp.get("utm_creative") ?? undefined,
    referrer:
      typeof document !== "undefined" && document.referrer
        ? document.referrer
        : undefined,
  };
}

// ─── Fixed campaign countdown — reads CAMPAIGN_ENDS_AT_UTC, NOT visit time ───
function useCampaignCountdown() {
  const endMs = useMemo(
    () => new Date(CAMPAIGN_ENDS_AT_UTC).getTime(),
    [],
  );
  const [ms, setMs] = useState<number>(() => msUntilCampaignEnds());

  useEffect(() => {
    const tick = () => setMs(endMs - Date.now());
    tick();
    const id = window.setInterval(tick, 1_000);
    return () => window.clearInterval(id);
  }, [endMs]);

  const broken = breakdownCountdown(ms);
  return { ...broken, expired: ms <= 0 };
}

// ─── TikTok pixel + GA placeholders ──────────────────────────────────────────
declare global {
  interface Window {
    ttq?: { track: (event: string, params?: Record<string, unknown>) => void };
    gtag?: (...args: unknown[]) => void;
  }
}

function track(event: string, params?: Record<string, unknown>) {
  try {
    if (typeof window === "undefined") return;
    if (window.ttq?.track) window.ttq.track(event, params);
    if (window.gtag) window.gtag("event", event, params);
    // eslint-disable-next-line no-console
    console.log("[tiktok-blowout]", event, params ?? {});
  } catch {
    // best-effort
  }
}

// ─── Countdown badge ─────────────────────────────────────────────────────────
function CountdownBadge({
  days,
  hours,
  minutes,
  seconds,
  expired,
  compact = false,
}: {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  expired: boolean;
  compact?: boolean;
}) {
  if (expired) {
    return (
      <div
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: 10,
          padding: compact ? "8px 14px" : "14px 22px",
          borderRadius: 14,
          background: "rgba(239,68,68,0.12)",
          border: "1px solid rgba(239,68,68,0.4)",
          color: "#FCA5A5",
          fontFamily: FONT,
          fontWeight: 700,
          fontSize: compact ? 13 : 15,
        }}
      >
        <Clock size={compact ? 16 : 18} />
        {TIKTOK_COPY.expiredHeading}
      </div>
    );
  }
  const pill = (label: string, value: number) => (
    <div
      style={{
        background: "rgba(0,0,0,0.45)",
        border: "1px solid rgba(249,115,22,0.4)",
        borderRadius: 10,
        padding: compact ? "6px 10px" : "10px 14px",
        minWidth: compact ? 56 : 76,
        textAlign: "center",
      }}
    >
      <div
        style={{
          fontFamily: FONT,
          fontWeight: 800,
          fontSize: compact ? 18 : 28,
          color: ORANGE,
          lineHeight: 1,
        }}
      >
        {value.toString().padStart(2, "0")}
      </div>
      <div
        style={{
          fontFamily: FONT,
          fontWeight: 600,
          fontSize: compact ? 9 : 11,
          color: DIM,
          marginTop: 4,
          letterSpacing: "0.08em",
          textTransform: "uppercase",
        }}
      >
        {label}
      </div>
    </div>
  );
  return (
    <div
      style={{
        display: "inline-flex",
        gap: compact ? 6 : 10,
        alignItems: "center",
        flexWrap: "wrap",
        justifyContent: "center",
      }}
    >
      {days > 0 && (
        <>
          {pill(days === 1 ? "day" : "days", days)}
          <span
            style={{
              color: ORANGE,
              fontFamily: FONT,
              fontWeight: 800,
              fontSize: compact ? 18 : 24,
            }}
          >
            :
          </span>
        </>
      )}
      {pill("hrs", hours)}
      <span
        style={{
          color: ORANGE,
          fontFamily: FONT,
          fontWeight: 800,
          fontSize: compact ? 18 : 24,
        }}
      >
        :
      </span>
      {pill("min", minutes)}
      <span
        style={{
          color: ORANGE,
          fontFamily: FONT,
          fontWeight: 800,
          fontSize: compact ? 18 : 24,
        }}
      >
        :
      </span>
      {pill("sec", seconds)}
    </div>
  );
}

// ─── Intake modal (collects fields, then opens Stripe in new tab) ────────────
function IntakeModal({
  open,
  onClose,
  utm,
}: {
  open: boolean;
  onClose: () => void;
  utm: TiktokUtmPayload;
}) {
  const [form, setForm] = useState<TiktokIntakeFields>({
    fullName: "",
    businessName: "",
    email: "",
    phone: "",
    currentWebsite: "",
    industry: "",
    businessLocation: "",
    primaryService: "",
    preferredContact: "Text",
    agreement: false,
  });
  const [error, setError] = useState<string | null>(null);

  const checkout = trpc.stripe.createTiktokBlowoutCheckout.useMutation({
    onSuccess: ({ url }) => {
      if (!url) {
        setError("Stripe did not return a checkout URL. Please try again.");
        return;
      }
      track("BlowoutCheckoutOpened", { setup: BLOWOUT_SETUP_USD });
      window.open(url, "_blank", "noopener");
    },
    onError: (e) => setError(e.message),
  });

  if (!open) return null;

  const set = <K extends keyof TiktokIntakeFields>(
    k: K,
    v: TiktokIntakeFields[K],
  ) => setForm((f) => ({ ...f, [k]: v }));

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (!form.agreement) {
      setError("Please confirm the offer terms before continuing.");
      return;
    }
    track("BlowoutFormSubmit");
    checkout.mutate({
      origin: window.location.origin,
      fullName: form.fullName,
      businessName: form.businessName,
      email: form.email,
      phone: form.phone,
      currentWebsite: form.currentWebsite,
      industry: form.industry,
      businessLocation: form.businessLocation,
      primaryService: form.primaryService,
      preferredContact: form.preferredContact,
      agreement: true as const,
      utm,
    });
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 10_000,
        background: "rgba(0,0,0,0.85)",
        backdropFilter: "blur(10px)",
        display: "flex",
        alignItems: "flex-start",
        justifyContent: "center",
        padding: "40px 16px",
        overflowY: "auto",
      }}
      onClick={onClose}
    >
      <form
        onClick={(e) => e.stopPropagation()}
        onSubmit={submit}
        style={{
          background: PANEL,
          border: "1px solid rgba(249,115,22,0.4)",
          borderRadius: 20,
          padding: "28px 24px",
          width: "100%",
          maxWidth: 560,
          color: TEXT,
          fontFamily: FONT,
          boxShadow: "0 30px 80px rgba(249,115,22,0.18)",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-start",
            marginBottom: 4,
          }}
        >
          <div>
            <div
              style={{
                fontWeight: 700,
                fontSize: 12,
                color: ORANGE,
                letterSpacing: "0.12em",
                textTransform: "uppercase",
              }}
            >
              {TIKTOK_COPY.badgePrimary}
            </div>
            <h2 style={{ margin: "6px 0 0", fontWeight: 800, fontSize: 22 }}>
              Claim Your $695 Setup
            </h2>
            <p style={{ margin: "4px 0 0", color: MUTED, fontSize: 13 }}>
              Tell us about your business, then complete secure Stripe checkout.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            style={{
              background: "transparent",
              border: "1px solid rgba(255,255,255,0.2)",
              color: TEXT,
              borderRadius: 10,
              padding: 6,
              cursor: "pointer",
            }}
          >
            <X size={18} />
          </button>
        </div>

        <div style={{ display: "grid", gap: 12, marginTop: 18 }}>
          {[
            { k: "fullName", label: "Full name", type: "text", required: true },
            {
              k: "businessName",
              label: "Business name",
              type: "text",
              required: true,
            },
            { k: "email", label: "Email", type: "email", required: true },
            { k: "phone", label: "Phone", type: "tel", required: true },
            {
              k: "currentWebsite",
              label: "Current website (if any)",
              type: "url",
              required: false,
            },
            {
              k: "industry",
              label: "Industry (e.g. plumbing, dental, law)",
              type: "text",
              required: true,
            },
            {
              k: "businessLocation",
              label: "Business location (city, state)",
              type: "text",
              required: true,
            },
            {
              k: "primaryService",
              label: "Primary service",
              type: "text",
              required: true,
            },
          ].map((f) => (
            <input
              key={f.k}
              type={f.type}
              required={f.required}
              placeholder={f.label}
              value={(form as unknown as Record<string, string>)[f.k] ?? ""}
              onChange={(e) =>
                set(f.k as keyof TiktokIntakeFields, e.target.value as never)
              }
              style={inputStyle}
            />
          ))}

          <div>
            <div
              style={{
                fontSize: 12,
                color: DIM,
                marginBottom: 6,
                fontWeight: 600,
                letterSpacing: "0.05em",
                textTransform: "uppercase",
              }}
            >
              Preferred contact method
            </div>
            <div style={{ display: "flex", gap: 8 }}>
              {(["Text", "Call", "Email"] as const).map((m) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => set("preferredContact", m)}
                  style={{
                    flex: 1,
                    background:
                      form.preferredContact === m
                        ? "rgba(249,115,22,0.2)"
                        : "rgba(255,255,255,0.04)",
                    border:
                      form.preferredContact === m
                        ? `1px solid ${ORANGE}`
                        : "1px solid rgba(255,255,255,0.12)",
                    color: TEXT,
                    borderRadius: 10,
                    padding: "10px 12px",
                    fontFamily: FONT,
                    fontWeight: 700,
                    fontSize: 14,
                    cursor: "pointer",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: 6,
                  }}
                >
                  {m === "Text" && <MessageSquare size={14} />}
                  {m === "Call" && <Phone size={14} />}
                  {m === "Email" && <Mail size={14} />}
                  {m}
                </button>
              ))}
            </div>
          </div>

          <label
            style={{
              display: "flex",
              alignItems: "flex-start",
              gap: 10,
              fontSize: 13,
              color: MUTED,
              lineHeight: 1.5,
              cursor: "pointer",
              marginTop: 4,
            }}
          >
            <input
              type="checkbox"
              checked={form.agreement}
              onChange={(e) => set("agreement", e.target.checked)}
              style={{ marginTop: 3, accentColor: ORANGE }}
            />
            <span>
              I understand that the TikTok blowout offer includes a{" "}
              <strong style={{ color: TEXT }}>${BLOWOUT_SETUP_USD} setup fee</strong>{" "}
              and a{" "}
              <strong style={{ color: TEXT }}>
                ${BLOWOUT_MONTHLY_USD} monthly managed website plan for{" "}
                {BLOWOUT_MONTHLY_BILL_CYCLES} months
              </strong>
              .
            </span>
          </label>

          {error && (
            <div
              style={{
                background: "rgba(239,68,68,0.12)",
                border: "1px solid rgba(239,68,68,0.4)",
                color: "#FCA5A5",
                borderRadius: 10,
                padding: "10px 12px",
                fontSize: 13,
              }}
            >
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={checkout.isPending}
            style={{
              marginTop: 6,
              background: `linear-gradient(135deg, ${ORANGE}, #ea580c)`,
              border: "none",
              borderRadius: 14,
              padding: "16px 22px",
              fontFamily: FONT,
              fontWeight: 800,
              fontSize: 16,
              color: "white",
              cursor: checkout.isPending ? "wait" : "pointer",
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 8,
              boxShadow: "0 8px 30px rgba(249,115,22,0.45)",
              opacity: checkout.isPending ? 0.7 : 1,
            }}
          >
            {checkout.isPending
              ? "Opening secure checkout..."
              : "Continue to Secure Checkout"}{" "}
            <ArrowRight size={18} />
          </button>
          <div
            style={{
              fontSize: 12,
              color: DIM,
              textAlign: "center",
              marginTop: 2,
            }}
          >
            Secure Stripe checkout. No consultation required.
          </div>
        </div>
      </form>
    </div>
  );
}

const inputStyle: React.CSSProperties = {
  background: "rgba(255,255,255,0.04)",
  border: "1px solid rgba(255,255,255,0.12)",
  borderRadius: 10,
  padding: "12px 14px",
  fontFamily: FONT,
  fontSize: 14,
  color: TEXT,
  outline: "none",
};

// ─── Reusable section helpers ────────────────────────────────────────────────
const SectionHeading = ({
  eyebrow,
  title,
  subtitle,
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
}) => (
  <div style={{ textAlign: "center", maxWidth: 800, margin: "0 auto 28px" }}>
    {eyebrow && (
      <div
        style={{
          color: ORANGE,
          fontFamily: FONT,
          fontWeight: 700,
          fontSize: 12,
          letterSpacing: "0.16em",
          textTransform: "uppercase",
          marginBottom: 10,
        }}
      >
        {eyebrow}
      </div>
    )}
    <h2
      style={{
        fontFamily: FONT,
        fontWeight: 800,
        fontSize: "clamp(26px, 4vw, 40px)",
        lineHeight: 1.15,
        margin: 0,
        color: TEXT,
        letterSpacing: "-0.02em",
      }}
    >
      {title}
    </h2>
    {subtitle && (
      <p
        style={{
          fontFamily: FONT,
          fontSize: 16,
          color: MUTED,
          marginTop: 12,
          lineHeight: 1.6,
        }}
      >
        {subtitle}
      </p>
    )}
  </div>
);

// ─── Main page ──────────────────────────────────────────────────────────────
export default function TiktokAudienceRevenueEngine() {
  const countdown = useCampaignCountdown();
  const [modalOpen, setModalOpen] = useState(false);
  const [utm] = useState<TiktokUtmPayload>(() => captureUtmFromUrl());

  useEffect(() => {
    track("BlowoutPageView", {
      campaign_ends_at: CAMPAIGN_ENDS_AT_UTC,
      utm_source: utm.source,
      utm_medium: utm.medium,
      utm_campaign: utm.campaign,
    });
  }, [utm]);

  const openCheckout = () => {
    if (countdown.expired) return;
    track("BlowoutClaimClicked");
    setModalOpen(true);
  };

  const scrollToFinal = () => {
    const el = document.getElementById("final-cta");
    el?.scrollIntoView({ behavior: "smooth" });
  };

  // ─── Post-expiry fallback (replaces every CTA on the page) ───────────────
  const ExpiredFallback = (
    <div
      style={{
        background: "rgba(255,255,255,0.04)",
        border: "1px solid rgba(255,255,255,0.12)",
        borderRadius: 16,
        padding: "20px 22px",
        textAlign: "center",
        maxWidth: 520,
        margin: "0 auto",
      }}
    >
      <div
        style={{
          fontFamily: FONT,
          fontWeight: 800,
          fontSize: 18,
          color: TEXT,
          marginBottom: 6,
        }}
      >
        {TIKTOK_COPY.expiredHeading}
      </div>
      <p style={{ color: MUTED, fontSize: 14, margin: "0 0 14px" }}>
        The limited time TikTok blowout is closed. You can still see every Better
        Business Partners package on the standard pricing page.
      </p>
      <Link
        href={TIKTOK_COPY.expiredCtaHref}
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: 8,
          background: ORANGE,
          color: "white",
          fontFamily: FONT,
          fontWeight: 800,
          fontSize: 14,
          textDecoration: "none",
          padding: "12px 20px",
          borderRadius: 10,
        }}
      >
        {TIKTOK_COPY.expiredCtaLabel} <ArrowRight size={14} />
      </Link>
    </div>
  );

  return (
    <div
      style={{
        background: BG,
        minHeight: "100vh",
        color: TEXT,
        fontFamily: FONT,
        paddingBottom: 120, // room for sticky mobile bar
      }}
    >
      {/* ── LOGO-ONLY HEADER (paste #4: "reduce to BBP logo only") ─── */}
      {/* Intentionally NOT a link — paste #4 forbids letting TikTok    */}
      {/* visitors wander into other BBP pages before checkout.       */}
      <header
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          padding: "18px 20px 0",
          background: "transparent",
        }}
      >
        <img
          src="/manus-storage/bbp-logo-correct_983b29a2.png"
          alt="Better Business Partners"
          style={{ height: 36, width: "auto", objectFit: "contain", opacity: 0.95 }}
        />
      </header>

      {/* ── HERO ─────────────────────────────────────────────────────────── */}
      <section
        style={{
          position: "relative",
          overflow: "hidden",
          padding: "32px 20px 56px",
          background:
            "linear-gradient(180deg, #150a04 0%, #0d0d1f 45%, #080810 100%)",
        }}
      >
        {/* glow */}
        <div
          style={{
            position: "absolute",
            top: -120,
            left: "50%",
            transform: "translateX(-50%)",
            width: 780,
            height: 500,
            background:
              "radial-gradient(ellipse, rgba(249,115,22,0.22) 0%, transparent 70%)",
            pointerEvents: "none",
          }}
        />
        <div style={{ maxWidth: 1100, margin: "0 auto", position: "relative" }}>
          {/* eyebrow row */}
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: 8,
              justifyContent: "center",
              marginBottom: 18,
            }}
          >
            <span
              style={{
                background: "rgba(249,115,22,0.16)",
                border: "1px solid rgba(249,115,22,0.45)",
                color: ORANGE,
                padding: "6px 12px",
                borderRadius: 999,
                fontWeight: 800,
                fontSize: 11,
                letterSpacing: "0.14em",
                textTransform: "uppercase",
              }}
            >
              {TIKTOK_COPY.badgePrimary}
            </span>
            <span
              style={{
                background: "rgba(34,197,94,0.12)",
                border: "1px solid rgba(34,197,94,0.4)",
                color: "#86EFAC",
                padding: "6px 12px",
                borderRadius: 999,
                fontWeight: 700,
                fontSize: 11,
                letterSpacing: "0.14em",
                textTransform: "uppercase",
              }}
            >
              {TIKTOK_COPY.badgeSecondary}
            </span>
          </div>

          <div
            style={{
              fontWeight: 800,
              fontSize: 12,
              color: "#FCA5A5",
              letterSpacing: "0.18em",
              textTransform: "uppercase",
              textAlign: "center",
              marginBottom: 14,
            }}
          >
            Your Website May Be Losing Customers Right Now
          </div>

          <h1
            style={{
              fontFamily: FONT,
              fontWeight: 800,
              fontSize: "clamp(30px, 6vw, 56px)",
              lineHeight: 1.08,
              letterSpacing: "-0.02em",
              textAlign: "center",
              margin: "0 auto 14px",
              maxWidth: 920,
            }}
          >
            Your Customers Are Not All the Same.{" "}
            <span style={{ color: ORANGE }}>
              Your Website Should Not Treat Them Like They Are.
            </span>
          </h1>

          <p
            style={{
              fontFamily: FONT,
              fontSize: 17,
              color: MUTED,
              lineHeight: 1.6,
              textAlign: "center",
              maxWidth: 760,
              margin: "0 auto 22px",
            }}
          >
            For a limited time, Better Business Partners is offering its{" "}
            <strong style={{ color: TEXT }}>
              {TIKTOK_COPY.productName}
            </strong>{" "}
            — five premium core website pages plus five audience-specific sales
            pages built around the customers you want most — for a fraction of
            the regular setup price.
          </p>

          {/* Vertical TikTok ad video (9:16). Auto-plays muted on load so the
              page does what TikTok visitors expect; sound turns on with the
              built-in controls. `playsInline` keeps it inline on iOS instead
              of going full-screen. */}
          <div
            style={{
              maxWidth: 320,
              margin: "0 auto 22px",
              aspectRatio: "9 / 16",
              borderRadius: 18,
              overflow: "hidden",
              border: "1px solid rgba(249,115,22,0.4)",
              background: "#000",
              boxShadow: "0 24px 60px rgba(0,0,0,0.55)",
            }}
          >
            <video
              src="/manus-storage/tiktok-ad-final_90bab416.mp4"
              poster="/manus-storage/tiktok-ad-thumbnail_7fd1e04f.png"
              controls
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
              aria-label="TikTok ad: Audience Revenue Engine limited time offer"
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                display: "block",
              }}
            />
          </div>

          {/* Offer block */}
          <div
            style={{
              maxWidth: 720,
              margin: "0 auto",
              background: PANEL,
              border: "1px solid rgba(249,115,22,0.35)",
              borderRadius: 22,
              padding: "22px 22px 26px",
              boxShadow: "0 30px 80px rgba(0,0,0,0.5)",
            }}
          >
            <div style={{ textAlign: "center" }}>
              <div
                style={{
                  fontSize: 13,
                  color: DIM,
                  textDecoration: "line-through",
                  marginBottom: 6,
                }}
              >
                Regular: ${REGULAR_SETUP_USD.toLocaleString()} setup + $
                {REGULAR_MONTHLY_USD}/month
              </div>
              <div
                style={{
                  fontWeight: 800,
                  fontSize: "clamp(24px, 4vw, 36px)",
                  lineHeight: 1.1,
                  marginBottom: 6,
                }}
              >
                Limited Time:{" "}
                <span style={{ color: ORANGE }}>
                  ${BLOWOUT_SETUP_USD} Setup + ${BLOWOUT_MONTHLY_USD}/Month
                </span>
              </div>
              <div style={{ color: MUTED, fontSize: 14 }}>
                Save{" "}
                <strong style={{ color: GREEN }}>
                  ${SETUP_SAVINGS_USD.toLocaleString()}
                </strong>{" "}
                on setup and{" "}
                <strong style={{ color: GREEN }}>
                  ${MONTHLY_SAVINGS_USD}/mo
                </strong>{" "}
                every month for the first year.
              </div>
              <div
                style={{
                  marginTop: 4,
                  color: DIM,
                  fontSize: 12,
                }}
              >
                {BLOWOUT_MONTHLY_BILL_CYCLES}-month managed website plan. Lock
                in the discount before the timer reaches zero.
              </div>
            </div>

            {countdown.expired ? (
              <div style={{ marginTop: 18 }}>{ExpiredFallback}</div>
            ) : (
              <>
                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: 10,
                    marginTop: 22,
                    alignItems: "center",
                  }}
                >
                  <button
                    onClick={openCheckout}
                    style={{
                      width: "100%",
                      maxWidth: 480,
                      background: `linear-gradient(135deg, ${ORANGE}, #ea580c)`,
                      border: "none",
                      borderRadius: 14,
                      padding: "18px 22px",
                      fontFamily: FONT,
                      fontWeight: 800,
                      fontSize: 18,
                      color: "white",
                      cursor: "pointer",
                      display: "inline-flex",
                      alignItems: "center",
                      justifyContent: "center",
                      gap: 10,
                      boxShadow: "0 10px 30px rgba(249,115,22,0.5)",
                    }}
                  >
                    Claim My Limited Time Deal <ArrowRight size={18} />
                  </button>
                  <button
                    onClick={scrollToFinal}
                    style={{
                      width: "100%",
                      maxWidth: 480,
                      background: "transparent",
                      border: "1px solid rgba(255,255,255,0.25)",
                      borderRadius: 14,
                      padding: "14px 18px",
                      fontFamily: FONT,
                      fontWeight: 700,
                      fontSize: 15,
                      color: TEXT,
                      cursor: "pointer",
                    }}
                  >
                    See Everything Included
                  </button>
                </div>

                <div
                  style={{
                    display: "flex",
                    justifyContent: "center",
                    marginTop: 22,
                  }}
                >
                  <CountdownBadge {...countdown} />
                </div>
                <div
                  style={{
                    color: TEXT,
                    fontSize: 13,
                    textAlign: "center",
                    marginTop: 10,
                    fontWeight: 700,
                  }}
                >
                  Offer Ends:{" "}
                  <span style={{ color: ORANGE }}>
                    {CAMPAIGN_ENDS_AT_DISPLAY}
                  </span>
                </div>
                <div
                  style={{
                    color: DIM,
                    fontSize: 12,
                    textAlign: "center",
                    marginTop: 14,
                    lineHeight: 1.6,
                  }}
                >
                  Secure Stripe checkout. Fast onboarding. Target launch in 3–5
                  business days after completed intake and approved assets.
                </div>
              </>
            )}
          </div>
        </div>
      </section>

      {/* ── SECTION 2 — Problem ──────────────────────────────────────────── */}
      <section style={{ padding: "60px 20px", maxWidth: 1100, margin: "0 auto" }}>
        <SectionHeading
          eyebrow="Why most sites underperform"
          title="One Generic Homepage Cannot Sell to Every Customer"
          subtitle="Most websites send every visitor to the same generic homepage. That causes confusion, weak conversion rates, and missed leads."
        />
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
            gap: 16,
            maxWidth: 920,
            margin: "32px auto 0",
          }}
        >
          {[
            "A homeowner does not think like a commercial buyer.",
            "A restaurant owner does not have the same priorities as a medical office.",
            "A customer from TikTok needs a faster, more direct explanation than someone from Google.",
          ].map((line) => (
            <div
              key={line}
              style={{
                background: "rgba(255,255,255,0.03)",
                border: "1px solid rgba(255,255,255,0.08)",
                borderRadius: 14,
                padding: "16px 18px",
                color: MUTED,
                fontSize: 14,
                lineHeight: 1.6,
              }}
            >
              {line}
            </div>
          ))}
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
            gap: 24,
            marginTop: 40,
            maxWidth: 1000,
            marginInline: "auto",
          }}
        >
          {[
            {
              title: "The Old Way",
              tone: "rgba(239,68,68,0.12)",
              border: "rgba(239,68,68,0.4)",
              steps: [
                "Every Visitor",
                "One Generic Homepage",
                "The Same Message for Everyone",
                "Lost Attention and Missed Leads",
              ],
            },
            {
              title: `The ${TIKTOK_COPY.productName} Way`,
              tone: "rgba(249,115,22,0.12)",
              border: "rgba(249,115,22,0.45)",
              steps: [
                "Different Customer Audiences",
                "Relevant Sales Pages",
                "Specific Pain Points and Value Propositions",
                "Clear CTAs and Better-Qualified Leads",
              ],
            },
          ].map((c) => (
            <div
              key={c.title}
              style={{
                background: c.tone,
                border: `1px solid ${c.border}`,
                borderRadius: 18,
                padding: "20px 20px 18px",
              }}
            >
              <div
                style={{
                  fontWeight: 800,
                  fontSize: 16,
                  marginBottom: 14,
                  color: TEXT,
                }}
              >
                {c.title}
              </div>
              <div style={{ display: "grid", gap: 10 }}>
                {c.steps.map((s, i) => (
                  <div key={s} style={{ display: "flex", gap: 10 }}>
                    <div
                      style={{
                        width: 24,
                        height: 24,
                        borderRadius: 999,
                        background: "rgba(0,0,0,0.4)",
                        border: "1px solid rgba(255,255,255,0.15)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontSize: 11,
                        fontWeight: 800,
                        color: TEXT,
                        flexShrink: 0,
                      }}
                    >
                      {i + 1}
                    </div>
                    <div style={{ color: MUTED, fontSize: 14, lineHeight: 1.5 }}>
                      {s}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── SECTION 3 — Package value ────────────────────────────────────── */}
      <section
        style={{
          padding: "60px 20px",
          background:
            "linear-gradient(180deg, #080810 0%, #0a0a18 50%, #080810 100%)",
        }}
      >
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <SectionHeading
            eyebrow="What you get for $695 setup today"
            title="5 Core Pages + 5 Audience-Specific Sales Pages"
            subtitle="Five premium core website pages and five audience-specific sales pages built around the customers you want most."
          />

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
              gap: 18,
              marginTop: 28,
            }}
          >
            <div
              style={{
                background: PANEL,
                border: "1px solid rgba(255,255,255,0.1)",
                borderRadius: 18,
                padding: "22px 22px",
              }}
            >
              <div
                style={{
                  color: ORANGE,
                  fontWeight: 700,
                  fontSize: 12,
                  letterSpacing: "0.14em",
                  textTransform: "uppercase",
                  marginBottom: 10,
                }}
              >
                Five Core Website Pages
              </div>
              {[
                "Homepage",
                "Services or Solutions",
                "About / Why Choose Us",
                "Contact or Request a Quote",
                "FAQ, Proof, or Conversion Support",
              ].map((p) => (
                <div
                  key={p}
                  style={{
                    display: "flex",
                    gap: 10,
                    alignItems: "center",
                    padding: "8px 0",
                    borderBottom: "1px dashed rgba(255,255,255,0.08)",
                    color: TEXT,
                    fontWeight: 600,
                    fontSize: 14,
                  }}
                >
                  <Check size={16} color={GREEN} />
                  {p}
                </div>
              ))}
            </div>

            <div
              style={{
                background: PANEL,
                border: "1px solid rgba(249,115,22,0.35)",
                borderRadius: 18,
                padding: "22px 22px",
              }}
            >
              <div
                style={{
                  color: ORANGE,
                  fontWeight: 700,
                  fontSize: 12,
                  letterSpacing: "0.14em",
                  textTransform: "uppercase",
                  marginBottom: 10,
                }}
              >
                Five Audience-Specific Sales Pages
              </div>
              <p
                style={{
                  color: MUTED,
                  fontSize: 13,
                  lineHeight: 1.6,
                  margin: "0 0 12px",
                }}
              >
                We research your business, identify nine strong customer
                audiences, and help you choose the five to prioritize first. We
                then build one dedicated sales page for each selected audience.
              </p>
              {[
                "A provocative audience-specific question or headline",
                "The audience's most important pain points",
                "A clear explanation of the relevant solution",
                "Tailored value propositions",
                "Relevant outcomes or KPIs",
                "Approved proof points when available",
                "A focused call to action",
                "A dedicated lead form",
              ].map((line) => (
                <div
                  key={line}
                  style={{
                    display: "flex",
                    gap: 10,
                    alignItems: "flex-start",
                    padding: "6px 0",
                    color: MUTED,
                    fontSize: 13,
                    lineHeight: 1.5,
                  }}
                >
                  <Sparkles size={14} color={ORANGE} style={{ marginTop: 3 }} />
                  {line}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── SECTION 4 — Audit + research ─────────────────────────────────── */}
      <section style={{ padding: "60px 20px", maxWidth: 1100, margin: "0 auto" }}>
        <SectionHeading
          eyebrow="Step 1 of every build"
          title="Built to Generate Better Leads"
          subtitle="We research your market, study your competitors, identify your best audiences, and build the entire system for you."
        />
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
            gap: 12,
            marginTop: 30,
          }}
        >
          {[
            "Website Audit",
            "Market Research",
            "Five Competitor Reviews",
            "Nine Audience Opportunities",
            "Five Targeted Sales Pages",
            "Lead Forms",
            "Analytics",
            "Hosting and SSL",
            "Monthly Support",
          ].map((line) => (
            <div
              key={line}
              style={{
                display: "flex",
                gap: 10,
                alignItems: "center",
                background: "rgba(255,255,255,0.03)",
                border: "1px solid rgba(255,255,255,0.08)",
                borderRadius: 12,
                padding: "12px 14px",
                color: MUTED,
                fontSize: 13,
                lineHeight: 1.5,
              }}
            >
              <ShieldCheck size={16} color={ORANGE} style={{ flexShrink: 0 }} />
              {line}
            </div>
          ))}
        </div>

        <div
          style={{
            marginTop: 36,
            background: "rgba(249,115,22,0.06)",
            border: "1px solid rgba(249,115,22,0.25)",
            borderRadius: 16,
            padding: "16px 18px",
            textAlign: "center",
            color: MUTED,
            fontSize: 14,
            lineHeight: 1.6,
          }}
        >
          <strong style={{ color: TEXT }}>Our process: </strong>
          Website Scan → Competitor Research → Market Analysis → Nine Audience
          Opportunities → Select Five → Build and Launch
        </div>
      </section>

      {/* ── SECTION 5 — Sales-conversation flow ──────────────────────────── */}
      <section
        style={{
          padding: "60px 20px",
          background:
            "linear-gradient(180deg, #080810 0%, #0a0a18 50%, #080810 100%)",
        }}
      >
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <SectionHeading
            eyebrow="How every audience page is structured"
            title="The Right Message for the Right Customer"
            subtitle="Each page speaks directly to that audience's pain, shows the value, and gives them a clear next step."
          />
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
              gap: 16,
              marginTop: 28,
            }}
          >
            {[
              ["Grab Attention", "Open with a provocative question or strong headline."],
              ["Address the Pain", "Show that the business understands the audience's real problem."],
              ["Present the Solution", "Explain why the service is relevant."],
              ["Show the Value", "Present practical benefits and value propositions."],
              ["Explain the Outcome", "Show business, financial, or practical impact."],
              ["Add Proof", "Use verified testimonials, credentials, or examples when available."],
              ["Drive Action", "Include a clear CTA and lead form."],
            ].map(([title, body], i) => (
              <div
                key={title}
                style={{
                  background: PANEL,
                  border: "1px solid rgba(255,255,255,0.08)",
                  borderRadius: 16,
                  padding: "18px 18px",
                }}
              >
                <div
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                    width: 28,
                    height: 28,
                    borderRadius: 999,
                    background: ORANGE,
                    color: "white",
                    fontWeight: 800,
                    fontSize: 13,
                    marginBottom: 10,
                  }}
                >
                  {i + 1}
                </div>
                <div
                  style={{
                    fontWeight: 800,
                    fontSize: 16,
                    marginBottom: 4,
                    color: TEXT,
                  }}
                >
                  {title}
                </div>
                <div style={{ color: MUTED, fontSize: 13, lineHeight: 1.55 }}>
                  {body}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PROOF: GPS365 BEFORE/AFTER */}
      <section
        id="gps365-case-study"
        style={{
          padding: "70px 20px",
          background: "#080810",
        }}
      >
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <SectionHeading
            eyebrow="Real before & after — not a mockup"
            title="GPS365: From a Sleepy Product Page to a Live AI Sales Engine"
            subtitle="Same business. Same product. Two completely different outcomes. Click either screenshot to open the live site in a new tab and verify it yourself."
          />

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
              gap: 18,
              marginTop: 28,
            }}
          >
            <a
              href="https://www.gps365.us"
              target="_blank"
              rel="noreferrer"
              style={{
                display: "block",
                textDecoration: "none",
                background: PANEL,
                border: "1px solid rgba(255,255,255,0.08)",
                borderRadius: 18,
                overflow: "hidden",
              }}
            >
              <div style={{ position: "relative" }}>
                <span
                  style={{
                    position: "absolute",
                    top: 12,
                    left: 12,
                    background: "#7f1d1d",
                    color: "white",
                    fontWeight: 800,
                    fontSize: 11,
                    letterSpacing: "0.16em",
                    textTransform: "uppercase",
                    padding: "4px 10px",
                    borderRadius: 999,
                    zIndex: 2,
                  }}
                >
                  Before · gps365.us
                </span>
                <img
                  src="/manus-storage/gps365-before_96a39c28.jpg"
                  alt="GPS365.us legacy homepage — cartoon-map graphic, no audience targeting."
                  loading="lazy"
                  style={{
                    width: "100%",
                    display: "block",
                    aspectRatio: "16/10",
                    objectFit: "cover",
                    objectPosition: "top",
                    filter: "saturate(0.9)",
                  }}
                />
              </div>
              <div style={{ padding: "18px 20px 20px" }}>
                <div style={{ fontWeight: 800, color: TEXT, fontSize: 17, marginBottom: 6 }}>
                  One generic page for everyone.
                </div>
                <ul style={{ margin: 0, paddingLeft: 18, color: MUTED, fontSize: 13.5, lineHeight: 1.7 }}>
                  <li>Cartoon map graphic from 2014.</li>
                  <li>Single product pitch — same page for HVAC, real estate, logistics, contractors.</li>
                  <li>Headline: &quot;Plug & drive with gps365!&quot; — no urgency, no proof.</li>
                  <li>Even ships with a typo: <em>&quot;Did it peak your curiosity?&quot;</em></li>
                  <li>No mobile-specific layout, no audience pages, no AI assistant.</li>
                </ul>
              </div>
            </a>

            <a
              href="https://gps365.ai"
              target="_blank"
              rel="noreferrer"
              style={{
                display: "block",
                textDecoration: "none",
                background: PANEL,
                border: "1px solid rgba(249,115,22,0.45)",
                borderRadius: 18,
                overflow: "hidden",
                boxShadow: "0 24px 60px rgba(249,115,22,0.18)",
              }}
            >
              <div style={{ position: "relative" }}>
                <span
                  style={{
                    position: "absolute",
                    top: 12,
                    left: 12,
                    background: ORANGE,
                    color: "white",
                    fontWeight: 800,
                    fontSize: 11,
                    letterSpacing: "0.16em",
                    textTransform: "uppercase",
                    padding: "4px 10px",
                    borderRadius: 999,
                    zIndex: 2,
                  }}
                >
                  After · gps365.ai
                </span>
                <img
                  src="/manus-storage/gps365-after_7db15238.jpg"
                  alt="GPS365.ai rebuild — full-bleed live fleet tracking, audience chips, AI assistant."
                  loading="lazy"
                  style={{
                    width: "100%",
                    display: "block",
                    aspectRatio: "16/10",
                    objectFit: "cover",
                    objectPosition: "top",
                  }}
                />
              </div>
              <div style={{ padding: "18px 20px 20px" }}>
                <div style={{ fontWeight: 800, color: TEXT, fontSize: 17, marginBottom: 6 }}>
                  An AI-powered audience engine.
                </div>
                <ul style={{ margin: 0, paddingLeft: 18, color: MUTED, fontSize: 13.5, lineHeight: 1.7 }}>
                  <li>Headline that <strong style={{ color: TEXT }}>stops the scroll</strong>: &quot;DO YOU KNOW WHERE YOUR PEOPLE ARE RIGHT NOW?&quot;</li>
                  <li>Trust badge: <strong style={{ color: TEXT }}>Trusted by 12,400+ vehicles across 17 industries</strong>.</li>
                  <li>Audience chips one tap away: HVAC, plumbing, electrical, real estate, logistics, cleaning, NEMT, limo — +10 more.</li>
                  <li>Live fleet visual + value tiles: <em>5-sec live tracking</em>, <em>15–23% fuel savings</em>, <em>500+ fleets</em>.</li>
                  <li>AI assistant <strong style={{ color: TEXT }}>Alma</strong> in the corner, qualifying and booking demos 24/7.</li>
                </ul>
              </div>
            </a>
          </div>

          {/* AI WALKTHROUGH VIDEO */}
          <div
            id="gps365-ai-walkthrough"
            style={{
              marginTop: 28,
              background: PANEL,
              border: "1px solid rgba(249,115,22,0.35)",
              borderRadius: 18,
              padding: 18,
              boxShadow: "0 24px 60px rgba(249,115,22,0.12)",
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "baseline",
                gap: 10,
                flexWrap: "wrap",
                marginBottom: 12,
              }}
            >
              <span
                style={{
                  background: ORANGE,
                  color: "white",
                  fontWeight: 800,
                  fontSize: 11,
                  letterSpacing: "0.16em",
                  textTransform: "uppercase",
                  padding: "4px 10px",
                  borderRadius: 999,
                }}
              >
                42-Sec Walkthrough
              </span>
              <strong style={{ color: TEXT, fontWeight: 800, fontSize: 18 }}>
                The 6 AI Features We Added to GPS365
              </strong>
            </div>
            <p style={{ color: MUTED, fontSize: 14, margin: "0 0 14px", lineHeight: 1.6 }}>
              Watch a guided tour of the AI Alma assistant, audience-aware chips,
              5-second live fleet, the fuel-savings forecaster, the plain-English
              instant-quote engine, and automatic lead-routing — the same six
              modules we install on your site.
            </p>
            <div
              style={{
                width: "100%",
                maxWidth: 360,
                margin: "0 auto",
                borderRadius: 14,
                overflow: "hidden",
                background: "#000",
                aspectRatio: "9/16",
              }}
            >
              <video
                src="/manus-storage/gps365-ai-walkthrough_d8856a19.mp4"
                poster="/manus-storage/gps365-ai-walkthrough-poster_1e1758b1.jpg"
                controls
                playsInline
                preload="metadata"
                style={{
                  width: "100%",
                  height: "100%",
                  display: "block",
                  objectFit: "cover",
                }}
              >
                Your browser does not support embedded video. Download:{" "}
                <a href="/manus-storage/gps365-ai-walkthrough_d8856a19.mp4">walkthrough mp4</a>.
              </video>
            </div>
            <div
              style={{
                marginTop: 12,
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))",
                gap: 8,
                fontSize: 12,
                color: MUTED,
              }}
            >
              {[
                "Alma · 24/7 AI sales rep",
                "Industry-aware audience chips",
                "Live fleet AI · 5-sec heartbeat",
                "AI fuel-savings forecaster",
                "Plain-English instant quote",
                "Automatic AI lead-routing",
              ].map((feature) => (
                <div
                  key={feature}
                  style={{
                    background: "rgba(255,255,255,0.04)",
                    border: "1px solid rgba(255,255,255,0.08)",
                    borderRadius: 10,
                    padding: "8px 10px",
                  }}
                >
                  {feature}
                </div>
              ))}
            </div>
          </div>

          <div
            style={{
              marginTop: 24,
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
              gap: 12,
            }}
          >
            {[
              ["17", "Industries now targeted by name"],
              ["12,400+", "Vehicles in the live trust badge"],
              ["30 sec", "From headline to qualified demo"],
              ["AI 24/7", "Alma assistant answers in-corner"],
            ].map(([num, label]) => (
              <div
                key={label as string}
                style={{
                  background: PANEL,
                  border: "1px solid rgba(255,255,255,0.08)",
                  borderRadius: 14,
                  padding: "16px 14px",
                  textAlign: "center",
                }}
              >
                <div style={{ fontWeight: 800, fontSize: 24, color: ORANGE, lineHeight: 1.1 }}>
                  {num}
                </div>
                <div style={{ fontSize: 12, color: MUTED, marginTop: 4 }}>
                  {label}
                </div>
              </div>
            ))}
          </div>

          <div
            style={{
              marginTop: 22,
              display: "flex",
              flexWrap: "wrap",
              gap: 10,
              justifyContent: "center",
              fontFamily: FONT,
              fontSize: 13,
            }}
          >
            <a
              href="https://www.gps365.us"
              target="_blank"
              rel="noreferrer"
              style={{
                color: "rgba(255,255,255,0.7)",
                textDecoration: "underline",
                textUnderlineOffset: 3,
              }}
            >
              Open the original → gps365.us
            </a>
            <span style={{ color: DIM }}>vs.</span>
            <a
              href="https://gps365.ai"
              target="_blank"
              rel="noreferrer"
              style={{
                color: ORANGE,
                textDecoration: "underline",
                textUnderlineOffset: 3,
                fontWeight: 700,
              }}
            >
              Open the rebuild → gps365.ai
            </a>
          </div>

          <p
            style={{
              color: DIM,
              fontSize: 11,
              textAlign: "center",
              maxWidth: 760,
              margin: "18px auto 0",
              lineHeight: 1.6,
            }}
          >
            Independent redesign demonstration by Better Business Partners using publicly
            available business information about GPS365. Both sites linked above are live.
            See the full breakdown at{" "}
            <Link href="/transformations/gps365" style={{ color: "rgba(255,255,255,0.7)", textDecoration: "underline" }}>
              /transformations/gps365
            </Link>
            .
          </p>
        </div>
      </section>

      <section style={{ padding: "60px 20px", maxWidth: 900, margin: "0 auto" }}>
        <SectionHeading
          eyebrow="Your monthly plan"
          title="Your Website Stays Active, Secure, and Supported"
        />
        <div
          style={{
            background: PANEL,
            border: "1px solid rgba(249,115,22,0.35)",
            borderRadius: 22,
            padding: "26px 24px",
            marginTop: 24,
          }}
        >
          <div style={{ textAlign: "center", marginBottom: 18 }}>
            <div
              style={{
                color: ORANGE,
                fontWeight: 700,
                fontSize: 12,
                letterSpacing: "0.14em",
                textTransform: "uppercase",
                marginBottom: 4,
              }}
            >
              {TIKTOK_COPY.managedPlanName}
            </div>
            <div
              style={{
                fontSize: 13,
                color: DIM,
                textDecoration: "line-through",
                marginBottom: 4,
              }}
            >
              ${REGULAR_MONTHLY_USD}/month
            </div>
            <div style={{ fontWeight: 800, fontSize: "clamp(28px, 5vw, 40px)" }}>
              <span style={{ color: ORANGE }}>
                ${BLOWOUT_MONTHLY_USD}/month
              </span>{" "}
              <span style={{ color: MUTED, fontSize: 16, fontWeight: 600 }}>
                for {BLOWOUT_MONTHLY_BILL_CYCLES} months
              </span>
            </div>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
              gap: 10,
              marginTop: 12,
            }}
          >
            {[
              "Managed cloud hosting",
              "SSL security certificate",
              "Website monitoring",
              "Basic technical maintenance",
              "Analytics configuration",
              "Conversion-event tracking",
              "Lead-form routing and testing",
              "Basic SEO structure",
              "One monthly consultation",
              "Up to three minor revisions each month",
              "Ongoing audience-page and campaign recommendations",
            ].map((p) => (
              <div
                key={p}
                style={{
                  display: "flex",
                  gap: 8,
                  alignItems: "flex-start",
                  color: TEXT,
                  fontSize: 13,
                  fontWeight: 600,
                  lineHeight: 1.5,
                }}
              >
                <Check size={16} color={GREEN} style={{ marginTop: 2, flexShrink: 0 }} />
                {p}
              </div>
            ))}
          </div>

          <p
            style={{
              color: MUTED,
              fontSize: 12,
              lineHeight: 1.6,
              marginTop: 16,
              padding: "12px 14px",
              background: "rgba(255,255,255,0.03)",
              borderRadius: 10,
              border: "1px solid rgba(255,255,255,0.07)",
            }}
          >
            <strong style={{ color: TEXT }}>Minor revisions include</strong>{" "}
            reasonable text edits, approved-image replacements, button updates,
            contact-information changes, and small layout adjustments. New
            pages, major redesigns, paid-ad management, complex integrations,
            and custom campaigns are quoted separately.
          </p>
        </div>
      </section>

      {/* ── SECTION 7 — Onboarding ───────────────────────────────────────── */}
      <section
        style={{
          padding: "60px 20px",
          background:
            "linear-gradient(180deg, #080810 0%, #0a0a18 50%, #080810 100%)",
        }}
      >
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <SectionHeading
            eyebrow="What happens after you claim the deal"
            title="Claim the Deal Today. Start Building Fast."
          />
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
              gap: 16,
              marginTop: 26,
            }}
          >
            {[
              [
                "Claim the Blowout Offer",
                `Click the button and pay the $${BLOWOUT_SETUP_USD} setup fee through secure Stripe checkout.`,
              ],
              [
                "Complete Your Business Intake",
                "Provide your business details, website, logo files, approved images, services, offers, and contact information.",
              ],
              [
                "Choose Your Priority Audiences",
                "We identify nine audience opportunities and help you select the first five to activate.",
              ],
              [
                "Build and Launch",
                "We create your Audience Revenue Engine™, connect lead forms, configure analytics, test, and prepare for launch.",
              ],
            ].map(([title, body], i) => (
              <div
                key={title}
                style={{
                  background: PANEL,
                  border: "1px solid rgba(255,255,255,0.08)",
                  borderRadius: 16,
                  padding: "20px 18px",
                }}
              >
                <div
                  style={{
                    display: "inline-block",
                    background: ORANGE,
                    color: "white",
                    fontWeight: 800,
                    fontSize: 12,
                    padding: "4px 10px",
                    borderRadius: 999,
                    marginBottom: 12,
                  }}
                >
                  Step {i + 1}
                </div>
                <div
                  style={{
                    fontWeight: 800,
                    fontSize: 16,
                    color: TEXT,
                    marginBottom: 6,
                  }}
                >
                  {title}
                </div>
                <div style={{ color: MUTED, fontSize: 13, lineHeight: 1.55 }}>
                  {body}
                </div>
              </div>
            ))}
          </div>
          <p
            style={{
              color: DIM,
              fontSize: 12,
              textAlign: "center",
              maxWidth: 720,
              margin: "22px auto 0",
              lineHeight: 1.6,
            }}
          >
            The 3–5 business-day target begins after the completed intake form,
            approved assets, and audience selections are received. Complex
            requests may require additional time.
          </p>
        </div>
      </section>

      {/* ── SECTION 8 — Final CTA ────────────────────────────────────────── */}
      <section
        id="final-cta"
        style={{
          padding: "70px 20px 90px",
          background:
            "radial-gradient(ellipse at top, rgba(249,115,22,0.18) 0%, transparent 60%), #0d0d1f",
          textAlign: "center",
        }}
      >
        <div style={{ maxWidth: 820, margin: "0 auto" }}>
          <SectionHeading
            eyebrow="Don't miss this window"
            title="Stop Losing Customers. Tap the Link Now."
            subtitle="Stop sending customers to a website that treats everyone the same. Claim the limited time TikTok blowout and launch a website designed around the audiences most likely to buy."
          />

          <div
            style={{
              background: PANEL,
              border: "1px solid rgba(249,115,22,0.4)",
              borderRadius: 22,
              padding: "26px 22px",
              marginTop: 26,
              boxShadow: "0 30px 80px rgba(249,115,22,0.18)",
            }}
          >
            <div
              style={{
                fontSize: 13,
                color: DIM,
                textDecoration: "line-through",
                marginBottom: 6,
              }}
            >
              ${REGULAR_SETUP_USD.toLocaleString()} setup + $
              {REGULAR_MONTHLY_USD}/month
            </div>
            <div
              style={{
                fontWeight: 800,
                fontSize: "clamp(24px, 4.5vw, 38px)",
                lineHeight: 1.1,
                marginBottom: 4,
              }}
            >
              Limited Time TikTok Deal:{" "}
              <span style={{ color: ORANGE }}>
                ${BLOWOUT_SETUP_USD} Setup + ${BLOWOUT_MONTHLY_USD}/Month
              </span>
            </div>
            <div
              style={{
                display: "inline-flex",
                flexWrap: "wrap",
                gap: 8,
                justifyContent: "center",
                marginBottom: 14,
              }}
            >
              <span
                style={{
                  background: "rgba(249,115,22,0.16)",
                  border: "1px solid rgba(249,115,22,0.45)",
                  color: ORANGE,
                  padding: "4px 10px",
                  borderRadius: 999,
                  fontWeight: 800,
                  fontSize: 10,
                  letterSpacing: "0.14em",
                  textTransform: "uppercase",
                }}
              >
                Limited Time TikTok Blowout
              </span>
              <span
                style={{
                  background: "rgba(34,197,94,0.12)",
                  border: "1px solid rgba(34,197,94,0.4)",
                  color: "#86EFAC",
                  padding: "4px 10px",
                  borderRadius: 999,
                  fontWeight: 800,
                  fontSize: 10,
                  letterSpacing: "0.14em",
                  textTransform: "uppercase",
                }}
              >
                12-Month Managed Website Plan
              </span>
            </div>
            <div style={{ color: MUTED, fontSize: 14, marginBottom: 18 }}>
              {BLOWOUT_MONTHLY_BILL_CYCLES}-month managed website plan
            </div>

            {countdown.expired ? (
              ExpiredFallback
            ) : (
              <>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "center",
                    marginBottom: 18,
                  }}
                >
                  <CountdownBadge {...countdown} />
                </div>
                <button
                  onClick={openCheckout}
                  style={{
                    width: "100%",
                    maxWidth: 520,
                    background: `linear-gradient(135deg, ${ORANGE}, #ea580c)`,
                    border: "none",
                    borderRadius: 14,
                    padding: "20px 22px",
                    fontFamily: FONT,
                    fontWeight: 800,
                    fontSize: 18,
                    color: "white",
                    cursor: "pointer",
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: 10,
                    boxShadow: "0 12px 40px rgba(249,115,22,0.55)",
                  }}
                >
                  Claim My Limited Time Deal <ArrowRight size={18} />
                </button>
                <div
                  style={{
                    fontSize: 13,
                    color: TEXT,
                    fontWeight: 700,
                    marginTop: 14,
                  }}
                >
                  Offer Ends:{" "}
                  <span style={{ color: ORANGE }}>
                    {CAMPAIGN_ENDS_AT_DISPLAY}
                  </span>
                </div>
                <div
                  style={{
                    fontSize: 12,
                    color: DIM,
                    marginTop: 8,
                  }}
                >
                  Secure Stripe checkout. No consultation required.
                </div>
              </>
            )}
          </div>
        </div>
      </section>

      {/* ── STICKY MOBILE CTA ────────────────────────────────────────────── */}
      {!countdown.expired && (
        <div
          style={{
            position: "fixed",
            left: 0,
            right: 0,
            bottom: 0,
            zIndex: 1_500,
            background: "rgba(8,8,16,0.95)",
            borderTop: "1px solid rgba(249,115,22,0.4)",
            backdropFilter: "blur(10px)",
            padding: "10px 14px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 12,
          }}
        >
          <div style={{ minWidth: 0 }}>
            <div
              style={{
                fontWeight: 700,
                fontSize: 11,
                color: ORANGE,
                letterSpacing: "0.14em",
                textTransform: "uppercase",
              }}
            >
              Limited Time Deal
            </div>
            <div
              style={{
                fontWeight: 800,
                fontSize: 14,
                color: TEXT,
                whiteSpace: "nowrap",
                overflow: "hidden",
                textOverflow: "ellipsis",
              }}
            >
              ${BLOWOUT_SETUP_USD} Setup + ${BLOWOUT_MONTHLY_USD}/mo
            </div>
          </div>
          <button
            onClick={openCheckout}
            style={{
              flex: "0 0 auto",
              background: `linear-gradient(135deg, ${ORANGE}, #ea580c)`,
              border: "none",
              borderRadius: 12,
              padding: "12px 18px",
              fontFamily: FONT,
              fontWeight: 800,
              fontSize: 14,
              color: "white",
              cursor: "pointer",
              display: "inline-flex",
              alignItems: "center",
              gap: 6,
              boxShadow: "0 8px 24px rgba(249,115,22,0.4)",
            }}
          >
            Claim My Limited Time Deal <ArrowRight size={14} />
          </button>
        </div>
      )}

      <IntakeModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        utm={utm}
      />
    </div>
  );
}
