// ============================================================================
// server/caseStudies.test.ts — contract test for the @shared/caseStudies module
// ----------------------------------------------------------------------------
// These assertions encode the guarantees the index + detail pages depend on.
// If we ever break the shape, this test fires before users see a broken page.
// ============================================================================

import { describe, it, expect } from "vitest";
import {
  CASE_STUDIES,
  getCaseStudyBySlug,
  getPublishedCaseStudies,
} from "@shared/caseStudies";

describe("caseStudies module", () => {
  it("ships at least one case study", () => {
    expect(CASE_STUDIES.length).toBeGreaterThanOrEqual(1);
  });

  it("every case study has the required identity fields", () => {
    for (const c of CASE_STUDIES) {
      expect(c.slug, "slug").toMatch(/^[a-z0-9-]+$/);
      expect(c.client.length, `client for ${c.slug}`).toBeGreaterThan(0);
      expect(c.industry.length, `industry for ${c.slug}`).toBeGreaterThan(0);
      expect(c.tagline.length, `tagline for ${c.slug}`).toBeGreaterThan(0);
      expect(c.heroHeadline.length, `headline for ${c.slug}`).toBeGreaterThan(0);
    }
  });

  it("every case study has scoreboard, spots, results, and big picture", () => {
    for (const c of CASE_STUDIES) {
      expect(c.scoreboard.length, `scoreboard rows on ${c.slug}`).toBeGreaterThan(0);
      expect(c.spots.length, `spots on ${c.slug}`).toBeGreaterThan(0);
      expect(c.resultsGrid.length, `resultsGrid on ${c.slug}`).toBeGreaterThan(0);
      expect(c.bigPicture.strikethrough.length).toBeGreaterThan(0);
      expect(c.bigPicture.emphasis.length).toBeGreaterThan(0);

      for (const s of c.spots) {
        expect(s.number, "spot.number").toMatch(/^Spot \d{2}$/);
        expect(s.title.length).toBeGreaterThan(0);
        expect(s.diagnosis.length).toBeGreaterThan(0);
        expect(s.prescription.length).toBeGreaterThan(0);
      }
    }
  });

  it("getCaseStudyBySlug returns the matching record", () => {
    const im = getCaseStudyBySlug("im-testing-services");
    expect(im).toBeDefined();
    expect(im?.client).toContain("Intermountain");
  });

  it("getCaseStudyBySlug returns undefined for a missing slug", () => {
    expect(getCaseStudyBySlug("does-not-exist")).toBeUndefined();
  });

  it("getPublishedCaseStudies returns only published entries", () => {
    const all = getPublishedCaseStudies();
    expect(all.length).toBeGreaterThan(0);
    for (const c of all) expect(c.published).toBe(true);
  });

  it("im-testing-services has the seeded 10 spots", () => {
    const im = getCaseStudyBySlug("im-testing-services");
    expect(im?.spots.length).toBe(10);
    expect(im?.spots[0].number).toBe("Spot 01");
    expect(im?.spots[9].number).toBe("Spot 10");
  });

  it("slugs are unique across the catalog", () => {
    const slugs = CASE_STUDIES.map((c) => c.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
  });
});
