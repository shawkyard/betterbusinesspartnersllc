import IndustryPage from "@/components/IndustryPage";

export default function GeneralContractorsPage() {
  return (
    <IndustryPage
      name="General Contractor"
      tagline="More remodel projects. More new builds. Your contracting business should have a 6-month backlog — not a slow season."
      description="We build general contractor and remodeling websites with project cost calculators, before/after galleries, and local SEO that puts you in front of homeowners and developers ready to hire. Every package includes automated follow-up that keeps leads warm for months."
      heroImage="https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=800&q=80"
      videoUrl=""
      accentColor="#B45309"
      accentColorRgb="180,83,9"
      icon="🔨"
      verticals={[
        { name: "Kitchen Remodeling", desc: "Full kitchen renovation design and build" },
        { name: "Bathroom Remodeling", desc: "Bathroom renovation, tile work, and fixture upgrades" },
        { name: "Home Additions", desc: "Room additions, second stories, and ADU construction" },
        { name: "Basement Finishing", desc: "Basement conversion, egress, and finishing" },
        { name: "Deck & Outdoor Living", desc: "Deck construction, pergolas, and outdoor kitchen builds" },
        { name: "New Home Construction", desc: "Custom home building and spec home development" },
        { name: "Commercial Tenant Improvement", desc: "Office buildouts, retail TI, and commercial remodels" },
      ]}
      painPoints={[
        "Homeowners get 3-5 contractor bids — whoever has the best website and fastest follow-up wins",
        "No project cost calculator means prospects don't know if they can afford you",
        "Your website has no project gallery — customers can't see your craftsmanship",
        "Referrals are your only lead source — you have no inbound digital strategy",
        "No automated follow-up means warm leads go cold before you send a proposal",
        "Seasonal slowdowns hit hard because you have no consistent lead pipeline",
      ]}
      solutions={[
        "Project cost calculator gives homeowners a realistic budget range before they call",
        "Before/after project gallery showcases your best work and builds instant trust",
        "Local SEO pages for every project type and city drive consistent organic leads",
        "Automated follow-up sequences keep leads warm for up to 6 months",
        "Financing partner integration helps homeowners say yes to bigger projects",
        "Review generation system builds your Google and Houzz ratings after every project",
      ]}
      stats={[
        { value: "290%", label: "More Project Inquiries" },
        { value: "4.9★", label: "Google Rating" },
        { value: "6 mo", label: "Average Backlog" },
        { value: "48%", label: "Higher Close Rate" },
      ]}
      caseStudy={{ title: "Summit Build & Remodel", result: "Built a 6-month project backlog in 90 days", metric: "+$280K in Signed Contracts" }}
      roiConfig={{
        label1: "Monthly Project Leads from Website",
        label2: "Average Project Value ($)",
        label3: "Lead-to-Contract Rate (%)",
        default1: 10,
        default2: 35000,
        default3: 25,
        max1: 60,
        max2: 200000,
      }}
    />
  );
}
