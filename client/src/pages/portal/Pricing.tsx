/**
 * Master Pricing — the single source of truth for all BBP pricing & packages.
 *
 * - Any of the 6 team members can VIEW.
 * - Only Scott (canEdit) can CHANGE prices, packages, visibility, sites, overrides.
 * - Edits here flow to: the public homepage/pricing page, every connected site
 *   (via the JSON API + embed), rep tracked links, and Stripe checkout.
 */
import { useMemo, useState } from "react";
import { trpc } from "@/lib/trpc";
import PortalLayout from "@/components/PortalLayout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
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
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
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
  CheckCircle2,
  Copy,
  DollarSign,
  Globe,
  History,
  Loader2,
  Lock,
  Pencil,
  Plus,
  ShieldCheck,
  Tag,
} from "lucide-react";

// ── helpers ──────────────────────────────────────────────────────────────────
const usd = (cents: number) =>
  (cents / 100).toLocaleString("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  });
const toCents = (dollars: string) => Math.round((parseFloat(dollars || "0") || 0) * 100);
const fromCents = (cents?: number | null) => ((cents ?? 0) / 100).toString();

type Pkg = {
  id: number;
  slug: string;
  name: string;
  internalName?: string | null;
  tagline?: string | null;
  description?: string | null;
  bestFit?: string | null;
  setupCents: number;
  monthlyCents: number;
  annualCents?: number | null;
  promoSetupCents?: number | null;
  promoMonthlyCents?: number | null;
  promoLabel?: string | null;
  scope?: string[] | null;
  audiences?: string[] | null;
  ctaLabel?: string | null;
  badge?: string | null;
  accentColor?: string | null;
  featured?: boolean | null;
  showOnWeb?: boolean | null;
  showOnPartnerSites?: boolean | null;
  showToReps?: boolean | null;
  checkoutEnabled?: boolean | null;
  checkoutMode?: string | null;
  active?: boolean | null;
  sortOrder?: number | null;
  version?: number | null;
};

const CHECKOUT_MODES = [
  { value: "payment", label: "One-time payment" },
  { value: "subscription", label: "Monthly subscription" },
  { value: "setup_plus_sub", label: "Setup + monthly" },
  { value: "contact", label: "Contact / quote only" },
];

export default function Pricing() {
  return (
    <PortalLayout>
      <PricingInner />
    </PortalLayout>
  );
}

function PricingInner() {
  const utils = trpc.useUtils();
  const canEditQ = trpc.pricing.canEdit.useQuery();
  const canEdit = !!canEditQ.data?.canEdit;

  const packagesQ = trpc.pricing.listPackages.useQuery();
  const packages = (packagesQ.data ?? []) as Pkg[];

  const [editing, setEditing] = useState<Pkg | null>(null);
  const [creating, setCreating] = useState(false);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="flex items-center gap-2 text-2xl font-extrabold tracking-tight">
            <DollarSign className="h-6 w-6 text-orange-400" />
            Master Pricing
          </h1>
          <p className="mt-1 max-w-2xl text-sm text-muted-foreground">
            The single source of truth for every package and price. Changes here update the
            homepage, all connected sites, rep links, and checkout in real time.
          </p>
        </div>
        <div className="flex items-center gap-2">
          {canEdit ? (
            <Badge className="gap-1 bg-emerald-500/15 text-emerald-300 hover:bg-emerald-500/15">
              <ShieldCheck className="h-3.5 w-3.5" /> Editor (Scott)
            </Badge>
          ) : (
            <Badge variant="secondary" className="gap-1">
              <Lock className="h-3.5 w-3.5" /> View only
            </Badge>
          )}
          {canEdit && (
            <Button onClick={() => setCreating(true)} className="gap-1 bg-orange-500 hover:bg-orange-600">
              <Plus className="h-4 w-4" /> New package
            </Button>
          )}
        </div>
      </div>

      {!canEdit && (
        <div className="rounded-lg border border-white/10 bg-white/[0.03] p-3 text-sm text-muted-foreground">
          <Lock className="mr-1 inline h-3.5 w-3.5" />
          Only the owner can change pricing. You can view everything and request a client-specific
          override from the <span className="font-medium text-foreground">Overrides</span> tab.
        </div>
      )}

      <Tabs defaultValue="packages" className="w-full">
        <TabsList>
          <TabsTrigger value="packages">Packages</TabsTrigger>
          <TabsTrigger value="overrides">Client Overrides</TabsTrigger>
          <TabsTrigger value="sites">Connected Sites</TabsTrigger>
          <TabsTrigger value="audit">Audit Log</TabsTrigger>
        </TabsList>

        {/* ── Packages ── */}
        <TabsContent value="packages" className="mt-4">
          {packagesQ.isLoading ? (
            <div className="flex items-center justify-center py-16 text-muted-foreground">
              <Loader2 className="mr-2 h-5 w-5 animate-spin" /> Loading packages…
            </div>
          ) : (
            <Card className="border-white/10 bg-white/[0.02]">
              <CardContent className="p-0">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Package</TableHead>
                      <TableHead>Setup</TableHead>
                      <TableHead>Monthly</TableHead>
                      <TableHead>Checkout</TableHead>
                      <TableHead>Visible on</TableHead>
                      <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {packages.map((p) => (
                      <TableRow key={p.id} className={p.active === false ? "opacity-50" : ""}>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <span
                              className="inline-block h-2.5 w-2.5 rounded-full"
                              style={{ background: p.accentColor || "#F97316" }}
                            />
                            <div>
                              <div className="font-semibold">{p.name}</div>
                              <div className="text-xs text-muted-foreground">{p.slug}</div>
                            </div>
                            {p.featured && (
                              <Badge className="ml-1 bg-orange-500/15 text-orange-300 hover:bg-orange-500/15">
                                Featured
                              </Badge>
                            )}
                            {p.promoLabel && (p.promoSetupCents || p.promoMonthlyCents) ? (
                              <Badge variant="secondary" className="ml-1 gap-1">
                                <Tag className="h-3 w-3" /> {p.promoLabel}
                              </Badge>
                            ) : null}
                          </div>
                        </TableCell>
                        <TableCell className="font-medium">{usd(p.setupCents)}</TableCell>
                        <TableCell className="font-medium">
                          {p.monthlyCents > 0 ? `${usd(p.monthlyCents)}/mo` : "—"}
                        </TableCell>
                        <TableCell>
                          {p.checkoutEnabled ? (
                            <Badge className="bg-emerald-500/15 text-emerald-300 hover:bg-emerald-500/15">
                              {CHECKOUT_MODES.find((m) => m.value === p.checkoutMode)?.label ?? "On"}
                            </Badge>
                          ) : (
                            <Badge variant="secondary">Contact</Badge>
                          )}
                        </TableCell>
                        <TableCell>
                          <div className="flex gap-1 text-[11px]">
                            {p.showOnWeb && <span className="rounded bg-white/5 px-1.5 py-0.5">Web</span>}
                            {p.showOnPartnerSites && (
                              <span className="rounded bg-white/5 px-1.5 py-0.5">Partners</span>
                            )}
                            {p.showToReps && <span className="rounded bg-white/5 px-1.5 py-0.5">Reps</span>}
                          </div>
                        </TableCell>
                        <TableCell className="text-right">
                          <Button
                            size="sm"
                            variant="outline"
                            className="gap-1"
                            onClick={() => setEditing(p)}
                          >
                            <Pencil className="h-3.5 w-3.5" /> {canEdit ? "Edit" : "View"}
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          )}
        </TabsContent>

        {/* ── Overrides ── */}
        <TabsContent value="overrides" className="mt-4">
          <OverridesTab canEdit={canEdit} packages={packages} />
        </TabsContent>

        {/* ── Sites ── */}
        <TabsContent value="sites" className="mt-4">
          <SitesTab canEdit={canEdit} packages={packages} />
        </TabsContent>

        {/* ── Audit ── */}
        <TabsContent value="audit" className="mt-4">
          <AuditTab />
        </TabsContent>
      </Tabs>

      {(editing || creating) && (
        <PackageDialog
          pkg={editing}
          creating={creating}
          canEdit={canEdit}
          onClose={() => {
            setEditing(null);
            setCreating(false);
          }}
          onSaved={() => {
            utils.pricing.listPackages.invalidate();
            utils.pricing.auditLog.invalidate();
            setEditing(null);
            setCreating(false);
            toast.success("Saved", { description: "Pricing updated everywhere." });
          }}
        />
      )}
    </div>
  );
}

// ── Package editor dialog ──────────────────────────────────────────────────────
function PackageDialog({
  pkg,
  creating,
  canEdit,
  onClose,
  onSaved,
}: {
  pkg: Pkg | null;
  creating: boolean;
  canEdit: boolean;
  onClose: () => void;
  onSaved: () => void;
}) {
  const create = trpc.pricing.createPackage.useMutation();
  const update = trpc.pricing.updatePackage.useMutation();

  const [form, setForm] = useState(() => ({
    slug: pkg?.slug ?? "",
    name: pkg?.name ?? "",
    tagline: pkg?.tagline ?? "",
    description: pkg?.description ?? "",
    bestFit: pkg?.bestFit ?? "",
    setup: fromCents(pkg?.setupCents),
    monthly: fromCents(pkg?.monthlyCents),
    promoSetup: fromCents(pkg?.promoSetupCents),
    promoMonthly: fromCents(pkg?.promoMonthlyCents),
    promoLabel: pkg?.promoLabel ?? "",
    scope: (pkg?.scope ?? []).join("\n"),
    audiences: (pkg?.audiences ?? []).join(", "),
    ctaLabel: pkg?.ctaLabel ?? "",
    badge: pkg?.badge ?? "",
    accentColor: pkg?.accentColor ?? "#F97316",
    featured: !!pkg?.featured,
    showOnWeb: pkg?.showOnWeb ?? true,
    showOnPartnerSites: pkg?.showOnPartnerSites ?? true,
    showToReps: pkg?.showToReps ?? true,
    checkoutEnabled: !!pkg?.checkoutEnabled,
    checkoutMode: pkg?.checkoutMode ?? "contact",
    changeNote: "",
  }));

  const set = (k: keyof typeof form, v: any) => setForm((f) => ({ ...f, [k]: v }));
  const readOnly = !canEdit;

  async function handleSave() {
    if (!form.name || !form.slug) {
      toast.error("Missing fields", { description: "Name and slug are required." });
      return;
    }
    const payload = {
      slug: form.slug,
      name: form.name,
      tagline: form.tagline || undefined,
      description: form.description || undefined,
      bestFit: form.bestFit || undefined,
      setupCents: toCents(form.setup),
      monthlyCents: toCents(form.monthly),
      promoSetupCents: toCents(form.promoSetup),
      promoMonthlyCents: toCents(form.promoMonthly),
      promoLabel: form.promoLabel || undefined,
      scope: form.scope.split("\n").map((s) => s.trim()).filter(Boolean),
      audiences: form.audiences.split(",").map((s) => s.trim()).filter(Boolean),
      ctaLabel: form.ctaLabel || undefined,
      badge: form.badge || undefined,
      accentColor: form.accentColor || undefined,
      featured: form.featured,
      showOnWeb: form.showOnWeb,
      showOnPartnerSites: form.showOnPartnerSites,
      showToReps: form.showToReps,
      checkoutEnabled: form.checkoutEnabled,
      checkoutMode: form.checkoutMode as any,
    };
    try {
      if (creating) {
        await create.mutateAsync(payload as any);
      } else if (pkg) {
        await update.mutateAsync({ id: pkg.id, changeNote: form.changeNote || undefined, patch: payload as any });
      }
      onSaved();
    } catch (e: any) {
      toast.error("Save failed", { description: e?.message ?? "Try again." });
    }
  }

  const busy = create.isPending || update.isPending;

  return (
    <Dialog open onOpenChange={(o) => !o && onClose()}>
      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-2xl">
        <DialogHeader>
          <DialogTitle>
            {creating ? "New package" : readOnly ? `View: ${pkg?.name}` : `Edit: ${pkg?.name}`}
          </DialogTitle>
          <DialogDescription>
            {readOnly
              ? "View only — ask Scott to change pricing."
              : "Changes publish to every site and checkout immediately."}
          </DialogDescription>
        </DialogHeader>

        <div className="grid gap-4 py-2">
          <div className="grid grid-cols-2 gap-3">
            <Field label="Name">
              <Input value={form.name} disabled={readOnly} onChange={(e) => set("name", e.target.value)} />
            </Field>
            <Field label="Slug (URL id)">
              <Input value={form.slug} disabled={readOnly || !creating} onChange={(e) => set("slug", e.target.value)} />
            </Field>
          </div>
          <Field label="Tagline">
            <Input value={form.tagline} disabled={readOnly} onChange={(e) => set("tagline", e.target.value)} />
          </Field>
          <Field label="Description">
            <Textarea rows={2} value={form.description} disabled={readOnly} onChange={(e) => set("description", e.target.value)} />
          </Field>

          <div className="grid grid-cols-2 gap-3">
            <Field label="Setup price ($)">
              <Input type="number" value={form.setup} disabled={readOnly} onChange={(e) => set("setup", e.target.value)} />
            </Field>
            <Field label="Monthly price ($)">
              <Input type="number" value={form.monthly} disabled={readOnly} onChange={(e) => set("monthly", e.target.value)} />
            </Field>
          </div>

          <div className="rounded-lg border border-white/10 p-3">
            <div className="mb-2 text-xs font-semibold uppercase text-muted-foreground">
              Promo (optional — leave $0 for none)
            </div>
            <div className="grid grid-cols-3 gap-3">
              <Field label="Promo setup ($)">
                <Input type="number" value={form.promoSetup} disabled={readOnly} onChange={(e) => set("promoSetup", e.target.value)} />
              </Field>
              <Field label="Promo monthly ($)">
                <Input type="number" value={form.promoMonthly} disabled={readOnly} onChange={(e) => set("promoMonthly", e.target.value)} />
              </Field>
              <Field label="Promo label">
                <Input value={form.promoLabel} disabled={readOnly} onChange={(e) => set("promoLabel", e.target.value)} />
              </Field>
            </div>
          </div>

          <Field label="What's included (one per line)">
            <Textarea rows={4} value={form.scope} disabled={readOnly} onChange={(e) => set("scope", e.target.value)} />
          </Field>

          <div className="grid grid-cols-2 gap-3">
            <Field label="Audiences (comma separated)">
              <Input value={form.audiences} disabled={readOnly} onChange={(e) => set("audiences", e.target.value)} />
            </Field>
            <Field label="CTA label">
              <Input value={form.ctaLabel} disabled={readOnly} onChange={(e) => set("ctaLabel", e.target.value)} />
            </Field>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <Field label="Checkout mode">
              <Select value={form.checkoutMode} disabled={readOnly} onValueChange={(v) => set("checkoutMode", v)}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {CHECKOUT_MODES.map((m) => (
                    <SelectItem key={m.value} value={m.value}>
                      {m.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </Field>
            <Field label="Accent color">
              <Input value={form.accentColor} disabled={readOnly} onChange={(e) => set("accentColor", e.target.value)} />
            </Field>
          </div>

          <div className="grid grid-cols-2 gap-y-2 rounded-lg border border-white/10 p-3 sm:grid-cols-4">
            <ToggleRow label="Featured" checked={form.featured} disabled={readOnly} onChange={(v) => set("featured", v)} />
            <ToggleRow label="Buyable" checked={form.checkoutEnabled} disabled={readOnly} onChange={(v) => set("checkoutEnabled", v)} />
            <ToggleRow label="Show on web" checked={form.showOnWeb} disabled={readOnly} onChange={(v) => set("showOnWeb", v)} />
            <ToggleRow label="Partner sites" checked={form.showOnPartnerSites} disabled={readOnly} onChange={(v) => set("showOnPartnerSites", v)} />
          </div>

          {!readOnly && !creating && (
            <Field label="Change note (for the audit log)">
              <Input value={form.changeNote} placeholder="e.g. Raised monthly to $449" onChange={(e) => set("changeNote", e.target.value)} />
            </Field>
          )}
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={onClose}>
            {readOnly ? "Close" : "Cancel"}
          </Button>
          {!readOnly && (
            <Button onClick={handleSave} disabled={busy} className="gap-1 bg-orange-500 hover:bg-orange-600">
              {busy ? <Loader2 className="h-4 w-4 animate-spin" /> : <CheckCircle2 className="h-4 w-4" />}
              {creating ? "Create package" : "Publish changes"}
            </Button>
          )}
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="space-y-1.5">
      <Label className="text-xs text-muted-foreground">{label}</Label>
      {children}
    </div>
  );
}

function ToggleRow({
  label,
  checked,
  disabled,
  onChange,
}: {
  label: string;
  checked: boolean;
  disabled?: boolean;
  onChange: (v: boolean) => void;
}) {
  return (
    <label className="flex items-center gap-2 text-sm">
      <Switch checked={checked} disabled={disabled} onCheckedChange={onChange} />
      {label}
    </label>
  );
}

// ── Overrides tab ───────────────────────────────────────────────────────────────
function OverridesTab({ canEdit, packages }: { canEdit: boolean; packages: Pkg[] }) {
  const utils = trpc.useUtils();
  const listQ = trpc.pricing.listOverrides.useQuery();
  const request = trpc.pricing.requestOverride.useMutation();
  const approve = trpc.pricing.approveOverride.useMutation();
  const reject = trpc.pricing.rejectOverride.useMutation();
  const [open, setOpen] = useState(false);

  const overrides = listQ.data ?? [];

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <p className="text-sm text-muted-foreground">
          Approve a custom price for a specific client. Approved overrides generate a checkout that
          charges the agreed amount.
        </p>
        <Button onClick={() => setOpen(true)} className="gap-1 bg-orange-500 hover:bg-orange-600">
          <Plus className="h-4 w-4" /> {canEdit ? "New override" : "Request override"}
        </Button>
      </div>

      <Card className="border-white/10 bg-white/[0.02]">
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Client</TableHead>
                <TableHead>Package</TableHead>
                <TableHead>Standard</TableHead>
                <TableHead>Override</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {overrides.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={6} className="py-8 text-center text-muted-foreground">
                    No overrides yet.
                  </TableCell>
                </TableRow>
              ) : (
                overrides.map((o: any) => (
                  <TableRow key={o.id}>
                    <TableCell>
                      <div className="font-medium">{o.clientName}</div>
                      <div className="text-xs text-muted-foreground">{o.clientCompany || o.clientEmail}</div>
                    </TableCell>
                    <TableCell className="text-sm">{o.packageSlug}</TableCell>
                    <TableCell className="text-sm text-muted-foreground">
                      {usd(o.standardSetupCents)}
                      {o.standardMonthlyCents > 0 ? ` + ${usd(o.standardMonthlyCents)}/mo` : ""}
                    </TableCell>
                    <TableCell className="text-sm font-semibold text-orange-300">
                      {usd(o.overrideSetupCents)}
                      {o.overrideMonthlyCents > 0 ? ` + ${usd(o.overrideMonthlyCents)}/mo` : ""}
                    </TableCell>
                    <TableCell>
                      <StatusBadge status={o.status} />
                    </TableCell>
                    <TableCell className="text-right">
                      {canEdit && o.status === "pending" ? (
                        <div className="flex justify-end gap-1">
                          <Button
                            size="sm"
                            className="bg-emerald-600 hover:bg-emerald-700"
                            onClick={async () => {
                              await approve.mutateAsync({ id: o.id });
                              utils.pricing.listOverrides.invalidate();
                              toast.success("Approved");
                            }}
                          >
                            Approve
                          </Button>
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={async () => {
                              await reject.mutateAsync({ id: o.id });
                              utils.pricing.listOverrides.invalidate();
                            }}
                          >
                            Reject
                          </Button>
                        </div>
                      ) : o.status === "approved" ? (
                        <CopyButton
                          label="Copy link"
                          value={`${window.location.origin}/pricing?override=${o.token}`}
                        />
                      ) : null}
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {open && (
        <OverrideDialog
          packages={packages}
          canEdit={canEdit}
          onClose={() => setOpen(false)}
          onSaved={() => {
            utils.pricing.listOverrides.invalidate();
            setOpen(false);
            toast.success(canEdit ? "Override approved" : "Override requested", { description: canEdit ? "Checkout link is ready." : "Scott will review it." });
          }}
        />
      )}
    </div>
  );
}

function OverrideDialog({
  packages,
  canEdit,
  onClose,
  onSaved,
}: {
  packages: Pkg[];
  canEdit: boolean;
  onClose: () => void;
  onSaved: () => void;
}) {
  const request = trpc.pricing.requestOverride.useMutation();
  const [pkgId, setPkgId] = useState<string>(packages[0]?.id?.toString() ?? "");
  const pkg = packages.find((p) => p.id.toString() === pkgId);
  const [form, setForm] = useState({
    clientName: "",
    clientCompany: "",
    clientEmail: "",
    overrideSetup: "",
    overrideMonthly: "",
    reason: "",
  });
  const set = (k: keyof typeof form, v: string) => setForm((f) => ({ ...f, [k]: v }));

  async function submit() {
    if (!pkg || !form.clientName) {
      toast.error("Missing fields", { description: "Pick a package and enter a client name." });
      return;
    }
    try {
      await request.mutateAsync({
        packageId: pkg.id,
        packageSlug: pkg.slug,
        clientName: form.clientName,
        clientCompany: form.clientCompany || undefined,
        clientEmail: form.clientEmail || "",
        standardSetupCents: pkg.setupCents,
        standardMonthlyCents: pkg.monthlyCents,
        overrideSetupCents: toCents(form.overrideSetup),
        overrideMonthlyCents: toCents(form.overrideMonthly),
        reason: form.reason || undefined,
      });
      onSaved();
    } catch (e: any) {
      toast.error("Failed", { description: e?.message ?? "Try again." });
    }
  }

  return (
    <Dialog open onOpenChange={(o) => !o && onClose()}>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>{canEdit ? "New client override" : "Request client override"}</DialogTitle>
          <DialogDescription>Set a custom price for one client on a specific package.</DialogDescription>
        </DialogHeader>
        <div className="grid gap-3 py-2">
          <Field label="Package">
            <Select value={pkgId} onValueChange={setPkgId}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {packages.map((p) => (
                  <SelectItem key={p.id} value={p.id.toString()}>
                    {p.name} — {usd(p.setupCents)}
                    {p.monthlyCents > 0 ? ` + ${usd(p.monthlyCents)}/mo` : ""}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </Field>
          <div className="grid grid-cols-2 gap-3">
            <Field label="Client name">
              <Input value={form.clientName} onChange={(e) => set("clientName", e.target.value)} />
            </Field>
            <Field label="Company">
              <Input value={form.clientCompany} onChange={(e) => set("clientCompany", e.target.value)} />
            </Field>
          </div>
          <Field label="Client email (optional)">
            <Input value={form.clientEmail} onChange={(e) => set("clientEmail", e.target.value)} />
          </Field>
          <div className="grid grid-cols-2 gap-3">
            <Field label="Override setup ($)">
              <Input type="number" value={form.overrideSetup} onChange={(e) => set("overrideSetup", e.target.value)} />
            </Field>
            <Field label="Override monthly ($)">
              <Input type="number" value={form.overrideMonthly} onChange={(e) => set("overrideMonthly", e.target.value)} />
            </Field>
          </div>
          <Field label="Reason / notes">
            <Textarea rows={2} value={form.reason} onChange={(e) => set("reason", e.target.value)} />
          </Field>
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button onClick={submit} disabled={request.isPending} className="bg-orange-500 hover:bg-orange-600">
            {request.isPending ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
            {canEdit ? "Approve override" : "Submit request"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

function StatusBadge({ status }: { status: string }) {
  if (status === "approved")
    return <Badge className="bg-emerald-500/15 text-emerald-300 hover:bg-emerald-500/15">Approved</Badge>;
  if (status === "rejected") return <Badge variant="destructive">Rejected</Badge>;
  if (status === "purchased")
    return <Badge className="bg-blue-500/15 text-blue-300 hover:bg-blue-500/15">Purchased</Badge>;
  return <Badge variant="secondary">Pending</Badge>;
}

// ── Sites tab ───────────────────────────────────────────────────────────────────
function SitesTab({ canEdit, packages }: { canEdit: boolean; packages: Pkg[] }) {
  const utils = trpc.useUtils();
  const sitesQ = trpc.pricing.listSites.useQuery();
  const createSite = trpc.pricing.createSite.useMutation();
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({ name: "", domain: "", partnerReferralCode: "" });

  const sites = sitesQ.data ?? [];
  const origin = typeof window !== "undefined" ? window.location.origin : "";

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <p className="text-sm text-muted-foreground">
          Any site here can embed the live price list. Paste the embed snippet and prices stay in sync
          automatically.
        </p>
        {canEdit && (
          <Button onClick={() => setOpen(true)} className="gap-1 bg-orange-500 hover:bg-orange-600">
            <Plus className="h-4 w-4" /> Add site
          </Button>
        )}
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {sites.map((s: any) => {
          const embed = `<div id="bbp-pricing"></div>\n<script src="${origin}/api/pricing/v1/embed.js?site=${s.siteKey}" async></script>`;
          return (
            <Card key={s.id} className="border-white/10 bg-white/[0.02]">
              <CardHeader className="pb-2">
                <CardTitle className="flex items-center gap-2 text-base">
                  <Globe className="h-4 w-4 text-orange-400" /> {s.name}
                  {s.active === false && <Badge variant="secondary">Inactive</Badge>}
                </CardTitle>
                <p className="text-xs text-muted-foreground">{s.domain}</p>
              </CardHeader>
              <CardContent className="space-y-3">
                <div>
                  <Label className="text-xs text-muted-foreground">JSON feed</Label>
                  <CopyButton label="Copy API URL" value={`${origin}/api/pricing/v1/catalog.json?site=${s.siteKey}`} full />
                </div>
                <div>
                  <Label className="text-xs text-muted-foreground">Embed snippet</Label>
                  <pre className="mt-1 overflow-x-auto rounded-md bg-black/40 p-2 text-[11px] leading-relaxed text-white/70">
                    {embed}
                  </pre>
                  <CopyButton label="Copy embed code" value={embed} full />
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {open && (
        <Dialog open onOpenChange={(o) => !o && setOpen(false)}>
          <DialogContent className="sm:max-w-md">
            <DialogHeader>
              <DialogTitle>Add connected site</DialogTitle>
              <DialogDescription>Generate an embed key for a site that should show your live prices.</DialogDescription>
            </DialogHeader>
            <div className="grid gap-3 py-2">
              <Field label="Site name">
                <Input value={form.name} onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))} />
              </Field>
              <Field label="Domain">
                <Input
                  placeholder="example.com"
                  value={form.domain}
                  onChange={(e) => setForm((f) => ({ ...f, domain: e.target.value }))}
                />
              </Field>
              <Field label="Partner referral code (optional)">
                <Input
                  value={form.partnerReferralCode}
                  onChange={(e) => setForm((f) => ({ ...f, partnerReferralCode: e.target.value }))}
                />
              </Field>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setOpen(false)}>
                Cancel
              </Button>
              <Button
                disabled={createSite.isPending}
                className="bg-orange-500 hover:bg-orange-600"
                onClick={async () => {
                  if (!form.name || !form.domain) {
                    toast.error("Missing fields");
                    return;
                  }
                  await createSite.mutateAsync({
                    name: form.name,
                    domain: form.domain,
                    partnerReferralCode: form.partnerReferralCode || undefined,
                  });
                  utils.pricing.listSites.invalidate();
                  setOpen(false);
                  setForm({ name: "", domain: "", partnerReferralCode: "" });
                  toast.success("Site added", { description: "Embed code is ready to copy." });
                }}
              >
                {createSite.isPending ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
                Add site
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      )}
    </div>
  );
}

// ── Audit tab ───────────────────────────────────────────────────────────────────
function AuditTab() {
  const auditQ = trpc.pricing.auditLog.useQuery();
  const log = auditQ.data ?? [];
  return (
    <Card className="border-white/10 bg-white/[0.02]">
      <CardHeader className="pb-2">
        <CardTitle className="flex items-center gap-2 text-base">
          <History className="h-4 w-4 text-orange-400" /> Change history
        </CardTitle>
      </CardHeader>
      <CardContent className="p-0">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>When</TableHead>
              <TableHead>Who</TableHead>
              <TableHead>Action</TableHead>
              <TableHead>Detail</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {log.length === 0 ? (
              <TableRow>
                <TableCell colSpan={4} className="py-8 text-center text-muted-foreground">
                  No changes recorded yet.
                </TableCell>
              </TableRow>
            ) : (
              log.map((e: any) => (
                <TableRow key={e.id}>
                  <TableCell className="whitespace-nowrap text-xs text-muted-foreground">
                    {new Date(e.createdAt).toLocaleString()}
                  </TableCell>
                  <TableCell className="text-sm">{e.actorUsername || "system"}</TableCell>
                  <TableCell className="text-sm font-medium">{e.action}</TableCell>
                  <TableCell className="text-sm text-muted-foreground">{e.summary}</TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}

// ── tiny copy button ──────────────────────────────────────────────────────────
function CopyButton({ label, value, full }: { label: string; value: string; full?: boolean }) {
  const [done, setDone] = useState(false);
  return (
    <Button
      size="sm"
      variant="outline"
      className={`gap-1 ${full ? "mt-1 w-full" : ""}`}
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(value);
          setDone(true);
          setTimeout(() => setDone(false), 1500);
          toast.success("Copied");
        } catch {
          toast.error("Copy failed");
        }
      }}
    >
      {done ? <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
      {label}
    </Button>
  );
}
