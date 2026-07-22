import IndustryPage from "@/components/IndustryPage";

export default function PaintingPage() {
  return (
    <IndustryPage
      name="Painting"
      tagline="More interior jobs. More exterior projects. Your painting company should have a full calendar — not just a full truck."
      description="We build painting contractor websites with instant quote request forms, before/after project galleries, and local SEO that puts you in front of homeowners and property managers ready to hire a painter in your area."
      heroImage="https://images.unsplash.com/photo-1562259949-e8e7689d7828?w=800&q=80"
      videoUrl=""
      accentColor="#9333EA"
      accentColorRgb="147,51,234"
      icon="🎨"
      verticals={[
        { name: "Interior Painting", desc: "Residential interior painting for homes and apartments" },
        { name: "Exterior Painting", desc: "House painting, siding, and exterior trim work" },
        { name: "Cabinet Painting & Refinishing", desc: "Kitchen and bathroom cabinet painting and refinishing" },
        { name: "Commercial Painting", desc: "Office, retail, and commercial property painting" },
        { name: "Deck & Fence Staining", desc: "Wood deck staining, sealing, and fence painting" },
        { name: "Epoxy Floor Coatings", desc: "Garage floor epoxy and decorative floor coatings" },
        { name: "Color Consulting", desc: "Professional color selection and design consultation" },
      ]}
      painPoints={[
        "Homeowners get 3 painting quotes — whoever has the best website and fastest follow-up wins",
        "No project gallery means prospects can't see your work quality before they call",
        "Seasonal slowdowns (winter) kill cash flow because you have no lead pipeline",
        "No online quote request means you're losing leads who don't want to call",
        "Your Google reviews are lower than newer painting companies in your area",
        "Commercial painting leads are high-value but you have no dedicated commercial page",
      ]}
      solutions={[
        "Before/after project gallery showcases your best work and builds instant trust",
        "Online quote request form captures leads 24/7 with instant notification",
        "Local SEO pages for every painting type and city drive consistent organic leads",
        "Commercial painting landing page captures high-value property manager leads",
        "Automated review requests after every project build your Google and Yelp ratings",
        "Seasonal promotion pages fill your calendar during slow months",
      ]}
      stats={[
        { value: "200%", label: "More Quote Requests" },
        { value: "4.8★", label: "Google Rating" },
        { value: "3x", label: "Commercial Leads" },
        { value: "45%", label: "Higher Close Rate" },
      ]}
      caseStudy={{ title: "Summit Painting Co.", result: "Went from 8 to 26 quote requests per month", metric: "+$38K Revenue in 90 Days" }}
      roiConfig={{
        label1: "Monthly Painting Leads from Website",
        label2: "Average Project Value ($)",
        label3: "Lead-to-Close Rate (%)",
        default1: 18,
        default2: 3200,
        default3: 42,
        max1: 100,
        max2: 20000,
      }}
    />
  );
}
