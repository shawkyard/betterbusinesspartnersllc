/**
 * Public Partner E-Business-Card — /p/:slug
 *
 * The QR code on every printed/digital BBP referral card points here.
 * Same template for all 10,000 partners; only photo, name, title, contact change.
 *
 * What this page does:
 *  - Loads partner data by slug
 *  - Drops a 5-year first-party cookie `bbp_ref_slug = <slug>` so Stripe checkout
 *    can later pass it as metadata.bbp_ref_slug for commission attribution
 *  - Drives the prospect into the free Executive Audience Page Audit (ScanDrawer)
 *  - Falls back to a clear 404 if slug is invalid or partner is paused
 */
import { useEffect } from "react";
import { useParams, useLocation, Link } from "wouter";
import { trpc } from "@/lib/trpc";
import { useScan } from "@/contexts/ScanContext";
import { Button } from "@/components/ui/button";
import { Loader2, ArrowRight, Phone, Mail, Shield, Clock, Sparkles, CheckCircle2 } from "lucide-react";
import PartnerShareToolbar from "@/components/PartnerShareToolbar";
import { DefinitionsProvider, Footnotes } from "@/components/Definition";
const REFERRAL_COOKIE_NAME = "bbp_ref_slug";
const REFERRAL_COOKIE_DAYS = 5 * 365; // 5 years

function setReferralCookie(slug: string) {
  if (typeof document === "undefined") return;
  const expires = new Date();
  expires.setDate(expires.getDate() + REFERRAL_COOKIE_DAYS);
  // SameSite=Lax keeps the cookie on top-level navigations to checkout
  document.cookie = `${REFERRAL_COOKIE_NAME}=${encodeURIComponent(
    slug
  )}; expires=${expires.toUTCString()}; path=/; SameSite=Lax`;
}

export default function PartnerCard() {
  return (
    <DefinitionsProvider>
      <PartnerCardInner />
    </DefinitionsProvider>
  );
}

