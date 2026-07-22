import { describe, expect, it, vi, beforeEach } from "vitest";

// Mock invokeLLM BEFORE importing the router so it picks up our mock.
vi.mock("./_core/llm", () => ({
  invokeLLM: vi.fn(),
}));
vi.mock("./_core/notification", () => ({
  notifyOwner: vi.fn(async () => true),
}));

import { invokeLLM } from "./_core/llm";
import { siteBuilderRouter } from "./routers/siteBuilder";
import { CustomerSiteConfigSchema } from "../shared/customerSiteConfig";

const baseBrief = {
  businessName: "ACME Mortgage",
  vertical: "Mortgage Brokerage",
  brandPrimary: "#1E40AF",
  audiences: [
    "First-Time Buyers",
    "Self-Employed",
    "VA / Veterans",
    "Refinance Shoppers",
    "Investors",
  ],
  founderName: "Mark Acme",
  founderYear: "2010",
  contactPhone: "555-555-1212",
  contactEmail: "hello@acme.test",
  city: "Sacramento, CA",
};

const mockLLMResponse = {
  copy: {
    heroEyebrow: "AI Mortgage Sites",
    heroHeadlineDark: "Your Borrowers Aren't All The Same.",
    heroHeadlineHighlight: "Your Site Shouldn't Be Either.",
    heroSubheadline: "Dedicated pages for every borrower type.",
    heroPrimaryCtaLabel: "Get Pre-Approved",
    heroSecondaryCtaLabel: "See Who We Help",
    heroTrustLine: "Sacramento, CA · 2010",
    audiencesIntroEyebrow: "5 Audiences. 5 Pages.",
    audiencesIntroHeadline: "We don't talk to every borrower the same way.",
    audiencesIntroBody: "Most lenders use one page. We don't.",
    industryTagline: "5 dedicated audience pages.",
    beforeHeadline: "Welcome to ACME Mortgage",
    beforeBlurb: "We provide mortgage services. Contact us today.",
    audiences: baseBrief.audiences.map((name) => ({
      slug: name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, ""),
      name,
      tagline: "Built for this borrower",
      pain: "They feel unseen by generic mortgage sites.",
      outcome: "They land on a page built just for them.",
      icon: "🏠",
    })),
    philosophy: {
      eyebrow: "How We Run This Brokerage",
      headlineDark: "We Serve",
      headlineHighlight: "Every Kind Of Borrower.",
      subheadline: "Same loan products. Different person walking in.",
      principles: [
        { title: "Audiences first", body: "We start with the borrower.", icon: "Target" },
        { title: "Speed", body: "48-hour pre-quals.", icon: "Zap" },
        { title: "Layers of options", body: "Conventional, FHA, VA, jumbo.", icon: "Layers" },
        { title: "Real humans", body: "Our team picks up the phone.", icon: "Users" },
      ],
    },
    founderStory: {
      eyebrow: "Our Story",
      headlineDark: "How",
      headlineHighlight: "ACME Was Built.",
      leadParagraph: "Mark started ACME in 2010 to fix bad mortgage sites.",
      timeline: [
        { year: "2010", title: "Founded", body: "Mark opens ACME in Sacramento, CA." },
        { year: "2018", title: "Scaled", body: "10-person team, 1,200 loans." },
        { year: "2026", title: "Audience-first sites", body: "Every borrower gets their own page." },
      ],
      closingParagraph: "Same team. Smarter site.",
    },
    stickyLabel: "Want a page for YOUR borrower?",
    stickySublabel: "Free audit · 24-hour turnaround.",
    stickyPrimaryCta: "Get My Free Audit",
    stickySecondaryCta: "Text Us",
  },
};

const callerCtx = {
  ctx: {
    user: null,
    req: {} as never,
    res: {} as never,
  },
};

describe("siteBuilder.generateFromBrief", () => {
  beforeEach(() => {
    vi.mocked(invokeLLM).mockReset();
  });

  it("produces a config that satisfies CustomerSiteConfigSchema", async () => {
    vi.mocked(invokeLLM).mockResolvedValue({
      choices: [{ message: { content: JSON.stringify(mockLLMResponse) } }],
    } as never);

    const caller = siteBuilderRouter.createCaller(callerCtx.ctx as never);
    const result = await caller.generateFromBrief(baseBrief);

    expect(result.token).toMatch(/^prv_/);
    expect(result.slug).toBe("acme-mortgage");
    const reparsed = CustomerSiteConfigSchema.safeParse(result.config);
    expect(reparsed.success).toBe(true);
  });

  it("preserves audience count and order from the brief", async () => {
    vi.mocked(invokeLLM).mockResolvedValue({
      choices: [{ message: { content: JSON.stringify(mockLLMResponse) } }],
    } as never);
    const caller = siteBuilderRouter.createCaller(callerCtx.ctx as never);
    const result = await caller.generateFromBrief(baseBrief);
    const audiences = result.config.showcases[0].audiences;
    expect(audiences).toHaveLength(baseBrief.audiences.length);
    expect(audiences.map((a) => a.name)).toEqual(baseBrief.audiences);
  });

  it("falls back to safe defaults when the LLM returns sparse copy", async () => {
    vi.mocked(invokeLLM).mockResolvedValue({
      choices: [{ message: { content: JSON.stringify({ copy: {} }) } }],
    } as never);
    const caller = siteBuilderRouter.createCaller(callerCtx.ctx as never);
    const result = await caller.generateFromBrief(baseBrief);
    // Defaults still satisfy the schema and contain the business name.
    expect(result.config.businessName).toBe("ACME Mortgage");
    expect(result.config.philosophy.principles).toHaveLength(4);
    expect(result.config.showcases[0].audiences.length).toBe(baseBrief.audiences.length);
    expect(CustomerSiteConfigSchema.safeParse(result.config).success).toBe(true);
  });

  it("uses the provided brand color and computes a darker shade", async () => {
    vi.mocked(invokeLLM).mockResolvedValue({
      choices: [{ message: { content: JSON.stringify(mockLLMResponse) } }],
    } as never);
    const caller = siteBuilderRouter.createCaller(callerCtx.ctx as never);
    const result = await caller.generateFromBrief({ ...baseBrief, brandPrimary: "#1E40AF" });
    expect(result.config.brand.primary).toBe("#1E40AF");
    expect(result.config.brand.primaryDark).toMatch(/^#[0-9a-f]{6}$/);
    expect(result.config.brand.primaryDark).not.toBe("#1E40AF".toLowerCase());
  });

  it("rejects briefs with fewer than 3 audiences", async () => {
    const caller = siteBuilderRouter.createCaller(callerCtx.ctx as never);
    await expect(
      caller.generateFromBrief({ ...baseBrief, audiences: ["Only One"] })
    ).rejects.toThrow();
  });

  it("getPreview returns the stored config for a valid token, null otherwise", async () => {
    vi.mocked(invokeLLM).mockResolvedValue({
      choices: [{ message: { content: JSON.stringify(mockLLMResponse) } }],
    } as never);
    const caller = siteBuilderRouter.createCaller(callerCtx.ctx as never);
    const generated = await caller.generateFromBrief(baseBrief);
    const fetched = await caller.getPreview({ token: generated.token });
    expect(fetched?.businessName).toBe("ACME Mortgage");
    const missing = await caller.getPreview({ token: "prv_does_not_exist" });
    expect(missing).toBeNull();
  });
});
