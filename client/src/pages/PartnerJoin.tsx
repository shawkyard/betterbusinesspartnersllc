/**
 * Self-Serve Partner Signup — /refer/join
 *
 * A prospective referral partner fills out this form. We:
 *  1. Create a row in `referralPartners` (status = pending OR active, see admin toggle)
 *  2. Return their slug + QR + vCard links immediately so they can start sharing
 *  3. Prompt them to complete Stripe Connect Express onboarding from their
 *     partner dashboard so commissions can be paid out automatically.
 */
import { useState } from "react";
import { Link } from "wouter";
import { trpc } from "@/lib/trpc";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Loader2, ArrowRight, CheckCircle2, Download, ExternalLink, Copy, QrCode } from "lucide-react";
import { toast } from "sonner";
type ApiResult = {
  slug: string;
  fullName: string;
  status: "pending" | "active";
  cardUrl: string;
  qrPngUrl: string;
  vcfUrl: string;
  payoutsReady: boolean;
};

export default function PartnerJoin() {
  const [form, setForm] = useState({
    fullName: "",
    title: "",
    company: "",
    email: "",
    phone: "",
    headshotUrl: "",
    bio: "",
    payoutMethod: "stripe_connect",
  });
  const [result, setResult] = useState<ApiResult | null>(null);

  const submit = trpc.referralPartners.selfSignup.useMutation({
    onSuccess: (data) => setResult(data),
    onError: (e) => toast.error(e.message || "Could not register. Try again."),
  });

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.fullName || !form.email) {
      toast.error("Name and email are required");
      return;
    }
    submit.mutate({
      fullName: form.fullName,
      email: form.email,
      title: form.title || undefined,
      company: form.company || undefined,
      phone: form.phone || undefined,
      headshotUrl: form.headshotUrl || undefined,
      bio: form.bio || undefined,
      payoutMethod: form.payoutMethod as "stripe_connect" | "ach" | "wise" | "paypal",
    });
  };

  return (
    <div className="min-h-screen bg-[#080810] text-white">
      <div
        className="pointer-events-none absolute inset-x-0 top-0 -z-0 h-[420px] opacity-60"
        style={{
          background:
            "radial-gradient(ellipse 60% 40% at 50% 0%, rgba(249,115,22,0.18) 0%, rgba(249,115,22,0) 70%)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-3xl px-5 pt-12 pb-20">
        <Link href="/" className="text-xs text-white/40 hover:text-white/70">← Back to Better Business Partners</Link>

        {!result ? (
          <>
            <div className="mt-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-orange-500/30 bg-orange-500/10 px-3 py-1 text-xs font-semibold text-orange-300">
                Referral Partner Program · scaling to 10,000 partners
              </div>
              <h1 className="mt-4 text-4xl font-extrabold leading-tight md:text-5xl">
                Earn lifetime commissions referring businesses to BBP.
              </h1>
              <p className="mt-3 max-w-2xl text-base text-white/65">
                Three-tier payout: <strong className="text-white">35%</strong> on setup fees, <strong className="text-white">20%</strong> on year-one subscription, <strong className="text-white">10%</strong> lifetime on every billable for up to 5 years. Paid quarterly via Stripe Connect.
              </p>
              <div className="mt-5 grid grid-cols-3 gap-3 text-xs">
                <Stat value="35%" label="Setup fee" />
                <Stat value="20%" label="Year-1 sub" />
                <Stat value="10%" label="Lifetime · 5yr" />
              </div>
            </div>

            <form onSubmit={onSubmit} className="mt-10 space-y-4 rounded-2xl border border-white/10 bg-white/[0.03] p-6">
              <h2 className="text-xl font-bold">Create your referral card</h2>
              <p className="text-sm text-white/55">Takes 60 seconds. You'll get your personal QR code, e-business-card link, and vCard download immediately.</p>

              <Field label="Full Name *">
                <Input required value={form.fullName} onChange={(e) => setForm({ ...form, fullName: e.target.value })} className="border-white/10 bg-white/5" />
              </Field>
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <Field label="Title">
                  <Input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} placeholder="e.g. CFO, Realtor, Consultant" className="border-white/10 bg-white/5" />
                </Field>
                <Field label="Company">
                  <Input value={form.company} onChange={(e) => setForm({ ...form, company: e.target.value })} className="border-white/10 bg-white/5" />
                </Field>
              </div>
              <Field label="Email *">
                <Input required type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="border-white/10 bg-white/5" />
              </Field>
              <Field label="Phone (text-friendly)">
                <Input value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className="border-white/10 bg-white/5" />
              </Field>
              <Field label="Headshot URL (optional but recommended)">
                <Input value={form.headshotUrl} onChange={(e) => setForm({ ...form, headshotUrl: e.target.value })} className="border-white/10 bg-white/5" placeholder="https://..." />
              </Field>
              <Field label="One-line bio (optional)">
                <Textarea value={form.bio} onChange={(e) => setForm({ ...form, bio: e.target.value })} className="border-white/10 bg-white/5" rows={2} placeholder="One sentence about what you do and who you help." />
              </Field>

              <Field label="How would you like to be paid?">
                <select
                  value={form.payoutMethod}
                  onChange={(e) => setForm({ ...form, payoutMethod: e.target.value })}
                  className="h-10 w-full rounded-md border border-white/10 bg-white/5 px-3 text-sm text-white"
                >
                  <option value="stripe_connect">Stripe Connect (recommended — instant, automated)</option>
                  <option value="ach">ACH / direct deposit</option>
                  <option value="wise">Wise (international)</option>
                  <option value="paypal">PayPal</option>
                </select>
              </Field>

              <div className="rounded-lg border border-orange-500/20 bg-orange-500/5 p-3 text-xs text-orange-100/80">
                By submitting, you agree the BBP team may reach out to verify your identity and W-9 details. Commissions track for up to 5 years per referred customer.
              </div>

              <Button type="submit" size="lg" disabled={submit.isPending} className="w-full bg-gradient-to-r from-orange-500 to-orange-600 text-base font-semibold hover:from-orange-600 hover:to-orange-700">
                {submit.isPending ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
                Create My Referral Card <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </form>
          </>
        ) : (
          <Success result={result} />
        )}
      </div>
    </div>
  );
}

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div className="rounded-xl border border-white/10 bg-white/[0.03] px-3 py-3 text-center">
      <div className="text-xl font-extrabold text-orange-400">{value}</div>
      <div className="mt-0.5 text-[10px] uppercase tracking-wide text-white/45">{label}</div>
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <label className="mb-1 block text-xs font-medium text-white/65">{label}</label>
      {children}
    </div>
  );
}

