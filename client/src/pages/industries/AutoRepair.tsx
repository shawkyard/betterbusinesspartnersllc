import IndustryPage from "@/components/IndustryPage";
export default function AutoRepairPage() {
  return (
    <IndustryPage
      name="Auto Repair & Body Shops"
      tagline="Fill your bays, win more insurance jobs, and build a shop customers trust and return to."
      description="We build auto repair and body shop websites that capture service appointments 24/7, showcase your expertise, and include a custom ROI calculator. Automated follow-up sequences bring customers back for maintenance — turning one-time repairs into lifetime relationships."
      heroImage="https://images.unsplash.com/photo-1530046339160-ce3e530c7d2f?w=800&q=80"
      videoUrl=""
      accentColor="#B45309"
      accentColorRgb="180,83,9"
      icon="🔧"
      verticals={[
        { name: "General Auto Repair", desc: "Oil changes, brakes, and general maintenance appointment booking" },
        { name: "Auto Body & Collision", desc: "Collision repair estimates and insurance claim lead capture" },
        { name: "Transmission & Engine", desc: "Major repair inquiry and diagnostic appointment scheduling" },
        { name: "Tire & Wheel Services", desc: "Tire sales, installation, and alignment booking automation" },
        { name: "Auto Detailing", desc: "Detail package booking, upsell, and membership conversion" },
        { name: "Fleet & Commercial Vehicles", desc: "Fleet maintenance contract acquisition and service scheduling" },
      ]}
      painPoints={[
        "Customers search for a shop online and choose whoever has the best reviews and website",
        "Your bays sit empty on slow days because you have no proactive marketing system",
        "Customers forget about routine maintenance until something breaks — costing you revenue",
        "Competitors with better websites are winning the insurance and fleet contracts you want",
        "No online booking means customers call during rush hour and get a busy signal",
        "Your current website doesn't build the trust needed for customers to hand over their keys",
      ]}
      solutions={[
        "Online service scheduling with vehicle info capture fills your bays without phone calls",
        "AI chatbot answers service questions, provides estimates, and books appointments 24/7",
        "Automated maintenance reminder sequences bring customers back before they go elsewhere",
        "Collision and insurance claim landing pages capture body shop leads at the moment of need",
        "Google-optimized pages for every service and neighborhood you serve",
        "Review generation system builds your Google rating and drives organic traffic",
      ]}
      stats={[
        { value: "3.7x", label: "More Service Appointments" },
        { value: "55%", label: "More Repeat Customers" },
        { value: "24/7", label: "Online Booking" },
        { value: "48hr", label: "Site Live" },
      ]}
      caseStudy={{ title: "Precision Auto Works", result: "Increased monthly car count by 34% and added $16K in recurring maintenance revenue", metric: "+$16K Monthly Revenue" }}
      roiConfig={{
        label1: "Monthly Service Appointments",
        label2: "Average Repair Order Value ($)",
        label3: "Customer Return Rate (%)",
        default1: 60,
        default2: 450,
        default3: 40,
        max1: 300,
        max2: 5000,
      }}
    />
  );
}
