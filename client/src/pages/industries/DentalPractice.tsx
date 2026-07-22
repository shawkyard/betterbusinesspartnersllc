import IndustryPage from "@/components/IndustryPage";

export default function DentalPage() {
  return (
    <IndustryPage
      name="Dental"
      tagline="Fill your schedule. Cut no-shows. Grow your patient base without adding front desk staff."
      description="We build dental practice websites with 24/7 online booking, automated appointment reminders that slash no-shows, and new patient acquisition pages that rank on Google. Every package includes a custom ROI calculator showing the value of your treatment plans."
      heroImage="https://images.unsplash.com/photo-1606811841689-23dfddce3e95?w=800&q=80"
      videoUrl=""
      accentColor="#0284C7"
      accentColorRgb="2,132,199"
      icon="🦷"
      verticals={[
        { name: "General Dentistry", desc: "New patient acquisition and recall automation" },
        { name: "Cosmetic Dentistry", desc: "Smile makeover consultations and treatment follow-up" },
        { name: "Orthodontics & Invisalign", desc: "Consultation booking and treatment plan acceptance" },
        { name: "Dental Implants", desc: "Implant consultation pages with financing options" },
        { name: "Pediatric Dentistry", desc: "Family appointment management and recall reminders" },
        { name: "Emergency Dental", desc: "After-hours emergency capture and same-day booking" },
        { name: "Sedation Dentistry", desc: "Anxiety-focused content and sedation consultation booking" },
      ]}
      painPoints={[
        "No-shows cost your practice thousands in lost chair time every month",
        "Your front desk is overwhelmed with calls and can't focus on patients in the office",
        "Patients with unscheduled treatment plans fall through the cracks",
        "New patient acquisition relies entirely on referrals and word of mouth",
        "Your website doesn't rank for 'dentist near me' or 'dental implants [city]'",
        "No online booking means patients call during lunch when no one answers",
      ]}
      solutions={[
        "Online booking widget lets patients schedule 24/7 directly from your website",
        "Automated text and email reminders reduce no-shows by up to 60%",
        "Unscheduled treatment follow-up sequences bring patients back to complete care",
        "New patient landing pages with Google Ads integration fill your new patient pipeline",
        "Local SEO pages for every service you offer dominate organic search results",
        "ROI calculator shows patients the long-term value of implants vs. dentures",
      ]}
      stats={[
        { value: "60%", label: "Fewer No-Shows" },
        { value: "12+", label: "New Patients/Month" },
        { value: "4.9★", label: "Google Rating" },
        { value: "3x", label: "Treatment Acceptance" },
      ]}
      caseStudy={{ title: "Bright Smile Dental", result: "Reduced no-shows by 58% and added 14 new patients/month", metric: "+$22K/mo Production Increase" }}
      roiConfig={{
        label1: "Monthly New Patients from Website",
        label2: "Average Patient Lifetime Value ($)",
        label3: "Website Visitor-to-Patient Rate (%)",
        default1: 12,
        default2: 3200,
        default3: 4,
        max1: 80,
        max2: 15000,
      }}
    />
  );
}
