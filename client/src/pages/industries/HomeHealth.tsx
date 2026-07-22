import IndustryPage from "@/components/IndustryPage";
export default function HomeHealthPage() {
  return (
    <IndustryPage
      name="Home Health & Senior Care"
      tagline="Help families find trusted care for their loved ones — and fill your caregiver schedules."
      description="We build HIPAA-compliant home health and senior care websites that capture family inquiries 24/7, explain your services clearly, and build the trust families need before inviting a caregiver into their home. Your site works while your caregivers work."
      heroImage="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800&q=80"
      videoUrl=""
      accentColor="#059669"
      accentColorRgb="5,150,105"
      icon="🏠"
      hipaaCompliant={true}
      verticals={[
        { name: "Non-Medical Home Care", desc: "Companion care, ADL assistance, and personal care lead capture" },
        { name: "Skilled Home Health", desc: "Medicare/Medicaid-certified nursing and therapy referral intake" },
        { name: "Memory Care & Dementia", desc: "Specialized Alzheimer's and dementia care family inquiry forms" },
        { name: "Hospice & Palliative Care", desc: "Compassionate hospice inquiry and family support resources" },
        { name: "Pediatric Home Health", desc: "Medically complex child care and therapy intake automation" },
        { name: "Senior Living Placement", desc: "Assisted living and memory care placement referral funnels" },
      ]}
      painPoints={[
        "Families searching for care at 2am can't reach you — and they call your competitor instead",
        "Your website doesn't build the trust families need to invite a stranger into their home",
        "Caregiver recruitment and client acquisition both suffer from poor online presence",
        "Insurance and Medicaid billing questions overwhelm your intake team",
        "Referral sources like hospitals and discharge planners can't easily send you clients",
        "HIPAA compliance is mandatory — and most website builders don't meet the standard",
      ]}
      solutions={[
        "HIPAA-compliant inquiry forms capture family requests securely around the clock",
        "Trust-building design with caregiver profiles, certifications, and testimonials",
        "AI chatbot answers service, pricing, and availability questions instantly",
        "Referral partner portal makes it easy for hospitals and social workers to send clients",
        "Automated follow-up nurtures families from first inquiry to signed care agreement",
        "Google-optimized pages for every service and city you serve",
      ]}
      stats={[
        { value: "3.1x", label: "More Family Inquiries" },
        { value: "HIPAA", label: "Compliant" },
        { value: "24/7", label: "Inquiry Capture" },
        { value: "72hr", label: "Site Live" },
      ]}
      caseStudy={{ title: "Sunrise Home Care", result: "Grew from 18 to 51 active clients in 90 days after launch", metric: "+$31K Monthly Revenue" }}
      roiConfig={{
        label1: "Monthly Family Inquiries",
        label2: "Average Monthly Client Value ($)",
        label3: "Inquiry-to-Client Rate (%)",
        default1: 20,
        default2: 3500,
        default3: 35,
        max1: 100,
        max2: 10000,
      }}
    />
  );
}
