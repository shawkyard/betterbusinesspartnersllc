import IndustryPage from "@/components/IndustryPage";

export default function LandscapingPage() {
  return (
    <IndustryPage
      name="Landscaping"
      tagline="Fill your mowing routes. Book more hardscape projects. Your landscaping business should grow as fast as the lawns you maintain."
      description="We build landscaping and lawn care websites that generate recurring maintenance contracts, capture hardscape project leads, and include ROI calculators that show homeowners the value of professional landscaping. Every package includes seasonal campaign automation."
      heroImage="https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=800&q=80"
      videoUrl=""
      accentColor="#16A34A"
      accentColorRgb="22,163,74"
      icon="🌿"
      verticals={[
        { name: "Lawn Maintenance", desc: "Weekly and bi-weekly mowing, edging, and fertilization" },
        { name: "Landscape Design & Install", desc: "Full landscape design, planting, and installation" },
        { name: "Hardscape & Patios", desc: "Pavers, retaining walls, fire pits, and outdoor living" },
        { name: "Irrigation Systems", desc: "Sprinkler installation, repair, and smart controller upgrades" },
        { name: "Tree & Shrub Care", desc: "Trimming, removal, and arborist services" },
        { name: "Snow Removal", desc: "Commercial and residential snow plowing and salting" },
        { name: "Outdoor Lighting", desc: "Landscape and pathway lighting design and installation" },
      ]}
      painPoints={[
        "Your routes have gaps because you can't fill them fast enough with new maintenance clients",
        "Hardscape leads are inconsistent — you rely on referrals and word of mouth",
        "Competitors with better websites are winning the Google searches in your area",
        "No online quote system means you're playing phone tag to schedule estimates",
        "Seasonal transitions (spring/fall cleanups) aren't generating enough pre-booked jobs",
        "No review generation means your Google rating is falling behind newer companies",
      ]}
      solutions={[
        "Maintenance contract signup flow turns one-time visitors into recurring revenue",
        "Hardscape project gallery with before/after photos builds trust and drives inquiries",
        "Online estimate request form captures leads 24/7 with instant text notification",
        "Seasonal campaign pages pre-book spring cleanups and fall aeration in advance",
        "Local SEO pages for every service and neighborhood drive consistent organic leads",
        "Automated review requests after every job build your Google and Yelp ratings",
      ]}
      stats={[
        { value: "190%", label: "More Maintenance Contracts" },
        { value: "4.8★", label: "Google Rating" },
        { value: "2.8x", label: "Hardscape Leads" },
        { value: "Year-Round", label: "Revenue Flow" },
      ]}
      caseStudy={{ title: "Green Valley Landscaping", result: "Added 34 recurring maintenance clients in spring", metric: "+$6,800/mo Recurring Revenue" }}
      roiConfig={{
        label1: "Monthly Landscaping Leads from Website",
        label2: "Average Project or Annual Contract Value ($)",
        label3: "Lead-to-Close Rate (%)",
        default1: 25,
        default2: 2800,
        default3: 45,
        max1: 150,
        max2: 25000,
      }}
    />
  );
}
