/**
 * AuditRoiExecutiveWizard — 5-step Executive Mode for the ICP audit ROI.
 *
 * Audience: a prospect who just got a free audit and is deciding whether
 * to greenlight a multi-audience audience-targeted website build.
 */
import { useMemo, useState, useCallback } from "react";
import { Download } from "lucide-react";
import ExecutiveWizardShell, { type WizardStepDef } from "./ExecutiveWizardShell";
import TrajectoryChart from "./TrajectoryChart";
import InteractiveTrajectoryChart from "./InteractiveTrajectoryChart";
import YearByYearTable from "./YearByYearTable";
import {
  projectExecutiveForecast,
  fmtExecUSD,
  fmtMonths,
  fmtPct,
  type ExecutiveForecastInput,
} from "@shared/executiveRoiForecast";
import {
  projectAuditROI,
  DEFAULT_LIFT_BY_URGENCY,
  type AuditAudienceInput,
  type AuditRoiInputs,
} from "@shared/auditRoiModel";
import { downloadExecutiveRoiPdf } from "@/lib/executiveRoiPdf";

const STEPS: WizardStepDef[] = [
  { id: 1, title: "Business Inputs", subtitle: "Avg sale, baseline conversion" },
  { id: 2, title: "Per-Audience Lift", subtitle: "Tune each missed audience" },
  { id: 3, title: "Cost & Ramp", subtitle: "Investment + how fast to peak" },
  { id: 4, title: "Executive Analysis", subtitle: "Headline ROI numbers" },
  { id: 5, title: "5-Year Outlook", subtitle: "Trajectory + boardroom report" },
];

interface PresetValues {
  liftMultiplier: number;
  rampSpeed: number;
  peakEnrollmentYear: number;
  retentionRate: number;
}

const PRESETS: Record<"conservative" | "realistic" | "aggressive", PresetValues> = {
  conservative: { liftMultiplier: 0.6, rampSpeed: 0.8, peakEnrollmentYear: 4, retentionRate: 0.8 },
  realistic: { liftMultiplier: 1.0, rampSpeed: 1.0, peakEnrollmentYear: 3, retentionRate: 0.85 },
  aggressive: { liftMultiplier: 1.4, rampSpeed: 1.4, peakEnrollmentYear: 2, retentionRate: 0.9 },
};

const FONT = "'Plus Jakarta Sans', sans-serif";

interface Props {
  onExit: () => void;
  missedAudiences: Array<{ name: string; urgency: "high" | "medium" | "low" }>;
  currentAudiencesCount: number;
  businessName: string;
}

