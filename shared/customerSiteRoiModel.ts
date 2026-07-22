/**
 * Pure ROI model for the customer-side Site ROI Calculator on the home page.
 *
 * AUDIENCE: the business owner deciding whether to spend $495 + $495/mo on
 * a Better Business Partners audience-targeted website.
 *
 * Math (locked):
 *   Baseline (today, generic site or no site):
 *     baseline_closes_per_month = leads_per_month * baseline_close_rate
 *     baseline_revenue          = baseline_closes_per_month * avg_sale_value
 *
 *   With BBP audience-targeted pages:
 *     uplifted_close_rate       = baseline_close_rate * conversion_lift_multiplier
 *     uplifted_closes           = leads_per_month * uplifted_close_rate
 *     conversion_lift_dollars   = (uplifted_closes - baseline_closes) * avg_sale_value
 *
 *   Churn savings (recurring revenue businesses):
 *     baseline_monthly_churn_loss = active_recurring_customers * baseline_churn * avg_sale_value
 *     uplifted_churn              = baseline_churn * (1 - churn_reduction_pct)
 *     churn_savings_dollars       = active_recurring_customers * (baseline_churn - uplifted_churn) * avg_sale_value
 *
 *   Time saved:
 *     building 10 audience-targeted sales pages yourself = ~50 hours per page
 *     bbp_time_saved_hours = 10 * 50 = 500 hours (the headline number)
 *
 *   Investment:
 *     setup     = $495 (one-time)
 *     monthly   = $495/mo for `horizonMonths`
 *     total_cost = setup + monthly * horizonMonths
 *
 *   Payback:
 *     monthly_uplift = conversion_lift_dollars + churn_savings_dollars
 *     payback_months = ceil((setup + first_month_monthly) / monthly_uplift)
 */
import {
  WEBSITE_SETUP_DOLLARS,
  WEBSITE_MONTHLY_DOLLARS,
} from "./pricing";

export interface SiteRoiInput {
  /** Average sale value or average monthly customer value, in dollars. */
  avgSaleValue: number;
  /** Leads (or qualified visitors) the business gets per month. */
  leadsPerMonth: number;
  /** Today's close rate as a fraction, e.g. 0.05 = 5%. */
  baselineCloseRate: number;
  /** Multiplier for audience-targeted pages, e.g. 2.0 = 2x. (Industry studies show 2-4x.) */
  conversionLiftMultiplier: number;
  /** Time horizon for the projection, in months. */
  horizonMonths: number;
  /** [Advanced] active recurring/repeat customers — for churn-savings math. */
  activeRecurringCustomers: number;
  /** [Advanced] today's monthly churn rate as a fraction. */
  baselineChurnRate: number;
  /** [Advanced] churn reduction from audience-fit, as a fraction (0.30 = 30% lower churn). */
  churnReductionPct: number;
  /** [Advanced] hours per page if the business built it themselves. */
  hoursPerPageInHouse: number;
  /** [Advanced] number of audience-targeted pages BBP delivers. */
  pagesDelivered: number;
}

export interface SiteRoiOutput {
  /** Today's monthly revenue (baseline). */
  baselineMonthlyRevenue: number;
  /** Monthly revenue with the conversion lift applied. */
  upliftedMonthlyRevenue: number;
  /** Conversion-lift dollars per month. */
  conversionLiftMonthly: number;
  /** Churn-savings dollars per month. */
  churnSavingsMonthly: number;
  /** Total monthly uplift (conversion + churn). */
  totalMonthlyUplift: number;
  /** BBP cost over the horizon (setup + monthly × horizonMonths). */
  totalCost: number;
  /** Total uplift over the horizon. */
  totalUpliftOverHorizon: number;
  /** Net ROI dollars over the horizon (uplift - cost). */
  netRoiOverHorizon: number;
  /** ROI multiple over the horizon (uplift / cost). Infinity if cost = 0. */
  roiMultiple: number;
  /** Months until cumulative uplift covers cumulative cost. -1 if uplift = 0. */
  paybackMonths: number;
  /** Hours saved vs. building the pages in-house. */
  timeSavedHours: number;
}

