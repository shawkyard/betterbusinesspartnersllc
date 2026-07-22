/**
 * CustomerSite — top-level component that renders the full per-customer
 * homepage from a single CustomerSiteConfig object. Identical structure
 * to the BBP homepage; just config-driven so any customer we sell can
 * be stamped out by authoring one config file.
 */
import { useState } from "react";
import type { CustomerSiteConfig } from "@shared/customerSiteConfig";
import HeroAudienceSplit from "./HeroAudienceSplit";
import IndustryFunnelStack from "./IndustryFunnelStack";
import PhilosophyDoctrine from "./PhilosophyDoctrine";
import FoundersHistory from "./FoundersHistory";
import StickyAuditBar from "./StickyAuditBar";
import CustomerNavbar from "./CustomerNavbar";
import CustomerFooter from "./CustomerFooter";

interface Props {
  config: CustomerSiteConfig;
}

export default function CustomerSite({ config }: Props) {
  const [auditOpen, setAuditOpen] = useState(false);

  const handleAuditClick = () => setAuditOpen(true);
  const handleTalkClick = () => {
    window.open(`sms:${config.contact.phone.replace(/[^0-9+]/g, "")}`);
  };
  const handleScroll = (target: string) => {
    const id = target.replace(/^#/, "");
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div className="min-h-screen bg-white text-gray-900">
      <CustomerNavbar config={config} onAuditClick={handleAuditClick} />

      <HeroAudienceSplit
        hero={config.hero}
        brand={config.brand}
        onAuditClick={handleAuditClick}
        onScrollClick={handleScroll}
      />

      <div id="audiences">
        <IndustryFunnelStack
          brand={config.brand}
          showcases={config.showcases}
          intro={config.audiencesIntro}
          primaryCtaLabel={config.hero.primaryCtaLabel}
          secondaryCtaLabel={config.hero.secondaryCtaLabel}
          onAuditClick={handleAuditClick}
          onTalkClick={handleTalkClick}
        />
      </div>

      <PhilosophyDoctrine brand={config.brand} philosophy={config.philosophy} />

      <FoundersHistory brand={config.brand} story={config.founderStory} />

      <CustomerFooter config={config} />

      <StickyAuditBar
        brand={config.brand}
        cfg={config.stickyCta}
        onPrimary={handleAuditClick}
        onSecondary={handleTalkClick}
      />

      {/* Lightweight audit modal */}
      {auditOpen && (
        <div
          className="fixed inset-0 z-[60] bg-black/60 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setAuditOpen(false)}
        >
          <div
            className="bg-white rounded-2xl max-w-md w-full p-7 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="text-xl font-bold text-gray-900 mb-2">Get Your Free Audit</h3>
            <p className="text-sm text-gray-600 mb-5">
              Text us at <strong>{config.contact.phone}</strong> with your website URL
              and we&apos;ll send back an executive audience-page audit + 1–2 sample pages within 24 hours.
            </p>
            <a
              href={`sms:${config.contact.phone.replace(/[^0-9+]/g, "")}?body=${encodeURIComponent(
                `Hi — I'd like a free audit for my site.`
              )}`}
              className="block text-center w-full rounded-lg px-5 py-3 font-semibold text-white"
              style={{
                background: `linear-gradient(135deg, ${config.brand.primary}, ${config.brand.primaryDark})`,
              }}
            >
              Text {config.contact.phone}
            </a>
            <button
              onClick={() => setAuditOpen(false)}
              className="block w-full mt-2 text-sm text-gray-500 hover:text-gray-800"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
