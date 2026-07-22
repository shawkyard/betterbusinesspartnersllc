/**
 * Public prospect-facing Sales Kit page at /k/:token.
 *
 * This is what a prospect opens. It:
 *   - records an "open" on mount (tracked back to the sending rep),
 *   - drops the same first-party attribution cookies the rest of the funnel
 *     uses (bbp_share_token + bbp_ref_slug) so an eventual purchase credits
 *     the rep / partner,
 *   - shows the rep's intro, the selected collateral (each click tracked),
 *     the live-pricing snapshot (viewing it records a "pricing-view"), and a
 *     checkout button (records "checkout-start").
 *
 * No team auth — fully public.
 */
import { useEffect, useRef } from "react";
import { useParams } from "wouter";
import { trpc } from "@/lib/trpc";
import { Button } from "@/components/ui/button";
import { Loader2, ExternalLink, ArrowRight, Check } from "lucide-react";
import { Streamdown } from "streamdown";

const LOGO =
  "https://betterbusinesspartnersllc.com/manus-storage/bbp-logo-correct_983b29a2.png";

const usd = (cents: number) =>
  (cents / 100).toLocaleString("en-US", { style: "currency", currency: "USD", minimumFractionDigits: 0 });

function setCookie(name: string, value: string, days: number) {
  const expires = new Date(Date.now() + days * 864e5).toUTCString();
  document.cookie = `${name}=${encodeURIComponent(value)}; expires=${expires}; path=/; SameSite=Lax`;
}

