/**
 * Locks the /tiktok-audience-revenue-engine page to the exact captions, scene
 * titles, deliverable list, and CTA wording from the TikTok video script
 * (Scott's paste #3 on 2026-05-30).
 *
 * If you change copy here, change the matching line in the video script and
 * vice-versa. The two must move together — that is the whole point of this
 * test.
 */

import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import path from "node:path";

const PAGE = readFileSync(
  path.join(__dirname, "../client/src/pages/TiktokAudienceRevenueEngine.tsx"),
  "utf-8",
);

describe("TikTok blowout page ↔ video script alignment", () => {
  it("hero eyebrow uses the Scene 1 caption", () => {
    expect(PAGE).toContain("Your Website May Be Losing Customers Right Now");
  });

  it("hero H1 is the Core Message verbatim", () => {
    expect(PAGE).toContain("Your Customers Are Not All the Same.");
    expect(PAGE).toContain(
      "Your Website Should Not Treat Them Like They Are.",
    );
  });

  it("section 2 uses the Scene 2 caption", () => {
    expect(PAGE).toContain("One Generic Homepage Cannot Sell to Every Customer");
  });

  it("section 3 uses the Scene 3 caption", () => {
    expect(PAGE).toContain("5 Core Pages + 5 Audience-Specific Sales Pages");
  });

  it("section 4 uses the Scene 5 caption", () => {
    expect(PAGE).toContain("Built to Generate Better Leads");
  });

  it("section 5 uses the Scene 4 caption", () => {
    expect(PAGE).toContain("The Right Message for the Right Customer");
  });

  it("final CTA section uses the Scene 7 close", () => {
    expect(PAGE).toContain("Stop Losing Customers. Tap the Link Now.");
  });

  it("primary CTA button matches limited-time wording — 'Claim My Limited Time Deal'", () => {
    expect(PAGE).toContain("Claim My Limited Time Deal");
  });

  it("primary CTA wording is used consistently in every CTA (one primary CTA throughout)", () => {
    const matches = PAGE.match(/Claim My Limited Time Deal/g) ?? [];
    expect(matches.length).toBeGreaterThanOrEqual(3);
  });

  it("does NOT use the older 'Claim My Website Deal' wording anymore", () => {
    expect(PAGE).not.toContain("Claim My Website Deal");
  });

  it("offer ends label appears in copy and references the shared constant", () => {
    // The 'Offer Ends:' label is rendered in JSX and the date comes from the
    // shared constant so it stays consistent everywhere on the page.
    const occurrences = PAGE.match(/Offer Ends:/g) ?? [];
    expect(occurrences.length).toBeGreaterThanOrEqual(2);
    expect(PAGE).toContain("CAMPAIGN_ENDS_AT_DISPLAY");
  });

  it("includes the 12-Month Managed Website Plan badge near the final CTA", () => {
    expect(PAGE).toContain("12-Month Managed Website Plan");
  });

  it("includes the Limited Time TikTok Blowout badge", () => {
    expect(PAGE).toMatch(/Limited Time TikTok Blowout/i);
  });

  it("no longer mentions the old '24-Hour' / 'Today Only' wording in user-facing copy", () => {
    // Strip block + line comments first; the doc-block at the top of the page is allowed
    // to mention '24-hour' / 'today only' historically.
    const codeWithoutComments = PAGE
      .replace(/\/\*[\s\S]*?\*\//g, "")
      .replace(/^\s*\/\/.*$/gm, "");
    expect(codeWithoutComments).not.toMatch(/24-?Hour/i);
    expect(codeWithoutComments).not.toMatch(/24 hours?/i);
    expect(codeWithoutComments).not.toMatch(/today only/i);
  });

  it("contains all 9 deliverables exactly as the video lists them", () => {
    const required = [
      "Website Audit",
      "Market Research",
      "Five Competitor Reviews",
      "Nine Audience Opportunities",
      "Five Targeted Sales Pages",
      "Lead Forms",
      "Analytics",
      "Hosting and SSL",
      "Monthly Support",
    ];
    for (const item of required) {
      expect(PAGE).toContain(`"${item}"`);
    }
  });

  it("no longer mentions the banned 'production slot' phrase", () => {
    // Paste #2 truthfulness rules: no fake limits / scarcity language.
    expect(PAGE).not.toMatch(/production slot/i);
  });

  it("does not advertise a chatbot in user-facing copy", () => {
    // Paste #2 explicitly excludes a chatbot from this offer. Code comments
    // are allowed (they document the exclusion); only JSX text is checked.
    const codeWithoutComments = PAGE
      // strip /* ... */ block comments
      .replace(/\/\*[\s\S]*?\*\//g, "")
      // strip // line comments
      .replace(/^\s*\/\/.*$/gm, "");
    expect(codeWithoutComments).not.toMatch(/chatbot/i);
  });
});

describe("Shared offer constants match the video script numbers", () => {
  it("constants line up with the video's regular and blowout prices", async () => {
    const mod = await import("../shared/tiktokBlowout");
    expect(mod.REGULAR_SETUP_USD).toBe(3_595);
    expect(mod.REGULAR_MONTHLY_USD).toBe(695);
    expect(mod.BLOWOUT_SETUP_USD).toBe(695);
    expect(mod.BLOWOUT_MONTHLY_USD).toBe(395);
    expect(mod.BLOWOUT_MONTHLY_BILL_CYCLES).toBe(12);
    expect(mod.SETUP_SAVINGS_USD).toBe(2_900);
    expect(mod.MONTHLY_SAVINGS_USD).toBe(300);
  });
});


// ─────────────────────────────────────────────────────────────────────────────
// App.tsx-level guards: nothing from the main BBP site may leak onto the
// TikTok funnel routes. Paste #4 rule: no chatbot, no other-page CTAs, no
// distractions.
// ─────────────────────────────────────────────────────────────────────────────

const APP_TSX = readFileSync(
  path.join(__dirname, "../client/src/App.tsx"),
  "utf-8",
);

describe("TikTok funnel route guards (App.tsx)", () => {
  it("declares the TikTok funnel route allow-list", () => {
    expect(APP_TSX).toMatch(/TIKTOK_FUNNEL_ROUTES/);
    expect(APP_TSX).toContain("/tiktok-audience-revenue-engine");
    expect(APP_TSX).toContain("/audience-revenue-engine-welcome");
  });

  it("ChatWidget (Alma AI / Scott / Avery) is suppressed on the TikTok funnel routes", () => {
    // The ChatWidget function must include an early-return for the funnel routes
    // BEFORE it renders any agent. We check that the guard call appears in the
    // ChatWidget body.
    const chatWidget = APP_TSX.split("function ChatWidget()")[1] ?? "";
    expect(chatWidget).toMatch(/isTiktokFunnelRoute/);
  });

  it("GlobalScanDrawer (Free AI Scan) is suppressed on the TikTok funnel routes", () => {
    const scanDrawer = APP_TSX.split("function GlobalScanDrawer()")[1] ?? "";
    expect(scanDrawer).toMatch(/isTiktokFunnelRoute/);
  });

  it("GlobalStickyCTABar (main BBP sticky bar) is suppressed on the TikTok funnel routes", () => {
    const stickyBar = APP_TSX.split("function GlobalStickyCTABar()")[1] ?? "";
    expect(stickyBar).toMatch(/isTiktokFunnelRoute/);
  });
});
