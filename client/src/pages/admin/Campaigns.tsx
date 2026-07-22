/**
 * Admin → TikTok Campaign Short Links
 *
 * Create and manage clean branded short links for hundreds of TikTok videos.
 *   /go/{slug}  → landing page (counts clicks)
 *   /dl/{slug}  → direct video download (counts downloads)
 *
 * Labelling convention: {industry}-{NN}, e.g. "plumbing-01", "hvac-03".
 */
import { useMemo, useState } from "react";
import { Link } from "wouter";
import { trpc } from "@/lib/trpc";
import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { toast } from "sonner";
import { Loader2, Plus, Copy, ExternalLink, Check } from "lucide-react";

function originBase(): string {
  if (typeof window === "undefined") return "";
  return window.location.origin;
}

function CopyButton({ value, label }: { value: string; label: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <button
      type="button"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(value);
          setCopied(true);
          toast.success(`${label} copied`);
          setTimeout(() => setCopied(false), 1500);
        } catch {
          toast.error("Copy failed");
        }
      }}
      className="inline-flex items-center gap-1 rounded-md border border-white/15 bg-white/5 px-2 py-1 text-xs text-white/80 hover:bg-white/10"
    >
      {copied ? <Check className="h-3 w-3 text-green-400" /> : <Copy className="h-3 w-3" />}
      {label}
    </button>
  );
}

