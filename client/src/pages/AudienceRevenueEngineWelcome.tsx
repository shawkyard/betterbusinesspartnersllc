/**
 * AudienceRevenueEngineWelcome — /audience-revenue-engine-welcome
 *
 * Post-Stripe-checkout landing page for the TikTok 24-Hour Audience Revenue
 * Engine™ Blowout. Stripe redirects here with ?session_id={CHECKOUT_SESSION_ID}.
 *
 * Required by paste #4:
 *   - Tells the buyer their purchase is confirmed.
 *   - Tells them to complete onboarding and upload the required business assets.
 *   - No chatbot, no nav linking elsewhere.
 *
 * This page intentionally has its own minimal logo-only chrome (paste #4 rule),
 * which is why /audience-revenue-engine-welcome is in the SiteLayout no-chrome
 * allow-list.
 */

import { useState, useRef } from "react";
import { CheckCircle2, Upload, Loader2, FileImage, MessageSquare } from "lucide-react";
import { trpc } from "@/lib/trpc";
import {
  BLOWOUT_SETUP_USD,
  BLOWOUT_MONTHLY_USD,
  BLOWOUT_MONTHLY_BILL_CYCLES,
  TIKTOK_COPY,
} from "@shared/tiktokBlowout";

const BG = "#080810";
const SURFACE = "#0d0d1f";
const TEXT = "#FFFFFF";
const DIM = "rgba(255,255,255,0.65)";
const ORANGE = "#F97316";
const GREEN = "#22C55E";
const FONT =
  "'Plus Jakarta Sans', system-ui, -apple-system, BlinkMacSystemFont, sans-serif";

function getSessionIdFromUrl(): string | null {
  if (typeof window === "undefined") return null;
  const params = new URLSearchParams(window.location.search);
  return params.get("session_id");
}

function readFileAsBase64(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(reader.error);
    reader.onload = () => {
      const result = reader.result;
      if (typeof result !== "string") {
        reject(new Error("Unexpected reader result type"));
        return;
      }
      // result is a data URL — strip the prefix to get the bare base64 payload.
      const comma = result.indexOf(",");
      resolve(comma >= 0 ? result.slice(comma + 1) : result);
    };
    reader.readAsDataURL(file);
  });
}

