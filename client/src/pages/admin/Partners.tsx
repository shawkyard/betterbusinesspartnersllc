/**
 * Admin → Referral Partners
 *
 * Manages up to 10,000 partners. Powers:
 *  - List view with search, status filter, pagination
 *  - Single-partner create form
 *  - CSV bulk import (1K rows per batch; client auto-batches for 10K)
 *  - Approve / pause / reject actions
 *  - Edit Stripe Connect Express account + onboarding status per partner
 */
import { useMemo, useState } from "react";
import { Link } from "wouter";
import { trpc } from "@/lib/trpc";
import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { toast } from "sonner";
import { Loader2, Upload, Plus, ExternalLink, QrCode, Check, X, AlertTriangle, Wallet } from "lucide-react";

const PAGE_SIZE = 50;

type StatusFilter = "all" | "pending" | "active" | "paused" | "rejected";

interface CsvRow {
  fullName: string;
  title?: string;
  company?: string;
  email: string;
  phone?: string;
  headshotUrl?: string;
  bio?: string;
}

function parseCsv(text: string): { rows: CsvRow[]; errors: string[] } {
  const errors: string[] = [];
  const rows: CsvRow[] = [];
  const lines = text
    .split(/\r?\n/)
    .map(l => l.trim())
    .filter(l => l.length > 0);
  if (lines.length === 0) return { rows, errors: ["File is empty"] };
  const header = lines[0].split(",").map(h => h.trim().toLowerCase());
  const colIndex = (name: string) => header.indexOf(name);
  const idxName = colIndex("fullname");
  const idxEmail = colIndex("email");
  if (idxName < 0 || idxEmail < 0) {
    errors.push("CSV must include at least `fullName` and `email` columns");
    return { rows, errors };
  }
  const idxTitle = colIndex("title");
  const idxCompany = colIndex("company");
  const idxPhone = colIndex("phone");
  const idxHeadshot = colIndex("headshoturl");
  const idxBio = colIndex("bio");
  for (let i = 1; i < lines.length; i++) {
    const cells = splitCsvLine(lines[i]);
    const fullName = cells[idxName]?.trim();
    const email = cells[idxEmail]?.trim();
    if (!fullName || !email) {
      errors.push(`Row ${i + 1}: missing fullName or email`);
      continue;
    }
    rows.push({
      fullName,
      email,
      title: idxTitle >= 0 ? cells[idxTitle]?.trim() || undefined : undefined,
      company: idxCompany >= 0 ? cells[idxCompany]?.trim() || undefined : undefined,
      phone: idxPhone >= 0 ? cells[idxPhone]?.trim() || undefined : undefined,
      headshotUrl: idxHeadshot >= 0 ? cells[idxHeadshot]?.trim() || undefined : undefined,
      bio: idxBio >= 0 ? cells[idxBio]?.trim() || undefined : undefined,
    });
  }
  return { rows, errors };
}

function splitCsvLine(line: string): string[] {
  const result: string[] = [];
  let current = "";
  let inQuotes = false;
  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (ch === '"') {
      if (inQuotes && line[i + 1] === '"') {
        current += '"';
        i++;
      } else {
        inQuotes = !inQuotes;
      }
    } else if (ch === "," && !inQuotes) {
      result.push(current);
      current = "";
    } else {
      current += ch;
    }
  }
  result.push(current);
  return result;
}

type TopTab = "partners" | "conflicts";