export default function Campaigns() {
  const { user, loading } = useAuth();
  const utils = trpc.useUtils();
  const [search, setSearch] = useState("");
  const [addOpen, setAddOpen] = useState(false);
  const [form, setForm] = useState({
    slug: "",
    title: "",
    industry: "",
    videoUrl: "",
    landingPath: "/tiktok-audience-revenue-engine",
  });

  const listQuery = trpc.campaigns.list.useQuery(
    { search: search || undefined },
    { enabled: !!user && user.role === "admin" }
  );

  const createMutation = trpc.campaigns.create.useMutation({
    onSuccess: () => {
      toast.success("Campaign link created");
      utils.campaigns.list.invalidate();
      setAddOpen(false);
      setForm({ slug: "", title: "", industry: "", videoUrl: "", landingPath: "/tiktok-audience-revenue-engine" });
    },
    onError: (e) => toast.error(e.message),
  });

  const updateMutation = trpc.campaigns.update.useMutation({
    onSuccess: () => utils.campaigns.list.invalidate(),
    onError: (e) => toast.error(e.message),
  });

  const base = useMemo(() => originBase(), []);

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#080810] text-white">
        <Loader2 className="animate-spin" />
      </div>
    );
  }
  if (!user || user.role !== "admin") {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#080810] text-white">
        <div className="text-center">
          <h1 className="mb-3 text-2xl font-bold">Admin access required</h1>
          <p className="mb-6 text-white/60">Sign in with an admin account to manage campaign links.</p>
          <Link href="/" className="text-orange-400 underline">Back to homepage</Link>
        </div>
      </div>
    );
  }

  const items = listQuery.data?.items ?? [];
  const total = listQuery.data?.total ?? 0;

  return (
    <div className="min-h-screen bg-[#080810] px-6 py-10 text-white">
      <div className="mx-auto max-w-6xl">
        {/* Header */}
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <Link href="/admin" className="text-xs text-white/40 hover:text-white/60">← Admin</Link>
            <h1 className="mt-2 text-3xl font-extrabold">TikTok Campaign Links</h1>
            <p className="mt-1 text-sm text-white/50">
              {total.toLocaleString()} link{total === 1 ? "" : "s"} · clean /go + /dl short links on your branded domain
            </p>
          </div>
          <Button onClick={() => setAddOpen(true)} className="bg-orange-500 hover:bg-orange-600">
            <Plus className="mr-2 h-4 w-4" /> New Campaign Link
          </Button>
        </div>

        {/* Naming convention hint */}
        <div className="mb-6 rounded-xl border border-white/10 bg-white/[0.03] p-4 text-sm text-white/60">
          <span className="font-semibold text-white/80">Labelling convention:</span>{" "}
          <code className="rounded bg-white/10 px-1.5 py-0.5 text-orange-300">{`{industry}-{NN}`}</code> — e.g.{" "}
          <code className="rounded bg-white/10 px-1.5 py-0.5">plumbing-01</code>,{" "}
          <code className="rounded bg-white/10 px-1.5 py-0.5">hvac-03</code>,{" "}
          <code className="rounded bg-white/10 px-1.5 py-0.5">roofing-12</code>. Lowercase, hyphens only.
        </div>

        {/* Search */}
        <div className="mb-6 max-w-sm">
          <Input
            placeholder="Search by slug, title, or industry…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="border-white/15 bg-white/5 text-white placeholder:text-white/30"
          />
        </div>

        {/* List */}
        {listQuery.isLoading ? (
          <div className="flex justify-center py-20"><Loader2 className="animate-spin text-white/40" /></div>
        ) : items.length === 0 ? (
          <div className="rounded-xl border border-dashed border-white/15 py-20 text-center text-white/40">
            No campaign links yet. Create your first one to get a clean short link.
          </div>
        ) : (
          <div className="space-y-3">
            {items.map((c) => {
              const goUrl = `${base}/go/${c.slug}`;
              const dlUrl = `${base}/dl/${c.slug}`;
              return (
                <div
                  key={c.id}
                  className="rounded-xl border border-white/10 bg-white/[0.04] p-4"
                >
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-sm font-bold text-orange-300">/{c.slug}</span>
                        {c.industry && (
                          <span className="rounded-full bg-white/10 px-2 py-0.5 text-[10px] uppercase tracking-wide text-white/50">
                            {c.industry}
                          </span>
                        )}
                        {!c.active && (
                          <span className="rounded-full bg-red-500/20 px-2 py-0.5 text-[10px] uppercase tracking-wide text-red-300">
                            inactive
                          </span>
                        )}
                      </div>
                      <div className="mt-1 text-sm text-white/80">{c.title}</div>
                      <div className="mt-2 flex flex-wrap items-center gap-2">
                        <CopyButton value={goUrl} label="Copy /go link" />
                        <CopyButton value={dlUrl} label="Copy /dl link" />
                        <a
                          href={goUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 rounded-md border border-white/15 bg-white/5 px-2 py-1 text-xs text-white/80 hover:bg-white/10"
                        >
                          <ExternalLink className="h-3 w-3" /> Open
                        </a>
                      </div>
                    </div>
                    <div className="flex items-center gap-4 text-right">
                      <div>
                        <div className="text-lg font-bold">{c.clicks.toLocaleString()}</div>
                        <div className="text-[10px] uppercase tracking-wide text-white/40">clicks</div>
                      </div>
                      <div>
                        <div className="text-lg font-bold">{c.downloads.toLocaleString()}</div>
                        <div className="text-[10px] uppercase tracking-wide text-white/40">downloads</div>
                      </div>
                      <div className="flex flex-col items-center gap-1">
                        <Switch
                          checked={c.active}
                          onCheckedChange={(v) => updateMutation.mutate({ id: c.id, active: v })}
                        />
                        <span className="text-[10px] uppercase tracking-wide text-white/40">active</span>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Add dialog */}
      <Dialog open={addOpen} onOpenChange={setAddOpen}>
        <DialogContent className="border-white/10 bg-[#0d0d1a] text-white">
          <DialogHeader>
            <DialogTitle>New Campaign Link</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <Label className="text-white/70">Slug (the short code)</Label>
              <Input
                placeholder="plumbing-01"
                value={form.slug}
                onChange={(e) => setForm({ ...form, slug: e.target.value })}
                className="border-white/15 bg-white/5 text-white placeholder:text-white/30"
              />
              <p className="mt-1 text-xs text-white/40">
                Becomes {base}/go/<span className="text-orange-300">{form.slug || "your-slug"}</span>
              </p>
            </div>
            <div>
              <Label className="text-white/70">Internal label / title</Label>
              <Input
                placeholder="Plumbing — pain-point hook v1"
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
                className="border-white/15 bg-white/5 text-white placeholder:text-white/30"
              />
            </div>
            <div>
              <Label className="text-white/70">Industry (optional)</Label>
              <Input
                placeholder="plumbing"
                value={form.industry}
                onChange={(e) => setForm({ ...form, industry: e.target.value })}
                className="border-white/15 bg-white/5 text-white placeholder:text-white/30"
              />
            </div>
            <div>
              <Label className="text-white/70">Video URL (for the /dl download)</Label>
              <Input
                placeholder="/manus-storage/your-video.mp4 or https://…"
                value={form.videoUrl}
                onChange={(e) => setForm({ ...form, videoUrl: e.target.value })}
                className="border-white/15 bg-white/5 text-white placeholder:text-white/30"
              />
            </div>
            <div>
              <Label className="text-white/70">Landing path (for the /go redirect)</Label>
              <Input
                placeholder="/tiktok-audience-revenue-engine"
                value={form.landingPath}
                onChange={(e) => setForm({ ...form, landingPath: e.target.value })}
                className="border-white/15 bg-white/5 text-white placeholder:text-white/30"
              />
            </div>
            <Button
              className="w-full bg-orange-500 hover:bg-orange-600"
              disabled={!form.slug || !form.title || createMutation.isPending}
              onClick={() =>
                createMutation.mutate({
                  slug: form.slug,
                  title: form.title,
                  industry: form.industry || undefined,
                  videoUrl: form.videoUrl || undefined,
                  landingPath: form.landingPath || "/tiktok-audience-revenue-engine",
                  active: true,
                })
              }
            >
              {createMutation.isPending ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
              Create Link
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
