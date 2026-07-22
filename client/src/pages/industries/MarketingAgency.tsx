import IndustryPage from "@/components/IndustryPage";
export default function MarketingAgencyPage() {
  return (
    <IndustryPage
      name="Marketing & Advertising Agencies"
      tagline="Win more retainer clients, showcase your results, and let your website sell while you're delivering."
      description="We build marketing and advertising agency websites that showcase your case studies, capture qualified client leads 24/7, and include a custom ROI calculator that helps prospects see the value of your services. Your agency's website should be your best case study."
      heroImage="https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&q=80"
      videoUrl=""
      accentColor="#7C3AED"
      accentColorRgb="124,58,237"
      icon="📊"
      verticals={[
        { name: "Digital Marketing Agencies", desc: "SEO, PPC, and social media agency client acquisition" },
        { name: "Social Media Marketing", desc: "Social media management and content agency lead capture" },
        { name: "SEO & Content Agencies", desc: "Search engine optimization and content marketing client funnels" },
        { name: "Paid Advertising Agencies", desc: "Google Ads and Facebook Ads management client acquisition" },
        { name: "PR & Brand Agencies", desc: "Public relations and brand strategy proposal and inquiry capture" },
        { name: "Video & Creative Agencies", desc: "Creative production and video marketing client lead generation" },
      ]}
      painPoints={[
        "Prospects don't understand the ROI of marketing — they see it as a cost, not an investment",
        "Your case studies are buried in PDFs instead of showcased on your website",
        "You're spending time on discovery calls with unqualified prospects",
        "Competitors with better websites are winning the retainer clients you want",
        "No automated follow-up means warm leads go cold between proposal and close",
        "Your website doesn't communicate what makes your agency different from the other 10,000",
      ]}
      solutions={[
        "Results-first design leads with case studies, metrics, and client outcomes",
        "Custom ROI calculator shows prospects the revenue impact of your services",
        "AI chatbot qualifies prospects and books discovery calls 24/7",
        "Automated proposal follow-up sequences close more retainer clients without manual effort",
        "Service-specific landing pages for each offering drive targeted organic traffic",
        "Google-optimized pages for every service and industry vertical you serve",
      ]}
      stats={[
        { value: "3.9x", label: "More Qualified Leads" },
        { value: "2.4x", label: "More Retainer Closes" },
        { value: "24/7", label: "Discovery Call Booking" },
        { value: "48hr", label: "Site Live" },
      ]}
      caseStudy={{ title: "Elevate Digital Agency", result: "Added 5 new retainer clients in 60 days after launch", metric: "+$35K Monthly Recurring Revenue" }}
      roiConfig={{
        label1: "Monthly Discovery Call Requests",
        label2: "Average Monthly Retainer ($)",
        label3: "Discovery-to-Retainer Rate (%)",
        default1: 15,
        default2: 3500,
        default3: 25,
        max1: 100,
        max2: 20000,
      }}
    />
  );
}
