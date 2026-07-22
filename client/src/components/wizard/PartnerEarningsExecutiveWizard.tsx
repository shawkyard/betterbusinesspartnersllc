/**
 * PartnerEarningsExecutiveWizard — 5-step Executive Mode for the partner
 * earnings calculator on /partners.
 *
 * Audience: a serious referral partner / recruit who wants a long-horizon
 * view of their own commission income with churn baked in.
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
  projectEarnings,
  SIMPLE_DEFAULTS,
  type EarningsInput,
} from "@shared/partnerEarningsModel";
import { downloadExecutiveRoiPdf } from "@/lib/executiveRoiPdf";

const STEPS: WizardStepDef[] = [
  { id: 1, title: "Referral Volume", subtitle: "How many you bring per month" },
  { id: 2, title: "Churn & Retention", subtitle: "How long customers stay" },
  { id: 3, title: "Partner Costs", subtitle: "Time + marketing spend" },
  { id: 4, title: "Earnings Analysis", subtitle: "Headline commission numbers" },
  { id: 5, title: "5-Year Outlook", subtitle: "Compounding trajectory + report" },
];

interface PresetValues {
  referralsPerMonth: number;
  churnRatePerMonth: number;
  marketingSpendPerMonth: number;
  rampSpeed: number;
  peakEnrollmentYear: number;
  retentionRate: number;
}

const PRESETS: Record<"conservative" | "realistic" | "aggressive", PresetValues> = {
  conservative: {
    referralsPerMonth: 1,
    churnRatePerMonth: 0.05,
    marketingSpendPerMonth: 0,
    rampSpeed: 0.8,
    peakEnrollmentYear: 4,
    retentionRate: 0.75,
  },
  realistic: {
    referralsPerMonth: 3,
    churnRatePerMonth: 0.03,
    marketingSpendPerMonth: 50,
    rampSpeed: 1.0,
    peakEnrollmentYear: 3,
    retentionRate: 0.85,
  },
  aggressive: {
    referralsPerMonth: 6,
    churnRatePerMonth: 0.02,
    marketingSpendPerMonth: 200,
    rampSpeed: 1.4,
    peakEnrollmentYear: 2,
    retentionRate: 0.92,
  },
};

const FONT = "'Plus Jakarta Sans', sans-serif";

interface Props {
  onExit: () => void;
  initialInput?: EarningsInput;
  partnerName?: string;
}

export default function PartnerEarningsExecutiveWizard({
  onExit,
  initialInput,
  partnerName,
}: Props) {
  const [step, setStep] = useState(1);
  const [presetId, setPresetId] = useState<"conservative" | "realistic" | "aggressive" | null>(
    "realistic",
  );
  const [earnings, setEarnings] = useState<EarningsInput>(() => ({
    ...SIMPLE_DEFAULTS,
    ...(initialInput || {}),
    horizonMonths: 60,
    referralsPerMonth: PRESETS.realistic.referralsPerMonth,
    churnRatePerMonth: PRESETS.realistic.churnRatePerMonth,
    marketingSpendPerMonth: PRESETS.realistic.marketingSpendPerMonth,
  }));
  const [rampSpeed, setRampSpeed] = useState(PRESETS.realistic.rampSpeed);
  const [peakEnrollmentYear, setPeakYear] = useState(PRESETS.realistic.peakEnrollmentYear);
  const [retentionRate, setRetentionRate] = useState(PRESETS.realistic.retentionRate);

  const applyPreset = useCallback((pid: "conservative" | "realistic" | "aggressive") => {
    const p = PRESETS[pid];
    setPresetId(pid);
    setEarnings((s) => ({
      ...s,
      referralsPerMonth: p.referralsPerMonth,
      churnRatePerMonth: p.churnRatePerMonth,
      marketingSpendPerMonth: p.marketingSpendPerMonth,
    }));
    setRampSpeed(p.rampSpeed);
    setPeakYear(p.peakEnrollmentYear);
    setRetentionRate(p.retentionRate);
  }, []);

  const earnOut = useMemo(() => projectEarnings(earnings), [earnings]);

  // Project the partner's 60-month earnings into the executive forecast model.
  // The "revenue" is gross commission income; "variable cost" is the partner's
  // marketing spend; "fixed cost" is 0 (no platform fee for a partner).
  const forecastInput: ExecutiveForecastInput = useMemo(() => {
    const peakAnnualGrossRevenue = (earnOut.grossEarnings / Math.max(1, earnings.horizonMonths)) * 12;
    const peakAnnualVariableCost = earnings.marketingSpendPerMonth * 12;
    const annualFixedCost = 0;
    const oneTimeCost = 0;
    const peakAnnualReferrals = earnings.referralsPerMonth * 12;
    return {
      peakAnnualGrossRevenue,
      peakAnnualVariableCost,
      annualFixedCost,
      oneTimeCost,
      peakMembers: peakAnnualReferrals,
      peakEnrollmentYear,
      retentionRate,
      rampSpeed,
    };
  }, [earnOut, earnings, peakEnrollmentYear, retentionRate, rampSpeed]);

  const forecast = useMemo(() => projectExecutiveForecast(forecastInput), [forecastInput]);

  const handleDownloadPdf = useCallback(() => {
    downloadExecutiveRoiPdf(
      {
        title: "Partner Earnings — 5-Year Executive Outlook",
        subtitle: "Compounding commissions across the BBP partner program",
        recipient: partnerName,
        forecast,
        memberLabel: "Annual Referrals",
        investmentDescription:
          `Partner time + marketing spend ($${earnings.marketingSpendPerMonth}/mo). Commission structure: 30% of every $495 setup + 10% of every $495/month for the lifetime of the customer.`,
        assumptions: [
          `Referrals per month: ${earnings.referralsPerMonth}`,
          `Customer churn rate: ${(earnings.churnRatePerMonth * 100).toFixed(1)}%/month`,
          `Time per referral: ${earnings.minutesPerReferral} minutes`,
          `Marketing spend: $${earnings.marketingSpendPerMonth}/month`,
          `Peak referral year: ${peakEnrollmentYear}`,
          `Year-over-year retention: ${Math.round(retentionRate * 100)}%`,
        ],
        ctaUrl: "https://hawktech.agency/partners",
        ctaLabel: "Apply to the partner program",
      },
      `partner-earnings-executive-${Date.now()}.pdf`,
    );
  }, [forecast, partnerName, earnings, peakEnrollmentYear, retentionRate]);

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
        conservative: "1 referral/mo, no marketing spend",
        realistic: "3 referrals/mo, light promotion ($50/mo)",
        aggressive: "6 referrals/mo, active promotion ($200/mo)",
      }}
      onExit={onExit}
      title="Executive Partner Earnings — 5-Year Outlook"
      primaryAction={step === 5 ? { label: "Download exec PDF", onClick: handleDownloadPdf } : null}
    >
      {step === 1 && (
        <Step1
          earnings={earnings}
          onChange={(p) => {
            setPresetId(null);
            setEarnings({ ...earnings, ...p });
          }}
        />
      )}
      {step === 2 && (
        <Step2
          earnings={earnings}
          onChange={(p) => {
            setPresetId(null);
            setEarnings({ ...earnings, ...p });
          }}
        />
      )}
      {step === 3 && (
        <Step3
          earnings={earnings}
          rampSpeed={rampSpeed}
          peakEnrollmentYear={peakEnrollmentYear}
          retentionRate={retentionRate}
          onChange={(p) => {
            setPresetId(null);
            if (p.minutesPerReferral !== undefined || p.marketingSpendPerMonth !== undefined) {
              setEarnings({ ...earnings, ...p });
            }
            if (p.rampSpeed !== undefined) setRampSpeed(p.rampSpeed);
            if (p.peakEnrollmentYear !== undefined) setPeakYear(p.peakEnrollmentYear);
            if (p.retentionRate !== undefined) setRetentionRate(p.retentionRate);
          }}
        />
      )}
      {step === 4 && (
        <Step4 forecast={forecast} earnOut={earnOut} />
      )}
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
  earnings,
  onChange,
}: {
  earnings: EarningsInput;
  onChange: (p: Partial<EarningsInput>) => void;
}) {
  return (
    <div>
      <SectionTitle label="Referral volume" />
      <Field
        label="Referrals per month"
        value={earnings.referralsPerMonth}
        format={(n) => n.toString()}
        min={1}
        max={20}
        step={1}
        onChange={(n) => onChange({ referralsPerMonth: n })}
        hint="How many right-fit business owners can you connect us with per month?"
      />
      <div
        style={{
          padding: 14,
          background: "rgba(34,197,94,0.06)",
          border: "1px solid rgba(34,197,94,0.2)",
          borderRadius: 12,
          color: "#bbf7d0",
          fontFamily: FONT,
          fontSize: 13,
          lineHeight: 1.55,
          marginTop: 10,
        }}
      >
        Each referral pays you: <strong>30% × $495 = $148.50 one-time</strong>, plus{" "}
        <strong>10% × $495 = $49.50/month</strong> for every month they stay.
      </div>
    </div>
  );
}

function Step2({
  earnings,
  onChange,
}: {
  earnings: EarningsInput;
  onChange: (p: Partial<EarningsInput>) => void;
}) {
  return (
    <div>
      <SectionTitle label="Churn & retention" />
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
        Right-fit customers churn less. The lower the churn, the longer your monthly commissions
        compound. Industry average for SaaS is ~3-5%/month; BBP's audience-targeted customers run lower.
      </p>
      <Field
        label="Monthly customer churn"
        value={Math.round(earnings.churnRatePerMonth * 1000) / 10}
        format={(n) => `${n.toFixed(1)}%/mo`}
        min={0}
        max={10}
        step={0.5}
        onChange={(n) => onChange({ churnRatePerMonth: n / 100 })}
        hint="Lower = customers stay longer = more lifetime commission for you."
      />
    </div>
  );
}

function Step3({
  earnings,
  rampSpeed,
  peakEnrollmentYear,
  retentionRate,
  onChange,
}: {
  earnings: EarningsInput;
  rampSpeed: number;
  peakEnrollmentYear: number;
  retentionRate: number;
  onChange: (p: Partial<EarningsInput> & { rampSpeed?: number; peakEnrollmentYear?: number; retentionRate?: number }) => void;
}) {
  return (
    <div>
      <SectionTitle label="Your costs + ramp" />
      <Field
        label="Minutes per referral (DM, intro, follow-up)"
        value={earnings.minutesPerReferral}
        format={(n) => `${n} min`}
        min={5}
        max={180}
        step={5}
        onChange={(n) => onChange({ minutesPerReferral: n })}
      />
      <Field
        label="Marketing / PR spend per month"
        value={earnings.marketingSpendPerMonth}
        format={(n) => `$${n}`}
        min={0}
        max={2000}
        step={25}
        onChange={(n) => onChange({ marketingSpendPerMonth: n })}
        hint="Set to $0 if you only refer organically."
      />
      <Field
        label="Peak referral year"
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

function Step4({
  forecast,
  earnOut,
}: {
  forecast: ReturnType<typeof projectExecutiveForecast>;
  earnOut: ReturnType<typeof projectEarnings>;
}) {
  return (
    <div>
      <SectionTitle label="Headline earnings analysis" />
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))",
          gap: 12,
          marginBottom: 22,
        }}
      >
        <BigStat label="5-Year Net Earnings" value={fmtExecUSD(forecast.fiveYearNetValue)} emphasis />
        <BigStat label="5-Year ROI" value={fmtPct(forecast.fiveYearRoiPct, 0)} />
        <BigStat label="Effective $/hr" value={
          Number.isFinite(earnOut.effectiveHourlyRate)
            ? `$${Math.round(earnOut.effectiveHourlyRate).toLocaleString()}/hr`
            : "∞"
        } />
        <BigStat label="Peak Annual Net" value={fmtExecUSD(forecast.peakAnnualNetProfit)} />
      </div>
      <InteractiveTrajectoryChart years={forecast.years} memberLabel="Annual Referrals" />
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
      <SectionTitle label="5-year compounding outlook" />
      <YearByYearTable years={forecast.years} memberLabel="Annual Referrals" showActive={false} />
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
            4-page PDF — cover, exec summary, 5-year compounding trajectory, next steps.
          </div>
        </div>
        <button
          data-testid="partner-earnings-exec-download"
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