export default function AuditRoiExecutiveWizard({
  onExit,
  missedAudiences,
  currentAudiencesCount,
  businessName,
}: Props) {
  const [step, setStep] = useState(1);
  const [presetId, setPresetId] = useState<"conservative" | "realistic" | "aggressive" | null>(
    "realistic",
  );
  const [avgSaleValue, setAvgSaleValue] = useState(500);
  const [baselineConv, setBaselineConv] = useState(0.02);
  const [audienceState, setAudienceState] = useState<AuditAudienceInput[]>(() =>
    missedAudiences.map((a, i) => ({
      id: `${i}-${a.name}`,
      name: a.name,
      urgency: a.urgency,
      conversionLift: DEFAULT_LIFT_BY_URGENCY[a.urgency],
    })),
  );
  const [rampSpeed, setRampSpeed] = useState(PRESETS.realistic.rampSpeed);
  const [peakEnrollmentYear, setPeakYear] = useState(PRESETS.realistic.peakEnrollmentYear);
  const [retentionRate, setRetentionRate] = useState(PRESETS.realistic.retentionRate);

  const applyPreset = useCallback(
    (pid: "conservative" | "realistic" | "aggressive") => {
      const p = PRESETS[pid];
      setPresetId(pid);
      setAudienceState((prev) =>
        prev.map((a) => ({
          ...a,
          conversionLift: DEFAULT_LIFT_BY_URGENCY[a.urgency] * p.liftMultiplier,
        })),
      );
      setRampSpeed(p.rampSpeed);
      setPeakYear(p.peakEnrollmentYear);
      setRetentionRate(p.retentionRate);
    },
    [],
  );

  const inputs: AuditRoiInputs = useMemo(
    () => ({
      avgSaleValue,
      baselineConversionRate: baselineConv,
      horizonMonths: 60,
      currentAudiencesCount,
      missedAudiences: audienceState,
      applyChurnReduction: true,
    }),
    [avgSaleValue, baselineConv, currentAudiencesCount, audienceState],
  );

  const auditResult = useMemo(() => projectAuditROI(inputs), [inputs]);

  const forecastInput: ExecutiveForecastInput = useMemo(() => {
    const peakAnnualGrossRevenue = auditResult.upliftMonthlyRevenue * 12;
    const peakAnnualVariableCost = peakAnnualGrossRevenue * 0.25;
    const annualFixedCost = 495 * 12;
    const oneTimeCost = 495;
    const peakCustomers = avgSaleValue > 0
      ? Math.round((auditResult.upliftMonthlyRevenue / avgSaleValue) * 12)
      : 0;
    return {
      peakAnnualGrossRevenue,
      peakAnnualVariableCost,
      annualFixedCost,
      oneTimeCost,
      peakMembers: peakCustomers,
      peakEnrollmentYear,
      retentionRate,
      rampSpeed,
    };
  }, [auditResult, avgSaleValue, peakEnrollmentYear, retentionRate, rampSpeed]);

  const forecast = useMemo(() => projectExecutiveForecast(forecastInput), [forecastInput]);

  const handleDownloadPdf = useCallback(() => {
    downloadExecutiveRoiPdf(
      {
        title: `${businessName || "ICP Audit"} — 5-Year Executive Report`,
        subtitle: `${missedAudiences.length} missed audiences mapped to a 5-year revenue plan`,
        recipient: businessName,
        forecast,
        memberLabel: "New Customers",
        investmentDescription:
          "Better Business Partners audience-targeted website: $495 one-time setup + $495/month for hosting, optimization, and AI chatbot. Each missed audience gets a dedicated sales page.",
        assumptions: [
          `Average sale value: $${avgSaleValue.toLocaleString()}`,
          `Baseline conversion rate: ${(baselineConv * 100).toFixed(1)}%`,
          `Missed audiences: ${missedAudiences.length}`,
          `Currently-served audiences: ${currentAudiencesCount}`,
          `Peak enrollment year: ${peakEnrollmentYear}`,
          `Year-over-year retention: ${Math.round(retentionRate * 100)}%`,
        ],
        ctaUrl: "https://hawktech.agency/start",
        ctaLabel: "Schedule a 15-min strategy call",
      },
      `audit-roi-executive-${Date.now()}.pdf`,
    );
  }, [forecast, businessName, missedAudiences, currentAudiencesCount, avgSaleValue, baselineConv, peakEnrollmentYear, retentionRate]);

  const persistentKpis = useMemo(
    () => [
      { label: "5-Year Net Value", value: fmtExecUSD(forecast.fiveYearNetValue) },
      { label: "5-Year ROI", value: fmtPct(forecast.fiveYearRoiPct, 0) },
      { label: "Payback", value: fmtMonths(forecast.paybackMonths) },
    ],
    [forecast],
  );

  return (
    <ExecutiveWizardShell
      steps={STEPS}
      currentStepId={step}
      onStepChange={setStep}
      persistentKpis={persistentKpis}
      presetId={presetId}
      onPresetChange={applyPreset}
      presetDescriptions={{
        conservative: "Heavily discounted audience lifts",
        realistic: "Default urgency-based lifts (industry baseline)",
        aggressive: "Best-case execution on every audience",
      }}
      onExit={onExit}
      title="Executive Audit ROI — 5-Year Outlook"
      primaryAction={step === 5 ? { label: "Download exec PDF", onClick: handleDownloadPdf } : null}
    >
      {step === 1 && (
        <Step1
          avgSaleValue={avgSaleValue}
          baselineConv={baselineConv}
          onChange={(p) => {
            setPresetId(null);
            if (p.avgSaleValue !== undefined) setAvgSaleValue(p.avgSaleValue);
            if (p.baselineConv !== undefined) setBaselineConv(p.baselineConv);
          }}
        />
      )}
      {step === 2 && (
        <Step2
          audienceState={audienceState}
          onChange={(id, lift) => {
            setPresetId(null);
            setAudienceState((prev) => prev.map((a) => (a.id === id ? { ...a, conversionLift: lift } : a)));
          }}
        />
      )}
      {step === 3 && (
        <Step3
          rampSpeed={rampSpeed}
          peakEnrollmentYear={peakEnrollmentYear}
          retentionRate={retentionRate}
          onChange={(p) => {
            setPresetId(null);
            if (p.rampSpeed !== undefined) setRampSpeed(p.rampSpeed);
            if (p.peakEnrollmentYear !== undefined) setPeakYear(p.peakEnrollmentYear);
            if (p.retentionRate !== undefined) setRetentionRate(p.retentionRate);
          }}
        />
      )}
      {step === 4 && <Step4 forecast={forecast} />}
      {step === 5 && <Step5 forecast={forecast} onDownloadPdf={handleDownloadPdf} />}
    </ExecutiveWizardShell>
  );
}

