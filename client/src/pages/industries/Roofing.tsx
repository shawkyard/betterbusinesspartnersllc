import IndustryPage from "@/components/IndustryPage";

export default function RoofingPage() {
  return (
    <IndustryPage
      name="Roofing"
      tagline="Stop chasing leads. Start closing jobs. Your website should work as hard as your crew."
      description="We build roofing websites that rank on Google, capture storm-damage leads 24/7, and include a custom ROI calculator that turns visitors into booked estimates. Every package includes automated follow-up so no lead falls through the cracks."
      heroImage="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80"
      videoUrl=""
      accentColor="#DC2626"
      accentColorRgb="220,38,38"
      icon="🏠"
      verticals={[
        { name: "Residential Roofing", desc: "Full replacement, repair, and maintenance for homeowners" },
        { name: "Storm Damage & Insurance Claims", desc: "Hail and wind damage leads with insurance claim support" },
        { name: "Commercial Roofing", desc: "Flat roof, TPO, and EPDM for commercial properties" },
        { name: "Metal Roofing", desc: "Standing seam and metal panel installs for premium clients" },
        { name: "Roof Inspections", desc: "Pre-sale, insurance, and annual inspection bookings" },
        { name: "Gutters & Siding", desc: "Add-on services bundled with roofing projects" },
        { name: "New Construction", desc: "Builder partnerships and new development roofing" },
      ]}
      painPoints={[
        "Storm season floods you with calls but your website can't capture them after hours",
        "Competitors with better websites are stealing your Google leads",
        "No-shows and tire-kickers waste your estimators' time",
        "You rely on referrals and door-knocking instead of inbound leads",
        "Your current website has no ROI calculator — customers don't know what to expect",
        "Seasonal slowdowns kill cash flow because you have no lead pipeline",
      ]}
      solutions={[
        "24/7 AI chat captures storm-damage leads the moment they hit your site",
        "Custom ROI calculator shows homeowners their investment before they call",
        "Automated estimate follow-up sequences close more jobs without extra effort",
        "Google-optimized pages for every city you serve drive organic traffic",
        "Insurance claim landing pages convert storm victims into booked appointments",
        "CRM integration ensures every lead is tracked from first click to signed contract",
      ]}
      stats={[
        { value: "340%", label: "Avg. Lead Increase" },
        { value: "4.8★", label: "Google Rating" },
        { value: "24/7", label: "Lead Capture" },
        { value: "62%", label: "Faster Close Rate" },
      ]}
      caseStudy={{ title: "Mountain States Roofing", result: "Went from 8 to 34 leads/month after launch", metric: "+325% Revenue in 90 Days" }}
      roiConfig={{
        label1: "Monthly Roofing Leads from Website",
        label2: "Average Roof Job Value ($)",
        label3: "Estimate-to-Close Rate (%)",
        default1: 20,
        default2: 12000,
        default3: 40,
        max1: 100,
        max2: 50000,
      }}
    />
  );
}
