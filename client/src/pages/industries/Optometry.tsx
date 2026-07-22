import IndustryPage from "@/components/IndustryPage";
export default function OptometryPage() {
  return (
    <IndustryPage
      name="Optometry & Vision Care"
      tagline="Fill your exam schedule, sell more eyewear, and keep patients coming back year after year."
      description="We build HIPAA-compliant optometry websites that make it effortless for patients to book exams, browse eyewear, and verify insurance online. Automated recall reminders bring patients back annually — without your staff lifting a finger."
      heroImage="https://images.unsplash.com/photo-1559757175-0eb30cd8c063?w=800&q=80"
      videoUrl=""
      accentColor="#0284C7"
      accentColorRgb="2,132,199"
      icon="👁️"
      hipaaCompliant={true}
      verticals={[
        { name: "General Optometry", desc: "Comprehensive eye exam scheduling and new patient acquisition" },
        { name: "Contact Lens Fittings", desc: "Contact lens consultation and online reorder automation" },
        { name: "Pediatric Eye Care", desc: "Children's vision screening and parent-facing scheduling" },
        { name: "Low Vision Rehabilitation", desc: "Specialized low vision care referral and intake" },
        { name: "Optical Retail", desc: "Eyewear showcase, virtual try-on, and online frame sales" },
        { name: "LASIK Co-Management", desc: "Surgical co-management referral and post-op scheduling" },
      ]}
      painPoints={[
        "Patients forget their annual exam — and go to a competitor when they remember",
        "Your optical retail revenue suffers because patients buy glasses online instead",
        "Insurance verification calls tie up your front desk all day",
        "New patients can't find you on Google when searching for an eye doctor near them",
        "No-shows leave exam chairs empty and revenue on the table",
        "Patient health data must be handled with HIPAA-compliant security",
      ]}
      solutions={[
        "HIPAA-compliant online scheduling with insurance verification reduces front-desk calls",
        "Automated annual recall reminders bring patients back without manual follow-up",
        "Eyewear showcase with virtual try-on increases optical retail revenue",
        "AI chatbot handles insurance, availability, and product questions 24/7",
        "Google-optimized pages for every service and location drive new patient traffic",
        "Patient portal integration for prescription access and contact lens reorders",
      ]}
      stats={[
        { value: "45%", label: "More Exam Bookings" },
        { value: "HIPAA", label: "Compliant" },
        { value: "24/7", label: "Online Scheduling" },
        { value: "2.8x", label: "Optical Revenue" },
      ]}
      caseStudy={{ title: "Clear Vision Eye Care", result: "Increased annual exam bookings by 43% and optical sales by 31%", metric: "+$22K Monthly Revenue" }}
      roiConfig={{
        label1: "Monthly Exam Appointments",
        label2: "Average Patient Value ($)",
        label3: "Annual Recall Rate (%)",
        default1: 80,
        default2: 350,
        default3: 60,
        max1: 400,
        max2: 1500,
      }}
    />
  );
}
