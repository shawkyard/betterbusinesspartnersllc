/**
 * Logistics Industry Page — betterbusinesspartnersllc.com
 * Auto-generated from IndustryPage template
 */

import IndustryPage from "../../components/IndustryPage";

export default function LogisticsPage() {
  return (
    <IndustryPage
      name="Logistics"
      tagline="Generate More Freight Quotes. Book More Loads. Automate Tracking."
      description="AI agents that generate instant freight quotes, automate load booking, and handle shipment tracking inquiries — so your team can focus on moving freight, not answering phones."
      heroImage="/manus-storage/graphic-industry-logistics_08de7c94.png"
      videoUrl="/manus-storage/video-industry-logistics_61706f73.mp4"
      accentColor="#f97316"
      accentColorRgb="249,115,22"
      icon="🚚"
      verticals={[
        { name: "Freight Brokers", desc: "Instant quote generation and load booking automation" },
        { name: "Trucking Companies", desc: "Shipper acquisition and capacity management" },
        { name: "3PL Providers", desc: "Client onboarding and shipment management automation" },
        { name: "Last-Mile Delivery", desc: "Delivery scheduling and tracking automation" },
        { name: "Warehousing", desc: "Storage inquiry and inventory management" },
        { name: "Import/Export", desc: "Customs documentation guidance and quote requests" },
      ]}
      painPoints={[
        "Shippers get quotes from competitors while waiting for your callback",
        "Tracking inquiries flood your team with repetitive questions",
        "After-hours load requests go unanswered until the next morning",
        "New shipper acquisition relies entirely on cold calling",
      ]}
      solutions={[
        "AI generates instant freight quotes on your website 24/7",
        "Automated tracking updates answer 89% of tracking inquiries without staff",
        "After-hours load requests captured and dispatched automatically",
        "Shipper acquisition campaigns via LinkedIn and email run on autopilot",
      ]}
      stats={[
        { value: "47+", label: "Quotes/Week" },
        { value: "60%", label: "More Load Bookings" },
        { value: "89%", label: "Tracking Inquiries Automated" },
      ]}
    />
  );
}
