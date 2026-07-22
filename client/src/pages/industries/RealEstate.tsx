/**
 * Real Estate Industry Page — betterbusinesspartnersllc.com
 * Auto-generated from IndustryPage template
 */

import IndustryPage from "../../components/IndustryPage";

export default function RealEstatePage() {
  return (
    <IndustryPage
      name="Real Estate"
      tagline="Respond to Every Lead in 60 Seconds — Even at Midnight"
      description="AI agents that respond to buyer and seller inquiries instantly, qualify leads, and book showings — so you never lose a deal to a slow response time again."
      heroImage="/manus-storage/graphic-industry-realestate_52cd521f.png"
      videoUrl="/manus-storage/video-industry-realestate_8d70dc2c.mp4"
      accentColor="#f59e0b"
      accentColorRgb="245,158,11"
      icon="🏠"
      verticals={[
        { name: "Residential Sales", desc: "Buyer qualification and showing scheduling" },
        { name: "Luxury Real Estate", desc: "High-touch lead nurturing for premium properties" },
        { name: "Commercial Real Estate", desc: "Investor qualification and property inquiry management" },
        { name: "Property Management", desc: "Tenant screening and maintenance request handling" },
        { name: "Real Estate Investors", desc: "Deal sourcing and seller outreach automation" },
        { name: "New Construction", desc: "Model home scheduling and buyer follow-up" },
      ]}
      painPoints={[
        "Leads go cold when nobody responds within the first 5 minutes",
        "Showing scheduling is a time-consuming back-and-forth",
        "After-hours inquiries from Zillow and Realtor.com go unanswered",
        "No system to nurture leads that aren't ready to buy today",
      ]}
      solutions={[
        "AI responds to every lead in under 60 seconds, day or night",
        "Automated showing scheduling synced to your calendar",
        "Lead qualification captures budget, timeline, and motivation",
        "Long-term nurture sequences keep cold leads warm for months",
      ]}
      stats={[
        { value: "< 60s", label: "Lead Response Time" },
        { value: "5x", label: "More Showings Booked" },
        { value: "24/7", label: "Lead Capture" },
      ]}
    />
  );
}
