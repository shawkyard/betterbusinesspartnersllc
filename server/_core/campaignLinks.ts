import type { Express, Request, Response } from "express";
import {
  getCampaignBySlug,
  incrementClick,
  incrementDownload,
} from "../db/tiktokCampaigns";

const SLUG_RE = /^[a-z0-9][a-z0-9-]{0,95}$/;

function notFoundPage(res: Response, slug: string) {
  res.status(404).type("html").send(`<!doctype html><html><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>Link not found</title>
<style>body{font-family:system-ui,-apple-system,Segoe UI,Roboto,sans-serif;background:#080810;color:#fff;display:flex;min-height:100vh;align-items:center;justify-content:center;margin:0}
.card{max-width:420px;text-align:center;padding:40px}a{color:#F97316}</style></head>
<body><div class="card"><h1>Link not found</h1>
<p style="color:#9ca3af">The campaign link <code>${slug.replace(/[<>&]/g, "")}</code> doesn't exist or is no longer active.</p>
<p><a href="/">Go to homepage \u2192</a></p></div></body></html>`);
}

/**
 * Register the branded short-link redirect routes used for TikTok campaigns:
 *   GET /go/:slug  → 302 redirect to the campaign's landing path (counts a click)
 *   GET /dl/:slug  → 302 redirect to the campaign's video MP4 (counts a download)
 *
 * These are plain Express routes (not tRPC) so the links are clean, shareable,
 * and work outside the SPA. Counters are bumped fire-and-forget so a slow DB
 * write never delays the redirect.
 */
export function registerCampaignLinks(app: Express) {
  app.get("/go/:slug", async (req: Request, res: Response) => {
    const slug = String(req.params.slug || "").toLowerCase();
    if (!SLUG_RE.test(slug)) return notFoundPage(res, slug);
    const campaign = await getCampaignBySlug(slug);
    if (!campaign || !campaign.active) return notFoundPage(res, slug);

    // Preserve any query string (e.g. utm tags) the visitor arrived with.
    const qs = req.originalUrl.includes("?")
      ? req.originalUrl.slice(req.originalUrl.indexOf("?"))
      : "";
    const target = campaign.landingPath.startsWith("http")
      ? campaign.landingPath
      : `${campaign.landingPath}${qs}`;

    void incrementClick(slug).catch(() => {});
    res.set("Cache-Control", "no-store");
    res.redirect(302, target);
  });

  app.get("/dl/:slug", async (req: Request, res: Response) => {
    const slug = String(req.params.slug || "").toLowerCase();
    if (!SLUG_RE.test(slug)) return notFoundPage(res, slug);
    const campaign = await getCampaignBySlug(slug);
    if (!campaign || !campaign.active || !campaign.videoUrl) {
      return notFoundPage(res, slug);
    }

    void incrementDownload(slug).catch(() => {});
    res.set("Cache-Control", "no-store");
    // videoUrl may be app-relative (/manus-storage/...) or absolute (https://...)
    res.redirect(302, campaign.videoUrl);
  });
}
