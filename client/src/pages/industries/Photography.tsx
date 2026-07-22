import IndustryPage from "@/components/IndustryPage";
export default function PhotographyPage() {
  return (
    <IndustryPage
      name="Photography & Videography"
      tagline="Let your work speak for itself — and let your website close the booking while you're on a shoot."
      description="We build photography and videography websites that showcase your portfolio beautifully, capture booking inquiries 24/7, and include a custom ROI calculator for commercial clients. Automated follow-up sequences convert inquiries into booked sessions without you lifting a finger."
      heroImage="https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=800&q=80"
      videoUrl=""
      accentColor="#9333EA"
      accentColorRgb="147,51,234"
      icon="📸"
      verticals={[
        { name: "Wedding Photography", desc: "Wedding inquiry capture, package showcase, and booking automation" },
        { name: "Commercial Photography", desc: "Brand, product, and corporate photography lead generation" },
        { name: "Portrait & Family Photography", desc: "Session booking, mini-session promotions, and gallery delivery" },
        { name: "Real Estate Photography", desc: "Agent and broker lead capture and same-day booking" },
        { name: "Event Photography & Videography", desc: "Corporate event, conference, and social event inquiry funnels" },
        { name: "Video Production", desc: "Commercial, brand film, and social content production leads" },
      ]}
      painPoints={[
        "Your portfolio is stunning but your website doesn't convert visitors into bookings",
        "You spend hours answering the same pricing and availability questions by email",
        "Competitors with better websites are booking the clients who should be yours",
        "No automated follow-up means inquiries go cold while you're on a shoot",
        "Seasonal demand spikes leave you scrambling — you need a consistent pipeline",
        "Commercial clients need ROI justification — your site doesn't provide it",
      ]}
      solutions={[
        "Visually stunning portfolio galleries that showcase your best work and style",
        "AI chatbot answers pricing, availability, and package questions 24/7",
        "Online booking with package selection and deposit collection automates the sales process",
        "Automated inquiry follow-up sequences respond instantly — even when you're shooting",
        "Commercial ROI calculator helps business clients justify the investment",
        "Google-optimized pages for every service type and location you shoot",
      ]}
      stats={[
        { value: "3.6x", label: "More Booking Inquiries" },
        { value: "70%", label: "Less Email Back-and-Forth" },
        { value: "24/7", label: "Booking Available" },
        { value: "48hr", label: "Site Live" },
      ]}
      caseStudy={{ title: "Luminary Photo & Film", result: "Went from 4 to 19 bookings per month after launch", metric: "+$22K Monthly Revenue" }}
      roiConfig={{
        label1: "Monthly Booking Inquiries",
        label2: "Average Session Value ($)",
        label3: "Inquiry-to-Booking Rate (%)",
        default1: 20,
        default2: 1800,
        default3: 35,
        max1: 100,
        max2: 10000,
      }}
    />
  );
}
