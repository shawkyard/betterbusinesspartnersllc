/**
 * AuditROIPanel — the conversion centerpiece of the ICP Scanner results.
 *
 * Live ROI math driven by:
 *   - Average sale slider
 *   - Baseline conversion rate slider
 *   - One conversion-lift slider per missed audience
 *
 * Renders:
 *   - Big "Projected revenue over 12 months" headline
 *   - Audience-by-audience horizontal bar chart
 *   - Payback period + ROI multiple stat tiles
 *   - "Download Executive Report (PDF)" button — print on the fly
 *   - "Email me this report" — server-side capture
 *
 * Visually anchored to the page MID-CENTER (not right-rail). This is the
 * moment the sale closes.
 */
import { useMemo, useState, useCallback } from "react";
import { Sparkles, TrendingUp, FileDown, Mail, Target, DollarSign, Clock, Crown } from "lucide-react";
import AuditRoiExecutiveWizard from "./wizard/AuditRoiExecutiveWizard";
import {
  projectAuditROI,
  fmtUSD0,
  DEFAULT_LIFT_BY_URGENCY,
  type AuditAudienceInput,
  type AuditRoiInputs,
  type AuditRoiPerAudience,
} from "@shared/auditRoiModel";
import type { RoiExportPayload } from "@shared/roiExport";
import RoiExportPanel from "@/components/RoiExportPanel";
import { buildAuditExecPdf } from "@/lib/auditExecPdf";
import { downloadBlob } from "@/lib/roiPdf";

const FONT = "'Plus Jakarta Sans', sans-serif";
const ORANGE = "#F97316";
const ORANGE_DARK = "#ea580c";

type Props = {
  /**
   * Missed audiences pulled from the scan result. The panel seeds each one
   * with default monthly visitors + conversion lift, then lets the user
   * tune them.
   */
  missedAudiences: Array<{
    name: string;
    urgency: "high" | "medium" | "low";
    description?: string;
    opportunity?: string;
  }>;
  currentAudiencesCount: number;
  /** For PDF branding only. */
  businessName: string;
  businessType: string;
  /** Optional: scan overall score for the exec PDF. */
  overallScore?: number;
};

function urgencyColor(u: "high" | "medium" | "low"): string {
  return u === "high" ? "#EF4444" : u === "medium" ? "#F59E0B" : "#10B981";
}

