/**
 * ExecutiveWizardShell — 5-step ROI wizard chrome.
 *
 * Reusable across Site ROI (home), Audit ROI (scan), Partner Earnings
 * (/partners). The parent owns the wizard state (presets + values) and
 * passes the rendered step content as children. The shell provides:
 *   - Persistent KPI header (the headline number that follows the user)
 *   - 5-step stepper
 *   - Back / Next nav
 *   - Consistent dark-luxury chrome
 */
import { ReactNode } from "react";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import { PRESET_META } from "@shared/executiveRoiForecast";

export interface WizardStepDef {
  id: number;
  title: string;
  subtitle: string;
}

export interface PersistentKpi {
  label: string;
  value: string;
  trend?: "up" | "neutral";
}

interface Props {
  steps: WizardStepDef[];
  currentStepId: number;
  onStepChange: (id: number) => void;
  /** Persistent KPIs shown above the wizard, follow the user through every step. */
  persistentKpis: PersistentKpi[];
  /** Active preset id (or null for custom). */
  presetId: "conservative" | "realistic" | "aggressive" | null;
  onPresetChange: (id: "conservative" | "realistic" | "aggressive") => void;
  /** Per-calculator preset descriptions to override defaults. */
  presetDescriptions?: Partial<Record<"conservative" | "realistic" | "aggressive", string>>;
  children: ReactNode;
  /** Optional CTA shown next to the Next button (e.g. on step 5). */
  primaryAction?: { label: string; onClick: () => void } | null;
  /** Optional close/exit button (e.g. "Switch to simple") */
  onExit?: () => void;
  /** Calculator title shown in the wizard header. */
  title: string;
  /** "Executive Mode" or similar tag word. */
  tagline?: string;
}

const FONT = "'Plus Jakarta Sans', sans-serif";
const SERIF = "'Playfair Display', Georgia, serif";

