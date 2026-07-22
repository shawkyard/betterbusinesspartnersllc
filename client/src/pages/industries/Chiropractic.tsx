import IndustryPage from "@/components/IndustryPage";

export default function ChiropracticPage() {
  return (
    <IndustryPage
      name="Chiropractic"
      tagline="More new patients. More care plan acceptances. Your chiropractic clinic deserves a website that heals your lead pipeline."
      description="We build chiropractic clinic websites with 24/7 new patient booking, automated follow-up for care plan acceptances, and local SEO that puts you in front of people searching for pain relief in your area."
      heroImage="https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=800&q=80"
      videoUrl=""
      accentColor="#7C3AED"
      accentColorRgb="124,58,237"
      icon="🩺"
      verticals={[
        { name: "Back & Neck Pain", desc: "Pain relief pages targeting the most common search terms" },
        { name: "Auto Accident Injury", desc: "Personal injury and whiplash treatment landing pages" },
        { name: "Sports Chiropractic", desc: "Athletic performance and sports injury recovery" },
        { name: "Pediatric Chiropractic", desc: "Family-focused content for children's spinal health" },
        { name: "Prenatal Chiropractic", desc: "Pregnancy-specific care pages and booking" },
        { name: "Wellness & Maintenance", desc: "Recurring wellness plan enrollment and retention" },
        { name: "Neuropathy & Sciatica", desc: "Condition-specific pages that rank for pain-related searches" },
      ]}
      painPoints={[
        "New patients find you on Google but your website doesn't make it easy to book",
        "Care plan acceptance is low because patients don't understand the value",
        "Auto accident injury leads go to competitors with better landing pages",
        "No online booking means patients call during lunch when no one answers",
        "Your Google reviews are lower than newer clinics in your area",
        "No follow-up system means patients drop off their care plans early",
      ]}
      solutions={[
        "Online booking widget lets new patients schedule their first visit 24/7",
        "Care plan value calculator shows patients the ROI of completing their treatment",
        "Auto accident injury landing pages capture PI leads before they call an attorney",
        "Automated recall sequences bring lapsed patients back for wellness visits",
        "Review generation system builds your Google rating after every visit",
        "Local SEO pages for every condition you treat drive consistent organic traffic",
      ]}
      stats={[
        { value: "230%", label: "More New Patients" },
        { value: "4.9★", label: "Google Rating" },
        { value: "72%", label: "Care Plan Acceptance" },
        { value: "3x", label: "Patient Retention" },
      ]}
      caseStudy={{ title: "Align Chiropractic", result: "Added 22 new patients per month after launch", metric: "+$18K/mo Revenue Increase" }}
      roiConfig={{
        label1: "Monthly New Patients from Website",
        label2: "Average Care Plan Value ($)",
        label3: "New Patient-to-Care Plan Rate (%)",
        default1: 15,
        default2: 1800,
        default3: 55,
        max1: 80,
        max2: 8000,
      }}
    />
  );
}
