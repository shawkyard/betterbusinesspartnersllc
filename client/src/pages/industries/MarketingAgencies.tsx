/**
 * Marketing Agencies Industry Page — betterbusinesspartnersllc.com
 * Auto-generated from IndustryPage template
 */

import IndustryPage from "../../components/IndustryPage";

export default function MarketingAgenciesPage() {
  return (
    <IndustryPage
      name="Marketing Agencies"
      tagline="Land More Clients. Automate Reporting. Scale Without Hiring."
      description="AI agents that find ideal agency clients on LinkedIn, qualify inbound leads, automate client reporting, and handle routine communications — so your team focuses on strategy."
      heroImage="/manus-storage/graphic-industry-marketing-agencies_88795ed1.png"
      videoUrl="/manus-storage/video-industry-marketing_617ed8a3.mp4"
      accentColor="#7c3aed"
      accentColorRgb="124,58,237"
      icon="📣"
      verticals={[
        { name: "Digital Marketing Agencies", desc: "Client acquisition and campaign reporting automation" },
        { name: "SEO Agencies", desc: "Prospect qualification and rank tracking automation" },
        { name: "Social Media Agencies", desc: "Content approval workflows and client communication" },
        { name: "PPC Agencies", desc: "Client onboarding and performance reporting automation" },
        { name: "PR Firms", desc: "Media inquiry handling and campaign tracking" },
        { name: "Creative Agencies", desc: "Project intake and client feedback automation" },
      ]}
      painPoints={[
        "Business development takes time away from client work",
        "Monthly reporting is manual and takes hours per client",
        "Inbound leads from the website go unanswered for days",
        "Client communication is scattered across email, Slack, and calls",
      ]}
      solutions={[
        "LinkedIn outbound agent finds and messages ideal agency clients daily",
        "Automated reporting pulls data and sends client reports on schedule",
        "Website chatbot qualifies inbound leads and books strategy calls 24/7",
        "Client communication workflows keep projects on track automatically",
      ]}
      stats={[
        { value: "40+", label: "New Prospects/Week" },
        { value: "12+", label: "Strategy Calls/Week" },
        { value: "80%", label: "Less Reporting Time" },
      ]}
    />
  );
}
