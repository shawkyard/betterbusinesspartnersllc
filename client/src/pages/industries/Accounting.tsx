import IndustryPage from "@/components/IndustryPage";

export default function AccountingPage() {
  return (
    <IndustryPage
      name="Accounting & Tax"
      tagline="More business clients. More tax season bookings. Your accounting firm deserves a website that generates revenue year-round."
      description="We build accounting and tax firm websites that rank for high-value searches, capture consultation requests 24/7, and include ROI calculators that show small business owners the value of professional bookkeeping and tax planning."
      heroImage="https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=800&q=80"
      videoUrl=""
      accentColor="#065F46"
      accentColorRgb="6,95,70"
      icon="💼"
      verticals={[
        { name: "Small Business Accounting", desc: "Monthly bookkeeping, payroll, and financial reporting" },
        { name: "Tax Preparation & Planning", desc: "Individual and business tax return preparation" },
        { name: "CFO & Advisory Services", desc: "Fractional CFO and strategic financial advisory" },
        { name: "Payroll Services", desc: "Full-service payroll processing and compliance" },
        { name: "IRS Representation", desc: "Tax debt resolution and IRS audit representation" },
        { name: "Business Formation", desc: "LLC, S-Corp, and business entity setup services" },
        { name: "Estate & Trust Tax", desc: "Estate planning, trust administration, and tax filing" },
      ]}
      painPoints={[
        "Tax season is feast; the rest of the year is famine because you have no year-round lead pipeline",
        "Small business owners don't understand the value of monthly bookkeeping vs. doing it themselves",
        "Your website doesn't explain your pricing — prospects don't know if they can afford you",
        "No online consultation booking means you're playing phone tag to schedule meetings",
        "Competitors with better websites are winning the Google searches for 'accountant near me'",
        "No automated follow-up means consultation requests go cold before you call back",
      ]}
      solutions={[
        "Monthly bookkeeping ROI calculator shows business owners the cost of DIY vs. professional",
        "Online consultation booking fills your calendar without phone tag",
        "Service pages for every offering rank for high-intent searches year-round",
        "Tax planning content pages generate leads in the off-season, not just April",
        "Automated follow-up sequences nurture consultation requests until they book",
        "Client portal integration makes document sharing and communication seamless",
      ]}
      stats={[
        { value: "240%", label: "More Consultation Requests" },
        { value: "Year-Round", label: "Lead Flow" },
        { value: "4.8★", label: "Google Rating" },
        { value: "3.2x", label: "Client Retention" },
      ]}
      caseStudy={{ title: "Summit CPA Group", result: "Added 18 monthly bookkeeping clients in one quarter", metric: "+$12,600/mo Recurring Revenue" }}
      roiConfig={{
        label1: "Monthly Consultation Requests from Website",
        label2: "Average Annual Client Value ($)",
        label3: "Consultation-to-Client Rate (%)",
        default1: 10,
        default2: 4800,
        default3: 40,
        max1: 60,
        max2: 30000,
      }}
    />
  );
}
