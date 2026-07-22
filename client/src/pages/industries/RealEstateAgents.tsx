import IndustryPage from "@/components/IndustryPage";

export default function RealEstatePage() {
  return (
    <IndustryPage
      name="Real Estate"
      tagline="More buyer leads. More seller listings. Your real estate website should generate commissions, not just look pretty."
      description="We build real estate agent websites with home valuation tools that capture seller leads, IDX-ready buyer search, and local SEO that puts you in front of buyers and sellers in your market before they call a big-box brokerage."
      heroImage="https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=800&q=80"
      videoUrl=""
      accentColor="#059669"
      accentColorRgb="5,150,105"
      icon="🏡"
      verticals={[
        { name: "Residential Sales", desc: "Buyer representation and listing services for residential homes" },
        { name: "Home Valuation & Listings", desc: "Instant home value tool that captures seller leads 24/7" },
        { name: "First-Time Homebuyers", desc: "Educational content and step-by-step buyer guides" },
        { name: "Luxury & High-End Homes", desc: "Premium listing pages for $500K+ properties" },
        { name: "Investment Properties", desc: "Cap rate calculators and investor-focused content" },
        { name: "New Construction", desc: "Builder partnerships and new development representation" },
        { name: "Relocation Services", desc: "Out-of-state buyer packages and neighborhood guides" },
      ]}
      painPoints={[
        "Zillow and Realtor.com are capturing your seller leads and selling them back to you",
        "No home valuation tool means you're missing homeowners who want to know what their home is worth",
        "Your website doesn't rank for '[city] homes for sale' or '[city] real estate agent'",
        "No automated follow-up means leads go cold before you call them back",
        "Your Google Business Profile is weak and you're losing to agents with more reviews",
        "Buyers are searching for homes on Zillow instead of your site because you have no search tool",
      ]}
      solutions={[
        "Instant home valuation tool captures seller leads directly on your website",
        "IDX-ready property search keeps buyers on your site instead of Zillow",
        "Local SEO pages for every neighborhood and zip code you serve drive organic traffic",
        "Automated lead nurture sequences follow up with buyers and sellers for months",
        "Review generation system builds your Google rating and social proof",
        "Neighborhood guide pages establish you as the local expert in your market",
      ]}
      stats={[
        { value: "380%", label: "More Seller Leads" },
        { value: "4.9★", label: "Google Rating" },
        { value: "2.4x", label: "More Buyer Inquiries" },
        { value: "68%", label: "Lead Retention Rate" },
      ]}
      caseStudy={{ title: "Meridian Real Estate Group", result: "Generated 18 seller leads in first 30 days", metric: "+$127K in Commissions" }}
      roiConfig={{
        label1: "Monthly Leads from Website",
        label2: "Average Commission per Transaction ($)",
        label3: "Lead-to-Close Rate (%)",
        default1: 15,
        default2: 9500,
        default3: 12,
        max1: 100,
        max2: 50000,
      }}
    />
  );
}
