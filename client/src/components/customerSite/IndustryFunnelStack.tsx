/**
 * IndustryFunnelStack
 *
 * Renders one or many IndustryShowcase blocks. Each block shows the
 * customer's "BEFORE" generic page on the left and a fanned deck of
 * audience pages on the right with a CTA strip below.
 */
import { CheckCircle2, ArrowRight } from "lucide-react";
import type { Brand, IndustryShowcase } from "@shared/customerSiteConfig";

interface Props {
  brand: Brand;
  showcases: IndustryShowcase[];
  intro: { eyebrow: string; headline: string; body: string };
  primaryCtaLabel: string;
  secondaryCtaLabel?: string;
  onAuditClick?: () => void;
  onTalkClick?: () => void;
}

export default function IndustryFunnelStack({ brand, showcases, intro, primaryCtaLabel, secondaryCtaLabel, onAuditClick, onTalkClick }: Props) {
  return (
    <section className="py-20 md:py-28 bg-gray-50">
      <div className="container">
        {/* Intro */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <div
            className="inline-block rounded-full px-4 py-1.5 mb-5 text-xs font-semibold tracking-wide"
            style={{ background: `${brand.primary}15`, color: brand.primary }}
          >
            {intro.eyebrow}
          </div>
          <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight text-gray-900 mb-5">
            {intro.headline}
          </h2>
          <p className="text-lg text-gray-600 leading-relaxed">{intro.body}</p>
        </div>

        {/* Stack of showcases */}
        <div className="space-y-20">
          {showcases.map((showcase, i) => (
            <ShowcaseBlock
              key={`${showcase.industryName}-${i}`}
              showcase={showcase}
              brand={brand}
              primaryCtaLabel={primaryCtaLabel}
              secondaryCtaLabel={secondaryCtaLabel}
              onAuditClick={onAuditClick}
              onTalkClick={onTalkClick}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function ShowcaseBlock({
  showcase,
  brand,
  primaryCtaLabel,
  secondaryCtaLabel,
  onAuditClick,
  onTalkClick,
}: {
  showcase: IndustryShowcase;
  brand: Brand;
  primaryCtaLabel: string;
  secondaryCtaLabel?: string;
  onAuditClick?: () => void;
  onTalkClick?: () => void;
}) {
  return (
    <div className="bg-white rounded-3xl border border-gray-200 shadow-sm overflow-hidden">
      <div className="grid md:grid-cols-2 gap-0">
        {/* Left: BEFORE generic site mock */}
        <div className="p-8 md:p-12 bg-gradient-to-br from-gray-50 to-gray-100 border-b md:border-b-0 md:border-r border-gray-200">
          <div className="text-xs font-bold tracking-widest text-gray-400 mb-4">
            BEFORE — {showcase.industryName}
          </div>
          <div className="bg-white rounded-xl border border-gray-300 shadow-md overflow-hidden">
            {/* Browser chrome */}
            <div className="flex items-center gap-2 px-4 py-2.5 bg-gray-100 border-b border-gray-200">
              <div className="flex gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-red-400" />
                <span className="w-2.5 h-2.5 rounded-full bg-yellow-400" />
                <span className="w-2.5 h-2.5 rounded-full bg-green-400" />
              </div>
              <div className="flex-1 text-center text-[10px] text-gray-400 font-mono">
                {showcase.beforeDomain || "their-website.com"}
              </div>
            </div>
            <div className="p-5">
              <div className="text-base font-bold text-gray-900 mb-2">{showcase.beforeHeadline}</div>
              <div className="text-sm text-gray-600 leading-relaxed">{showcase.beforeBlurb}</div>
            </div>
          </div>
          <p className="text-sm text-gray-500 mt-5 italic">
            One generic page trying to talk to everyone. Each visitor leaves feeling like the site wasn&apos;t built for them.
          </p>
        </div>

        {/* Right: AFTER fanned deck */}
        <div className="p-8 md:p-12">
          <div
            className="text-xs font-bold tracking-widest mb-4"
            style={{ color: brand.primary }}
          >
            AFTER — {showcase.audiences.length} dedicated audience pages
          </div>
          <h3 className="text-2xl font-bold text-gray-900 mb-2">{showcase.industryTagline}</h3>
          <p className="text-sm text-gray-600 mb-6 leading-relaxed">
            We build a separate page for each audience this business actually serves. Each page speaks directly to one buyer — their pain, their language, their next step.
          </p>

          {/* Audience grid */}
          <div className="grid grid-cols-2 gap-2.5 mb-6">
            {showcase.audiences.slice(0, 12).map((aud) => (
              <div
                key={aud.slug}
                className="text-xs font-semibold rounded-lg px-3 py-2.5 border bg-gray-50 border-gray-200 text-gray-800 leading-tight"
              >
                {aud.icon && <span className="mr-1.5">{aud.icon}</span>}
                {aud.name}
              </div>
            ))}
          </div>

          {/* CTA strip */}
          <div className="flex flex-wrap gap-2 pt-4 border-t border-gray-200">
            <button
              onClick={onAuditClick}
              className="inline-flex items-center gap-1.5 rounded-lg px-4 py-2.5 text-sm font-semibold text-white shadow"
              style={{
                background: `linear-gradient(135deg, ${brand.primary}, ${brand.primaryDark})`,
              }}
            >
              <CheckCircle2 size={14} /> {primaryCtaLabel}
            </button>
            {secondaryCtaLabel ? (
              <button
                onClick={onTalkClick}
                className="inline-flex items-center gap-1.5 rounded-lg px-4 py-2.5 text-sm font-semibold text-gray-900 bg-gray-100 hover:bg-gray-200"
              >
                {secondaryCtaLabel} <ArrowRight size={14} />
              </button>
            ) : null}
          </div>
        </div>
      </div>
    </div>
  );
}