export default function AuditROIPanel({
  missedAudiences,
  currentAudiencesCount,
  businessName,
  businessType,
  overallScore,
}: Props) {
  const [avgSaleValue, setAvgSaleValue] = useState(500);
  const [baselineConv, setBaselineConv] = useState(0.02);
  const [horizonMonths, setHorizonMonths] = useState(12);
  const [executive, setExecutive] = useState(false);

  const [audienceState, setAudienceState] = useState<AuditAudienceInput[]>(() =>
    missedAudiences.map((a, i) => ({
      id: `${i}-${a.name}`,
      name: a.name,
      urgency: a.urgency,
      conversionLift: DEFAULT_LIFT_BY_URGENCY[a.urgency],
    }))
  );

  const inputs: AuditRoiInputs = useMemo(
    () => ({
      avgSaleValue,
      baselineConversionRate: baselineConv,
      horizonMonths,
      currentAudiencesCount,
      missedAudiences: audienceState,
      applyChurnReduction: true,
    }),
    [avgSaleValue, baselineConv, horizonMonths, currentAudiencesCount, audienceState]
  );

  const result = useMemo(() => projectAuditROI(inputs), [inputs]);

  const updateAudienceLift = (id: string, lift: number) => {
    setAudienceState(prev => prev.map(a => (a.id === id ? { ...a, conversionLift: lift } : a)));
  };

  const maxAudienceRevenue = useMemo(
    () => Math.max(1, ...result.perAudience.map(a => a.horizonRevenue)),
    [result]
  );

  // Build payload for the generic Email-Me-A-Copy panel.
  const buildPayload = useCallback((): RoiExportPayload => {
    const inputLines = [
      { label: "Business", value: businessName },
      { label: "Average sale value", value: fmtUSD0(avgSaleValue) },
      { label: "Baseline conversion rate", value: `${(baselineConv * 100).toFixed(1)}%` },
      { label: "Time horizon", value: `${horizonMonths} months` },
      { label: "Current audiences served", value: currentAudiencesCount.toString() },
      { label: "Missed audiences", value: missedAudiences.length.toString() },
    ];
    const outputLines = [
      {
        label: `Net revenue uplift over ${horizonMonths} months`,
        value: fmtUSD0(result.netUpliftHorizonRevenue),
        emphasis: true,
        hint: "Revenue from new audience-targeted pages",
      },
      {
        label: "Projected monthly uplift",
        value: fmtUSD0(result.upliftMonthlyRevenue),
      },
      {
        label: "Payback period",
        value: Number.isFinite(result.paybackMonths)
          ? `${result.paybackMonths.toFixed(1)} months`
          : "Below break-even at these inputs",
      },
      {
        label: "ROI multiple",
        value: `${result.roiMultiple.toFixed(1)}×`,
        hint: `vs. ${fmtUSD0(result.bbpCostHorizon)} total BBP cost`,
      },
    ];
    return {
      kind: "site",
      title: "Executive Audit — Revenue Projection",
      subtitle: `${businessName} • ${businessType}`,
      generatedAt: new Date().toISOString(),
      inputs: { title: "Audit inputs", lines: inputLines },
      outputs: { title: "Projected results", lines: outputLines },
      reminders: [
        "Audience-targeted pages typically lift conversion 2–4× per page.",
        "Right-fit customers churn ~30% less — your revenue compounds.",
        "Live in days, not months. Every page built by hand by the BBP team.",
      ],
      cta: {
        label: "Start the $395/mo build",
        url: typeof window !== "undefined" ? `${window.location.origin}/#contact` : "/#contact",
      },
    };
  }, [
    businessName,
    businessType,
    avgSaleValue,
    baselineConv,
    horizonMonths,
    currentAudiencesCount,
    missedAudiences.length,
    result,
  ]);

  // Print exec PDF on the fly.
  const handlePrintExecPdf = () => {
    const blob = buildAuditExecPdf({
      businessName,
      businessType,
      overallScore,
      currentAudiencesCount,
      missedAudiences: missedAudiences.map((a, i) => ({
        name: a.name,
        urgency: a.urgency,
        description: a.description || "",
        opportunity: a.opportunity || "",
      })),
      inputs: {
        avgSaleValue,
        baselineConv,
        horizonMonths,
      },
      result,
    });
    const safe = businessName.replace(/[^a-z0-9]+/gi, "-").toLowerCase();
    downloadBlob(blob, `executive-audit-${safe}.pdf`);
  };

  if (executive) {
    return (
      <section
        data-testid="audit-roi-panel-executive"
        style={{ marginTop: 32, marginBottom: 32 }}
      >
        <AuditRoiExecutiveWizard
          missedAudiences={missedAudiences}
          currentAudiencesCount={currentAudiencesCount}
          businessName={businessName}
          onExit={() => setExecutive(false)}
        />
      </section>
    );
  }

  return (
    <section
      data-testid="audit-roi-panel"
      style={{
        background: "linear-gradient(135deg, rgba(249,115,22,0.06), rgba(139,92,246,0.04))",
        border: "1px solid rgba(249,115,22,0.25)",
        borderRadius: 22,
        padding: 0,
        marginTop: 32,
        marginBottom: 32,
        boxShadow: "0 12px 40px rgba(249,115,22,0.10)",
        overflow: "hidden",
      }}
    >
      {/* ── Headline ribbon ─────────────────────────────────────────────── */}
      <div
        style={{
          background: `linear-gradient(90deg, ${ORANGE}, ${ORANGE_DARK})`,
          padding: "18px 28px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          flexWrap: "wrap",
          gap: 12,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <Sparkles size={20} color="white" />
          <div>
            <div
              style={{
                fontFamily: FONT,
                fontWeight: 800,
                fontSize: 11,
                color: "rgba(255,255,255,0.85)",
                letterSpacing: "0.10em",
                textTransform: "uppercase",
              }}
            >
              Executive Revenue Projection
            </div>
            <h3
              style={{
                fontFamily: FONT,
                fontWeight: 900,
                fontSize: 22,
                color: "white",
                margin: "2px 0 0",
              }}
            >
              What audience-targeted pages would pay you
            </h3>
          </div>
        </div>

        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
          <button
            data-testid="audit-executive-toggle"
            onClick={() => setExecutive(true)}
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 6,
              padding: "8px 14px",
              borderRadius: 10,
              background: "rgba(0,0,0,0.18)",
              border: "1px solid rgba(255,255,255,0.35)",
              color: "white",
              fontFamily: FONT,
              fontWeight: 700,
              fontSize: 12.5,
              cursor: "pointer",
            }}
          >
            <Crown size={13} /> Executive Mode
          </button>
          <button
            data-testid="audit-exec-pdf-download"
            onClick={handlePrintExecPdf}
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 6,
              background: "white",
              color: ORANGE_DARK,
              border: "none",
              borderRadius: 10,
              padding: "10px 16px",
              fontFamily: FONT,
              fontWeight: 800,
              fontSize: 13,
              cursor: "pointer",
              boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
            }}
          >
            <FileDown size={14} /> Print Exec Report
          </button>
        </div>
      </div>

      {/* ── Big number ──────────────────────────────────────────────────── */}
      <div
        style={{
          padding: "28px 32px 12px",
          textAlign: "center",
        }}
      >
        <div
          style={{
            fontFamily: FONT,
            fontSize: 13,
            color: "#6b7280",
            fontWeight: 700,
            letterSpacing: "0.04em",
            textTransform: "uppercase",
            marginBottom: 6,
          }}
        >
          Projected net revenue uplift over {horizonMonths} months
        </div>
        <div
          data-testid="audit-headline-revenue"
          style={{
            fontFamily: FONT,
            fontWeight: 900,
            fontSize: "clamp(40px, 6vw, 64px)",
            color: ORANGE_DARK,
            lineHeight: 1.05,
            letterSpacing: "-0.02em",
          }}
        >
          {fmtUSD0(result.netUpliftHorizonRevenue)}
        </div>
        <div
          style={{
            fontFamily: FONT,
            fontSize: 14,
            color: "#6b7280",
            marginTop: 8,
            maxWidth: 600,
            marginLeft: "auto",
            marginRight: "auto",
            lineHeight: 1.5,
          }}
        >
          On top of your existing baseline — driven by{" "}
          <strong style={{ color: "#111827" }}>{missedAudiences.length} new audience-targeted pages</strong>{" "}
          with conversion lift typical for right-fit landing pages.
        </div>
      </div>

      {/* ── Stat tiles ──────────────────────────────────────────────────── */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
          gap: 12,
          padding: "0 28px 24px",
        }}
      >
        <StatTile
          icon={<DollarSign size={18} color="#10B981" />}
          label="Monthly uplift"
          value={fmtUSD0(result.upliftMonthlyRevenue)}
          color="#10B981"
        />
        <StatTile
          icon={<Clock size={18} color="#3B82F6" />}
          label="Payback period"
          value={
            Number.isFinite(result.paybackMonths)
              ? `${result.paybackMonths < 1 ? "<1" : result.paybackMonths.toFixed(1)} mo`
              : "—"
          }
          color="#3B82F6"
        />
        <StatTile
          icon={<TrendingUp size={18} color={ORANGE} />}
          label="ROI multiple"
          value={`${result.roiMultiple.toFixed(1)}×`}
          color={ORANGE}
        />
        <StatTile
          icon={<Target size={18} color="#8B5CF6" />}
          label="Audiences captured"
          value={missedAudiences.length.toString()}
          color="#8B5CF6"
        />
      </div>

      {/* ── Inputs (sliders) ────────────────────────────────────────────── */}
      <div
        style={{
          padding: "0 28px 24px",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
          gap: 18,
        }}
      >
        <SliderField
          label="Average sale value"
          testId="slider-avg-sale"
          value={avgSaleValue}
          min={50}
          max={10000}
          step={50}
          format={v => fmtUSD0(v)}
          onChange={setAvgSaleValue}
        />
        <SliderField
          label="Baseline conversion rate"
          testId="slider-baseline-conv"
          value={Math.round(baselineConv * 1000) / 1000}
          min={0.005}
          max={0.1}
          step={0.005}
          format={v => `${(v * 100).toFixed(1)}%`}
          onChange={setBaselineConv}
        />
        <SliderField
          label="Time horizon"
          testId="slider-horizon"
          value={horizonMonths}
          min={3}
          max={36}
          step={1}
          format={v => `${v} months`}
          onChange={v => setHorizonMonths(Math.round(v))}
        />
      </div>

      {/* ── Per-audience sliders + bar chart ────────────────────────────── */}
      {result.perAudience.length > 0 && (
        <div
          style={{
            padding: "0 28px 24px",
          }}
        >
          <div
            style={{
              fontFamily: FONT,
              fontWeight: 800,
              fontSize: 12,
              color: "#6b7280",
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              marginBottom: 10,
            }}
          >
            Per-audience conversion lift — tune each one
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            {result.perAudience.map(a => (
              <AudienceLiftRow
                key={a.id}
                audience={a}
                maxRevenue={maxAudienceRevenue}
                onLiftChange={updateAudienceLift}
              />
            ))}
          </div>
        </div>
      )}

      {/* ── Reminder strip ──────────────────────────────────────────────── */}
      <div
        data-testid="audit-reminder-strip"
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
          gap: 10,
          padding: "0 28px 24px",
        }}
      >
        <Reminder color="#10B981" text="Audience-targeted pages typically lift conversion 2–4×" />
        <Reminder color="#3B82F6" text="Right-fit customers churn ~30% less — your revenue compounds" />
        <Reminder color={ORANGE} text="Live in days, not months — every page built by Alma personally" />
      </div>

      {/* ── Generic export panel (email me a copy) ──────────────────────── */}
      <div style={{ padding: "0 28px 28px" }}>
        <RoiExportPanel testId="audit-roi-export" buildPayload={buildPayload} />
      </div>

      <style>{`
        @media (max-width: 720px) {
          [data-testid="audit-headline-revenue"] { font-size: 40px !important; }
        }
      `}</style>
    </section>
  );
}

