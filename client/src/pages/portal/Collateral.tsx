/**
 * Collateral Library (/team/collateral)
 *
 * The reusable sales/portfolio asset library. Two content layers:
 *   - SHORT layer: name + one-sentence summary + tags on each card.
 *   - EXPANDED layer: full description, internal notes, features, recommended
 *     use-cases/prospects — shown only after opening a record.
 *
 * Filters: search, asset type, industry, category, capability tag, featured.
 * Add/Edit is available to all team members; visibility + partner approval +
 * delete are Scott-only (gated by trpc.pricing.canEdit).
 */
import { useMemo, useState } from "react";
import { trpc } from "@/lib/trpc";
import PortalLayout from "@/components/PortalLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { toast } from "sonner";
import {
  Loader2,
  Plus,
  Search,
  Star,
  ExternalLink,
  Pencil,
  Trash2,
  Globe,
  Eye,
  Tag,
} from "lucide-react";

const ASSET_TYPES = [
  "website", "web-app", "portfolio-example", "landing-page", "video",
  "advertisement", "report", "website-audit", "case-study", "pdf",
  "one-pager", "pricing-comparison", "proposal-template", "email-template",
  "text-template", "social-post", "qr-code", "referral-link",
  "checkout-link", "concept-website",
] as const;

const BUILD_STATUSES = ["Live", "In Build", "Needs Update", "Concept", "Archived"] as const;

const ALL = "__all__";

type CollateralRow = {
  id: number;
  slug: string;
  name: string;
  assetType: string;
  category: string;
  industry?: string | null;
  targetAudience?: string | null;
  shortSummary?: string | null;
  fullDescription?: string | null;
  primaryUrl?: string | null;
  screenshotUrl?: string | null;
  capabilityTags?: string[] | null;
  keyFeatures?: string[] | null;
  recommendedUseCases?: string[] | null;
  recommendedProspectTypes?: string[] | null;
  demonstrates?: string | null;
  internalNotes?: string | null;
  clientOwner?: string | null;
  relatedPackageSlug?: string | null;
  buildStatus: string;
  publicVisible: boolean;
  approvedForReps: boolean;
  approvedForPartners: boolean;
  featured: boolean;
};

const splitList = (s: string): string[] =>
  s.split(/[\n,]/).map(x => x.trim()).filter(Boolean);

export default function Collateral() {
  return (
    <PortalLayout>
      <CollateralInner />
    </PortalLayout>
  );
}

