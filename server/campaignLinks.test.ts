import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { normalizeCampaignSlug } from "./db/tiktokCampaigns";

const ROOT = join(__dirname, "..");

describe("campaign slug normalization", () => {
  it("lowercases and hyphenates free text", () => {
    expect(normalizeCampaignSlug("Plumbing 01")).toBe("plumbing-01");
    expect(normalizeCampaignSlug("HVAC — Winter Promo")).toBe("hvac-winter-promo");
  });

  it("strips unsafe characters and collapses hyphens", () => {
    expect(normalizeCampaignSlug("  roofing!!!  12  ")).toBe("roofing-12");
    expect(normalizeCampaignSlug("a/b\\c?d#e")).toBe("abcde");
  });

  it("keeps the convention {industry}-{NN} intact", () => {
    expect(normalizeCampaignSlug("realtor-05")).toBe("realtor-05");
  });

  it("never produces leading/trailing hyphens", () => {
    const s = normalizeCampaignSlug("---test---");
    expect(s.startsWith("-")).toBe(false);
    expect(s.endsWith("-")).toBe(false);
  });
});

describe("campaign redirect routes are wired", () => {
  const src = readFileSync(join(ROOT, "server/_core/campaignLinks.ts"), "utf8");

  it("registers GET /go/:slug and GET /dl/:slug", () => {
    expect(src).toMatch(/app\.get\(\s*["']\/go\/:slug["']/);
    expect(src).toMatch(/app\.get\(\s*["']\/dl\/:slug["']/);
  });

  it("counts clicks on /go and downloads on /dl", () => {
    expect(src).toContain("incrementClick");
    expect(src).toContain("incrementDownload");
  });

  it("only serves active campaigns", () => {
    expect(src).toMatch(/campaign\.active/);
  });

  it("preserves query string (utm tags) on landing redirect", () => {
    expect(src).toContain("originalUrl");
  });

  it("is registered in the server bootstrap", () => {
    const index = readFileSync(join(ROOT, "server/_core/index.ts"), "utf8");
    expect(index).toContain("registerCampaignLinks(app)");
  });
});

describe("campaigns admin router is mounted and admin-gated", () => {
  it("mounts under appRouter.campaigns", () => {
    const routers = readFileSync(join(ROOT, "server/routers.ts"), "utf8");
    expect(routers).toContain("campaigns: campaignsRouter");
  });

  it("uses adminProcedure for all mutations", () => {
    const router = readFileSync(join(ROOT, "server/routers/campaigns.ts"), "utf8");
    // No publicProcedure should leak into this router.
    expect(router).not.toContain("publicProcedure");
    expect(router).toContain("adminProcedure");
  });
});

describe("admin campaigns page + route are present", () => {
  it("route registered in App.tsx", () => {
    const app = readFileSync(join(ROOT, "client/src/App.tsx"), "utf8");
    expect(app).toContain('path="/admin/campaigns"');
  });

  it("card present in admin index", () => {
    const idx = readFileSync(join(ROOT, "client/src/pages/admin/AdminIndex.tsx"), "utf8");
    expect(idx).toContain("/admin/campaigns");
  });
});
