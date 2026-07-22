import IndustryPage from "@/components/IndustryPage";
export default function PhysicalTherapyPage() {
  return (
    <IndustryPage
      name="Physical Therapy & Rehab"
      tagline="Reduce cancellations, fill your schedule, and help more patients recover faster."
      description="We build HIPAA-compliant physical therapy websites that capture new patient referrals, reduce no-shows with automated reminders, and showcase your outcomes. Your site works around the clock so your staff can focus on patient care."
      heroImage="https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&q=80"
      videoUrl=""
      accentColor="#0891B2"
      accentColorRgb="8,145,178"
      icon="🦴"
      hipaaCompliant={true}
      verticals={[
        { name: "Orthopedic Rehab", desc: "Post-surgical and sports injury rehabilitation lead capture" },
        { name: "Sports Physical Therapy", desc: "Athlete performance and injury recovery scheduling" },
        { name: "Pediatric PT", desc: "Child development and pediatric rehabilitation intake forms" },
        { name: "Neurological Rehab", desc: "Stroke, TBI, and neurological condition patient acquisition" },
        { name: "Occupational Therapy", desc: "OT intake and insurance verification automation" },
        { name: "Pelvic Floor Therapy", desc: "Discreet, HIPAA-compliant intake for pelvic health patients" },
      ]}
      painPoints={[
        "Physician referrals are your only source of new patients — you need more channels",
        "No-shows and cancellations leave your therapists with empty appointment slots",
        "Insurance verification and intake paperwork overwhelm your front desk",
        "Patients can't find you on Google when searching for PT near them",
        "You have no way to follow up with patients who don't schedule after their first inquiry",
        "HIPAA compliance is non-negotiable — generic website builders put you at risk",
      ]}
      solutions={[
        "HIPAA-compliant intake forms capture new patient information securely online",
        "AI chatbot answers insurance, availability, and treatment questions 24/7",
        "Automated appointment reminders slash no-show rates by up to 40%",
        "Outcome-focused content and testimonials build trust with prospective patients",
        "Google-optimized pages for each condition you treat drive organic referrals",
        "Physician referral portal makes it easy for doctors to send patients your way",
      ]}
      stats={[
        { value: "40%", label: "Fewer No-Shows" },
        { value: "3.2x", label: "More New Patients" },
        { value: "24/7", label: "Online Intake" },
        { value: "HIPAA", label: "Compliant" },
      ]}
      caseStudy={{ title: "Peak Performance PT", result: "Reduced no-shows by 38% and added 22 new patients/month", metric: "+$18K Monthly Revenue" }}
      roiConfig={{
        label1: "New Patients Per Month",
        label2: "Average Patient Value ($)",
        label3: "Retention Rate (%)",
        default1: 20,
        default2: 1200,
        default3: 70,
        max1: 100,
        max2: 8000,
      }}
    />
  );
}