function CollateralInner() {
  const utils = trpc.useUtils();

  const [search, setSearch] = useState("");
  const [assetType, setAssetType] = useState<string>(ALL);
  const [industry, setIndustry] = useState<string>(ALL);
  const [capabilityTag, setCapabilityTag] = useState<string>(ALL);
  const [featuredOnly, setFeaturedOnly] = useState(false);

  const [detail, setDetail] = useState<CollateralRow | null>(null);
  const [editing, setEditing] = useState<CollateralRow | null>(null);
  const [adding, setAdding] = useState(false);

  const canEditQuery = trpc.pricing.canEdit.useQuery();
  const isOwner = canEditQuery.data?.canEdit ?? false;

  const facets = trpc.salescrm.collateralFacets.useQuery();

  const filters = useMemo(
    () => ({
      search: search.trim() || undefined,
      assetType: assetType === ALL ? undefined : assetType,
      industry: industry === ALL ? undefined : industry,
      capabilityTag: capabilityTag === ALL ? undefined : capabilityTag,
      featured: featuredOnly ? true : undefined,
    }),
    [search, assetType, industry, capabilityTag, featuredOnly],
  );

  const list = trpc.salescrm.listCollateral.useQuery(filters);
  const rows = (list.data ?? []) as CollateralRow[];

  const upsert = trpc.salescrm.upsertCollateral.useMutation({
    onSuccess: () => {
      utils.salescrm.listCollateral.invalidate();
      utils.salescrm.collateralFacets.invalidate();
      setEditing(null);
      setAdding(false);
      toast.success("Collateral asset saved");
    },
    onError: e => toast.error(e.message),
  });

  const setVisibility = trpc.salescrm.setCollateralVisibility.useMutation({
    onSuccess: () => {
      utils.salescrm.listCollateral.invalidate();
      toast.success("Visibility updated");
    },
    onError: e => toast.error(e.message),
  });

  const del = trpc.salescrm.deleteCollateral.useMutation({
    onSuccess: () => {
      utils.salescrm.listCollateral.invalidate();
      setDetail(null);
      toast.success("Collateral archived");
    },
    onError: e => toast.error(e.message),
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-extrabold tracking-tight">Collateral Library</h1>
          <p className="text-sm text-muted-foreground">
            Reusable websites, web apps, case studies, templates and portfolio examples — the building blocks for every Sales Kit.
          </p>
        </div>
        <Button onClick={() => setAdding(true)} className="bg-orange-500 hover:bg-orange-600">
          <Plus className="mr-2 h-4 w-4" /> Add Collateral
        </Button>
      </div>

      {/* Filters */}
      <div className="grid gap-3 rounded-xl border border-white/10 bg-white/[0.02] p-4 md:grid-cols-5">
        <div className="relative md:col-span-2">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search name, summary, industry, tags…"
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="pl-9"
          />
        </div>
        <Select value={assetType} onValueChange={setAssetType}>
          <SelectTrigger><SelectValue placeholder="Asset type" /></SelectTrigger>
          <SelectContent>
            <SelectItem value={ALL}>All types</SelectItem>
            {ASSET_TYPES.map(t => <SelectItem key={t} value={t}>{t}</SelectItem>)}
          </SelectContent>
        </Select>
        <Select value={industry} onValueChange={setIndustry}>
          <SelectTrigger><SelectValue placeholder="Industry" /></SelectTrigger>
          <SelectContent>
            <SelectItem value={ALL}>All industries</SelectItem>
            {(facets.data?.industries ?? []).map(i => <SelectItem key={i} value={i}>{i}</SelectItem>)}
          </SelectContent>
        </Select>
        <Select value={capabilityTag} onValueChange={setCapabilityTag}>
          <SelectTrigger><SelectValue placeholder="Capability" /></SelectTrigger>
          <SelectContent>
            <SelectItem value={ALL}>All capabilities</SelectItem>
            {(facets.data?.capabilityTags ?? []).map(t => <SelectItem key={t} value={t}>{t}</SelectItem>)}
          </SelectContent>
        </Select>
        <div className="flex items-center gap-2 md:col-span-5">
          <Switch id="featured" checked={featuredOnly} onCheckedChange={setFeaturedOnly} />
          <Label htmlFor="featured" className="text-sm text-muted-foreground">Featured only</Label>
          <span className="ml-auto text-xs text-muted-foreground">{rows.length} assets</span>
        </div>
      </div>

      {/* Grid */}
      {list.isLoading ? (
        <div className="flex justify-center py-20"><Loader2 className="h-6 w-6 animate-spin text-orange-400" /></div>
      ) : rows.length === 0 ? (
        <div className="rounded-xl border border-dashed border-white/10 py-20 text-center text-muted-foreground">
          No collateral matches your filters. <button className="text-orange-400 underline" onClick={() => setAdding(true)}>Add the first asset</button>.
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {rows.map(r => (
            <button
              key={r.id}
              onClick={() => setDetail(r)}
              className="group overflow-hidden rounded-xl border border-white/10 bg-white/[0.02] text-left transition-all hover:-translate-y-1 hover:border-orange-500/40"
            >
              <div className="relative aspect-video overflow-hidden bg-white/5">
                {r.screenshotUrl ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={r.screenshotUrl} alt={r.name} className="h-full w-full object-cover transition-transform group-hover:scale-105" />
                ) : (
                  <div className="flex h-full w-full items-center justify-center text-muted-foreground">
                    <Globe className="h-8 w-8" />
                  </div>
                )}
                {r.featured && (
                  <div className="absolute left-2 top-2 flex items-center gap-1 rounded-md bg-orange-500/90 px-2 py-0.5 text-[10px] font-bold uppercase text-white">
                    <Star className="h-3 w-3" /> Featured
                  </div>
                )}
                <div className="absolute right-2 top-2 rounded-md bg-black/60 px-2 py-0.5 text-[10px] font-medium text-white">{r.assetType}</div>
              </div>
              <div className="space-y-2 p-4">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="truncate font-bold">{r.name}</h3>
                  {r.publicVisible && <Eye className="h-3.5 w-3.5 shrink-0 text-emerald-400" />}
                </div>
                <p className="line-clamp-2 text-sm text-muted-foreground">{r.shortSummary || "—"}</p>
                <div className="flex flex-wrap gap-1 pt-1">
                  {r.industry && <Badge variant="secondary" className="text-[10px]">{r.industry}</Badge>}
                  {(r.capabilityTags ?? []).slice(0, 3).map(t => (
                    <Badge key={t} variant="outline" className="text-[10px]"><Tag className="mr-1 h-2.5 w-2.5" />{t}</Badge>
                  ))}
                </div>
              </div>
            </button>
          ))}
        </div>
      )}

      {/* Detail (expanded internal layer) */}
      <Dialog open={!!detail} onOpenChange={o => !o && setDetail(null)}>
        <DialogContent className="max-h-[90vh] max-w-2xl overflow-y-auto">
          {detail && (
            <>
              <DialogHeader>
                <DialogTitle className="flex items-center gap-2">
                  {detail.name}
                  {detail.featured && <Star className="h-4 w-4 text-orange-400" />}
                </DialogTitle>
                <DialogDescription>{detail.assetType} · {detail.category}{detail.industry ? ` · ${detail.industry}` : ""}</DialogDescription>
              </DialogHeader>

              <div className="space-y-4 text-sm">
                {detail.screenshotUrl && (
                  <img src={detail.screenshotUrl} alt={detail.name} className="w-full rounded-lg border border-white/10" />
                )}
                {detail.shortSummary && <p className="text-muted-foreground">{detail.shortSummary}</p>}
                {detail.fullDescription && (
                  <div><h4 className="mb-1 font-semibold">Full description</h4><p className="whitespace-pre-wrap text-muted-foreground">{detail.fullDescription}</p></div>
                )}
                {detail.demonstrates && (
                  <div><h4 className="mb-1 font-semibold">Demonstrates</h4><p className="whitespace-pre-wrap text-muted-foreground">{detail.demonstrates}</p></div>
                )}
                {!!(detail.keyFeatures ?? []).length && (
                  <div><h4 className="mb-1 font-semibold">Key features</h4>
                    <ul className="list-disc pl-5 text-muted-foreground">{(detail.keyFeatures ?? []).map((f, i) => <li key={i}>{f}</li>)}</ul></div>
                )}
                <div className="grid grid-cols-2 gap-3">
                  {!!(detail.recommendedUseCases ?? []).length && (
                    <div><h4 className="mb-1 font-semibold">Recommended use cases</h4>
                      <div className="flex flex-wrap gap-1">{(detail.recommendedUseCases ?? []).map(t => <Badge key={t} variant="secondary" className="text-[10px]">{t}</Badge>)}</div></div>
                  )}
                  {!!(detail.recommendedProspectTypes ?? []).length && (
                    <div><h4 className="mb-1 font-semibold">Recommended prospects</h4>
                      <div className="flex flex-wrap gap-1">{(detail.recommendedProspectTypes ?? []).map(t => <Badge key={t} variant="secondary" className="text-[10px]">{t}</Badge>)}</div></div>
                  )}
                </div>
                {detail.clientOwner && <p className="text-xs text-muted-foreground">Client / owner: {detail.clientOwner}</p>}
                {detail.relatedPackageSlug && <p className="text-xs text-muted-foreground">Linked package: <span className="font-mono">{detail.relatedPackageSlug}</span></p>}
                {detail.internalNotes && (
                  <div className="rounded-lg border border-amber-500/20 bg-amber-500/5 p-3">
                    <h4 className="mb-1 text-xs font-semibold uppercase text-amber-400">Internal notes (never shown publicly)</h4>
                    <p className="whitespace-pre-wrap text-muted-foreground">{detail.internalNotes}</p>
                  </div>
                )}

                {/* Owner-only approval toggles */}
                {isOwner && (
                  <div className="space-y-2 rounded-lg border border-white/10 p-3">
                    <h4 className="text-xs font-semibold uppercase text-muted-foreground">Approvals (owner only)</h4>
                    <div className="flex items-center justify-between"><span>Public portfolio visible</span>
                      <Switch checked={detail.publicVisible} onCheckedChange={v => { setVisibility.mutate({ id: detail.id, publicVisible: v }); setDetail({ ...detail, publicVisible: v }); }} /></div>
                    <div className="flex items-center justify-between"><span>Approved for partners</span>
                      <Switch checked={detail.approvedForPartners} onCheckedChange={v => { setVisibility.mutate({ id: detail.id, approvedForPartners: v }); setDetail({ ...detail, approvedForPartners: v }); }} /></div>
                    <div className="flex items-center justify-between"><span>Approved for reps</span>
                      <Switch checked={detail.approvedForReps} onCheckedChange={v => { setVisibility.mutate({ id: detail.id, approvedForReps: v }); setDetail({ ...detail, approvedForReps: v }); }} /></div>
                  </div>
                )}
              </div>

              <DialogFooter className="flex-wrap gap-2 sm:justify-between">
                <div className="flex gap-2">
                  {detail.primaryUrl && (
                    <a href={detail.primaryUrl} target="_blank" rel="noreferrer">
                      <Button variant="outline" className="bg-white/5"><ExternalLink className="mr-2 h-4 w-4" /> Open</Button>
                    </a>
                  )}
                  <Button variant="outline" className="bg-white/5" onClick={() => { setEditing(detail); setDetail(null); }}>
                    <Pencil className="mr-2 h-4 w-4" /> Edit
                  </Button>
                </div>
                {isOwner && (
                  <Button variant="destructive" onClick={() => del.mutate({ id: detail.id })} disabled={del.isPending}>
                    <Trash2 className="mr-2 h-4 w-4" /> Archive
                  </Button>
                )}
              </DialogFooter>
            </>
          )}
        </DialogContent>
      </Dialog>

      {/* Add / Edit form */}
      <CollateralForm
        open={adding || !!editing}
        initial={editing}
        saving={upsert.isPending}
        onClose={() => { setAdding(false); setEditing(null); }}
        onSave={data => upsert.mutate(data)}
      />
    </div>
  );
}

