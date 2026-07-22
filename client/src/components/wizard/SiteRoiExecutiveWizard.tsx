/**
 * SiteRoiExecutiveWizard — 5-step Executive Mode for the Site ROI calculator.
 *
 * Audience: a serious business owner who needs a boardroom-grade case for
 * spending on the BBP audience-targeted website + AI program. Maps the
 * existing SiteRoiInput onto the shared ExecutiveForecastInput.
 */
import { useMemo, useState, useCallback } from "react";
import { Download, Mail } from "lucide-react";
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
  projectSiteRoi,
  SITE_ROI_DEFAULTS,
  type SiteRoiInput,
} from "@shared/customerSiteRoiModel";
import { WEBSITE_SETUP_DOLLARS, WEBSITE_MONTHLY_DOLLARS } from "@shared/pricing";
import { downloadExecutiveRoiPdf } from "@/lib/executiveRoiPdf";

const STEPS: WizardStepDef[] = [
  { id: 1, title: "Business Inputs", subtitle: "Avg sale, leads, close rate" },
  { id: 2, title: "Conversion Lift", subtitle: "Audience-targeted page assumptions" },
  { id: 3, title: "Cost Structure", subtitle: "BBP investment + time saved" },
  { id: 4, title: "Executive Analysis", subtitle: "Headline ROI numbers" },
  { id: 5, title: "5-Year Outlook", subtitle: "Trajectory + boardroom report" },
];

interface PresetValues {
  conversionLiftMultiplier: number;
  churnReductionPct: number;
  rampSpeed: number;
  peakEnrollmentYear: number;
  retentionRate: number;
}

const PRESETS: Record<"conservative" | "realistic" | "aggressive", PresetValues> = {
  conservative: {
    conversionLiftMultiplier: 1.5,
    churnReductionPct: 0.15,
    rampSpeed: 0.8,
    peakEnrollmentYear: 4,
    retentionRate: 0.8,
  },
  realistic: {
    conversionLiftMultiplier: 2.5,
    churnReductionPct: 0.3,
    rampSpeed: 1.0,
    peakEnrollmentYear: 3,
    retentionRate: 0.85,
  },
  aggressive: {
    conversionLiftMultiplier: 3.5,
    churnReductionPct: 0.45,
    rampSpeed: 1.4,
    peakEnrollmentYear: 2,
    retentionRate: 0.9,
  },
};

const FONT = "'Plus Jakarta Sans', sans-serif";

interface Props {
  onExit: () => void;
  /** Starting input from the simple calculator. */
  initialInput?: SiteRoiInput;
}

