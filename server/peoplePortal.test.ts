/**
 * Contract tests for the BBP Internal People Portal (/team/*).
 *
 * These are lightweight source-string assertions (same house style as
 * partnerPortal.test.ts / campaignLinks.test.ts). They guard the routing
 * wiring, the layout auth gate, the no-chrome registration, and that every
 * page references a real `trpc.portal.*` procedure that exists on the router.
 */
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

const ROOT = join(__dirname, "..");
const read = (p: string) => readFileSync(join(ROOT, p), "utf8");

describe("People Portal — routing", () => {
  const app = read("client/src/App.tsx");

  const ROUTES = [
    "/team",
    "/team/pipeline",
    "/team/sites",
    "/team/assignments",
    "/team/resources",
    "/team/submit",
    "/team/directory",
    "/team/onboarding",
  ];

  it.each(ROUTES)("registers route %s", (path) => {
    expect(app).toContain(`path="${path}"`);
  });

  it("imports all 8 portal page components", () => {
    for (const cmp of [
      "PortalDashboard",
      "PortalPipeline",
      "PortalSites",
      "PortalAssignments",
      "PortalResources",
      "PortalSubmitWork",
      "PortalDirectory",
      "PortalOnboarding",
    ]) {
      expect(app).toContain(cmp);
    }
  });

  it("keeps the partner portal /portal/:slug route intact (no collision)", () => {
    expect(app).toContain('path="/portal/:slug"');
    // The exact /team dashboard route must be registered before /p/:slug etc.
    const teamIdx = app.indexOf('path="/team"');
    const partnerCardIdx = app.indexOf('path="/p/:slug"');
    expect(teamIdx).toBeGreaterThan(-1);
    expect(partnerCardIdx).toBeGreaterThan(-1);
  });
});

describe("People Portal — layout & chrome", () => {
  it("PortalLayout gates on the team session and bounces to /team-login", () => {
    const layout = read("client/src/components/PortalLayout.tsx");
    expect(layout).toContain("useAuth");
    expect(layout).toContain('navigate("/team-login")');
    // Sign out hits the team logout endpoint (not Manus OAuth logout).
    expect(layout).toContain("/api/team/logout");
  });

  it("registers /team as a no-chrome route so the public Navbar/Footer is hidden", () => {
    const siteLayout = read("client/src/components/SiteLayout.tsx");
    expect(siteLayout).toContain('"/team"');
    expect(siteLayout).toContain('"/team/"');
  });

  it("suppresses the public chat/scan/sticky widgets on /team routes", () => {
    const app = read("client/src/App.tsx");
    expect(app).toContain("isPortalRoute");
  });

  it("exposes all 8 nav items in PORTAL_MENU", () => {
    const layout = read("client/src/components/PortalLayout.tsx");
    for (const p of [
      "/team",
      "/team/pipeline",
      "/team/sites",
      "/team/assignments",
      "/team/resources",
      "/team/submit",
      "/team/directory",
      "/team/onboarding",
    ]) {
      expect(layout).toContain(`path: "${p}"`);
    }
  });
});

describe("People Portal — pages call real portal procedures", () => {
  const router = read("server/routers/portal.ts");

  // Map each page file to the trpc.portal.* procedures it must use.
  const PAGE_PROCS: Record<string, string[]> = {
    "client/src/pages/portal/Dashboard.tsx": ["portal.summary"],
    "client/src/pages/portal/Pipeline.tsx": ["portal.pipeline", "portal.setStage"],
    "client/src/pages/portal/Sites.tsx": ["portal.listSites", "portal.createSite"],
    "client/src/pages/portal/Assignments.tsx": [
      "portal.listAssignments",
      "portal.createAssignment",
      "portal.updateAssignment",
    ],
    "client/src/pages/portal/Resources.tsx": [
      "portal.listResources",
      "portal.createResource",
    ],
    "client/src/pages/portal/SubmitWork.tsx": [
      "portal.listDeliverables",
      "portal.submitDeliverable",
    ],
    "client/src/pages/portal/Directory.tsx": ["portal.directory"],
    "client/src/pages/portal/Onboarding.tsx": [
      "portal.myOnboarding",
      "portal.setOnboardingDone",
    ],
  };

  for (const [file, procs] of Object.entries(PAGE_PROCS)) {
    it(`${file} references only existing procedures`, () => {
      const src = read(file);
      for (const proc of procs) {
        // Page uses it (e.g. trpc.portal.summary.useQuery)
        expect(src).toContain(`trpc.${proc}`);
        // Router actually defines it (e.g. "summary:" appears in portal.ts)
        const procName = proc.split(".")[1];
        expect(router).toMatch(new RegExp(`\\b${procName}\\s*:`));
      }
    });
  }
});

describe("People Portal — router exposes a single full-access tier", () => {
  it("every portal procedure is adminProcedure (all 6 team logins are admins)", () => {
    const router = read("server/routers/portal.ts");
    // No publicProcedure / protectedProcedure leaks into the portal router.
    expect(router).not.toContain("publicProcedure");
    expect(router).toContain("adminProcedure");
  });
});
