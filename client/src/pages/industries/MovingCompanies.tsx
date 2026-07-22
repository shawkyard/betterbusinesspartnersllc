import IndustryPage from "@/components/IndustryPage";
export default function MovingCompaniesPage() {
  return (
    <IndustryPage
      name="Moving Companies"
      tagline="Fill your trucks, win more jobs, and build a moving company that books itself."
      description="We build moving company websites that capture local and long-distance move leads 24/7, include an instant quote calculator, and automate follow-up so no inquiry goes cold. Your website should be booking jobs while your crews are on the road."
      heroImage="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80"
      videoUrl=""
      accentColor="#F59E0B"
      accentColorRgb="245,158,11"
      icon="🚚"
      verticals={[
        { name: "Local Residential Moving", desc: "Local move lead capture, instant quotes, and booking automation" },
        { name: "Long-Distance Moving", desc: "Interstate and cross-country move inquiry and quote funnels" },
        { name: "Commercial & Office Moving", desc: "Business relocation and office move contract acquisition" },
        { name: "Packing & Unpacking Services", desc: "Full-service packing upsell and add-on service booking" },
        { name: "Storage Solutions", desc: "Short and long-term storage inquiry and rental conversion" },
        { name: "Specialty Moving", desc: "Piano, art, antique, and specialty item moving lead capture" },
      ]}
      painPoints={[
        "You're competing against national brands with bigger ad budgets on Google",
        "Prospects get 5 quotes and go with whoever responds fastest — you're not first",
        "Seasonal peaks leave you scrambling while slow months kill cash flow",
        "No instant quote tool means prospects leave your site to get a price elsewhere",
        "Negative reviews from one bad move can tank your Google ranking",
        "Your current website doesn't build the trust needed for people to hand over their belongings",
      ]}
      solutions={[
        "Instant move quote calculator gives prospects a price estimate before they leave your site",
        "AI chatbot captures leads, answers questions, and books estimates 24/7",
        "Automated follow-up responds to inquiries within 60 seconds — before competitors",
        "Trust-building design with team photos, credentials, insurance info, and reviews",
        "Google-optimized pages for every city and move type you service",
        "Review generation system builds your Google rating and drives organic leads",
      ]}
      stats={[
        { value: "4.3x", label: "More Quote Requests" },
        { value: "60sec", label: "Lead Response Time" },
        { value: "24/7", label: "Instant Quote Available" },
        { value: "48hr", label: "Site Live" },
      ]}
      caseStudy={{ title: "Summit Moving & Storage", result: "Went from 12 to 41 booked jobs per month after launch", metric: "+$32K Monthly Revenue" }}
      roiConfig={{
        label1: "Monthly Move Inquiries",
        label2: "Average Move Job Value ($)",
        label3: "Inquiry-to-Booking Rate (%)",
        default1: 30,
        default2: 1800,
        default3: 30,
        max1: 200,
        max2: 10000,
      }}
    />
  );
}
