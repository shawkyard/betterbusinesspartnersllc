/**
 * Retail Industry Page — betterbusinesspartnersllc.com
 * Auto-generated from IndustryPage template
 */

import IndustryPage from "../../components/IndustryPage";

export default function RetailPage() {
  return (
    <IndustryPage
      name="Retail"
      tagline="Recover Abandoned Carts. Build Loyal Customers. Sell More."
      description="AI agents that recover abandoned carts, answer product questions, build loyalty programs, and bring customers back — turning one-time buyers into lifetime fans."
      heroImage="/manus-storage/graphic-industry-retail_ded8339a.png"
      videoUrl="/manus-storage/video-industry-retail_aa092f14.mp4"
      accentColor="#ec4899"
      accentColorRgb="236,72,153"
      icon="🛍️"
      verticals={[
        { name: "Boutique Retail", desc: "Personalized shopping assistance and loyalty automation" },
        { name: "Sporting Goods", desc: "Product recommendation and inventory inquiry handling" },
        { name: "Home Goods", desc: "Design consultation and upsell automation" },
        { name: "Fashion & Apparel", desc: "Sizing help and outfit recommendation automation" },
        { name: "Beauty & Cosmetics", desc: "Product matching and subscription upsell" },
        { name: "Electronics", desc: "Technical support and warranty upsell automation" },
      ]}
      painPoints={[
        "70% of shoppers abandon their cart and never come back",
        "Product questions go unanswered and customers buy from competitors",
        "One-time buyers never return without a reason to come back",
        "Inventory questions overwhelm customer service",
      ]}
      solutions={[
        "Cart recovery sequences bring back 15-25% of abandoned shoppers",
        "AI answers product questions instantly, 24/7",
        "Loyalty program automation turns one-time buyers into regulars",
        "Post-purchase sequences drive reviews and repeat purchases",
      ]}
      stats={[
        { value: "$15K+", label: "Cart Recovery/Month" },
        { value: "3x", label: "Repeat Purchase Rate" },
        { value: "40%", label: "Higher LTV" },
      ]}
    />
  );
}
