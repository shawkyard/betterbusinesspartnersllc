/**
 * Fitness & Gyms Industry Page — betterbusinesspartnersllc.com
 * Auto-generated from IndustryPage template
 */

import IndustryPage from "../../components/IndustryPage";

export default function FitnessPage() {
  return (
    <IndustryPage
      name="Fitness & Gyms"
      tagline="Convert More Trials. Retain More Members. Grow Your Revenue."
      description="AI agents that book free trials, convert members, prevent churn, and upsell personal training — running 24/7 so your staff can focus on coaching, not sales calls."
      heroImage="/manus-storage/graphic-industry-fitness_7411cceb.png"
      videoUrl="/manus-storage/video-industry-fitness_1ef4764b.mp4"
      accentColor="#84cc16"
      accentColorRgb="132,204,22"
      icon="💪"
      verticals={[
        { name: "Gyms & Fitness Centers", desc: "Membership sales and retention automation" },
        { name: "Personal Training Studios", desc: "Client acquisition and session booking" },
        { name: "Yoga & Pilates Studios", desc: "Class booking and membership conversion" },
        { name: "CrossFit Boxes", desc: "Intro class booking and community engagement" },
        { name: "Martial Arts Schools", desc: "Trial class booking and belt progression follow-up" },
        { name: "Online Fitness Coaching", desc: "Program enrollment and client check-in automation" },
      ]}
      painPoints={[
        "Free trial visitors never convert because nobody follows up",
        "Members cancel quietly with no warning or retention attempt",
        "Personal training upsells are inconsistent and depend on individual staff",
        "Seasonal slowdowns in January and September hurt revenue",
      ]}
      solutions={[
        "AI books free trials 24/7 and sends conversion follow-up sequences",
        "Churn prediction identifies at-risk members before they cancel",
        "Automated PT upsell sequences offer personal training to new members",
        "Re-engagement campaigns bring back lapsed members with targeted offers",
      ]}
      stats={[
        { value: "61%", label: "Trial Conversion Rate" },
        { value: "20%", label: "Lower Churn" },
        { value: "3x", label: "More PT Sign-Ups" },
      ]}
    />
  );
}
