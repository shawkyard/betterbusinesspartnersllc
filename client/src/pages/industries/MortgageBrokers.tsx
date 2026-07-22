import IndustryPage from "@/components/IndustryPage";
export default function MortgageBrokersPage() {
  return (
    <IndustryPage
      name="Mortgage Brokers"
      tagline="Turn rate-shoppers into closed loans. Your pipeline should never run dry."
      description="We build mortgage broker websites that capture purchase and refinance leads 24/7, include a custom mortgage calculator that pre-qualifies borrowers, and automate follow-up so no lead goes cold. Built by a team that understands the mortgage business."
      heroImage="https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=800&q=80"
      videoUrl=""
      accentColor="#1D4ED8"
      accentColorRgb="29,78,216"
      icon="🏦"
      verticals={[
        { name: "Purchase Loans", desc: "First-time buyer and move-up buyer lead capture and pre-qual" },
        { name: "Refinance", desc: "Rate-and-term and cash-out refinance inquiry funnels" },
        { name: "FHA & VA Loans", desc: "Government loan program landing pages and lead capture" },
        { name: "Jumbo & Non-QM", desc: "High-balance and non-traditional borrower qualification funnels" },
        { name: "Commercial Mortgages", desc: "Investment property and commercial loan inquiry capture" },
        { name: "Reverse Mortgages", desc: "Senior homeowner education and HECM lead generation" },
      ]}
      painPoints={[
        "Rate shoppers compare you to 5 other brokers and go with whoever responds first",
        "Your Realtor referral network is your only lead source — you need diversification",
        "Leads from Zillow and LendingTree are expensive and low-quality",
        "Your website has no mortgage calculator — borrowers leave to use a competitor's",
        "Loan officers waste time on unqualified borrowers who don't meet basic criteria",
        "No automated follow-up means warm leads go cold over the weekend",
      ]}
      solutions={[
        "Custom mortgage calculator pre-qualifies borrowers before they ever call you",
        "AI chatbot answers rate, program, and qualification questions 24/7",
        "Automated lead follow-up sequences respond within 60 seconds — before competitors",
        "Purchase and refinance landing pages optimized for Google and local search",
        "Realtor partnership portal makes it easy for agents to refer clients to you",
        "CRM integration ensures every lead is tracked from inquiry to closed loan",
      ]}
      stats={[
        { value: "4.2x", label: "More Loan Inquiries" },
        { value: "60sec", label: "Lead Response Time" },
        { value: "24/7", label: "Calculator Available" },
        { value: "48hr", label: "Site Live" },
      ]}
      caseStudy={{ title: "Summit Mortgage Group", result: "Went from 6 to 28 qualified leads/month after launch", metric: "+$85K Closed Loans in 60 Days" }}
      roiConfig={{
        label1: "Monthly Loan Inquiries",
        label2: "Average Loan Amount ($)",
        label3: "Inquiry-to-Close Rate (%)",
        default1: 20,
        default2: 350000,
        default3: 15,
        max1: 100,
        max2: 1000000,
      }}
    />
  );
}
