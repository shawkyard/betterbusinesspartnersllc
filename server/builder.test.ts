import { describe, expect, it, vi, beforeEach } from "vitest";
import { appRouter } from "./routers";
import type { TrpcContext } from "./_core/context";

// ─── Mock DB helpers ──────────────────────────────────────────────────────────
vi.mock("./db", () => ({
  isSubdomainAvailable: vi.fn(async (subdomain: string) => subdomain !== "taken"),
  createSite: vi.fn(async (data: Record<string, unknown>) => ({ id: 1, ...data })),
  updateSiteHtml: vi.fn(async () => {}),
  getSitesByUserId: vi.fn(async () => []),
  getSiteBySubdomain: vi.fn(async (subdomain: string) => {
    if (subdomain === "testbiz") {
      return {
        id: 1,
        subdomain: "testbiz",
        businessName: "Test Biz",
        siteHtml: "<html><body>Test</body></html>",
        status: "ready",
        logoUrl: null,
        userId: 1,
      };
    }
    return null;
  }),
  getSiteById: vi.fn(async (id: number) => {
    if (id === 1) return { id: 1, userId: 1, status: "ready", siteHtml: "<html></html>", subdomain: "testbiz" };
    return null;
  }),
  activateSiteProduct: vi.fn(async () => {}),
  getProductsBySiteId: vi.fn(async () => []),
  getProductsByUserId: vi.fn(async () => []),
  submitSiteLead: vi.fn(async () => ({ id: 1 })),
  getLeadsBySiteId: vi.fn(async () => []),
  upsertUser: vi.fn(async () => {}),
  getUserByOpenId: vi.fn(async () => undefined),
}));

// ─── Mock LLM ─────────────────────────────────────────────────────────────────
vi.mock("./_core/llm", () => ({
  invokeLLM: vi.fn(async () => ({
    choices: [{ message: { content: "<!DOCTYPE html><html><body>Generated</body></html>" } }],
  })),
}));

// ─── Mock storage ─────────────────────────────────────────────────────────────
vi.mock("./storage", () => ({
  storagePut: vi.fn(async (key: string) => ({ key, url: `/manus-storage/${key}` })),
}));

// ─── Mock notification ────────────────────────────────────────────────────────
vi.mock("./_core/notification", () => ({
  notifyOwner: vi.fn(async () => true),
}));

// ─── Context helpers ──────────────────────────────────────────────────────────
function createPublicCtx(): TrpcContext {
  return {
    user: null,
    req: { protocol: "https", headers: {} } as TrpcContext["req"],
    res: { clearCookie: vi.fn() } as unknown as TrpcContext["res"],
  };
}

function createAuthCtx(): TrpcContext {
  return {
    user: {
      id: 1,
      openId: "test-user",
      email: "test@example.com",
      name: "Test User",
      loginMethod: "manus",
      role: "user",
      createdAt: new Date(),
      updatedAt: new Date(),
      lastSignedIn: new Date(),
    },
    req: { protocol: "https", headers: {} } as TrpcContext["req"],
    res: { clearCookie: vi.fn() } as unknown as TrpcContext["res"],
  };
}

// ─── Tests ────────────────────────────────────────────────────────────────────

describe("builder.checkSubdomain", () => {
  it("returns available=true for a free subdomain", async () => {
    const caller = appRouter.createCaller(createPublicCtx());
    const result = await caller.builder.checkSubdomain({ subdomain: "myshop" });
    expect(result.available).toBe(true);
  });

  it("returns available=false for a taken subdomain", async () => {
    const caller = appRouter.createCaller(createPublicCtx());
    const result = await caller.builder.checkSubdomain({ subdomain: "taken" });
    expect(result.available).toBe(false);
  });

  it("rejects invalid subdomain format", async () => {
    const caller = appRouter.createCaller(createPublicCtx());
    await expect(
      caller.builder.checkSubdomain({ subdomain: "AB" }) // too short + uppercase
    ).rejects.toThrow();
  });
});

describe("builder.createSite", () => {
  it("creates a site and returns siteId + subdomain", async () => {
    const caller = appRouter.createCaller(createAuthCtx());
    const result = await caller.builder.createSite({
      businessName: "Test Business",
      industry: "Real Estate",
      offer: "We help homeowners sell their homes fast for top dollar",
      targetCustomer: "Homeowners in Phoenix AZ who want to sell quickly",
      goal: "leads",
      phone: "555-123-4567",
      leadsEmail: "test@example.com",
      city: "Phoenix, AZ",
      subdomain: "testbiz2",
    });
    expect(result.siteId).toBeDefined();
    expect(result.subdomain).toBe("testbiz2");
    expect(result.status).toBe("generating");
  });

  it("throws if subdomain is taken", async () => {
    const caller = appRouter.createCaller(createAuthCtx());
    await expect(
      caller.builder.createSite({
        businessName: "Test",
        industry: "SaaS",
        offer: "We sell software that does things",
        targetCustomer: "Small businesses",
        goal: "leads",
        phone: "555-000-0000",
        leadsEmail: "x@x.com",
        city: "Austin TX",
        subdomain: "taken",
      })
    ).rejects.toThrow("That subdomain is already taken");
  });

  it("requires authentication", async () => {
    const caller = appRouter.createCaller(createPublicCtx());
    await expect(
      caller.builder.createSite({
        businessName: "Test",
        industry: "SaaS",
        offer: "We sell software",
        targetCustomer: "Businesses",
        goal: "leads",
        phone: "555-000-0000",
        leadsEmail: "x@x.com",
        city: "Austin TX",
        subdomain: "newsite",
      })
    ).rejects.toThrow();
  });
});

describe("builder.getSiteBySubdomain", () => {
  it("returns site data for a known subdomain", async () => {
    const caller = appRouter.createCaller(createPublicCtx());
    const result = await caller.builder.getSiteBySubdomain({ subdomain: "testbiz" });
    expect(result).not.toBeNull();
    expect(result?.businessName).toBe("Test Biz");
    expect(result?.status).toBe("ready");
  });

  it("returns null for an unknown subdomain", async () => {
    const caller = appRouter.createCaller(createPublicCtx());
    const result = await caller.builder.getSiteBySubdomain({ subdomain: "doesnotexist" });
    expect(result).toBeNull();
  });
});

describe("builder.getMySites", () => {
  it("returns empty array for a new user", async () => {
    const caller = appRouter.createCaller(createAuthCtx());
    const result = await caller.builder.getMySites();
    expect(Array.isArray(result)).toBe(true);
  });

  it("requires authentication", async () => {
    const caller = appRouter.createCaller(createPublicCtx());
    await expect(caller.builder.getMySites()).rejects.toThrow();
  });
});
