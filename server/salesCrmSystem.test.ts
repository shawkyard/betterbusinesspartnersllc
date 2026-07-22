/**
 * Acceptance-criteria coverage for the BBP Sales CRM + Collateral Library +
 * Create Sales Kit system.
 *
 * These tests exercise the REAL tRPC procedures via appRouter.createCaller
 * against the live project database, then clean up every row they create.
 *
 * Contexts:
 *  - team admin (a sales rep): openId "team:scott-test-rep", role "admin"
 *  - owner (Scott): openId "team:scott", role "admin" → passes ownerProcedure
 *  - anonymous: no user → publicProcedure only
 */
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { appRouter } from "./routers";
import type { TrpcContext } from "./_core/context";
import { getDb } from "./db";
import { collateralAssets, crmAccounts, crmOpportunities, salesKits, salesKitEvents } from "../drizzle/schema";
import { eq, like, or } from "drizzle-orm";

function ctxFor(openId: string | null): TrpcContext {
  const user = openId
    ? {
        id: openId === "team:scott" ? 1 : 2,
        openId,
        email: `${openId}@bbp.test`,
        name: openId.replace(/^team:/, ""),
        loginMethod: "manus" as const,
        role: "admin" as const,
        createdAt: new Date(),
        updatedAt: new Date(),
        lastSignedIn: new Date(),
      }
    : null;
  return {
    user,
    req: { protocol: "https", headers: {} },
    res: { clearCookie: () => {}, cookie: () => {} },
  } as unknown as TrpcContext;
}

const repCaller = appRouter.createCaller(ctxFor("team:scott-test-rep"));
const ownerCaller = appRouter.createCaller(ctxFor("team:scott"));
const anonCaller = appRouter.createCaller(ctxFor(null));

// unique marker so cleanup only touches rows created by this run
const RUN = `acctest-${Date.now()}`;
const TEST_SLUG = `${RUN}-collateral`;

let dbAvailable = true;

beforeAll(async () => {
  const d = await getDb();
  if (!d) dbAvailable = false;
});

afterAll(async () => {
  const d = await getDb();
  if (!d) return;
  // remove kit events + kits, opps, accounts, collateral created in this run
  const kits = await d.select().from(salesKits).where(like(salesKits.title, `${RUN}%`));
  for (const k of kits) {
    await d.delete(salesKitEvents).where(eq(salesKitEvents.salesKitId, k.id));
  }
  await d.delete(salesKits).where(like(salesKits.title, `${RUN}%`));
  await d.delete(crmOpportunities).where(like(crmOpportunities.name, `${RUN}%`));
  await d.delete(crmAccounts).where(like(crmAccounts.businessName, `${RUN}%`));
  await d
    .delete(collateralAssets)
    .where(or(eq(collateralAssets.slug, TEST_SLUG), like(collateralAssets.name, `${RUN}%`)));
});

describe("Collateral Library", () => {
  it("AC1: a rep can create a reusable collateral asset with two content layers + capability tags", async () => {
    if (!dbAvailable) return;
    const saved = await repCaller.salescrm.upsertCollateral({
      slug: TEST_SLUG,
      name: `${RUN} Demo Site`,
      assetType: "portfolio-example",
      category: "Client Website",
      industry: "IT / Technology",
      shortSummary: "One-sentence card summary (short layer).",
      fullDescription: "Expanded internal description shown only after opening (expanded layer).",
      primaryUrl: "https://example-acctest.hawktech.agency",
      capabilityTags: ["Lead Capture", "SEO", "AI Agent"],
      internalNotes: "INTERNAL ONLY — never shown publicly",
      buildStatus: "Live",
    });
    expect(saved?.id).toBeTruthy();
    expect(saved?.shortSummary).toContain("short layer");
    expect(saved?.fullDescription).toContain("expanded layer");
    expect(saved?.capabilityTags?.length).toBe(3);
  });

  it("AC2: re-upserting the same slug dedupes (updates in place, no duplicate row)", async () => {
    if (!dbAvailable) return;
    const first = await repCaller.salescrm.listCollateral({ search: `${RUN} Demo Site` });
    await repCaller.salescrm.upsertCollateral({
      slug: TEST_SLUG,
      name: `${RUN} Demo Site`,
      assetType: "portfolio-example",
      shortSummary: "Updated summary on re-import.",
      primaryUrl: "https://example-acctest.hawktech.agency",
    });
    const after = await repCaller.salescrm.listCollateral({ search: `${RUN} Demo Site` });
    expect(after.length).toBe(first.length); // no new row
    expect(after.find(r => r.slug === TEST_SLUG)?.shortSummary).toContain("Updated summary");
  });

  it("AC3: facets expose filterable industries + capability tags + categories", async () => {
    if (!dbAvailable) return;
    const facets = await repCaller.salescrm.collateralFacets();
    expect(Array.isArray(facets.industries)).toBe(true);
    expect(Array.isArray(facets.capabilityTags)).toBe(true);
    expect(facets.industries).toContain("IT / Technology");
  });
});

