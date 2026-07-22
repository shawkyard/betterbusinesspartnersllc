import IndustryPage from "@/components/IndustryPage";

export default function AutoDealersPage() {
  return (
    <IndustryPage
      name="Auto Dealership"
      tagline="More test drives. More trade-ins. More financing apps. Your dealership website should close deals, not just show inventory."
      description="We build auto dealership websites with AI chat that qualifies buyers 24/7, trade-in value calculators, financing pre-qualification, and local SEO that puts your inventory in front of ready-to-buy shoppers in your market."
      heroImage="https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=800&q=80"
      videoUrl=""
      accentColor="#1D4ED8"
      accentColorRgb="29,78,216"
      icon="🚗"
      verticals={[
        { name: "New Car Sales", desc: "New inventory pages with payment calculators and test drive booking" },
        { name: "Used Car Sales", desc: "Pre-owned inventory with CarFax integration and value estimators" },
        { name: "Trade-In & Appraisal", desc: "Online trade-in value tool to capture seller leads" },
        { name: "Auto Financing", desc: "Online credit application and pre-qualification flow" },
        { name: "Service & Parts", desc: "Service appointment booking and parts order pages" },
        { name: "Fleet Sales", desc: "Business fleet inquiry and volume discount pages" },
        { name: "Buy Here Pay Here", desc: "In-house financing pages for credit-challenged buyers" },
      ]}
      painPoints={[
        "Shoppers browse your inventory online then buy from a competitor with a better website",
        "No trade-in calculator means you're missing seller leads who want to know their car's value",
        "Your website doesn't capture financing applications — you're losing buyers who need credit help",
        "Service department bookings are all by phone — customers go to the quick-lube instead",
        "No AI chat means after-hours inquiries go unanswered and buyers move on",
        "Your Google Business Profile is weak and you're not showing up in local searches",
      ]}
      solutions={[
        "AI chat qualifies buyers 24/7 and books test drives directly from your website",
        "Trade-in value calculator captures seller leads and brings them to your lot",
        "Online financing pre-qualification converts fence-sitters into committed buyers",
        "Service appointment booking widget fills your service bays without phone calls",
        "Inventory SEO pages for every make and model drive organic search traffic",
        "Google Business Profile optimization puts you at the top of local dealer searches",
      ]}
      stats={[
        { value: "245%", label: "More Test Drive Requests" },
        { value: "3.2x", label: "Trade-In Leads" },
        { value: "24/7", label: "Lead Capture" },
        { value: "58%", label: "More Service Bookings" },
      ]}
      caseStudy={{ title: "Summit Auto Group", result: "Increased test drive bookings by 180% in 60 days", metric: "+$340K in Additional Sales" }}
      roiConfig={{
        label1: "Monthly Website Leads",
        label2: "Average Vehicle Gross Profit ($)",
        label3: "Lead-to-Sale Rate (%)",
        default1: 40,
        default2: 3200,
        default3: 18,
        max1: 300,
        max2: 15000,
      }}
    />
  );
}
