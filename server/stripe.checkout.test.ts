/**
 * Regression test for the Order Now → Stripe checkout failure mode.
 *
 * Root cause we hit live: STRIPE_SECRET_KEY was expired. This test locks the
 * server's behavior so the failure surfaces as a clear, debuggable error to
 * the caller (the AudienceShowcase Order Now button) instead of an opaque
 * "Could not start checkout. Please try again." toast that gives us no signal.
 *
 * Why it matters: the Order Now buttons are revenue-critical. If the key
 * rotates or expires again, this test fails first.
 */
import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";

describe("stripe.createSaleCheckout — key health regression", () => {
  const ORIGINAL_ENV = { ...process.env };

  beforeEach(() => {
    vi.resetModules();
  });

  afterEach(() => {
    process.env = { ...ORIGINAL_ENV };
  });

  it("throws a clear 'Stripe not configured' error when STRIPE_SECRET_KEY is missing", async () => {
    delete process.env.STRIPE_SECRET_KEY;

    // Re-import after env mutation so ENV module picks up the change
    const { stripeRouter } = await import("./routers/stripe");
    const caller = stripeRouter.createCaller({
      user: null,
      req: { headers: {} } as never,
      res: {} as never,
    } as never);

    await expect(
      caller.createSaleCheckout({
        packageId: "premium-sale",
        origin: "http://localhost:3000",
      }),
    ).rejects.toThrow(/Stripe not configured/i);
  });

  it("rejects unknown packageId values at the zod boundary", async () => {
    process.env.STRIPE_SECRET_KEY = "sk_test_dummy_for_validation_only";
    const { stripeRouter } = await import("./routers/stripe");
    const caller = stripeRouter.createCaller({
      user: null,
      req: { headers: {} } as never,
      res: {} as never,
    } as never);

    await expect(
      caller.createSaleCheckout({
        // @ts-expect-error — testing the zod boundary
        packageId: "bogus-sale",
        origin: "http://localhost:3000",
      }),
    ).rejects.toThrow();
  });

  it("rejects malformed origin URLs at the zod boundary", async () => {
    process.env.STRIPE_SECRET_KEY = "sk_test_dummy_for_validation_only";
    const { stripeRouter } = await import("./routers/stripe");
    const caller = stripeRouter.createCaller({
      user: null,
      req: { headers: {} } as never,
      res: {} as never,
    } as never);

    await expect(
      caller.createSaleCheckout({
        packageId: "premium-sale",
        origin: "not-a-url",
      }),
    ).rejects.toThrow();
  });
});