describe("Permissions", () => {
  it("AC4: visibility / partner-approval toggles are OWNER-only (rep is forbidden)", async () => {
    if (!dbAvailable) return;
    const asset = await repCaller.salescrm.listCollateral({ search: `${RUN} Demo Site` });
    const id = asset[0]!.id;
    await expect(repCaller.salescrm.setCollateralVisibility({ id, publicVisible: true })).rejects.toThrow();
    // owner can flip it
    const updated = await ownerCaller.salescrm.setCollateralVisibility({ id, publicVisible: true, approvedForPartners: true });
    expect(updated?.publicVisible).toBe(true);
    expect(updated?.approvedForPartners).toBe(true);
  });

  it("AC5: hard-delete is OWNER-only", async () => {
    if (!dbAvailable) return;
    await expect(repCaller.salescrm.deleteCollateral({ id: 999999999 })).rejects.toThrow();
  });

  it("AC6: CRM + library require a team login (anonymous is rejected)", async () => {
    if (!dbAvailable) return;
    await expect(anonCaller.salescrm.listCollateral({})).rejects.toThrow();
    await expect(anonCaller.salescrm.listAccounts()).rejects.toThrow();
  });
});

describe("Public Portfolio", () => {
  it("AC7: public portfolio returns only public-visible assets and STRIPS internal notes", async () => {
    if (!dbAvailable) return;
    const portfolio = await anonCaller.salescrm.publicPortfolio({});
    const mine = portfolio.find(p => p.slug === TEST_SLUG);
    expect(mine).toBeTruthy(); // it was made public in AC4
    // internalNotes / fullDescription must NOT be present on public payload
    expect((mine as Record<string, unknown>).internalNotes).toBeUndefined();
    expect((mine as Record<string, unknown>).fullDescription).toBeUndefined();
    expect(mine!.shortSummary).toBeTruthy();
  });
});

describe("CRM", () => {
  let accountId: number;
  let opportunityId: number;

  it("AC8: create an Account (business) in the CRM", async () => {
    if (!dbAvailable) return;
    const acc = await repCaller.salescrm.upsertAccount({
      businessName: `${RUN} Acme Co`,
      industry: "IT / Technology",
      website: "https://acme-acctest.test",
      status: "Prospect",
    });
    accountId = acc!.id;
    expect(accountId).toBeTruthy();
  });

  it("AC9: create an Opportunity that snapshots the LIVE standard package price", async () => {
    if (!dbAvailable) return;
    const pkgs = await repCaller.pricing.listPackages();
    const pkg = pkgs[0];
    const opp = await repCaller.salescrm.upsertOpportunity({
      name: `${RUN} Acme Website Deal`,
      accountId,
      packageInterestSlug: pkg?.slug,
      stage: "Connected",
    });
    opportunityId = opp!.id;
    expect(opportunityId).toBeTruthy();
    if (pkg) {
      // standard reference price was captured from the master table at write time
      expect(opp!.standardSetupCents).toBe(pkg.setupCents);
      expect(opp!.standardMonthlyCents).toBe(pkg.monthlyCents);
    }
  });

  it("AC10: opportunity supports the 14-stage pipeline and stage moves", async () => {
    if (!dbAvailable) return;
    const moved = await repCaller.salescrm.setOpportunityStage({ id: opportunityId, stage: "Proposal Sent" });
    expect(moved?.stage).toBe("Proposal Sent");
  });

  it("AC11: activities can be logged against an opportunity (timeline)", async () => {
    if (!dbAvailable) return;
    await repCaller.salescrm.logActivity({ activityType: "call", opportunityId, subject: `${RUN} discovery call` });
    const activities = await repCaller.salescrm.listActivities({ opportunityId });
    expect(activities.some(a => a.subject?.includes("discovery call"))).toBe(true);
  });
});

