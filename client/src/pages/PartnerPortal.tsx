/**
 * /portal/:slug — Partner Portal Index (Phase 7 of Partner Program 2.0)
 *
 * Token-gated read of every dimension the partner cares about:
 *   - Stripe Connect Express status (active / pending / restricted / none)
 *   - Next quarterly payout date (computed server-side, timezone-stable)
 *   - Pending vs paid commission totals
 *   - Full commission ledger (per-charge breakdown)
 *   - Outreach pipeline (light CRM: who they sent their card to, pipeline status)
 *   - Magic-link entry point when arriving without a token
 *
 * Every acronym (BPS, MoM, KYC, NEC, ACH) glossed on first mention via the
 * <Definition> + <Footnotes /> treatment.
 *
 * Auth model: the partner gets here via an emailed magic-link
 *   /portal/{slug}?token={hmac}
 * which uses the same HMAC-signed-slug token as the legacy
 * /p/:slug/dashboard route. Reusing the token keeps backwards compat with
 * every dashboard link the system has ever emitted.
 */
import { useEffect, useMemo, useState } from "react";
import { useParams, useLocation, Link } from "wouter";
import { trpc } from "@/lib/trpc";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Loader2,
  Mail,
  ArrowRight,
  Calendar,
  CheckCircle2,
  AlertCircle,
  Plus,
  ExternalLink,
} from "lucide-react";
import {
  DefinitionsProvider,
  Definition,
  Footnotes,
} from "@/components/Definition";

const CHANNELS = [
  { key: "linkedin", label: "LinkedIn" },
  { key: "email", label: "Email" },
  { key: "sms", label: "SMS" },
  { key: "phone", label: "Phone" },
  { key: "in_person", label: "In person" },
  { key: "other", label: "Other" },
] as const;

const PIPELINE = [
  { key: "sent", label: "Sent", color: "text-white/70 bg-white/10" },
  { key: "replied", label: "Replied", color: "text-sky-200 bg-sky-500/15" },
  { key: "meeting", label: "Meeting", color: "text-amber-200 bg-amber-500/15" },
  { key: "converted", label: "Converted", color: "text-emerald-200 bg-emerald-500/15" },
  { key: "dead", label: "Dead", color: "text-white/40 bg-white/5" },
] as const;

function formatUsd(cents: number): string {
  return `$${(cents / 100).toFixed(2)}`;
}

