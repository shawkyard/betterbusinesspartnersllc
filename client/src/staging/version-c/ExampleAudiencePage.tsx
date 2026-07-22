// ============================================================
// Version C Staging — Example Audience Page
//
// Single typed component that renders any industry from DEMO_REGISTRY.
// All copy reads from the central config so adding industries = appending
// to the registry, not editing this file.
//
// No real photos, no real-customer claims. Every page is labeled
// "DEMO — built by Better Business Partners as an example" so we never
// imply a relationship with a customer we don't yet have.
// ============================================================

import { useRoute, Link } from "wouter";
import {
  DEMO_REGISTRY,
  OFFER_TIERS,
  CONTACT_CONFIG,
  COPY,
} from "./config/audienceRevenueConfig";
import { ArrowRight, ArrowLeft, Phone, CheckCircle2, Sparkles } from "lucide-react";

export default function ExampleAudiencePage() {
  const [, params] = useRoute("/audience-revenue-system-preview/examples/:industry");
  const slug = params?.industry?.toLowerCase() ?? "";
  const demo = DEMO_REGISTRY.find((d) => d.slug === slug);

  // The active offer tier supplies the price summary on the CTA card
  const activeTier = OFFER_TIERS.find((t) => t.active) ?? OFFER_TIERS[0];
  const priceSummary = `$${(activeTier.setupCents / 100).toLocaleString()} to start, then $${(activeTier.monthlyCents / 100).toLocaleString()}/mo after the system goes live`;

  if (!demo) {
    return (
      <div className="min-h-screen bg-slate-950 text-white flex items-center justify-center px-6">
        <div className="max-w-md text-center">
          <p className="text-sm uppercase tracking-[0.2em] text-amber-400 mb-3">Demo not found</p>
          <h1 className="text-2xl font-bold mb-4">This industry example isn't built yet.</h1>
          <Link
            href="/audience-revenue-system-preview"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-amber-500 text-slate-950 font-semibold"
          >
            <ArrowLeft className="w-4 h-4" /> Back to preview
          </Link>
        </div>
      </div>
    );
  }

  // Derive a few example beats from the demo blurb + audience label. Kept here
  // (not in config) because they are presentational, not legal/claim content.
  const beats = [
    `Lead with the exact moment a ${demo.audienceLabel.toLowerCase()} starts looking — not the moment they're ready to buy.`,
    `Speak to the specific decision they're weighing (replace vs repair, claim filing, vendor switch, etc.), not generic service copy.`,
    `Surface the one objection most likely to stop them, then answer it on-page.`,
    `Give them the next step that matches their stage — quote, scan, call, or schedule.`,
    `Pixel + analytics tagged so we can show you which audience pages are working.`,
    `Page lives at a clean URL we can use in ads, NFC cards, or QR codes.`,
  ];

  const audienceMicroSegments = [
    {
      title: `Researchers · ${demo.industry}`,
      description: `Visitors who are scoping the problem, not yet ready for a quote. They need education + a low-friction next step.`,
    },
    {
      title: `Decision-stage · ${demo.industry}`,
      description: `Visitors with intent and a timeline. They need pricing context, trust cues, and a fast path to start.`,
    },
    {
      title: `Owners checking us out · ${demo.industry}`,
      description: `Returning visitors or referrals doing diligence. They need proof, terms, and a way to talk to a human.`,
    },
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      {/* ==================== Demo banner ==================== */}
      <div className="bg-amber-500/90 text-slate-950 text-center text-xs font-semibold py-2 px-4">
        DEMO PAGE — Example of how an audience page could look. Built by {COPY.brand} as a demonstration, not a customer testimonial.
      </div>

      {/* ==================== Back link ==================== */}
      <div className="max-w-6xl mx-auto px-6 pt-6">
        <Link
          href="/audience-revenue-system-preview"
          className="inline-flex items-center gap-2 text-sm text-slate-400 hover:text-white transition"
        >
          <ArrowLeft className="w-4 h-4" /> Back to preview
        </Link>
      </div>

      {/* ==================== Hero ==================== */}
      <section className="max-w-6xl mx-auto px-6 pt-10 pb-16">
        <p className="text-sm uppercase tracking-[0.2em] text-amber-400 mb-4">
          {demo.industry} · audience page demo
        </p>
        <h1 className="text-4xl md:text-6xl font-bold leading-[1.05] tracking-tight mb-6 max-w-4xl">
          {demo.audienceLabel}
        </h1>
        <p className="text-lg md:text-xl text-slate-300 max-w-2xl leading-relaxed mb-8">
          {demo.blurb}
        </p>
        <div className="flex flex-wrap gap-3">
          <Link
            href="/audience-revenue-system-preview#scan"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-amber-500 text-slate-950 font-semibold hover:bg-amber-400 transition"
          >
            See my missed audiences <ArrowRight className="w-4 h-4" />
          </Link>
          <a
            href={`tel:${CONTACT_CONFIG.phoneE164}`}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-white/20 text-white hover:bg-white/5 transition"
          >
            <Phone className="w-4 h-4" /> {CONTACT_CONFIG.phoneDisplay}
          </a>
        </div>
      </section>

      {/* ==================== Audience strip ==================== */}
      <section className="bg-slate-900/50 border-y border-white/5">
        <div className="max-w-6xl mx-auto px-6 py-12">
          <p className="text-sm uppercase tracking-[0.2em] text-slate-400 mb-6">
            Audiences this page is built for
          </p>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {audienceMicroSegments.map((seg) => (
              <div
                key={seg.title}
                className="rounded-2xl border border-white/10 bg-slate-900/60 p-6 hover:border-amber-400/40 transition"
              >
                <div className="w-10 h-10 rounded-xl bg-amber-500/10 text-amber-400 flex items-center justify-center mb-4">
                  <Sparkles className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-semibold mb-2">{seg.title}</h3>
                <p className="text-sm text-slate-400 leading-relaxed">{seg.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== Sales-page anatomy ==================== */}
      <section className="max-w-6xl mx-auto px-6 py-20">
        <h2 className="text-3xl md:text-4xl font-bold mb-4 max-w-3xl">
          What an audience page is built to do
        </h2>
        <p className="text-slate-400 mb-10 max-w-2xl">
          One shared business identity, many audience-specific sales pages — so every visitor sees themselves on the
          page they land on.
        </p>
        <div className="grid md:grid-cols-2 gap-5">
          {beats.map((beat, idx) => (
            <div key={beat} className="flex gap-4 rounded-2xl border border-white/10 bg-slate-900/40 p-5">
              <div className="w-9 h-9 rounded-full bg-amber-500/10 text-amber-400 flex items-center justify-center font-semibold flex-shrink-0">
                {idx + 1}
              </div>
              <p className="text-slate-200 leading-relaxed pt-1">{beat}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ==================== Disclosure ==================== */}
      <section className="max-w-6xl mx-auto px-6 pb-16">
        <div className="rounded-2xl border border-amber-500/20 bg-amber-500/5 p-6 text-sm text-amber-200/90 leading-relaxed">
          <strong className="text-amber-300">Honest disclosure:</strong> This is a demonstration page built by{" "}
          {COPY.brand} to show how an audience-specific sales page for{" "}
          {demo.industry.toLowerCase()} could look. It is not a testimonial, a case study, or a claim of past results.
          Your business deserves a page built around your actual customers, your offer, and the audiences you serve.
        </div>
      </section>

      {/* ==================== CTA ==================== */}
      <section className="max-w-6xl mx-auto px-6 pb-24">
        <div className="rounded-3xl bg-gradient-to-br from-amber-500/20 via-slate-900 to-slate-900 border border-amber-400/20 p-10 md:p-14">
          <h2 className="text-3xl md:text-5xl font-bold mb-4 max-w-3xl">
            Want to see how this could look for your business?
          </h2>
          <p className="text-slate-300 mb-8 max-w-2xl">
            We'll review your site and map the audiences you may be missing. {priceSummary}.
          </p>
          <div className="flex flex-wrap gap-3 items-center">
            <Link
              href="/audience-revenue-system-preview#scan"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-amber-500 text-slate-950 font-semibold hover:bg-amber-400 transition"
            >
              <CheckCircle2 className="w-5 h-5" /> {COPY.hero.primaryCta}
            </Link>
            <p className="text-xs text-slate-500 max-w-md">
              {COPY.hero.primaryCtaSubline}
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