// ── Sub-components ──────────────────────────────────────────────────────────
function StatTile({
  icon,
  label,
  value,
  color,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  color: string;
}) {
  return (
    <div
      style={{
        background: "white",
        border: `1px solid ${color}22`,
        borderRadius: 12,
        padding: "14px 16px",
        display: "flex",
        flexDirection: "column",
        gap: 4,
        boxShadow: "0 2px 8px rgba(0,0,0,0.03)",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
        {icon}
        <span
          style={{
            fontFamily: FONT,
            fontSize: 11,
            color: "#6b7280",
            fontWeight: 700,
            letterSpacing: "0.04em",
            textTransform: "uppercase",
          }}
        >
          {label}
        </span>
      </div>
      <div
        style={{
          fontFamily: FONT,
          fontWeight: 900,
          fontSize: 22,
          color,
          lineHeight: 1.1,
        }}
      >
        {value}
      </div>
    </div>
  );
}

function SliderField({
  label,
  testId,
  value,
  min,
  max,
  step,
  format,
  onChange,
}: {
  label: string;
  testId: string;
  value: number;
  min: number;
  max: number;
  step: number;
  format: (n: number) => string;
  onChange: (v: number) => void;
}) {
  return (
    <label style={{ display: "block" }}>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "baseline",
          marginBottom: 6,
        }}
      >
        <span style={{ fontFamily: FONT, fontWeight: 700, fontSize: 12.5, color: "#6b7280" }}>
          {label}
        </span>
        <span style={{ fontFamily: FONT, fontWeight: 800, fontSize: 14, color: "#111827" }}>
          {format(value)}
        </span>
      </div>
      <input
        type="range"
        data-testid={testId}
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={e => onChange(Number(e.target.value))}
        style={{
          width: "100%",
          accentColor: ORANGE,
          height: 6,
        }}
      />
    </label>
  );
}

