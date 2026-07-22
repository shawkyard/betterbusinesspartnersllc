import IndustryPage from "@/components/IndustryPage";

export default function HvacPage() {
  return (
    <IndustryPage
      name="HVAC"
      tagline="Fill your service calendar year-round. Stop losing installs to competitors with better websites."
      description="We build HVAC websites that generate maintenance agreements, capture emergency breakdowns 24/7, and include ROI calculators that show homeowners the true cost of delaying a new system. Every package includes seasonal campaign automation."
      heroImage="https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=800&q=80"
      videoUrl=""
      accentColor="#0891B2"
      accentColorRgb="8,145,178"
      icon="❄️"
      verticals={[
        { name: "AC Installation & Replacement", desc: "New system sales with financing options and ROI calculators" },
        { name: "Furnace & Heating", desc: "Furnace replacement, heat pumps, and boiler services" },
        { name: "HVAC Maintenance Agreements", desc: "Recurring revenue through annual maintenance plan signups" },
        { name: "Emergency HVAC Repair", desc: "24/7 breakdown response and same-day service" },
        { name: "Indoor Air Quality", desc: "Air purifiers, humidifiers, and filtration systems" },
        { name: "Commercial HVAC", desc: "Rooftop units, chillers, and commercial system maintenance" },
        { name: "Ductwork & Insulation", desc: "Duct sealing, replacement, and attic insulation" },
      ]}
      painPoints={[
        "Summer and winter peaks overwhelm you while spring and fall are dead slow",
        "Competitors are running Google Ads and stealing your emergency calls",
        "No maintenance agreement signup process means you're leaving recurring revenue on the table",
        "Customers don't understand why a new system is worth $8,000 — no ROI tool to explain it",
        "Your website doesn't rank for 'AC repair near me' or 'furnace replacement'",
        "No review system means your Google rating is lower than newer competitors",
      ]}
      solutions={[
        "Seasonal campaign pages for AC tune-ups and furnace checks fill your calendar",
        "24/7 emergency capture with instant dispatch notification to your on-call tech",
        "Maintenance agreement signup flow turns one-time customers into recurring revenue",
        "Custom ROI calculator shows homeowners the 10-year cost of keeping an old system",
        "Local SEO pages for every city and service you offer dominate organic search",
        "Automated review requests after every job build your Google and Yelp ratings",
      ]}
      stats={[
        { value: "290%", label: "More Install Leads" },
        { value: "4.9★", label: "Google Rating" },
        { value: "3x", label: "Maintenance Agreements" },
        { value: "Year-Round", label: "Lead Flow" },
      ]}
      caseStudy={{ title: "Comfort Zone HVAC", result: "Sold 22 maintenance agreements in first month", metric: "+$31K Recurring Revenue" }}
      roiConfig={{
        label1: "Monthly HVAC Leads from Website",
        label2: "Average System Install Value ($)",
        label3: "Lead-to-Install Rate (%)",
        default1: 18,
        default2: 8500,
        default3: 30,
        max1: 100,
        max2: 30000,
      }}
    />
  );
}
