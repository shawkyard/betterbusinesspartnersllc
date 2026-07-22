/**
 * Finance Industry Page — betterbusinesspartnersllc.com
 * Auto-generated from IndustryPage template
 */

import IndustryPage from "../../components/IndustryPage";

export default function FinancePage() {
  return (
    <IndustryPage
      name="Finance"
      tagline="Find More Qualified Prospects. Book More Discovery Calls."
      description="AI-powered LinkedIn outreach and website lead qualification that identifies ideal clients, starts conversations, and books discovery calls — while you focus on managing money."
      heroImage="/manus-storage/graphic-industry-finance_b81c0820.png"
      videoUrl="/manus-storage/video-industry-finance_f107d32f.mp4"
      accentColor="#3b82f6"
      accentColorRgb="59,130,246"
      icon="📈"
      verticals={[
        { name: "Financial Advisors", desc: "AUM qualification and discovery call booking" },
        { name: "Mortgage Brokers", desc: "Pre-qualification and rate inquiry automation" },
        { name: "Insurance Agents", desc: "Quote generation and policy renewal automation" },
        { name: "Tax Professionals", desc: "Client intake and appointment scheduling" },
        { name: "Wealth Management", desc: "High-net-worth prospect identification and outreach" },
        { name: "Accounting Firms", desc: "New client acquisition and service upsell automation" },
      ]}
      painPoints={[
        "Prospecting on LinkedIn takes hours with little to show for it",
        "Website visitors leave without sharing their contact information",
        "Referral-only growth is unpredictable and hard to scale",
        "Following up with old leads manually is time-consuming",
      ]}
      solutions={[
        "AI LinkedIn agent finds and messages ideal prospects daily",
        "Website chatbot qualifies visitors and books discovery calls",
        "Automated follow-up sequences nurture leads for months",
        "CRM integration keeps your pipeline organized automatically",
      ]}
      stats={[
        { value: "12+", label: "Discovery Calls/Week" },
        { value: "40+", label: "Qualified Prospects/Week" },
        { value: "3x", label: "More AUM Conversations" },
      ]}
    />
  );
}
