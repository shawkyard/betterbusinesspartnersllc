/**
 * Contract tests for the Campaigns hub + Sales Rep collateral-sharing &
 * attribution system.
 *
 * Same lightweight source-string house style as peoplePortal.test.ts. These
 * guard: route wiring, the public /s/:token share page, the no-chrome/widget
 * suppression for share pages, the portal pages referencing real procedures,
 * the public share router, and the Stripe webhook attribution hook.
 */
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

const ROOT = join(__dirname, "..");
const read = (p: string) => readFileSync(join(ROOT, p), "utf8");

describe("Campaigns + Reps — routing", () => {
  const app = read("client/src/App.tsx");

  it.each(["/team/campaigns", "/team/reps", "/s/:token"])(
    "registers route %s",
    (path) => {
      expect(app).toContain(`path="${path}"`);
    },
  );

  it("imports the new page components", () => {
    for (const cmp of ["PortalCampaigns", "PortalReps", "SharePage"]) {
      expect(app).toContain(cmp);
    }
  });
});

describe("Campaigns + Reps — chrome suppression", () => {
  it("registers /s/ as a no-chrome route", () => {
    const siteLayout = read("client/src/components/SiteLayout.tsx");
    expect(siteLayout).toContain('"/s/"');
  });

  it("suppresses public widgets on share pages via isPortalRoute", () => {
    const app = read("client/src/App.tsx");
    const fn = app.slice(app.indexOf("function isPortalRoute"));
    expect(fn.slice(0, 200)).toContain('"/s/"');
  });

  it("adds Campaigns + Sales Reps to the portal nav", () => {
    const layout = read("client/src/components/PortalLayout.tsx");
    expect(layout).toContain('path: "/team/campaigns"');
    expect(layout).toContain('path: "/team/reps"');
  });
});

describe("Campaigns + Reps — pages call real portal procedures", () => {
  const router = read("server/routers/portal.ts");

  const PAGE_PROCS: Record<string, string[]> = {
    "client/src/pages/portal/Campaigns.tsx": [
      "portal.listCampaigns",
      "portal.getCampaign",
    ],
    "client/src/pages/portal/Reps.tsx": [
      "portal.listReps",
      "portal.createRep",
      "portal.listShares",
    ],
  };

  for (const [file, procs] of Object.entries(PAGE_PROCS)) {
    it(`${file} references only existing procedures`, () => {
      const src = read(file);
      for (const proc of procs) {
        expect(src).toContain(`trpc.${proc}`);
        const procName = proc.split(".")[1];
        expect(router).toMatch(new RegExp(`\\b${procName}\\s*:`));
      }
    });
  }

  it("ShareDialog uses createShare and returns a token", () => {
    const dlg = read("client/src/pages/portal/_ShareDialog.tsx");
    expect(dlg).toContain("trpc.portal.createShare");
    expect(dlg).toContain(".token");
  });
});

describe("Campaigns + Reps — public share router", () => {
  it("share router is public and records an open", () => {
    const share = read("server/routers/share.ts");
    expect(share).toContain("publicProcedure");
    expect(share).toContain("recordShareOpen");
  });

  it("share router is registered in the main router", () => {
    const routers = read("server/routers.ts");
    expect(routers).toMatch(/share\s*:/);
  });

  it("public SharePage drops attribution cookies/params for purchase credit", () => {
    const page = read("client/src/pages/SharePage.tsx");
    expect(page).toContain("trpc.share.view");
    expect(page).toMatch(/bbp_share_token|bbp_ref_slug/);
  });
});

describe("Campaigns + Reps — Stripe attribution", () => {
  it("attribution metadata carries the share token", () => {
    const attr = read("server/_core/referralAttribution.ts");
    expect(attr).toContain("bbp_share_token");
  });

  it("webhook credits the rep's share on checkout.session.completed", () => {
    const webhook = read("server/_core/index.ts");
    expect(webhook).toContain("bbp_share_token");
    expect(webhook).toMatch(/attributeShareConversion/);
  });
});

describe("Campaigns + Reps — db helpers exist", () => {
  const db = read("server/db/portal.ts");
  it.each([
    "listCampaigns",
    "getCampaign",
    "createCampaign",
    "getRepStats",
    "createSalesRep",
    "getSalesRepByCode",
    "createShare",
    "recordShareOpen",
    "listShares",
  ])("db.portal exports %s", (fn) => {
    expect(db).toMatch(new RegExp(`function\\s+${fn}\\b`));
  });
});