export default function AudienceRevenueEngineWelcome() {
  const sessionId = getSessionIdFromUrl();

  const leadQuery = trpc.stripe.getBlowoutLeadBySession.useQuery(
    { sessionId: sessionId ?? "" },
    { enabled: !!sessionId, retry: 2 },
  );

  const lead = leadQuery.data ?? null;
  const buyerName = (lead?.fullName as string | undefined) ?? null;
  const businessName = (lead?.businessName as string | undefined) ?? null;
  const existingLogoUrl = (lead?.logoUrl as string | undefined) ?? null;
  const existingAssets =
    (lead?.brandAssetUrls as string[] | null | undefined) ?? [];

  const uploadAsset = trpc.stripe.uploadBlowoutAsset.useMutation();
  const saveNotes = trpc.stripe.saveBlowoutKickoffNotes.useMutation();

  const logoInputRef = useRef<HTMLInputElement | null>(null);
  const assetsInputRef = useRef<HTMLInputElement | null>(null);

  const [uploadingKind, setUploadingKind] = useState<null | "logo" | "brand_asset">(null);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const [notes, setNotes] = useState("");
  const [notesSaved, setNotesSaved] = useState(false);

  async function handleUpload(file: File, kind: "logo" | "brand_asset") {
    if (!sessionId) {
      setErrorMessage("Missing checkout session id.");
      return;
    }
    if (file.size > 8 * 1024 * 1024) {
      setErrorMessage("File too large. Please upload files under 8 MB.");
      return;
    }
    setUploadingKind(kind);
    setStatusMessage(null);
    setErrorMessage(null);
    try {
      const base64 = await readFileAsBase64(file);
      await uploadAsset.mutateAsync({
        sessionId,
        kind,
        filename: file.name,
        contentType: file.type || "application/octet-stream",
        base64,
      });
      setStatusMessage(
        kind === "logo" ? "Logo uploaded." : "Brand asset uploaded.",
      );
      // refresh the lead so the new url shows
      void leadQuery.refetch();
    } catch (e) {
      const msg = e instanceof Error ? e.message : "Upload failed";
      setErrorMessage(msg);
    } finally {
      setUploadingKind(null);
    }
  }

  async function handleSaveNotes() {
    if (!sessionId) {
      setErrorMessage("Missing checkout session id.");
      return;
    }
    if (!notes.trim()) return;
    setNotesSaved(false);
    setErrorMessage(null);
    try {
      await saveNotes.mutateAsync({ sessionId, notes });
      setNotesSaved(true);
    } catch (e) {
      const msg = e instanceof Error ? e.message : "Could not save notes";
      setErrorMessage(msg);
    }
  }

  return (
    <div
      style={{
        background: BG,
        minHeight: "100vh",
        color: TEXT,
        fontFamily: FONT,
        paddingBottom: 64,
      }}
    >
      {/* Minimal logo-only chrome (matches the funnel page). Intentionally NOT a link. */}
      <header
        style={{
          display: "flex",
          justifyContent: "center",
          padding: "20px 20px 0",
        }}
      >
        <img
          src="/manus-storage/bbp-logo-correct_983b29a2.png"
          alt="Better Business Partners"
          style={{ height: 36, width: "auto", objectFit: "contain", opacity: 0.95 }}
        />
      </header>

      {/* HERO */}
      <section
        style={{
          padding: "40px 20px 24px",
          background:
            "linear-gradient(180deg, #0a1a0d 0%, #0d0d1f 50%, #080810 100%)",
        }}
      >
        <div style={{ maxWidth: 760, margin: "0 auto", textAlign: "center" }}>
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
              background: "rgba(34,197,94,0.12)",
              border: "1px solid rgba(34,197,94,0.45)",
              color: "#86EFAC",
              padding: "8px 16px",
              borderRadius: 999,
              fontWeight: 800,
              fontSize: 12,
              letterSpacing: "0.14em",
              textTransform: "uppercase",
              marginBottom: 16,
            }}
          >
            <CheckCircle2 size={14} /> Payment confirmed
          </div>

          <h1
            style={{
              fontFamily: FONT,
              fontWeight: 800,
              fontSize: "clamp(28px, 5vw, 44px)",
              lineHeight: 1.15,
              letterSpacing: "-0.02em",
              margin: "0 auto 12px",
              maxWidth: 680,
            }}
          >
            {buyerName ? `Welcome, ${buyerName}.` : "Welcome aboard."}{" "}
            <span style={{ color: ORANGE }}>
              {businessName
                ? `${businessName} is in the build queue.`
                : "Your Audience Revenue Engine\u2122 build is in the queue."}
            </span>
          </h1>

          <p
            style={{
              fontSize: 16,
              color: DIM,
              lineHeight: 1.65,
              margin: "12px auto 0",
              maxWidth: 600,
            }}
          >
            Your TikTok 24-Hour Blowout purchase is confirmed. To start your
            build, complete the short onboarding below and upload the
            business assets we need. Our team will reach out by your
            preferred contact method within one business day.
          </p>
        </div>
      </section>

      {/* PLAN SUMMARY */}
      <section style={{ padding: "12px 20px 28px" }}>
        <div
          style={{
            maxWidth: 760,
            margin: "0 auto",
            background: SURFACE,
            border: "1px solid rgba(255,255,255,0.08)",
            borderRadius: 16,
            padding: 24,
          }}
        >
          <div
            style={{
              fontWeight: 800,
              fontSize: 11,
              letterSpacing: "0.18em",
              textTransform: "uppercase",
              color: ORANGE,
              marginBottom: 12,
            }}
          >
            Your Plan
          </div>
          <div
            style={{
              display: "grid",
              gap: 12,
              gridTemplateColumns: "1fr",
            }}
          >
            <PlanLine
              label="Audience Revenue Engine\u2122 Setup Fee"
              value={`$${BLOWOUT_SETUP_USD} one-time`}
            />
            <PlanLine
              label="Managed Revenue Engine Plan"
              value={`$${BLOWOUT_MONTHLY_USD}/month for ${BLOWOUT_MONTHLY_BILL_CYCLES} months`}
            />
          </div>
          <div style={{ marginTop: 14, fontSize: 13, color: DIM }}>
            Plan auto-cancels after {BLOWOUT_MONTHLY_BILL_CYCLES} billing
            cycles unless you choose to continue.
          </div>
        </div>
      </section>

      {/* ONBOARDING — STEP 1: BUSINESS LOGO */}
      <OnboardingCard
        step="Step 1"
        title="Upload your business logo"
        helper="High-res PNG or SVG works best. We'll match it to your color palette and use it across your site."
      >
        <input
          ref={logoInputRef}
          type="file"
          accept="image/*"
          style={{ display: "none" }}
          onChange={(e) => {
            const f = e.target.files?.[0];
            if (f) void handleUpload(f, "logo");
            // reset value so same file can be re-selected
            e.target.value = "";
          }}
        />
        <PrimaryUploadButton
          onClick={() => logoInputRef.current?.click()}
          loading={uploadingKind === "logo"}
          label={existingLogoUrl ? "Replace logo" : "Upload logo"}
        />
        {existingLogoUrl && (
          <div
            style={{
              marginTop: 14,
              padding: 12,
              borderRadius: 12,
              background: "rgba(34,197,94,0.08)",
              border: "1px solid rgba(34,197,94,0.3)",
              display: "flex",
              alignItems: "center",
              gap: 12,
              fontSize: 13,
              color: "#86EFAC",
            }}
          >
            <CheckCircle2 size={16} /> Logo on file:{" "}
            <a
              href={existingLogoUrl}
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: "#86EFAC", textDecoration: "underline" }}
            >
              view current logo
            </a>
          </div>
        )}
      </OnboardingCard>

      {/* ONBOARDING — STEP 2: BRAND ASSETS */}
      <OnboardingCard
        step="Step 2"
        title="Upload your brand assets"
        helper="Photos, product shots, headshots, awards, certifications — anything that helps tell your story. Upload as many files as you need. You can come back later if you don't have them all yet."
      >
        <input
          ref={assetsInputRef}
          type="file"
          accept="image/*,application/pdf"
          style={{ display: "none" }}
          onChange={(e) => {
            const f = e.target.files?.[0];
            if (f) void handleUpload(f, "brand_asset");
            e.target.value = "";
          }}
        />
        <PrimaryUploadButton
          onClick={() => assetsInputRef.current?.click()}
          loading={uploadingKind === "brand_asset"}
          label="Upload an asset"
          icon={<FileImage size={16} />}
        />
        {existingAssets.length > 0 && (
          <div
            style={{
              marginTop: 14,
              fontSize: 13,
              color: DIM,
            }}
          >
            <strong style={{ color: GREEN }}>
              {existingAssets.length} file
              {existingAssets.length === 1 ? "" : "s"} uploaded.
            </strong>{" "}
            We've got them on file. Add more anytime.
          </div>
        )}
      </OnboardingCard>

      {/* ONBOARDING — STEP 3: KICKOFF NOTES */}
      <OnboardingCard
        step="Step 3"
        title="Tell us anything we should know before we start"
        helper="Tone of voice, audiences you most want to win, competitors to outshine, anything you've already tried that did or did not work. The more we know, the faster we get your build right."
      >
        <textarea
          value={notes}
          onChange={(e) => {
            setNotes(e.target.value);
            setNotesSaved(false);
          }}
          rows={6}
          placeholder="Share anything you want us to keep in mind…"
          style={{
            width: "100%",
            background: "rgba(255,255,255,0.04)",
            border: "1px solid rgba(255,255,255,0.12)",
            borderRadius: 12,
            color: TEXT,
            fontFamily: FONT,
            fontSize: 14,
            padding: 12,
            resize: "vertical",
          }}
        />
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 12,
            marginTop: 12,
            flexWrap: "wrap",
          }}
        >
          <button
            type="button"
            onClick={() => void handleSaveNotes()}
            disabled={saveNotes.isPending || !notes.trim()}
            style={{
              background: ORANGE,
              color: "white",
              border: "none",
              padding: "10px 18px",
              borderRadius: 10,
              fontFamily: FONT,
              fontWeight: 800,
              fontSize: 14,
              cursor: notes.trim() ? "pointer" : "not-allowed",
              opacity: saveNotes.isPending || !notes.trim() ? 0.6 : 1,
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
            }}
          >
            {saveNotes.isPending ? (
              <Loader2 size={16} className="animate-spin" />
            ) : (
              <MessageSquare size={16} />
            )}
            Save notes
          </button>
          {notesSaved && (
            <span
              style={{
                color: "#86EFAC",
                fontSize: 13,
                display: "inline-flex",
                alignItems: "center",
                gap: 6,
              }}
            >
              <CheckCircle2 size={14} /> Notes saved
            </span>
          )}
        </div>
      </OnboardingCard>

      {/* FOOTER STATUS / CONTACT */}
      <section style={{ padding: "8px 20px 0" }}>
        <div
          style={{
            maxWidth: 760,
            margin: "0 auto",
            background: SURFACE,
            border: "1px solid rgba(255,255,255,0.08)",
            borderRadius: 16,
            padding: 20,
            color: DIM,
            fontSize: 14,
            lineHeight: 1.6,
          }}
        >
          <strong style={{ color: TEXT }}>What happens next:</strong>{" "}
          Our build team kicks off as soon as the assets are in. You'll get a
          kickoff email within one business day at the contact method you
          chose. Questions? Reply to your Stripe receipt or email{" "}
          <a
            href="mailto:scott@betterbusinesspartnersllc.com"
            style={{ color: ORANGE, textDecoration: "none" }}
          >
            scott@betterbusinesspartnersllc.com
          </a>
          .
        </div>
      </section>

      {/* status bar (fixed bottom) */}
      {(statusMessage || errorMessage) && (
        <div
          role="status"
          style={{
            position: "fixed",
            bottom: 16,
            left: "50%",
            transform: "translateX(-50%)",
            background: errorMessage ? "#7F1D1D" : "#14532D",
            color: "white",
            border: `1px solid ${errorMessage ? "#FCA5A5" : "#86EFAC"}`,
            borderRadius: 999,
            padding: "10px 18px",
            fontSize: 13,
            fontWeight: 700,
            zIndex: 50,
            maxWidth: "calc(100vw - 32px)",
          }}
        >
          {errorMessage ?? statusMessage}
        </div>
      )}

      {/* fallback: missing session_id */}
      {!sessionId && (
        <div
          style={{
            maxWidth: 760,
            margin: "20px auto 0",
            padding: "16px 20px",
            color: "#FCA5A5",
            textAlign: "center",
          }}
        >
          We couldn't find your checkout session. Please use the link in your
          Stripe receipt email or contact us directly.
        </div>
      )}

      {/* fallback: session loaded but no lead row */}
      {sessionId && leadQuery.isFetched && !lead && (
        <div
          style={{
            maxWidth: 760,
            margin: "20px auto 0",
            padding: "16px 20px",
            color: DIM,
            fontSize: 14,
            textAlign: "center",
          }}
        >
          Your payment is being recorded. Refresh this page in a moment if you
          do not see your details yet. If this persists for more than a few
          minutes, please contact us with your Stripe receipt.
        </div>
      )}

      {/* loading */}
      {sessionId && leadQuery.isLoading && (
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            color: DIM,
            padding: "16px",
            fontSize: 14,
          }}
        >
          <Loader2 size={14} className="animate-spin" />
          <span style={{ marginLeft: 8 }}>Loading your order…</span>
        </div>
      )}
    </div>
  );
}

