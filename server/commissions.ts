/**
 * Commission calculation logic for Better Business Partners LLC
 * 
 * Setup: 60% sales person, 40% BBP LLC
 * Recurring: 50% support/licensing cost, then 25% sales person, 75% BBP LLC from remainder
 */

export interface SetupCommission {
  setupAmount: number; // in cents
  salesCommission: number; // in cents
  bbpCommission: number; // in cents
}

export interface RecurringCommission {
  monthlyAmount: number; // in cents
  supportCost: number; // in cents (50% of monthly)
  salesCommission: number; // in cents (25% of remainder)
  bbpCommission: number; // in cents (75% of remainder)
}

/**
 * Calculate setup commission split
 * Setup: 60% sales, 40% BBP
 */
export function calculateSetupCommission(setupAmount: number): SetupCommission {
  const salesCommission = Math.round(setupAmount * 0.6);
  const bbpCommission = setupAmount - salesCommission; // Remainder goes to BBP

  return {
    setupAmount,
    salesCommission,
    bbpCommission,
  };
}

/**
 * Calculate recurring commission split
 * Recurring: 50% support cost, then 25% sales / 75% BBP from remainder
 */
export function calculateRecurringCommission(monthlyAmount: number): RecurringCommission {
  const supportCost = Math.round(monthlyAmount * 0.5);
  const remainder = monthlyAmount - supportCost;
  const salesCommission = Math.round(remainder * 0.25);
  const bbpCommission = remainder - salesCommission; // Remainder goes to BBP

  return {
    monthlyAmount,
    supportCost,
    salesCommission,
    bbpCommission,
  };
}

/**
 * Format cents to USD currency string
 */
export function formatCurrency(cents: number): string {
  return `$${(cents / 100).toFixed(2)}`;
}

/**
 * Calculate total commission for a sale (setup + first month recurring)
 */
export function calculateTotalCommission(setupAmount: number, monthlyAmount: number) {
  const setup = calculateSetupCommission(setupAmount);
  const recurring = calculateRecurringCommission(monthlyAmount);

  return {
    setup,
    recurring,
    totalSalesCommission: setup.salesCommission + recurring.salesCommission,
    totalBbpCommission: setup.bbpCommission + recurring.bbpCommission,
  };
}
