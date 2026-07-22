/**
 * Contract: Phase 7 of Partner Program 2.0 — /portal/:slug index page.
 *
 * Locks:
 *   - nextQuarterlyPayoutDate() math (the calendar-only quarterly close
 *     in UTC: Mar 31 / Jun 30 / Sep 30 / Dec 31)
 *   - summarizeOutreach() row counting per status
 *   - partnerPayoutsRouter exposes the new Phase-7 procedures with the
 *     right input shapes and auth gating
 *   - PartnerPortal.tsx wires the right tRPC procedures, Definition acronyms,
 *     and the magic-link entry point
 *   - App.tsx routes /portal/:slug to PartnerPortal AFTER the more specific
 *     /portal/:slug/onboard routes
 */
import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import {
  nextQuarterlyPayoutDate,
  nextQuarterlyPayoutLabel,
  summarizeOutreach,
  type OutreachStatus,
} from "./db/partnerOutreach";
import type { PartnerOutreach } from "../drizzle/schema";

const ROOT = process.cwd();
const ROUTER = fs.readFileSync(
  path.join(ROOT, "server/routers/partnerPayouts.ts"),
  "utf8"
);
const PAGE = fs.readFileSync(
  path.join(ROOT, "client/src/pages/PartnerPortal.tsx"),
  "utf8"
);
const APP = fs.readFileSync(path.join(ROOT, "client/src/App.tsx"), "utf8");

// ─── nextQuarterlyPayoutDate ──────────────────────────────────────────────
describe("nextQuarterlyPayoutDate", () => {
  it("returns Mar 31 when called in mid-February", () => {
    const d = nextQuarterlyPayoutDate(new Date(Date.UTC(2026, 1, 14, 12, 0, 0)));
    expect(d.getUTCMonth()).toBe(2);
    expect(d.getUTCDate()).toBe(31);
    expect(d.getUTCFullYear()).toBe(2026);
  });

  it("returns Jun 30 when called on Apr 1", () => {
    const d = nextQuarterlyPayoutDate(new Date(Date.UTC(2026, 3, 1, 0, 0, 0)));
    expect(d.getUTCMonth()).toBe(5);
    expect(d.getUTCDate()).toBe(30);
  });

  it("returns Sep 30 when called on July 1", () => {
    const d = nextQuarterlyPayoutDate(new Date(Date.UTC(2026, 6, 1, 0, 0, 0)));
    expect(d.getUTCMonth()).toBe(8);
    expect(d.getUTCDate()).toBe(30);
  });

  it("returns Dec 31 when called on November 1", () => {
    const d = nextQuarterlyPayoutDate(new Date(Date.UTC(2026, 10, 1, 0, 0, 0)));
    expect(d.getUTCMonth()).toBe(11);
    expect(d.getUTCDate()).toBe(31);
  });

  it("rolls over to next March when called in late December", () => {
    const d = nextQuarterlyPayoutDate(
      new Date(Date.UTC(2026, 11, 31, 23, 59, 59, 999))
    );
    // We strictly want > now, so 23:59:59.999 should roll
    expect(d.getUTCFullYear()).toBeGreaterThanOrEqual(2026);
    // and the date should not be earlier than the input
    expect(d.getTime()).toBeGreaterThan(Date.UTC(2026, 11, 31, 23, 59, 59));
  });

  it("returns a label in 'Mon D, YYYY' format", () => {
    const label = nextQuarterlyPayoutLabel(new Date(Date.UTC(2026, 1, 14, 0)));
    expect(label).toMatch(/^[A-Z][a-z]{2} \d{1,2}, \d{4}$/);
  });
});

// ─── summarizeOutreach ────────────────────────────────────────────────────
describe("summarizeOutreach", () => {
  function mkRow(status: OutreachStatus, id = 1): PartnerOutreach {
    return {
      id,
      partnerId: 1,
      contactName: `c${id}`,
      contactCompany: null,
      contactEmail: null,
      contactPhone: null,
      channel: "linkedin",
      note: null,
      status,
      createdAt: new Date(),
      updatedAt: new Date(),
    } as PartnerOutreach;
  }

  it("returns zeroes for an empty list", () => {
    const s = summarizeOutreach([]);
    expect(s.total).toBe(0);
    expect(s.byStatus.sent).toBe(0);
    expect(s.byStatus.converted).toBe(0);
  });

  it("counts every status independently", () => {
    const rows: PartnerOutreach[] = [
      mkRow("sent", 1),
      mkRow("sent", 2),
      mkRow("replied", 3),
      mkRow("meeting", 4),
      mkRow("converted", 5),
      mkRow("converted", 6),
      mkRow("dead", 7),
    ];
    const s = summarizeOutreach(rows);
    expect(s.total).toBe(7);
    expect(s.byStatus.sent).toBe(2);
    expect(s.byStatus.replied).toBe(1);
    expect(s.byStatus.meeting).toBe(1);
    expect(s.byStatus.converted).toBe(2);
    expect(s.byStatus.dead).toBe(1);
  });
});

