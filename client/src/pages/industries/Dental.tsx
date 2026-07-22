/**
 * Dental Industry Page — betterbusinesspartnersllc.com
 * Auto-generated from IndustryPage template
 */

import IndustryPage from "../../components/IndustryPage";

export default function DentalPage() {
  return (
    <IndustryPage
      name="Dental"
      tagline="Fill Your Schedule. Slash No-Shows. Grow Your Patient Base."
      description="AI-powered appointment booking, automated reminders, and new patient acquisition — running 24/7 so your front desk can focus on the patients in your office."
      heroImage="/manus-storage/graphic-industry-dental_0275ae22.png"
      videoUrl="/manus-storage/video-industry-dental_00ca32bf.mp4"
      accentColor="#06b6d4"
      accentColorRgb="6,182,212"
      icon="🦷"
      verticals={[
        { name: "General Dentistry", desc: "New patient acquisition and recall automation" },
        { name: "Cosmetic Dentistry", desc: "Smile consultation booking and treatment follow-up" },
        { name: "Orthodontics", desc: "Consultation scheduling and treatment plan follow-up" },
        { name: "Pediatric Dentistry", desc: "Family appointment management and recall reminders" },
        { name: "Oral Surgery", desc: "Referral management and post-op follow-up" },
        { name: "Periodontics", desc: "Maintenance scheduling and treatment acceptance follow-up" },
      ]}
      painPoints={[
        "No-shows cost thousands in lost revenue every month",
        "Front desk is overwhelmed with phone calls and can't focus on patients",
        "Patients with unscheduled treatment plans fall through the cracks",
        "New patient acquisition relies entirely on referrals",
      ]}
      solutions={[
        "AI books appointments 24/7 directly from your website",
        "Automated reminders via text reduce no-shows by up to 60%",
        "Unscheduled treatment follow-up sequences bring patients back",
        "New patient intake captured and sent to your practice management software",
      ]}
      stats={[
        { value: "3.8%", label: "No-Show Rate" },
        { value: "12+", label: "New Patients/Week" },
        { value: "4.9★", label: "Google Rating" },
      ]}
    />
  );
}
