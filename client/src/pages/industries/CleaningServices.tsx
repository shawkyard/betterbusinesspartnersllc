import IndustryPage from "@/components/IndustryPage";
export default function CleaningServicesPage() {
  return (
    <IndustryPage
      name="Cleaning & Janitorial Services"
      tagline="Win more recurring contracts, fill your schedule, and build a cleaning business that runs itself."
      description="We build cleaning and janitorial service websites that capture residential and commercial leads 24/7, include an instant quote calculator, and automate follow-up so no lead goes cold. Recurring revenue starts with a website that never stops working."
      heroImage="https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=800&q=80"
      videoUrl=""
      accentColor="#0891B2"
      accentColorRgb="8,145,178"
      icon="🧹"
      verticals={[
        { name: "Residential House Cleaning", desc: "One-time and recurring home cleaning lead capture and booking" },
        { name: "Commercial Janitorial", desc: "Office and commercial cleaning contract acquisition funnels" },
        { name: "Move-In / Move-Out Cleaning", desc: "Real estate and property management cleaning lead capture" },
        { name: "Post-Construction Cleaning", desc: "Builder and contractor cleaning partnership lead generation" },
        { name: "Carpet & Upholstery Cleaning", desc: "Deep cleaning and specialty service booking and upsell" },
        { name: "Window Cleaning", desc: "Residential and commercial window cleaning inquiry capture" },
      ]}
      painPoints={[
        "You rely on word-of-mouth but can't predict when the next referral will come",
        "Competitors with better websites are winning the commercial contracts you want",
        "Quoting takes too long — prospects get impatient and call someone else",
        "No automated follow-up means leads go cold over the weekend",
        "Seasonal demand swings make revenue unpredictable",
        "Your current website has no instant quote tool — clients have to wait for a callback",
      ]}
      solutions={[
        "Instant quote calculator gives prospects a price estimate in under 60 seconds",
        "AI chatbot captures leads, answers questions, and books consultations 24/7",
        "Automated follow-up sequences convert one-time clients into recurring contracts",
        "Commercial janitorial landing pages target office managers and property managers",
        "Google-optimized pages for every service and neighborhood you serve",
        "Review generation system builds your Google rating and drives referrals",
      ]}
      stats={[
        { value: "4.0x", label: "More Quote Requests" },
        { value: "65%", label: "More Recurring Contracts" },
        { value: "24/7", label: "Instant Quote Available" },
        { value: "48hr", label: "Site Live" },
      ]}
      caseStudy={{ title: "Pristine Clean Co.", result: "Added 14 recurring commercial contracts in 60 days after launch", metric: "+$18K Monthly Revenue" }}
      roiConfig={{
        label1: "Monthly Quote Requests",
        label2: "Average Monthly Contract Value ($)",
        label3: "Quote-to-Contract Rate (%)",
        default1: 25,
        default2: 400,
        default3: 30,
        max1: 200,
        max2: 5000,
      }}
    />
  );
}
