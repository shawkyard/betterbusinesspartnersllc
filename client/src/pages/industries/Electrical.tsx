import IndustryPage from "@/components/IndustryPage";

export default function ElectricalPage() {
  return (
    <IndustryPage
      name="Electrical"
      tagline="More service calls. Less chasing. Your electrical business deserves a website that generates real revenue."
      description="We build electrician websites that rank locally, capture emergency service requests 24/7, and include custom ROI calculators that convert visitors into booked jobs. Every package includes automated follow-up and review generation."
      heroImage="https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=800&q=80"
      videoUrl=""
      accentColor="#F59E0B"
      accentColorRgb="245,158,11"
      icon="⚡"
      verticals={[
        { name: "Residential Electrical", desc: "Panel upgrades, rewiring, and service calls for homeowners" },
        { name: "Commercial Electrical", desc: "Office, retail, and industrial electrical contracting" },
        { name: "EV Charger Installation", desc: "Home and commercial EV charging station installs" },
        { name: "Solar & Battery Systems", desc: "Solar panel wiring and battery backup installation" },
        { name: "Emergency Electrical", desc: "24/7 emergency service and outage response" },
        { name: "Smart Home & Automation", desc: "Smart switches, lighting control, and home automation" },
        { name: "New Construction Wiring", desc: "Rough-in and finish wiring for builders and developers" },
      ]}
      painPoints={[
        "Emergency calls come in after hours but your website can't capture them",
        "Customers call multiple electricians — whoever responds first wins the job",
        "No online booking means you're losing jobs to competitors who make it easy",
        "Your website doesn't show up when people search 'electrician near me'",
        "No review generation system means your Google rating is falling behind",
        "Seasonal slowdowns hit hard because you have no consistent lead pipeline",
      ]}
      solutions={[
        "24/7 AI chat captures emergency service requests and books callbacks instantly",
        "Instant response automation contacts leads within 60 seconds of form submission",
        "Online booking widget lets customers schedule directly from your website",
        "Local SEO pages for every city and service you offer drive organic traffic",
        "Automated review requests after every job build your Google rating",
        "ROI calculator shows homeowners the value of panel upgrades and EV chargers",
      ]}
      stats={[
        { value: "280%", label: "More Service Calls" },
        { value: "4.9★", label: "Google Rating" },
        { value: "< 60s", label: "Lead Response Time" },
        { value: "3x", label: "Revenue Growth" },
      ]}
      caseStudy={{ title: "Bright Spark Electric", result: "Doubled monthly revenue in 6 months", metric: "+$48K/mo Additional Revenue" }}
      roiConfig={{
        label1: "Monthly Electrical Leads from Website",
        label2: "Average Job Value ($)",
        label3: "Lead-to-Booking Rate (%)",
        default1: 25,
        default2: 1800,
        default3: 45,
        max1: 150,
        max2: 20000,
      }}
    />
  );
}