function StatusBadge({ status }: { status: string | null | undefined }) {
  const map: Record<string, { label: string; cls: string }> = {
    active: {
      label: "Active",
      cls: "border-emerald-500/40 bg-emerald-500/10 text-emerald-300",
    },
    pending: {
      label: "Awaiting Stripe verification",
      cls: "border-amber-500/40 bg-amber-500/10 text-amber-300",
    },
    restricted: {
      label: "Action required in Stripe",
      cls: "border-rose-500/40 bg-rose-500/10 text-rose-300",
    },
    none: {
      label: "Not connected",
      cls: "border-white/15 bg-white/5 text-white/70",
    },
  };
  const cfg = map[status ?? "none"] ?? map.none;
  return (
    <span
      data-testid="portal-connect-status"
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-semibold ${cfg.cls}`}
    >
      {cfg.label}
    </span>
  );
}

export default function PartnerPortal() {
  return (
    <DefinitionsProvider>
      <PartnerPortalInner />
    </DefinitionsProvider>
  );
}

function PartnerPortalInner() {
  const params = useParams<{ slug: string }>();
  const slug = params.slug ?? "";
  const [location] = useLocation();
  const token = useMemo(() => {
    if (typeof window === "undefined") return "";
    const url = new URL(window.location.href);
    return url.searchParams.get("token") ?? "";
  }, [location]);

  const enabled = !!slug && !!token;

  const dashboard = trpc.partnerPayouts.getDashboard.useQuery(
    { slug, token },
    { enabled, retry: false }
  );

  const nextPayout = trpc.partnerPayouts.getNextPayoutDate.useQuery(undefined, {
    enabled,
  });

  // Token missing → show magic-link form
  if (!enabled) {
    return <MagicLinkForm slug={slug} />;
  }

  if (dashboard.isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#080810] text-white">
        <Loader2 className="h-6 w-6 animate-spin text-orange-400" />
      </div>
    );
  }

  if (dashboard.error || !dashboard.data) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-[#080810] px-6 text-center text-white">
        <AlertCircle className="mb-3 h-8 w-8 text-rose-400" />
        <h1 className="mb-2 text-2xl font-bold">Portal link invalid</h1>
        <p className="mb-6 max-w-md text-white/60">
          This portal link looks invalid or expired. Enter your email below and
          we'll send you a fresh one.
        </p>
        <MagicLinkForm slug={slug} compact />
      </div>
    );
  }

  const d = dashboard.data;

  const pendingPaid = useMemo(() => {
    let pending = 0;
    let paid = 0;
    for (const c of d.commissions) {
      if (c.status === "paid") paid += c.commissionAmountCents;
      else if (c.status === "approved" || c.status === "pending" || c.status === "held")
        pending += c.commissionAmountCents;
    }
    return { pending, paid };
  }, [d.commissions]);

  return (
    <div data-testid="partner-portal" className="min-h-screen bg-[#080810] text-white">
      {/* hero gradient */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 -z-0 h-[420px] opacity-60"
        style={{
          background:
            "radial-gradient(ellipse 60% 40% at 50% 0%, rgba(249,115,22,0.18) 0%, rgba(249,115,22,0) 70%)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-5xl px-5 pt-10 pb-20">
        {/* brand strip */}
        <div className="mb-8 flex items-center justify-between">
          <Link href="/" className="text-sm text-white/60 hover:text-white">
            <span className="font-bold tracking-tight text-white">Better Business Partners</span>{" "}
            <span className="rounded bg-white/10 px-1.5 py-0.5 text-[10px] uppercase tracking-wider text-white/50">
              Partner Portal
            </span>
          </Link>
          <div className="flex items-center gap-2 text-xs text-white/40">
            <StatusBadge status={d.connectStatus} />
          </div>
        </div>

        {/* greeting */}
        <h1 className="mb-2 text-3xl font-extrabold leading-tight">
          Welcome, {d.fullName.split(/\s+/)[0]}
        </h1>
        <p className="mb-8 max-w-xl text-sm text-white/65">
          Your card lives at{" "}
          <Link
            href={`/refer/${d.slug}`}
            className="text-orange-300 hover:text-orange-200"
          >
            /refer/{d.slug}
          </Link>
          . Below is every commission tied to that link, your{" "}
          <Definition
            term="Stripe Connect Express"
            abbr="Connect"
            body="Stripe's hosted onboarding flow that handles W-9 / KYC / bank capture and 1099-NEC issuance on our behalf. Once you complete it, transfers land directly in your bank account."
          />{" "}
          status, and your outreach pipeline.
        </p>

        {/* KPI Row */}
        <div className="mb-8 grid grid-cols-1 gap-3 sm:grid-cols-3">
          <KpiCard
            label="Pending"
            value={formatUsd(pendingPaid.pending)}
            tone="amber"
            data-testid="portal-pending"
          />
          <KpiCard
            label="Paid lifetime"
            value={formatUsd(pendingPaid.paid)}
            tone="emerald"
            data-testid="portal-paid"
          />
          <KpiCard
            label="Next payout"
            value={nextPayout.data?.label ?? "—"}
            icon={<Calendar className="h-4 w-4" />}
            tone="white"
            data-testid="portal-next-payout"
          />
        </div>

        {/* Onboarding nudge if not active yet */}
        {d.connectStatus !== "active" && (
          <div
            data-testid="portal-onboard-nudge"
            className="mb-6 flex items-start gap-4 rounded-2xl border border-amber-500/30 bg-amber-500/[0.06] p-5"
          >
            <AlertCircle className="mt-0.5 h-5 w-5 flex-shrink-0 text-amber-300" />
            <div className="flex-1">
              <h3 className="mb-1 text-sm font-semibold text-amber-200">
                Finish your Stripe Connect setup
              </h3>
              <p className="mb-3 text-sm text-white/70">
                We can only release payouts to partners who've completed{" "}
                <Definition
                  term="Know Your Customer"
                  abbr="KYC"
                  body="Identity + tax verification required by US banking regulation before any business can move funds to you. Stripe walks you through it — usually under 5 minutes."
                />{" "}
                with Stripe and connected a US bank account for{" "}
                <Definition
                  term="Automated Clearing House"
                  abbr="ACH"
                  body="The US bank-to-bank rail Stripe uses to deposit your commissions. No card needed — direct deposit into the account you choose."
                />{" "}
                deposit. Takes a few minutes.
              </p>
              <Link
                href={`/portal/${d.slug}/onboard?token=${token}`}
                className="inline-flex items-center gap-1.5 rounded-lg bg-amber-500 px-4 py-2 text-sm font-semibold text-black hover:bg-amber-400"
              >
                Continue onboarding <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        )}

        {/* Commission Ledger */}
        <section className="mb-10">
          <h2 className="mb-3 text-lg font-bold">Commission ledger</h2>
          {d.commissions.length === 0 ? (
            <p className="rounded-xl border border-white/10 bg-white/[0.03] p-5 text-sm text-white/55">
              No commissions yet. Once a contact you sent your card to buys, you'll see
              every charge here with the exact{" "}
              <Definition
                term="Basis Points"
                abbr="BPS"
                body="A unit equal to 0.01%. So 3,500 BPS = 35%. We use it because percentages on small dollars round badly."
              />{" "}
              applied and the date that row releases for payout.
            </p>
          ) : (
            <div className="overflow-hidden rounded-xl border border-white/10 bg-white/[0.02]">
              <table data-testid="portal-ledger" className="w-full text-left text-sm">
                <thead className="bg-white/[0.04] text-xs uppercase tracking-wider text-white/50">
                  <tr>
                    <th className="px-4 py-3">Date</th>
                    <th className="px-4 py-3">Charge</th>
                    <th className="px-4 py-3 text-right">Gross</th>
                    <th className="px-4 py-3 text-right">Rate</th>
                    <th className="px-4 py-3 text-right">Commission</th>
                    <th className="px-4 py-3">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {d.commissions.map((c) => (
                    <tr key={c.id} className="border-t border-white/5">
                      <td className="px-4 py-3 text-white/80">
                        {new Date(c.createdAt).toLocaleDateString()}
                      </td>
                      <td className="px-4 py-3 text-white/70">
                        {c.chargeType.replace(/_/g, " ")}
                        {c.monthIndex > 0 && (
                          <span className="ml-1 text-white/40">
                            ·{" "}
                            <Definition
                              term="Month-on-Month"
                              abbr="MoM"
                              body="The month number of a recurring subscription charge, counted from the first paid month. We use it to apply different commission tiers across the lifecycle."
                            />{" "}
                            {c.monthIndex}
                          </span>
                        )}
                      </td>
                      <td className="px-4 py-3 text-right text-white/80">
                        {formatUsd(c.grossAmountCents)}
                      </td>
                      <td className="px-4 py-3 text-right text-white/60">
                        {(c.commissionRateBps / 100).toFixed(1)}%
                      </td>
                      <td className="px-4 py-3 text-right font-semibold text-orange-300">
                        {formatUsd(c.commissionAmountCents)}
                      </td>
                      <td className="px-4 py-3">
                        <CommissionStatusBadge status={c.status} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>

        {/* Outreach pipeline */}
        <OutreachPanel slug={slug} token={token} />

        {/* Footer */}
        <div className="mt-10 flex items-center justify-between text-xs text-white/40">
          <span>
            Need help? Email{" "}
            <a
              href="mailto:sales@wastachgroiai.com"
              className="text-orange-300 hover:text-orange-200"
            >
              sales@wastachgroiai.com
            </a>
          </span>
          <a
            href={`/refer/${d.slug}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 hover:text-white"
          >
            Open my public card <ExternalLink className="h-3 w-3" />
          </a>
        </div>

        {/* Footnotes auto-collected from <Definition>s above */}
        <Footnotes dark />
      </div>
    </div>
  );
}

