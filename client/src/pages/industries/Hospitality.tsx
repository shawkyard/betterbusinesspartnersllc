/**
 * Hospitality Industry Page — betterbusinesspartnersllc.com
 * Auto-generated from IndustryPage template
 */

import IndustryPage from "../../components/IndustryPage";

export default function HospitalityPage() {
  return (
    <IndustryPage
      name="Hospitality"
      tagline="Book Direct. Upsell More. Keep Guests Coming Back."
      description="AI agents that drive direct bookings, upsell room upgrades and amenities, and build guest loyalty — reducing OTA commissions and increasing revenue per guest."
      heroImage="/manus-storage/graphic-industry-hospitality_14217179.png"
      videoUrl="/manus-storage/video-industry-hospitality_ffa25806.mp4"
      accentColor="#d97706"
      accentColorRgb="217,119,6"
      icon="🏨"
      verticals={[
        { name: "Boutique Hotels", desc: "Direct booking and room upgrade upsell automation" },
        { name: "Vacation Rentals", desc: "Inquiry handling and booking management" },
        { name: "Bed & Breakfasts", desc: "Reservation booking and local experience upsell" },
        { name: "Resorts", desc: "Package upsell and activity booking automation" },
        { name: "Event Venues", desc: "Event inquiry qualification and proposal automation" },
        { name: "Restaurants in Hotels", desc: "Reservation management and in-room dining automation" },
      ]}
      painPoints={[
        "OTA commissions eat 15-25% of every booking",
        "Guests book through Booking.com instead of your website",
        "Upsell opportunities are missed because staff is too busy",
        "Guest feedback is collected too late to fix problems",
      ]}
      solutions={[
        "AI drives direct bookings with personalized offers and instant responses",
        "Room upgrade and amenity upsell sequences increase revenue per guest",
        "Post-stay review requests build your TripAdvisor and Google ratings",
        "Guest satisfaction check-ins during the stay catch problems before checkout",
      ]}
      stats={[
        { value: "+20%", label: "Direct Bookings" },
        { value: "$4,200", label: "OTA Commission Saved/Month" },
        { value: "+15%", label: "Revenue Per Guest" },
      ]}
    />
  );
}
