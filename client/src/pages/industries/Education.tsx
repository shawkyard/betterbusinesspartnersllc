/**
 * Education & Coaching Industry Page — betterbusinesspartnersllc.com
 * Auto-generated from IndustryPage template
 */

import IndustryPage from "../../components/IndustryPage";

export default function EducationPage() {
  return (
    <IndustryPage
      name="Education & Coaching"
      tagline="Enroll More Students. Reduce Dropout. Scale Your Programs."
      description="AI agents that handle enrollment inquiries, overcome objections, book discovery calls, and support students 24/7 — so you can focus on teaching, not sales."
      heroImage="/manus-storage/graphic-industry-education_761ca551.png"
      videoUrl="/manus-storage/video-industry-education_1ef99fd8.mp4"
      accentColor="#a855f7"
      accentColorRgb="168,85,247"
      icon="🎓"
      verticals={[
        { name: "Online Courses", desc: "Enrollment conversion and student support automation" },
        { name: "Coaching Programs", desc: "Discovery call booking and program qualification" },
        { name: "Tutoring Services", desc: "Student matching and session scheduling" },
        { name: "Trade Schools", desc: "Admissions inquiry handling and campus tour booking" },
        { name: "Corporate Training", desc: "B2B program sales and group enrollment" },
        { name: "Language Schools", desc: "Level assessment and class placement automation" },
      ]}
      painPoints={[
        "Interested prospects ask questions but never enroll because nobody follows up",
        "Price objections kill enrollments that could have been saved",
        "Students drop out silently with no early intervention",
        "Student support questions overwhelm your team",
      ]}
      solutions={[
        "AI handles enrollment inquiries and books discovery calls 24/7",
        "Objection-handling sequences address price and time concerns automatically",
        "Dropout prevention identifies at-risk students and triggers check-ins",
        "24/7 student support chatbot answers common course questions instantly",
      ]}
      stats={[
        { value: "2x", label: "Enrollment Rate" },
        { value: "40%", label: "Lower Dropout" },
        { value: "8+", label: "Enrollment Calls/Day" },
      ]}
    />
  );
}