function round2(n: number): number {
  return Math.round(n * 100) / 100;
}

export function projectSiteRoi(input: SiteRoiInput): SiteRoiOutput {
  // Defensive clamping
  const avgSale = Math.max(0, input.avgSaleValue);
  const leads = Math.max(0, input.leadsPerMonth);
  const baseClose = Math.min(1, Math.max(0, input.baselineCloseRate));
  const lift = Math.max(1, input.conversionLiftMultiplier);
  const horizon = Math.max(1, Math.floor(input.horizonMonths));
  const recurring = Math.max(0, input.activeRecurringCustomers);
  const baseChurn = Math.min(1, Math.max(0, input.baselineChurnRate));
  const churnRedux = Math.min(1, Math.max(0, input.churnReductionPct));
  const hoursPerPage = Math.max(0, input.hoursPerPageInHouse);
  const pages = Math.max(0, input.pagesDelivered);

  const baselineCloses = leads * baseClose;
  const upliftedCloses = leads * Math.min(1, baseClose * lift);

  const baselineMonthlyRevenue = baselineCloses * avgSale;
  const upliftedMonthlyRevenue = upliftedCloses * avgSale;
  const conversionLiftMonthly = upliftedMonthlyRevenue - baselineMonthlyRevenue;

  const upliftedChurn = baseChurn * (1 - churnRedux);
  const churnSavingsMonthly =
    recurring * (baseChurn - upliftedChurn) * avgSale;

  const totalMonthlyUplift = conversionLiftMonthly + churnSavingsMonthly;
  const totalCost = WEBSITE_SETUP_DOLLARS + WEBSITE_MONTHLY_DOLLARS * horizon;
  const totalUpliftOverHorizon = totalMonthlyUplift * horizon;
  const netRoiOverHorizon = totalUpliftOverHorizon - totalCost;

  const roiMultiple =
    totalCost > 0 ? totalUpliftOverHorizon / totalCost : Infinity;

  // Payback calculation: walk month-by-month
  let paybackMonths = -1;
  if (totalMonthlyUplift > 0) {
    let cumulativeUplift = 0;
    let cumulativeCost = WEBSITE_SETUP_DOLLARS;
    for (let m = 1; m <= 240; m++) {
      cumulativeUplift += totalMonthlyUplift;
      cumulativeCost += WEBSITE_MONTHLY_DOLLARS;
      if (cumulativeUplift >= cumulativeCost) {
        paybackMonths = m;
        break;
      }
    }
  }

  const timeSavedHours = pages * hoursPerPage;

  return {
    baselineMonthlyRevenue: round2(baselineMonthlyRevenue),
    upliftedMonthlyRevenue: round2(upliftedMonthlyRevenue),
    conversionLiftMonthly: round2(conversionLiftMonthly),
    churnSavingsMonthly: round2(churnSavingsMonthly),
    totalMonthlyUplift: round2(totalMonthlyUplift),
    totalCost: round2(totalCost),
    totalUpliftOverHorizon: round2(totalUpliftOverHorizon),
    netRoiOverHorizon: round2(netRoiOverHorizon),
    roiMultiple: Number.isFinite(roiMultiple) ? round2(roiMultiple) : Infinity,
    paybackMonths,
    timeSavedHours: Math.round(timeSavedHours),
  };
}

export const SITE_ROI_DEFAULTS: SiteRoiInput = {
  avgSaleValue: 500,
  leadsPerMonth: 100,
  baselineCloseRate: 0.05,
  conversionLiftMultiplier: 2.0, // 2x — conservative within the 2-4x industry range
  horizonMonths: 12,
  activeRecurringCustomers: 0,
  baselineChurnRate: 0.05,
  churnReductionPct: 0.30,
  hoursPerPageInHouse: 50,
  pagesDelivered: 10,
};
