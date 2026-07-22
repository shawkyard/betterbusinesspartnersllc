/**
 * Nonprofits Industry Page — betterbusinesspartnersllc.com
 * Auto-generated from IndustryPage template
 */

import IndustryPage from "../../components/IndustryPage";

export default function NonprofitsPage() {
  return (
    <IndustryPage
      name="Nonprofits"
      tagline="Convert More Donors. Recruit More Volunteers. Maximize Your Impact."
      description="AI agents that convert website visitors to recurring donors, match volunteers to opportunities, and re-engage lapsed supporters — so your team can focus on the mission."
      heroImage="/manus-storage/graphic-industry-nonprofits_e64c35bf.png"
      videoUrl="/manus-storage/video-industry-nonprofits_c575f99d.mp4"
      accentColor="#ec4899"
      accentColorRgb="236,72,153"
      icon="❤️"
      verticals={[
        { name: "Human Services", desc: "Donor conversion and volunteer recruitment automation" },
        { name: "Faith Organizations", desc: "Giving campaigns and event registration automation" },
        { name: "Animal Welfare", desc: "Adoption inquiry and foster recruitment automation" },
        { name: "Education Nonprofits", desc: "Scholarship inquiry and donor stewardship" },
        { name: "Healthcare Nonprofits", desc: "Patient assistance program enrollment automation" },
        { name: "Environmental Orgs", desc: "Membership conversion and advocacy campaign automation" },
      ]}
      painPoints={[
        "One-time donors never give again because nobody follows up",
        "Volunteer recruitment is manual and time-consuming",
        "Lapsed donors are never re-engaged with personalized outreach",
        "Staff spends too much time on administrative tasks instead of mission work",
      ]}
      solutions={[
        "AI converts one-time donors to recurring monthly givers automatically",
        "Volunteer matching connects supporters to opportunities that fit their skills",
        "Lapsed donor re-engagement sequences with personalized impact stories",
        "Automated donor stewardship keeps supporters engaged year-round",
      ]}
      stats={[
        { value: "+85%", label: "Recurring Donors" },
        { value: "3x", label: "Volunteer Sign-Ups" },
        { value: "78%", label: "Donor Retention" },
      ]}
    />
  );
}
