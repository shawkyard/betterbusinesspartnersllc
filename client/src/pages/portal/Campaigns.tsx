/**
 * Portal Campaigns hub — each campaign groups its marketing videos, the landing
 * page, ad scripts/copy, and segmented performance metrics (clicks, sign-ups,
 * revenue, conversion). Reps can copy any asset link or open the Share Center
 * to send the whole campaign to a prospect with attribution.
 */
import { useMemo, useState } from "react";
import { trpc } from "@/lib/trpc";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { toast } from "sonner";
import {
  ArrowLeft,
  Check,
  Copy,
  ExternalLink,
  Loader2,
  Megaphone,
  Play,
  Send,
} from "lucide-react";
import { ShareDialog } from "./_ShareDialog";
import PortalLayout from "@/components/PortalLayout";

type CampaignVideo = { label: string; url: string; thumbnail?: string; kind?: string };
type CampaignScript = { label: string; body: string; kind?: string };

function CopyButton({ value, label }: { value: string; label?: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <Button
      variant="outline"
      size="sm"
      className="h-8 gap-1.5 border-white/15 bg-white/5 text-xs"
      onClick={() => {
        navigator.clipboard.writeText(value);
        setCopied(true);
        toast.success("Copied to clipboard");
        setTimeout(() => setCopied(false), 1500);
      }}
    >
      {copied ? <Check className="h-3.5 w-3.5 text-green-400" /> : <Copy className="h-3.5 w-3.5" />}
      {label ?? "Copy"}
    </Button>
  );
}

function money(cents: number) {
  return `$${(cents / 100).toLocaleString(undefined, { maximumFractionDigits: 0 })}`;
}
function pct(n: number, d: number) {
  if (!d) return "—";
  return `${((n / d) * 100).toFixed(1)}%`;
}

export default function Campaigns() {
  return (
    <PortalLayout>
      <CampaignsInner />
    </PortalLayout>
  );
}

