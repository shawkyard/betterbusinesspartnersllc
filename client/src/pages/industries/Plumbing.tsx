import IndustryPage from "@/components/IndustryPage";

export default function PlumbingPage() {
  return (
    <IndustryPage
      name="Plumbing"
      tagline="Emergency calls, remodels, and water heaters — your website should book them all while you're on the job."
      description="We build plumbing websites that dominate local search, capture emergency leads 24/7, and convert visitors into booked service calls. Every package includes automated follow-up, review generation, and a custom ROI calculator."
      heroImage="https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?w=800&q=80"
      videoUrl=""
      accentColor="#2563EB"
      accentColorRgb="37,99,235"
      icon="🔧"
      verticals={[
        { name: "Emergency Plumbing", desc: "Burst pipes, flooding, and after-hours emergency response" },
        { name: "Water Heater Services", desc: "Installation, repair, and tankless upgrades" },
        { name: "Drain Cleaning", desc: "Clog removal, hydro-jetting, and camera inspections" },
        { name: "Bathroom Remodeling", desc: "Full bathroom plumbing for remodels and additions" },
        { name: "Water Softeners & Filtration", desc: "Whole-home water treatment and filtration systems" },
        { name: "Sewer Line Services", desc: "Sewer repair, replacement, and trenchless lining" },
        { name: "Commercial Plumbing", desc: "Restaurants, offices, and multi-unit residential" },
      ]}
      painPoints={[
        "Emergency calls come in at 2am but your website has no way to capture them",
        "Customers Google 'plumber near me' and call the first result — which isn't you",
        "No online booking means you're playing phone tag to schedule simple jobs",
        "Competitors with better reviews are getting your customers",
        "Seasonal demand spikes leave you scrambling; slow periods kill cash flow",
        "No follow-up system means one-time customers never come back",
      ]}
      solutions={[
        "24/7 emergency capture form with instant text notification to your phone",
        "Local SEO pages for every service and city drive consistent organic leads",
        "Online scheduling widget lets customers book directly — no phone calls needed",
        "Automated review requests after every job build your Google and Yelp ratings",
        "Seasonal promotion pages for water heaters and drain cleaning fill slow months",
        "Customer follow-up sequences turn one-time callers into loyal repeat customers",
      ]}
      stats={[
        { value: "310%", label: "More Emergency Leads" },
        { value: "4.8★", label: "Google Rating" },
        { value: "24/7", label: "Lead Capture" },
        { value: "55%", label: "Repeat Customer Rate" },
      ]}
      caseStudy={{ title: "Valley Plumbing Co.", result: "From 12 to 47 booked jobs per month", metric: "+$62K/mo Revenue in 4 Months" }}
      roiConfig={{
        label1: "Monthly Plumbing Leads from Website",
        label2: "Average Job Value ($)",
        label3: "Lead-to-Booking Rate (%)",
        default1: 30,
        default2: 850,
        default3: 55,
        max1: 200,
        max2: 15000,
      }}
    />
  );
}