export default function KitPage() {
  const params = useParams();
  const token = params.token ?? "";
  const { data: kit, isLoading } = trpc.salescrm.getKitByToken.useQuery(
    { token },
    { enabled: token.length > 3 },
  );
  const track = trpc.salescrm.trackKitEvent.useMutation();
  const openedRef = useRef(false);
  const pricingSeenRef = useRef(false);

  // record open + drop attribution cookies once
  useEffect(() => {
    if (kit && !openedRef.current) {
      openedRef.current = true;
      track.mutate({ token, eventType: "open" });
      setCookie("bbp_share_token", token, 90);
      setCookie("bbp_kit_token", token, 90);
      if (kit.repReferralCode) setCookie("bbp_ref_slug", kit.repReferralCode, 90);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [kit, token]);

  // record a pricing-view when the price block scrolls into view
  useEffect(() => {
    if (!kit || (!kit.priceSetupCents && !kit.priceMonthlyCents)) return;
    const el = document.getElementById("kit-pricing");
    if (!el) return;
    const io = new IntersectionObserver(
      entries => {
        for (const e of entries) {
          if (e.isIntersecting && !pricingSeenRef.current) {
            pricingSeenRef.current = true;
            track.mutate({ token, eventType: "pricing-view" });
            io.disconnect();
          }
        }
      },
      { threshold: 0.4 },
    );
    io.observe(el);
    return () => io.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [kit, token]);

  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#080810] text-white">
        <Loader2 className="h-6 w-6 animate-spin text-orange-400" />
      </div>
    );
  }

  if (!kit) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-3 bg-[#080810] px-6 text-center text-white">
        <img src={LOGO} alt="Better Business Partners" className="h-12 w-auto" />
        <h1 className="text-xl font-bold">This link is no longer available</h1>
        <p className="max-w-sm text-sm text-white/50">
          The link may have expired. Please ask your contact for a new one.
        </p>
        <Button
          className="mt-2 bg-orange-500 hover:bg-orange-600"
          onClick={() => (window.location.href = "https://betterbusinesspartnersllc.com")}
        >
          Visit Better Business Partners
        </Button>
      </div>
    );
  }

  const items = kit.items ?? [];
  const hasPricing = kit.priceSetupCents > 0 || kit.priceMonthlyCents > 0;

  const handleAssetClick = (url: string) => {
    track.mutate({ token, eventType: "click", detail: url });
    window.open(url, "_blank");
  };

  const handleCheckout = () => {
    track.mutate({ token, eventType: "checkout-start", detail: kit.packageSlug ?? undefined });
    if (kit.checkoutUrl) window.open(kit.checkoutUrl, "_blank");
  };

  return (
    <div className="min-h-screen bg-[#080810] text-white">
      {/* header */}
      <header className="border-b border-white/10">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
          <img src={LOGO} alt="Better Business Partners" className="h-10 w-auto" />
          <a
            href="https://betterbusinesspartnersllc.com"
            className="text-sm text-white/50 transition-colors hover:text-orange-400"
          >
            betterbusinesspartnersllc.com
          </a>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-6 py-10">
        {/* intro */}
        <div className="mb-10">
          <p className="text-sm font-semibold uppercase tracking-wider text-orange-400">
            Prepared for {kit.prospectCompany || kit.prospectName || "you"}
          </p>
          <h1 className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl">{kit.title}</h1>
          {kit.introMessage && (
            <div className="mt-4 max-w-2xl rounded-xl border border-white/10 bg-white/[0.03] p-4 text-white/80">
              <Streamdown>{kit.introMessage}</Streamdown>
            </div>
          )}
        </div>

        {/* collateral */}
        {items.length > 0 && (
          <section className="mb-12">
            <h2 className="mb-4 text-lg font-bold">Examples of what we can build for you</h2>
            <div className="grid gap-4 sm:grid-cols-2">
              {items.map((it: any, i: number) => (
                <button
                  key={i}
                  onClick={() => it.url && handleAssetClick(it.url)}
                  className="group overflow-hidden rounded-2xl border border-white/10 bg-[#0d0d1a] text-left transition-all hover:border-orange-500/50"
                >
                  {it.screenshotUrl ? (
                    <img src={it.screenshotUrl} alt={it.name} className="aspect-video w-full object-cover" />
                  ) : (
                    <div className="flex aspect-video w-full items-center justify-center bg-white/5 text-xs uppercase tracking-wider text-white/40">
                      {it.assetType}
                    </div>
                  )}
                  <div className="p-4">
                    <div className="flex items-center justify-between">
                      <span className="font-semibold">{it.name}</span>
                      {it.url && <ExternalLink className="h-4 w-4 text-white/40 transition-colors group-hover:text-orange-400" />}
                    </div>
                    {it.shortSummary && <p className="mt-1 text-sm text-white/50">{it.shortSummary}</p>}
                  </div>
                </button>
              ))}
            </div>
          </section>
        )}

        {/* proposal */}
        {kit.proposalHtml && (
          <section className="mb-12">
            <h2 className="mb-4 text-lg font-bold">Your proposal</h2>
            <div
              className="prose prose-invert max-w-none rounded-2xl border border-white/10 bg-white/[0.03] p-6"
              dangerouslySetInnerHTML={{ __html: kit.proposalHtml }}
            />
          </section>
        )}

        {/* pricing */}
        {hasPricing && (
          <section id="kit-pricing" className="mb-12">
            <h2 className="mb-4 text-lg font-bold">Straightforward pricing</h2>
            <div className="rounded-2xl border border-orange-500/30 bg-gradient-to-b from-orange-500/10 to-transparent p-8">
              <div className="text-sm font-semibold uppercase tracking-wider text-orange-400">
                {kit.packageName ?? "Recommended package"}
              </div>
              <div className="mt-3 flex flex-wrap items-end gap-x-6 gap-y-2">
                {kit.priceSetupCents > 0 && (
                  <div>
                    <span className="text-4xl font-extrabold">{usd(kit.priceSetupCents)}</span>
                    <span className="ml-1 text-white/50">one-time setup</span>
                  </div>
                )}
                {kit.priceMonthlyCents > 0 && (
                  <div>
                    <span className="text-4xl font-extrabold">{usd(kit.priceMonthlyCents)}</span>
                    <span className="ml-1 text-white/50">/ month</span>
                  </div>
                )}
              </div>
              {kit.checkoutUrl && (
                <Button className="mt-6 bg-orange-500 hover:bg-orange-600" size="lg" onClick={handleCheckout}>
                  Get started <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              )}
              <ul className="mt-6 space-y-2 text-sm text-white/70">
                <li className="flex items-center gap-2">
                  <Check className="h-4 w-4 text-orange-400" /> One canonical price — the same on every BBP site.
                </li>
                <li className="flex items-center gap-2">
                  <Check className="h-4 w-4 text-orange-400" /> No surprises, no hidden fees.
                </li>
              </ul>
            </div>
          </section>
        )}

        {/* footer CTA */}
        <section className="rounded-2xl border border-white/10 bg-white/[0.03] p-8 text-center">
          <h2 className="text-xl font-bold">Questions?</h2>
          <p className="mx-auto mt-2 max-w-md text-sm text-white/60">
            Reply to the message that brought you here, or reach the Better Business Partners team directly.
          </p>
          <Button
            variant="outline"
            className="mt-4 border-white/20 bg-transparent text-white hover:bg-white/10"
            onClick={() => (window.location.href = "https://betterbusinesspartnersllc.com/contact")}
          >
            Contact the team
          </Button>
        </section>
      </main>
    </div>
  );
}