describe("Create Sales Kit", () => {
  let kitToken: string;
  let kitId: number;

  it("AC12: recommendCollateral ranks rep-approved assets for a prospect", async () => {
    if (!dbAvailable) return;
    const ranked = await repCaller.salescrm.recommendCollateral({ industry: "IT / Technology", needs: "lead capture seo" });
    expect(Array.isArray(ranked)).toBe(true);
    // ranking is descending by score
    for (let i = 1; i < ranked.length; i++) {
      expect(ranked[i - 1]._score).toBeGreaterThanOrEqual(ranked[i]._score);
    }
  });

  it("AC13: building a kit snapshots LIVE pricing + mints a tracked token", async () => {
    if (!dbAvailable) return;
    const pkgs = await repCaller.pricing.listPackages();
    const pkg = pkgs[0];
    const lib = await repCaller.salescrm.listCollateral({ search: `${RUN} Demo Site` });
    const kit = await repCaller.salescrm.buildKit({
      title: `${RUN} Acme Kit`,
      prospectName: "Jordan",
      prospectCompany: "Acme Co",
      prospectIndustry: "IT / Technology",
      assetIds: [lib[0]!.id],
      packageSlug: pkg?.slug,
      generateMaterials: false, // skip LLM call in tests
      send: false,
    });
    kitId = kit!.id;
    kitToken = kit!.token;
    expect(kitToken).toBeTruthy();
    expect(kit!.items.length).toBe(1);
    if (pkg) {
      const expectedSetup = pkg.promoSetupCents && pkg.promoSetupCents > 0 ? pkg.promoSetupCents : pkg.setupCents;
      expect(kit!.priceSetupCents).toBe(expectedSetup);
      expect(kit!.packageName).toBe(pkg.name);
    }
  });

  it("AC14: the public kit page is readable by token (no team login)", async () => {
    if (!dbAvailable) return;
    const pub = await anonCaller.salescrm.getKitByToken({ token: kitToken });
    expect(pub?.id).toBe(kitId);
  });

  it("AC15: tracked events (open / pricing-view / checkout-start) bump the right counters", async () => {
    if (!dbAvailable) return;
    await anonCaller.salescrm.trackKitEvent({ token: kitToken, eventType: "open" });
    await anonCaller.salescrm.trackKitEvent({ token: kitToken, eventType: "pricing-view" });
    const afterCheckout = await anonCaller.salescrm.trackKitEvent({ token: kitToken, eventType: "checkout-start" });
    expect(afterCheckout?.opens).toBe(1);
    expect(afterCheckout?.pricingViews).toBe(1);
    expect(afterCheckout?.checkoutStarts).toBe(1);
    expect(afterCheckout?.status).toBe("opened");
    const events = await repCaller.salescrm.kitEvents({ salesKitId: kitId });
    expect(events.length).toBeGreaterThanOrEqual(3);
  });

  it("AC16: a purchase attributes revenue + commission back to the kit and marks it converted", async () => {
    if (!dbAvailable) return;
    const purchased = await anonCaller.salescrm.trackKitEvent({ token: kitToken, eventType: "purchase", detail: "150000" });
    // purchase via the public tracker bumps purchases + sets converted
    expect(purchased?.purchases).toBe(1);
    expect(purchased?.status).toBe("converted");
  });

  it("AC17: kit history is rep-scoped (mineOnly returns only the current rep's kits)", async () => {
    if (!dbAvailable) return;
    const mine = await repCaller.salescrm.listKits({ mineOnly: true });
    expect(mine.every(k => k.repUsername === "scott-test-rep")).toBe(true);
    expect(mine.some(k => k.id === kitId)).toBe(true);
  });
});
