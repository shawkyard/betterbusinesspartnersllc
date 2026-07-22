/**
 * Conversion Funnel guardrails.
 *
 * Goal: lock down the new high-conversion funnel introduced for the 5-sales/day
 * push so future edits can't accidentally regress the four critical pieces:
 *
 *   1. ROI calculator math (pure helper in client/src/components/ROICalculator.tsx)
 *   2. /start, /roi-calculator, /how-it-works, /why-audience-pages routes registered
 *   3. Homepage contract: must point at /start as the primary CTA and embed ROICalculator
 *   4. Stripe sale checkout still wired to the same packageId values the /start page uses
 */
import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { computeRoiScenarios } from "../client/src/components/ROICalculator";

const CLIENT = "/home/ubuntu/hawktech-ai/client/src";

function read(rel: string) {
  return readFileSync(`${CLIENT}/${rel}`, "utf8");
}

describe("Conversion Funnel — ROI math", () => {
  it("computes current monthly revenue as visitors × rate × AOV", () => {
    const { current } = computeRoiScenarios({
      monthlyVisitors: 1000,
      averageOrderValue: 500,
      currentConversionRate: 2,
    });
    // 1000 × 0.02 × 500 = 10,000 / month
    expect(Math.round(current.monthlyRevenue)).toBe(10_000);
    expect(Math.round(current.annualRevenue)).toBe(120_000);
  });

  it("only returns scenarios with target rate above the current rate", () => {
    const { scenarios } = computeRoiScenarios({
      monthlyVisitors: 1000,
      averageOrderValue: 500,
      currentConversionRate: 4, // above Good(3%), below Better(5%) and Best(8%)
    });
    expect(scenarios.map((s) => s.label)).toEqual(["Better", "Best"]);
  });

  it("computes lift correctly between current and target conversion", () => {
    const { scenarios } = computeRoiScenarios({
      monthlyVisitors: 1000,
      averageOrderValue: 500,
      currentConversionRate: 2,
    });
    const better = scenarios.find((s) => s.label === "Better")!;
    // current revenue 10k/mo, at 5% it's 25k/mo, lift = 15k/mo, annual = 180k
    expect(Math.round(better.monthlyLift)).toBe(15_000);
    expect(Math.round(better.annualLift)).toBe(180_000);
  });

  it("computes payoff in months using the $495 setup fee", () => {
    const { scenarios } = computeRoiScenarios({
      monthlyVisitors: 1000,
      averageOrderValue: 500,
      currentConversionRate: 2,
    });
    const better = scenarios.find((s) => s.label === "Better")!;
    // 495 / 15000 ≈ 0.033 months — should be < 1
    expect(better.payoffMonths).toBeLessThan(1);
    expect(better.payoffMonths).toBeGreaterThan(0);
  });

  it("handles zero traffic without throwing or NaN", () => {
    const { current, scenarios } = computeRoiScenarios({
      monthlyVisitors: 0,
      averageOrderValue: 500,
      currentConversionRate: 2,
    });
    expect(current.monthlyRevenue).toBe(0);
    for (const s of scenarios) {
      expect(s.monthlyLift).toBe(0);
      expect(Number.isFinite(s.payoffMonths)).toBe(false); // Infinity is expected
    }
  });

  it("returns an empty scenario list when already at or above 8%", () => {
    const { scenarios } = computeRoiScenarios({
      monthlyVisitors: 1000,
      averageOrderValue: 500,
      currentConversionRate: 8,
    });
    expect(scenarios).toEqual([]);
  });
});

describe("Conversion Funnel — routes are registered in App.tsx", () => {
  const app = read("App.tsx");

  it.each([
    ["/start", "Start"],
    ["/roi-calculator", "RoiCalculatorPage"],
    ["/how-it-works", "HowItWorks"],
    ["/why-audience-pages", "WhyAudiencePages"],
  ])("registers route %s -> %s", (path, component) => {
    expect(app).toContain(`path="${path}"`);
    expect(app).toContain(`component={${component}}`);
  });
});

