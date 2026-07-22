import IndustryPage from "@/components/IndustryPage";

export default function WindowsDoorsPage() {
  return (
    <IndustryPage
      name="Windows & Doors"
      tagline="More in-home estimates. More replacement projects. Your window and door company should close deals before the competition even calls back."
      description="We build window and door company websites with energy savings calculators, instant estimate request forms, and local SEO that puts you in front of homeowners ready to replace their windows and doors. Every package includes automated follow-up that keeps leads warm until they're ready to buy."
      heroImage="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80"
      videoUrl=""
      accentColor="#0369A1"
      accentColorRgb="3,105,161"
      icon="🪟"
      verticals={[
        { name: "Replacement Windows", desc: "Energy-efficient window replacement for existing homes" },
        { name: "Entry & Exterior Doors", desc: "Front door, patio door, and exterior door replacement" },
        { name: "Patio & Sliding Doors", desc: "Sliding glass doors, French doors, and patio door installation" },
        { name: "Storm Windows & Doors", desc: "Impact-resistant windows and storm door installation" },
        { name: "Commercial Windows", desc: "Storefront glass, office windows, and commercial glazing" },
        { name: "Window Repair & Reglazing", desc: "Broken seal repair, glass replacement, and hardware fixes" },
        { name: "Egress Windows", desc: "Basement egress window installation for safety and code compliance" },
      ]}
      painPoints={[
        "Homeowners get 3-5 window quotes — whoever has the best website and fastest follow-up wins",
        "No energy savings calculator means prospects don't understand the ROI of new windows",
        "Your website doesn't show your product lines — customers can't see what they're buying",
        "No automated follow-up means warm leads go cold before your sales team calls",
        "Competitors with better local SEO are winning the 'window replacement near me' searches",
        "No review generation means your Google rating is lower than it should be",
      ]}
      solutions={[
        "Energy savings calculator shows homeowners their exact ROI on new windows",
        "Product showcase pages with photos and specs help customers self-select before the estimate",
        "Instant estimate request form captures leads 24/7 with immediate follow-up",
        "Local SEO pages for every product type and city drive consistent organic leads",
        "Automated follow-up sequences keep leads warm for up to 90 days",
        "Review generation system builds your Google and Houzz ratings after every install",
      ]}
      stats={[
        { value: "250%", label: "More Estimate Requests" },
        { value: "4.8★", label: "Google Rating" },
        { value: "38%", label: "Higher Close Rate" },
        { value: "3x", label: "Lead Follow-Up Speed" },
      ]}
      caseStudy={{ title: "Clear View Windows", result: "Doubled estimate requests in first 60 days", metric: "+$72K Revenue in First Quarter" }}
      roiConfig={{
        label1: "Monthly Window/Door Leads from Website",
        label2: "Average Project Value ($)",
        label3: "Lead-to-Close Rate (%)",
        default1: 15,
        default2: 8500,
        default3: 35,
        max1: 80,
        max2: 40000,
      }}
    />
  );
}
