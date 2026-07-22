/**
 * RoiExportPanel — drop-in component used by both ROI calculators.
 *
 * Exposes two actions:
 *   1. Download PDF — fires immediately, no network call
 *   2. Email me a copy — captures email, POSTs through tRPC, also notifies BBP
 *      owner (lead capture)
 *
 * Accepts a `buildPayload()` closure so each calculator can produce a fresh
 * RoiExportPayload at the moment the user clicks the button (state may have
 * changed since the panel mounted).
 */
import { useState } from "react";
import { Download, Mail, Check, Loader2, AlertCircle } from "lucide-react";
import { trpc } from "@/lib/trpc";
import { buildRoiPdf } from "@/lib/roiPdf";
import type { RoiExportPayload } from "@shared/roiExport";

const FONT = "'Plus Jakarta Sans', sans-serif";

interface Props {
  /** Returns the latest payload at the moment the user clicks. */
  buildPayload: () => RoiExportPayload;
  /** Outer testid, e.g. "site-roi-export" or "partner-earnings-export" */
  testId: string;
}

const isValidEmail = (s: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s.trim());

export default function RoiExportPanel({ buildPayload, testId }: Props) {
  const [email, setEmail] = useState("");
  const [touched, setTouched] = useState(false);

  const emailMutation = trpc.roiExport.email.useMutation();

  const handleDownload = () => {
    const payload = buildPayload();
    buildRoiPdf(payload);
  };

  const handleSendEmail = async () => {
    setTouched(true);
    if (!isValidEmail(email)) return;
    const payload = buildPayload();
    await emailMutation.mutateAsync({ email: email.trim(), payload });
  };

  const emailError = touched && !isValidEmail(email);
  const sent = emailMutation.isSuccess;
  const sending = emailMutation.isPending;
  const sendError = emailMutation.error?.message;

  return (
    <div
      data-testid={testId}
      style={{
        marginTop: 20,
        padding: "20px 22px",
        background: "rgba(255,255,255,0.04)",
        border: "1px solid rgba(255,255,255,0.10)",
        borderRadius: 14,
      }}
    >
      <div
        style={{
          fontFamily: FONT,
          fontSize: 12,
          fontWeight: 800,
          letterSpacing: "0.14em",
          textTransform: "uppercase",
          color: "rgba(255,255,255,0.55)",
          marginBottom: 12,
        }}
      >
        Save these projections
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: 12,
        }}
        className="roi-export-grid"
      >
        {/* Download PDF */}
        <button
          type="button"
          onClick={handleDownload}
          data-testid={`${testId}-download`}
          style={{
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 8,
            padding: "14px 18px",
            fontFamily: FONT,
            fontWeight: 700,
            fontSize: 14,
            color: "white",
            background: "rgba(255,255,255,0.08)",
            border: "1px solid rgba(255,255,255,0.18)",
            borderRadius: 12,
            cursor: "pointer",
          }}
        >
          <Download size={16} /> Download PDF
        </button>

        {/* Email me a copy */}
        <div>
          <div
            style={{
              display: "flex",
              gap: 8,
              flexWrap: "wrap",
            }}
          >
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              onBlur={() => setTouched(true)}
              placeholder="you@company.com"
              data-testid={`${testId}-email-input`}
              style={{
                flex: "1 1 200px",
                minWidth: 140,
                padding: "12px 14px",
                fontFamily: FONT,
                fontSize: 14,
                color: "white",
                background: "rgba(255,255,255,0.06)",
                border: emailError
                  ? "1px solid rgba(239,68,68,0.6)"
                  : "1px solid rgba(255,255,255,0.18)",
                borderRadius: 12,
                outline: "none",
              }}
              disabled={sending || sent}
            />
            <button
              type="button"
              onClick={handleSendEmail}
              disabled={sending || sent}
              data-testid={`${testId}-email-send`}
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                padding: "12px 18px",
                fontFamily: FONT,
                fontWeight: 700,
                fontSize: 14,
                color: "white",
                background: sent ? "#16a34a" : "rgba(249,115,22,0.85)",
                border: "1px solid " + (sent ? "#16a34a" : "rgba(249,115,22,1)"),
                borderRadius: 12,
                cursor: sending || sent ? "default" : "pointer",
                opacity: sending ? 0.7 : 1,
                whiteSpace: "nowrap",
              }}
            >
              {sent ? (
                <>
                  <Check size={15} /> Sent
                </>
              ) : sending ? (
                <>
                  <Loader2 size={15} className="animate-spin" /> Sending
                </>
              ) : (
                <>
                  <Mail size={15} /> Email me a copy
                </>
              )}
            </button>
          </div>
          {emailError ? (
            <div
              style={{
                marginTop: 6,
                fontFamily: FONT,
                fontSize: 12,
                color: "#fca5a5",
                display: "flex",
                alignItems: "center",
                gap: 5,
              }}
            >
              <AlertCircle size={12} /> Enter a valid email address.
            </div>
          ) : sent ? (
            <div
              data-testid={`${testId}-email-sent`}
              style={{
                marginTop: 6,
                fontFamily: FONT,
                fontSize: 12,
                color: "#86efac",
              }}
            >
              We sent your projections to {email.trim()}. Check your inbox.
            </div>
          ) : sendError ? (
            <div
              style={{
                marginTop: 6,
                fontFamily: FONT,
                fontSize: 12,
                color: "#fca5a5",
              }}
            >
              {sendError}
            </div>
          ) : (
            <div
              style={{
                marginTop: 6,
                fontFamily: FONT,
                fontSize: 11.5,
                color: "rgba(255,255,255,0.50)",
              }}
            >
              We'll email a clean summary. No spam. No newsletter signup.
            </div>
          )}
        </div>
      </div>

      <style>{`
        @media (max-width: 720px) {
          .roi-export-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  );
}
