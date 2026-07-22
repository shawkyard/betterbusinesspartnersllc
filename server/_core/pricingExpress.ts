/**
 * Public Pricing Distribution endpoints — the "broadcast" layer of the
 * Master Pricing Control Center. Mounted at /api/pricing/* in index.ts.
 *
 * These endpoints are PUBLIC + CORS-enabled so any connected/partner site
 * (wasatchroiai.com, utahgoldcard.com, partner white-labels) can pull LIVE
 * pricing in real time. Pricing edits in the portal appear here instantly.
 *
 *  - GET /api/pricing/v1/catalog.json            → all web-visible packages (canonical)
 *  - GET /api/pricing/v1/site/:siteKey.json      → packages allowed for a connected site
 *  - GET /api/pricing/v1/embed.js                 → drop-in <script> widget (renders a pricing grid)
 *  - GET /api/pricing/health                      → simple uptime check
 *
 * Money is returned in integer cents plus a formatted USD string for convenience.
 */
import express, { Request, Response } from "express";
import {
  listVisiblePackages,
  packagesForSite,
} from "../db/pricing";
import type { MasterPackage } from "../../drizzle/schema";

export const pricingExpress = express.Router();

// Allow any origin to read pricing (read-only, non-sensitive).
pricingExpress.use((_req, res, next) => {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");
  next();
});

function getBaseUrl(req: Request): string {
  const proto = (req.headers["x-forwarded-proto"] as string) || req.protocol;
  const host = (req.headers["x-forwarded-host"] as string) || req.get("host") || "";
  return `${proto}://${host}`;
}

function usd(cents: number | null | undefined): string {
  const n = (cents ?? 0) / 100;
  return n.toLocaleString("en-US", { style: "currency", currency: "USD", minimumFractionDigits: 0, maximumFractionDigits: 0 });
}

/** Shape each package into a clean, stable public DTO. */
function toDto(p: MasterPackage, baseUrl: string) {
  // A promo is only "real" when there is a label AND at least one promo price
  // that is strictly lower than the base price. Seeded 0s are NOT promos.
  const promoSetup = p.promoSetupCents ?? 0;
  const promoMonthly = p.promoMonthlyCents ?? 0;
  const hasRealPromo =
    !!p.promoLabel &&
    ((promoSetup > 0 && promoSetup < p.setupCents) ||
      (promoMonthly > 0 && promoMonthly < p.monthlyCents));
  const effectiveSetup = hasRealPromo && promoSetup > 0 ? promoSetup : p.setupCents;
  const effectiveMonthly = hasRealPromo && promoMonthly > 0 ? promoMonthly : p.monthlyCents;
  return {
    slug: p.slug,
    name: p.name,
    tagline: p.tagline ?? null,
    description: p.description ?? null,
    bestFit: p.bestFit ?? null,
    badge: p.badge ?? null,
    featured: !!p.featured,
    accentColor: p.accentColor ?? null,
    ctaLabel: p.ctaLabel ?? "Get Started",
    ctaUrl: `${baseUrl}/pricing?pkg=${encodeURIComponent(p.slug)}`,
    price: {
      setupCents: p.setupCents,
      monthlyCents: p.monthlyCents,
      annualCents: p.annualCents ?? null,
      setup: usd(p.setupCents),
      monthly: usd(p.monthlyCents),
    },
    promo: hasRealPromo
      ? {
          label: p.promoLabel as string,
          setupCents: effectiveSetup,
          monthlyCents: effectiveMonthly,
          setup: usd(effectiveSetup),
          monthly: usd(effectiveMonthly),
        }
      : null,
    scope: (p.scope as string[] | null) ?? [],
    audiences: (p.audiences as string[] | null) ?? [],
    checkoutEnabled: !!p.checkoutEnabled,
    version: p.version ?? 1,
  };
}

async function catalogPayload(req: Request, surface: "web" | "partner") {
  const baseUrl = getBaseUrl(req);
  const pkgs = await listVisiblePackages(surface);
  return {
    source: "Better Business Partners — Master Pricing",
    generatedAt: new Date().toISOString(),
    currency: "USD",
    canonicalUrl: `${baseUrl}/pricing`,
    packages: pkgs.map(p => toDto(p, baseUrl)),
  };
}

pricingExpress.get("/health", (_req, res) => {
  res.json({ ok: true, service: "master-pricing", at: new Date().toISOString() });
});

pricingExpress.get("/v1/catalog.json", async (req: Request, res: Response) => {
  try {
    const payload = await catalogPayload(req, "web");
    res.setHeader("Cache-Control", "public, max-age=60, s-maxage=60");
    res.json(payload);
  } catch (err) {
    console.error("[Pricing] catalog failed:", err);
    res.status(500).json({ error: "Failed to load pricing" });
  }
});

