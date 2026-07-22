/**
 * Conversion contract tests for the homepage referral block + /pricing
 * comparison strip + sub-page cleanup. These guard the May 2026 rebuild so
 * the $495 + $495/mo contract and the new ICP-audit lead magnet stay locked in.
 */
import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import path from "node:path";

const ROOT = path.resolve(__dirname, "..");

function read(rel: string): string {
  return readFileSync(path.join(ROOT, rel), "utf-8");
}

describe("homepage referral block (now moved off the homepage)", () => {
  // Per the May 2026 overhaul, the homepage is single-purpose: the $495 / $495 /
  // 20-page offer + pick-list. The referral program lives on /partners/apply +
  // /partners. The homepage may LINK to it via Navbar/Footer but no longer
  // embeds the dense referral block that diluted the buying intent.
  const home = read("client/src/pages/Home.tsx");
  const partnersApply = read("client/src/pages/PartnersApply.tsx");

  it("homepage does NOT embed the referral block (it lives on /partners/apply now)", () => {
    expect(home).not.toMatch(/Referral Partner Program/);
  });

  it("/partners/apply page still carries the referral program copy", () => {
    expect(partnersApply).toMatch(/partner/i);
  });

  it("homepage testimonial uses Marcus T. as the customer voice (not partner voice)", () => {
    // Marcus T. is now a CUSTOMER testimonial on the homepage (roofer who saw 2x leads),
    // not a partner-earnings example.
    expect(home).toMatch(/Marcus T\./);
  });
});

describe("/pricing page", () => {
  const pricing = read("client/src/pages/Pricing.tsx");

  it("shows the one-offer pricing ($495 to start + $495/month)", () => {
    // After the May 2026 rebuild, both the to-start and recurring price are $495.
    expect(pricing).toMatch(/\$495/);
    // Drops legacy $695/$395 explicitly.
    expect(pricing).not.toMatch(/\$695/);
    expect(pricing).not.toMatch(/\$395/);
  });

  it("does NOT advertise the old multi-tier prices on /pricing", () => {
    expect(pricing).not.toMatch(/\$1995/);
    expect(pricing).not.toMatch(/\$3995/);
    expect(pricing).not.toMatch(/\$7995/);
  });

  it("includes the agency comparison strip with all three columns", () => {
    expect(pricing).toMatch(/Typical Agency/);
    expect(pricing).toMatch(/Freelancer on Fiverr/);
    expect(pricing).toMatch(/Better Business Partners/);
  });

  it("renders the comparison heading", () => {
    expect(pricing).toMatch(/You can spend \$10,000\+ on an agency/);
  });
});

describe("inside-page CTA cleanup", () => {
  it("IndustryPage final CTA routes to /start", () => {
    const file = read("client/src/components/IndustryPage.tsx");
    // The big closing CTA should send people to /start, not /pricing
    expect(file).toMatch(/href="\/start"/);
    // After May 2026 the CTA reads "Get Started — $495 to Start" or similar; just
    // ensure the new $495 price is the one that's surfaced.
    expect(file).toMatch(/\$495/);
  });

  it("DIYWebsiteBuilder pricing card shows the new prices", () => {
    const file = read("client/src/pages/DIYWebsiteBuilder.tsx");
    expect(file).toMatch(/\$495/);
    // Drops the legacy $695 + $395 framing entirely.
    expect(file).not.toMatch(/Starting at \$695/);
    expect(file).not.toMatch(/\+\$395/);
  });

  it("Contact page surfaces a skip-the-form bar pointing to /start", () => {
    const file = read("client/src/pages/Contact.tsx");
    expect(file).toMatch(/\/start/);
  });
});
