import IndustryPage from "@/components/IndustryPage";

export default function SolarPage() {
  return (
    <IndustryPage
      name="Solar"
      tagline="Every homeowner searching for solar is a $25,000 opportunity. Make sure they find you first."
      description="We build solar company websites with custom savings calculators that show homeowners their exact ROI, automated lead qualification, and local SEO that puts you in front of buyers who are ready to go solar now."
      heroImage="https://images.unsplash.com/photo-1509391366360-2e959784a276?w=800&q=80"
      videoUrl=""
      accentColor="#F97316"
      accentColorRgb="249,115,22"
      icon="☀️"
      verticals={[
        { name: "Residential Solar", desc: "Rooftop solar panel systems for homeowners" },
        { name: "Battery Storage & Backup", desc: "Tesla Powerwall and battery backup system sales" },
        { name: "Commercial Solar", desc: "Rooftop and ground-mount systems for businesses" },
        { name: "Solar + EV Charging", desc: "Bundled solar and EV charger installation packages" },
        { name: "Community Solar", desc: "Subscription solar programs for renters and non-ideal roofs" },
        { name: "Solar Financing", desc: "Zero-down solar with loan and lease options" },
        { name: "Solar Maintenance", desc: "Panel cleaning, monitoring, and repair services" },
      ]}
      painPoints={[
        "Homeowners get 5 solar quotes — whoever has the best website and fastest follow-up wins",
        "Your website doesn't show a savings calculator so leads don't know what to expect",
        "Lead quality is low — tire-kickers waste your sales team's time",
        "Competitors are dominating Google with better local SEO",
        "No automated follow-up means warm leads go cold before your sales team calls",
        "The 30% federal tax credit is a huge selling point but your site doesn't explain it",
      ]}
      solutions={[
        "Custom solar savings calculator shows exact monthly savings and payback period",
        "Lead qualification quiz filters serious buyers from tire-kickers automatically",
        "Instant follow-up automation contacts leads within 60 seconds of form submission",
        "Local SEO pages for every city you serve dominate organic search results",
        "Federal tax credit and incentive pages educate buyers and accelerate decisions",
        "CRM integration ensures every lead is tracked from first click to signed contract",
      ]}
      stats={[
        { value: "420%", label: "More Qualified Leads" },
        { value: "$28K", label: "Avg. System Value" },
        { value: "< 60s", label: "Lead Response Time" },
        { value: "38%", label: "Higher Close Rate" },
      ]}
      caseStudy={{ title: "Sunridge Solar", result: "Went from 6 to 31 qualified leads/month", metric: "+$620K Pipeline in 90 Days" }}
      roiConfig={{
        label1: "Monthly Solar Leads from Website",
        label2: "Average System Value ($)",
        label3: "Lead-to-Close Rate (%)",
        default1: 15,
        default2: 28000,
        default3: 25,
        max1: 100,
        max2: 80000,
      }}
    />
  );
}
