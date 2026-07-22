/**
 * Restaurants Industry Page — betterbusinesspartnersllc.com
 * Auto-generated from IndustryPage template
 */

import IndustryPage from "../../components/IndustryPage";

export default function RestaurantsPage() {
  return (
    <IndustryPage
      name="Restaurants"
      tagline="Fill Every Table. Build Loyal Regulars. Never Miss a Reservation."
      description="AI agents that take reservations 24/7, answer menu questions, send loyalty offers to slow nights, and collect reviews — so you focus on the food, not the phone."
      heroImage="/manus-storage/graphic-industry-restaurants_e8719f6c.png"
      videoUrl="/manus-storage/video-industry-restaurants_662ecf0b.mp4"
      accentColor="#f59e0b"
      accentColorRgb="245,158,11"
      icon="🍽️"
      verticals={[
        { name: "Fine Dining", desc: "Reservation management and special occasion upsell" },
        { name: "Casual Dining", desc: "Waitlist management and loyalty program automation" },
        { name: "Fast Casual", desc: "Online ordering support and review generation" },
        { name: "Bars & Nightlife", desc: "Event promotion and reservation booking" },
        { name: "Catering", desc: "Event inquiry qualification and proposal automation" },
        { name: "Food Trucks", desc: "Location updates and pre-order management" },
      ]}
      painPoints={[
        "Phone rings constantly during service — staff can't answer every call",
        "Slow Tuesday and Wednesday nights are killing profitability",
        "No system to collect reviews or bring customers back",
        "Reservations are lost when the restaurant is closed",
      ]}
      solutions={[
        "AI takes reservations 24/7 — even when you're closed",
        "Loyalty campaigns fill slow nights with targeted offers",
        "Automated review requests sent after every visit",
        "Menu questions answered instantly so staff can focus on service",
      ]}
      stats={[
        { value: "47+", label: "Reservations/Week" },
        { value: "4.9★", label: "Average Google Rating" },
        { value: "25%", label: "More Repeat Visits" },
      ]}
    />
  );
}
