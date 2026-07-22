/**
 * Insurance Industry Page — betterbusinesspartnersllc.com
 * Auto-generated from IndustryPage template
 */

import IndustryPage from "../../components/IndustryPage";

export default function InsurancePage() {
  return (
    <IndustryPage
      name="Insurance"
      tagline="Generate More Quotes. Retain More Clients. Cross-Sell More Policies."
      description="AI agents that generate instant quotes, automate renewal reminders, and cross-sell additional policies — helping you grow your book of business without adding headcount."
      heroImage="/manus-storage/graphic-industry-insurance_68659245.png"
      videoUrl="/manus-storage/video-industry-insurance_c5a885fe.mp4"
      accentColor="#0ea5e9"
      accentColorRgb="14,165,233"
      icon="🛡️"
      verticals={[
        { name: "Auto Insurance", desc: "Instant quote generation and policy comparison" },
        { name: "Home Insurance", desc: "Bundle offers and renewal automation" },
        { name: "Life Insurance", desc: "Needs analysis and appointment booking" },
        { name: "Commercial Insurance", desc: "Business risk assessment and quote requests" },
        { name: "Health Insurance", desc: "Open enrollment support and plan comparison" },
        { name: "Medicare/Senior", desc: "Enrollment guidance and plan review scheduling" },
      ]}
      painPoints={[
        "Prospects get quotes from competitors while waiting for your callback",
        "Renewal season is chaos — impossible to contact every client manually",
        "Cross-selling opportunities are missed because nobody follows up",
        "After-hours inquiries from serious buyers go unanswered",
      ]}
      solutions={[
        "AI generates instant quotes on your website 24/7",
        "Automated renewal reminders contact every client 60 days before expiration",
        "Cross-sell sequences offer home insurance to auto-only clients automatically",
        "Lead qualification captures coverage needs before your agent calls",
      ]}
      stats={[
        { value: "23+", label: "Quotes/Day" },
        { value: "87%", label: "Renewal Retention" },
        { value: "40%", label: "More Cross-Sells" },
      ]}
    />
  );
}
