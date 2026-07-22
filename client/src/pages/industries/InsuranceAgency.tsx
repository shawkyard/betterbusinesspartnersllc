import IndustryPage from "@/components/IndustryPage";

export default function InsurancePage() {
  return (
    <IndustryPage
      name="Insurance Agency"
      tagline="More quote requests. More policy sales. Your insurance agency needs a website that works like your best producer."
      description="We build insurance agency websites with instant quote request forms, AI chat that qualifies prospects 24/7, and local SEO that puts your agency in front of people actively shopping for coverage in your market."
      heroImage="https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=800&q=80"
      videoUrl=""
      accentColor="#7C3AED"
      accentColorRgb="124,58,237"
      icon="🛡️"
      verticals={[
        { name: "Personal Lines", desc: "Auto, home, renters, and life insurance for individuals" },
        { name: "Commercial Lines", desc: "Business liability, workers comp, and commercial auto" },
        { name: "Life & Health Insurance", desc: "Term life, whole life, and health plan enrollment" },
        { name: "Medicare & Senior Insurance", desc: "Medicare supplement and Medicare Advantage plans" },
        { name: "SR-22 & High-Risk Auto", desc: "Non-standard auto insurance for high-risk drivers" },
        { name: "Specialty & Niche Coverage", desc: "Contractors, restaurants, and specialty business coverage" },
      ]}
      painPoints={[
        "Prospects get 3 quotes online — whoever responds first and has the best site wins",
        "No online quote request form means you're losing leads who don't want to call",
        "Your website doesn't explain the difference between your agency and a direct carrier",
        "No review generation means your Google rating is lower than newer agencies",
        "Referrals are your only lead source — you have no inbound digital strategy",
        "After-hours inquiries go unanswered and prospects buy from someone else",
      ]}
      solutions={[
        "Multi-line quote request forms capture leads for every coverage type you offer",
        "AI chat qualifies prospects 24/7 and routes them to the right producer",
        "Educational content pages explain your value vs. direct carriers and build trust",
        "Automated review requests after every policy sale build your Google rating",
        "Local SEO pages for every coverage type and city drive consistent organic leads",
        "Instant lead notification ensures your producers respond within minutes",
      ]}
      stats={[
        { value: "260%", label: "More Quote Requests" },
        { value: "4.8★", label: "Google Rating" },
        { value: "< 5 min", label: "Lead Response Time" },
        { value: "42%", label: "Higher Conversion Rate" },
      ]}
      caseStudy={{ title: "Summit Insurance Group", result: "Tripled inbound quote requests in 90 days", metric: "+$84K Annual Premium Revenue" }}
      roiConfig={{
        label1: "Monthly Quote Requests from Website",
        label2: "Average Annual Premium ($)",
        label3: "Quote-to-Policy Rate (%)",
        default1: 20,
        default2: 1800,
        default3: 35,
        max1: 150,
        max2: 10000,
      }}
    />
  );
}
