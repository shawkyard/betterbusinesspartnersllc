/**
 * ROICalculator — Compact, embeddable conversion-lift calculator.
 *
 * Inputs:  monthly visitors, average order value, current conversion rate (%)
 * Outputs: projected monthly + annual revenue at 3% / 5% / 8% conversion
 *
 * Designed to fit anywhere on the marketing site: homepage hero, dedicated
 * /roi-calculator page, or pricing page. Pure component, no tRPC dependencies.
 *
 * Math is exposed via `computeRoiScenarios()` so it can be unit-tested.
 */
import { useState, useMemo } from 'react';
import { useScan } from '@/contexts/ScanContext';

const FONT = "'Plus Jakarta Sans', sans-serif";
const ORANGE = '#F97316';
const ORANGE_DARK = '#ea580c';
const WHITE = '#ffffff';
const DARK = '#0a0a14';

export interface RoiInputs {
  monthlyVisitors: number;
  averageOrderValue: number;
  currentConversionRate: number; // e.g. 2 = 2%
}

export interface RoiScenario {
  label: string;
  targetRate: number;        // e.g. 3, 5, 8 (percent)
  monthlyRevenue: number;
  monthlyLift: number;       // additional vs current
  annualLift: number;
  payoffMonths: number;      // months until the first-year cost ($395/mo × 12 = $4,740) covers itself
}

/**
 * Pure math helper. Exported so unit tests can validate the output without
 * mounting the component.
 */
export function computeRoiScenarios(inputs: RoiInputs): {
  current: { monthlyRevenue: number; annualRevenue: number };
  scenarios: RoiScenario[];
} {
  const v = Math.max(0, inputs.monthlyVisitors);
  const aov = Math.max(0, inputs.averageOrderValue);
  const baseRate = Math.max(0, inputs.currentConversionRate);

  const currentMonthly = v * (baseRate / 100) * aov;
  // BBP canonical pricing (May 2026): $0 setup, $395/mo on a 12-month initial agreement.
  // Payback = months of monthly lift required to cover the first 12 months of cost.
  const monthlyCost = 395;
  const firstYearCost = monthlyCost * 12;

  const TARGETS = [
    { label: 'Good', targetRate: 3 },
    { label: 'Better', targetRate: 5 },
    { label: 'Best', targetRate: 8 },
  ];

  const scenarios: RoiScenario[] = TARGETS
    // Only show targets that are real lifts over current rate
    .filter(t => t.targetRate > baseRate)
    .map(t => {
      const monthlyRevenue = v * (t.targetRate / 100) * aov;
      const monthlyLift = monthlyRevenue - currentMonthly;
      const annualLift = monthlyLift * 12;
      const payoffMonths = monthlyLift > 0 ? firstYearCost / monthlyLift : Infinity;
      return {
        label: t.label,
        targetRate: t.targetRate,
        monthlyRevenue,
        monthlyLift,
        annualLift,
        payoffMonths,
      };
    });

  return {
    current: { monthlyRevenue: currentMonthly, annualRevenue: currentMonthly * 12 },
    scenarios,
  };
}

function fmtMoney(n: number) {
  if (!isFinite(n)) return '$0';
  if (n >= 1_000_000) return `$${(n / 1_000_000).toFixed(2)}M`;
  if (n >= 10_000) return `$${(n / 1_000).toFixed(0)}K`;
  if (n >= 1_000) return `$${(n / 1_000).toFixed(1)}K`;
  return `$${Math.round(n).toLocaleString()}`;
}

function fmtMoneyExact(n: number) {
  if (!isFinite(n)) return '$0';
  return `$${Math.round(n).toLocaleString()}`;
}

export interface ROICalculatorProps {
  variant?: 'light' | 'dark';
  showCTA?: boolean;
  defaultInputs?: Partial<RoiInputs>;
}

