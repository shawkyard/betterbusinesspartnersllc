/**
 * Construction Industry Page — betterbusinesspartnersllc.com
 * Auto-generated from IndustryPage template
 */

import IndustryPage from "../../components/IndustryPage";

export default function ConstructionPage() {
  return (
    <IndustryPage
      name="Construction"
      tagline="Book More Estimates. Follow Up on Every Bid. Win More Jobs."
      description="AI agents that capture leads 24/7, book estimate appointments, and automatically follow up on pending bids — so you spend time on the job site, not chasing leads."
      heroImage="/manus-storage/graphic-industry-construction_83d96842.png"
      videoUrl="/manus-storage/video-industry-construction_ed2cd4ba.mp4"
      accentColor="#f97316"
      accentColorRgb="249,115,22"
      icon="🏗️"
      verticals={[
        { name: "Roofing", desc: "Storm damage leads and estimate booking automation" },
        { name: "General Contractors", desc: "Project inquiry qualification and bid management" },
        { name: "HVAC", desc: "Service call booking and maintenance plan upsell" },
        { name: "Plumbing", desc: "Emergency lead capture and appointment scheduling" },
        { name: "Electrical", desc: "Commercial and residential project inquiry handling" },
        { name: "Remodeling", desc: "Design consultation booking and project qualification" },
      ]}
      painPoints={[
        "Leads call after hours and go to voicemail — never call back",
        "Bids go out and nobody follows up, so competitors win the job",
        "Estimators waste time driving to unqualified leads",
        "No system to capture and track leads from the website",
      ]}
      solutions={[
        "AI captures leads 24/7 and books estimate appointments instantly",
        "Automated bid follow-up sequence sends texts and emails until you get an answer",
        "Lead qualification captures project type, budget, and timeline upfront",
        "Google review requests sent automatically after job completion",
      ]}
      stats={[
        { value: "3x", label: "More Estimates Booked" },
        { value: "85%", label: "Bid Follow-Up Rate" },
        { value: "24/7", label: "Lead Capture" },
      ]}
    />
  );
}
