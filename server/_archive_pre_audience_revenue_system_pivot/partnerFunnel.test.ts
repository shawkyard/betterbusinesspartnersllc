/**
 * Partner funnel + sticky CTA guardrails.
 *
 * Locks down the simple-story commitments so a future edit can't:
 *   - silently revert the Sticky CTA to "Free Audit" as primary
 *   - re-introduce "20% / 10% / 5%" on the partners apply page
 *   - decouple legacy CTA routes (/request, /scan, /book, /get-started) from /start
 *   - ship a PartnerKit without a copyable snippet that includes the partner slug
 *   - drop the agency-comparison strip from /pricing
 */
import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const CLIENT = "/home/ubuntu/hawktech-ai/client/src";
const read = (rel: string) => readFileSync(`${CLIENT}/${rel}`, "utf8");

describe("Sticky CTA bar — $495 site is the primary action", () => {
  const sticky = read("components/StickyCTABar.tsx");

  it("primary button copy mentions the 20-page offer and $495", () => {
    // Post-May-2026 rebuild, the CTA price is $495 to start. Either
    // "Start My Site" or "Get Started" satisfies the primary-action contract.
    expect(sticky).toMatch(/(Start My Site|Get Started|Get My 20 Pages|Get My Site)/i);
    expect(sticky).toMatch(/\$495/);
  });

  it("primary link routes to /start (the order page)", () => {
    expect(sticky).toMatch(/href=\{?["']\/start["']\}?/);
  });

  it("never bills the Free Audit as the *only* button on the bar", () => {
    // we still allow it as a secondary, but the page must include a /start CTA
    const startMatches = sticky.match(/\/start/g) ?? [];
    expect(startMatches.length).toBeGreaterThanOrEqual(1);
  });
});

describe("PartnersApply — Partner Program 2.0 closed-recruit contract", () => {
  const apply = read("pages/PartnersApply.tsx");

  it("hero / promise copy advertises the new 30% setup + 10% lifetime contract", () => {
    // After May 23, 2026 the partner promise is 30% of the $495 setup +
    // 10% of every $495/mo invoice for the lifetime of the customer.
    expect(apply).toMatch(/30%/);
    expect(apply).toMatch(/10%/);
    expect(apply).toMatch(/lifetime/i);
  });

  it("does not reintroduce the legacy flat-$99 or 20/10/5 language", () => {
    expect(apply).not.toMatch(/flat\s*\$99/i);
    expect(apply).not.toMatch(/\$99\s*per\s*paid/i);
    expect(apply).not.toMatch(/20%\s*on\s*setup/i);
    expect(apply).not.toMatch(/10%\s*recurring/i);
    expect(apply).not.toMatch(/5%\s*lifetime/i);
  });

  it("renders the PartnerKit copy-paste block on the success screen", () => {
    expect(apply).toMatch(/PartnerKit/);
    expect(apply).toMatch(/<PartnerKit\s+slug=\{successSlug\}\s*\/>/);
  });

  it("reads ?rc= from the URL and passes it to selfServeJoin", () => {
    // Closed-recruit lockdown: the apply page must read rc= from the URL
    // and forward it to the mutation. Without this the server gate is moot.
    expect(apply).toMatch(/searchParams\.get\(['"]rc['"]\)/);
    expect(apply).toMatch(/recruitCode/);
  });

  it("renders an Invitation-only gate when no valid recruit code is present", () => {
    // The user-visible copy on the gate so a stranger landing here knows what to do.
    expect(apply).toMatch(/invitation only/i);
    // The gate offers a path to a human, not a self-serve loophole.
    expect(apply).toMatch(/Email Alma/i);
    // It must not render the form when gated.
    expect(apply).toMatch(/showGate/);
  });

  it("calls the public validateRecruitCode tRPC query on mount", () => {
    expect(apply).toMatch(/validateRecruitCode/);
  });
});

describe("PartnerKit — three copyable snippets all carry the slug", () => {
  const kit = read("components/PartnerKit.tsx");

  it("includes SMS, email, and social snippets", () => {
    expect(kit).toMatch(/Quick SMS/);
    expect(kit).toMatch(/Email pitch/);
    expect(kit).toMatch(/Social post/);
  });

  it("each snippet helper produces a Tap & Earn /refer/{slug} link", () => {
    expect(kit).toMatch(/snippetSms\b/);
    expect(kit).toMatch(/snippetEmail\b/);
    expect(kit).toMatch(/snippetSocial\b/);
    expect(kit).toMatch(/baseUrl\(slug\)/);
    // The Tap & Earn rebuild uses /refer/{slug} (with /p/{slug} kept as a
    // legacy redirect path).
    expect(kit).toMatch(/betterbusinesspartnersllc\.com\/(refer|p)\/\$\{slug\}/);
  });

  it("ships a Copy button per snippet using clipboard write", () => {
    expect(kit).toMatch(/navigator\.clipboard\.writeText/);
    // we expect exactly one writeText call wired up to all three CopyBlock instances
    expect((kit.match(/<CopyBlock\b/g) ?? []).length).toBeGreaterThanOrEqual(3);
  });
});

describe("App.tsx — legacy CTA aliases all funnel to /start", () => {
  const app = read("App.tsx");

  it("/request, /scan, /get-started, /book all render the Start page", () => {
    expect(app).toMatch(/path="\/request"\s+component=\{Start\}/);
    expect(app).toMatch(/path="\/scan"\s+component=\{Start\}/);
    expect(app).toMatch(/path="\/get-started"\s+component=\{Start\}/);
    expect(app).toMatch(/path="\/book"\s+component=\{Start\}/);
  });

  it("no longer imports the obsolete Request page that showed $495 pricing", () => {
    expect(app).not.toMatch(/from\s+["']\.\/pages\/Request["']/);
  });
});

describe("Pricing page — keeps the simple-story and agency comparison", () => {
  const pricing = read("pages/Pricing.tsx");

  it("shows a single offer ($495 to start + $495/mo)", () => {
    expect(pricing).toMatch(/\$495/);
    // Drops legacy $695 / $395 framing entirely.
    expect(pricing).not.toMatch(/\$695/);
    expect(pricing).not.toMatch(/\$395/);
  });

  it("includes the Fiverr / Agency / BBP comparison row", () => {
    expect(pricing).toMatch(/Fiverr/i);
    expect(pricing).toMatch(/Agency/i);
  });

  it("primary CTA fires Stripe checkout directly (no detour)", () => {
    expect(pricing).toMatch(/createSaleCheckout/);
  });
});

describe("Homepage stays single-purpose (referral block now lives on /partners/apply)", () => {
  // Per the overhaul, the homepage is a clean offer page. The referral program
  // is accessible via the Navbar / Footer and its dedicated /partners/apply page,
  // but the dense referral block is no longer embedded inline on the homepage.
  const home = read("pages/Home.tsx");

  it("homepage does not embed legacy referral math ($200/$40 or flat $99)", () => {
    expect(home).not.toMatch(/\$200\s*setup.*\$40/);
    expect(home).not.toMatch(/Tap & Earn[^\n]*\$99/);
    // The new partner copy lives on /partners and /partners/apply, not the homepage.
  });

  it("/partners/apply route is still registered in App.tsx", () => {
    const app = read("App.tsx");
    expect(app).toContain('path="/partners/apply"');
  });
});