export default function ExecutiveWizardShell({
  steps,
  currentStepId,
  onStepChange,
  persistentKpis,
  presetId,
  onPresetChange,
  presetDescriptions,
  children,
  primaryAction,
  onExit,
  title,
  tagline = "Executive Mode",
}: Props) {
  const currentIndex = Math.max(0, steps.findIndex(s => s.id === currentStepId));
  const currentStep = steps[currentIndex];
  const isFirst = currentIndex === 0;
  const isLast = currentIndex === steps.length - 1;

  const presetIds: Array<"conservative" | "realistic" | "aggressive"> = [
    "conservative",
    "realistic",
    "aggressive",
  ];

  return (
    <div
      style={{
        background: "linear-gradient(180deg, #0B0B12 0%, #11121A 100%)",
        border: "1px solid rgba(249,115,22,0.18)",
        borderRadius: 20,
        padding: "28px 28px 32px",
        color: "white",
        fontFamily: FONT,
        boxShadow: "0 30px 80px rgba(0,0,0,0.45)",
      }}
      data-testid="executive-wizard-shell"
    >
      {/* ── HEADER ───────────────────────────────────────────────────── */}
      <div
        style={{
          display: "flex",
          alignItems: "flex-start",
          justifyContent: "space-between",
          gap: 16,
          marginBottom: 20,
          flexWrap: "wrap",
        }}
      >
        <div>
          <div
            style={{
              display: "inline-block",
              padding: "4px 10px",
              borderRadius: 999,
              background: "rgba(249,115,22,0.15)",
              border: "1px solid rgba(249,115,22,0.3)",
              fontSize: 11,
              fontWeight: 700,
              letterSpacing: 1.5,
              textTransform: "uppercase",
              color: "#F97316",
              marginBottom: 8,
            }}
          >
            {tagline}
          </div>
          <h2
            style={{
              fontFamily: SERIF,
              fontWeight: 700,
              fontSize: 28,
              lineHeight: 1.15,
              margin: 0,
              color: "white",
            }}
          >
            {title}
          </h2>
          <p
            style={{
              margin: "4px 0 0",
              fontSize: 13.5,
              color: "rgba(255,255,255,0.55)",
            }}
          >
            Step {currentIndex + 1} of {steps.length} — {currentStep?.title}
          </p>
        </div>
        {onExit && (
          <button
            onClick={onExit}
            data-testid="exec-wizard-exit"
            style={{
              fontFamily: FONT,
              fontSize: 12.5,
              fontWeight: 600,
              padding: "8px 14px",
              borderRadius: 10,
              background: "rgba(255,255,255,0.05)",
              border: "1px solid rgba(255,255,255,0.12)",
              color: "rgba(255,255,255,0.75)",
              cursor: "pointer",
            }}
          >
            ← Back to simple
          </button>
        )}
      </div>

      {/* ── PERSISTENT KPI BAR ─────────────────────────────────────── */}
      {persistentKpis.length > 0 && (
        <div
          style={{
            display: "grid",
            gridTemplateColumns: `repeat(${persistentKpis.length}, 1fr)`,
            gap: 12,
            marginBottom: 24,
          }}
          data-testid="exec-wizard-persistent-kpis"
        >
          {persistentKpis.map((k, i) => (
            <div
              key={i}
              style={{
                padding: "14px 16px",
                background: "rgba(249,115,22,0.06)",
                border: "1px solid rgba(249,115,22,0.18)",
                borderRadius: 12,
              }}
            >
              <div
                style={{
                  fontSize: 10.5,
                  letterSpacing: 1.2,
                  fontWeight: 700,
                  textTransform: "uppercase",
                  color: "rgba(249,115,22,0.85)",
                  marginBottom: 4,
                }}
              >
                {k.label}
              </div>
              <div
                style={{
                  fontFamily: SERIF,
                  fontSize: 24,
                  fontWeight: 700,
                  color: "white",
                  lineHeight: 1.15,
                }}
              >
                {k.value}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* ── STEPPER ────────────────────────────────────────────────── */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 0,
          marginBottom: 24,
          flexWrap: "wrap",
        }}
        data-testid="exec-wizard-stepper"
      >
        {steps.map((s, i) => {
          const isDone = i < currentIndex;
          const isCurrent = i === currentIndex;
          return (
            <div key={s.id} style={{ display: "flex", alignItems: "center", flex: 1, minWidth: 0 }}>
              <button
                onClick={() => onStepChange(s.id)}
                data-testid={`exec-wizard-step-${s.id}`}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 8,
                  padding: "6px 10px",
                  background: "transparent",
                  border: "none",
                  cursor: "pointer",
                  color: isCurrent ? "white" : isDone ? "rgba(255,255,255,0.7)" : "rgba(255,255,255,0.35)",
                  fontFamily: FONT,
                  fontSize: 12,
                  fontWeight: isCurrent ? 700 : 500,
                  minWidth: 0,
                  flex: 1,
                }}
              >
                <span
                  style={{
                    width: 24,
                    height: 24,
                    minWidth: 24,
                    borderRadius: "50%",
                    background: isCurrent
                      ? "linear-gradient(135deg, #F97316, #FB923C)"
                      : isDone
                      ? "rgba(16,185,129,0.85)"
                      : "rgba(255,255,255,0.08)",
                    color: isCurrent || isDone ? "white" : "rgba(255,255,255,0.5)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontWeight: 800,
                    fontSize: 11,
                    border: isCurrent ? "2px solid rgba(255,255,255,0.4)" : "none",
                  }}
                >
                  {isDone ? <Check size={12} /> : s.id}
                </span>
                <span style={{ whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                  {s.title}
                </span>
              </button>
              {i < steps.length - 1 && (
                <div
                  style={{
                    height: 2,
                    flex: 1,
                    background: isDone ? "rgba(16,185,129,0.5)" : "rgba(255,255,255,0.08)",
                    minWidth: 8,
                  }}
                />
              )}
            </div>
          );
        })}
      </div>

      {/* ── QUICK PRESETS ──────────────────────────────────────────── */}
      <div style={{ marginBottom: 24 }}>
        <div
          style={{
            fontSize: 11,
            letterSpacing: 1.4,
            fontWeight: 700,
            textTransform: "uppercase",
            color: "rgba(255,255,255,0.55)",
            marginBottom: 10,
          }}
        >
          Quick Presets
        </div>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
            gap: 10,
          }}
          data-testid="exec-wizard-presets"
        >
          {presetIds.map(pid => {
            const meta = PRESET_META[pid];
            const isActive = presetId === pid;
            const desc = presetDescriptions?.[pid] || meta.sublabel;
            return (
              <button
                key={pid}
                onClick={() => onPresetChange(pid)}
                data-testid={`exec-wizard-preset-${pid}`}
                style={{
                  padding: "12px 14px",
                  borderRadius: 12,
                  background: isActive
                    ? `linear-gradient(135deg, ${meta.colorHex}33, ${meta.colorHex}1A)`
                    : "rgba(255,255,255,0.03)",
                  border: isActive
                    ? `1.5px solid ${meta.colorHex}`
                    : "1px solid rgba(255,255,255,0.08)",
                  textAlign: "left",
                  cursor: "pointer",
                  fontFamily: FONT,
                  color: "white",
                  transition: "all 0.15s ease",
                }}
              >
                <div
                  style={{
                    fontWeight: 800,
                    fontSize: 14,
                    color: isActive ? meta.colorHex : "white",
                    marginBottom: 2,
                  }}
                >
                  {meta.label}
                </div>
                <div style={{ fontSize: 11.5, color: "rgba(255,255,255,0.55)" }}>{desc}</div>
              </button>
            );
          })}
        </div>
      </div>

      {/* ── STEP CONTENT ───────────────────────────────────────────── */}
      <div data-testid="exec-wizard-step-content">{children}</div>

      {/* ── NAV ────────────────────────────────────────────────────── */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 12,
          marginTop: 28,
          paddingTop: 18,
          borderTop: "1px solid rgba(255,255,255,0.07)",
        }}
      >
        <button
          onClick={() => !isFirst && onStepChange(steps[currentIndex - 1].id)}
          disabled={isFirst}
          data-testid="exec-wizard-back"
          style={{
            padding: "10px 18px",
            borderRadius: 10,
            background: "rgba(255,255,255,0.05)",
            border: "1px solid rgba(255,255,255,0.12)",
            color: isFirst ? "rgba(255,255,255,0.3)" : "white",
            cursor: isFirst ? "not-allowed" : "pointer",
            fontFamily: FONT,
            fontWeight: 600,
            fontSize: 13,
            display: "flex",
            alignItems: "center",
            gap: 6,
          }}
        >
          <ArrowLeft size={14} /> Back
        </button>

        <div style={{ display: "flex", gap: 10 }}>
          {primaryAction && (
            <button
              onClick={primaryAction.onClick}
              data-testid="exec-wizard-primary-action"
              style={{
                padding: "10px 18px",
                borderRadius: 10,
                background: "transparent",
                border: "1px solid rgba(249,115,22,0.5)",
                color: "#F97316",
                cursor: "pointer",
                fontFamily: FONT,
                fontWeight: 700,
                fontSize: 13,
              }}
            >
              {primaryAction.label}
            </button>
          )}
          <button
            onClick={() => !isLast && onStepChange(steps[currentIndex + 1].id)}
            disabled={isLast}
            data-testid="exec-wizard-next"
            style={{
              padding: "10px 22px",
              borderRadius: 10,
              background: isLast
                ? "rgba(255,255,255,0.08)"
                : "linear-gradient(135deg, #F97316, #FB923C)",
              border: "none",
              color: isLast ? "rgba(255,255,255,0.4)" : "white",
              cursor: isLast ? "not-allowed" : "pointer",
              fontFamily: FONT,
              fontWeight: 800,
              fontSize: 13,
              display: "flex",
              alignItems: "center",
              gap: 6,
              boxShadow: isLast ? "none" : "0 6px 22px rgba(249,115,22,0.45)",
            }}
          >
            {isLast ? "Done" : `Next: ${steps[currentIndex + 1]?.title || ""}`}
            {!isLast && <ArrowRight size={14} />}
          </button>
        </div>
      </div>
    </div>
  );
}
