/**
 * Tests for the icpScanner.scan procedure that powers the homepage's
 * "Get My Free Audit" CTA. Verifies:
 *   - URL is normalized
 *   - Owner is notified when an email is supplied
 *   - Result includes the brand data + scan payload
 *   - Invalid email is rejected by zod
 */
import { describe, expect, it, vi, beforeEach } from "vitest";
import { appRouter } from "./routers";
import type { TrpcContext } from "./_core/context";

// ─── Mock LLM ─────────────────────────────────────────────────────────────────
const mockScanPayload = {
  businessName: "Test Plumbing Co",
  businessType: "Local plumbing service",
  currentAudiences: [{ name: "Homeowners", description: "Residential", howServed: "Service calls" }],
  missedAudiences: [
    { name: "Property Managers", description: "Multifamily", opportunity: "Bulk service contracts", urgency: "high", estimatedMarketSize: "Mid-market" },
  ],
  landingPageRecommendations: [
    { audienceName: "Property Managers", headline: "Stop Plumbing Headaches", subheadline: "Bulk pricing", painPoint: "Tenant calls", valueProposition: "On-call plumbers", cta: "Get Quote" },
  ],
  agentIdeas: [
    { name: "After-Hours Booking Agent", type: "phone", description: "Answers nights", audienceServed: "Homeowners", estimatedROI: "$3k/mo", difficulty: "quick-win", priority: "high" },
  ],
  quickWins: ["Add audience pages", "Capture leads", "SMS follow-up"],
  overallScore: 72,
  scoreBreakdown: { audienceCoverage: 60, messagingClarity: 75, conversionReadiness: 80 },
};

vi.mock("./_core/llm", () => ({
  invokeLLM: vi.fn(async () => ({
    choices: [{ message: { content: JSON.stringify(mockScanPayload) } }],
  })),
}));

const notifyOwnerSpy = vi.fn(async () => true);
vi.mock("./_core/notification", () => ({
  notifyOwner: (...args: unknown[]) => notifyOwnerSpy(...args),
}));

// Mock fetchPageData / brand extraction by mocking global fetch with html
vi.stubGlobal("fetch", vi.fn(async () => ({
  ok: true,
  text: async () => "<html><body><h1>Test Plumbing Co</h1><p>We fix pipes</p></body></html>",
} as unknown as Response)));

// ─── Context helper ───────────────────────────────────────────────────────────
function createPublicCtx(): TrpcContext {
  return {
    user: null,
    req: { protocol: "https", headers: {} } as TrpcContext["req"],
    res: { clearCookie: vi.fn() } as unknown as TrpcContext["res"],
  };
}

beforeEach(() => {
  notifyOwnerSpy.mockClear();
});

describe("icpScanner.scan (Get My Free Audit)", () => {
  it("normalizes a bare URL and returns brand data + scan results", async () => {
    const caller = appRouter.createCaller(createPublicCtx());
    const result = await caller.icpScanner.scan({
      url: "testplumbing.com",
      email: "scott@example.com",
    });

    expect(result.url).toBe("https://testplumbing.com");
    expect(result.brandData).toBeDefined();
    expect(result.businessName).toBe("Test Plumbing Co");
    expect(result.missedAudiences.length).toBeGreaterThan(0);
    expect(result.overallScore).toBe(72);
  });

  it("notifies the owner with full executive report + sends prospect copy when email is supplied", async () => {
    const caller = appRouter.createCaller(createPublicCtx());
    await caller.icpScanner.scan({
      url: "https://testplumbing.com",
      email: "scott@example.com",
    });
    // Now sends TWO notifications: (1) owner with full report, (2) prospect copy
    expect(notifyOwnerSpy).toHaveBeenCalledTimes(2);
    const ownerCall = notifyOwnerSpy.mock.calls[0]?.[0] as { title: string; content: string };
    expect(ownerCall.title).toContain("New Free Audit");
    expect(ownerCall.title).toContain("72/100");
    expect(ownerCall.content).toContain("EXECUTIVE AUDIT REPORT");
    expect(ownerCall.content).toContain("scott@example.com");
    expect(ownerCall.content).toContain("MISSED AUDIENCES");
    expect(ownerCall.content).toContain("AI AGENT IDEAS");

    const prospectCall = notifyOwnerSpy.mock.calls[1]?.[0] as { title: string; content: string };
    expect(prospectCall.title).toContain("PROSPECT COPY");
    expect(prospectCall.title).toContain("scott@example.com");
    expect(prospectCall.content).toContain("executive audience-page audit");
    expect(prospectCall.content).toContain("801-624-8688");
  });

  it("does NOT notify owner when no email is provided", async () => {
    const caller = appRouter.createCaller(createPublicCtx());
    await caller.icpScanner.scan({ url: "testplumbing.com" });
    expect(notifyOwnerSpy).not.toHaveBeenCalled();
  });

  it("rejects invalid email format via zod", async () => {
    const caller = appRouter.createCaller(createPublicCtx());
    await expect(
      caller.icpScanner.scan({ url: "testplumbing.com", email: "not-an-email" })
    ).rejects.toThrow();
  });

  it("rejects URL shorter than 3 chars", async () => {
    const caller = appRouter.createCaller(createPublicCtx());
    await expect(caller.icpScanner.scan({ url: "x" })).rejects.toThrow();
  });
});
