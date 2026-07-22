import IndustryPage from "@/components/IndustryPage";
export default function PropertyManagementPage() {
  return (
    <IndustryPage
      name="Property Management"
      tagline="Fill vacancies faster, attract better owners, and automate the busywork that eats your day."
      description="We build property management websites that showcase your portfolio, capture owner and tenant leads 24/7, and include a custom ROI calculator that shows landlords exactly what you'll earn them. AI-powered follow-up keeps your pipeline full without extra staff."
      heroImage="https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&q=80"
      videoUrl=""
      accentColor="#0369A1"
      accentColorRgb="3,105,161"
      icon="🏢"
      verticals={[
        { name: "Residential Property Management", desc: "Single-family and multi-family rental management lead capture" },
        { name: "HOA Management", desc: "Homeowners association management proposal and inquiry funnels" },
        { name: "Commercial Property Management", desc: "Office, retail, and industrial property management leads" },
        { name: "Short-Term Rental Management", desc: "Airbnb and VRBO co-hosting and management inquiry capture" },
        { name: "Vacation Property Management", desc: "Resort and vacation rental management owner acquisition" },
        { name: "Student Housing", desc: "University-area rental management and tenant lead generation" },
      ]}
      painPoints={[
        "Vacancies sit empty for weeks because your website doesn't market available units",
        "Property owners don't know what you charge or what you do — they go elsewhere",
        "Tenant maintenance requests and inquiries overwhelm your team after hours",
        "You're losing owner clients to competitors with more professional websites",
        "No automated system to follow up with owners who request a proposal",
        "Your current site has no ROI calculator to show owners what they'll net with you",
      ]}
      solutions={[
        "Owner acquisition landing pages with a custom ROI calculator show net returns instantly",
        "AI chatbot handles tenant inquiries, maintenance requests, and availability questions 24/7",
        "Vacancy listing pages with photos, virtual tours, and online application capture",
        "Automated proposal follow-up sequences close more owner clients without extra effort",
        "Google-optimized pages for every market you serve drive organic owner leads",
        "Portfolio showcase builds credibility and demonstrates your management track record",
      ]}
      stats={[
        { value: "3.5x", label: "More Owner Leads" },
        { value: "60%", label: "Faster Vacancy Fill" },
        { value: "24/7", label: "Tenant Support" },
        { value: "48hr", label: "Site Live" },
      ]}
      caseStudy={{ title: "Apex Property Solutions", result: "Added 14 new owner clients and cut vacancy time by 55% in 90 days", metric: "+$28K Monthly Revenue" }}
      roiConfig={{
        label1: "Properties Under Management",
        label2: "Average Monthly Management Fee ($)",
        label3: "New Owner Leads Per Month",
        default1: 50,
        default2: 200,
        default3: 8,
        max1: 500,
        max2: 1000,
      }}
    />
  );
}
