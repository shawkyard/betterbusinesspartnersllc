/**
 * Public prospect-facing collateral page at /s/:token.
 *
 * It records the open, then drops two first-party cookies so the eventual
 * purchase is attributed to the sending rep:
 *   - bbp_share_token : the exact share
 *   - bbp_ref_slug    : the rep's referral code (same signal the partner
 *                       program already uses, so existing checkouts credit it)
 *
 * No team auth required — this is what the prospect sees.
 */
import { useEffect } from "react";
import { useParams } from "wouter";
import { trpc } from "@/lib/trpc";
import { Button } from "@/components/ui/button";
import { Loader2, ExternalLink, ArrowRight } from "lucide-react";

const LOGO =
  "https://betterbusinesspartnersllc.com/manus-storage/bbp-logo-correct_983b29a2.png";

function setCookie(name: string, value: string, days: number) {
  const expires = new Date(Date.now() + days * 864e5).toUTCString();
  document.cookie = `${name}=${encodeURIComponent(value)}; expires=${expires}; path=/; SameSite=Lax`;
}

export default function SharePage() {
  const params = useParams();
  const token = params.token ?? "";
  const { data, isLoading } = trpc.share.view.useQuery({ token }, { enabled: token.length > 3 });

  useEffect(() => {
    if (data?.found) {
      // 90-day attribution window for collateral shares.
      setCookie("bbp_share_token", data.token, 90);
      if (data.repReferralCode) setCookie("bbp_ref_slug", data.repReferralCode, 90);
    }
  }, [data]);

  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#080810] text-white">
        <Loader2 className="h-6 w-6 animate-spin text-orange-400" />
      </div>
    );
  }

  if (!data?.found) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-3 bg-[#080810] px-6 text-center text-white">
        <img src={LOGO} alt="Better Business Partners" className="h-12 w-auto" />
        <h1 className="text-xl font-bold">This link is no longer available</h1>
        <p className="max-w-sm text-sm text-white/50">
          The share link may have expired. Please ask your contact for a new one.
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

  const videos = data.items.filter((i) => i.type === "video" || /\.(mp4|webm|mov)(\?|$)/i.test(i.url));
  const links = data.items.filter((i) => !videos.includes(i));

  return (
    <div className="min-h-screen bg-[#080810] text-white">
      <header className="border-b border-white/10 px-6 py-4">
        <div className="mx-auto flex max-w-3xl items-center justify-between">
          <img src={LOGO} alt="Better Business Partners" className="h-9 w-auto" />
          <span className="text-xs text-white/50">Shared by {data.repName}</span>
        </div>
      </header>

      <main className="mx-auto max-w-3xl space-y-8 px-6 py-10">
        <div>
          {data.prospectName && (
            <p className="text-sm text-orange-300">Hi {data.prospectName},</p>
          )}
          <h1 className="mt-1 text-3xl font-extrabold tracking-tight">
            {data.title || "A few things I put together for you"}
          </h1>
          {data.message && (
            <p className="mt-3 whitespace-pre-wrap text-white/70">{data.message}</p>
          )}
        </div>

        {videos.length > 0 && (
          <div className="space-y-5">
            {videos.map((v, i) => (
              <div key={i} className="overflow-hidden rounded-xl border border-white/10 bg-black">
                <video src={v.url} controls preload="metadata" playsInline className="aspect-video w-full" />
                <div className="px-4 py-3 text-sm font-medium">{v.label}</div>
              </div>
            ))}
          </div>
        )}

        {links.length > 0 && (
          <div className="space-y-3">
            {links.map((l, i) => (
              <a
                key={i}
                href={l.url}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between rounded-xl border border-white/10 bg-white/5 px-5 py-4 transition-colors hover:border-orange-400/40"
              >
                <span className="font-medium">{l.label}</span>
                <ExternalLink className="h-4 w-4 text-orange-300" />
              </a>
            ))}
          </div>
        )}

        {data.campaign?.landingUrl && (
          <div className="rounded-xl border border-orange-400/30 bg-orange-500/10 p-6 text-center">
            <h2 className="text-lg font-bold">Ready to see it for your business?</h2>
            <p className="mt-1 text-sm text-white/70">
              Take the next step on the {data.campaign.name} page.
            </p>
            <Button
              className="mt-4 bg-orange-500 hover:bg-orange-600"
              onClick={() => (window.location.href = data.campaign!.landingUrl!)}
            >
              Get started <ArrowRight className="ml-1.5 h-4 w-4" />
            </Button>
          </div>
        )}

        <p className="pt-4 text-center text-xs text-white/30">
          Better Business Partners LLC
        </p>
      </main>
    </div>
  );
}
