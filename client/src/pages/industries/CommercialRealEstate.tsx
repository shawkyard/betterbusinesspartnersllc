import IndustryPage from "@/components/IndustryPage";
export default function CommercialRealEstatePage() {
  return (
    <IndustryPage
      name="Commercial Real Estate"
      tagline="Attract serious investors, fill your listings, and close more deals with a website that works as hard as you do."
      description="We build commercial real estate websites that showcase your listings, capture investor and tenant leads 24/7, and include a custom ROI calculator that helps buyers and investors evaluate opportunities instantly. Your digital presence should match the scale of the deals you close."
      heroImage="https://images.unsplash.com/photo-1486325212027-8081e485255e?w=800&q=80"
      videoUrl=""
      accentColor="#374151"
      accentColorRgb="55,65,81"
      icon="🏙️"
      verticals={[
        { name: "Office Space", desc: "Office leasing and tenant representation lead capture" },
        { name: "Retail & Restaurant Space", desc: "Retail leasing and restaurant space inquiry funnels" },
        { name: "Industrial & Warehouse", desc: "Industrial, flex, and warehouse leasing lead generation" },
        { name: "Multifamily Investment", desc: "Apartment complex and multifamily investment buyer leads" },
        { name: "Land & Development", desc: "Development site and land acquisition inquiry capture" },
        { name: "Net Lease Investment", desc: "NNN and net lease investment property buyer funnels" },
      ]}
      painPoints={[
        "Serious investors and tenants can't find your listings through your current website",
        "Competitors with better digital presence are winning deals that should be yours",
        "Qualifying prospects takes too much of your time — you need pre-qualified leads",
        "Your listings aren't showcased in a way that communicates their investment potential",
        "No ROI calculator means prospects leave to run numbers on a competitor's site",
        "Follow-up on inquiries is manual and slow — deals go to whoever responds first",
      ]}
      solutions={[
        "Professional listing pages with investment metrics, photos, and virtual tours",
        "Custom cap rate and ROI calculator helps investors evaluate deals instantly",
        "AI chatbot answers availability, pricing, and investment questions 24/7",
        "Automated lead follow-up ensures no inquiry goes unanswered for more than 60 seconds",
        "Investor and tenant portals for deal flow management and document sharing",
        "Google-optimized pages for every property type and market you serve",
      ]}
      stats={[
        { value: "4.1x", label: "More Qualified Leads" },
        { value: "60sec", label: "Lead Response Time" },
        { value: "24/7", label: "Listing Inquiries" },
        { value: "48hr", label: "Site Live" },
      ]}
      caseStudy={{ title: "Meridian Commercial Group", result: "Closed 3 additional deals in the first 60 days after launch", metric: "+$180K in Commissions" }}
      roiConfig={{
        label1: "Monthly Listing Inquiries",
        label2: "Average Deal Commission ($)",
        label3: "Inquiry-to-Deal Rate (%)",
        default1: 15,
        default2: 45000,
        default3: 8,
        max1: 100,
        max2: 200000,
      }}
    />
  );
}