function PartnerCardInner() {
  const params = useParams<{ slug: string }>();
  const slug = params.slug ?? "";
  const [, navigate] = useLocation();
  const { openScan } = useScan();

  const partnerQuery = trpc.referralPartners.getBySlug.useQuery(
    { slug },
    { enabled: !!slug, retry: false }
  );

  // Drop the 5-year first-touch cookie once the partner loads + is active
  useEffect(() => {
    if (partnerQuery.data) {
      setReferralCookie(partnerQuery.data.slug);
      // Mirror to localStorage as a backup
      try {
        localStorage.setItem("bbp_ref_slug", partnerQuery.data.slug);
        localStorage.setItem("bbp_ref_at", new Date().toISOString());
      } catch {
        // ignore quota / privacy mode
      }
    }
  }, [partnerQuery.data]);

  if (partnerQuery.isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#080810] text-white">
        <Loader2 className="h-6 w-6 animate-spin text-orange-400" />
      </div>
    );
  }

  if (!partnerQuery.data) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-[#080810] px-6 text-center text-white">
        <h1 className="mb-3 text-3xl font-extrabold">Card not found</h1>
        <p className="mb-6 max-w-md text-white/60">
          This referral card link looks incorrect or has been deactivated. Tap below to visit the main BBP site for your free audience-page audit.
        </p>
        <Link href="/" className="inline-flex items-center gap-2 rounded-lg bg-orange-500 px-5 py-3 font-semibold text-white hover:bg-orange-600">
          Continue to Better Business Partners <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    );
  }

  const p = partnerQuery.data;
  const initials = p.fullName
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase() ?? "")
    .join("");

  return (
    <div className="min-h-screen bg-[#080810] text-white">
      {/* Hero gradient */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 -z-0 h-[480px] opacity-60"
        style={{
          background:
            "radial-gradient(ellipse 60% 40% at 50% 0%, rgba(249,115,22,0.18) 0%, rgba(249,115,22,0) 70%)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-3xl px-5 pt-10 pb-20">
        {/* BBP brand strip */}
        <div className="mb-8 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 text-sm text-white/60 hover:text-white">
            <span className="font-bold tracking-tight text-white">Better Business Partners</span>
            <span className="rounded bg-white/10 px-1.5 py-0.5 text-[10px] uppercase tracking-wider text-white/50">LLC</span>
          </Link>
          <div className="text-xs text-white/40">Referral Partner</div>
        </div>

        {/* Card */}
        <div className="overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-[#15151f] via-[#0e0e18] to-[#0a0a14] shadow-[0_25px_80px_-15px_rgba(0,0,0,0.6)]">
          {/* Top photo / name strip */}
          <div className="relative px-7 pt-8 pb-6">
            <div className="flex items-start gap-5">
              {p.headshotUrl ? (
                <img
                  src={p.headshotUrl}
                  alt={p.fullName}
                  className="h-24 w-24 flex-shrink-0 rounded-2xl border border-white/10 object-cover shadow-lg"
                  loading="eager"
                />
              ) : (
                <div className="flex h-24 w-24 flex-shrink-0 items-center justify-center rounded-2xl border border-orange-500/30 bg-gradient-to-br from-orange-500/30 to-orange-700/10 text-3xl font-bold">
                  {initials || "BBP"}
                </div>
              )}
              <div className="min-w-0 flex-1">
                <div className="text-xs font-semibold uppercase tracking-[0.18em] text-orange-400">
                  Referral Partner
                </div>
                <h1 className="mt-1 text-3xl font-extrabold leading-tight">{p.fullName}</h1>
                {p.title && <div className="mt-1 text-sm text-white/70">{p.title}</div>}
                {p.company && <div className="text-sm text-white/50">{p.company}</div>}
              </div>
            </div>

            {p.bio && (
              <p className="mt-5 text-sm leading-relaxed text-white/70">{p.bio}</p>
            )}

            {/* Contact row */}
            <div className="mt-5 flex flex-wrap gap-2">
              {p.phone && (
                <a
                  href={`tel:${p.phone.replace(/[^\d+]/g, "")}`}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs text-white/80 hover:bg-white/10"
                >
                  <Phone className="h-3.5 w-3.5" /> {p.phone}
                </a>
              )}
              <a
                href={`mailto:${p.email}`}
                className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs text-white/80 hover:bg-white/10"
              >
                <Mail className="h-3.5 w-3.5" /> {p.email}
              </a>
              <a
                href={`/api/referral-partners/${p.slug}/contact.vcf`}
                className="inline-flex items-center gap-1.5 rounded-lg border border-orange-500/40 bg-orange-500/10 px-3 py-1.5 text-xs text-orange-300 hover:bg-orange-500/20"
              >
                Save to Contacts
              </a>
            </div>
          </div>

          {/* Offer block */}
          <div className="border-t border-white/5 bg-white/[0.02] px-7 py-8">
            <div className="mb-2 inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 text-xs font-semibold text-emerald-300">
              <Sparkles className="h-3 w-3" /> Free — referred by {p.fullName.split(" ")[0]}
            </div>
            <h2 className="text-2xl font-extrabold leading-tight">
              Get your <span className="text-orange-400">Free Executive Audience-Page Audit</span>
            </h2>
            <p className="mt-2 text-sm text-white/65">
              We scan your website, identify the audiences your current site is missing, and deliver a full report plus 1–2 sample audience pages — built specifically for your business — within 24 hours.
            </p>

            <ul className="mt-5 space-y-2 text-sm">
              {[
                "Full audience-page audit of your current site",
                "1–2 custom audience pages built for you to keep",
                "Delivered in 24 hours — by a human, not a generic AI report",
                "Zero cost, zero obligation, no credit card",
              ].map((line) => (
                <li key={line} className="flex items-start gap-2 text-white/80">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 flex-shrink-0 text-emerald-400" />
                  <span>{line}</span>
                </li>
              ))}
            </ul>

            <Button
              onClick={() => openScan()}
              size="lg"
              className="mt-6 w-full bg-gradient-to-r from-orange-500 to-orange-600 text-base font-semibold shadow-lg shadow-orange-500/30 hover:from-orange-600 hover:to-orange-700"
            >
              Get My Free Audit <ArrowRight className="ml-2 h-4 w-4" />
            </Button>

            <div className="mt-3 flex items-center justify-center gap-4 text-[11px] text-white/40">
              <span className="inline-flex items-center gap-1"><Clock className="h-3 w-3" /> 24-hour turnaround</span>
              <span className="inline-flex items-center gap-1"><Shield className="h-3 w-3" /> Your info stays private</span>
            </div>
          </div>
        </div>

        {/* Trust strip below the card */}
        <div className="mt-6 grid grid-cols-2 gap-3 text-xs text-white/55 sm:grid-cols-3">
          <FactPill label="Audiences identified" value="6 avg" />
          <FactPill label="Avg traffic lift" value="15×" />
          <FactPill label="Setup fee" value="One-time" />
        </div>

        {/* Phase 6: Share toolbar (FB / LinkedIn / X / WhatsApp / SMS / Email + QR + vCard) */}
        <PartnerShareToolbar slug={p.slug} fullName={p.fullName} />

        {/* Definition footnotes for QR + vCard (auto-collected) */}
        <Footnotes dark />

        {/* Footer link to learn more */}
        <div className="mt-8 text-center text-xs text-white/40">
          Curious what we build?{" "}
          <Link href="/use-cases" className="text-orange-400 hover:text-orange-300">
            See 10 sample audience pages →
          </Link>
        </div>
      </div>
    </div>
  );
}

function FactPill({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2.5 text-center">
      <div className="text-base font-bold text-white">{value}</div>
      <div className="mt-0.5 text-[10px] uppercase tracking-wide text-white/45">{label}</div>
    </div>
  );
}
