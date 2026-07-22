import { describe, expect, it, vi } from "vitest";
import { appRouter } from "./routers";
import type { TrpcContext } from "./_core/context";

// ─── Mock DB helpers ──────────────────────────────────────────────────────────
vi.mock("./db", () => ({
  isSubdomainAvailable: vi.fn(async () => true),
  createSite: vi.fn(async () => null),
  updateSiteHtml: vi.fn(async () => {}),
  getSitesByUserId: vi.fn(async () => []),
  getSiteBySubdomain: vi.fn(async (subdomain: string) => {
    if (subdomain === "testbiz") {
      return {
        id: 1,
        subdomain: "testbiz",
        businessName: "Test Business",
        siteHtml: "<html><body>Hello</body></html>",
        status: "ready",
        logoUrl: null,
        userId: 1,
      };
    }
    return null;
  }),
  getSiteById: vi.fn(async () => null),
  activateSiteProduct: vi.fn(async () => {}),
  getProductsBySiteId: vi.fn(async () => []),
  getProductsByUserId: vi.fn(async () => []),
  submitSiteLead: vi.fn(async () => ({ id: 42 })),
  getLeadsBySiteId: vi.fn(async () => []),
  upsertUser: vi.fn(async () => {}),
  getUserByOpenId: vi.fn(async () => undefined),
}));

// ─── Mock notification ────────────────────────────────────────────────────────
vi.mock("./_core/notification", () => ({
  notifyOwner: vi.fn(async () => true),
}));

// ─── Context helper ───────────────────────────────────────────────────────────
function createPublicCtx(): TrpcContext {
  return {
    user: null,
    req: { protocol: "https", headers: {} } as TrpcContext["req"],
    res: { clearCookie: vi.fn() } as unknown as TrpcContext["res"],
  };
}

// ─── Tests ────────────────────────────────────────────────────────────────────

describe("leads.submit", () => {
  it("successfully submits a lead for a known subdomain", async () => {
    const caller = appRouter.createCaller(createPublicCtx());
    const result = await caller.leads.submit({
      subdomain: "testbiz",
      name: "Jane Smith",
      email: "jane@example.com",
      phone: "555-999-1234",
      message: "I'd like to learn more about your services.",
    });
    expect(result.success).toBe(true);
  });

  it("throws when subdomain does not exist", async () => {
    const caller = appRouter.createCaller(createPublicCtx());
    await expect(
      caller.leads.submit({
        subdomain: "nonexistent",
        name: "Bob",
        email: "bob@example.com",
      })
    ).rejects.toThrow("Site not found");
  });

  it("accepts a lead with only required fields (subdomain)", async () => {
    const caller = appRouter.createCaller(createPublicCtx());
    const result = await caller.leads.submit({
      subdomain: "testbiz",
    });
    expect(result.success).toBe(true);
  });

  it("rejects invalid email format", async () => {
    const caller = appRouter.createCaller(createPublicCtx());
    await expect(
      caller.leads.submit({
        subdomain: "testbiz",
        email: "not-an-email",
      })
    ).rejects.toThrow();
  });
});
