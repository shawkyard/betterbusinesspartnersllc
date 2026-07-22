/**
 * Contract: Phase 6 of Partner Program 2.0 — /refer/:slug share toolbar.
 *
 * Locks the share-channel hrefs, the canonical share URL, the QR + vCard
 * download behavior, and the wiring into PartnerCard.tsx.
 *
 * We do not render React in the existing vitest config (it's a Node server
 * test runner), so we assert on the source text instead. That's sufficient
 * here because the contract is about which hrefs are generated, which
 * data-testids exist, and which acronyms are wrapped — all observable from
 * the source.
 */
import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";

const ROOT = process.cwd();
const TOOLBAR = fs.readFileSync(
  path.join(ROOT, "client/src/components/PartnerShareToolbar.tsx"),
  "utf8"
);
const CARD = fs.readFileSync(
  path.join(ROOT, "client/src/pages/PartnerCard.tsx"),
  "utf8"
);

describe("PartnerShareToolbar — Phase 6", () => {
  it("exposes a stable data-testid for the toolbar root", () => {
    expect(TOOLBAR).toMatch(/data-testid="partner-share-toolbar"/);
  });

  it("builds the canonical share URL as window.location.origin + /refer/{slug}", () => {
    expect(TOOLBAR).toMatch(/\$\{window\.location\.origin\}\/refer\/\$\{slug\}/);
    // The legacy /p/{slug} alias must NOT be used as the canonical share
    // target. Once partners share /refer/, the cookie-drop + analytics live
    // there.
    expect(TOOLBAR).not.toMatch(/\$\{window\.location\.origin\}\/p\/\$\{slug\}/);
  });

  it("renders all 6 required share channels (facebook/linkedin/x/whatsapp/sms/email)", () => {
    // The channel keys live in the channels array literal. Each one becomes
    // its own data-testid via the `share-channel-${c.key}` template.
    for (const ch of ["facebook", "linkedin", "x", "whatsapp", "sms", "email"]) {
      expect(TOOLBAR).toMatch(new RegExp(`key:\\s*"${ch}"`));
    }
    expect(TOOLBAR).toMatch(/data-testid=\{`share-channel-\$\{c\.key\}`\}/);
  });

  it("Facebook share intent uses sharer.php with the URL encoded", () => {
    expect(TOOLBAR).toMatch(
      /https:\/\/www\.facebook\.com\/sharer\/sharer\.php\?u=\$\{encodeURIComponent\(url\)\}/
    );
  });

  it("LinkedIn share intent uses share-offsite with the URL encoded", () => {
    expect(TOOLBAR).toMatch(
      /https:\/\/www\.linkedin\.com\/sharing\/share-offsite\/\?url=\$\{encodeURIComponent\(url\)\}/
    );
  });

  it("X (Twitter) intent passes both text and url", () => {
    expect(TOOLBAR).toMatch(
      /https:\/\/twitter\.com\/intent\/tweet\?text=\$\{encodeURIComponent\(\s*shareText\s*\)\}&url=\$\{encodeURIComponent\(url\)\}/
    );
  });

  it("WhatsApp intent combines text + url in the wa.me text param", () => {
    expect(TOOLBAR).toMatch(/https:\/\/wa\.me\/\?text=/);
    expect(TOOLBAR).toMatch(/`\$\{shareText\} \$\{url\}`/);
  });

  it("SMS intent uses the sms: scheme with ?&body= (iOS + Android compatible)", () => {
    expect(TOOLBAR).toMatch(/sms:\?&body=\$\{encodeURIComponent\(`\$\{shareText\} \$\{url\}`\)\}/);
  });

  it("Email intent uses mailto: with subject + body URL-encoded", () => {
    expect(TOOLBAR).toMatch(/mailto:\?subject=/);
    expect(TOOLBAR).toMatch(/&body=\$\{encodeURIComponent\(/);
  });

  it("opens external network intents in a new tab with rel=noopener noreferrer", () => {
    // sms and email open in the same tab so the OS app launches; others new tab
    expect(TOOLBAR).toMatch(/rel=\{c\.key === "sms" \|\| c\.key === "email" \? undefined : "noopener noreferrer"\}/);
  });

  it("QR download uses api.qrserver.com and triggers a blob-based PNG download", () => {
    expect(TOOLBAR).toMatch(/api\.qrserver\.com\/v1\/create-qr-code/);
    expect(TOOLBAR).toMatch(/a\.download = `\$\{slug\}-bbp-card-qr\.png`/);
    expect(TOOLBAR).toMatch(/URL\.createObjectURL/);
    expect(TOOLBAR).toMatch(/URL\.revokeObjectURL/);
  });

  it("vCard download anchors at the existing /api/referral-partners/:slug/contact.vcf endpoint", () => {
    expect(TOOLBAR).toMatch(/\/api\/referral-partners\/\$\{slug\}\/contact\.vcf/);
    expect(TOOLBAR).toMatch(/download=\{`\$\{slug\}-bbp-contact\.vcf`\}/);
  });

  it("copy-link button uses navigator.clipboard with a graceful fallback", () => {
    expect(TOOLBAR).toMatch(/navigator\.clipboard\.writeText\(url\)/);
    expect(TOOLBAR).toMatch(/window\.prompt\("Copy your card URL"/);
  });

  it("native Web Share button is conditionally rendered only when navigator.share exists", () => {
    expect(TOOLBAR).toMatch(/typeof navigator\.share === "function"/);
    expect(TOOLBAR).toMatch(/data-testid="share-native-button"/);
    expect(TOOLBAR).toMatch(/navigator\.share\(/);
  });

  it("wraps QR and vCard acronyms in <Definition> so the parent Footnotes block collects them", () => {
    expect(TOOLBAR).toMatch(/<Definition[\s\S]*?abbr="QR"/);
    expect(TOOLBAR).toMatch(/<Definition[\s\S]*?abbr="vCard"/);
  });

  it("share copy carries the partner's first name when provided", () => {
    expect(TOOLBAR).toMatch(/Hi \u2014 it's \$\{displayFirst\}\./);
  });
});

describe("PartnerCard wiring — Phase 6", () => {
  it("imports + renders PartnerShareToolbar with the partner's slug + fullName", () => {
    expect(CARD).toMatch(/import PartnerShareToolbar from "@\/components\/PartnerShareToolbar"/);
    expect(CARD).toMatch(/<PartnerShareToolbar slug=\{p\.slug\} fullName=\{p\.fullName\} \/>/);
  });

  it("wraps the page in DefinitionsProvider and renders <Footnotes dark />", () => {
    expect(CARD).toMatch(/import \{ DefinitionsProvider, Footnotes \} from "@\/components\/Definition"/);
    expect(CARD).toMatch(/<DefinitionsProvider>/);
    expect(CARD).toMatch(/<Footnotes dark \/>/);
  });

  it("still drops the 5-year bbp_ref_slug cookie (Phase 1 behavior preserved)", () => {
    expect(CARD).toMatch(/bbp_ref_slug/);
    expect(CARD).toMatch(/5 \* 365/);
  });
});
