import IndustryPage from "@/components/IndustryPage";
export default function CreditRepairPage() {
  return (
    <IndustryPage
      name="Credit Repair"
      tagline="Help more people rebuild their financial future — and grow your agency with a system that works 24/7."
      description="We build credit repair agency websites that educate prospects, capture qualified leads around the clock, and include a custom ROI calculator showing clients the financial impact of improved credit. Automated follow-up turns inquiries into enrolled clients."
      heroImage="https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=800&q=80"
      videoUrl=""
      accentColor="#16A34A"
      accentColorRgb="22,163,74"
      icon="💳"
      verticals={[
        { name: "Personal Credit Repair", desc: "Individual credit restoration and score improvement lead capture" },
        { name: "Business Credit Building", desc: "Business credit establishment and funding readiness funnels" },
        { name: "Mortgage Credit Repair", desc: "Rapid rescore and mortgage-ready credit repair lead capture" },
        { name: "Auto Loan Credit Repair", desc: "Auto financing credit improvement inquiry and enrollment" },
        { name: "Credit Monitoring Services", desc: "Ongoing credit monitoring membership and upsell funnels" },
        { name: "Debt Settlement Referrals", desc: "Debt-to-credit pipeline and referral partner integration" },
      ]}
      painPoints={[
        "Prospects don't understand what credit repair actually does — they need education first",
        "Leads from Facebook ads are expensive and often unqualified",
        "Competitors with better websites are capturing clients who should be yours",
        "Your follow-up process is manual — leads go cold before you call them back",
        "No ROI calculator to show prospects the financial impact of better credit",
        "FTC compliance requirements make marketing tricky — you need the right messaging",
      ]}
      solutions={[
        "Educational landing pages that explain credit repair and pre-qualify prospects",
        "Custom ROI calculator shows the dollar impact of improved credit scores",
        "AI chatbot answers questions about the process, timeline, and pricing 24/7",
        "Automated follow-up sequences enroll more clients without manual outreach",
        "FTC-compliant messaging and disclaimers built into every page",
        "Google-optimized pages for credit repair in every city you serve",
      ]}
      stats={[
        { value: "3.8x", label: "More Enrollments" },
        { value: "24/7", label: "Lead Capture" },
        { value: "FTC", label: "Compliant" },
        { value: "48hr", label: "Site Live" },
      ]}
      caseStudy={{ title: "Pinnacle Credit Solutions", result: "Grew from 8 to 31 new client enrollments per month after launch", metric: "+$19K Monthly Revenue" }}
      roiConfig={{
        label1: "Monthly Credit Repair Inquiries",
        label2: "Average Client Value ($)",
        label3: "Inquiry-to-Enrollment Rate (%)",
        default1: 30,
        default2: 1200,
        default3: 25,
        max1: 200,
        max2: 5000,
      }}
    />
  );
}
