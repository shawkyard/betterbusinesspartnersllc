import IndustryPage from "@/components/IndustryPage";
export default function VeterinaryPage() {
  return (
    <IndustryPage
      name="Veterinary Clinics"
      tagline="Fill your exam rooms, reduce no-shows, and become the most trusted vet in your area."
      description="We build veterinary clinic websites that make it easy for pet owners to book appointments, request prescription refills, and get answers to their questions 24/7. Automated reminders bring patients back for wellness visits — without your staff making a single call."
      heroImage="https://images.unsplash.com/photo-1548199973-03cce0bbc87b?w=800&q=80"
      videoUrl=""
      accentColor="#16A34A"
      accentColorRgb="22,163,74"
      icon="🐾"
      verticals={[
        { name: "General Practice Veterinary", desc: "Wellness exam scheduling and new client acquisition" },
        { name: "Emergency & Urgent Care Vet", desc: "24/7 emergency inquiry capture and triage guidance" },
        { name: "Specialty Veterinary", desc: "Specialist referral intake and appointment scheduling" },
        { name: "Exotic & Avian Veterinary", desc: "Exotic pet care inquiry and specialist scheduling" },
        { name: "Mobile Veterinary Services", desc: "In-home vet visit scheduling and service area lead capture" },
        { name: "Veterinary Dentistry", desc: "Dental cleaning and oral surgery consultation booking" },
      ]}
      painPoints={[
        "Pet owners search for a vet online and choose whoever has the best website",
        "Phone calls for appointment booking and prescription refills overwhelm your staff",
        "Wellness visit reminders are sent manually — and most get missed",
        "No-shows leave exam rooms empty and revenue on the table",
        "New clients can't find you on Google when searching for a vet near them",
        "Your current website doesn't showcase your team, credentials, or patient stories",
      ]}
      solutions={[
        "Online appointment booking with species and service selection reduces phone volume",
        "AI chatbot handles appointment requests, prescription refills, and FAQs 24/7",
        "Automated wellness reminder sequences bring patients back without manual calls",
        "Team and credentials showcase builds trust with new pet owners",
        "Google-optimized pages for every service and species you treat",
        "Emergency and urgent care landing pages capture after-hours inquiries",
      ]}
      stats={[
        { value: "55%", label: "Fewer Phone Calls" },
        { value: "3.1x", label: "More New Clients" },
        { value: "24/7", label: "Online Booking" },
        { value: "48hr", label: "Site Live" },
      ]}
      caseStudy={{ title: "Paws & Claws Animal Hospital", result: "Reduced front-desk call volume by 52% and added 18 new clients/month", metric: "+$14K Monthly Revenue" }}
      roiConfig={{
        label1: "Monthly New Client Appointments",
        label2: "Average Client Annual Value ($)",
        label3: "New Client Retention Rate (%)",
        default1: 30,
        default2: 600,
        default3: 75,
        max1: 200,
        max2: 3000,
      }}
    />
  );
}
