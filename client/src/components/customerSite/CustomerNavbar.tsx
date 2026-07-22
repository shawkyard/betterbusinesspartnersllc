import type { CustomerSiteConfig } from "@shared/customerSiteConfig";

interface Props {
  config: CustomerSiteConfig;
  onAuditClick?: () => void;
}

export default function CustomerNavbar({ config, onAuditClick }: Props) {
  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur border-b border-gray-200">
      <div className="container flex items-center justify-between py-4">
        <div className="flex items-center gap-3">
          {config.brand.logoUrl ? (
            <img src={config.brand.logoUrl} alt={config.businessName} className="h-9 w-auto" />
          ) : (
            <div
              className="h-9 w-9 rounded-lg flex items-center justify-center font-bold text-white"
              style={{
                background: `linear-gradient(135deg, ${config.brand.primary}, ${config.brand.primaryDark})`,
              }}
            >
              {config.businessName.charAt(0)}
            </div>
          )}
          <div className="leading-tight">
            <div className="text-base font-bold text-gray-900">{config.businessName}</div>
            <div className="text-[11px] text-gray-500 font-medium">{config.vertical}</div>
          </div>
        </div>

        <div className="hidden md:flex items-center gap-7 text-sm font-medium text-gray-700">
          <a href="#audiences" className="hover:text-gray-900">Who We Help</a>
          <a href="#philosophy" className="hover:text-gray-900">Approach</a>
          <a href="#story" className="hover:text-gray-900">Our Story</a>
          <a href={`tel:${config.contact.phone}`} className="text-gray-700 hover:text-gray-900">
            {config.contact.phone}
          </a>
        </div>

        <button
          onClick={onAuditClick}
          className="rounded-lg px-4 py-2.5 text-sm font-semibold text-white shadow"
          style={{
            background: `linear-gradient(135deg, ${config.brand.primary}, ${config.brand.primaryDark})`,
          }}
        >
          {config.hero.primaryCtaLabel}
        </button>
      </div>
    </header>
  );
}
