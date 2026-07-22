/**
 * Executive ROI Forecast — pure math.
 *
 * Shared 5-year forecast engine used by all three site calculators
 * (Site ROI on /, Audit ROI on the scan, Partner Earnings on /partners)
 * when the user enters "Executive Mode" (the 5-step wizard).
 *
 * The model is deliberately calculator-agnostic: each calculator feeds it
 * a normalized `YearInput` (members, revenue, costs) and gets back a
 * year-by-year forecast with ramp, retention, peak-enrollment year,
 * net profit, ROI %, cumulative NPV, payback month.
 */

export interface ExecutiveForecastInput {
  /**
   * The "fully-ramped" annual numbers — what the program looks like
   * at peak enrollment.
   */
  peakAnnualGrossRevenue: number;
  peakAnnualVariableCost: number;
  /** Constant per-year fixed cost (SaaS, salary, etc.) */
  annualFixedCost: number;
  /** One-time Year-1 cost (setup, implementation, etc.) */
  oneTimeCost: number;
  /** Peak member count at full ramp (for the table) */
  peakMembers: number;

  /** Year (1-5) the program hits peak enrollment. Default 3. */
  peakEnrollmentYear: number;
  /** Year-over-year retention rate after peak. 0..1. Default 0.85 */
  retentionRate: number;
  /** Ramp acceleration multiplier. 1 = linear; 2 = aggressive. Default 1 */
  rampSpeed: number;
}

export interface ForecastYear {
  year: number;
  members: number;
  activeMembers: number;
  incrementalRevenue: number;
  variableCost: number;
  fixedCost: number;
  netProfit: number;
  roiPct: number;
  cumulativeNetProfit: number;
}

export interface ExecutiveForecast {
  years: ForecastYear[];
  fiveYearNetValue: number;
  fiveYearRoiPct: number;
  paybackMonths: number;
  peakAnnualNetProfit: number;
  totalInvestmentYear1: number;
}

/**
 * Smoothstep-style ramp from 0 -> 1 over `peakYear` years, then sustained
 * with retention thereafter.  rampSpeed >1 frontloads; <1 backloads.
 */
function rampFraction(year: number, peakYear: number, rampSpeed: number, retention: number): number {
  if (peakYear < 1) peakYear = 1;
  if (year < peakYear) {
    const t = year / peakYear;
    // smoothstep ease-in/out, biased by rampSpeed
    const eased = 3 * t * t - 2 * t * t * t;
    const biased = Math.pow(eased, 1 / Math.max(0.1, rampSpeed));
    return Math.max(0, Math.min(1, biased));
  }
  // After peak: decay by retention each year
  const yearsPastPeak = year - peakYear;
  return Math.max(0, Math.min(1, Math.pow(retention, yearsPastPeak)));
}

