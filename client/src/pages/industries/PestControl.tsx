import IndustryPage from "@/components/IndustryPage";

export default function PestControlPage() {
  return (
    <IndustryPage
      name="Pest Control"
      tagline="More service agreements. More emergency calls. Your pest control company should be the first call — not the third."
      description="We build pest control websites that dominate local search, capture emergency pest calls 24/7, and convert one-time customers into recurring service agreement clients. Every package includes automated follow-up and review generation."
      heroImage="https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=800&q=80"
      videoUrl=""
      accentColor="#78350F"
      accentColorRgb="120,53,15"
      icon="🐛"
      verticals={[
        { name: "General Pest Control", desc: "Ants, spiders, cockroaches, and general pest treatment" },
        { name: "Rodent Control", desc: "Mouse and rat extermination and exclusion services" },
        { name: "Termite Treatment", desc: "Termite inspection, treatment, and damage repair" },
        { name: "Bed Bug Treatment", desc: "Bed bug inspection and heat or chemical treatment" },
        { name: "Mosquito & Tick Control", desc: "Yard treatment and seasonal mosquito programs" },
        { name: "Wildlife Removal", desc: "Squirrel, raccoon, and wildlife exclusion services" },
        { name: "Commercial Pest Control", desc: "Restaurants, warehouses, and commercial accounts" },
      ]}
      painPoints={[
        "Emergency pest calls come in at night but your website can't capture them",
        "One-time customers don't convert to recurring service agreements without follow-up",
        "Competitors with better websites are winning the 'pest control near me' searches",
        "No online booking means customers call multiple companies and go with whoever answers first",
        "Termite inspection leads are high-value but you have no dedicated landing page",
        "No review generation means your Google rating is falling behind newer companies",
      ]}
      solutions={[
        "24/7 emergency pest capture form with instant text notification to your technician",
        "Service agreement signup flow converts one-time customers into recurring revenue",
        "Local SEO pages for every pest type and city drive consistent organic leads",
        "Online booking widget lets customers schedule inspections directly from your site",
        "Termite inspection landing page captures high-value leads with instant follow-up",
        "Automated review requests after every service build your Google and Yelp ratings",
      ]}
      stats={[
        { value: "270%", label: "More Service Calls" },
        { value: "4.8★", label: "Google Rating" },
        { value: "2.6x", label: "Service Agreements" },
        { value: "24/7", label: "Emergency Capture" },
      ]}
      caseStudy={{ title: "Summit Pest Solutions", result: "Added 28 recurring service agreements in 60 days", metric: "+$5,600/mo Recurring Revenue" }}
      roiConfig={{
        label1: "Monthly Pest Control Leads from Website",
        label2: "Average Annual Service Agreement Value ($)",
        label3: "Lead-to-Agreement Rate (%)",
        default1: 30,
        default2: 480,
        default3: 40,
        max1: 200,
        max2: 3000,
      }}
    />
  );
}