function Success({ result }: { result: ApiResult }) {
  const fullCardUrl =
    typeof window !== "undefined" ? `${window.location.origin}${result.cardUrl}` : result.cardUrl;
  const fullQrUrl =
    typeof window !== "undefined" ? `${window.location.origin}${result.qrPngUrl}` : result.qrPngUrl;
  const fullVcfUrl =
    typeof window !== "undefined" ? `${window.location.origin}${result.vcfUrl}` : result.vcfUrl;

  const copy = (text: string) => {
    navigator.clipboard?.writeText(text);
    toast.success("Copied to clipboard");
  };

  return (
    <div className="mt-8">
      <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-300">
        <CheckCircle2 className="h-3.5 w-3.5" /> You're in, {result.fullName.split(" ")[0]}.
      </div>
      <h1 className="mt-4 text-3xl font-extrabold leading-tight md:text-4xl">Your referral card is live.</h1>
      <p className="mt-2 text-white/65">
        {result.status === "pending"
          ? "Approval pending — you'll receive a confirmation email shortly. Your link still works for sharing right now."
          : "You're approved and live. Start sharing your link below."}{" "}
        {!result.payoutsReady && (
          <span className="text-amber-300/80">
            Next step: complete your 60-second Stripe Connect onboarding from your partner dashboard so commissions can be paid out automatically.
          </span>
        )}
      </p>

      <div className="mt-8 space-y-4">
        {/* Card link */}
        <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
          <div className="text-xs font-bold uppercase tracking-wide text-white/40">Your e-business-card link</div>
          <div className="mt-2 flex items-center gap-2">
            <code className="flex-1 truncate rounded-md border border-white/10 bg-black/40 px-3 py-2 font-mono text-sm text-orange-200">
              {fullCardUrl}
            </code>
            <Button size="sm" variant="outline" onClick={() => copy(fullCardUrl)} className="h-9 border-white/15 bg-transparent text-white hover:bg-white/10">
              <Copy className="mr-1 h-3.5 w-3.5" /> Copy
            </Button>
            <a href={result.cardUrl} target="_blank" rel="noreferrer">
              <Button size="sm" className="h-9 bg-orange-500 hover:bg-orange-600">
                <ExternalLink className="mr-1 h-3.5 w-3.5" /> Preview
              </Button>
            </a>
          </div>
          <div className="mt-2 text-xs text-white/50">Share this link in texts, emails, your bio, anywhere. Every visit auto-attributes for 5 years.</div>
        </div>

        {/* QR + vCard */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <a href={result.qrPngUrl} download className="group rounded-2xl border border-white/10 bg-white/[0.03] p-5 transition hover:border-orange-500/40 hover:bg-orange-500/5">
            <div className="flex items-center gap-3">
              <div className="rounded-lg bg-orange-500/10 p-2 text-orange-300">
                <QrCode className="h-5 w-5" />
              </div>
              <div>
                <div className="font-bold text-white">Download QR PNG</div>
                <div className="text-xs text-white/55">600×600 · for print + digital</div>
              </div>
              <Download className="ml-auto h-4 w-4 text-white/40 transition group-hover:text-orange-300" />
            </div>
            <div className="mt-3 truncate font-mono text-[11px] text-white/40">{fullQrUrl}</div>
          </a>
          <a href={result.vcfUrl} download className="group rounded-2xl border border-white/10 bg-white/[0.03] p-5 transition hover:border-orange-500/40 hover:bg-orange-500/5">
            <div className="flex items-center gap-3">
              <div className="rounded-lg bg-orange-500/10 p-2 text-orange-300">
                <Download className="h-5 w-5" />
              </div>
              <div>
                <div className="font-bold text-white">Download vCard (.vcf)</div>
                <div className="text-xs text-white/55">Save yourself to prospects' phones</div>
              </div>
              <Download className="ml-auto h-4 w-4 text-white/40 transition group-hover:text-orange-300" />
            </div>
            <div className="mt-3 truncate font-mono text-[11px] text-white/40">{fullVcfUrl}</div>
          </a>
        </div>

        <DashboardCta slug={result.slug} />

        <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-5">
          <div className="mb-2 text-sm font-bold text-white">What happens next</div>
          <ul className="space-y-1.5 text-sm text-white/65">
            <li>1. Share your link or QR with prospects — they land on your branded card.</li>
            <li>2. They click "Get My Free Audit" → we scan their site within 24 hours.</li>
            <li>3. Commissions auto-track for 5 years on every charge — 35% setup / 20% months 1–12 / 10% months 13–60.</li>
            <li>4. Payouts run via Stripe Connect Express straight to your bank.</li>
          </ul>
        </div>
      </div>
    </div>
  );
}

function DashboardCta({ slug }: { slug: string }) {
  const tokenQuery = trpc.partnerPayouts.getDashboardToken.useQuery({ slug });
  const url = tokenQuery.data?.dashboardUrl;
  return (
    <div className="rounded-2xl border border-emerald-500/25 bg-emerald-500/[0.06] p-5">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="text-sm font-bold text-emerald-100">Set up your bank payouts (60 seconds)</div>
          <div className="mt-1 text-xs text-emerald-100/75">
            Open your private partner dashboard to finish Stripe Connect onboarding and track every commission.
          </div>
        </div>
        {url ? (
          <Link href={url}>
            <Button className="bg-emerald-500 text-emerald-950 hover:bg-emerald-400">
              Open Dashboard <ArrowRight className="ml-1.5 h-4 w-4" />
            </Button>
          </Link>
        ) : (
          <Button disabled className="bg-emerald-500/40 text-emerald-100/80">
            <Loader2 className="mr-1.5 h-4 w-4 animate-spin" /> Preparing…
          </Button>
        )}
      </div>
    </div>
  );
}
