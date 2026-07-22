// ============================================================================
// TrustBadgeRow contract
// ----------------------------------------------------------------------------
// The component + /start mount were added in response to "Add trust badges and
// a secure checkout icon below the Pay $495 & start button". Lock the
// surface so a future refactor cannot silently drop the trust signals.
// ============================================================================
import { readFileSync } from "node:fs";
import path from "node:path";
import { describe, it, expect } from "vitest";

const COMP = path.resolve(
  __dirname,
  "..",
  "client",
  "src",
  "components",
  "TrustBadgeRow.tsx",
);
const START = path.resolve(
  __dirname,
  "..",
  "client",
  "src",
  "pages",
  "Start.tsx",
);

const compSrc = readFileSync(COMP, "utf8");
const startSrc = readFileSync(START, "utf8");

describe("TrustBadgeRow component surface", () => {
  it("renders the canonical four trust chips", () => {
    expect(compSrc).toMatch(/Secure Stripe checkout/);
    expect(compSrc).toMatch(/256-bit SSL/);
    expect(compSrc).toMatch(/PCI-compliant/);
    expect(compSrc).toMatch(/30-day money-back/);
  });

  it("renders all four major card-brand wordmarks", () => {
    expect(compSrc).toMatch(/aria-label="Visa"/);
    expect(compSrc).toMatch(/aria-label="Mastercard"/);
    expect(compSrc).toMatch(/aria-label="American Express"/);
    expect(compSrc).toMatch(/aria-label="Discover"/);
  });

  it("uses lucide Lock + ShieldCheck + BadgeCheck icons for the chips", () => {
    expect(compSrc).toMatch(
      /import \{ ShieldCheck, Lock, BadgeCheck \} from "lucide-react"/,
    );
  });

  it("accepts a testId prop and forwards it to the root + cards row", () => {
    expect(compSrc).toMatch(/data-testid=\{testId\}/);
    expect(compSrc).toMatch(/data-testid=\{`\$\{testId\}-cards`\}/);
  });

  it("renders card brands as inline SVG (no third-party image hosts)", () => {
    // No img/png/jpg/webp asset references inside the trust component.
    expect(compSrc).not.toMatch(/<img\s/);
    expect(compSrc).not.toMatch(/\.(png|jpe?g|webp|svg)["'`]/);
  });
});

describe("/start mounts the TrustBadgeRow directly under the Pay button", () => {
  it("imports the component", () => {
    expect(startSrc).toMatch(
      /import TrustBadgeRow from "@\/components\/TrustBadgeRow"/,
    );
  });

  it("renders <TrustBadgeRow .../> after the Pay button", () => {
    const buttonIdx = startSrc.indexOf("Pay $495 & start");
    const trustIdx = startSrc.indexOf("<TrustBadgeRow");
    expect(buttonIdx).toBeGreaterThan(-1);
    expect(trustIdx).toBeGreaterThan(buttonIdx);
  });

  it("supplies the start-trust-row testId so e2e/snapshot can target it", () => {
    expect(startSrc).toMatch(/testId="start-trust-row"/);
  });
});
