/**
 * usePricingCatalog — reads LIVE pricing from the Master Pricing Control Center.
 *
 * Fetches /api/pricing/v1/catalog.json (the canonical broadcast of the master
 * table) and maps it onto the existing `RetailPackage` shape so every public
 * surface can render dynamic prices without a code change. If the network
 * request fails for any reason, we fall back to the typed `RETAIL_PACKAGES`
 * constant so the page never breaks.
 *
 * Any price Scott changes in the portal flows through here automatically.
 */
import { useEffect, useState } from "react";
import {
  RETAIL_PACKAGES,
  type RetailPackage,
  type RetailPricingId,
} from "@shared/retailPricing";

type CatalogPackageDto = {
  slug: string;
  name: string;
  tagline: string | null;
  description: string | null;
  bestFit: string | null;
  badge: string | null;
  featured: boolean;
  accentColor: string | null;
  ctaLabel: string;
  ctaUrl: string;
  price: {
    setupCents: number;
    monthlyCents: number;
    annualCents: number | null;
    setup: string;
    monthly: string;
  };
  promo: {
    label: string;
    setupCents: number;
    monthlyCents: number;
    setup: string;
    monthly: string;
  } | null;
  scope: string[];
  audiences: string[];
  checkoutEnabled: boolean;
  version: number;
};

type CatalogResponse = {
  source: string;
  generatedAt: string;
  currency: string;
  canonicalUrl: string;
  packages: CatalogPackageDto[];
};

/** A RetailPackage enriched with live promo/checkout data from the master table. */
export type LivePackage = RetailPackage & {
  /** Real, lower-priced promo if the master table has one active. */
  promo?: {
    label: string;
    setupUsd: number;
    monthlyUsd: number;
  } | null;
  /** Whether self-serve Stripe checkout is enabled for this package. */
  checkoutEnabled: boolean;
  /** Master table version (audit/debug). */
  version: number;
};

function withLiveDefaults(pkg: RetailPackage): LivePackage {
  return { ...pkg, promo: null, checkoutEnabled: false, version: 1 };
}

/** Map a live catalog DTO onto the RetailPackage shape used across the UI. */
function dtoToPackage(dto: CatalogPackageDto): LivePackage {
  return {
    id: dto.slug as RetailPricingId,
    name: dto.name,
    tagline: dto.tagline ?? "",
    bestFit: dto.bestFit ?? "",
    setupUsd: Math.round((dto.price.setupCents ?? 0) / 100),
    monthlyUsd: Math.round((dto.price.monthlyCents ?? 0) / 100),
    scope: dto.scope ?? [],
    ctaLabel: dto.ctaLabel ?? "Get Started",
    notes: dto.description ?? undefined,
    featured: dto.featured,
    badge: dto.badge ?? undefined,
    promo: dto.promo
      ? {
          label: dto.promo.label,
          setupUsd: Math.round((dto.promo.setupCents ?? 0) / 100),
          monthlyUsd: Math.round((dto.promo.monthlyCents ?? 0) / 100),
        }
      : null,
    checkoutEnabled: dto.checkoutEnabled,
    version: dto.version ?? 1,
  };
}

export type PricingCatalogState = {
  packages: LivePackage[];
  /** True until the first live fetch resolves (or fails). */
  loading: boolean;
  /** True when showing the typed fallback (live fetch failed/unavailable). */
  isFallback: boolean;
};

const FALLBACK: LivePackage[] = RETAIL_PACKAGES.map(withLiveDefaults);

export function usePricingCatalog(): PricingCatalogState {
  const [state, setState] = useState<PricingCatalogState>({
    packages: FALLBACK,
    loading: true,
    isFallback: true,
  });

  useEffect(() => {
    let cancelled = false;
    fetch("/api/pricing/v1/catalog.json", { headers: { Accept: "application/json" } })
      .then(r => {
        if (!r.ok) throw new Error(`Pricing API ${r.status}`);
        return r.json() as Promise<CatalogResponse>;
      })
      .then(data => {
        if (cancelled) return;
        const live = (data.packages ?? []).map(dtoToPackage);
        if (live.length === 0) {
          setState({ packages: FALLBACK, loading: false, isFallback: true });
          return;
        }
        setState({ packages: live, loading: false, isFallback: false });
      })
      .catch(() => {
        if (cancelled) return;
        setState({ packages: FALLBACK, loading: false, isFallback: true });
      });
    return () => {
      cancelled = true;
    };
  }, []);

  return state;
}
