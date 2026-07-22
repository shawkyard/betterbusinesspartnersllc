import IndustryPage from "@/components/IndustryPage";

export default function LawFirmsPage() {
  return (
    <IndustryPage
      name="Law Firm"
      tagline="More qualified consultations. More retained clients. Your law firm website should be your highest-performing associate."
      description="We build law firm websites that rank for high-intent legal searches, capture consultation requests 24/7, and include case value calculators that help prospects understand what their case is worth. Every package includes automated follow-up to convert inquiries into retained clients."
      heroImage="https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=800&q=80"
      videoUrl=""
      accentColor="#1E3A5F"
      accentColorRgb="30,58,95"
      icon="⚖️"
      verticals={[
        { name: "Personal Injury", desc: "Car accident, slip and fall, and wrongful death cases" },
        { name: "Family Law & Divorce", desc: "Divorce, custody, and family law consultation booking" },
        { name: "Criminal Defense", desc: "DUI, drug charges, and criminal defense inquiry pages" },
        { name: "Estate Planning & Probate", desc: "Will, trust, and estate planning consultation pages" },
        { name: "Business & Contract Law", desc: "Business formation, contracts, and commercial litigation" },
        { name: "Immigration Law", desc: "Visa, green card, and citizenship consultation pages" },
        { name: "Workers Compensation", desc: "Workplace injury and workers comp claim pages" },
      ]}
      painPoints={[
        "Potential clients search for attorneys online and call the first result — which isn't you",
        "No 24/7 intake form means after-hours inquiries go to competitors",
        "Your website doesn't explain your fee structure — prospects don't know if they can afford you",
        "No case value calculator means personal injury prospects don't know what their case is worth",
        "Your Google reviews are lower than other firms in your practice area",
        "No automated follow-up means consultation requests go cold before you call back",
      ]}
      solutions={[
        "24/7 consultation request form captures leads the moment they need legal help",
        "Case value calculator for PI cases shows prospects what their claim may be worth",
        "Practice area pages optimized for high-intent searches like 'car accident lawyer [city]'",
        "Attorney bio pages with credentials build trust before the first consultation",
        "Automated follow-up sequences nurture consultation requests until they book",
        "Review generation system builds your Google and Avvo ratings after every case",
      ]}
      stats={[
        { value: "310%", label: "More Consultation Requests" },
        { value: "4.8★", label: "Google Rating" },
        { value: "24/7", label: "Intake Capture" },
        { value: "52%", label: "Higher Retention Rate" },
      ]}
      caseStudy={{ title: "Meridian Law Group", result: "Doubled consultation bookings in 60 days", metric: "+$180K in New Retainers" }}
      roiConfig={{
        label1: "Monthly Consultation Requests from Website",
        label2: "Average Case Value ($)",
        label3: "Consultation-to-Retention Rate (%)",
        default1: 12,
        default2: 8500,
        default3: 35,
        max1: 80,
        max2: 100000,
      }}
    />
  );
}