function CampaignsInner() {
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const list = trpc.portal.listCampaigns.useQuery();

  if (selectedId != null) {
    return <CampaignDetail id={selectedId} onBack={() => setSelectedId(null)} />;
  }

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="flex items-center gap-2 text-2xl font-extrabold tracking-tight">
            <Megaphone className="h-6 w-6 text-orange-400" /> Campaigns
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Everything for each campaign in one place — videos, landing page, scripts, and
            segmented results. Show it off to prospects and share it with attribution.
          </p>
        </div>
      </div>

      {list.isLoading ? (
        <div className="flex justify-center py-16">
          <Loader2 className="h-6 w-6 animate-spin text-orange-400" />
        </div>
      ) : !list.data?.length ? (
        <Card className="border-white/10 bg-white/5">
          <CardContent className="py-12 text-center text-sm text-muted-foreground">
            No campaigns yet.
          </CardContent>
        </Card>
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {list.data.map((c) => {
            const videos = (c.videos ?? []) as CampaignVideo[];
            return (
              <Card
                key={c.id}
                className="cursor-pointer border-white/10 bg-white/5 transition-colors hover:border-orange-400/40"
                onClick={() => setSelectedId(c.id)}
              >
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between gap-2">
                    <Badge variant="outline" className="border-orange-400/30 text-orange-300">
                      {c.channel}
                    </Badge>
                    <Badge
                      variant="outline"
                      className={
                        c.status === "Active"
                          ? "border-green-400/30 text-green-300"
                          : "border-white/20 text-white/60"
                      }
                    >
                      {c.status}
                    </Badge>
                  </div>
                  <CardTitle className="mt-2 text-lg">{c.name}</CardTitle>
                  {c.tagline && (
                    <p className="text-sm text-muted-foreground">{c.tagline}</p>
                  )}
                </CardHeader>
                <CardContent className="space-y-3">
                  {videos[0]?.thumbnail && (
                    <div className="relative overflow-hidden rounded-lg border border-white/10">
                      <img
                        src={videos[0].thumbnail}
                        alt={videos[0].label}
                        className="h-36 w-full object-cover"
                      />
                      <div className="absolute inset-0 flex items-center justify-center bg-black/30">
                        <Play className="h-10 w-10 text-white/90" fill="white" />
                      </div>
                    </div>
                  )}
                  <div className="flex items-center justify-between text-xs text-muted-foreground">
                    <span>{videos.length} video{videos.length === 1 ? "" : "s"}</span>
                    {c.offer && <span className="font-medium text-orange-300">{c.offer}</span>}
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
}

function CampaignDetail({ id, onBack }: { id: number; onBack: () => void }) {
  const { data, isLoading } = trpc.portal.getCampaign.useQuery({ id });
  const [shareOpen, setShareOpen] = useState(false);

  const items = useMemo(() => {
    if (!data?.campaign) return [];
    const c = data.campaign;
    const videos = (c.videos ?? []) as CampaignVideo[];
    const out: Array<{ type: string; label: string; url: string }> = [];
    if (c.landingUrl) out.push({ type: "landing", label: `${c.name} — Landing Page`, url: c.landingUrl });
    videos.forEach((v) => out.push({ type: "video", label: v.label, url: v.url }));
    return out;
  }, [data]);

  if (isLoading) {
    return (
      <div className="flex justify-center py-16">
        <Loader2 className="h-6 w-6 animate-spin text-orange-400" />
      </div>
    );
  }
  if (!data?.campaign) {
    return (
      <div className="mx-auto max-w-4xl">
        <Button variant="outline" onClick={onBack} className="mb-4 border-white/15 bg-white/5">
          <ArrowLeft className="mr-1 h-4 w-4" /> Back
        </Button>
        <p className="text-sm text-muted-foreground">Campaign not found.</p>
      </div>
    );
  }

  const c = data.campaign;
  const videos = (c.videos ?? []) as CampaignVideo[];
  const scripts = (c.scripts ?? []) as CampaignScript[];
  const segments = data.segments ?? [];

  const totals = segments.reduce(
    (acc, s) => ({
      impressions: acc.impressions + (s.impressions ?? 0),
      clicks: acc.clicks + (s.clicks ?? 0),
      signups: acc.signups + (s.signups ?? 0),
      customers: acc.customers + (s.customers ?? 0),
      revenueCents: acc.revenueCents + (s.revenueCents ?? 0),
    }),
    { impressions: 0, clicks: 0, signups: 0, customers: 0, revenueCents: 0 },
  );

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Button variant="outline" onClick={onBack} className="border-white/15 bg-white/5">
          <ArrowLeft className="mr-1 h-4 w-4" /> All campaigns
        </Button>
        <Button className="bg-orange-500 hover:bg-orange-600" onClick={() => setShareOpen(true)}>
          <Send className="mr-1.5 h-4 w-4" /> Share to a prospect
        </Button>
      </div>

      <div>
        <div className="flex flex-wrap items-center gap-2">
          <Badge variant="outline" className="border-orange-400/30 text-orange-300">
            {c.channel}
          </Badge>
          <Badge
            variant="outline"
            className={
              c.status === "Active"
                ? "border-green-400/30 text-green-300"
                : "border-white/20 text-white/60"
            }
          >
            {c.status}
          </Badge>
          {c.offer && (
            <Badge variant="outline" className="border-white/15 text-white/70">
              {c.offer}
            </Badge>
          )}
        </div>
        <h1 className="mt-2 text-2xl font-extrabold tracking-tight">{c.name}</h1>
        {c.tagline && <p className="mt-1 text-muted-foreground">{c.tagline}</p>}
      </div>

      {/* Landing page */}
      {c.landingUrl && (
        <Card className="border-white/10 bg-white/5">
          <CardHeader className="pb-2">
            <CardTitle className="text-base">Landing Page</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-wrap items-center gap-2">
            <code className="flex-1 truncate rounded bg-black/40 px-3 py-2 text-xs text-white/80">
              {c.landingUrl}
            </code>
            <CopyButton value={c.landingUrl} label="Copy link" />
            <Button
              variant="outline"
              size="sm"
              className="h-8 gap-1.5 border-white/15 bg-white/5 text-xs"
              onClick={() => window.open(c.landingUrl!, "_blank")}
            >
              <ExternalLink className="h-3.5 w-3.5" /> Open
            </Button>
          </CardContent>
        </Card>
      )}

      {/* Videos */}
      {videos.length > 0 && (
        <div>
          <h2 className="mb-3 text-lg font-bold">Marketing Videos</h2>
          <div className="grid gap-4 md:grid-cols-2">
            {videos.map((v, i) => (
              <Card key={i} className="overflow-hidden border-white/10 bg-white/5">
                <video
                  src={v.url}
                  poster={v.thumbnail}
                  controls
                  preload="metadata"
                  playsInline
                  className="aspect-video w-full bg-black"
                />
                <CardContent className="space-y-2 pt-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-medium">{v.label}</span>
                    {v.kind && (
                      <Badge variant="outline" className="border-white/15 text-[10px] text-white/60">
                        {v.kind}
                      </Badge>
                    )}
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <CopyButton value={v.url} label="Copy link" />
                    <Button
                      variant="outline"
                      size="sm"
                      className="h-8 gap-1.5 border-white/15 bg-white/5 text-xs"
                      onClick={() => window.open(v.url, "_blank")}
                    >
                      <ExternalLink className="h-3.5 w-3.5" /> Open
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      )}

      {/* Scripts */}
      {scripts.length > 0 && (
        <div>
          <h2 className="mb-3 text-lg font-bold">Scripts & Copy</h2>
          <div className="grid gap-3 md:grid-cols-2">
            {scripts.map((s, i) => (
              <Card key={i} className="border-white/10 bg-white/5">
                <CardHeader className="flex flex-row items-center justify-between gap-2 pb-2">
                  <CardTitle className="text-sm">{s.label}</CardTitle>
                  <CopyButton value={s.body} />
                </CardHeader>
                <CardContent>
                  <p className="whitespace-pre-wrap text-sm text-white/70">{s.body}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      )}

      {/* Segmented metrics */}
      <div>
        <h2 className="mb-3 text-lg font-bold">Performance by Segment</h2>
        <Card className="border-white/10 bg-white/5">
          <CardContent className="overflow-x-auto p-0">
            <Table>
              <TableHeader>
                <TableRow className="border-white/10 hover:bg-transparent">
                  <TableHead>Segment</TableHead>
                  <TableHead className="text-right">Impressions</TableHead>
                  <TableHead className="text-right">Clicks</TableHead>
                  <TableHead className="text-right">CTR</TableHead>
                  <TableHead className="text-right">Sign-ups</TableHead>
                  <TableHead className="text-right">Customers</TableHead>
                  <TableHead className="text-right">Conv.</TableHead>
                  <TableHead className="text-right">Revenue</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {segments.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={8} className="py-8 text-center text-sm text-muted-foreground">
                      No metrics recorded yet.
                    </TableCell>
                  </TableRow>
                ) : (
                  segments.map((s) => (
                    <TableRow key={s.id} className="border-white/10">
                      <TableCell className="font-medium">{s.segment}</TableCell>
                      <TableCell className="text-right">{(s.impressions ?? 0).toLocaleString()}</TableCell>
                      <TableCell className="text-right">{(s.clicks ?? 0).toLocaleString()}</TableCell>
                      <TableCell className="text-right">{pct(s.clicks ?? 0, s.impressions ?? 0)}</TableCell>
                      <TableCell className="text-right">{(s.signups ?? 0).toLocaleString()}</TableCell>
                      <TableCell className="text-right">{(s.customers ?? 0).toLocaleString()}</TableCell>
                      <TableCell className="text-right">{pct(s.customers ?? 0, s.clicks ?? 0)}</TableCell>
                      <TableCell className="text-right font-medium text-green-300">
                        {money(s.revenueCents ?? 0)}
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
              {segments.length > 0 && (
                <tfoot>
                  <TableRow className="border-white/10 bg-white/5 font-semibold">
                    <TableCell>Total</TableCell>
                    <TableCell className="text-right">{totals.impressions.toLocaleString()}</TableCell>
                    <TableCell className="text-right">{totals.clicks.toLocaleString()}</TableCell>
                    <TableCell className="text-right">{pct(totals.clicks, totals.impressions)}</TableCell>
                    <TableCell className="text-right">{totals.signups.toLocaleString()}</TableCell>
                    <TableCell className="text-right">{totals.customers.toLocaleString()}</TableCell>
                    <TableCell className="text-right">{pct(totals.customers, totals.clicks)}</TableCell>
                    <TableCell className="text-right text-green-300">{money(totals.revenueCents)}</TableCell>
                  </TableRow>
                </tfoot>
              )}
            </Table>
          </CardContent>
        </Card>
      </div>

      <ShareDialog
        open={shareOpen}
        onOpenChange={setShareOpen}
        campaignId={c.id}
        defaultTitle={c.name}
        presetItems={items}
      />
    </div>
  );
}
