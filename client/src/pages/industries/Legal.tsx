/**
 * Legal Industry Page — betterbusinesspartnersllc.com
 * Auto-generated from IndustryPage template
 */

import IndustryPage from "../../components/IndustryPage";

export default function LegalPage() {
  return (
    <IndustryPage
      name="Legal"
      tagline="Capture More Cases. Qualify Faster. Never Miss a Lead."
      description="AI intake agents that qualify potential clients 24/7, collect case details, and book consultations — so your attorneys spend time on cases, not intake calls."
      heroImage="/manus-storage/graphic-industry-legal_6d3446e2.png"
      videoUrl="/manus-storage/video-industry-legal_dc433730.mp4"
      accentColor="#8b5cf6"
      accentColorRgb="139,92,246"
      icon="⚖️"
      verticals={[
        { name: "Personal Injury", desc: "Accident intake, case qualification, and consultation booking" },
        { name: "Family Law", desc: "Sensitive intake flows for divorce and custody cases" },
        { name: "Criminal Defense", desc: "Urgent intake and after-hours consultation booking" },
        { name: "Immigration Law", desc: "Multi-language intake and document collection" },
        { name: "Business Law", desc: "Corporate client qualification and contract inquiry handling" },
        { name: "Estate Planning", desc: "Consultation scheduling and document preparation guidance" },
      ]}
      painPoints={[
        "Potential clients call after hours and never hear back",
        "Staff spends hours on intake calls for unqualified cases",
        "Competitors respond faster and steal your leads",
        "No consistent intake process leads to missed information",
      ]}
      solutions={[
        "AI intake agent qualifies cases 24/7 and books consultations",
        "Structured intake form captures all case details automatically",
        "Instant response to after-hours inquiries — never lose a case",
        "Attorney notified immediately when a high-value case is qualified",
      ]}
      stats={[
        { value: "3x", label: "More Qualified Intakes" },
        { value: "24/7", label: "Intake Available" },
        { value: "60%", label: "Less Staff Time on Intake" },
      ]}
    />
  );
}
