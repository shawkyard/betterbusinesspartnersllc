/**
 * Server-side Referral Attribution
 *
 * The first-party `bbp_ref_slug` cookie is the canonical attribution signal:
 *  - Set by PartnerCard.tsx when a prospect visits /p/:slug. 5-year horizon.
 *  - Forwarded as `metadata.bbp_ref_slug` on every Stripe Checkout Session.
 *  - Read back by the Stripe webhook to credit a partner in `partnerCommissions`.
 *
 * Type-relaxed signature: callers pass any Express-like request. We only
 * touch `headers.cookie`, `cookies.bbp_ref_slug`, and `body.bbpRefSlug`.
 */

type AnyReq = {
  headers?: Record<string, string | string[] | undefined>;
  body?: Record<string, unknown>;
  cookies?: Record<string, string>;
};

function parseCookieHeader(cookieHeader: string | undefined): Record<string, string> {
  if (!cookieHeader) return {};
  const out: Record<string, string> = {};
  for (const part of cookieHeader.split(";")) {
    const idx = part.indexOf("=");
    if (idx === -1) continue;
    const k = part.slice(0, idx).trim();
    const v = decodeURIComponent(part.slice(idx + 1).trim());
    if (k) out[k] = v;
  }
  return out;
}

export function extractReferralMetadataFromReq(req: AnyReq | undefined): Record<string, string> {
  if (!req) return {};
  const metadata: Record<string, string> = {};

  // First-party BBP slug (5-year first-touch)
  const cookiesFromExpress = req.cookies ?? {};
  const cookieHeader =
    typeof req.headers?.cookie === "string" ? (req.headers.cookie as string) : undefined;
  const parsed = parseCookieHeader(cookieHeader);
  const bbpRefSlug =
    cookiesFromExpress["bbp_ref_slug"] ??
    parsed["bbp_ref_slug"] ??
    (typeof req.body?.bbpRefSlug === "string" ? (req.body!.bbpRefSlug as string) : undefined);

  if (bbpRefSlug) metadata.bbp_ref_slug = bbpRefSlug.slice(0, 64);

  // Collateral-share attribution: the public /s/:token page drops a
  // `bbp_share_token` cookie so a sales rep gets credit when this prospect buys.
  const bbpShareToken =
    cookiesFromExpress["bbp_share_token"] ??
    parsed["bbp_share_token"] ??
    (typeof req.body?.bbpShareToken === "string" ? (req.body!.bbpShareToken as string) : undefined);
  if (bbpShareToken) metadata.bbp_share_token = bbpShareToken.slice(0, 40);

  // Sales Kit attribution: the public /k/:token page drops a `bbp_kit_token`
  // cookie so the originating kit (and its rep) is credited when this prospect
  // buys, even if checkout happens later from another page.
  const bbpKitToken =
    cookiesFromExpress["bbp_kit_token"] ??
    parsed["bbp_kit_token"] ??
    (typeof req.body?.bbpKitToken === "string" ? (req.body!.bbpKitToken as string) : undefined);
  if (bbpKitToken) metadata.bbp_kit_token = bbpKitToken.slice(0, 40);

  return metadata;
}
