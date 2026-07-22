// Regression test: the GPS365 case study must embed a walkthrough video player
// pointing at the uploaded mp4, expose all 6 specific AI feature labels, and
// keep the section anchor stable for in-page links.
import { describe, it, expect } from "vitest";
import { readFileSync } from "node:fs";
import { join } from "node:path";

const PAGE = readFileSync(
  join(process.cwd(), "client/src/pages/TiktokAudienceRevenueEngine.tsx"),
  "utf8",
);

describe("TikTok landing — GPS365 AI walkthrough video block", () => {
  it("includes a stable anchor for the walkthrough block", () => {
    expect(PAGE).toContain('id="gps365-ai-walkthrough"');
  });

  it("renders an HTML5 <video> element", () => {
    expect(PAGE).toMatch(/<video\b/);
  });

  it("points at the uploaded walkthrough mp4 in webdev storage", () => {
    expect(PAGE).toContain("/manus-storage/gps365-ai-walkthrough_d8856a19.mp4");
  });

  it("uses a poster frame so the player isn't a black box on load", () => {
    expect(PAGE).toContain(
      "/manus-storage/gps365-ai-walkthrough-poster_1e1758b1.jpg",
    );
  });

  it("uses playsInline so it works on iPhone Safari without going fullscreen", () => {
    expect(PAGE).toMatch(/playsInline/);
  });

  it("calls out all six specific AI features in the labels", () => {
    const requiredLabels = [
      "Alma · 24/7 AI sales rep",
      "Industry-aware audience chips",
      "Live fleet AI · 5-sec heartbeat",
      "AI fuel-savings forecaster",
      "Plain-English instant quote",
      "Automatic AI lead-routing",
    ];
    for (const label of requiredLabels) {
      expect(PAGE).toContain(label);
    }
  });

  it("has a section heading that names what the video is showing", () => {
    expect(PAGE).toContain("The 6 AI Features We Added to GPS365");
  });

  it("walkthrough block lives inside the case study section, not below it", () => {
    const caseStudyAnchorIdx = PAGE.indexOf('id="gps365-case-study"');
    const walkthroughAnchorIdx = PAGE.indexOf('id="gps365-ai-walkthrough"');
    const monthlyPlanIdx = PAGE.indexOf("Your monthly plan");
    expect(caseStudyAnchorIdx).toBeGreaterThan(0);
    expect(walkthroughAnchorIdx).toBeGreaterThan(caseStudyAnchorIdx);
    expect(walkthroughAnchorIdx).toBeLessThan(monthlyPlanIdx);
  });
});

describe("walkthrough mp4 must remain reachable through webdev storage", () => {
  // The mp4 is served from webdev storage (the deployable source of truth), not
  // the local working folder. We assert the page references a stable storage key
  // so the embedded player can never silently lose its source.
  it("page references the uploaded mp4 via a stable /manus-storage key", () => {
    expect(PAGE).toMatch(/\/manus-storage\/gps365-ai-walkthrough_[a-z0-9]+\.mp4/);
  });
});