export default function SiteRoiExecutiveWizard({ onExit, initialInput }: Props) {
  const [step, setStep] = useState(1);
  const [presetId, setPresetId] = useState<"conservative" | "realistic" | "aggressive" | null>(
    "realistic",
  );
  const [siteInput, setSiteInput] = useState<SiteRoiInput>({
    ...SITE_ROI_DEFAULTS,
    ...(initialInput || {}),
    horizonMonths: 60, // 5-year horizon for executive mode
    conversionLiftMultiplier: PRESETS.realistic.conversionLiftMultiplier,
    churnReductionPct: PRESETS.realistic.churnReductionPct,
  });
  const [rampSpeed, setRampSpeed] = useState(PRESETS.realistic.rampSpeed);
  const [peakEnrollmentYear, setPeakYear] = useState(PRESETS.realistic.peakEnrollmentYear);
  const [retentionRate, setRetentionRate] = useState(PRESETS.realistic.retentionRate);

  const applyPreset = useCallback((pid: "conservative" | "realistic" | "aggressive") => {
    const p = PRESETS[pid];
    setPresetId(pid);
    setSiteInput((s) => ({
      ...s,
      conversionLiftMultiplier: p.conversionLiftMultiplier,
      churnReductionPct: p.churnReductionPct,
    }));
    setRampSpeed(p.rampSpeed);
    setPeakYear(p.peakEnrollmentYear);
    setRetentionRate(p.retentionRate);
  }, []);

  const siteOut = useMemo(() => projectSiteRoi(siteInput), [siteInput]);

  const forecastInput: ExecutiveForecastInput = useMemo(() => {
    const peakAnnualGrossRevenue = (siteOut.upliftedMonthlyRevenue + siteOut.churnSavingsMonthly) * 12;
    // We approximate variable cost as a small fraction of revenue (e.g. fulfillment).
    // Conservative: 25% COGS. The BBP fee is "fixed".
    const peakAnnualVariableCost = peakAnnualGrossRevenue * 0.25;
    const annualFixedCost = WEBSITE_MONTHLY_DOLLARS * 12;
    const oneTimeCost = WEBSITE_SETUP_DOLLARS;
    // Peak "members" = customers/year at peak
    const peakAnnualCustomers = siteOut.upliftedMonthlyRevenue > 0
      ? Math.round((siteOut.upliftedMonthlyRevenue / Math.max(1, siteInput.avgSaleValue)) * 12)
      : 0;
    return {
      peakAnnualGrossRevenue,
      peakAnnualVariableCost,
      annualFixedCost,
      oneTimeCost,
      peakMembers: peakAnnualCustomers,
      peakEnrollmentYear,
      retentionRate,
      rampSpeed,
    };
  }, [siteOut, siteInput.avgSaleValue, peakEnrollmentYear, retentionRate, rampSpeed]);

  const forecast = useMemo(() => projectExecutiveForecast(forecastInput), [forecastInput]);

  const handleDownloadPdf = useCallback(() => {
    downloadExecutiveRoiPdf(
      {
        title: "Site ROI — 5-Year Executive Report",
        subtitle: "Audience-targeted website + AI program",
        forecast,
        memberLabel: "New Customers",
        investmentDescription: `Better Business Partners audience-targeted website program: $${WEBSITE_SETUP_DOLLARS} one-time setup + $${WEBSITE_MONTHLY_DOLLARS}/month for hosting, optimization, and AI chatbot.`,
        assumptions: [
          `Average sale value: $${siteInput.avgSaleValue.toLocaleString()}`,
          `Leads per month: ${siteInput.leadsPerMonth.toLocaleString()}`,
          `Baseline close rate: ${(siteInput.baselineCloseRate * 100).toFixed(1)}%`,
          `Audience-page conversion lift: ${siteInput.conversionLiftMultiplier.toFixed(2)}×`,
          `Churn reduction: ${Math.round(siteInput.churnReductionPct * 100)}%`,
          `Peak enrollment year: ${peakEnrollmentYear}`,
          `Year-over-year retention: ${Math.round(retentionRate * 100)}%`,
        ],
        ctaUrl: "https://hawktech.agency/start",
        ctaLabel: `Start the $${WEBSITE_SETUP_DOLLARS} site`,
      },
      `site-roi-executive-${Date.now()}.pdf`,
    );
  }, [forecast, siteInput, peakEnrollmentYear, retentionRate]);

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
        conservative: "1.5× lift, 15% churn cut, slow ramp",
        realistic: "2.5× lift, 30% churn cut (industry default)",
        aggressive: "3.5× lift, 45% churn cut, fast ramp",
      }}
      onExit={onExit}
      title="Executive Site ROI — 5-Year Outlook"
      primaryAction={step === 5 ? { label: "Download exec PDF", onClick: handleDownloadPdf } : null}
    >
      {step === 1 && (
        <Step1
          input={siteInput}
          onChange={(p) => {
            setPresetId(null);
            setSiteInput({ ...siteInput, ...p });
          }}
        />
      )}
      {step === 2 && (
        <Step2
          input={siteInput}
          onChange={(p) => {
            setPresetId(null);
            setSiteInput({ ...siteInput, ...p });
          }}
        />
      )}
      {step === 3 && (
        <Step3
          peakEnrollmentYear={peakEnrollmentYear}
          retentionRate={retentionRate}
          rampSpeed={rampSpeed}
          onChange={(p) => {
            setPresetId(null);
            if (p.peakEnrollmentYear !== undefined) setPeakYear(p.peakEnrollmentYear);
            if (p.retentionRate !== undefined) setRetentionRate(p.retentionRate);
            if (p.rampSpeed !== undefined) setRampSpeed(p.rampSpeed);
          }}
        />
      )}
      {step === 4 && <Step4 forecast={forecast} />}
      {step === 5 && (
        <Step5 forecast={forecast} onDownloadPdf={handleDownloadPdf} />
      )}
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
  input,
  onChange,
}: {
  input: SiteRoiInput;
  onChange: (p: Partial<SiteRoiInput>) => void;
}) {
  return (
    <div>
      <SectionTitle label="Your business today" />
      <Field
        label="Average sale value"
        value={input.avgSaleValue}
        format={(n) => `$${n.toLocaleString()}`}
        min={20}
        max={10000}
        step={20}
        onChange={(n) => onChange({ avgSaleValue: n })}
        hint="One transaction — meal, deal, contract, subscription."
      />
      <Field
        label="Leads or qualified visitors per month"
        value={input.leadsPerMonth}
        format={(n) => n.toLocaleString()}
        min={10}
        max={5000}
        step={10}
        onChange={(n) => onChange({ leadsPerMonth: n })}
        hint="Anyone landing on your page or calling in."
      />
      <Field
        label="Today's close rate"
        value={Math.round(input.baselineCloseRate * 1000) / 10}
        format={(n) => `${n.toFixed(1)}%`}
        min={1}
        max={50}
        step={0.5}
        onChange={(n) => onChange({ baselineCloseRate: n / 100 })}
        hint="Generic websites convert 1-3%. Higher = even more upside."
      />
      <Field
        label="Active recurring customers"
        value={input.activeRecurringCustomers}
        format={(n) => n.toLocaleString()}
        min={0}
        max={5000}
        step={10}
        onChange={(n) => onChange({ activeRecurringCustomers: n })}
        hint="For subscription / retainer / service businesses."
      />
    </div>
  );
}

