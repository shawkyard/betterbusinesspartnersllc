/**
 * CRM (/team/crm)
 *
 * Sales CRM for the BBP team. Three tabs:
 *   - Pipeline: opportunities across the 14 canonical sales stages, with a
 *     per-card stage move. "My Prospects" toggle filters to the signed-in rep.
 *   - Accounts: businesses with quick add/edit; opening one shows linked
 *     contacts + activity timeline.
 *   - Opportunities: flat table view with value + next action.
 *
 * This is the SALES pipeline (14 stages). The separate /team/pipeline board is
 * the build/delivery pipeline (7 stages) and is intentionally left untouched.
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
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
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
  Building2,
  Mail,
  Phone,
  DollarSign,
  Target,
  Users,
  Briefcase,
} from "lucide-react";

const OPPORTUNITY_STAGES = [
  "New Lead", "Research Needed", "Contact Attempted", "Connected",
  "Needs Discovery", "Demo Scheduled", "Demo Completed", "Recommendation Sent",
  "Pricing Viewed", "Proposal Sent", "Follow-Up Needed", "Checkout Started",
  "Closed Won", "Closed Lost", "Long-Term Nurture",
] as const;

const STAGE_ACCENT: Record<string, string> = {
  "New Lead": "border-t-sky-400/70",
  "Research Needed": "border-t-cyan-400/70",
  "Contact Attempted": "border-t-indigo-400/70",
  "Connected": "border-t-violet-400/70",
  "Needs Discovery": "border-t-purple-400/70",
  "Demo Scheduled": "border-t-fuchsia-400/70",
  "Demo Completed": "border-t-pink-400/70",
  "Recommendation Sent": "border-t-amber-400/70",
  "Pricing Viewed": "border-t-yellow-400/70",
  "Proposal Sent": "border-t-orange-400/70",
  "Follow-Up Needed": "border-t-rose-400/70",
  "Checkout Started": "border-t-lime-400/70",
  "Closed Won": "border-t-emerald-400/70",
  "Closed Lost": "border-t-red-500/70",
  "Long-Term Nurture": "border-t-slate-400/70",
};

const ACCOUNT_STATUSES = ["Active", "Prospect", "Customer", "Dormant", "Lost"] as const;
const usd = (cents: number) => `$${(cents / 100).toLocaleString(undefined, { maximumFractionDigits: 0 })}`;

export default function CRMPortal() {
  return (
    <PortalLayout>
      <CRMInner />
    </PortalLayout>
  );
}

function CRMInner() {
  const [mineOnly, setMineOnly] = useState(false);
  const mineFilter = useMemo(() => ({ mineOnly }), [mineOnly]);

  const summary = trpc.salescrm.summary.useQuery(mineFilter);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-extrabold tracking-tight">CRM</h1>
          <p className="text-sm text-muted-foreground">
            Accounts, contacts, and the 14-stage sales pipeline — every prospect, every deal, every touch.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Switch id="mine" checked={mineOnly} onCheckedChange={setMineOnly} />
          <Label htmlFor="mine" className="text-sm text-muted-foreground">My prospects only</Label>
        </div>
      </div>

      {/* Summary stat strip */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        <Stat icon={Building2} label="Accounts" value={summary.data?.accountCount ?? 0} />
        <Stat icon={Target} label={mineOnly ? "My opportunities" : "Opportunities"} value={mineOnly ? (summary.data?.myOpportunityCount ?? 0) : (summary.data?.opportunityCount ?? 0)} />
        <Stat icon={Briefcase} label="Kits sent" value={summary.data?.kitsSent ?? 0} />
        <Stat icon={DollarSign} label="Kit revenue" value={usd(summary.data?.kitRevenueCents ?? 0)} />
      </div>

      <Tabs defaultValue="pipeline">
        <TabsList>
          <TabsTrigger value="pipeline">Pipeline</TabsTrigger>
          <TabsTrigger value="accounts">Accounts</TabsTrigger>
          <TabsTrigger value="opportunities">Opportunities</TabsTrigger>
        </TabsList>

        <TabsContent value="pipeline" className="mt-4">
          <PipelineBoard mineOnly={mineOnly} />
        </TabsContent>
        <TabsContent value="accounts" className="mt-4">
          <AccountsTab mineOnly={mineOnly} />
        </TabsContent>
        <TabsContent value="opportunities" className="mt-4">
          <OpportunitiesTab mineOnly={mineOnly} />
        </TabsContent>
      </Tabs>
    </div>
  );
}

