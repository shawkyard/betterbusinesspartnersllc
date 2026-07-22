import { describe, it, expect } from "vitest";
import {
  calculateSetupCommission,
  calculateRecurringCommission,
  calculateTotalCommission,
  formatCurrency,
} from "./commissions";

describe("Commission Calculations", () => {
  describe("Setup Commission", () => {
    it("should calculate 60/40 split for setup amount", () => {
      const result = calculateSetupCommission(120000); // $1,200
      expect(result.setupAmount).toBe(120000);
      expect(result.salesCommission).toBe(72000); // 60% = $720
      expect(result.bbpCommission).toBe(48000); // 40% = $480
    });

    it("should handle $0 setup", () => {
      const result = calculateSetupCommission(0);
      expect(result.salesCommission).toBe(0);
      expect(result.bbpCommission).toBe(0);
    });

    it("should handle odd amounts (rounding)", () => {
      const result = calculateSetupCommission(10001); // $100.01
      expect(result.salesCommission + result.bbpCommission).toBe(10001);
    });
  });

  describe("Recurring Commission", () => {
    it("should calculate 50% support, then 25/75 split for recurring amount", () => {
      const result = calculateRecurringCommission(29700); // $297
      expect(result.monthlyAmount).toBe(29700);
      expect(result.supportCost).toBe(14850); // 50% = $148.50
      const remainder = 29700 - 14850; // $148.50
      expect(result.salesCommission).toBe(3713); // 25% of remainder = $37.13
      expect(result.bbpCommission).toBe(11137); // 75% of remainder = $111.37
    });

    it("should handle $0 recurring", () => {
      const result = calculateRecurringCommission(0);
      expect(result.supportCost).toBe(0);
      expect(result.salesCommission).toBe(0);
      expect(result.bbpCommission).toBe(0);
    });

    it("should handle $197 recurring (Starter Website)", () => {
      const result = calculateRecurringCommission(19700); // $197
      expect(result.supportCost).toBe(9850); // 50% = $98.50
      const remainder = 19700 - 9850; // $98.50
      expect(result.salesCommission).toBe(2463); // 25% of remainder = $24.63 (rounded)
      expect(result.bbpCommission).toBe(7387); // 75% of remainder = $73.87 (rounded)
    });
  });

  describe("Total Commission", () => {
    it("should calculate setup + first month recurring", () => {
      const result = calculateTotalCommission(120000, 29700); // $1,200 setup + $297/mo
      expect(result.setup.salesCommission).toBe(72000); // $720
      expect(result.setup.bbpCommission).toBe(48000); // $480
      expect(result.recurring.salesCommission).toBe(3713); // $37.13
      expect(result.recurring.bbpCommission).toBe(11137); // $111.37
      expect(result.totalSalesCommission).toBe(75713); // $757.13
      expect(result.totalBbpCommission).toBe(59137); // $591.37
    });
  });

  describe("Currency Formatting", () => {
    it("should format cents to USD", () => {
      expect(formatCurrency(72000)).toBe("$720.00");
      expect(formatCurrency(3713)).toBe("$37.13");
      expect(formatCurrency(0)).toBe("$0.00");
    });
  });
});