function Step2({
  input,
  onChange,
}: {
  input: SiteRoiInput;
  onChange: (p: Partial<SiteRoiInput>) => void;
}) {
  return (
    <div>
      <SectionTitle label="Audience-targeted lift assumptions" />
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
        Industry studies show <strong style={{ color: "white" }}>2-4×</strong> conversion improvement
        when a sales page is built for a specific audience instead of a generic one. Better customers
        also <strong style={{ color: "white" }}>churn less</strong>.
      </p>
      <Field
        label="Conversion lift from audience pages"
        value={input.conversionLiftMultiplier}
        format={(n) => `${n.toFixed(2)}×`}
        min={1.0}
        max={5.0}
        step={0.25}
        onChange={(n) => onChange({ conversionLiftMultiplier: n })}
        hint="The page speaks to exactly one audience. 2.5× is the realistic baseline."
      />
      <Field
        label="Today's monthly churn (recurring customers)"
        value={Math.round(input.baselineChurnRate * 1000) / 10}
        format={(n) => `${n.toFixed(1)}%`}
        min={0}
        max={20}
        step={0.5}
        onChange={(n) => onChange({ baselineChurnRate: n / 100 })}
      />
      <Field
        label="Churn reduction from audience-fit"
        value={Math.round(input.churnReductionPct * 100)}
        format={(n) => `${n}%`}
        min={0}
        max={70}
        step={5}
        onChange={(n) => onChange({ churnReductionPct: n / 100 })}
        hint="Right-fit customers stay. Retention compounds for years."
      />
    </div>
  );
}

function Step3({
  peakEnrollmentYear,
  retentionRate,
  rampSpeed,
  onChange,
}: {
  peakEnrollmentYear: number;
  retentionRate: number;
  rampSpeed: number;
  onChange: (p: { peakEnrollmentYear?: number; retentionRate?: number; rampSpeed?: number }) => void;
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
        Investment: <strong>${WEBSITE_SETUP_DOLLARS}</strong> one-time + <strong>${WEBSITE_MONTHLY_DOLLARS}/month</strong>{" "}
        for hosting, optimization, and AI chatbot. ROI compounds because every month of audience-fit
        customers keeps paying off.
      </div>
      <Field
        label="Peak enrollment year (when ramp completes)"
        value={peakEnrollmentYear}
        format={(n) => `Year ${n}`}
        min={1}
        max={5}
        step={1}
        onChange={(n) => onChange({ peakEnrollmentYear: n })}
        hint="When does the program hit full velocity?"
      />
      <Field
        label="Year-over-year retention after peak"
        value={Math.round(retentionRate * 100)}
        format={(n) => `${n}%`}
        min={50}
        max={100}
        step={5}
        onChange={(n) => onChange({ retentionRate: n / 100 })}
        hint="Better customers churn less."
      />
      <Field
        label="Ramp aggressiveness"
        value={rampSpeed}
        format={(n) => `${n.toFixed(1)}×`}
        min={0.5}
        max={2.0}
        step={0.1}
        onChange={(n) => onChange({ rampSpeed: n })}
        hint="1.0 = normal. <1 = slow start. >1 = aggressive launch."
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
          <div
            style={{
              fontFamily: FONT,
              fontWeight: 800,
              fontSize: 16,
              color: "white",
              marginBottom: 4,
            }}
          >
            Download the boardroom report
          </div>
          <div style={{ fontFamily: FONT, fontSize: 13, color: "rgba(255,255,255,0.7)" }}>
            4-page PDF — cover, exec summary, 5-year trajectory, next steps.
          </div>
        </div>
        <button
          data-testid="site-roi-exec-download"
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
