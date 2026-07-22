// Regression test: the GPS365 before/after case study must be present on the
// TikTok landing page, link to the live before site (gps365.us) and the live
// rebuild (gps365.ai), and reference both screenshot assets.
//
// This guards Scott's directive: "show the pages and sell this thing."
import { describe, it, expect } from "vitest";
import { readFileSync } from "node:fs";
import { join } from "node:path";

const PAGE = readFileSync(
  join(process.cwd(), "client/src/pages/TiktokAudienceRevenueEngine.tsx"),
  "utf8",
);

describe("TikTok landing — GPS365 before/after case study", () => {
  it("includes the case study section anchor", () => {
    expect(PAGE).toContain('id="gps365-case-study"');
  });

  it("links to the live before site at gps365.us", () => {
    expect(PAGE).toMatch(/href="https:\/\/www\.gps365\.us"/);
  });

  it("links to the live after site at gps365.ai", () => {
    expect(PAGE).toMatch(/href="https:\/\/gps365\.ai"/);
  });

  it("renders the before screenshot from the uploaded asset", () => {
    expect(PAGE).toContain("/manus-storage/gps365-before_96a39c28.jpg");
  });

  it("renders the after screenshot from the uploaded asset", () => {
    expect(PAGE).toContain("/manus-storage/gps365-after_7db15238.jpg");
  });

  it("uses the verified-by-Scott headline", () => {
    expect(PAGE).toMatch(/DO YOU KNOW WHERE YOUR PEOPLE ARE RIGHT NOW/);
  });

  it("links to the full transformations/gps365 detail page", () => {
    expect(PAGE).toContain("/transformations/gps365");
  });
});
