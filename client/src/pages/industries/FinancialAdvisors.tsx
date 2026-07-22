import IndustryPage from "@/components/IndustryPage";
export default function FinancialAdvisorsPage() {
  return (
    <IndustryPage
      name="Financial Advisors"
      tagline="Attract high-net-worth clients, build trust before the first meeting, and grow your AUM."
      description="We build financial advisor websites that attract qualified prospects, showcase your planning philosophy, and capture consultation requests 24/7. A custom wealth projection calculator gives prospects a reason to engage — and a reason to call you."
      heroImage="https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=800&q=80"
      videoUrl=""
      accentColor="#1E3A5F"
      accentColorRgb="30,58,95"
      icon="📈"
      verticals={[
        { name: "Wealth Management", desc: "High-net-worth client acquisition and AUM growth funnels" },
        { name: "Retirement Planning", desc: "Pre-retiree and retiree consultation capture and nurture" },
        { name: "Fee-Only Financial Planning", desc: "Fiduciary advisor client acquisition and trust-building" },
        { name: "Investment Management", desc: "Portfolio management and investment advisory lead generation" },
        { name: "Estate Planning", desc: "Estate and legacy planning consultation inquiry capture" },
        { name: "Business Financial Planning", desc: "Business owner and entrepreneur financial advisory leads" },
      ]}
      painPoints={[
        "High-net-worth prospects research advisors online before ever making contact",
        "Your current website doesn't communicate your planning philosophy or differentiation",
        "Prospects don't understand the value of a fiduciary advisor vs. a broker",
        "No interactive tools give prospects a reason to engage with your website",
        "Compliance requirements make marketing tricky — you need the right messaging",
        "Referrals are your only growth channel — you need a digital lead source",
      ]}
      solutions={[
        "Wealth projection calculator gives prospects a personalized reason to reach out",
        "Trust-building design with credentials, philosophy, and client outcome stories",
        "AI chatbot answers planning questions and books consultations 24/7",
        "Compliance-friendly content that educates without making specific recommendations",
        "Automated consultation follow-up sequences nurture leads to first appointments",
        "Google-optimized pages for every planning specialty and client type you serve",
      ]}
      stats={[
        { value: "3.2x", label: "More Consultations" },
        { value: "2.8x", label: "Higher AUM Growth" },
        { value: "24/7", label: "Consultation Booking" },
        { value: "48hr", label: "Site Live" },
      ]}
      caseStudy={{ title: "Meridian Wealth Advisors", result: "Added 8 new clients with $4.2M in combined AUM in 90 days", metric: "+$42K Annual Revenue" }}
      roiConfig={{
        label1: "Monthly Consultation Requests",
        label2: "Average Client AUM ($)",
        label3: "Consultation-to-Client Rate (%)",
        default1: 10,
        default2: 500000,
        default3: 20,
        max1: 50,
        max2: 2000000,
      }}
    />
  );
}
