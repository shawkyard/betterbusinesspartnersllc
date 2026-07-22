/**
 * Pure earnings model for the Partner Program calculator.
 *
 * Lives in /shared so vitest can import it on the server side AND the React
 * component can use the exact same numbers the prospect sees.
 *
 * Math (locked):
 *   - Each month, the partner brings `referralsPerMonth` new customers.
 *   - Each new customer pays a one-time setup fee → 30% commission booked
 *     in that month.
 *   - Each surviving customer pays one monthly invoice → 10% commission
 *     booked every month they stay.
 *   - Customers churn at `churnRatePerMonth` (compounded monthly). The
 *     surviving cohort at month t is `n * (1 - churn)^t`.
 *
 * Rounding policy: dollars rounded to the nearest cent at the END only;
 * intermediate sums stay as floats so a 60-month projection doesn't drift.
 */
import {
  PARTNER_SETUP_COMMISSION_DOLLARS,
  PARTNER_SUBSCRIPTION_COMMISSION_DOLLARS,
} from "./pricing";

export interface EarningsInput {
  /** New customers the partner brings each month. */
  referralsPerMonth: number;
  /** Time horizon for the projection, in months (12, 24, 36, 60). */
  horizonMonths: number;
  /** Monthly churn rate as a fraction, e.g. 0.03 = 3%/month. */
  churnRatePerMonth: number;
  /** Minutes the partner invests per referral (DM, intro call, follow-up). */
  minutesPerReferral: number;
  /** Marketing / PR dollars the partner spends each month. */
  marketingSpendPerMonth: number;
}

export interface EarningsOutput {
  /** Sum of every setup commission booked over the horizon. */
  setupCommissions: number;
  /** Sum of every subscription commission booked over the horizon. */
  subscriptionCommissions: number;
  /** setupCommissions + subscriptionCommissions */
  grossEarnings: number;
  /** Total marketing dollars spent over the horizon. */
  marketingCost: number;
  /** Total hours of partner time invested over the horizon. */
  hoursInvested: number;
  /** grossEarnings - marketingCost */
  netEarnings: number;
  /** netEarnings / hoursInvested (Infinity if hoursInvested = 0). */
  effectiveHourlyRate: number;
  /** netEarnings / marketingCost (Infinity if marketingCost = 0). */
  roiMultiple: number;
  /** How many active customers the partner is supporting at the end of the horizon. */
  activeCustomersAtHorizonEnd: number;
}

/** Round to the nearest cent. */
function round2(n: number): number {
  return Math.round(n * 100) / 100;
}

/**
 * Compute the projected earnings for a given input set.
 *
 * Pure function. No side effects. Same input always returns the same output.
 * Safe to call on every keystroke from React.
 */
export function projectEarnings(input: EarningsInput): EarningsOutput {
  const referralsPerMonth = Math.max(0, input.referralsPerMonth);
  const horizonMonths = Math.max(0, Math.floor(input.horizonMonths));
  const churn = Math.min(1, Math.max(0, input.churnRatePerMonth));
  const minutesPerReferral = Math.max(0, input.minutesPerReferral);
  const marketingSpendPerMonth = Math.max(0, input.marketingSpendPerMonth);

  let setup = 0;
  let subscription = 0;

  // Track each monthly cohort's surviving size.
  // cohorts[i] = active customers from the cohort that joined at month i.
  const cohorts: number[] = [];

  for (let m = 0; m < horizonMonths; m++) {
    // 1) New cohort joins this month.
    setup += referralsPerMonth * PARTNER_SETUP_COMMISSION_DOLLARS;
    cohorts.push(referralsPerMonth);

    // 2) Every surviving cohort (including this month's) pays one monthly
    //    invoice in month m.
    const activeThisMonth = cohorts.reduce((s, c) => s + c, 0);
    subscription += activeThisMonth * PARTNER_SUBSCRIPTION_COMMISSION_DOLLARS;

    // 3) Apply churn at end of month so it affects NEXT month's invoice.
    for (let i = 0; i < cohorts.length; i++) {
      cohorts[i] = cohorts[i] * (1 - churn);
    }
  }

  const grossEarnings = setup + subscription;
  const marketingCost = marketingSpendPerMonth * horizonMonths;
  const totalReferrals = referralsPerMonth * horizonMonths;
  const hoursInvested = (totalReferrals * minutesPerReferral) / 60;
  const netEarnings = grossEarnings - marketingCost;

  const effectiveHourlyRate =
    hoursInvested > 0 ? netEarnings / hoursInvested : Infinity;
  const roiMultiple =
    marketingCost > 0 ? netEarnings / marketingCost : Infinity;

  const activeCustomersAtHorizonEnd = cohorts.reduce((s, c) => s + c, 0);

  return {
    setupCommissions: round2(setup),
    subscriptionCommissions: round2(subscription),
    grossEarnings: round2(grossEarnings),
    marketingCost: round2(marketingCost),
    hoursInvested: round2(hoursInvested),
    netEarnings: round2(netEarnings),
    effectiveHourlyRate: Number.isFinite(effectiveHourlyRate)
      ? round2(effectiveHourlyRate)
      : Infinity,
    roiMultiple: Number.isFinite(roiMultiple) ? round2(roiMultiple) : Infinity,
    activeCustomersAtHorizonEnd: Math.round(activeCustomersAtHorizonEnd * 10) / 10,
  };
}

/**
 * Sensible defaults for the simple view: 2 referrals/month, 24-month horizon,
 * 3% monthly churn, 30 min/referral, $0 marketing.
 */
export const SIMPLE_DEFAULTS: EarningsInput = {
  referralsPerMonth: 2,
  horizonMonths: 24,
  churnRatePerMonth: 0.03,
  minutesPerReferral: 30,
  marketingSpendPerMonth: 0,
};
