import IndustryPage from "@/components/IndustryPage";
export default function MedSpaPage() {
  return (
    <IndustryPage
      name="Med Spa & Aesthetics"
      tagline="Fill your treatment calendar and attract high-value clients who are ready to invest in themselves."
      description="We build HIPAA-compliant med spa websites that showcase your treatments, capture consultation requests 24/7, and include a custom ROI calculator. AI-powered follow-up sequences turn inquiries into booked appointments — automatically."
      heroImage="https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=800&q=80"
      videoUrl=""
      accentColor="#EC4899"
      accentColorRgb="236,72,153"
      icon="💆"
      hipaaCompliant={true}
      verticals={[
        { name: "Botox & Fillers", desc: "Neuromodulator and dermal filler consultation booking and follow-up" },
        { name: "Laser & Skin Treatments", desc: "IPL, laser resurfacing, and skin rejuvenation lead capture" },
        { name: "Body Contouring", desc: "CoolSculpting, Emsculpt, and body sculpting consultation funnels" },
        { name: "IV Therapy & Wellness", desc: "Membership and package sales for IV drip and wellness services" },
        { name: "Medical Weight Loss", desc: "Semaglutide and medically supervised weight loss program leads" },
        { name: "Hormone Therapy", desc: "BHRT and hormone optimization consultation scheduling" },
      ]}
      painPoints={[
        "Potential clients research treatments online but your website doesn't answer their questions",
        "Competitors with polished sites are capturing the clients who should be yours",
        "Your front desk is overwhelmed with calls about pricing and availability",
        "No-shows and last-minute cancellations leave treatment rooms empty",
        "You have no system to follow up with leads who inquire but don't book",
        "Patient data handling must be HIPAA compliant — most website builders aren't",
      ]}
      solutions={[
        "HIPAA-compliant consultation request forms that capture leads securely 24/7",
        "AI chatbot answers treatment questions, pricing, and availability instantly",
        "Automated follow-up sequences convert inquiries into booked consultations",
        "Before/after gallery showcases your results and builds trust with new clients",
        "Membership and package landing pages drive recurring revenue",
        "Google-optimized pages for every treatment you offer drive organic traffic",
      ]}
      stats={[
        { value: "285%", label: "Avg. Booking Increase" },
        { value: "4.9★", label: "Google Rating" },
        { value: "24/7", label: "Consultation Capture" },
        { value: "HIPAA", label: "Compliant" },
      ]}
      caseStudy={{ title: "Radiance Med Spa", result: "Went from 12 to 47 consultations/month after launch", metric: "+290% Revenue in 60 Days" }}
      roiConfig={{
        label1: "Monthly Consultation Requests",
        label2: "Average Treatment Value ($)",
        label3: "Consultation-to-Client Rate (%)",
        default1: 25,
        default2: 800,
        default3: 55,
        max1: 200,
        max2: 5000,
      }}
    />
  );
}
