import { useEffect, useState } from "react";
import { X, ArrowRight } from "lucide-react";
import type { Brand } from "@shared/customerSiteConfig";

interface Props {
  brand: Brand;
  cfg: {
    label: string;
    sublabel: string;
    primaryCtaLabel: string;
    primaryCtaTarget: string;
    secondaryCtaLabel?: string;
    secondaryCtaTarget?: string;
  };
  onPrimary?: () => void;
  onSecondary?: () => void;
}

export default function StickyAuditBar({ brand, cfg, onPrimary, onSecondary }: Props) {
  const [visible, setVisible] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 600);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (!visible || dismissed) return null;

  return (
    <div
      className="fixed bottom-4 inset-x-4 md:inset-x-auto md:right-6 md:left-6 z-50 rounded-2xl shadow-2xl border"
      style={{
        background: brand.darkSurface,
        borderColor: `${brand.primary}40`,
      }}
    >
      <div className="flex flex-col md:flex-row items-stretch md:items-center gap-3 px-5 py-3.5">
        <div className="flex-1 min-w-0">
          <div className="text-sm font-bold text-white truncate">{cfg.label}</div>
          <div className="text-xs text-gray-300 mt-0.5">{cfg.sublabel}</div>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={onPrimary}
            className="inline-flex items-center gap-1.5 rounded-lg px-4 py-2 text-sm font-semibold text-white shadow"
            style={{
              background: `linear-gradient(135deg, ${brand.primary}, ${brand.primaryDark})`,
            }}
          >
            {cfg.primaryCtaLabel}
            <ArrowRight size={14} />
          </button>
          {cfg.secondaryCtaLabel && (
            <button
              onClick={onSecondary}
              className="inline-flex items-center rounded-lg px-3 py-2 text-sm font-semibold text-white bg-white/10 hover:bg-white/15"
            >
              {cfg.secondaryCtaLabel}
            </button>
          )}
          <button
            onClick={() => setDismissed(true)}
            className="text-gray-400 hover:text-white px-1"
            aria-label="Dismiss"
          >
            <X size={16} />
          </button>
        </div>
      </div>
    </div>
  );
}
