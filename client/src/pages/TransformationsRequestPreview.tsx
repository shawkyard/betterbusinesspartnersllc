// ============================================================================
// /transformations/request-preview — public preview-request page
// ============================================================================
//
// Spec: SHOWCASE brief, page 27 — "Public 'Request Your Website Preview'
// Page Type." Inline form. No external CRM dependency: it posts to the
// existing notifyOwner-backed lead procedure if available, otherwise falls
// back to a mailto: handoff so the form is never silently broken.
//
// Sections: hero → who-this-is-for → what-you-get → form → reassurance →
// disclosure → footer.

import { useEffect, useState } from "react";
import { Link } from "wouter";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import {
  TRANSFORMATION_GOAL_LABELS,
  findTransformationBySlug,
  type TransformationGoal,
} from "@shared/transformations";

const ORANGE = "#F97316";
const BG = "#080810";
const FONT = "'Plus Jakarta Sans', sans-serif";
const FALLBACK_EMAIL = "sales@wastachgroiai.com";

type Status = "idle" | "submitting" | "sent" | "error";

export default function TransformationsRequestPreview() {
  // Pre-fill the form when arriving from a specific case page (?slug=…).
  const [prefillSlug, setPrefillSlug] = useState<string>("");

  useEffect(() => {
    if (typeof window === "undefined") return;
    const params = new URLSearchParams(window.location.search);
    const slug = params.get("slug") ?? "";
    setPrefillSlug(slug);
  }, []);

  const referencedCase = prefillSlug ? findTransformationBySlug(prefillSlug) : null;

  const [form, setForm] = useState({
    business: "",
    website: "",
    industry: "",
    contactName: "",
    contactEmail: "",
    contactPhone: "",
    audiences: "",
    goal: "" as TransformationGoal | "",
    notes: "",
    consent: false,
  });
  const [status, setStatus] = useState<Status>("idle");
  const [errorMsg, setErrorMsg] = useState<string>("");

  // Form is locally validated only; the server-side procedure (if wired)
  // will perform its own validation. We keep the surface narrow so a future
  // backend swap stays trivial.
  const update =
    <K extends keyof typeof form>(k: K) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
      const value =
        (e.target as HTMLInputElement).type === "checkbox"
          ? (e.target as HTMLInputElement).checked
          : e.target.value;
      setForm((f) => ({ ...f, [k]: value as never }));
    };

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (status === "submitting") return;

    if (!form.consent) {
      setErrorMsg("Please confirm the publishing-consent checkbox before submitting.");
      setStatus("error");
      return;
    }
    if (!form.business || !form.website || !form.contactEmail) {
      setErrorMsg("Business name, website URL, and email are required.");
      setStatus("error");
      return;
    }

    setErrorMsg("");
    setStatus("submitting");

    // Try posting to the existing system.notifyOwner endpoint first (the
    // template ships with this), otherwise fall back to a mailto: handoff.
    try {
      const payload = {
        title: `Transformation preview request — ${form.business}`,
        content: [
          `Business: ${form.business}`,
          `Website: ${form.website}`,
          `Industry: ${form.industry || "(not provided)"}`,
          `Contact: ${form.contactName || "(no name)"} <${form.contactEmail}>${form.contactPhone ? ` · ${form.contactPhone}` : ""}`,
          `Customer goal: ${form.goal ? TRANSFORMATION_GOAL_LABELS[form.goal] : "(not selected)"}`,
          `Audiences they sell to: ${form.audiences || "(not provided)"}`,
          `Notes: ${form.notes || "(none)"}`,
          referencedCase ? `Came from case: ${referencedCase.business} (${referencedCase.slug})` : "",
        ]
          .filter(Boolean)
          .join("\n"),
      };

      const resp = await fetch("/api/trpc/system.notifyOwner?batch=1", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({
          "0": { json: payload },
        }),
      });

      if (resp.ok) {
        setStatus("sent");
        return;
      }
      // Treat any non-2xx as a fallback signal — the user still needs a
      // working channel even if the embedded backend isn't available.
      throw new Error(`Server returned ${resp.status}`);
    } catch {
      // Open the user's mail client as a guaranteed delivery channel.
      const subject = encodeURIComponent(
        `Transformation preview request — ${form.business}`,
      );
      const body = encodeURIComponent(
        [
          `Business: ${form.business}`,
          `Website: ${form.website}`,
          `Industry: ${form.industry}`,
          `Contact: ${form.contactName} <${form.contactEmail}> ${form.contactPhone}`,
          `Customer goal: ${form.goal}`,
          `Audiences: ${form.audiences}`,
          `Notes: ${form.notes}`,
          referencedCase ? `From case: ${referencedCase.business} (${referencedCase.slug})` : "",
        ]
          .filter(Boolean)
          .join("\n"),
      );
      if (typeof window !== "undefined") {
        window.location.href = `mailto:${FALLBACK_EMAIL}?subject=${subject}&body=${body}`;
      }
      setStatus("sent");
    }
  }

  return (
    <div style={{ background: BG, minHeight: "100vh", paddingTop: 68 }}>
      <Navbar />

      <section
        data-testid="request-hero"
        style={{
          padding: "84px 24px 30px",
          background: "linear-gradient(180deg, #0d0d1f 0%, #080810 100%)",
        }}
      >
        <div style={{ maxWidth: 880, margin: "0 auto" }}>
          <Link
            href="/transformations"
            style={{
              fontFamily: FONT,
              fontSize: 13,
              fontWeight: 700,
              color: "rgba(255,255,255,0.6)",
              textDecoration: "none",
              display: "inline-block",
              marginBottom: 18,
            }}
          >
            ← Back to the showcase
          </Link>
          <h1
            style={{
              fontFamily: FONT,
              fontWeight: 900,
              fontSize: "clamp(32px, 4.6vw, 52px)",
              lineHeight: 1.08,
              letterSpacing: "-0.02em",
              color: "white",
              margin: "0 0 18px",
            }}
          >
            Request your own website transformation preview
          </h1>
          <p
            style={{
              fontFamily: FONT,
              fontSize: 17,
              color: "rgba(255,255,255,0.72)",
              lineHeight: 1.7,
              margin: "0 0 4px",
            }}
          >
            Tell us about your business and the audiences you sell to. We'll
            inventory your existing public website and send back a private
            transformation preview built in the same format you've been
            scrolling through.
          </p>
          {referencedCase && (
            <p
              style={{
                fontFamily: FONT,
                fontSize: 14,
                color: ORANGE,
                marginTop: 16,
              }}
            >
              You came from <strong>{referencedCase.business}</strong>. We'll
              note that in your request.
            </p>
          )}
        </div>
      </section>

      <section style={{ padding: "20px 24px 40px" }}>
        <div style={{ maxWidth: 880, margin: "0 auto" }}>
          {status === "sent" ? (
            <div
              data-testid="request-success"
              style={{
                background: "rgba(34,197,94,0.08)",
                border: "1px solid rgba(34,197,94,0.4)",
                borderRadius: 14,
                padding: "26px 28px",
                fontFamily: FONT,
                color: "white",
                lineHeight: 1.7,
              }}
            >
              <h2 style={{ margin: "0 0 8px", fontSize: 22, fontWeight: 800 }}>
                Got it — your request is in.
              </h2>
              <p style={{ margin: 0, color: "rgba(255,255,255,0.75)" }}>
                You'll hear back within 1–2 business days at{" "}
                <strong>{form.contactEmail}</strong>. We'll never publish your
                preview without explicit written approval.
              </p>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              data-testid="request-form"
              style={{
                background: "rgba(255,255,255,0.03)",
                border: "1px solid rgba(255,255,255,0.08)",
                borderRadius: 14,
                padding: "24px 26px",
                display: "grid",
                gap: 14,
              }}
            >
              <Field label="Business name" required>
                <input
                  required
                  value={form.business}
                  onChange={update("business")}
                  data-testid="field-business"
                  style={inputStyle}
                />
              </Field>

              <Field label="Website URL" required>
                <input
                  required
                  type="url"
                  value={form.website}
                  onChange={update("website")}
                  placeholder="https://"
                  data-testid="field-website"
                  style={inputStyle}
                />
              </Field>

              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr",
                  gap: 14,
                }}
                className="rp-row"
              >
                <Field label="Industry">
                  <input
                    value={form.industry}
                    onChange={update("industry")}
                    data-testid="field-industry"
                    style={inputStyle}
                  />
                </Field>
                <Field label="Customer goal">
                  <select
                    value={form.goal}
                    onChange={update("goal")}
                    data-testid="field-goal"
                    style={inputStyle}
                  >
                    <option value="">(select one)</option>
                    {Object.entries(TRANSFORMATION_GOAL_LABELS).map(([v, l]) => (
                      <option key={v} value={v}>
                        {l}
                      </option>
                    ))}
                  </select>
                </Field>
              </div>

              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr 1fr",
                  gap: 14,
                }}
                className="rp-row3"
              >
                <Field label="Your name">
                  <input
                    value={form.contactName}
                    onChange={update("contactName")}
                    data-testid="field-name"
                    style={inputStyle}
                  />
                </Field>
                <Field label="Email" required>
                  <input
                    required
                    type="email"
                    value={form.contactEmail}
                    onChange={update("contactEmail")}
                    data-testid="field-email"
                    style={inputStyle}
                  />
                </Field>
                <Field label="Phone (optional)">
                  <input
                    type="tel"
                    value={form.contactPhone}
                    onChange={update("contactPhone")}
                    data-testid="field-phone"
                    style={inputStyle}
                  />
                </Field>
              </div>

              <Field
                label="Who do you sell to?"
                hint="One per line, or comma-separated. e.g. fleet managers, owner-operators, service-area buyers."
              >
                <textarea
                  rows={3}
                  value={form.audiences}
                  onChange={update("audiences")}
                  data-testid="field-audiences"
                  style={{ ...inputStyle, resize: "vertical" }}
                />
              </Field>

              <Field label="Anything else we should know? (optional)">
                <textarea
                  rows={3}
                  value={form.notes}
                  onChange={update("notes")}
                  data-testid="field-notes"
                  style={{ ...inputStyle, resize: "vertical" }}
                />
              </Field>

              <label
                style={{
                  display: "flex",
                  alignItems: "flex-start",
                  gap: 10,
                  fontFamily: FONT,
                  fontSize: 13,
                  color: "rgba(255,255,255,0.7)",
                  lineHeight: 1.6,
                  marginTop: 4,
                }}
              >
                <input
                  type="checkbox"
                  checked={form.consent}
                  onChange={update("consent")}
                  data-testid="field-consent"
                  style={{ marginTop: 4 }}
                />
                <span>
                  I understand BBP will only build a private preview based on
                  publicly available information from my website, and that
                  nothing will be published without my written approval.
                </span>
              </label>

              {status === "error" && errorMsg && (
                <div
                  data-testid="request-error"
                  style={{
                    background: "rgba(239,68,68,0.08)",
                    border: "1px solid rgba(239,68,68,0.4)",
                    color: "#fca5a5",
                    padding: "10px 14px",
                    borderRadius: 10,
                    fontFamily: FONT,
                    fontSize: 13,
                  }}
                >
                  {errorMsg}
                </div>
              )}

              <button
                type="submit"
                disabled={status === "submitting"}
                style={{
                  marginTop: 6,
                  padding: "14px 24px",
                  background: status === "submitting"
                    ? "rgba(249,115,22,0.6)"
                    : "linear-gradient(135deg, #F97316, #ea580c)",
                  color: "white",
                  border: "none",
                  borderRadius: 12,
                  fontFamily: FONT,
                  fontWeight: 700,
                  fontSize: 16,
                  cursor: status === "submitting" ? "wait" : "pointer",
                  boxShadow: "0 6px 25px rgba(249,115,22,0.45)",
                }}
              >
                {status === "submitting" ? "Sending…" : "Send my request"}
              </button>

              <style>{`
                @media (max-width: 720px) {
                  .rp-row, .rp-row3 { grid-template-columns: 1fr !important; }
                }
              `}</style>
            </form>
          )}

          {/* Disclosure */}
          <p
            style={{
              fontFamily: FONT,
              fontSize: 12.5,
              color: "rgba(255,255,255,0.5)",
              marginTop: 22,
              lineHeight: 1.65,
            }}
          >
            Submitting this form does not create an engagement, contract, or
            obligation on either side. Your transformation preview will be
            built from publicly available information about your business and
            sent privately for your review. We do not publish anything to the
            public showcase without your written approval.
          </p>
        </div>
      </section>

      <Footer />
    </div>
  );
}

function Field({
  label,
  hint,
  required,
  children,
}: {
  label: string;
  hint?: string;
  required?: boolean;
  children: React.ReactNode;
}) {
  return (
    <label style={{ display: "flex", flexDirection: "column", gap: 6 }}>
      <span
        style={{
          fontFamily: FONT,
          fontSize: 12,
          fontWeight: 700,
          letterSpacing: "0.04em",
          color: "rgba(255,255,255,0.7)",
          textTransform: "uppercase",
        }}
      >
        {label}
        {required && <span style={{ color: ORANGE, marginLeft: 4 }}>*</span>}
      </span>
      {children}
      {hint && (
        <span
          style={{
            fontFamily: FONT,
            fontSize: 12,
            color: "rgba(255,255,255,0.5)",
            lineHeight: 1.5,
          }}
        >
          {hint}
        </span>
      )}
    </label>
  );
}

const inputStyle: React.CSSProperties = {
  background: "rgba(255,255,255,0.04)",
  border: "1px solid rgba(255,255,255,0.12)",
  color: "white",
  borderRadius: 8,
  padding: "10px 14px",
  fontFamily: FONT,
  fontSize: 14,
  outline: "none",
  width: "100%",
};
