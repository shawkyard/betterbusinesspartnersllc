import IndustryPage from "@/components/IndustryPage";
export default function MentalHealthPage() {
  return (
    <IndustryPage
      name="Mental Health & Counseling"
      tagline="Help more people find the care they need — with a website that's as compassionate as you are."
      description="We build HIPAA-compliant mental health websites that make it easy for clients to reach out, verify insurance, and schedule their first session. Sensitive, secure, and designed to reduce the friction between someone asking for help and getting it."
      heroImage="https://images.unsplash.com/photo-1573497620053-ea5300f94f21?w=800&q=80"
      videoUrl=""
      accentColor="#7C3AED"
      accentColorRgb="124,58,237"
      icon="🧠"
      hipaaCompliant={true}
      verticals={[
        { name: "Individual Therapy", desc: "Private practice intake, scheduling, and new client acquisition" },
        { name: "Couples & Family Counseling", desc: "Relationship counseling inquiry and scheduling automation" },
        { name: "Addiction & Recovery", desc: "Sensitive, HIPAA-compliant intake for substance abuse treatment" },
        { name: "Child & Adolescent Therapy", desc: "Parent-facing intake forms and school referral pipelines" },
        { name: "Group Practices", desc: "Multi-therapist scheduling, specialization matching, and intake" },
        { name: "Telehealth Counseling", desc: "Virtual session booking and insurance verification automation" },
      ]}
      painPoints={[
        "People in crisis can't find you online when they need help most",
        "Phone tag with potential clients means they find another therapist first",
        "Insurance verification and intake paperwork create barriers to care",
        "Your current website doesn't communicate warmth or build trust",
        "HIPAA violations from insecure contact forms put your license at risk",
        "You have no system to follow up with people who reach out but don't schedule",
      ]}
      solutions={[
        "HIPAA-compliant secure contact forms protect client privacy from day one",
        "Compassionate, trust-building design that speaks to people seeking help",
        "Online scheduling with insurance verification reduces front-desk burden",
        "Therapist profile pages highlight specializations to match clients with the right provider",
        "Automated follow-up sequences (non-clinical) nurture leads to first appointments",
        "Google-optimized pages for each specialty and condition you treat",
      ]}
      stats={[
        { value: "210%", label: "More New Clients" },
        { value: "HIPAA", label: "Compliant" },
        { value: "24/7", label: "Intake Available" },
        { value: "48hr", label: "Site Live" },
      ]}
      caseStudy={{ title: "Clarity Counseling Group", result: "Filled 3 new therapists' schedules within 45 days of launch", metric: "+$24K Monthly Revenue" }}
      roiConfig={{
        label1: "New Client Inquiries Per Month",
        label2: "Average Session Value ($)",
        label3: "Inquiry-to-Client Rate (%)",
        default1: 30,
        default2: 150,
        default3: 45,
        max1: 200,
        max2: 500,
      }}
    />
  );
}
