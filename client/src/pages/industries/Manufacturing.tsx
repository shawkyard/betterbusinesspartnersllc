/**
 * Manufacturing Industry Page — betterbusinesspartnersllc.com
 * Auto-generated from IndustryPage template
 */

import IndustryPage from "../../components/IndustryPage";

export default function ManufacturingPage() {
  return (
    <IndustryPage
      name="Manufacturing"
      tagline="Capture More RFQs. Follow Up on Every Trade Show Lead. Win More Contracts."
      description="AI agents that handle distributor inquiries, generate RFQs, follow up on trade show leads, and qualify B2B prospects — so your sales team focuses on closing, not chasing."
      heroImage="/manus-storage/graphic-industry-manufacturing_5762a238.png"
      videoUrl="/manus-storage/video-industry-manufacturing_f072189b.mp4"
      accentColor="#64748b"
      accentColorRgb="100,116,139"
      icon="🏭"
      verticals={[
        { name: "Industrial Equipment", desc: "Distributor qualification and equipment inquiry handling" },
        { name: "Custom Manufacturing", desc: "RFQ generation and project specification capture" },
        { name: "Food & Beverage", desc: "Supplier inquiry and compliance documentation" },
        { name: "Automotive Parts", desc: "OEM inquiry handling and spec sheet delivery" },
        { name: "Electronics Manufacturing", desc: "Component inquiry and lead time communication" },
        { name: "Packaging", desc: "Custom quote requests and sample order automation" },
      ]}
      painPoints={[
        "Trade show leads sit in a spreadsheet and never get followed up",
        "Distributor inquiries go to a generic email and get lost",
        "Competitors respond to RFQs faster and win the business",
        "Technical product questions require engineer time to answer",
      ]}
      solutions={[
        "AI follows up with every trade show lead within 24 hours automatically",
        "Website chatbot captures RFQ details and notifies your sales team instantly",
        "Technical FAQ bot answers common product questions without engineer time",
        "Distributor qualification flow captures territory, volume, and timeline",
      ]}
      stats={[
        { value: "4x", label: "More RFQ Requests" },
        { value: "100%", label: "Trade Show Follow-Up" },
        { value: "23+", label: "Distributor Inquiries/Week" },
      ]}
    />
  );
}
