/**
 * Automotive Industry Page — betterbusinesspartnersllc.com
 * Auto-generated from IndustryPage template
 */

import IndustryPage from "../../components/IndustryPage";

export default function AutomotivePage() {
  return (
    <IndustryPage
      name="Automotive"
      tagline="Book More Test Drives. Sell More Cars. Service More Vehicles."
      description="AI agents that respond to buyer inquiries in seconds, book test drives, handle trade-in valuations, and automate service reminders — working 24/7 for your dealership."
      heroImage="/manus-storage/graphic-industry-automotive_942975aa.png"
      videoUrl="/manus-storage/video-industry-automotive_05139b26.mp4"
      accentColor="#ef4444"
      accentColorRgb="239,68,68"
      icon="🚗"
      verticals={[
        { name: "New Car Dealerships", desc: "Test drive booking and financing pre-qualification" },
        { name: "Used Car Dealers", desc: "Trade-in valuation and inventory inquiry handling" },
        { name: "Auto Service Centers", desc: "Service appointment booking and reminder automation" },
        { name: "Luxury Auto", desc: "High-touch lead nurturing for premium vehicle buyers" },
        { name: "RV & Powersports", desc: "Specialty vehicle inquiry and demo scheduling" },
        { name: "Auto Parts & Accessories", desc: "Parts inquiry and fitment guide automation" },
      ]}
      painPoints={[
        "Leads from AutoTrader and Cars.com go cold because nobody responds fast enough",
        "Service department is understaffed and appointment booking is a bottleneck",
        "After-hours inquiries from serious buyers go unanswered until morning",
        "Trade-in conversations require too much back-and-forth",
      ]}
      solutions={[
        "AI responds to every lead in under 60 seconds, 24/7",
        "Test drive and service appointments booked directly from your website",
        "Trade-in pre-qualification captures vehicle details automatically",
        "Service reminder sequences bring customers back for maintenance",
      ]}
      stats={[
        { value: "15+", label: "Test Drives/Week" },
        { value: "< 52s", label: "Lead Response Time" },
        { value: "30%", label: "More Service Bookings" },
      ]}
    />
  );
}