export default function AdminPartners() {
  const { user, loading } = useAuth();
  const [tab, setTab] = useState<TopTab>("partners");
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState<StatusFilter>("all");
  const [page, setPage] = useState(0);
  const [addOpen, setAddOpen] = useState(false);
  const [csvOpen, setCsvOpen] = useState(false);
  const [editingPartnerId, setEditingPartnerId] = useState<number | null>(null);

  const utils = trpc.useUtils();

  const listQuery = trpc.referralPartners.adminList.useQuery(
    {
      search: search || undefined,
      status: status === "all" ? undefined : status,
      limit: PAGE_SIZE,
      offset: page * PAGE_SIZE,
    },
    { enabled: !!user && user.role === "admin" }
  );

  const createMutation = trpc.referralPartners.adminCreate.useMutation({
    onSuccess: () => {
      toast.success("Partner created");
      utils.referralPartners.adminList.invalidate();
      setAddOpen(false);
    },
    onError: (e) => toast.error(e.message),
  });

  const bulkMutation = trpc.referralPartners.adminBulkImport.useMutation();

  const approveMutation = trpc.referralPartners.adminApprove.useMutation({
    onSuccess: () => {
      toast.success("Partner approved");
      utils.referralPartners.adminList.invalidate();
    },
    onError: (e) => toast.error(e.message),
  });

  const updateMutation = trpc.referralPartners.adminUpdate.useMutation({
    onSuccess: () => {
      toast.success("Partner updated");
      utils.referralPartners.adminList.invalidate();
      setEditingPartnerId(null);
    },
    onError: (e) => toast.error(e.message),
  });

  const totalPages = useMemo(() => {
    const total = listQuery.data?.total ?? 0;
    return Math.max(1, Math.ceil(total / PAGE_SIZE));
  }, [listQuery.data?.total]);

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
          <p className="mb-6 text-white/60">Sign in with an admin account to manage referral partners.</p>
          <Link href="/" className="text-orange-400 underline">Back to homepage</Link>
        </div>
      </div>
    );
  }

  const partners = listQuery.data?.rows ?? [];
  const total = listQuery.data?.total ?? 0;
  const editingPartner = partners.find((p) => p.id === editingPartnerId) ?? null;

  return (
    <div className="min-h-screen bg-[#080810] px-6 py-10 text-white">
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <Link href="/admin" className="text-xs text-white/40 hover:text-white/60">← Admin</Link>
            <h1 className="mt-2 text-3xl font-extrabold">Referral Partners</h1>
            <p className="mt-1 text-sm text-white/50">
              {total.toLocaleString()} total · scales to 10,000 · self-hosted commissions · Stripe Connect Express payouts
            </p>
          </div>
          <div className="flex gap-2">
            <RunPayoutsButton />
            <Button onClick={() => setCsvOpen(true)} variant="outline" className="border-white/15 bg-white/5 text-white hover:bg-white/10">
              <Upload className="mr-2 h-4 w-4" /> Bulk Import CSV
            </Button>
            <Button onClick={() => setAddOpen(true)} className="bg-orange-500 hover:bg-orange-600">
              <Plus className="mr-2 h-4 w-4" /> Add Partner
            </Button>
          </div>
        </div>

        {/* Top tabs */}
        <div className="mb-6 flex gap-1 border-b border-white/10">
          <button
            type="button"
            onClick={() => setTab("partners")}
            className={`px-4 py-2 text-sm transition-colors ${tab === "partners" ? "border-b-2 border-orange-500 font-semibold text-white" : "text-white/50 hover:text-white/80"}`}
          >
            Partners
          </button>
          <button
            type="button"
            onClick={() => setTab("conflicts")}
            className={`flex items-center gap-2 px-4 py-2 text-sm transition-colors ${tab === "conflicts" ? "border-b-2 border-orange-500 font-semibold text-white" : "text-white/50 hover:text-white/80"}`}
          >
            <AlertTriangle className="h-3.5 w-3.5" /> Attribution Conflicts
          </button>
        </div>

        {tab === "conflicts" ? (
          <ConflictsPanel />
        ) : (
        <>
        {/* Filter bar */}
        <div className="mb-6 flex flex-wrap gap-3">
          <Input
            placeholder="Search name, email, slug, company…"
            value={search}
            onChange={(e) => { setSearch(e.target.value); setPage(0); }}
            className="max-w-sm border-white/10 bg-white/5 text-white placeholder:text-white/30"
          />
          <Select value={status} onValueChange={(v) => { setStatus(v as StatusFilter); setPage(0); }}>
            <SelectTrigger className="w-44 border-white/10 bg-white/5 text-white">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All statuses</SelectItem>
              <SelectItem value="pending">Pending</SelectItem>
              <SelectItem value="active">Active</SelectItem>
              <SelectItem value="paused">Paused</SelectItem>
              <SelectItem value="rejected">Rejected</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* List */}
        <div className="overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03]">
          <table className="w-full text-sm">
            <thead className="border-b border-white/10 bg-white/[0.04] text-left text-xs uppercase tracking-wide text-white/40">
              <tr>
                <th className="px-4 py-3">Partner</th>
                <th className="px-4 py-3">Slug</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3">Payouts</th>
                <th className="px-4 py-3">Source</th>
                <th className="px-4 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {listQuery.isLoading && (
                <tr><td colSpan={6} className="px-4 py-10 text-center text-white/40"><Loader2 className="mx-auto animate-spin" /></td></tr>
              )}
              {!listQuery.isLoading && partners.length === 0 && (
                <tr><td colSpan={6} className="px-4 py-10 text-center text-white/40">No partners yet. Click "Add Partner" or import a CSV to get started.</td></tr>
              )}
              {partners.map((p) => (
                <tr key={p.id} className="border-b border-white/5 last:border-0">
                  <td className="px-4 py-3">
                    <div className="font-semibold">{p.fullName}</div>
                    <div className="text-xs text-white/40">{p.email}</div>
                    {p.company && <div className="text-xs text-white/30">{p.company}</div>}
                  </td>
                  <td className="px-4 py-3">
                    <a href={`/p/${p.slug}`} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 font-mono text-xs text-orange-400 hover:text-orange-300">
                      /p/{p.slug} <ExternalLink className="h-3 w-3" />
                    </a>
                  </td>
                  <td className="px-4 py-3">
                    <StatusBadge status={p.status} />
                  </td>
                  <td className="px-4 py-3 text-xs">
                    <ConnectBadge status={p.stripeConnectStatus} />
                  </td>
                  <td className="px-4 py-3 text-xs text-white/50">{p.source}</td>
                  <td className="px-4 py-3 text-right">
                    <div className="flex justify-end gap-1.5">
                      {p.status === "pending" && (
                        <Button
                          size="sm"
                          onClick={() => approveMutation.mutate({ id: p.id })}
                          disabled={approveMutation.isPending}
                          className="h-7 bg-emerald-600 px-2.5 text-xs hover:bg-emerald-700"
                        >
                          <Check className="mr-1 h-3 w-3" /> Approve
                        </Button>
                      )}
                      <a
                        href={`/api/referral-partners/${p.slug}/qr.png`}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex h-7 items-center rounded-md border border-white/10 px-2 text-xs text-white/70 hover:bg-white/5"
                        title="Download QR PNG"
                      >
                        <QrCode className="h-3 w-3" />
                      </a>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => setEditingPartnerId(p.id)}
                        className="h-7 border-white/10 bg-transparent px-2.5 text-xs text-white hover:bg-white/10"
                      >
                        Edit
                      </Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="mt-4 flex items-center justify-between text-xs text-white/40">
          <div>
            Showing {partners.length === 0 ? 0 : page * PAGE_SIZE + 1}–{page * PAGE_SIZE + partners.length} of {total.toLocaleString()}
          </div>
          <div className="flex gap-2">
            <Button size="sm" variant="outline" disabled={page === 0} onClick={() => setPage(p => Math.max(0, p - 1))} className="border-white/10 bg-transparent text-white">Previous</Button>
            <div className="px-2 py-1.5">Page {page + 1} / {totalPages}</div>
            <Button size="sm" variant="outline" disabled={page + 1 >= totalPages} onClick={() => setPage(p => p + 1)} className="border-white/10 bg-transparent text-white">Next</Button>
          </div>
        </div>
        </>
        )}
      </div>

      {/* Add Partner Dialog */}
      <Dialog open={addOpen} onOpenChange={setAddOpen}>
        <DialogContent className="max-w-lg border-white/10 bg-[#0d0d1a] text-white">
          <DialogHeader>
            <DialogTitle>Add Referral Partner</DialogTitle>
          </DialogHeader>
          <AddPartnerForm
            onSubmit={(values) => createMutation.mutate(values)}
            pending={createMutation.isPending}
          />
        </DialogContent>
      </Dialog>

      {/* CSV Bulk Import Dialog */}
      <Dialog open={csvOpen} onOpenChange={setCsvOpen}>
        <DialogContent className="max-w-2xl border-white/10 bg-[#0d0d1a] text-white">
          <DialogHeader>
            <DialogTitle>Bulk Import Partners (CSV)</DialogTitle>
          </DialogHeader>
          <BulkImportForm
            onClose={() => setCsvOpen(false)}
            onComplete={(result) => {
              toast.success(`Imported ${result.created} · skipped ${result.skipped} · errors ${result.errors.length}`);
              utils.referralPartners.adminList.invalidate();
            }}
            mutate={bulkMutation.mutateAsync}
          />
        </DialogContent>
      </Dialog>

      {/* Edit Partner Dialog */}
      <Dialog open={!!editingPartner} onOpenChange={(o) => !o && setEditingPartnerId(null)}>
        <DialogContent className="max-w-lg border-white/10 bg-[#0d0d1a] text-white">
          <DialogHeader>
            <DialogTitle>Edit Partner · {editingPartner?.fullName}</DialogTitle>
          </DialogHeader>
          {editingPartner && (
            <EditPartnerForm
              initial={editingPartner}
              onSubmit={(patch) => updateMutation.mutate({ id: editingPartner.id, patch })}
              pending={updateMutation.isPending}
            />
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}

function StatusBadge({ status }: { status: string }) {
  const color =
    status === "active" ? "bg-emerald-500/15 text-emerald-300 border-emerald-500/30" :
    status === "pending" ? "bg-amber-500/15 text-amber-300 border-amber-500/30" :
    status === "paused" ? "bg-slate-500/20 text-slate-300 border-slate-500/30" :
    "bg-red-500/15 text-red-300 border-red-500/30";
  return (
    <span className={`inline-flex items-center rounded-full border px-2 py-0.5 text-xs font-medium capitalize ${color}`}>
      {status}
    </span>
  );
}

function ConnectBadge({ status }: { status?: string | null }) {
  const s = status ?? "none";
  const label = s === "active" ? "Ready" : s === "pending" ? "Onboarding" : s === "restricted" ? "Restricted" : "Not set up";
  const color =
    s === "active" ? "bg-emerald-500/15 text-emerald-300 border-emerald-500/30" :
    s === "pending" ? "bg-amber-500/15 text-amber-300 border-amber-500/30" :
    s === "restricted" ? "bg-red-500/15 text-red-300 border-red-500/30" :
    "bg-white/5 text-white/40 border-white/10";
  return (
    <span className={`inline-flex items-center rounded-full border px-2 py-0.5 text-[10px] font-medium ${color}`}>
      {label}
    </span>
  );
}

function AddPartnerForm({ onSubmit, pending }: { onSubmit: (v: any) => void; pending: boolean }) {
  const [form, setForm] = useState({
    fullName: "",
    title: "",
    company: "",
    email: "",
    phone: "",
    headshotUrl: "",
    bio: "",
  });
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        onSubmit({
          fullName: form.fullName,
          title: form.title || undefined,
          company: form.company || undefined,
          email: form.email,
          phone: form.phone || undefined,
          headshotUrl: form.headshotUrl || undefined,
          bio: form.bio || undefined,
        });
      }}
      className="space-y-3"
    >
      <Field label="Full Name *">
        <Input required value={form.fullName} onChange={(e) => setForm({ ...form, fullName: e.target.value })} className="border-white/10 bg-white/5" />
      </Field>
      <div className="grid grid-cols-2 gap-3">
        <Field label="Title"><Input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} className="border-white/10 bg-white/5" /></Field>
        <Field label="Company"><Input value={form.company} onChange={(e) => setForm({ ...form, company: e.target.value })} className="border-white/10 bg-white/5" /></Field>
      </div>
      <Field label="Email *">
        <Input required type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="border-white/10 bg-white/5" />
      </Field>
      <Field label="Phone">
        <Input value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className="border-white/10 bg-white/5" />
      </Field>
      <Field label="Headshot URL">
        <Input value={form.headshotUrl} onChange={(e) => setForm({ ...form, headshotUrl: e.target.value })} className="border-white/10 bg-white/5" placeholder="https://..." />
      </Field>
      <Field label="Bio (1-2 sentences)">
        <Textarea value={form.bio} onChange={(e) => setForm({ ...form, bio: e.target.value })} className="border-white/10 bg-white/5" rows={2} />
      </Field>
      <Button type="submit" disabled={pending} className="w-full bg-orange-500 hover:bg-orange-600">
        {pending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
        Create Partner
      </Button>
    </form>
  );
}

