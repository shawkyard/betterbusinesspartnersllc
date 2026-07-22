/**
 * Audit ROI Model — projects revenue uplift from adding audience-targeted
 * landing pages identified by the ICP scan.
 *
 * Used by:
 *   - client/src/components/AuditROIPanel.tsx (live calculator)
 *   - client/src/lib/auditExecPdf.ts (exec-level PDF report)
 *   - server/routers/icpScanner.ts (email summary)
 *
 * Why a shared module: lets vitest lock the math with pure-function tests
 * separate from the React rendering.
 */
export type AudienceUrgency = "high" | "medium" | "low";

export interface AuditAudienceInput {
  /** Stable id (e.g. index or audience name slug). */
  id: string;
  /** Display name of the missed audience. */
  name: string;
  urgency: AudienceUrgency;
  /**
   * Estimated monthly traffic this audience would drive *if* a dedicated
   * page existed. Defaults derived from urgency when absent.
   */
  monthlyVisitors?: number;
  /**
   * Conversion lift this audience-targeted page would deliver vs the current
   * generic page, as a multiplier (1.0 = no lift, 3.0 = 3× lift). User-set
   * via slider; defaults seeded from urgency.
   */
  conversionLift?: number;
}

export interface AuditRoiInputs {
  /**
   * Average revenue per closed customer for this business. Defaults to $500
   * if the user hasn't entered anything.
   */
  avgSaleValue: number;
  /**
   * Baseline conversion rate of the current generic site (0-1, e.g. 0.02 = 2%).
   */
  baselineConversionRate: number;
  /**
   * Months to project over (default 12).
   */
  horizonMonths: number;
  /**
   * The current audiences already served (used for "baseline today" calc).
   */
  currentAudiencesCount: number;
  /**
   * Missed audiences from the scan, each with its own lift slider.
   */
  missedAudiences: AuditAudienceInput[];
  /**
   * If true, also model the recurring-customer churn-reduction effect of
   * right-fit pages (default 0.30 = 30% less churn for right-fit buyers).
   */
  applyChurnReduction?: boolean;
}

export interface AuditRoiPerAudience {
  id: string;
  name: string;
  urgency: AudienceUrgency;
  monthlyVisitors: number;
  conversionLift: number;
  monthlyRevenue: number;
  horizonRevenue: number;
  /** % of total horizon revenue this audience contributes (0-100). */
  shareOfTotal: number;
}

export interface AuditRoiResult {
  /** Pre-lift baseline projection (what the site is likely making now). */
  baselineMonthlyRevenue: number;
  baselineHorizonRevenue: number;

  /** Post-lift projection across all missed audiences combined. */
  upliftMonthlyRevenue: number;
  upliftHorizonRevenue: number;

  /** Total = baseline + uplift. */
  totalMonthlyRevenue: number;
  totalHorizonRevenue: number;

  /** Difference vs baseline — the headline "$X added/year" number. */
  netUpliftHorizonRevenue: number;

  /** Per-audience breakdown for the chart. */
  perAudience: AuditRoiPerAudience[];

  /** Payback period for a $495 setup + $495/mo plan, in months. ∞ = never. */
  paybackMonths: number;

  /** ROI multiple over horizon: net uplift / total BBP cost. */
  roiMultiple: number;

  /** Total BBP cost over horizon (setup + monthlies). */
  bbpCostHorizon: number;
}

const BBP_SETUP = 495;
const BBP_MONTHLY = 495;

/** Default monthly visitors per missed-audience urgency. */
export const DEFAULT_VISITORS_BY_URGENCY: Record<AudienceUrgency, number> = {
  high: 800,
  medium: 400,
  low: 150,
};

/** Default conversion-lift slider position per missed-audience urgency. */
export const DEFAULT_LIFT_BY_URGENCY: Record<AudienceUrgency, number> = {
  high: 3.0,
  medium: 2.0,
  low: 1.5,
};

/** Safe inputs — clamps + sane defaults. */
function safe(inputs: AuditRoiInputs): AuditRoiInputs {
  return {
    avgSaleValue: Math.max(0, inputs.avgSaleValue || 0),
    baselineConversionRate: Math.max(0, Math.min(1, inputs.baselineConversionRate || 0)),
    horizonMonths: Math.max(1, Math.round(inputs.horizonMonths || 12)),
    currentAudiencesCount: Math.max(0, Math.round(inputs.currentAudiencesCount || 0)),
    applyChurnReduction: !!inputs.applyChurnReduction,
    missedAudiences: (inputs.missedAudiences || []).map(a => ({
      id: a.id,
      name: a.name,
      urgency: a.urgency,
      monthlyVisitors:
        a.monthlyVisitors == null
          ? DEFAULT_VISITORS_BY_URGENCY[a.urgency]
          : Math.max(0, a.monthlyVisitors),
      conversionLift:
        a.conversionLift == null
          ? DEFAULT_LIFT_BY_URGENCY[a.urgency]
          : Math.max(1, a.conversionLift),
    })),
  };
}