export function projectExecutiveForecast(input: ExecutiveForecastInput): ExecutiveForecast {
  const {
    peakAnnualGrossRevenue,
    peakAnnualVariableCost,
    annualFixedCost,
    oneTimeCost,
    peakMembers,
    peakEnrollmentYear,
    retentionRate,
    rampSpeed,
  } = input;

  const peakYear = Math.max(1, Math.min(5, peakEnrollmentYear));
  const retention = Math.max(0, Math.min(1, retentionRate));
  const ramp = Math.max(0.1, rampSpeed || 1);

  const years: ForecastYear[] = [];
  let cumulative = 0;
  let paybackMonths = Infinity;
  let peakNet = -Infinity;

  for (let y = 1; y <= 5; y++) {
    const frac = rampFraction(y, peakYear, ramp, retention);
    const members = Math.round(peakMembers * frac);
    // Active = ~80% of enrolled (industry-standard for loyalty/referral programs)
    const activeMembers = Math.round(members * 0.8);
    const incrementalRevenue = peakAnnualGrossRevenue * frac;
    const variableCost = peakAnnualVariableCost * frac;
    const fixedCost = annualFixedCost;
    const oneTimeThisYear = y === 1 ? oneTimeCost : 0;
    const netProfit = incrementalRevenue - variableCost - fixedCost - oneTimeThisYear;
    const invested = variableCost + fixedCost + oneTimeThisYear;
    const roiPct = invested > 0 ? ((netProfit / invested) * 100) : 0;

    // Payback: find the first year where cumulative + this year's net goes positive
    const prevCum = cumulative;
    cumulative = cumulative + netProfit;

    if (paybackMonths === Infinity && cumulative >= 0 && prevCum < 0) {
      // Linearly interpolate inside this year
      const fractionalYear = Math.abs(prevCum) / netProfit;
      paybackMonths = (y - 1) * 12 + fractionalYear * 12;
    } else if (paybackMonths === Infinity && y === 1 && cumulative >= 0) {
      // Payback in year 1
      paybackMonths = 12 * (Math.abs(prevCum) / netProfit);
    }

    if (netProfit > peakNet) peakNet = netProfit;

    years.push({
      year: y,
      members,
      activeMembers,
      incrementalRevenue,
      variableCost,
      fixedCost,
      netProfit,
      roiPct,
      cumulativeNetProfit: cumulative,
    });
  }

  const totalInvestmentYear1 = peakAnnualVariableCost * rampFraction(1, peakYear, ramp, retention) + annualFixedCost + oneTimeCost;
  const fiveYearNetValue = cumulative;
  const totalInvested5y = years.reduce((s, y) => s + y.variableCost + y.fixedCost, 0) + oneTimeCost;
  const fiveYearRoiPct = totalInvested5y > 0 ? (fiveYearNetValue / totalInvested5y) * 100 : 0;

  return {
    years,
    fiveYearNetValue,
    fiveYearRoiPct,
    paybackMonths: paybackMonths === Infinity ? 60 : paybackMonths,
    peakAnnualNetProfit: peakNet,
    totalInvestmentYear1,
  };
}

/** Preset definition — each calculator declares its own preset values. */
export interface WizardPreset {
  id: "conservative" | "realistic" | "aggressive";
  label: string;
  sublabel: string;
  values: Record<string, number>;
}

/** Locks the universal preset shape across all three calculators. */
export const PRESET_META = {
  conservative: { label: "Conservative", sublabel: "Safe assumptions", colorHex: "#94A3B8" },
  realistic:   { label: "Realistic",    sublabel: "Industry baseline", colorHex: "#10B981" },
  aggressive:  { label: "Aggressive",   sublabel: "Best-case execution", colorHex: "#F97316" },
} as const;

/** Format USD with no decimals for headline numbers. */
export function fmtExecUSD(n: number): string {
  if (!Number.isFinite(n)) return "—";
  const abs = Math.abs(n);
  if (abs >= 1_000_000) return `$${(n / 1_000_000).toFixed(1)}M`;
  if (abs >= 1_000) return `$${Math.round(n / 1_000)}k`;
  return `$${Math.round(n).toLocaleString()}`;
}

/** Format USD with full precision (used in tables). */
export function fmtExecUSDFull(n: number): string {
  if (!Number.isFinite(n)) return "—";
  return `$${Math.round(n).toLocaleString()}`;
}

/** Format months as months or "X years Y months". */
export function fmtMonths(m: number): string {
  if (!Number.isFinite(m) || m <= 0) return "—";
  if (m < 12) return `${m.toFixed(1)} mo`;
  const yr = Math.floor(m / 12);
  const mo = Math.round(m - yr * 12);
  if (mo === 0) return `${yr} yr`;
  return `${yr} yr ${mo} mo`;
}

/** Format percentage. */
export function fmtPct(p: number, digits: number = 0): string {
  if (!Number.isFinite(p)) return "—";
  return `${p.toFixed(digits)}%`;
}