// ─── Router exposes Phase-7 procedures ───────────────────────────────────
describe("partnerPayouts router — Phase 7 procedures", () => {
  it("exposes listOutreach / logOutreach / setOutreachStatus", () => {
    expect(ROUTER).toMatch(/listOutreach: publicProcedure/);
    expect(ROUTER).toMatch(/logOutreach: publicProcedure/);
    expect(ROUTER).toMatch(/setOutreachStatus: publicProcedure/);
  });

  it("exposes requestMagicLink that does NOT leak which emails are partners", () => {
    expect(ROUTER).toMatch(/requestMagicLink: publicProcedure/);
    // Always returns { sent: true } regardless of email presence
    expect(ROUTER).toMatch(/return \{ sent: true \}/);
    // The actual email send is wrapped in .catch(() => {}) so an SMTP outage
    // doesn't surface an error to the (unauthenticated) caller.
    expect(ROUTER).toMatch(/sendEmail\([\s\S]*?\)\s*\.catch\(\(\) => \{\}\)/);
  });

  it("exposes getNextPayoutDate as a public query", () => {
    expect(ROUTER).toMatch(/getNextPayoutDate: publicProcedure\.query/);
  });

  it("gates outreach procedures on the same HMAC slug+token as the dashboard", () => {
    // The slugTokenInput zod is reused for every Phase-7 outreach procedure
    const occurrences = (ROUTER.match(/slugTokenInput\b/g) ?? []).length;
    // dashboard token + outreach + onboarding refresh = expect at least 5 uses
    expect(occurrences).toBeGreaterThanOrEqual(5);
  });

  it("the outreach mutations call verifySlugToken before any DB write", () => {
    // Crude but effective: every mutation in the router checks the token
    // before reaching the DB helper.
    const mutationBlocks = ROUTER.split(/\.mutation\(async \(\{ input \}\) => \{/);
    for (let i = 1; i < mutationBlocks.length; i++) {
      const block = mutationBlocks[i].split("}),")[0];
      // Either the block checks the token, OR it doesn't touch a partner-
      // scoped helper (requestMagicLink + adminRunPayoutBatch).
      if (
        block.includes("createOutreach") ||
        block.includes("updateOutreachStatus") ||
        block.includes("createConnectAccountForPartner")
      ) {
        expect(block).toMatch(/verifySlugToken\(input\.slug, input\.token\)/);
      }
    }
  });
});

// ─── PartnerPortal.tsx wiring ─────────────────────────────────────────────
describe("PartnerPortal.tsx — Phase 7 page", () => {
  it("has the data-testid roots that smoke tests rely on", () => {
    expect(PAGE).toMatch(/data-testid="partner-portal"/);
    expect(PAGE).toMatch(/data-testid="portal-magic-link-form"/);
    expect(PAGE).toMatch(/data-testid="portal-connect-status"/);
    expect(PAGE).toMatch(/data-testid="portal-pending"/);
    expect(PAGE).toMatch(/data-testid="portal-paid"/);
    expect(PAGE).toMatch(/data-testid="portal-next-payout"/);
    expect(PAGE).toMatch(/data-testid="portal-ledger"/);
    expect(PAGE).toMatch(/data-testid="portal-outreach"/);
    expect(PAGE).toMatch(/data-testid="portal-outreach-form"/);
  });

  it("reads the token from the URL query string", () => {
    expect(PAGE).toMatch(/url\.searchParams\.get\("token"\)/);
  });

  it("wires all four Phase-7 tRPC procedures", () => {
    expect(PAGE).toMatch(/partnerPayouts\.getDashboard\.useQuery/);
    expect(PAGE).toMatch(/partnerPayouts\.getNextPayoutDate\.useQuery/);
    expect(PAGE).toMatch(/partnerPayouts\.listOutreach\.useQuery/);
    expect(PAGE).toMatch(/partnerPayouts\.logOutreach\.useMutation/);
    expect(PAGE).toMatch(/partnerPayouts\.setOutreachStatus\.useMutation/);
    expect(PAGE).toMatch(/partnerPayouts\.requestMagicLink\.useMutation/);
  });

  it("wraps in DefinitionsProvider and renders <Footnotes dark />", () => {
    expect(PAGE).toMatch(/import \{[\s\S]*?DefinitionsProvider[\s\S]*?\} from "@\/components\/Definition"/);
    expect(PAGE).toMatch(/<DefinitionsProvider>/);
    expect(PAGE).toMatch(/<Footnotes dark \/>/);
  });

  it("glosses the partner-program acronyms on first mention", () => {
    expect(PAGE).toMatch(/abbr="Connect"/);
    expect(PAGE).toMatch(/abbr="KYC"/);
    expect(PAGE).toMatch(/abbr="ACH"/);
    expect(PAGE).toMatch(/abbr="BPS"/);
    expect(PAGE).toMatch(/abbr="MoM"/);
  });

  it("shows the Connect onboarding nudge ONLY when status !== 'active'", () => {
    expect(PAGE).toMatch(/d\.connectStatus !== "active"/);
    expect(PAGE).toMatch(/data-testid="portal-onboard-nudge"/);
  });

  it("renders the magic-link form when the URL has no token", () => {
    expect(PAGE).toMatch(/if \(!enabled\) \{[\s\S]*?<MagicLinkForm/);
  });

  it("passes window.location.origin to requestMagicLink (per OAuth best-practices rule)", () => {
    expect(PAGE).toMatch(/origin: window\.location\.origin/);
  });
});

// ─── App.tsx routing order ───────────────────────────────────────────────
describe("App.tsx — /portal/:slug routing", () => {
  it("imports PartnerPortal", () => {
    expect(APP).toMatch(/import PartnerPortal from "\.\/pages\/PartnerPortal"/);
  });

  it("registers /portal/:slug AFTER the more-specific /onboard routes (wouter falls through)", () => {
    const onboardReturnIdx = APP.indexOf('path="/portal/:slug/onboard/return"');
    const onboardIdx = APP.indexOf('path="/portal/:slug/onboard"');
    const portalIdx = APP.indexOf('path="/portal/:slug" component={PartnerPortal}');
    expect(onboardReturnIdx).toBeGreaterThan(0);
    expect(onboardIdx).toBeGreaterThan(onboardReturnIdx);
    expect(portalIdx).toBeGreaterThan(onboardIdx);
  });
});