/**
 * Pure projection. No side effects, deterministic — vitest-friendly.
 */
export function projectAuditROI(rawInputs: AuditRoiInputs): AuditRoiResult {
  const inputs = safe(rawInputs);
  const {
    avgSaleValue,
    baselineConversionRate,
    horizonMonths,
    currentAudiencesCount,
    missedAudiences,
    applyChurnReduction,
  } = inputs;

  // Baseline: assume current site sees ~500 visitors/mo for *each* served
  // audience at the baseline conversion. This is intentionally conservative
  // (you can't measure other people's traffic) — but it gives a "you're
  // already making $X today" anchor.
  const BASELINE_VISITORS_PER_AUDIENCE = 500;
  const baselineMonthlyRevenue =
    currentAudiencesCount *
    BASELINE_VISITORS_PER_AUDIENCE *
    baselineConversionRate *
    avgSaleValue;

  // Per-audience uplift projection.
  const perAudienceRaw = missedAudiences.map(a => {
    const monthlyVisitors = a.monthlyVisitors as number;
    const lift = a.conversionLift as number;
    const liftedConv = baselineConversionRate * lift;
    let monthlyRevenue = monthlyVisitors * liftedConv * avgSaleValue;
    if (applyChurnReduction) {
      // 30% less churn → 30% larger residual cohort over horizon → about a
      // 15% lift on horizon revenue (because churn reduction compounds late).
      monthlyRevenue *= 1.15;
    }
    const horizonRevenue = monthlyRevenue * horizonMonths;
    return {
      id: a.id,
      name: a.name,
      urgency: a.urgency,
      monthlyVisitors,
      conversionLift: lift,
      monthlyRevenue,
      horizonRevenue,
      shareOfTotal: 0, // filled in after sum
    };
  });

  const upliftMonthlyRevenue = perAudienceRaw.reduce(
    (sum, a) => sum + a.monthlyRevenue,
    0
  );
  const upliftHorizonRevenue = upliftMonthlyRevenue * horizonMonths;

  const perAudience: AuditRoiPerAudience[] = perAudienceRaw.map(a => ({
    ...a,
    shareOfTotal:
      upliftHorizonRevenue > 0 ? (a.horizonRevenue / upliftHorizonRevenue) * 100 : 0,
  }));

  const baselineHorizonRevenue = baselineMonthlyRevenue * horizonMonths;
  const totalMonthlyRevenue = baselineMonthlyRevenue + upliftMonthlyRevenue;
  const totalHorizonRevenue = baselineHorizonRevenue + upliftHorizonRevenue;
  const netUpliftHorizonRevenue = upliftHorizonRevenue;

  const bbpCostHorizon = BBP_SETUP + BBP_MONTHLY * horizonMonths;

  // Payback: cumulative monthly uplift catches up to $495 + n*$495.
  let paybackMonths = Infinity;
  if (upliftMonthlyRevenue > 0) {
    // Solve BBP_SETUP + BBP_MONTHLY * n = upliftMonthlyRevenue * n
    // → n = BBP_SETUP / (upliftMonthlyRevenue - BBP_MONTHLY)
    const denom = upliftMonthlyRevenue - BBP_MONTHLY;
    if (denom > 0) paybackMonths = BBP_SETUP / denom;
    else paybackMonths = Infinity;
  }

  const roiMultiple =
    bbpCostHorizon > 0 ? netUpliftHorizonRevenue / bbpCostHorizon : 0;

  return {
    baselineMonthlyRevenue,
    baselineHorizonRevenue,
    upliftMonthlyRevenue,
    upliftHorizonRevenue,
    totalMonthlyRevenue,
    totalHorizonRevenue,
    netUpliftHorizonRevenue,
    perAudience,
    paybackMonths,
    roiMultiple,
    bbpCostHorizon,
  };
}

/** Currency formatter shared by panel + PDF. */
export function fmtUSD0(n: number): string {
  if (!Number.isFinite(n)) return "—";
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(n);
}