function PlanLine({ label, value }: { label: string; value: string }) {
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        gap: 12,
        padding: "10px 0",
        borderBottom: "1px dashed rgba(255,255,255,0.08)",
      }}
    >
      <span style={{ fontWeight: 700, color: TEXT, fontSize: 14 }}>{label}</span>
      <span style={{ color: DIM, fontSize: 14 }}>{value}</span>
    </div>
  );
}

function OnboardingCard({
  step,
  title,
  helper,
  children,
}: {
  step: string;
  title: string;
  helper: string;
  children: React.ReactNode;
}) {
  return (
    <section style={{ padding: "10px 20px 14px" }}>
      <div
        style={{
          maxWidth: 760,
          margin: "0 auto",
          background: SURFACE,
          border: "1px solid rgba(255,255,255,0.08)",
          borderRadius: 16,
          padding: 24,
        }}
      >
        <div
          style={{
            display: "inline-block",
            background: "rgba(249,115,22,0.12)",
            color: ORANGE,
            border: "1px solid rgba(249,115,22,0.35)",
            padding: "4px 10px",
            borderRadius: 999,
            fontSize: 11,
            fontWeight: 800,
            letterSpacing: "0.14em",
            textTransform: "uppercase",
            marginBottom: 12,
          }}
        >
          {step}
        </div>
        <h2
          style={{
            margin: "0 0 8px",
            fontSize: 22,
            fontWeight: 800,
            color: TEXT,
            letterSpacing: "-0.01em",
          }}
        >
          {title}
        </h2>
        <p style={{ color: DIM, margin: "0 0 16px", fontSize: 14, lineHeight: 1.6 }}>
          {helper}
        </p>
        {children}
      </div>
    </section>
  );
}

function PrimaryUploadButton({
  onClick,
  loading,
  label,
  icon,
}: {
  onClick: () => void;
  loading: boolean;
  label: string;
  icon?: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={loading}
      style={{
        background: ORANGE,
        color: "white",
        border: "none",
        padding: "12px 20px",
        borderRadius: 12,
        fontFamily: FONT,
        fontWeight: 800,
        fontSize: 14,
        cursor: loading ? "wait" : "pointer",
        opacity: loading ? 0.7 : 1,
        display: "inline-flex",
        alignItems: "center",
        gap: 10,
        boxShadow: "0 6px 20px rgba(249,115,22,0.4)",
      }}
    >
      {loading ? (
        <Loader2 size={16} className="animate-spin" />
      ) : (
        icon ?? <Upload size={16} />
      )}
      {loading ? "Uploading…" : label}
    </button>
  );
}

// Touch a no-op import so TIKTOK_COPY is bundled (we reference its types in the
// shared file; this keeps tree-shaking honest if we add more refs later).
void TIKTOK_COPY;
