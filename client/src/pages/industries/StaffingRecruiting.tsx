import IndustryPage from "@/components/IndustryPage";
export default function StaffingRecruitingPage() {
  return (
    <IndustryPage
      name="Staffing & Recruiting"
      tagline="Place more candidates, win more employer contracts, and build a talent pipeline that never runs dry."
      description="We build staffing and recruiting agency websites that attract both job seekers and employers, capture leads on both sides of the marketplace, and automate the outreach that fills your pipeline. Your website should be your best recruiter."
      heroImage="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=800&q=80"
      videoUrl=""
      accentColor="#0F766E"
      accentColorRgb="15,118,110"
      icon="🤝"
      verticals={[
        { name: "IT & Technology Staffing", desc: "Tech talent placement and employer contract acquisition" },
        { name: "Healthcare Staffing", desc: "Nurse, allied health, and clinical staffing lead capture" },
        { name: "Industrial & Light Manufacturing", desc: "Warehouse, production, and skilled trades staffing funnels" },
        { name: "Administrative & Clerical", desc: "Office support and administrative placement lead generation" },
        { name: "Executive Search", desc: "C-suite and senior leadership retained search inquiry capture" },
        { name: "Contract & Temp Staffing", desc: "Flexible workforce and contract staffing employer leads" },
      ]}
      painPoints={[
        "You're competing for the same candidates as 50 other agencies — you need to stand out",
        "Employers don't know what makes your agency different from the rest",
        "Your candidate pipeline dries up between placements",
        "Job seekers can't easily apply or submit their resume through your current site",
        "No automated system to follow up with employers who request a proposal",
        "Your website doesn't showcase your placement success rates and specializations",
      ]}
      solutions={[
        "Dual-audience design attracts both job seekers and employers with clear pathways",
        "AI chatbot screens candidates and qualifies employer inquiries 24/7",
        "Job board integration showcases open positions and captures applicant resumes",
        "Employer ROI calculator shows the cost of a bad hire vs. using your agency",
        "Automated follow-up sequences nurture employer leads to signed contracts",
        "Google-optimized pages for every specialty and market you serve",
      ]}
      stats={[
        { value: "3.4x", label: "More Employer Leads" },
        { value: "2.7x", label: "More Candidate Submissions" },
        { value: "24/7", label: "Application Capture" },
        { value: "48hr", label: "Site Live" },
      ]}
      caseStudy={{ title: "Apex Talent Solutions", result: "Signed 6 new employer contracts and placed 22 candidates in 60 days", metric: "+$45K in Placement Fees" }}
      roiConfig={{
        label1: "Monthly Employer Inquiries",
        label2: "Average Placement Fee ($)",
        label3: "Inquiry-to-Contract Rate (%)",
        default1: 15,
        default2: 8000,
        default3: 20,
        max1: 100,
        max2: 50000,
      }}
    />
  );
}
