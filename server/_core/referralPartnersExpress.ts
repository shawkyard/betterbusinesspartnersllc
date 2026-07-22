/**
 * Express endpoints for partner asset downloads.
 *
 * Mounted at /api/referral-partners/* in server/_core/index.ts.
 *
 *  - GET /:slug/qr.png        → 600×600 QR PNG of /p/:slug, lazy generated
 *  - GET /:slug/contact.vcf   → vCard 3.0 contact file
 */
import express, { Request, Response } from "express";
import QRCode from "qrcode";
import { getReferralPartnerBySlug } from "../db/referralPartners";

export const referralPartnersExpress = express.Router();

function getBaseUrl(req: Request): string {
  const forwardedProto = (req.headers["x-forwarded-proto"] as string) || req.protocol;
  const forwardedHost = (req.headers["x-forwarded-host"] as string) || req.get("host") || "";
  return `${forwardedProto}://${forwardedHost}`;
}

/** Escape a value for vCard fields per RFC 6350 */
function vcfEscape(v: string | null | undefined): string {
  if (!v) return "";
  return v
    .replace(/\\/g, "\\\\")
    .replace(/\n/g, "\\n")
    .replace(/,/g, "\\,")
    .replace(/;/g, "\\;");
}

referralPartnersExpress.get("/:slug/qr.png", async (req: Request, res: Response) => {
  try {
    const slug = req.params.slug;
    const partner = await getReferralPartnerBySlug(slug);
    if (!partner) {
      res.status(404).send("Partner not found");
      return;
    }
    const targetUrl = `${getBaseUrl(req)}/p/${partner.slug}`;
    const png = await QRCode.toBuffer(targetUrl, {
      type: "png",
      errorCorrectionLevel: "M",
      width: 600,
      margin: 2,
      color: { dark: "#000000ff", light: "#ffffffff" },
    });
    res.setHeader("Content-Type", "image/png");
    res.setHeader("Content-Disposition", `inline; filename="${partner.slug}-qr.png"`);
    res.setHeader("Cache-Control", "public, max-age=86400, immutable");
    res.send(png);
  } catch (err) {
    console.error("[ReferralPartners] QR generation failed:", err);
    res.status(500).send("Failed to generate QR code");
  }
});

referralPartnersExpress.get("/:slug/contact.vcf", async (req: Request, res: Response) => {
  try {
    const slug = req.params.slug;
    const partner = await getReferralPartnerBySlug(slug);
    if (!partner) {
      res.status(404).send("Partner not found");
      return;
    }
    const cardUrl = `${getBaseUrl(req)}/p/${partner.slug}`;
    // Split full name into family/given best-effort
    const parts = (partner.fullName ?? "").trim().split(/\s+/);
    const family = parts.length > 1 ? parts[parts.length - 1] : "";
    const given = parts.length > 1 ? parts.slice(0, -1).join(" ") : parts[0] ?? "";
    const lines: string[] = [
      "BEGIN:VCARD",
      "VERSION:3.0",
      `N:${vcfEscape(family)};${vcfEscape(given)};;;`,
      `FN:${vcfEscape(partner.fullName)}`,
    ];
    if (partner.title) lines.push(`TITLE:${vcfEscape(partner.title)}`);
    if (partner.company) lines.push(`ORG:${vcfEscape(partner.company)}`);
    if (partner.email) lines.push(`EMAIL;TYPE=INTERNET,WORK:${vcfEscape(partner.email)}`);
    if (partner.phone) lines.push(`TEL;TYPE=CELL:${vcfEscape(partner.phone)}`);
    lines.push(`URL:${vcfEscape(cardUrl)}`);
    if (partner.bio) lines.push(`NOTE:${vcfEscape(partner.bio)}`);
    lines.push("END:VCARD");
    const vcf = lines.join("\r\n") + "\r\n";
    res.setHeader("Content-Type", "text/vcard; charset=utf-8");
    res.setHeader(
      "Content-Disposition",
      `attachment; filename="${partner.slug}.vcf"`
    );
    res.setHeader("Cache-Control", "public, max-age=3600");
    res.send(vcf);
  } catch (err) {
    console.error("[ReferralPartners] vCard generation failed:", err);
    res.status(500).send("Failed to generate vCard");
  }
});
