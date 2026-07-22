/**
 * Partner Dashboard — /p/:slug/dashboard?token=...
 *
 * Token-gated dashboard for a referral partner. Replaces every Rewardful UI
 * surface with first-party Stripe Connect onboarding + a live commission ledger.
 *
 * Surfaces:
 *  - Connect onboarding CTA (creates / refreshes a Stripe Express account)
 *  - Live status badge: none / pending / active / restricted
 *  - Pending commission balance ($) + per-charge ledger
 *  - Re-issue onboarding link if it expired
 *  - Empty state for brand-new partners
 */
import { useEffect, useMemo } from "react";
import { useParams, useSearch, Link } from "wouter";
import { trpc } from "@/lib/trpc";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Loader2, ArrowRight, Wallet, ShieldCheck, AlertTriangle, RefreshCw, CheckCircle2 } from "lucide-react";
import { toast } from "sonner";
import TapAndEarnShareKit from "@/components/TapAndEarnShareKit";

function dollars(cents: number): string {
  return `$${(cents / 100).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
}

function ConnectStatusBadge({ status }: { status: "none" | "pending" | "active" | "restricted" }) {
  const map = {
    none: { label: "Not connected", cls: "bg-white/10 text-white/70 border-white/15" },
    pending: { label: "Onboarding", cls: "bg-amber-500/15 text-amber-300 border-amber-500/30" },
    active: { label: "Ready for payouts", cls: "bg-emerald-500/15 text-emerald-300 border-emerald-500/30" },
    restricted: { label: "Restricted by Stripe", cls: "bg-rose-500/15 text-rose-300 border-rose-500/30" },
  } as const;
  const m = map[status];
  return (
    <Badge variant="outline" className={`${m.cls} border`}>{m.label}</Badge>
  );
}

export default function PartnerDashboard() {
  const params = useParams<{ slug: string }>();
  const search = useSearch();
  const slug = params.slug;
  const token = useMemo(() => new URLSearchParams(search).get("token") ?? "", [search]);
  const onboardedFlag = useMemo(() => new URLSearchParams(search).get("onboarded"), [search]);

  const utils = trpc.useUtils();
  const dashboard = trpc.partnerPayouts.getDashboard.useQuery(
    { slug: slug!, token },
    { enabled: Boolean(slug && token), retry: false }
  );

  const refreshStatus = trpc.partnerPayouts.refreshConnectStatus.useMutation({
    onSuccess: () => utils.partnerPayouts.getDashboard.invalidate(),
  });

  const createLink = trpc.partnerPayouts.createOnboardingLink.useMutation({
    onSuccess: ({ url }) => {
      toast.success("Opening Stripe…");
      window.open(url, "_self");
    },
    onError: (e) => toast.error(e.message),
  });

  // When the partner returns from Stripe onboarding, immediately re-sync status.
  useEffect(() => {
    if (onboardedFlag && slug && token) {
      refreshStatus.mutate({ slug, token });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [onboardedFlag]);

  if (!token) {
    return (
      <div className="mx-auto max-w-2xl px-6 py-24 text-center">
        <h1 className="text-2xl font-bold">Partner dashboard link is missing its token.</h1>
        <p className="mt-2 text-white/60">
          Use the link emailed to you after signup, or contact support and we'll resend it.
        </p>
        <Link href="/refer/join">
          <Button className="mt-6 bg-orange-500 hover:bg-orange-600">Sign up as a partner</Button>
        </Link>
      </div>
    );
  }

  if (dashboard.isLoading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <Loader2 className="h-6 w-6 animate-spin text-white/40" />
      </div>
    );
  }

  if (dashboard.error || !dashboard.data) {
    return (
      <div className="mx-auto max-w-2xl px-6 py-24 text-center">
        <h1 className="text-2xl font-bold">We couldn't load your dashboard.</h1>
        <p className="mt-2 text-white/60">{dashboard.error?.message ?? "Unknown error"}</p>
      </div>
    );
  }

  const d = dashboard.data;
  const connectStatus = d.connectStatus ?? "none";

  return (
    <div className="mx-auto max-w-5xl px-6 py-12">
      <header className="mb-8 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <div className="text-xs font-semibold uppercase tracking-wider text-orange-300">
            Partner Dashboard
          </div>
          <h1 className="mt-1 text-3xl font-extrabold leading-tight">{d.fullName}</h1>
          <p className="text-sm text-white/55">@{d.slug} · {d.email}</p>
        </div>
        <div className="flex items-center gap-3">
          <ConnectStatusBadge status={connectStatus} />
          <Button
            size="sm"
            variant="outline"
            onClick={() => refreshStatus.mutate({ slug: slug!, token })}
            disabled={refreshStatus.isPending}
            className="border-white/15 bg-transparent text-white hover:bg-white/10"
          >
            {refreshStatus.isPending ? (
              <Loader2 className="mr-1.5 h-3.5 w-3.5 animate-spin" />
            ) : (
              <RefreshCw className="mr-1.5 h-3.5 w-3.5" />
            )}
            Refresh
          </Button>
        </div>
      </header>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        <Card className="border-white/10 bg-white/[0.03] md:col-span-2">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <ShieldCheck className="h-4 w-4 text-emerald-300" /> Stripe Connect Payouts
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3 text-sm">
            {connectStatus === "active" ? (
              <div className="flex items-start gap-3 rounded-lg border border-emerald-500/20 bg-emerald-500/5 p-3 text-emerald-200">
                <CheckCircle2 className="mt-0.5 h-5 w-5" />
                <div>
                  <div className="font-semibold">You're ready to receive payouts.</div>
                  <div className="text-emerald-200/80">
                    Commissions hit your bank automatically when we run the next payout batch.
                  </div>
                </div>
              </div>
            ) : connectStatus === "restricted" ? (
              <div className="flex items-start gap-3 rounded-lg border border-rose-500/20 bg-rose-500/5 p-3 text-rose-200">
                <AlertTriangle className="mt-0.5 h-5 w-5" />
                <div>
                  <div className="font-semibold">Stripe needs more info before they'll release payouts.</div>
                  <div className="text-rose-200/80">
                    Reopen the Stripe onboarding flow below to fix the flagged items.
                  </div>
                </div>
              </div>
            ) : (
              <p className="text-white/70">
                We pay partners directly through Stripe Connect Express — no third-party platform, no monthly fee,
                no email-verification gauntlet. It takes about 60 seconds.
              </p>
            )}
            <Button
              onClick={() =>
                createLink.mutate({
                  slug: slug!,
                  token,
                  origin: window.location.origin,
                })
              }
              disabled={createLink.isPending}
              className="bg-orange-500 hover:bg-orange-600"
            >
              {createLink.isPending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              {connectStatus === "none"
                ? "Start Stripe Onboarding"
                : connectStatus === "active"
                  ? "Manage Stripe Account"
                  : "Continue Onboarding"}
              <ArrowRight className="ml-1.5 h-4 w-4" />
            </Button>
          </CardContent>
        </Card>

        <Card className="border-white/10 bg-white/[0.03]">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <Wallet className="h-4 w-4 text-orange-300" /> Pending Balance
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-4xl font-extrabold tracking-tight">{dollars(d.pendingCents)}</div>
            <div className="mt-1 text-xs text-white/50">
              Across {d.commissions.filter((c) => c.status !== "paid" && c.status !== "voided").length} unpaid charge(s)
            </div>
          </CardContent>
        </Card>
      </div>

      <Card className="mt-6 border-white/10 bg-white/[0.03]">
        <CardHeader>
          <CardTitle className="text-base">Commission Ledger</CardTitle>
        </CardHeader>
        <CardContent>
          {d.commissions.length === 0 ? (
            <div className="rounded-lg border border-dashed border-white/10 bg-white/[0.02] p-8 text-center text-sm text-white/55">
              No commissions yet. Once your prospects subscribe, every charge they make will land here automatically.
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[680px] text-left text-sm">
                <thead className="text-xs uppercase text-white/40">
                  <tr>
                    <th className="px-3 py-2 font-medium">Date</th>
                    <th className="px-3 py-2 font-medium">Charge</th>
                    <th className="px-3 py-2 font-medium">Customer paid</th>
                    <th className="px-3 py-2 font-medium">Your share</th>
                    <th className="px-3 py-2 font-medium">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {d.commissions.map((c) => (
                    <tr key={c.id}>
                      <td className="px-3 py-2 text-white/70">
                        {new Date(c.createdAt).toLocaleDateString()}
                      </td>
                      <td className="px-3 py-2">
                        <span className="rounded-md bg-white/5 px-1.5 py-0.5 font-mono text-xs">
                          {c.chargeType}
                        </span>
                        {c.monthIndex > 0 && (
                          <span className="ml-2 text-xs text-white/50">m{c.monthIndex}</span>
                        )}
                      </td>
                      <td className="px-3 py-2">{dollars(c.grossAmountCents)}</td>
                      <td className="px-3 py-2 font-semibold text-orange-200">
                        {dollars(c.commissionAmountCents)}
                      </td>
                      <td className="px-3 py-2">
                        <Badge
                          variant="outline"
                          className={
                            c.status === "paid"
                              ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-300"
                              : c.status === "voided"
                                ? "border-white/15 bg-white/5 text-white/50 line-through"
                                : "border-amber-500/30 bg-amber-500/10 text-amber-300"
                          }
                        >
                          {c.status}
                        </Badge>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </CardContent>
      </Card>

      <div className="mt-8">
        <TapAndEarnShareKit slug={d.slug} fullName={d.fullName} />
      </div>

      <p className="mt-8 text-center text-xs text-white/40">
        Refer &amp; Earn: <span className="font-semibold text-white/70">30%</span> of every $495 setup
        (paid 30 days after the card clears) and <span className="font-semibold text-white/70">10%</span>
        of every $495/mo invoice for the <span className="font-semibold text-white/70">lifetime</span> of
        the customer (paid quarterly). Stays active as long as you bring in at least one paying referral
        of $3,000+ each year.
      </p>
    </div>
  );
}