function EditPartnerForm({
  initial,
  onSubmit,
  pending,
}: {
  initial: any;
  onSubmit: (patch: any) => void;
  pending: boolean;
}) {
  const [form, setForm] = useState({
    fullName: initial.fullName ?? "",
    title: initial.title ?? "",
    company: initial.company ?? "",
    phone: initial.phone ?? "",
    headshotUrl: initial.headshotUrl ?? "",
    bio: initial.bio ?? "",
    stripeConnectAccountId: initial.stripeConnectAccountId ?? "",
    stripeConnectStatus: (initial.stripeConnectStatus ?? "none") as "none" | "pending" | "active" | "restricted",
    status: initial.status,
    notes: initial.notes ?? "",
  });
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        onSubmit({
          fullName: form.fullName,
          title: form.title || undefined,
          company: form.company || undefined,
          phone: form.phone || undefined,
          headshotUrl: form.headshotUrl || undefined,
          bio: form.bio || undefined,
          stripeConnectAccountId: form.stripeConnectAccountId || undefined,
          stripeConnectStatus: form.stripeConnectStatus || undefined,
          status: form.status,
          notes: form.notes || undefined,
        });
      }}
      className="space-y-3"
    >
      <Field label="Full Name"><Input value={form.fullName} onChange={(e) => setForm({ ...form, fullName: e.target.value })} className="border-white/10 bg-white/5" /></Field>
      <div className="grid grid-cols-2 gap-3">
        <Field label="Title"><Input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} className="border-white/10 bg-white/5" /></Field>
        <Field label="Company"><Input value={form.company} onChange={(e) => setForm({ ...form, company: e.target.value })} className="border-white/10 bg-white/5" /></Field>
      </div>
      <Field label="Phone"><Input value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className="border-white/10 bg-white/5" /></Field>
      <Field label="Headshot URL"><Input value={form.headshotUrl} onChange={(e) => setForm({ ...form, headshotUrl: e.target.value })} className="border-white/10 bg-white/5" /></Field>
      <Field label="Bio"><Textarea value={form.bio} onChange={(e) => setForm({ ...form, bio: e.target.value })} className="border-white/10 bg-white/5" rows={2} /></Field>
      <div className="rounded-lg border border-emerald-500/20 bg-emerald-500/5 p-3">
        <div className="mb-2 text-xs font-bold uppercase tracking-wide text-emerald-300">Stripe Connect Payouts</div>
        <Field label="Stripe Connect Account ID">
          <Input value={form.stripeConnectAccountId} onChange={(e) => setForm({ ...form, stripeConnectAccountId: e.target.value })} className="border-white/10 bg-white/5 font-mono text-xs" placeholder="acct_xxxxxxxxxxxxxxxx" />
        </Field>
        <div className="h-2" />
        <Field label="Onboarding Status">
          <Select value={form.stripeConnectStatus} onValueChange={(v) => setForm({ ...form, stripeConnectStatus: v as any })}>
            <SelectTrigger className="border-white/10 bg-white/5"><SelectValue /></SelectTrigger>
            <SelectContent>
              <SelectItem value="none">Not set up</SelectItem>
              <SelectItem value="pending">Onboarding</SelectItem>
              <SelectItem value="active">Ready for payouts</SelectItem>
              <SelectItem value="restricted">Restricted by Stripe</SelectItem>
            </SelectContent>
          </Select>
        </Field>
        <p className="mt-2 text-[11px] text-white/40">
          Partners onboard themselves through Stripe's hosted flow. This pane is for manual overrides only.
        </p>
      </div>
      <Field label="Status">
        <Select value={form.status} onValueChange={(v) => setForm({ ...form, status: v as any })}>
          <SelectTrigger className="border-white/10 bg-white/5"><SelectValue /></SelectTrigger>
          <SelectContent>
            <SelectItem value="pending">Pending</SelectItem>
            <SelectItem value="active">Active</SelectItem>
            <SelectItem value="paused">Paused</SelectItem>
            <SelectItem value="rejected">Rejected</SelectItem>
          </SelectContent>
        </Select>
      </Field>
      <Field label="Internal Notes"><Textarea value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} className="border-white/10 bg-white/5" rows={2} /></Field>
      <Button type="submit" disabled={pending} className="w-full bg-orange-500 hover:bg-orange-600">
        {pending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
        Save Changes
      </Button>
    </form>
  );
}

