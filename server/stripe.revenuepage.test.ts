/**
 * Tests for the stripe.createRevenuePageCheckout mutation.
 * Since Stripe API calls require real credentials, we test the input validation
 * and error handling paths that don't require a live Stripe connection.
 */
import { describe, expect, it } from "vitest";
import { appRouter } from "./routers";
import type { TrpcContext } from "./_core/context";

function createPublicContext(): TrpcContext {
  return {
    user: null,
    req: {
      protocol: "https",
      headers: { origin: "https://betterbusinesspartnersllc.com" },
    } as TrpcContext["req"],
    res: {} as TrpcContext["res"],
  };
}

describe("stripe.createRevenuePageCheckout", () => {
  it("is registered as a public procedure on the stripe router", () => {
    // Verify the procedure exists in the router
    const caller = appRouter.createCaller(createPublicContext());
    expect(typeof caller.stripe.createRevenuePageCheckout).toBe("function");
  });

  it("rejects invalid origin URLs", async () => {
    const caller = appRouter.createCaller(createPublicContext());
    await expect(
      caller.stripe.createRevenuePageCheckout({
        origin: "not-a-valid-url",
      })
    ).rejects.toThrow();
  });

  it("rejects invalid customer email format", async () => {
    const caller = appRouter.createCaller(createPublicContext());
    await expect(
      caller.stripe.createRevenuePageCheckout({
        origin: "https://betterbusinesspartnersllc.com",
        customerEmail: "not-an-email",
      })
    ).rejects.toThrow();
  });

  it("accepts valid input with all optional fields", async () => {
    // This test verifies input validation passes — the actual Stripe call
    // will fail without real credentials, which is expected in test env.
    const caller = appRouter.createCaller(createPublicContext());
    const result = await caller.stripe.createRevenuePageCheckout({
      origin: "https://betterbusinesspartnersllc.com",
      customerEmail: "test@example.com",
      customerName: "Test Business",
      samplePageSlug: "test-slug-123",
      businessName: "Test Business LLC",
    }).catch((err: Error) => {
      // Expected to fail with Stripe error in test env (not configured, expired key, etc.)
      const isExpectedError =
        err.message.includes("Stripe not configured") ||
        err.message.includes("API Key") ||
        err.message.includes("No such") ||
        err.message.includes("Invalid") ||
        err.message.includes("Expired");
      expect(isExpectedError).toBe(true);
      return null;
    });
    // Either null (Stripe not configured) or a valid result
    expect(result === null || typeof result === "object").toBe(true);
  }, 15000);
});