pricingExpress.get("/v1/site/:siteKey.json", async (req: Request, res: Response) => {
  try {
    const baseUrl = getBaseUrl(req);
    const result = await packagesForSite(req.params.siteKey);
    if (!result) {
      res.status(404).json({ error: "Connected site not found or inactive" });
      return;
    }
    res.setHeader("Cache-Control", "public, max-age=60, s-maxage=60");
    res.json({
      source: "Better Business Partners — Master Pricing",
      generatedAt: new Date().toISOString(),
      currency: "USD",
      site: { name: result.site!.name, domain: result.site!.domain, theme: result.site!.theme },
      canonicalUrl: `${baseUrl}/pricing`,
      packages: result.packages.map(p => toDto(p, baseUrl)),
    });
  } catch (err) {
    console.error("[Pricing] site catalog failed:", err);
    res.status(500).json({ error: "Failed to load pricing" });
  }
});

/**
 * Drop-in embed. A partner adds:
 *   <div id="bbp-pricing"></div>
 *   <script src="https://betterbusinesspartnersllc.com/api/pricing/v1/embed.js"
 *           data-site="site_xxx" data-theme="dark"></script>
 * and a live pricing grid renders, always reflecting the master table.
 */
pricingExpress.get("/v1/embed.js", async (req: Request, res: Response) => {
  const baseUrl = getBaseUrl(req);
  const js = `(function(){
  var cur = document.currentScript;
  var siteKey = cur && cur.getAttribute('data-site');
  var theme = (cur && cur.getAttribute('data-theme')) || 'auto';
  var mountId = (cur && cur.getAttribute('data-target')) || 'bbp-pricing';
  var base = ${JSON.stringify(baseUrl)};
  var url = siteKey ? base + '/api/pricing/v1/site/' + encodeURIComponent(siteKey) + '.json'
                    : base + '/api/pricing/v1/catalog.json';
  function money(s){return s;}
  function el(tag, attrs, html){var e=document.createElement(tag);if(attrs)for(var k in attrs)e.setAttribute(k,attrs[k]);if(html!=null)e.innerHTML=html;return e;}
  function render(data){
    var mount = document.getElementById(mountId);
    if(!mount){return;}
    var dark = theme==='dark';
    mount.style.fontFamily="Inter,system-ui,Arial,sans-serif";
    var grid = el('div');
    grid.style.display='grid';
    grid.style.gap='16px';
    grid.style.gridTemplateColumns='repeat(auto-fit,minmax(240px,1fr))';
    (data.packages||[]).forEach(function(p){
      var card = el('div');
      card.style.cssText='border-radius:16px;padding:20px;border:1px solid '+(dark?'rgba(255,255,255,.12)':'rgba(0,0,0,.1)')+';background:'+(dark?'#12121a':'#fff')+';color:'+(dark?'#fff':'#0b0b12')+';position:relative;';
      if(p.featured){card.style.borderColor=p.accentColor||'#f97316';card.style.boxShadow='0 12px 40px rgba(249,115,22,.18)';}
      if(p.badge){var b=el('div',null,p.badge);b.style.cssText='position:absolute;top:12px;right:12px;font-size:11px;font-weight:700;letter-spacing:.04em;text-transform:uppercase;color:#fff;background:'+(p.accentColor||'#f97316')+';padding:3px 8px;border-radius:999px;';card.appendChild(b);}
      card.appendChild(el('div',null,p.name)).style.cssText='font-weight:700;font-size:18px;margin-bottom:4px;';
      if(p.tagline){var t=el('div',null,p.tagline);t.style.cssText='font-size:13px;opacity:.7;margin-bottom:14px;';card.appendChild(t);}
      var pr=p.promo||p.price;
      var price=el('div');price.style.marginBottom='12px';
      var big=el('span',null,(pr.setup||p.price.setup));big.style.cssText='font-size:28px;font-weight:800;';
      price.appendChild(big);
      if((p.price.monthlyCents||0)>0){var mo=el('span',null,' + '+(pr.monthly||p.price.monthly)+'/mo');mo.style.cssText='font-size:14px;opacity:.75;';price.appendChild(mo);}
      card.appendChild(price);
      if(p.promo){var op=el('div',null,p.promo.label);op.style.cssText='font-size:12px;color:'+(p.accentColor||'#f97316')+';font-weight:700;margin-bottom:10px;';card.appendChild(op);}
      (p.scope||[]).slice(0,5).forEach(function(s){var li=el('div',null,'• '+s);li.style.cssText='font-size:13px;opacity:.8;margin:4px 0;';card.appendChild(li);});
      var cta=el('a',{href:p.ctaUrl,target:'_blank',rel:'noopener'},p.ctaLabel||'Get Started');
      cta.style.cssText='display:block;text-align:center;margin-top:14px;padding:10px;border-radius:10px;text-decoration:none;font-weight:700;background:'+(p.accentColor||'#f97316')+';color:#fff;';
      card.appendChild(cta);
      grid.appendChild(card);
    });
    mount.innerHTML='';mount.appendChild(grid);
    var f=el('div',null,'Live pricing by Better Business Partners');
    f.style.cssText='font-size:11px;opacity:.5;margin-top:10px;text-align:center;';
    mount.appendChild(f);
  }
  fetch(url).then(function(r){return r.json();}).then(render).catch(function(e){
    var mount=document.getElementById(mountId);if(mount){mount.innerHTML='<p style="opacity:.6">Pricing temporarily unavailable.</p>';}
  });
})();`;
  res.setHeader("Content-Type", "application/javascript; charset=utf-8");
  res.setHeader("Cache-Control", "public, max-age=300");
  res.send(js);
});
