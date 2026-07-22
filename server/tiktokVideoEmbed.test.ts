/**
 * Locks in the fact that /tiktok-audience-revenue-engine actually embeds the
 * final TikTok ad MP4 (and a poster image), not a placeholder card. If anyone
 * removes the <video> tag, swaps in another stub, or breaks the asset path,
 * this test fails before the page ships to TikTok again.
 */

import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import path from "node:path";

const PAGE = readFileSync(
  path.join(__dirname, "../client/src/pages/TiktokAudienceRevenueEngine.tsx"),
  "utf-8",
);

describe("TikTok landing page — video embed", () => {
  it("renders an actual <video> element (not a placeholder div)", () => {
    expect(PAGE).toMatch(/<video\b/);
  });

  it("references the final TikTok ad MP4 in /manus-storage/", () => {
    expect(PAGE).toMatch(
      /\/manus-storage\/tiktok-ad-final_[a-z0-9]+\.mp4/,
    );
  });

  it("uses a poster image so the video has a thumbnail before it loads", () => {
    expect(PAGE).toMatch(
      /poster="\/manus-storage\/tiktok-ad-thumbnail_[a-z0-9]+\.png"/,
    );
  });

  it("auto-plays muted inline (TikTok-style behavior on mobile)", () => {
    // We don't lock the exact attribute spelling, just the four behaviors.
    expect(PAGE).toMatch(/<video[\s\S]*?autoPlay[\s\S]*?<\/?/);
    expect(PAGE).toMatch(/<video[\s\S]*?muted[\s\S]*?<\/?/);
    expect(PAGE).toMatch(/<video[\s\S]*?playsInline[\s\S]*?<\/?/);
    expect(PAGE).toMatch(/<video[\s\S]*?controls[\s\S]*?<\/?/);
  });

  it("no longer says 'TikTok video placeholder' anywhere on the page", () => {
    expect(PAGE).not.toMatch(/TikTok video placeholder/i);
    expect(PAGE).not.toMatch(/Upload the final vertical video/i);
  });
});