// ── STEP COMPONENTS ─────────────────────────────────────────────────

function Field({
  label,
  value,
  format,
  min,
  max,
  step,
  onChange,
  hint,
}: {
  label: string;
  value: number;
  format: (n: number) => string;
  min: number;
  max: number;
  step: number;
  onChange: (n: number) => void;
  hint?: string;
}) {
  return (
    <div style={{ marginBottom: 18 }}>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "baseline",
          marginBottom: 6,
          fontFamily: FONT,
          fontSize: 13,
          color: "rgba(255,255,255,0.78)",
        }}
      >
        <span style={{ fontWeight: 600 }}>{label}</span>
        <span style={{ fontWeight: 800, color: "white", fontSize: 16 }}>{format(value)}</span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        style={{ width: "100%", accentColor: "#F97316" }}
      />
      {hint && (
        <div style={{ fontFamily: FONT, fontSize: 11.5, color: "rgba(255,255,255,0.5)", marginTop: 4 }}>
          {hint}
        </div>
      )}
    </div>
  );
}

function Step1({
  avgSaleValue,
  baselineConv,
  onChange,
}: {
  avgSaleValue: number;
  baselineConv: number;
  onChange: (p: { avgSaleValue?: number; baselineConv?: number }) => void;
}) {
  return (
    <div>
      <SectionTitle label="Your business today" />
      <Field
        label="Average sale value"
        value={avgSaleValue}
        format={(n) => `$${n.toLocaleString()}`}
        min={20}
        max={10000}
        step={20}
        onChange={(n) => onChange({ avgSaleValue: n })}
      />
      <Field
        label="Baseline conversion rate (today's generic site)"
        value={Math.round(baselineConv * 1000) / 10}
        format={(n) => `${n.toFixed(1)}%`}
        min={0.5}
        max={20}
        step={0.5}
        onChange={(n) => onChange({ baselineConv: n / 100 })}
        hint="Generic sites typically convert 1-3%."
      />
    </div>
  );
}

function Step2({
  audienceState,
  onChange,
}: {
  audienceState: AuditAudienceInput[];
  onChange: (id: string, lift: number) => void;
}) {
  return (
    <div>
      <SectionTitle label="Per-audience lift assumptions" />
      <p
        style={{
          color: "rgba(255,255,255,0.6)",
          fontFamily: FONT,
          fontSize: 13.5,
          lineHeight: 1.55,
          marginTop: 0,
          marginBottom: 16,
        }}
      >
        Each missed audience gets its own dedicated sales page. Higher urgency = bigger lift opportunity.
      </p>
      {audienceState.length === 0 && (
        <div style={{ color: "rgba(255,255,255,0.5)", fontFamily: FONT, fontSize: 13 }}>
          No missed audiences were detected. Try the scan again or contact us.
        </div>
      )}
      {audienceState.map((a) => (
        <Field
          key={a.id}
          label={`${a.name} (${a.urgency} urgency)`}
          value={a.conversionLift ?? DEFAULT_LIFT_BY_URGENCY[a.urgency]}
          format={(n) => `${n.toFixed(2)}×`}
          min={1.0}
          max={5.0}
          step={0.25}
          onChange={(n) => onChange(a.id, n)}
        />
      ))}
    </div>
  );
}

function Step3({
  rampSpeed,
  peakEnrollmentYear,
  retentionRate,
  onChange,
}: {
  rampSpeed: number;
  peakEnrollmentYear: number;
  retentionRate: number;
  onChange: (p: { rampSpeed?: number; peakEnrollmentYear?: number; retentionRate?: number }) => void;
}) {
  return (
    <div>
      <SectionTitle label="Cost structure & ramp" />
      <div
        style={{
          padding: 14,
          borderRadius: 12,
          background: "rgba(249,115,22,0.06)",
          border: "1px solid rgba(249,115,22,0.2)",
          marginBottom: 18,
          fontFamily: FONT,
          fontSize: 13,
          color: "rgba(255,255,255,0.85)",
          lineHeight: 1.55,
        }}
      >
        Investment: <strong>$495</strong> one-time + <strong>$495/month</strong> for the BBP audience-targeted
        website program. Each missed audience gets a custom page.
      </div>
      <Field
        label="Peak enrollment year"
        value={peakEnrollmentYear}
        format={(n) => `Year ${n}`}
        min={1}
        max={5}
        step={1}
        onChange={(n) => onChange({ peakEnrollmentYear: n })}
      />
      <Field
        label="Year-over-year retention after peak"
        value={Math.round(retentionRate * 100)}
        format={(n) => `${n}%`}
        min={50}
        max={100}
        step={5}
        onChange={(n) => onChange({ retentionRate: n / 100 })}
      />
      <Field
        label="Ramp aggressiveness"
        value={rampSpeed}
        format={(n) => `${n.toFixed(1)}×`}
        min={0.5}
        max={2.0}
        step={0.1}
        onChange={(n) => onChange({ rampSpeed: n })}
      />
    </div>
  );
}