function KpiCard({
  label,
  value,
  tone,
  icon,
  ...rest
}: {
  label: string;
  value: string;
  tone: "amber" | "emerald" | "white";
  icon?: React.ReactNode;
  [k: string]: any;
}) {
  const toneCls = {
    amber: "text-amber-300",
    emerald: "text-emerald-300",
    white: "text-white",
  }[tone];
  return (
    <div
      {...rest}
      className="rounded-2xl border border-white/10 bg-white/[0.04] p-5"
    >
      <div className="mb-1 flex items-center gap-1.5 text-[11px] uppercase tracking-wider text-white/45">
        {icon}
        {label}
      </div>
      <div className={`text-2xl font-extrabold ${toneCls}`}>{value}</div>
    </div>
  );
}

function CommissionStatusBadge({ status }: { status: string }) {
  const map: Record<string, { cls: string; label: string }> = {
    pending: { cls: "bg-white/10 text-white/65", label: "Pending" },
    held: { cls: "bg-amber-500/15 text-amber-200", label: "Held" },
    approved: { cls: "bg-sky-500/15 text-sky-200", label: "Approved" },
    paid: { cls: "bg-emerald-500/15 text-emerald-200", label: "Paid" },
    voided: { cls: "bg-rose-500/15 text-rose-200", label: "Voided" },
    expired: { cls: "bg-white/5 text-white/40", label: "Expired" },
  };
  const cfg = map[status] ?? map.pending;
  return (
    <span className={`rounded-full px-2 py-0.5 text-[11px] font-semibold ${cfg.cls}`}>
      {cfg.label}
    </span>
  );
}

