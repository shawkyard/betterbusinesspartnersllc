/**
 * HeroAudienceSplit
 *
 * Config-driven hero used across every customer site.
 * Same structure as the BBP homepage hero: eyebrow chip, two-tone headline,
 * subhead, dual CTA, optional trust line. Brand colors applied via inline
 * style so each customer keeps their own palette.
 */
import { ArrowRight, Sparkles } from "lucide-react";
import type { Brand, Hero } from "@shared/customerSiteConfig";

interface Props {
  hero: Hero;
  brand: Brand;
  /** Optional click handler for primary CTA when target === 'audit' */
  onAuditClick?: () => void;
  /** Optional click handler for secondary CTA when target starts with '#' */
  onScrollClick?: (target: string) => void;
}

export default function HeroAudienceSplit({ hero, brand, onAuditClick, onScrollClick }: Props) {
  const handleCta = (target: string) => {
    if (target === "audit") return onAuditClick?.();
    if (target.startsWith("#")) return onScrollClick?.(target);
    if (target.startsWith("/") || target.startsWith("http")) {
      window.location.href = target;
    }
  };

  return (
    <section
      className="relative overflow-hidden border-b border-gray-200"
      style={{
        background: "linear-gradient(180deg, #ffffff 0%, #fafafa 100%)",
        paddingTop: "96px",
        paddingBottom: "80px",
      }}
    >
      <div className="container">
        <div className="max-w-3xl mx-auto text-center">
          {/* Eyebrow chip */}
          <div
            className="inline-flex items-center gap-2 rounded-full border px-4 py-1.5 mb-8"
            style={{
              borderColor: `${brand.primary}40`,
              background: `${brand.primary}10`,
              color: brand.primary,
            }}
          >
            <Sparkles size={14} />
            <span className="text-xs font-semibold tracking-wide">{hero.eyebrow}</span>
          </div>

          {/* Two-tone headline */}
          <h1 className="text-5xl md:text-6xl font-extrabold tracking-tight leading-[1.05] mb-6">
            <span className="text-gray-900">{hero.headlineDark}</span>{" "}
            <span style={{ color: brand.primary }}>{hero.headlineHighlight}</span>
          </h1>

          {/* Subhead */}
          <p className="text-lg md:text-xl text-gray-600 leading-relaxed mb-10 max-w-2xl mx-auto">
            {hero.subheadline}
          </p>

          {/* Dual CTA */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <button
              onClick={() => handleCta(hero.primaryCtaTarget)}
              className="inline-flex items-center gap-2 rounded-xl px-7 py-4 font-semibold text-white shadow-lg transition-transform hover:scale-[1.02]"
              style={{
                background: `linear-gradient(135deg, ${brand.primary}, ${brand.primaryDark})`,
                boxShadow: `0 10px 30px ${brand.primary}55`,
              }}
            >
              {hero.primaryCtaLabel}
              <ArrowRight size={18} />
            </button>

            {hero.secondaryCtaLabel && hero.secondaryCtaTarget && (
              <button
                onClick={() => handleCta(hero.secondaryCtaTarget!)}
                className="inline-flex items-center gap-2 rounded-xl px-7 py-4 font-semibold text-gray-900 bg-gray-900/5 hover:bg-gray-900/10 transition-colors"
              >
                {hero.secondaryCtaLabel}
              </button>
            )}
          </div>

          {/* Trust line */}
          {hero.trustLine && (
            <p className="text-sm text-gray-500 mt-6">{hero.trustLine}</p>
          )}
        </div>
      </div>
    </section>
  );
}