function Step4({ forecast }: { forecast: ReturnType<typeof projectExecutiveForecast> }) {
  return (
    <div>
      <SectionTitle label="Headline executive analysis" />
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))",
          gap: 12,
          marginBottom: 22,
        }}
      >
        <BigStat label="5-Year Net Value" value={fmtExecUSD(forecast.fiveYearNetValue)} emphasis />
        <BigStat label="5-Year ROI" value={fmtPct(forecast.fiveYearRoiPct, 0)} />
        <BigStat label="Payback Period" value={fmtMonths(forecast.paybackMonths)} />
        <BigStat label="Peak Annual Net" value={fmtExecUSD(forecast.peakAnnualNetProfit)} />
      </div>
      <InteractiveTrajectoryChart years={forecast.years} memberLabel="New Customers" />
    </div>
  );
}

function Step5({
  forecast,
  onDownloadPdf,
}: {
  forecast: ReturnType<typeof projectExecutiveForecast>;
  onDownloadPdf: () => void;
}) {
  return (
    <div>
      <SectionTitle label="5-year strategic outlook" />
      <YearByYearTable years={forecast.years} memberLabel="New Customers" />
      <div
        style={{
          marginTop: 22,
          padding: 18,
          background: "linear-gradient(135deg, rgba(249,115,22,0.12), rgba(234,88,12,0.06))",
          border: "1px solid rgba(249,115,22,0.35)",
          borderRadius: 14,
          display: "grid",
          gridTemplateColumns: "1fr auto",
          alignItems: "center",
          gap: 14,
        }}
      >
        <div>
          <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 16, color: "white", marginBottom: 4 }}>
            Download the boardroom report
          </div>
          <div style={{ fontFamily: FONT, fontSize: 13, color: "rgba(255,255,255,0.7)" }}>
            4-page PDF — cover, exec summary, 5-year trajectory, next steps.
          </div>
        </div>
        <button
          data-testid="audit-roi-exec-download"
          onClick={onDownloadPdf}
          style={{
            padding: "12px 22px",
            background: "linear-gradient(135deg, #F97316, #EA580C)",
            color: "white",
            border: "none",
            borderRadius: 10,
            fontFamily: FONT,
            fontWeight: 800,
            fontSize: 14,
            cursor: "pointer",
            display: "inline-flex",
            alignItems: "center",
            gap: 6,
            boxShadow: "0 8px 20px rgba(249,115,22,0.4)",
          }}
        >
          <Download size={16} /> Download PDF
        </button>
      </div>
    </div>
  );
}

function SectionTitle({ label }: { label: string }) {
  return (
    <h3
      style={{
        fontFamily: "'Playfair Display', Georgia, serif",
        fontWeight: 700,
        fontSize: 20,
        color: "white",
        margin: "0 0 14px",
      }}
    >
      {label}
    </h3>
  );
}

function BigStat({ label, value, emphasis }: { label: string; value: string; emphasis?: boolean }) {
  return (
    <div
      style={{
        padding: "16px 18px",
        borderRadius: 12,
        background: emphasis
          ? "linear-gradient(135deg, rgba(249,115,22,0.20), rgba(234,88,12,0.10))"
          : "rgba(255,255,255,0.04)",
        border: emphasis ? "1px solid rgba(249,115,22,0.45)" : "1px solid rgba(255,255,255,0.08)",
      }}
    >
      <div
        style={{
          fontFamily: FONT,
          fontSize: 10.5,
          letterSpacing: 1.2,
          fontWeight: 700,
          textTransform: "uppercase",
          color: emphasis ? "#fed7aa" : "rgba(255,255,255,0.55)",
          marginBottom: 6,
        }}
      >
        {label}
      </div>
      <div
        style={{
          fontFamily: "'Playfair Display', Georgia, serif",
          fontSize: 28,
          fontWeight: 700,
          color: "white",
          lineHeight: 1.1,
        }}
      >
        {value}
      </div>
    </div>
  );
}