describe("Conversion Funnel — Homepage contract (offer-first)", () => {
  const home = read("pages/Home.tsx");

  it("plasters the $495 / $495 / 20-page offer in the hero", () => {
    // The new May 2026 contract is $495 to start + $495/mo for 20 pages.
    expect(home).toMatch(/\$495/);
    expect(home).toMatch(/20 pages/i);
  });

  it("primary CTA points at the free ICP audit (the new top-of-funnel)", () => {
    // ICP audit is the lead magnet; $495 site is the secondary CTA.
    expect(home).toMatch(/Get the Free ICP Audit/i);
    // The audit button must open the global ScanDrawer so it shares the
    // same proven flow as the rest of the site (sticky bar, navbar).
    expect(home).toMatch(/openScan\(\)/);
    expect(home).toMatch(/from "@\/contexts\/ScanContext"/);
  });

  it("secondary CTA is the $495 site path that anchors to the pick-list", () => {
    expect(home).toMatch(/Or start my \$495 site/i);
    expect(home).toContain('href="#pick-list"');
  });

  it("renders the interactive 20-page PagePickList component", () => {
    expect(home).toContain("import PagePickList");
    expect(home).toContain("<PagePickList");
  });

  it("highlights the 10 sales pages + 10 standard pages breakdown", () => {
    expect(home).toMatch(/10 audience-targeted sales pages/i);
    expect(home).toMatch(/10 standard pages/i);
  });

  it("keeps the homepage single-purpose (no ROI calculator embed, no referral block, no industry-funnel grid)", () => {
    // These were intentionally moved off the homepage during the overhaul.
    expect(home).not.toContain("<ROICalculator");
    expect(home).not.toContain("Referral Partner Program");
    expect(home).not.toMatch(/SHOWCASE_EXAMPLES/);
  });

  it("is shorter than the old marketing-heavy version (< 1300 lines)", () => {
    const lines = home.split("\n").length;
    expect(lines).toBeLessThan(1300);
  });

  it("alternates pure-black (#000) and pure-white (#fff) sections (no brown / no hazy gradients)", () => {
    // The new design discipline: only true black and true white as section backgrounds.
    expect(home).toContain('"#000000"');
    expect(home).toContain('"#ffffff"');
    // No more dark-brown/hazy backgrounds like #080810 or #0d0d1f.
    expect(home).not.toMatch(/#080810/);
    expect(home).not.toMatch(/#0d0d1f/);
  });
});

describe("Conversion Funnel — /start checkout wiring", () => {
  const start = read("pages/Start.tsx");

  it("uses the existing createSaleCheckout tRPC mutation", () => {
    expect(start).toContain("trpc.stripe.createSaleCheckout.useMutation");
  });

  it("sells the single standard-sale package (one offer, one price)", () => {
    expect(start).toContain('"standard-sale"');
    // Simplification: premium-sale tier was pulled from the front-of-site flow.
    expect(start).not.toContain('"premium-sale"');
  });

  it("passes a customer email to Stripe so receipts and webhooks attribute correctly", () => {
    expect(start).toContain("customerEmail: email");
  });
});

describe("Conversion Funnel — Navbar links to the new funnel pages", () => {
  const navbar = read("components/Navbar.tsx");

  it("exposes How It Works and the Get Started CTA at minimum", () => {
    expect(navbar).toContain("'/how-it-works'");
    expect(navbar).toContain("'/start'");
  });
});


describe("Conversion Funnel — Sales Page Formula anatomy graphics", () => {
  const home = readFileSync(`${CLIENT}/pages/Home.tsx`, "utf8");

  it("renders the Sales Page Formula section up top with the right eyebrow + headline", () => {
    expect(home).toContain("The Sales Page Formula");
    expect(home).toMatch(/Why our pages convert/i);
  });

  it("includes both restored CloudFront graphics (page-anatomy + automation-flow)", () => {
    expect(home).toContain("graphic-website-showcase-8aYZ9pPd6vi8vBG2JMmoFL.webp");
    expect(home).toContain("graphic-automation-flow-ZDpo6brDBB3tgQsKCKoMMk.webp");
  });

  it("ships the graphics with lazy loading so they don't block first paint", () => {
    expect(home).toContain('loading="lazy"');
  });

  it("breaks down the 8-part page anatomy underneath the graphics", () => {
    expect(home).toMatch(/Bold promise headline/);
    expect(home).toMatch(/Audience-matched subhead/);
    expect(home).toMatch(/Risk-reversal close/);
  });
});


// ─── Alma Rebrand Guardrails ─────────────────────────────────────────────────
// After the May 2026 rebrand, "Scott" / "Scott Hawkyard" should never appear as
// the founder voice in user-facing source. The single contact email for the
// founder voice is alma@roimodeling.com. The phone (279) 321-2965 is unchanged.
import { readdirSync, statSync } from "node:fs";
import { join } from "node:path";

const PROJECT_ROOT = "/home/ubuntu/hawktech-ai";

function walk(dir: string, out: string[] = []): string[] {
  for (const name of readdirSync(dir)) {
    if (name === "node_modules" || name.startsWith(".")) continue;
    const full = join(dir, name);
    const st = statSync(full);
    if (st.isDirectory()) walk(full, out);
    else if (full.endsWith(".tsx") || full.endsWith(".ts")) out.push(full);
  }
  return out;
}

describe("Alma Rebrand — site-wide", () => {
  const sources = [
    ...walk(`${PROJECT_ROOT}/client/src`),
    ...walk(`${PROJECT_ROOT}/server`),
  ].filter(p => !p.endsWith(".test.ts"));

  it("homepage testimonial uses Alma (not Scott) for the 'picks up the phone' quote", () => {
    const home = readFileSync(`${CLIENT}/pages/Home.tsx`, "utf8");
    expect(home).toContain("Alma actually picks up the phone");
    expect(home).not.toMatch(/Scott actually picks up the phone/);
  });

  it("no production source still references the old founder name 'Scott' as a standalone word", () => {
    const offenders: string[] = [];
    for (const f of sources) {
      const txt = readFileSync(f, "utf8");
      // Allow ScottAgent / ScottChat component identifiers — they're file/symbol names.
      const stripped = txt.replace(/Scott(Agent|Chat)/g, "");
      if (/\bScott\b/.test(stripped)) offenders.push(f.replace(PROJECT_ROOT + "/", ""));
    }
    expect(offenders).toEqual([]);
  });

  it("no production source uses the old @betterbusinesspartnersllc.com brand emails", () => {
    const old = /(sales|info|hello|invest|scott)@betterbusinesspartnersllc\.com/;
    const offenders = sources.filter(f => old.test(readFileSync(f, "utf8")));
    expect(offenders.map(f => f.replace(PROJECT_ROOT + "/", ""))).toEqual([]);
  });

  it("the canonical Alma contact email appears in at least the homepage footer + contact page", () => {
    const footer = readFileSync(`${CLIENT}/components/Footer.tsx`, "utf8");
    const contact = readFileSync(`${CLIENT}/pages/Contact.tsx`, "utf8");
    expect(footer + contact).toContain("alma@roimodeling.com");
  });

  it("the preferred phone number (279) 321-2965 is still prominent on the homepage", () => {
    const home = readFileSync(`${CLIENT}/pages/Home.tsx`, "utf8");
    expect(home).toMatch(/\(279\)\s*321.{1,3}2965/);
  });
});