function BulkImportForm({
  onClose,
  onComplete,
  mutate,
}: {
  onClose: () => void;
  onComplete: (r: { created: number; skipped: number; errors: { row: number; reason: string }[] }) => void;
  mutate: (input: { rows: CsvRow[]; autoApprove: boolean }) => Promise<any>;
}) {
  const [rows, setRows] = useState<CsvRow[]>([]);
  const [errors, setErrors] = useState<string[]>([]);
  const [autoApprove, setAutoApprove] = useState(false);
  const [busy, setBusy] = useState(false);

  const onFile = async (file: File) => {
    const text = await file.text();
    const { rows: parsed, errors: parseErrors } = parseCsv(text);
    setRows(parsed);
    setErrors(parseErrors);
  };

  const submit = async () => {
    setBusy(true);
    const totals = { created: 0, skipped: 0, errors: [] as { row: number; reason: string }[] };
    // Batch 500 at a time (server caps at 1000, we stay under for safety/responsiveness)
    const BATCH = 500;
    for (let i = 0; i < rows.length; i += BATCH) {
      const slice = rows.slice(i, i + BATCH);
      try {
        const result = await mutate({ rows: slice, autoApprove });
        totals.created += result.created;
        totals.skipped += result.skipped;
        totals.errors.push(...result.errors.map((e: any) => ({ row: e.row + i, reason: e.reason })));
      } catch (err) {
        totals.errors.push({ row: i + 1, reason: err instanceof Error ? err.message : "Batch failed" });
      }
    }
    setBusy(false);
    onComplete(totals);
    onClose();
  };

  return (
    <div className="space-y-4">
      <div className="rounded-lg border border-white/10 bg-white/[0.03] p-4 text-xs text-white/60">
        <strong className="text-white">CSV format:</strong> first row is the header. Required columns: <code className="font-mono">fullName, email</code>. Optional: <code className="font-mono">title, company, phone, headshotUrl, bio</code>.
        <div className="mt-2">Up to 10,000 rows per file. Client batches 500 at a time.</div>
      </div>
      <Input
        type="file"
        accept=".csv,text/csv"
        onChange={(e) => e.target.files?.[0] && onFile(e.target.files[0])}
        className="border-white/10 bg-white/5 text-white"
      />
      {errors.length > 0 && (
        <div className="rounded-lg border border-red-500/30 bg-red-500/10 p-3 text-xs text-red-300">
          <div className="mb-1 font-bold">Parse warnings:</div>
          <ul className="list-disc pl-5">{errors.slice(0, 5).map((e, i) => <li key={i}>{e}</li>)}</ul>
        </div>
      )}
      {rows.length > 0 && (
        <div className="rounded-lg border border-emerald-500/20 bg-emerald-500/5 p-3 text-sm">
          <strong>{rows.length.toLocaleString()}</strong> rows ready to import.
          <div className="mt-2 flex items-center gap-2 text-xs text-white/60">
            <input
              type="checkbox"
              id="autoApprove"
              checked={autoApprove}
              onChange={(e) => setAutoApprove(e.target.checked)}
            />
            <label htmlFor="autoApprove">Auto-approve all (skip pending review)</label>
          </div>
        </div>
      )}
      <div className="flex justify-end gap-2">
        <Button variant="outline" onClick={onClose} className="border-white/10 bg-transparent text-white">
          <X className="mr-1 h-4 w-4" /> Cancel
        </Button>
        <Button onClick={submit} disabled={rows.length === 0 || busy} className="bg-orange-500 hover:bg-orange-600">
          {busy && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
          Import {rows.length > 0 ? `${rows.length.toLocaleString()} Partners` : ""}
        </Button>
      </div>
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <label className="mb-1 block text-xs font-medium text-white/60">{label}</label>
      {children}
    </div>
  );
}

// ─── Attribution Conflicts Panel ───────────────────────────────────────────
type ResolutionFilter = "all" | "pending" | "first-touch" | "last-touch" | "split";

function ConflictsPanel() {
  const utils = trpc.useUtils();
  const [resolution, setResolution] = useState<ResolutionFilter>("pending");
  const [search, setSearch] = useState("");

  const listQuery = trpc.referralPartners.adminListConflicts.useQuery({
    resolution: resolution === "all" ? undefined : resolution,
    search: search || undefined,
    limit: 100,
    offset: 0,
  });

  const resolveMutation = trpc.referralPartners.adminResolveConflict.useMutation({
    onSuccess: () => {
      toast.success("Conflict resolved");
      utils.referralPartners.adminListConflicts.invalidate();
    },
    onError: (e) => toast.error(e.message),
  });

  const rows = listQuery.data?.rows ?? [];
  const total = listQuery.data?.total ?? 0;

  return (
    <div>
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-bold">Attribution Conflicts</h2>
          <p className="text-xs text-white/40">
            {total.toLocaleString()} match{total === 1 ? "" : "es"} · first-touch wins by default; override when you have proof.
          </p>
        </div>
        <div className="flex gap-2">
          <Input
            placeholder="Search email or partner slug…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="max-w-xs border-white/10 bg-white/5 text-white placeholder:text-white/30"
          />
          <Select value={resolution} onValueChange={(v) => setResolution(v as ResolutionFilter)}>
            <SelectTrigger className="w-40 border-white/10 bg-white/5 text-white">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All</SelectItem>
              <SelectItem value="pending">Pending</SelectItem>
              <SelectItem value="first-touch">First-touch upheld</SelectItem>
              <SelectItem value="last-touch">Last-touch override</SelectItem>
              <SelectItem value="split">Split</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03]">
        <table className="w-full text-sm">
          <thead className="border-b border-white/10 bg-white/[0.04] text-left text-xs uppercase tracking-wide text-white/40">
            <tr>
              <th className="px-4 py-3">Prospect</th>
              <th className="px-4 py-3">First-touch</th>
              <th className="px-4 py-3">Conflicting</th>
              <th className="px-4 py-3">When</th>
              <th className="px-4 py-3">Resolution</th>
              <th className="px-4 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {listQuery.isLoading && (
              <tr><td colSpan={6} className="px-4 py-10 text-center text-white/40"><Loader2 className="mx-auto animate-spin" /></td></tr>
            )}
            {!listQuery.isLoading && rows.length === 0 && (
              <tr><td colSpan={6} className="px-4 py-10 text-center text-white/40">No conflicts {resolution !== "all" ? `with status "${resolution}"` : "yet"}. First-touch attribution is doing its job.</td></tr>
            )}
            {rows.map((c) => (
              <tr key={c.id} className="border-b border-white/5 last:border-0">
                <td className="px-4 py-3 text-xs text-white/80">{c.prospectEmail}</td>
                <td className="px-4 py-3 font-mono text-xs text-emerald-400">{c.firstTouchPartnerSlug}</td>
                <td className="px-4 py-3 font-mono text-xs text-orange-400">{c.conflictingPartnerSlug}</td>
                <td className="px-4 py-3 text-xs text-white/40">{new Date(c.conflictAt).toLocaleDateString()}</td>
                <td className="px-4 py-3 text-xs">
                  {c.resolution === "pending" ? (
                    <span className="rounded-full bg-yellow-500/15 px-2 py-0.5 text-[10px] uppercase tracking-wide text-yellow-300">Pending</span>
                  ) : (
                    <span className="text-white/60">{c.resolution}{c.resolvedBy ? ` · ${c.resolvedBy}` : ""}</span>
                  )}
                </td>
                <td className="px-4 py-3 text-right">
                  {c.resolution === "pending" ? (
                    <div className="flex justify-end gap-1.5">
                      <Button
                        size="sm"
                        onClick={() => resolveMutation.mutate({ id: c.id, resolution: "first-touch" })}
                        disabled={resolveMutation.isPending}
                        className="h-7 bg-emerald-600 px-2.5 text-xs hover:bg-emerald-700"
                        title={`Keep first-touch (${c.firstTouchPartnerSlug})`}
                      >
                        Keep first-touch
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => resolveMutation.mutate({ id: c.id, resolution: "last-touch", winningPartnerSlug: c.conflictingPartnerSlug })}
                        disabled={resolveMutation.isPending}
                        className="h-7 border-white/10 bg-transparent px-2.5 text-xs text-white hover:bg-white/10"
                        title={`Override → award ${c.conflictingPartnerSlug}`}
                      >
                        Override
                      </Button>
                    </div>
                  ) : (
                    <span className="text-xs text-white/30">Closed</span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function RunPayoutsButton() {
  const [open, setOpen] = useState(false);
  const [result, setResult] = useState<null | {
    batchId: string;
    totalPaidCents: number;
    successCount: number;
    errorCount: number;
    results: Array<{ partnerSlug: string; paidCents: number; ok: boolean; error?: string }>;
  }>(null);
  const payableQ = trpc.partnerPayouts.adminListPayable.useQuery(undefined, { enabled: open });
  const runMut = trpc.partnerPayouts.adminRunPayoutBatch.useMutation({
    onSuccess: (r) => {
      setResult(r);
      const ok = r.successCount;
      if (r.errorCount === 0) {
        toast.success(`Paid $${(r.totalPaidCents / 100).toFixed(2)} to ${ok} partners`);
      } else {
        toast.message(`Paid ${ok} · ${r.errorCount} failed — review below`);
      }
    },
    onError: (e) => toast.error(e.message),
  });

  const totalCents = (payableQ.data ?? []).reduce((s, p) => s + p.totalCents, 0);
  const partnerCount = (payableQ.data ?? []).length;

  return (
    <>
      <Button
        onClick={() => {
          setResult(null);
          setOpen(true);
        }}
        variant="outline"
        className="border-emerald-500/30 bg-emerald-500/10 text-emerald-200 hover:bg-emerald-500/20"
      >
        <Wallet className="mr-2 h-4 w-4" /> Run Payouts
      </Button>
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-w-2xl border-white/10 bg-[#0d0d1a] text-white">
          <DialogHeader>
            <DialogTitle>Run Partner Payout Batch</DialogTitle>
          </DialogHeader>
          {!result ? (
            <div className="space-y-4">
              {payableQ.isLoading ? (
                <div className="flex items-center gap-2 text-white/60">
                  <Loader2 className="h-4 w-4 animate-spin" /> Calculating payable balances…
                </div>
              ) : payableQ.error ? (
                <div className="text-rose-300">{payableQ.error.message}</div>
              ) : partnerCount === 0 ? (
                <div className="rounded-lg border border-dashed border-white/10 bg-white/[0.02] p-6 text-center text-sm text-white/55">
                  No partners are currently payable. A partner becomes payable once their Stripe Connect status is <code className="font-mono">active</code> and they have a non-zero pending balance.
                </div>
              ) : (
                <>
                  <div className="rounded-lg border border-emerald-500/20 bg-emerald-500/5 p-3 text-sm">
                    Ready to pay <strong>{partnerCount}</strong> partner{partnerCount === 1 ? "" : "s"} a total of{" "}
                    <strong>${(totalCents / 100).toFixed(2)}</strong> via Stripe Connect.
                  </div>
                  <div className="max-h-72 overflow-auto rounded-lg border border-white/10">
                    <table className="w-full text-left text-sm">
                      <thead className="bg-white/[0.04] text-xs uppercase text-white/40">
                        <tr>
                          <th className="px-3 py-2">Partner</th>
                          <th className="px-3 py-2">Account</th>
                          <th className="px-3 py-2 text-right">Amount</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-white/5">
                        {payableQ.data?.map((p) => (
                          <tr key={p.partnerId}>
                            <td className="px-3 py-2">
                              <div className="font-semibold">{p.fullName}</div>
                              <div className="text-xs text-white/50">@{p.partnerSlug}</div>
                            </td>
                            <td className="px-3 py-2 font-mono text-xs text-white/55">
                              {p.stripeConnectAccountId}
                            </td>
                            <td className="px-3 py-2 text-right font-semibold text-emerald-300">
                              ${(p.totalCents / 100).toFixed(2)}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                  <div className="flex justify-end gap-2">
                    <Button variant="outline" className="border-white/15 bg-transparent text-white hover:bg-white/10" onClick={() => setOpen(false)}>
                      Cancel
                    </Button>
                    <Button
                      onClick={() => runMut.mutate()}
                      disabled={runMut.isPending}
                      className="bg-emerald-500 text-emerald-950 hover:bg-emerald-400"
                    >
                      {runMut.isPending ? (
                        <>
                          <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Sending transfers…
                        </>
                      ) : (
                        <>
                          <Wallet className="mr-2 h-4 w-4" /> Run Payout Batch
                        </>
                      )}
                    </Button>
                  </div>
                </>
              )}
            </div>
          ) : (
            <div className="space-y-3 text-sm">
              <div className="rounded-lg border border-white/10 bg-white/[0.03] p-3">
                <div className="text-xs uppercase text-white/40">Batch ID</div>
                <div className="font-mono text-xs text-white">{result.batchId}</div>
              </div>
              <div className="grid grid-cols-3 gap-2">
                <Stat label="Paid" value={`$${(result.totalPaidCents / 100).toFixed(2)}`} accent="emerald" />
                <Stat label="Success" value={result.successCount.toString()} accent="emerald" />
                <Stat label="Errors" value={result.errorCount.toString()} accent={result.errorCount > 0 ? "rose" : "white"} />
              </div>
              <div className="max-h-64 overflow-auto rounded-lg border border-white/10">
                <table className="w-full text-left text-sm">
                  <thead className="bg-white/[0.04] text-xs uppercase text-white/40">
                    <tr>
                      <th className="px-3 py-2">Partner</th>
                      <th className="px-3 py-2">Amount</th>
                      <th className="px-3 py-2">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5">
                    {result.results.map((r) => (
                      <tr key={r.partnerSlug}>
                        <td className="px-3 py-2 font-mono text-xs">{r.partnerSlug}</td>
                        <td className="px-3 py-2">${(r.paidCents / 100).toFixed(2)}</td>
                        <td className="px-3 py-2">
                          {r.ok ? (
                            <span className="text-emerald-300">paid</span>
                          ) : (
                            <span className="text-rose-300">{r.error}</span>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className="flex justify-end">
                <Button onClick={() => setOpen(false)} className="bg-orange-500 hover:bg-orange-600">Close</Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}

function Stat({ label, value, accent }: { label: string; value: string; accent: "emerald" | "rose" | "white" }) {
  const cls =
    accent === "emerald"
      ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-200"
      : accent === "rose"
        ? "border-rose-500/30 bg-rose-500/10 text-rose-200"
        : "border-white/15 bg-white/[0.04] text-white";
  return (
    <div className={`rounded-lg border ${cls} p-3`}>
      <div className="text-[10px] uppercase tracking-wide opacity-70">{label}</div>
      <div className="mt-0.5 text-lg font-bold">{value}</div>
    </div>
  );
}
