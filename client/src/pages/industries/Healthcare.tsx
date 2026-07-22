/**
 * Healthcare Industry Page — betterbusinesspartnersllc.com
 * Auto-generated from IndustryPage template
 */

import IndustryPage from "../../components/IndustryPage";

export default function HealthcarePage() {
  return (
    <IndustryPage
      name="Healthcare"
      tagline="Fill Your Schedule. Reduce No-Shows. Grow Your Practice."
      description="AI-powered appointment booking, patient reminders, and new patient acquisition — running 24/7 so your staff can focus on care, not phone calls."
      heroImage="/manus-storage/graphic-industry-healthcare_ae90a979.png"
      videoUrl="/manus-storage/video-industry-healthcare_d7d78b4e.mp4"
      accentColor="#10b981"
      accentColorRgb="16,185,129"
      icon="🏥"
      verticals={[
        { name: "Primary Care", desc: "New patient acquisition and appointment management" },
        { name: "Specialty Clinics", desc: "Referral management and specialist scheduling" },
        { name: "Mental Health", desc: "Sensitive intake flows and appointment reminders" },
        { name: "Physical Therapy", desc: "Treatment plan follow-up and re-engagement" },
        { name: "Urgent Care", desc: "Wait time updates and patient flow management" },
        { name: "Telehealth", desc: "Virtual appointment booking and patient onboarding" },
      ]}
      painPoints={[
        "Phone lines are overwhelmed — patients can't get through to book",
        "No-show rate is killing revenue and wasting staff time",
        "New patient acquisition relies entirely on word of mouth",
        "After-hours inquiries go unanswered until the next morning",
      ]}
      solutions={[
        "AI books appointments 24/7 directly from your website",
        "Automated reminders via text reduce no-shows by up to 40%",
        "New patient intake form captured and sent to your EHR automatically",
        "After-hours AI answers common questions and schedules callbacks",
      ]}
      stats={[
        { value: "40%", label: "Fewer No-Shows" },
        { value: "24/7", label: "Appointment Booking" },
        { value: "12+", label: "New Patients/Week" },
      ]}
    />
  );
}
