/**
 * Tests for the CustomerSiteConfig schema that powers the site-template engine.
 * Loads the two real demo configs (Maurice Burgers, ACME Mortgage) and validates
 * them through Zod to guarantee the productized template stays type-safe.
 */
import { describe, expect, it } from "vitest";
import { CustomerSiteConfigSchema } from "../shared/customerSiteConfig";
import { mauriceBurgersConfig } from "../client/src/configs/mauriceBurgers.config";
import { acmeMortgageConfig } from "../client/src/configs/acmeMortgage.config";

describe("CustomerSiteConfig schema", () => {
  it("accepts the Maurice Burgers demo config", () => {
    const result = CustomerSiteConfigSchema.safeParse(mauriceBurgersConfig);
    expect(result.success).toBe(true);
  });

  it("accepts the ACME Mortgage demo config", () => {
    const result = CustomerSiteConfigSchema.safeParse(acmeMortgageConfig);
    expect(result.success).toBe(true);
  });

  it("rejects an invalid hex brand color", () => {
    const broken = {
      ...mauriceBurgersConfig,
      brand: { ...mauriceBurgersConfig.brand, primary: "red" },
    };
    const result = CustomerSiteConfigSchema.safeParse(broken);
    expect(result.success).toBe(false);
  });

  it("requires at least one showcase block", () => {
    const broken = { ...mauriceBurgersConfig, showcases: [] };
    const result = CustomerSiteConfigSchema.safeParse(broken);
    expect(result.success).toBe(false);
  });

  it("requires exactly four philosophy principles", () => {
    const broken = {
      ...mauriceBurgersConfig,
      philosophy: {
        ...mauriceBurgersConfig.philosophy,
        principles: mauriceBurgersConfig.philosophy.principles.slice(0, 3),
      },
    };
    const result = CustomerSiteConfigSchema.safeParse(broken);
    expect(result.success).toBe(false);
  });

  it("rejects a slug with uppercase letters", () => {
    const broken = { ...mauriceBurgersConfig, slug: "Maurice-Burgers" };
    const result = CustomerSiteConfigSchema.safeParse(broken);
    expect(result.success).toBe(false);
  });

  it("rejects an audience missing required fields", () => {
    const broken = JSON.parse(JSON.stringify(mauriceBurgersConfig));
    delete broken.showcases[0].audiences[0].pain;
    const result = CustomerSiteConfigSchema.safeParse(broken);
    expect(result.success).toBe(false);
  });
});
