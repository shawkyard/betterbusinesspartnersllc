import IndustryPage from "@/components/IndustryPage";

export default function RestaurantsPage() {
  return (
    <IndustryPage
      name="Restaurant"
      tagline="More reservations. More online orders. More repeat customers. Your restaurant website should fill tables, not just look good."
      description="We build restaurant websites with online ordering, reservation booking, and local SEO that puts you at the top of 'restaurants near me' searches. Every package includes automated review requests that build your Google and Yelp ratings."
      heroImage="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&q=80"
      videoUrl=""
      accentColor="#DC2626"
      accentColorRgb="220,38,38"
      icon="🍽️"
      verticals={[
        { name: "Dine-In Restaurants", desc: "Reservation booking and waitlist management integration" },
        { name: "Online Ordering & Delivery", desc: "Commission-free online ordering to keep more of your revenue" },
        { name: "Catering Services", desc: "Catering inquiry forms and event booking pages" },
        { name: "Food Trucks", desc: "Location schedule pages and pre-order capabilities" },
        { name: "Bars & Nightlife", desc: "Event pages, bottle service booking, and VIP reservations" },
        { name: "Fast Casual & QSR", desc: "Mobile-optimized menus and loyalty program integration" },
        { name: "Private Dining & Events", desc: "Private event inquiry and deposit collection pages" },
      ]}
      painPoints={[
        "Third-party delivery apps (DoorDash, Uber Eats) take 30% of every order",
        "Your website doesn't show up when people search 'restaurants near me'",
        "No online reservation system means you're losing tables to OpenTable competitors",
        "Your Google and Yelp reviews are lower than they should be",
        "No email list means you can't reach customers when you have specials or slow nights",
        "Catering leads come in sporadically because you have no dedicated catering page",
      ]}
      solutions={[
        "Commission-free online ordering keeps 100% of your delivery revenue",
        "Reservation booking widget integrates with OpenTable, Resy, or your own system",
        "Local SEO optimization puts you at the top of 'restaurants near me' searches",
        "Automated review requests after every visit build your Google and Yelp ratings",
        "Email capture and SMS marketing keep customers coming back on slow nights",
        "Catering landing page with inquiry form captures event leads year-round",
      ]}
      stats={[
        { value: "35%", label: "More Online Orders" },
        { value: "4.7★", label: "Google Rating" },
        { value: "2x", label: "Reservation Rate" },
        { value: "0%", label: "Commission on Orders" },
      ]}
      caseStudy={{ title: "Mesa Grille Ogden", result: "Moved 40% of orders to commission-free website", metric: "+$3,200/mo Saved on Fees" }}
      roiConfig={{
        label1: "Monthly Online Orders from Website",
        label2: "Average Order Value ($)",
        label3: "Repeat Customer Rate (%)",
        default1: 150,
        default2: 45,
        default3: 35,
        max1: 1000,
        max2: 200,
      }}
    />
  );
}