export default function ROICalculator({
  variant = 'dark',
  showCTA = true,
  defaultInputs = {},
}: ROICalculatorProps) {
  const { openScan } = useScan();
  const [inputs, setInputs] = useState<RoiInputs>({
    monthlyVisitors: defaultInputs.monthlyVisitors ?? 1000,
    averageOrderValue: defaultInputs.averageOrderValue ?? 500,
    currentConversionRate: defaultInputs.currentConversionRate ?? 2,
  });

  const { current, scenarios } = useMemo(() => computeRoiScenarios(inputs), [inputs]);

  const isDark = variant === 'dark';
  const cardBg = isDark ? '#0d0d1f' : WHITE;
  const cardBorder = isDark ? '1px solid rgba(255,255,255,0.10)' : '1px solid #E5E7EB';
  const titleColor = isDark ? WHITE : '#0a0a14';
  const labelColor = isDark ? 'rgba(255,255,255,0.65)' : '#6B7280';
  const inputBg = isDark ? 'rgba(255,255,255,0.06)' : '#f9fafb';
  const inputBorder = isDark ? '1px solid rgba(255,255,255,0.14)' : '1px solid #E5E7EB';
  const inputColor = isDark ? WHITE : '#0a0a14';

  return (
    <div
      style={{
        background: cardBg,
        border: cardBorder,
        borderRadius: 20,
        padding: 28,
        boxShadow: isDark ? '0 30px 60px rgba(0,0,0,0.35)' : '0 18px 40px rgba(20,20,40,0.08)',
        maxWidth: 880,
        margin: '0 auto',
      }}
    >
      {/* Header */}
      <div style={{ marginBottom: 20 }}>
        <div
          style={{
            display: 'inline-block',
            background: 'rgba(249,115,22,0.12)',
            border: '1px solid rgba(249,115,22,0.32)',
            borderRadius: 100,
            padding: '4px 12px',
            marginBottom: 10,
            fontFamily: FONT,
            fontWeight: 800,
            fontSize: 11,
            letterSpacing: '0.1em',
            color: ORANGE,
            textTransform: 'uppercase',
          }}
        >
          Personalization ROI
        </div>
        <h3
          style={{
            fontFamily: FONT,
            fontWeight: 900,
            fontSize: 24,
            lineHeight: 1.15,
            margin: 0,
            color: titleColor,
            letterSpacing: '-0.02em',
          }}
        >
          What does going from {inputs.currentConversionRate}% → 6% conversion look like for you?
        </h3>
        <p style={{ fontFamily: FONT, fontSize: 14, color: labelColor, margin: '8px 0 0', lineHeight: 1.55 }}>
          Most generic websites convert 1–2%. Audience-specific sales pages routinely lift that to 4–8% on the same traffic.
          Plug in your numbers — see the revenue you’re leaving on the table.
        </p>
      </div>

      {/* Inputs */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          gap: 12,
          marginBottom: 22,
        }}
        className="roi-inputs"
      >
        <Field
          label="Monthly visitors"
          hint="From Google Analytics"
          value={inputs.monthlyVisitors}
          onChange={(v) => setInputs((p) => ({ ...p, monthlyVisitors: v }))}
          inputBg={inputBg}
          inputBorder={inputBorder}
          inputColor={inputColor}
          labelColor={labelColor}
          prefix=""
          step={100}
        />
        <Field
          label="Average order value"
          hint="Avg $ per customer"
          value={inputs.averageOrderValue}
          onChange={(v) => setInputs((p) => ({ ...p, averageOrderValue: v }))}
          inputBg={inputBg}
          inputBorder={inputBorder}
          inputColor={inputColor}
          labelColor={labelColor}
          prefix="$"
          step={25}
        />
        <Field
          label="Current conversion rate"
          hint="% of visitors who buy"
          value={inputs.currentConversionRate}
          onChange={(v) => setInputs((p) => ({ ...p, currentConversionRate: v }))}
          inputBg={inputBg}
          inputBorder={inputBorder}
          inputColor={inputColor}
          labelColor={labelColor}
          prefix=""
          suffix="%"
          step={0.5}
          decimals
        />
      </div>

      {/* Current baseline */}
      <div
        style={{
          background: isDark ? 'rgba(255,255,255,0.04)' : '#f3f4f6',
          border: isDark ? '1px solid rgba(255,255,255,0.08)' : '1px solid #E5E7EB',
          borderRadius: 14,
          padding: 14,
          marginBottom: 16,
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'space-between',
          gap: 12,
        }}
      >
        <div>
          <div style={{ fontFamily: FONT, fontSize: 11, color: labelColor, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em' }}>
            Your current revenue
          </div>
          <div style={{ fontFamily: FONT, fontSize: 22, fontWeight: 900, color: titleColor, marginTop: 4 }}>
            {fmtMoneyExact(current.monthlyRevenue)} / month
          </div>
        </div>
        <div style={{ textAlign: 'right' as const }}>
          <div style={{ fontFamily: FONT, fontSize: 11, color: labelColor, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em' }}>
            Annualized
          </div>
          <div style={{ fontFamily: FONT, fontSize: 22, fontWeight: 900, color: titleColor, marginTop: 4 }}>
            {fmtMoneyExact(current.annualRevenue)} / year
          </div>
        </div>
      </div>

      {/* Scenario cards */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: `repeat(${Math.max(1, scenarios.length)}, 1fr)`,
          gap: 12,
        }}
        className="roi-scenarios"
      >
        {scenarios.length === 0 && (
          <div
            style={{
              padding: 20,
              borderRadius: 14,
              border: isDark ? '1px dashed rgba(255,255,255,0.15)' : '1px dashed #d1d5db',
              fontFamily: FONT,
              fontSize: 14,
              color: labelColor,
              textAlign: 'center',
            }}
          >
            You’re already converting above 8% — most of our customers want to lock in that performance and scale traffic.
          </div>
        )}
        {scenarios.map((s) => (
          <div
            key={s.label}
            style={{
              background: s.label === 'Better' ? `linear-gradient(135deg, ${ORANGE} 0%, ${ORANGE_DARK} 100%)` : isDark ? 'rgba(249,115,22,0.06)' : '#fff7ed',
              border: s.label === 'Better' ? 'none' : `1px solid ${isDark ? 'rgba(249,115,22,0.25)' : '#fed7aa'}`,
              borderRadius: 14,
              padding: 16,
              color: s.label === 'Better' ? WHITE : titleColor,
              boxShadow: s.label === 'Better' ? '0 12px 30px rgba(249,115,22,0.35)' : 'none',
            }}
          >
            <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 11, letterSpacing: '0.1em', textTransform: 'uppercase', opacity: 0.85 }}>
              {s.label} · {s.targetRate}% conversion
            </div>
            <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 26, lineHeight: 1.05, margin: '8px 0 4px' }}>
              +{fmtMoney(s.monthlyLift)}
            </div>
            <div style={{ fontFamily: FONT, fontSize: 12, opacity: 0.85, marginBottom: 8 }}>
              new revenue / month
            </div>
            <div style={{ fontFamily: FONT, fontSize: 13, fontWeight: 700 }}>
              {fmtMoney(s.annualLift)} / year
            </div>
            <div style={{ fontFamily: FONT, fontSize: 11, marginTop: 6, opacity: 0.85 }}>
              {isFinite(s.payoffMonths) ? `Setup pays for itself in ${s.payoffMonths < 1 ? '< 1' : s.payoffMonths.toFixed(1)} month${s.payoffMonths >= 2 ? 's' : ''}` : '—'}
            </div>
          </div>
        ))}
      </div>

      {showCTA && (
        <div style={{ marginTop: 22, display: 'flex', gap: 10, flexWrap: 'wrap', alignItems: 'center' }}>
          <button
            onClick={() => openScan()}
            style={{
              flex: '1 1 220px',
              padding: '14px 22px',
              borderRadius: 12,
              background: `linear-gradient(135deg, ${ORANGE}, ${ORANGE_DARK})`,
              border: 'none',
              cursor: 'pointer',
              fontFamily: FONT,
              fontWeight: 800,
              fontSize: 15,
              color: WHITE,
              boxShadow: '0 8px 22px rgba(249,115,22,0.45)',
            }}
          >
            Get my free audit + custom ROI plan →
          </button>
          <a
            href="/start"
            style={{
              flex: '1 1 200px',
              textAlign: 'center' as const,
              padding: '14px 22px',
              borderRadius: 12,
              background: isDark ? 'rgba(255,255,255,0.08)' : '#0a0a14',
              border: isDark ? '1px solid rgba(255,255,255,0.15)' : 'none',
              textDecoration: 'none',
              fontFamily: FONT,
              fontWeight: 800,
              fontSize: 15,
              color: WHITE,
            }}
          >
            Start now — $395/mo
          </a>
        </div>
      )}

      <style>{`
        @media (max-width: 720px) {
          .roi-inputs { grid-template-columns: 1fr !important; }
          .roi-scenarios { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  );
}

function Field({
  label,
  hint,
  value,
  onChange,
  inputBg,
  inputBorder,
  inputColor,
  labelColor,
  prefix,
  suffix,
  step,
  decimals,
}: {
  label: string;
  hint?: string;
  value: number;
  onChange: (v: number) => void;
  inputBg: string;
  inputBorder: string;
  inputColor: string;
  labelColor: string;
  prefix?: string;
  suffix?: string;
  step?: number;
  decimals?: boolean;
}) {
  return (
    <label style={{ display: 'block' }}>
      <div
        style={{
          fontFamily: FONT,
          fontSize: 11,
          color: labelColor,
          fontWeight: 800,
          textTransform: 'uppercase',
          letterSpacing: '0.08em',
          marginBottom: 6,
        }}
      >
        {label}
      </div>
      <div
        style={{
          background: inputBg,
          border: inputBorder,
          borderRadius: 10,
          padding: '0 12px',
          display: 'flex',
          alignItems: 'center',
        }}
      >
        {prefix && (
          <span style={{ fontFamily: FONT, color: labelColor, fontSize: 14, marginRight: 4, fontWeight: 700 }}>
            {prefix}
          </span>
        )}
        <input
          type="number"
          min={0}
          step={step ?? 1}
          value={Number.isFinite(value) ? value : 0}
          onChange={(e) => {
            const raw = decimals ? parseFloat(e.target.value) : parseInt(e.target.value, 10);
            onChange(Number.isFinite(raw) ? raw : 0);
          }}
          style={{
            flex: 1,
            width: '100%',
            background: 'transparent',
            border: 'none',
            outline: 'none',
            padding: '12px 0',
            fontFamily: FONT,
            fontSize: 16,
            fontWeight: 700,
            color: inputColor,
          }}
        />
        {suffix && (
          <span style={{ fontFamily: FONT, color: labelColor, fontSize: 14, marginLeft: 4, fontWeight: 700 }}>
            {suffix}
          </span>
        )}
      </div>
      {hint && (
        <div style={{ fontFamily: FONT, fontSize: 11, color: labelColor, marginTop: 4 }}>
          {hint}
        </div>
      )}
    </label>
  );
}
