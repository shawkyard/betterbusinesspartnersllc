/**
 * Referral Partner unit tests.
 *
 * Covers pure logic only (no DB hits): slug generation safety and
 * referral-metadata extraction from request.
 */
import { describe, expect, it } from "vitest";
import { generatePartnerSlug } from "./db/referralPartners";
import { extractReferralMetadataFromReq } from "./_core/referralAttribution";

describe("generatePartnerSlug", () => {
  it("produces a URL-safe lowercase slug with a random suffix", () => {
    const slug = generatePartnerSlug("Scott O'Reilly");
    expect(slug).toMatch(/^[a-z0-9-]+$/);
    expect(slug.length).toBeGreaterThan(2);
    expect(slug.length).toBeLessThanOrEqual(50);
    expect(slug).toContain("scott");
  });

  it("strips diacritics", () => {
    const slug = generatePartnerSlug("Renée Müller");
    expect(slug).toMatch(/^renee-muller-[a-z0-9]{4}$/);
  });

  it("falls back to 'partner' prefix when name has no alphanumerics", () => {
    const slug = generatePartnerSlug("???");
    expect(slug).toMatch(/^partner-[a-z0-9]{4}$/);
  });

  it("produces different suffixes on repeated calls", () => {
    const a = generatePartnerSlug("Test User");
    const b = generatePartnerSlug("Test User");
    expect(a).not.toBe(b);
  });

  it("truncates very long names to a reasonable slug length", () => {
    const name = "A".repeat(120);
    const slug = generatePartnerSlug(name);
    // base cleaned name capped at 40 chars + "-XXXX"
    expect(slug.length).toBeLessThanOrEqual(45);
  });
});

describe("extractReferralMetadataFromReq", () => {
  it("returns empty object when no req is provided", () => {
    expect(extractReferralMetadataFromReq(undefined)).toEqual({});
  });

  it("extracts bbp_ref_slug from express-style req.cookies", () => {
    const metadata = extractReferralMetadataFromReq({
      cookies: { bbp_ref_slug: "scott-oreilly-a3f9" },
    });
    expect(metadata).toEqual({ bbp_ref_slug: "scott-oreilly-a3f9" });
  });

  it("falls back to parsing the raw Cookie header", () => {
    const metadata = extractReferralMetadataFromReq({
      headers: { cookie: "_ga=GA1.2.123; bbp_ref_slug=jane-doe-b8c0; foo=bar" },
    });
    expect(metadata).toEqual({ bbp_ref_slug: "jane-doe-b8c0" });
  });

  it("falls back to body payload when no cookie/header is present", () => {
    const metadata = extractReferralMetadataFromReq({
      body: { bbpRefSlug: "from-body-slug" },
    });
    expect(metadata).toEqual({ bbp_ref_slug: "from-body-slug" });
  });

  it("caps overly long referral identifiers to 64 chars", () => {
    const long = "a".repeat(500);
    const metadata = extractReferralMetadataFromReq({
      headers: { cookie: `bbp_ref_slug=${long}` },
    });
    expect(metadata.bbp_ref_slug?.length).toBe(64);
  });

  it("decodes URL-encoded cookie values", () => {
    const metadata = extractReferralMetadataFromReq({
      headers: { cookie: "bbp_ref_slug=hello%20world" },
    });
    expect(metadata.bbp_ref_slug).toBe("hello world");
  });

  it("ignores legacy x-rewardful-referral header (Rewardful removed)", () => {
    const metadata = extractReferralMetadataFromReq({
      headers: { "x-rewardful-referral": "rw_abc123" },
    });
    expect(metadata).toEqual({});
    expect(metadata).not.toHaveProperty("referral");
  });
});
