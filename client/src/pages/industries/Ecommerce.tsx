/**
 * E-commerce Industry Page — betterbusinesspartnersllc.com
 * Auto-generated from IndustryPage template
 */

import IndustryPage from "../../components/IndustryPage";

export default function EcommercePage() {
  return (
    <IndustryPage
      name="E-commerce"
      tagline="Recover More Carts. Increase LTV. Build a Brand People Love."
      description="AI agents that recover abandoned carts, drive post-purchase upsells, build loyalty programs, and turn one-time buyers into lifetime customers — all on autopilot."
      heroImage="/manus-storage/graphic-industry-ecommerce_360f18b6.png"
      videoUrl="/manus-storage/video-industry-ecommerce_7d025d68.mp4"
      accentColor="#f43f5e"
      accentColorRgb="244,63,94"
      icon="🛒"
      verticals={[
        { name: "DTC Brands", desc: "Cart recovery, LTV optimization, and loyalty automation" },
        { name: "Subscription Boxes", desc: "Churn prevention and upsell automation" },
        { name: "Marketplace Sellers", desc: "Review generation and repeat buyer campaigns" },
        { name: "Dropshipping", desc: "Customer support automation and order tracking" },
        { name: "Wholesale/B2B Commerce", desc: "Reorder reminders and account management" },
        { name: "Digital Products", desc: "Upsell sequences and affiliate program automation" },
      ]}
      painPoints={[
        "70% of shoppers abandon their cart and never return",
        "First-time buyers never purchase again without a reason to come back",
        "Customer support is overwhelmed with order and shipping questions",
        "No system to identify and reward high-value customers",
      ]}
      solutions={[
        "Cart recovery sequences bring back 15-25% of abandoned shoppers",
        "Post-purchase upsell sequences increase average order value by 20-35%",
        "AI customer support handles order and shipping questions 24/7",
        "VIP loyalty program identifies and rewards high-value customers automatically",
      ]}
      stats={[
        { value: "$22K+", label: "Cart Recovery/Month" },
        { value: "+40%", label: "Customer LTV" },
        { value: "3x", label: "Repeat Purchase Rate" },
      ]}
    />
  );
}
