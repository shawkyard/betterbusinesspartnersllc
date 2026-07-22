/**
 * audienceRevenueSystem.test.ts
 *
 * Locks in the canonical retail catalog defined in shared/retailPricing.ts and
 * the customer-facing surfaces that reference it. This is the positive
 * counterpart to the archived "$495 single-product" specs that lived under
 * server/_archive_pre_audience_revenue_system_pivot/.
 *
 * Anything in this file should reflect the current product story.
 */
import { describe, expect, it } from "vitest";
import { readFileSync } from "fs";
import { resolve } from "path";
import {
  FEATURED_PACKAGE,
  POSITIONING,
  REFERRAL_PROGRAM,
  RETAIL_ADDONS,
  RETAIL_PACKAGES,
  findRetailPackage,
  formatUsd,
  headlinePrice,
} from "../shared/retailPricing";

const ROOT = resolve(__dirname, "..");
const read = (rel: string) => readFileSync(resolve(ROOT, rel), "utf8");

describe("shared/retailPricing.ts — canonical catalog", () => {
  it("exports exactly six retail packages in spreadsheet order", () => {
    expect(RETAIL_PACKAGES.map(p => p.id)).toEqual([
      "revenue-opportunity-audit",
      "restricted-landing-page-pilot",
      "audience-revenue-launch",
      "audience-revenue-engine",
      "ai-growth-system",
      "custom-ai-revenue-platform",
    ]);
  });

  it("locks in the canonical setup + monthly prices from the spreadsheet", () => {
    const expectations: Record<string, { setup: number; monthly: number }> = {
      "revenue-opportunity-audit": { setup: 495, monthly: 0 },
      "restricted-landing-page-pilot": { setup: 595, monthly: 95 },
      "audience-revenue-launch": { setup: 2295, monthly: 449 },
      "audience-revenue-engine": { setup: 3595, monthly: 695 },
      "ai-growth-system": { setup: 7495, monthly: 1395 },
      "custom-ai-revenue-platform": { setup: 14995, monthly: 2795 },
    };
    for (const pkg of RETAIL_PACKAGES) {
      expect(pkg.setupUsd).toBe(expectations[pkg.id].setup);
      expect(pkg.monthlyUsd).toBe(expectations[pkg.id].monthly);
    }
  });

  it("flags Audience Revenue Engine as the featured/most-popular package", () => {
    expect(FEATURED_PACKAGE.id).toBe("audience-revenue-engine");
    expect(FEATURED_PACKAGE.featured).toBe(true);
    expect(FEATURED_PACKAGE.badge).toBe("Most Popular");
  });

  it("exports nine add-ons", () => {
    expect(RETAIL_ADDONS).toHaveLength(9);
  });

  it("locks the referral-partner commission to 20% for life", () => {
    expect(REFERRAL_PROGRAM.commissionRate).toBe(0.2);
    expect(REFERRAL_PROGRAM.duration).toMatch(/lifetime/i);
    expect(REFERRAL_PROGRAM.rule).toMatch(/same retail prices/i);
  });

  it("exposes Audience Revenue System category positioning", () => {
    expect(POSITIONING.category).toBe("Audience Revenue System");
    expect(POSITIONING.promise).toMatch(/audience-specific sales pages/i);
  });

  it("findRetailPackage returns the right package by id", () => {
    expect(findRetailPackage("audience-revenue-engine")?.name).toBe(
      "Audience Revenue Engine",
    );
    expect(findRetailPackage("custom-ai-revenue-platform")?.setupUsd).toBe(14995);
  });

  it("formatUsd renders no cents and uses thousands separators", () => {
    expect(formatUsd(0)).toBe("$0");
    expect(formatUsd(495)).toBe("$495");
    expect(formatUsd(14995)).toBe("$14,995");
  });

  it("headlinePrice reflects the package's pricing shape", () => {
    expect(headlinePrice(findRetailPackage("revenue-opportunity-audit")!)).toBe(
      "$495 (one-time)",
    );
    expect(
      headlinePrice(findRetailPackage("audience-revenue-engine")!),
    ).toBe("$3,595 + $695/mo");
  });
});

describe("Customer-facing surfaces match the canonical catalog", () => {
  it("Home.tsx hero leads with Audience Revenue System category copy", () => {
    const home = read("client/src/pages/Home.tsx");
    expect(home).toMatch(/The Audience Revenue System/);
    expect(home).toMatch(/turn audiences into revenue/i);
    expect(home).toMatch(/See Pricing/);
  });

  it("Home.tsx routes the secondary hero CTA to the Revenue Opportunity Audit", () => {
    const home = read("client/src/pages/Home.tsx");
    expect(home).toMatch(/\/contact\?package=revenue-opportunity-audit/);
  });

  it("Home.tsx final CTA points to /pricing (not the deleted /start funnel)", () => {
    const home = read("client/src/pages/Home.tsx");
    expect(home).toMatch(/See All Packages/);
    expect(home).toMatch(/href=\"\/pricing\"/);
  });

  it("Home.tsx no longer contains banned phrases from the previous product", () => {
    const home = read("client/src/pages/Home.tsx");
    expect(home).not.toMatch(/Free Website Audience Audit/);
    expect(home).not.toMatch(/Free ICP Audit/);
    expect(home).not.toMatch(/30-day money-back/);
    expect(home).not.toMatch(/owns everything/);
    expect(home).not.toMatch(/Money-back, no contracts/);
    expect(home).not.toMatch(/Built by Alma personally/);
  });

  it("Pricing.tsx renders all six package names from the catalog", () => {
    const pricing = read("client/src/pages/Pricing.tsx");
    for (const pkg of RETAIL_PACKAGES) {
      expect(pricing).toContain(pkg.name);
    }
  });

  it("StickyCTABar uses the renamed audit label, not the banned phrase", () => {
    const sticky = read("client/src/components/StickyCTABar.tsx");
    expect(sticky).not.toMatch(/Free Website Audience Audit/);
    expect(sticky).not.toMatch(/Free ICP Audit/);
  });

  it("Navbar uses the renamed audit label, not the banned phrase", () => {
    const navbar = read("client/src/components/Navbar.tsx");
    expect(navbar).not.toMatch(/Free Website Audience Audit/);
    expect(navbar).not.toMatch(/Free ICP Audit/);
  });
});
