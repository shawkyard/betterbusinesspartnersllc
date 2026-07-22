import IndustryPage from "@/components/IndustryPage";

export default function FlooringPage() {
  return (
    <IndustryPage
      name="Flooring"
      tagline="More showroom visits. More in-home estimates. Your flooring company deserves a website that sells before you ever arrive."
      description="We build flooring company websites with room visualizer tools, instant estimate request forms, and local SEO that puts you in front of homeowners and contractors actively shopping for flooring in your area."
      heroImage="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80"
      videoUrl=""
      accentColor="#92400E"
      accentColorRgb="146,64,14"
      icon="🪵"
      verticals={[
        { name: "Hardwood Flooring", desc: "Solid and engineered hardwood installation and refinishing" },
        { name: "Luxury Vinyl Plank (LVP)", desc: "Waterproof LVP for kitchens, bathrooms, and basements" },
        { name: "Tile & Stone", desc: "Ceramic, porcelain, and natural stone installation" },
        { name: "Carpet Installation", desc: "Residential and commercial carpet sales and installation" },
        { name: "Floor Refinishing", desc: "Hardwood sanding, staining, and refinishing services" },
        { name: "Commercial Flooring", desc: "Office, retail, and multi-unit residential flooring" },
        { name: "Epoxy & Garage Floors", desc: "Decorative epoxy coatings for garages and basements" },
      ]}
      painPoints={[
        "Homeowners shop 3-5 flooring companies — the one with the best website wins",
        "No online estimate request means you're losing leads who don't want to call",
        "Your website doesn't show your work — no gallery means no trust",
        "Competitors with better Google reviews are getting your customers",
        "No room visualizer means customers can't picture your products in their home",
        "Seasonal slowdowns hit hard because you have no consistent lead pipeline",
      ]}
      solutions={[
        "Before/after photo gallery showcases your best work and builds instant trust",
        "Online estimate request form captures leads 24/7 with instant notification",
        "Local SEO pages for every flooring type and city drive consistent organic leads",
        "Automated review requests after every install build your Google and Houzz ratings",
        "Product showcase pages with pricing ranges help customers self-qualify",
        "ROI calculator shows homeowners the value of hardwood vs. carpet over 10 years",
      ]}
      stats={[
        { value: "220%", label: "More Estimate Requests" },
        { value: "4.8★", label: "Google Rating" },
        { value: "3x", label: "Showroom Visits" },
        { value: "47%", label: "Higher Close Rate" },
      ]}
      caseStudy={{ title: "Premier Floors Utah", result: "Doubled estimate requests in 45 days", metric: "+$58K Revenue in First Quarter" }}
      roiConfig={{
        label1: "Monthly Flooring Leads from Website",
        label2: "Average Project Value ($)",
        label3: "Lead-to-Close Rate (%)",
        default1: 20,
        default2: 4500,
        default3: 40,
        max1: 100,
        max2: 30000,
      }}
    />
  );
}
