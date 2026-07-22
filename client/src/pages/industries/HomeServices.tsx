/**
 * Home Services Industry Page — betterbusinesspartnersllc.com
 * Auto-generated from IndustryPage template
 */

import IndustryPage from "../../components/IndustryPage";

export default function HomeServicesPage() {
  return (
    <IndustryPage
      name="Home Services"
      tagline="Capture Every Lead. Book Every Job. Get More 5-Star Reviews."
      description="AI agents that capture leads 24/7, book service appointments, send reminders, and collect Google reviews — helping you grow your reputation while you're on the job."
      heroImage="/manus-storage/graphic-industry-homeservices_f02aa58f.png"
      videoUrl="/manus-storage/video-industry-homeservices_e5669236.mp4"
      accentColor="#22c55e"
      accentColorRgb="34,197,94"
      icon="🔧"
      verticals={[
        { name: "Plumbing", desc: "Emergency lead capture and appointment booking" },
        { name: "Electrical", desc: "Service inquiry handling and estimate scheduling" },
        { name: "Landscaping", desc: "Seasonal campaign automation and quote requests" },
        { name: "Cleaning Services", desc: "Recurring booking management and review collection" },
        { name: "Pest Control", desc: "Inspection scheduling and treatment follow-up" },
        { name: "Painting", desc: "Estimate booking and project follow-up automation" },
      ]}
      painPoints={[
        "Emergency calls come in at 2am and nobody answers",
        "Google reviews are inconsistent — hard to ask customers manually",
        "Seasonal slowdowns hurt cash flow with no marketing system",
        "Competitors rank higher on Google because they have more reviews",
      ]}
      solutions={[
        "AI captures emergency leads 24/7 and books appointments instantly",
        "Automated review requests after every job build your Google rating",
        "Seasonal campaigns fill your calendar during slow periods",
        "Job reminder sequences reduce no-shows and last-minute cancellations",
      ]}
      stats={[
        { value: "4.9★", label: "Average Google Rating" },
        { value: "24/7", label: "Emergency Lead Capture" },
        { value: "3x", label: "More Jobs Booked" },
      ]}
    />
  );
}
