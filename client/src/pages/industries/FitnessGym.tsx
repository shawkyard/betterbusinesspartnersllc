import IndustryPage from "@/components/IndustryPage";

export default function FitnessPage() {
  return (
    <IndustryPage
      name="Fitness & Gym"
      tagline="More memberships. More class bookings. Your gym website should be your best sales rep — working 24/7."
      description="We build gym and fitness studio websites with online membership signup, class booking, and lead generation that fills your facility. Every package includes automated trial conversion sequences and a custom ROI calculator showing the value of your membership plans."
      heroImage="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800&q=80"
      videoUrl=""
      accentColor="#EA580C"
      accentColorRgb="234,88,12"
      icon="💪"
      verticals={[
        { name: "Traditional Gyms & Fitness Centers", desc: "Membership sales and facility tour booking" },
        { name: "CrossFit & Functional Fitness", desc: "Trial class booking and community-focused content" },
        { name: "Yoga & Pilates Studios", desc: "Class scheduling, workshop booking, and membership plans" },
        { name: "Personal Training", desc: "1-on-1 session booking and transformation showcase" },
        { name: "Martial Arts & BJJ", desc: "Trial class booking and belt progression content" },
        { name: "Cycling & Boutique Studios", desc: "Class reservation and pack purchase pages" },
        { name: "Youth & Kids Fitness", desc: "Parent-focused content and program enrollment" },
      ]}
      painPoints={[
        "Free trial leads come in but don't convert to paid memberships without follow-up",
        "Your website doesn't have online membership signup — you're losing impulse buyers",
        "Class booking is done by phone or text — customers go to studios that make it easy",
        "Competitors with better websites are winning the Google searches in your area",
        "No automated follow-up means trial members disappear after their first visit",
        "Seasonal slowdowns (January rush, summer slump) aren't managed with targeted campaigns",
      ]}
      solutions={[
        "Online membership signup converts website visitors into paying members instantly",
        "Class booking widget lets members reserve spots 24/7 from any device",
        "Trial-to-membership automation sequence converts free trials at 3x the normal rate",
        "Local SEO pages for every fitness type and neighborhood drive organic traffic",
        "Seasonal campaign pages capitalize on New Year, summer, and back-to-school rushes",
        "ROI calculator shows prospects the cost per day vs. the value of their health investment",
      ]}
      stats={[
        { value: "185%", label: "More Trial Signups" },
        { value: "68%", label: "Trial-to-Member Rate" },
        { value: "4.8★", label: "Google Rating" },
        { value: "2.4x", label: "Class Bookings" },
      ]}
      caseStudy={{ title: "Iron Valley Fitness", result: "Converted 68% of free trials to paid memberships", metric: "+$14K/mo Recurring Revenue" }}
      roiConfig={{
        label1: "Monthly Trial Signups from Website",
        label2: "Monthly Membership Value ($)",
        label3: "Trial-to-Member Conversion Rate (%)",
        default1: 30,
        default2: 65,
        default3: 45,
        max1: 200,
        max2: 300,
      }}
    />
  );
}
