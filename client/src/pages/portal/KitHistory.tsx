/**
 * Sales Kit History — every kit a rep has built, with tracked engagement
 * (opens, clicks, pricing views, checkouts, purchases) and attributed revenue.
 *
 * "Mine only" defaults on for reps; Scott can flip to the whole team.
 */
import { useMemo, useState } from "react";
import { trpc } from "@/lib/trpc";
import PortalLayout from "@/components/PortalLayout";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { toast } from "sonner";
import {
  Copy,
  ExternalLink,
  Eye,
  MousePointerClick,
  DollarSign,
  ShoppingCart,
  Sparkles,
  TrendingUp,
  Loader2,
  Search,
} from "lucide-react";
import { useLocation } from "wouter";

const usd = (cents: number) =>
  (cents / 100).toLocaleString("en-US", { style: "currency", currency: "USD", minimumFractionDigits: 0 });

const STATUS_STYLE: Record<string, string> = {
  draft: "bg-muted text-muted-foreground",
  sent: "bg-blue-500/15 text-blue-300",
  opened: "bg-amber-500/15 text-amber-300",
  converted: "bg-green-500/15 text-green-300",
};

export default function KitHistory() {
  const [, navigate] = useLocation();
  const [mineOnly, setMineOnly] = useState(true);
  const [search, setSearch] = useState("");
  const [detailId, setDetailId] = useState<number | null>(null);

  const kits = trpc.salescrm.listKits.useQuery({ mineOnly }, { staleTime: 10_000 });
  const events = trpc.salescrm.kitEvents.useQuery(
    { salesKitId: detailId ?? 0 },
    { enabled: detailId != null },
  );

  const filtered = useMemo(() => {
    const rows = kits.data ?? [];
    if (!search.trim()) return rows;
    const q = search.toLowerCase();
    return rows.filter(
      (k: any) =>
        (k.title ?? "").toLowerCase().includes(q) ||
        (k.prospectCompany ?? "").toLowerCase().includes(q) ||
        (k.prospectName ?? "").toLowerCase().includes(q),
    );
  }, [kits.data, search]);

  const totals = useMemo(() => {
    const rows = kits.data ?? [];
    return {
      kits: rows.length,
      opens: rows.reduce((s: number, k: any) => s + k.opens, 0),
      clicks: rows.reduce((s: number, k: any) => s + k.clicks, 0),
      pricingViews: rows.reduce((s: number, k: any) => s + k.pricingViews, 0),
      purchases: rows.reduce((s: number, k: any) => s + k.purchases, 0),
      revenue: rows.reduce((s: number, k: any) => s + k.revenueCents, 0),
      commission: rows.reduce((s: number, k: any) => s + k.commissionCents, 0),
    };
  }, [kits.data]);

  const detail = (kits.data ?? []).find((k: any) => k.id === detailId);

  return (
    <PortalLayout>
      <div className="mx-auto max-w-6xl">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="text-2xl font-extrabold tracking-tight">Sales Kit History</h1>
            <p className="text-sm text-muted-foreground">Every kit you've sent, with tracked engagement and attributed revenue.</p>
          </div>
          <div className="flex items-center gap-4">
            <label className="flex items-center gap-2 text-sm text-muted-foreground">
              <Switch checked={mineOnly} onCheckedChange={setMineOnly} /> Mine only
            </label>
            <Button className="bg-orange-500 hover:bg-orange-600" onClick={() => navigate("/team/kit")}>
              <Sparkles className="mr-2 h-4 w-4" /> New Kit
            </Button>
          </div>
        </div>

        {/* totals */}
        <div className="mb-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          <Stat icon={Sparkles} label="Kits" value={String(totals.kits)} />
          <Stat icon={Eye} label="Opens" value={String(totals.opens)} />
          <Stat icon={MousePointerClick} label="Clicks" value={String(totals.clicks)} />
          <Stat icon={DollarSign} label="Pricing views" value={String(totals.pricingViews)} />
          <Stat icon={ShoppingCart} label="Purchases" value={String(totals.purchases)} />
          <Stat icon={TrendingUp} label="Revenue" value={usd(totals.revenue)} accent />
        </div>

        <div className="relative mb-4 max-w-sm">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input className="pl-9" placeholder="Search prospect or title…" value={search} onChange={e => setSearch(e.target.value)} />
        </div>

        {kits.isLoading ? (
          <div className="flex items-center gap-2 py-12 text-sm text-muted-foreground">
            <Loader2 className="h-4 w-4 animate-spin" /> Loading kits…
          </div>
        ) : filtered.length === 0 ? (
          <Card>
            <CardContent className="py-12 text-center text-sm text-muted-foreground">
              No kits yet. Click <span className="font-semibold text-foreground">New Kit</span> to build your first one.
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-3">
            {filtered.map((k: any) => {
              const url = `${window.location.origin}/k/${k.token}`;
              return (
                <Card key={k.id} className="transition-colors hover:border-orange-500/40">
                  <CardContent className="flex flex-wrap items-center gap-4 p-4">
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2">
                        <span className="truncate font-semibold">{k.title}</span>
                        <Badge className={STATUS_STYLE[k.status] ?? ""}>{k.status}</Badge>
                      </div>
                      <p className="text-xs text-muted-foreground">
                        {k.prospectCompany || k.prospectName || "—"}
                        {k.packageName ? ` · ${k.packageName}` : ""}
                        {k.repUsername ? ` · ${k.repUsername}` : ""}
                        {" · "}
                        {new Date(k.createdAt).toLocaleDateString()}
                      </p>
                    </div>
                    <div className="flex items-center gap-4 text-xs text-muted-foreground">
                      <span className="flex items-center gap-1" title="Opens">
                        <Eye className="h-3.5 w-3.5" /> {k.opens}
                      </span>
                      <span className="flex items-center gap-1" title="Clicks">
                        <MousePointerClick className="h-3.5 w-3.5" /> {k.clicks}
                      </span>
                      <span className="flex items-center gap-1" title="Pricing views">
                        <DollarSign className="h-3.5 w-3.5" /> {k.pricingViews}
                      </span>
                      <span className="flex items-center gap-1" title="Purchases">
                        <ShoppingCart className="h-3.5 w-3.5" /> {k.purchases}
                      </span>
                      {k.revenueCents > 0 && <span className="font-semibold text-green-400">{usd(k.revenueCents)}</span>}
                    </div>
                    <div className="flex items-center gap-1">
                      <Button variant="outline" size="sm" className="border-border" onClick={() => setDetailId(k.id)}>
                        Details
                      </Button>
                      <Button
                        variant="outline"
                        size="icon"
                        className="border-border"
                        onClick={() => {
                          navigator.clipboard.writeText(url);
                          toast.success("Link copied");
                        }}
                      >
                        <Copy className="h-4 w-4" />
                      </Button>
                      <Button variant="outline" size="icon" className="border-border" onClick={() => window.open(url, "_blank")}>
                        <ExternalLink className="h-4 w-4" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        )}

        {/* detail dialog */}
        <Dialog open={detailId != null} onOpenChange={o => !o && setDetailId(null)}>
          <DialogContent className="max-h-[85vh] overflow-y-auto sm:max-w-lg">
            <DialogHeader>
              <DialogTitle>{detail?.title}</DialogTitle>
            </DialogHeader>
            {detail && (
              <div className="space-y-4 text-sm">
                <div className="grid grid-cols-3 gap-2">
                  <MiniStat label="Opens" value={detail.opens} />
                  <MiniStat label="Clicks" value={detail.clicks} />
                  <MiniStat label="Pricing views" value={detail.pricingViews} />
                  <MiniStat label="Checkouts" value={detail.checkoutStarts} />
                  <MiniStat label="Purchases" value={detail.purchases} />
                  <MiniStat label="Revenue" value={usd(detail.revenueCents)} />
                </div>
                {detail.emailBody && (
                  <div>
                    <div className="mb-1 text-xs font-semibold text-muted-foreground">Email</div>
                    <div className="whitespace-pre-wrap rounded-lg border bg-muted/30 p-3 text-xs">{detail.emailBody}</div>
                  </div>
                )}
                <div>
                  <div className="mb-1 text-xs font-semibold text-muted-foreground">Event timeline</div>
                  {events.isLoading ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (events.data?.length ?? 0) === 0 ? (
                    <p className="text-xs text-muted-foreground">No events yet.</p>
                  ) : (
                    <ul className="space-y-1">
                      {(events.data ?? []).map((e: any) => (
                        <li key={e.id} className="flex items-center justify-between rounded border bg-background px-2 py-1 text-xs">
                          <span className="font-medium">{e.eventType}</span>
                          <span className="text-muted-foreground">{new Date(e.createdAt).toLocaleString()}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>
            )}
          </DialogContent>
        </Dialog>
      </div>
    </PortalLayout>
  );
}

function Stat({ icon: Icon, label, value, accent }: { icon: any; label: string; value: string; accent?: boolean }) {
  return (
    <Card>
      <CardContent className="p-4">
        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          <Icon className="h-3.5 w-3.5" /> {label}
        </div>
        <div className={`mt-1 text-xl font-extrabold ${accent ? "text-green-400" : ""}`}>{value}</div>
      </CardContent>
    </Card>
  );
}

function MiniStat({ label, value }: { label: string; value: string | number }) {
  return (
    <div className="rounded-lg border bg-muted/30 p-2 text-center">
      <div className="text-base font-bold">{value}</div>
      <div className="text-[10px] uppercase tracking-wider text-muted-foreground">{label}</div>
    </div>
  );
}