function CollateralForm({
  open,
  initial,
  saving,
  onClose,
  onSave,
}: {
  open: boolean;
  initial: CollateralRow | null;
  saving: boolean;
  onClose: () => void;
  onSave: (data: { name: string; [k: string]: unknown }) => void;
}) {
  return (
    <Dialog open={open} onOpenChange={o => !o && onClose()}>
      <DialogContent className="max-h-[90vh] max-w-2xl overflow-y-auto">
        <DialogHeader>
          <DialogTitle>{initial ? "Edit collateral" : "Add collateral"}</DialogTitle>
          <DialogDescription>The short summary appears on cards; the full description and notes appear only when a record is opened.</DialogDescription>
        </DialogHeader>
        <form
          id="collateral-form"
          className="space-y-3"
          onSubmit={e => {
            e.preventDefault();
            const fd = new FormData(e.currentTarget as HTMLFormElement);
            const get = (k: string) => (fd.get(k) as string)?.trim() || undefined;
            onSave({
              id: initial?.id,
              name: get("name") ?? "",
              assetType: get("assetType") ?? "website",
              category: get("category") ?? "Client Website",
              industry: get("industry"),
              targetAudience: get("targetAudience"),
              shortSummary: get("shortSummary"),
              fullDescription: get("fullDescription"),
              primaryUrl: get("primaryUrl"),
              screenshotUrl: get("screenshotUrl"),
              clientOwner: get("clientOwner"),
              relatedPackageSlug: get("relatedPackageSlug"),
              buildStatus: get("buildStatus") ?? "Live",
              demonstrates: get("demonstrates"),
              internalNotes: get("internalNotes"),
              capabilityTags: splitList(get("capabilityTags") ?? ""),
              keyFeatures: splitList(get("keyFeatures") ?? ""),
              recommendedUseCases: splitList(get("recommendedUseCases") ?? ""),
              recommendedProspectTypes: splitList(get("recommendedProspectTypes") ?? ""),
              featured: fd.get("featured") === "on",
            });
          }}
        >
          <div className="grid grid-cols-2 gap-3">
            <Field label="Name *"><Input name="name" required defaultValue={initial?.name ?? ""} /></Field>
            <Field label="Primary URL"><Input name="primaryUrl" defaultValue={initial?.primaryUrl ?? ""} placeholder="https://…" /></Field>
            <Field label="Asset type">
              <select name="assetType" defaultValue={initial?.assetType ?? "website"} className="h-9 w-full rounded-md border border-input bg-transparent px-3 text-sm">
                {ASSET_TYPES.map(t => <option key={t} value={t} className="bg-[#0d0d1a]">{t}</option>)}
              </select>
            </Field>
            <Field label="Build status">
              <select name="buildStatus" defaultValue={initial?.buildStatus ?? "Live"} className="h-9 w-full rounded-md border border-input bg-transparent px-3 text-sm">
                {BUILD_STATUSES.map(t => <option key={t} value={t} className="bg-[#0d0d1a]">{t}</option>)}
              </select>
            </Field>
            <Field label="Category"><Input name="category" defaultValue={initial?.category ?? "Client Website"} /></Field>
            <Field label="Industry"><Input name="industry" defaultValue={initial?.industry ?? ""} /></Field>
            <Field label="Target audience"><Input name="targetAudience" defaultValue={initial?.targetAudience ?? ""} /></Field>
            <Field label="Client / owner"><Input name="clientOwner" defaultValue={initial?.clientOwner ?? ""} /></Field>
            <Field label="Screenshot URL"><Input name="screenshotUrl" defaultValue={initial?.screenshotUrl ?? ""} placeholder="https://…" /></Field>
            <Field label="Related package slug"><Input name="relatedPackageSlug" defaultValue={initial?.relatedPackageSlug ?? ""} placeholder="e.g. audience-revenue-system" /></Field>
          </div>
          <Field label="Short summary (one sentence — shown on cards)"><Textarea name="shortSummary" rows={2} defaultValue={initial?.shortSummary ?? ""} /></Field>
          <Field label="Full description (expanded layer)"><Textarea name="fullDescription" rows={3} defaultValue={initial?.fullDescription ?? ""} /></Field>
          <Field label="What it demonstrates"><Textarea name="demonstrates" rows={2} defaultValue={initial?.demonstrates ?? ""} /></Field>
          <div className="grid grid-cols-2 gap-3">
            <Field label="Capability tags (comma-separated)"><Input name="capabilityTags" defaultValue={(initial?.capabilityTags ?? []).join(", ")} /></Field>
            <Field label="Key features (comma-separated)"><Input name="keyFeatures" defaultValue={(initial?.keyFeatures ?? []).join(", ")} /></Field>
            <Field label="Recommended use cases (comma-separated)"><Input name="recommendedUseCases" defaultValue={(initial?.recommendedUseCases ?? []).join(", ")} /></Field>
            <Field label="Recommended prospect types (comma-separated)"><Input name="recommendedProspectTypes" defaultValue={(initial?.recommendedProspectTypes ?? []).join(", ")} /></Field>
          </div>
          <Field label="Internal notes (never shown publicly)"><Textarea name="internalNotes" rows={2} defaultValue={initial?.internalNotes ?? ""} /></Field>
          <div className="flex items-center gap-2">
            <input type="checkbox" id="featured" name="featured" defaultChecked={initial?.featured ?? false} className="h-4 w-4" />
            <Label htmlFor="featured">Featured</Label>
          </div>
        </form>
        <DialogFooter>
          <Button variant="outline" className="bg-white/5" onClick={onClose}>Cancel</Button>
          <Button type="submit" form="collateral-form" disabled={saving} className="bg-orange-500 hover:bg-orange-600">
            {saving && <Loader2 className="mr-2 h-4 w-4 animate-spin" />} Save
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block space-y-1">
      <span className="text-xs font-medium text-muted-foreground">{label}</span>
      {children}
    </label>
  );
}