function OutreachPanel({ slug, token }: { slug: string; token: string }) {
  const utils = trpc.useUtils();
  const outreachQ = trpc.partnerPayouts.listOutreach.useQuery(
    { slug, token },
    { retry: false }
  );
  const logMut = trpc.partnerPayouts.logOutreach.useMutation({
    onSuccess: () => utils.partnerPayouts.listOutreach.invalidate(),
  });
  const setStatusMut = trpc.partnerPayouts.setOutreachStatus.useMutation({
    onSuccess: () => utils.partnerPayouts.listOutreach.invalidate(),
  });

  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({
    contactName: "",
    contactCompany: "",
    contactEmail: "",
    contactPhone: "",
    channel: "linkedin" as "linkedin" | "email" | "sms" | "phone" | "in_person" | "other",
    note: "",
  });

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.contactName.trim()) return;
    logMut.mutate(
      {
        slug,
        token,
        contactName: form.contactName.trim(),
        contactCompany: form.contactCompany.trim() || undefined,
        contactEmail: form.contactEmail.trim() || undefined,
        contactPhone: form.contactPhone.trim() || undefined,
        channel: form.channel,
        note: form.note.trim() || undefined,
      },
      {
        onSuccess: () => {
          setForm({
            contactName: "",
            contactCompany: "",
            contactEmail: "",
            contactPhone: "",
            channel: "linkedin",
            note: "",
          });
          setOpen(false);
        },
      }
    );
  };

  return (
    <section data-testid="portal-outreach" className="mb-10">
      <div className="mb-3 flex items-center justify-between">
        <h2 className="text-lg font-bold">Outreach pipeline</h2>
        <Button
          size="sm"
          onClick={() => setOpen((v) => !v)}
          className="bg-orange-500 hover:bg-orange-600"
        >
          <Plus className="mr-1 h-3.5 w-3.5" />
          {open ? "Close" : "Log a contact"}
        </Button>
      </div>

      {open && (
        <form
          onSubmit={submit}
          data-testid="portal-outreach-form"
          className="mb-5 grid grid-cols-1 gap-3 rounded-xl border border-white/10 bg-white/[0.04] p-4 sm:grid-cols-2"
        >
          <div>
            <Label htmlFor="contactName">Contact name *</Label>
            <Input
              id="contactName"
              required
              value={form.contactName}
              onChange={(e) =>
                setForm((f) => ({ ...f, contactName: e.target.value }))
              }
              className="mt-1"
            />
          </div>
          <div>
            <Label htmlFor="contactCompany">Company</Label>
            <Input
              id="contactCompany"
              value={form.contactCompany}
              onChange={(e) =>
                setForm((f) => ({ ...f, contactCompany: e.target.value }))
              }
              className="mt-1"
            />
          </div>
          <div>
            <Label htmlFor="contactEmail">Email</Label>
            <Input
              id="contactEmail"
              type="email"
              value={form.contactEmail}
              onChange={(e) =>
                setForm((f) => ({ ...f, contactEmail: e.target.value }))
              }
              className="mt-1"
            />
          </div>
          <div>
            <Label htmlFor="contactPhone">Phone</Label>
            <Input
              id="contactPhone"
              value={form.contactPhone}
              onChange={(e) =>
                setForm((f) => ({ ...f, contactPhone: e.target.value }))
              }
              className="mt-1"
            />
          </div>
          <div>
            <Label htmlFor="channel">Channel</Label>
            <select
              id="channel"
              value={form.channel}
              onChange={(e) =>
                setForm((f) => ({ ...f, channel: e.target.value as typeof form.channel }))
              }
              className="mt-1 h-9 w-full rounded-md border border-white/10 bg-black/40 px-2 text-sm text-white"
            >
              {CHANNELS.map((c) => (
                <option key={c.key} value={c.key}>
                  {c.label}
                </option>
              ))}
            </select>
          </div>
          <div className="sm:col-span-2">
            <Label htmlFor="note">Note</Label>
            <Textarea
              id="note"
              rows={3}
              value={form.note}
              onChange={(e) => setForm((f) => ({ ...f, note: e.target.value }))}
              className="mt-1"
            />
          </div>
          <div className="sm:col-span-2 flex items-center justify-end gap-2">
            <Button
              type="submit"
              disabled={logMut.isPending || !form.contactName.trim()}
              className="bg-orange-500 hover:bg-orange-600"
            >
              {logMut.isPending ? (
                <Loader2 className="mr-1.5 h-3.5 w-3.5 animate-spin" />
              ) : null}
              Save
            </Button>
          </div>
        </form>
      )}

      {outreachQ.isLoading ? (
        <div className="rounded-xl border border-white/10 bg-white/[0.03] p-5 text-sm text-white/55">
          <Loader2 className="mr-1.5 inline h-3.5 w-3.5 animate-spin" />
          Loading…
        </div>
      ) : outreachQ.data && outreachQ.data.rows.length > 0 ? (
        <>
          {/* Pipeline summary */}
          <div className="mb-3 flex flex-wrap gap-2">
            {PIPELINE.map((p) => (
              <span
                key={p.key}
                className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-semibold ${p.color}`}
              >
                {p.label}: {outreachQ.data!.summary.byStatus[p.key]}
              </span>
            ))}
          </div>
          {/* Rows */}
          <div className="overflow-hidden rounded-xl border border-white/10 bg-white/[0.02]">
            <table className="w-full text-left text-sm">
              <thead className="bg-white/[0.04] text-xs uppercase tracking-wider text-white/50">
                <tr>
                  <th className="px-4 py-3">Contact</th>
                  <th className="px-4 py-3">Channel</th>
                  <th className="px-4 py-3">Note</th>
                  <th className="px-4 py-3">Status</th>
                </tr>
              </thead>
              <tbody>
                {outreachQ.data.rows.map((row) => (
                  <tr key={row.id} className="border-t border-white/5">
                    <td className="px-4 py-3">
                      <div className="font-semibold text-white">{row.contactName}</div>
                      {row.contactCompany && (
                        <div className="text-xs text-white/50">{row.contactCompany}</div>
                      )}
                    </td>
                    <td className="px-4 py-3 text-white/70">{row.channel}</td>
                    <td className="max-w-md px-4 py-3 text-xs text-white/55">
                      {row.note || "—"}
                    </td>
                    <td className="px-4 py-3">
                      <select
                        value={row.status}
                        disabled={setStatusMut.isPending}
                        onChange={(e) =>
                          setStatusMut.mutate({
                            slug,
                            token,
                            outreachId: row.id,
                            status: e.target.value as
                              | "sent"
                              | "replied"
                              | "meeting"
                              | "converted"
                              | "dead",
                          })
                        }
                        className="h-8 rounded-md border border-white/10 bg-black/40 px-2 text-xs text-white"
                      >
                        {PIPELINE.map((p) => (
                          <option key={p.key} value={p.key}>
                            {p.label}
                          </option>
                        ))}
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      ) : (
        <p className="rounded-xl border border-white/10 bg-white/[0.03] p-5 text-sm text-white/55">
          No outreach logged yet. Tap "Log a contact" above the first time you
          DM or email someone your card link — you'll see your pipeline build up
          here as people reply, book meetings, and convert.
        </p>
      )}
    </section>
  );
}

// ─── Magic-link entry ────────────────────────────────────────────────────────

function MagicLinkForm({ slug, compact }: { slug: string; compact?: boolean }) {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);

  const req = trpc.partnerPayouts.requestMagicLink.useMutation({
    onSuccess: () => setSent(true),
  });

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    req.mutate({ email: email.trim(), origin: window.location.origin });
  };

  const inner = (
    <div className="w-full max-w-md">
      <h1 className="mb-2 text-2xl font-extrabold">Your portal link</h1>
      <p className="mb-5 text-sm text-white/65">
        Enter the email you signed up with and we'll send you a one-tap link to
        your portal. Bookmark it — it never expires.
      </p>
      <form
        onSubmit={onSubmit}
        data-testid="portal-magic-link-form"
        className="space-y-3"
      >
        <Input
          type="email"
          required
          placeholder="you@yourcompany.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          autoFocus
        />
        <Button
          type="submit"
          disabled={req.isPending || sent}
          className="w-full bg-orange-500 hover:bg-orange-600"
        >
          {req.isPending ? (
            <Loader2 className="mr-1.5 h-4 w-4 animate-spin" />
          ) : sent ? (
            <CheckCircle2 className="mr-1.5 h-4 w-4 text-emerald-300" />
          ) : (
            <Mail className="mr-1.5 h-4 w-4" />
          )}
          {sent ? "Check your inbox" : "Email me the link"}
        </Button>
      </form>
      {sent && (
        <p className="mt-3 text-xs text-emerald-200">
          If that email is a partner on file, you'll see the message within a
          minute. Search for "Better Business Partners".
        </p>
      )}
      <p className="mt-6 text-[11px] text-white/35">
        Slug requested:{" "}
        <code className="rounded bg-white/5 px-1 py-0.5">{slug || "—"}</code>
      </p>
    </div>
  );

  if (compact) return inner;

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#080810] px-6 text-white">
      {inner}
    </div>
  );
}