function Stat({ icon: Icon, label, value }: { icon: React.ComponentType<{ className?: string }>; label: string; value: string | number }) {
  return (
    <div className="rounded-xl border border-white/10 bg-white/[0.02] p-4">
      <div className="flex items-center gap-2 text-xs text-muted-foreground"><Icon className="h-4 w-4" />{label}</div>
      <div className="mt-1 text-2xl font-extrabold">{value}</div>
    </div>
  );
}

// ───────────────────────────── Pipeline board ─────────────────────────────
function PipelineBoard({ mineOnly }: { mineOnly: boolean }) {
  const utils = trpc.useUtils();
  const opps = trpc.salescrm.listOpportunities.useQuery(useMemo(() => ({ mineOnly }), [mineOnly]));
  const setStage = trpc.salescrm.setOpportunityStage.useMutation({
    onSuccess: () => { utils.salescrm.listOpportunities.invalidate(); utils.salescrm.summary.invalidate(); toast.success("Stage updated"); },
    onError: e => toast.error(e.message),
  });

  if (opps.isLoading) return <div className="flex justify-center py-16"><Loader2 className="h-6 w-6 animate-spin text-orange-400" /></div>;
  const rows = opps.data ?? [];

  return (
    <div className="flex gap-3 overflow-x-auto pb-3">
      {OPPORTUNITY_STAGES.map(stage => {
        const inStage = rows.filter(o => o.stage === stage);
        return (
          <div key={stage} className="w-64 shrink-0">
            <div className={`rounded-t-lg border-t-2 bg-white/[0.03] px-3 py-2 ${STAGE_ACCENT[stage] ?? "border-t-white/30"}`}>
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold">{stage}</span>
                <Badge variant="secondary" className="text-[10px]">{inStage.length}</Badge>
              </div>
            </div>
            <div className="space-y-2 rounded-b-lg bg-white/[0.01] p-2">
              {inStage.length === 0 && <p className="px-1 py-4 text-center text-[11px] text-muted-foreground">—</p>}
              {inStage.map(o => (
                <div key={o.id} className="rounded-lg border border-white/10 bg-[#0d0d1a] p-3">
                  <p className="truncate text-sm font-semibold">{o.name}</p>
                  {o.industry && <p className="truncate text-[11px] text-muted-foreground">{o.industry}</p>}
                  <div className="mt-1 flex items-center justify-between text-[11px] text-muted-foreground">
                    <span>{o.estimatedValueCents ? usd(o.estimatedValueCents) : "—"}</span>
                    {o.assignedRepUsername && <span className="truncate">@{o.assignedRepUsername}</span>}
                  </div>
                  <Select value={o.stage} onValueChange={v => setStage.mutate({ id: o.id, stage: v })}>
                    <SelectTrigger className="mt-2 h-7 text-[11px]"><SelectValue /></SelectTrigger>
                    <SelectContent>
                      {OPPORTUNITY_STAGES.map(s => <SelectItem key={s} value={s} className="text-xs">{s}</SelectItem>)}
                    </SelectContent>
                  </Select>
                </div>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}

// ───────────────────────────── Accounts tab ─────────────────────────────
type Account = {
  id: number; businessName: string; industry?: string | null; website?: string | null;
  city?: string | null; state?: string | null; phone?: string | null; mainEmail?: string | null;
  status: string; assignedRepUsername?: string | null; notes?: string | null;
  websiteQualityNotes?: string | null; potentialOpportunities?: string | null;
};

function AccountsTab({ mineOnly }: { mineOnly: boolean }) {
  const utils = trpc.useUtils();
  const [search, setSearch] = useState("");
  const [editing, setEditing] = useState<Account | null>(null);
  const [adding, setAdding] = useState(false);
  const [openAccount, setOpenAccount] = useState<Account | null>(null);

  const list = trpc.salescrm.listAccounts.useQuery(useMemo(() => ({ mineOnly }), [mineOnly]));
  const upsert = trpc.salescrm.upsertAccount.useMutation({
    onSuccess: () => { utils.salescrm.listAccounts.invalidate(); utils.salescrm.summary.invalidate(); setEditing(null); setAdding(false); toast.success("Account saved"); },
    onError: e => toast.error(e.message),
  });

  const rows = ((list.data ?? []) as Account[]).filter(a =>
    !search.trim() || `${a.businessName} ${a.industry ?? ""} ${a.city ?? ""}`.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-2">
        <Input placeholder="Search accounts…" value={search} onChange={e => setSearch(e.target.value)} className="max-w-xs" />
        <Button onClick={() => setAdding(true)} className="ml-auto bg-orange-500 hover:bg-orange-600"><Plus className="mr-2 h-4 w-4" /> Add account</Button>
      </div>

      {list.isLoading ? (
        <div className="flex justify-center py-16"><Loader2 className="h-6 w-6 animate-spin text-orange-400" /></div>
      ) : rows.length === 0 ? (
        <div className="rounded-xl border border-dashed border-white/10 py-16 text-center text-muted-foreground">No accounts yet.</div>
      ) : (
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {rows.map(a => (
            <button key={a.id} onClick={() => setOpenAccount(a)} className="rounded-xl border border-white/10 bg-white/[0.02] p-4 text-left transition-all hover:border-orange-500/40">
              <div className="flex items-center justify-between gap-2">
                <h3 className="truncate font-bold">{a.businessName}</h3>
                <Badge variant="secondary" className="text-[10px]">{a.status}</Badge>
              </div>
              {a.industry && <p className="text-xs text-muted-foreground">{a.industry}</p>}
              <div className="mt-2 space-y-1 text-[11px] text-muted-foreground">
                {a.mainEmail && <p className="flex items-center gap-1 truncate"><Mail className="h-3 w-3" />{a.mainEmail}</p>}
                {a.phone && <p className="flex items-center gap-1"><Phone className="h-3 w-3" />{a.phone}</p>}
                {(a.city || a.state) && <p className="flex items-center gap-1"><Building2 className="h-3 w-3" />{[a.city, a.state].filter(Boolean).join(", ")}</p>}
              </div>
            </button>
          ))}
        </div>
      )}

      {/* Account detail */}
      <AccountDetail account={openAccount} onClose={() => setOpenAccount(null)} onEdit={a => { setOpenAccount(null); setEditing(a); }} />

      {/* Add / edit */}
      <AccountForm
        open={adding || !!editing}
        initial={editing}
        saving={upsert.isPending}
        onClose={() => { setAdding(false); setEditing(null); }}
        onSave={d => upsert.mutate(d)}
      />
    </div>
  );
}

function AccountDetail({ account, onClose, onEdit }: { account: Account | null; onClose: () => void; onEdit: (a: Account) => void }) {
  const contacts = trpc.salescrm.listContacts.useQuery(
    account ? { accountId: account.id } : { accountId: -1 },
    { enabled: !!account },
  );
  const activities = trpc.salescrm.listActivities.useQuery(
    account ? { accountId: account.id } : { accountId: -1 },
    { enabled: !!account },
  );

  return (
    <Dialog open={!!account} onOpenChange={o => !o && onClose()}>
      <DialogContent className="max-h-[90vh] max-w-xl overflow-y-auto">
        {account && (
          <>
            <DialogHeader>
              <DialogTitle>{account.businessName}</DialogTitle>
              <DialogDescription>{account.industry ?? "—"} · {account.status}</DialogDescription>
            </DialogHeader>
            <div className="space-y-4 text-sm">
              {account.websiteQualityNotes && <div><h4 className="font-semibold">Website quality</h4><p className="text-muted-foreground">{account.websiteQualityNotes}</p></div>}
              {account.potentialOpportunities && <div><h4 className="font-semibold">Opportunities</h4><p className="text-muted-foreground">{account.potentialOpportunities}</p></div>}
              {account.notes && <p className="text-muted-foreground">{account.notes}</p>}

              <div>
                <h4 className="mb-1 flex items-center gap-1 font-semibold"><Users className="h-4 w-4" /> Contacts</h4>
                {contacts.isLoading ? <Loader2 className="h-4 w-4 animate-spin" /> :
                  (contacts.data ?? []).length === 0 ? <p className="text-xs text-muted-foreground">No contacts linked.</p> :
                    <ul className="space-y-1">{(contacts.data ?? []).map(c => (
                      <li key={c.id} className="rounded-md border border-white/10 px-2 py-1 text-xs">
                        <span className="font-medium">{c.firstName} {c.lastName ?? ""}</span>{c.title ? ` · ${c.title}` : ""}{c.email ? ` · ${c.email}` : ""}
                      </li>
                    ))}</ul>}
              </div>

              <div>
                <h4 className="mb-1 font-semibold">Activity timeline</h4>
                {activities.isLoading ? <Loader2 className="h-4 w-4 animate-spin" /> :
                  (activities.data ?? []).length === 0 ? <p className="text-xs text-muted-foreground">No activity logged.</p> :
                    <ul className="space-y-1">{(activities.data ?? []).map(act => (
                      <li key={act.id} className="flex gap-2 text-xs">
                        <Badge variant="outline" className="h-5 shrink-0 text-[10px]">{act.activityType}</Badge>
                        <span className="text-muted-foreground">{act.subject || act.body || "—"}</span>
                        <span className="ml-auto shrink-0 text-[10px] text-muted-foreground">{new Date(act.createdAt).toLocaleDateString()}</span>
                      </li>
                    ))}</ul>}
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" className="bg-white/5" onClick={() => onEdit(account)}>Edit</Button>
            </DialogFooter>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}

function AccountForm({ open, initial, saving, onClose, onSave }: {
  open: boolean; initial: Account | null; saving: boolean; onClose: () => void;
  onSave: (d: { businessName: string; [k: string]: unknown }) => void;
}) {
  return (
    <Dialog open={open} onOpenChange={o => !o && onClose()}>
      <DialogContent className="max-h-[90vh] max-w-lg overflow-y-auto">
        <DialogHeader>
          <DialogTitle>{initial ? "Edit account" : "Add account"}</DialogTitle>
          <DialogDescription>Businesses in your CRM. Link contacts and opportunities to them.</DialogDescription>
        </DialogHeader>
        <form
          id="account-form"
          className="space-y-3"
          onSubmit={e => {
            e.preventDefault();
            const fd = new FormData(e.currentTarget as HTMLFormElement);
            const get = (k: string) => (fd.get(k) as string)?.trim() || undefined;
            onSave({
              id: initial?.id,
              businessName: get("businessName") ?? "",
              industry: get("industry"),
              website: get("website"),
              city: get("city"),
              state: get("state"),
              phone: get("phone"),
              mainEmail: get("mainEmail"),
              status: (get("status") as Account["status"]) ?? "Prospect",
              assignedRepUsername: get("assignedRepUsername"),
              websiteQualityNotes: get("websiteQualityNotes"),
              potentialOpportunities: get("potentialOpportunities"),
              notes: get("notes"),
            });
          }}
        >
          <div className="grid grid-cols-2 gap-3">
            <Field label="Business name *"><Input name="businessName" required defaultValue={initial?.businessName ?? ""} /></Field>
            <Field label="Industry"><Input name="industry" defaultValue={initial?.industry ?? ""} /></Field>
            <Field label="Website"><Input name="website" defaultValue={initial?.website ?? ""} /></Field>
            <Field label="Status">
              <select name="status" defaultValue={initial?.status ?? "Prospect"} className="h-9 w-full rounded-md border border-input bg-transparent px-3 text-sm">
                {ACCOUNT_STATUSES.map(s => <option key={s} value={s} className="bg-[#0d0d1a]">{s}</option>)}
              </select>
            </Field>
            <Field label="City"><Input name="city" defaultValue={initial?.city ?? ""} /></Field>
            <Field label="State"><Input name="state" defaultValue={initial?.state ?? ""} /></Field>
            <Field label="Phone"><Input name="phone" defaultValue={initial?.phone ?? ""} /></Field>
            <Field label="Main email"><Input name="mainEmail" defaultValue={initial?.mainEmail ?? ""} /></Field>
            <Field label="Assigned rep (username)"><Input name="assignedRepUsername" defaultValue={initial?.assignedRepUsername ?? ""} /></Field>
          </div>
          <Field label="Current website quality"><Textarea name="websiteQualityNotes" rows={2} defaultValue={initial?.websiteQualityNotes ?? ""} /></Field>
          <Field label="Potential opportunities"><Textarea name="potentialOpportunities" rows={2} defaultValue={initial?.potentialOpportunities ?? ""} /></Field>
          <Field label="Notes"><Textarea name="notes" rows={2} defaultValue={initial?.notes ?? ""} /></Field>
        </form>
        <DialogFooter>
          <Button variant="outline" className="bg-white/5" onClick={onClose}>Cancel</Button>
          <Button type="submit" form="account-form" disabled={saving} className="bg-orange-500 hover:bg-orange-600">
            {saving && <Loader2 className="mr-2 h-4 w-4 animate-spin" />} Save
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

// ───────────────────────────── Opportunities tab ─────────────────────────────
function OpportunitiesTab({ mineOnly }: { mineOnly: boolean }) {
  const utils = trpc.useUtils();
  const [adding, setAdding] = useState(false);
  const list = trpc.salescrm.listOpportunities.useQuery(useMemo(() => ({ mineOnly }), [mineOnly]));
  const accounts = trpc.salescrm.listAccounts.useQuery({});
  const packages = trpc.pricing.listPackages.useQuery();

  const upsert = trpc.salescrm.upsertOpportunity.useMutation({
    onSuccess: () => { utils.salescrm.listOpportunities.invalidate(); utils.salescrm.summary.invalidate(); setAdding(false); toast.success("Opportunity saved"); },
    onError: e => toast.error(e.message),
  });

  if (list.isLoading) return <div className="flex justify-center py-16"><Loader2 className="h-6 w-6 animate-spin text-orange-400" /></div>;
  const rows = list.data ?? [];

  return (
    <div className="space-y-4">
      <div className="flex justify-end">
        <Button onClick={() => setAdding(true)} className="bg-orange-500 hover:bg-orange-600"><Plus className="mr-2 h-4 w-4" /> New opportunity</Button>
      </div>
      {rows.length === 0 ? (
        <div className="rounded-xl border border-dashed border-white/10 py-16 text-center text-muted-foreground">No opportunities yet.</div>
      ) : (
        <div className="overflow-x-auto rounded-xl border border-white/10">
          <table className="w-full text-sm">
            <thead className="bg-white/[0.03] text-left text-xs text-muted-foreground">
              <tr>
                <th className="px-3 py-2">Name</th><th className="px-3 py-2">Stage</th>
                <th className="px-3 py-2">Value</th><th className="px-3 py-2">Rep</th>
                <th className="px-3 py-2">Next action</th>
              </tr>
            </thead>
            <tbody>
              {rows.map(o => (
                <tr key={o.id} className="border-t border-white/5">
                  <td className="px-3 py-2 font-medium">{o.name}</td>
                  <td className="px-3 py-2"><Badge variant="secondary" className="text-[10px]">{o.stage}</Badge></td>
                  <td className="px-3 py-2">{o.estimatedValueCents ? usd(o.estimatedValueCents) : "—"}</td>
                  <td className="px-3 py-2 text-muted-foreground">{o.assignedRepUsername ? `@${o.assignedRepUsername}` : "—"}</td>
                  <td className="px-3 py-2 text-muted-foreground">{o.nextAction || "—"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <Dialog open={adding} onOpenChange={o => !o && setAdding(false)}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle>New opportunity</DialogTitle>
            <DialogDescription>Standard reference pricing is captured automatically from the live master table when you pick a package.</DialogDescription>
          </DialogHeader>
          <form
            id="opp-form"
            className="space-y-3"
            onSubmit={e => {
              e.preventDefault();
              const fd = new FormData(e.currentTarget as HTMLFormElement);
              const get = (k: string) => (fd.get(k) as string)?.trim() || undefined;
              const accId = get("accountId");
              const pkg = get("packageInterestSlug");
              const val = get("estimatedValue");
              upsert.mutate({
                name: get("name") ?? "",
                accountId: accId ? Number(accId) : undefined,
                industry: get("industry"),
                packageInterestSlug: pkg === "__none__" ? undefined : pkg,
                stage: (get("stage") as (typeof OPPORTUNITY_STAGES)[number]) ?? "New Lead",
                assignedRepUsername: get("assignedRepUsername"),
                estimatedValueCents: val ? Math.round(Number(val) * 100) : undefined,
                nextAction: get("nextAction"),
                notes: get("notes"),
              });
            }}
          >
            <Field label="Opportunity name *"><Input name="name" required /></Field>
            <div className="grid grid-cols-2 gap-3">
              <Field label="Account">
                <select name="accountId" className="h-9 w-full rounded-md border border-input bg-transparent px-3 text-sm">
                  <option value="" className="bg-[#0d0d1a]">— none —</option>
                  {(accounts.data ?? []).map(a => <option key={a.id} value={a.id} className="bg-[#0d0d1a]">{a.businessName}</option>)}
                </select>
              </Field>
              <Field label="Stage">
                <select name="stage" defaultValue="New Lead" className="h-9 w-full rounded-md border border-input bg-transparent px-3 text-sm">
                  {OPPORTUNITY_STAGES.map(s => <option key={s} value={s} className="bg-[#0d0d1a]">{s}</option>)}
                </select>
              </Field>
              <Field label="Package interest">
                <select name="packageInterestSlug" defaultValue="__none__" className="h-9 w-full rounded-md border border-input bg-transparent px-3 text-sm">
                  <option value="__none__" className="bg-[#0d0d1a]">— none —</option>
                  {(packages.data ?? []).map((p: { slug: string; name: string }) => <option key={p.slug} value={p.slug} className="bg-[#0d0d1a]">{p.name}</option>)}
                </select>
              </Field>
              <Field label="Estimated value ($)"><Input name="estimatedValue" type="number" min="0" step="1" /></Field>
              <Field label="Industry"><Input name="industry" /></Field>
              <Field label="Assigned rep (username)"><Input name="assignedRepUsername" /></Field>
            </div>
            <Field label="Next action"><Input name="nextAction" /></Field>
            <Field label="Notes"><Textarea name="notes" rows={2} /></Field>
          </form>
          <DialogFooter>
            <Button variant="outline" className="bg-white/5" onClick={() => setAdding(false)}>Cancel</Button>
            <Button type="submit" form="opp-form" disabled={upsert.isPending} className="bg-orange-500 hover:bg-orange-600">
              {upsert.isPending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />} Save
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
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