function AudienceLiftRow({
  audience,
  maxRevenue,
  onLiftChange,
}: {
  audience: AuditRoiPerAudience;
  maxRevenue: number;
  onLiftChange: (id: string, lift: number) => void;
}) {
  const widthPct = (audience.horizonRevenue / maxRevenue) * 100;
  const color = urgencyColor(audience.urgency);
  return (
    <div
      style={{
        background: "white",
        border: "1px solid #e5e7eb",
        borderRadius: 12,
        padding: "12px 14px",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 10,
          marginBottom: 8,
          flexWrap: "wrap",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <span
            style={{
              width: 8,
              height: 8,
              borderRadius: "50%",
              background: color,
              flexShrink: 0,
            }}
          />
          <span
            style={{
              fontFamily: FONT,
              fontWeight: 700,
              fontSize: 13.5,
              color: "#111827",
            }}
          >
            {audience.name}
          </span>
        </div>
        <span
          style={{
            fontFamily: FONT,
            fontWeight: 800,
            fontSize: 14,
            color: "#111827",
          }}
        >
          {fmtUSD0(audience.horizonRevenue)}
        </span>
      </div>

      {/* Bar */}
      <div
        style={{
          width: "100%",
          height: 8,
          background: "#f3f4f6",
          borderRadius: 999,
          overflow: "hidden",
          marginBottom: 10,
        }}
      >
        <div
          data-testid={`audience-bar-${audience.id}`}
          style={{
            width: `${widthPct}%`,
            height: "100%",
            background: `linear-gradient(90deg, ${color}, ${color}aa)`,
            borderRadius: 999,
            transition: "width 0.25s ease",
          }}
        />
      </div>

      {/* Lift slider */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "baseline",
          marginBottom: 4,
        }}
      >
        <span style={{ fontFamily: FONT, fontSize: 11.5, color: "#9ca3af" }}>
          Conversion lift vs. baseline
        </span>
        <span
          style={{
            fontFamily: FONT,
            fontWeight: 700,
            fontSize: 12.5,
            color: color,
          }}
        >
          {audience.conversionLift.toFixed(1)}×
        </span>
      </div>
      <input
        type="range"
        data-testid={`audience-lift-${audience.id}`}
        min={1}
        max={6}
        step={0.1}
        value={audience.conversionLift}
        onChange={e => onLiftChange(audience.id, Number(e.target.value))}
        style={{
          width: "100%",
          accentColor: color,
          height: 4,
        }}
      />
    </div>
  );
}

function Reminder({ color, text }: { color: string; text: string }) {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: 8,
        padding: "10px 12px",
        background: `${color}10`,
        border: `1px solid ${color}33`,
        borderRadius: 10,
        fontFamily: FONT,
        fontSize: 12.5,
        color: "#374151",
        lineHeight: 1.4,
      }}
    >
      <span
        style={{
          width: 6,
          height: 6,
          borderRadius: "50%",
          background: color,
          flexShrink: 0,
        }}
      />
      {text}
    </div>
  );
}
