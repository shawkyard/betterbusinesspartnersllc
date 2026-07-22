/**
 * Maurice Burgers — DEMO customer site config.
 * Single-location smash burger restaurant. Same template, different industry.
 */
import type { CustomerSiteConfig } from "@shared/customerSiteConfig";

export const mauriceBurgersConfig: CustomerSiteConfig = {
  slug: "maurice-burgers",
  businessName: "Maurice Burgers",
  vertical: "Smash Burger Restaurant · Sacramento",
  brand: {
    primary: "#DC2626",
    primaryDark: "#991B1B",
    darkSurface: "#0a0a14",
  },
  hero: {
    eyebrow: "Audience-Specific Pages — Built For Hungry Locals",
    headlineDark: "Your Customers Aren't All The Same.",
    headlineHighlight: "Your Menu Page Shouldn't Be Either.",
    subheadline:
      "Lunch crowd, late-night drivers, families, vegan friends, party catering, fight-night fans — every type of customer needs their own page that speaks their language.",
    primaryCtaLabel: "Order Online",
    primaryCtaTarget: "audit",
    secondaryCtaLabel: "See Who We Feed",
    secondaryCtaTarget: "#audiences",
    trustLine: "Family-owned · Sacramento · Open Tue–Sun 11am–10pm",
  },
  audiencesIntro: {
    eyebrow: "10 Audiences. 10 Pages. One Killer Menu.",
    headline: "We don't just feed everyone. We feed each crowd what they came for.",
    body:
      "Most restaurant sites have one menu page and hope you figure out which item is for you. We built dedicated pages for every type of customer that walks through our doors — so you find what you want, fast.",
  },
  showcases: [
    {
      industryName: "Maurice Burgers",
      industryTagline: "10 audience pages. 1 great burger.",
      beforeDomain: "yourlocalburger.com",
      beforeHeadline: "Welcome to Maurice Burgers",
      beforeBlurb:
        "We serve the best burgers in Sacramento. View our menu, find our location, and order online.",
      audiences: [
        { slug: "lunch-crowd", name: "Office Lunch Crowd", tagline: "Fast, hot, in & out", pain: "30 min lunch", outcome: "Order ahead, skip line", icon: "💼" },
        { slug: "late-night", name: "Late-Night Drivers", tagline: "Open till 10pm Fri/Sat", pain: "Closed restaurants", outcome: "Hot food after 9pm", icon: "🌙" },
        { slug: "families", name: "Families With Kids", tagline: "Kids eat half-price Tuesday", pain: "Picky eaters", outcome: "Kids menu + booster seats", icon: "👨‍👩‍👧" },
        { slug: "fight-night", name: "Fight-Night Fans", tagline: "PPV nights — group catering", pain: "Cooking for 12", outcome: "Pre-order party packs", icon: "🥊" },
        { slug: "vegan-friends", name: "Vegan & Veggie Friends", tagline: "Real plant patties — not fake", pain: "Sad veggie options", outcome: "Beyond Smash + plant cheese", icon: "🌱" },
        { slug: "catering", name: "Office Catering", tagline: "Burger bar at your office", pain: "Boring sandwich trays", outcome: "On-site setup, sliders for 50", icon: "🍔" },
        { slug: "first-timer", name: "First-Time Visitors", tagline: "What to order if you're new", pain: "Menu paralysis", outcome: "5 must-try classics", icon: "🆕" },
        { slug: "athletes", name: "Athletes & Gym Crowd", tagline: "Double-protein bowls + lean smash", pain: "Macros vs flavor", outcome: "Lean menu, full flavor", icon: "💪" },
        { slug: "birthday", name: "Birthday Parties", tagline: "Kids love smash patties", pain: "Pizza-place burnout", outcome: "Birthday burger party packs", icon: "🎂" },
        { slug: "uber-doordash", name: "Delivery Customers", tagline: "Burgers built for the bag", pain: "Soggy on arrival", outcome: "Delivery-only paper-wrap recipe", icon: "🛵" },
      ],
    },
  ],
  philosophy: {
    eyebrow: "How We Run This Place",
    headlineDark: "We Cook For",
    headlineHighlight: "Every Kind Of Hungry.",
    subheadline:
      "Same kitchen. Same beef. Different person ordering — different reason. We meet you where you are.",
    principles: [
      { title: "Hand-Smashed, Always", body: "Every patty is hand-smashed on the flat-top in front of you. No frozen pucks. No shortcuts.", icon: "Zap" },
      { title: "Locals First", body: "We know Sacramento. We hire locally. We source locally. We give back to the schools that give to us.", icon: "Users" },
      { title: "Made To Match Your Day", body: "Lunch in 8 minutes? Catering for 50? Late-night solo run? We match how you're showing up.", icon: "Target" },
      { title: "No Sad Menu", body: "Every menu choice — vegan, gluten-free, kid-friendly, athletic — gets a real option. Not an afterthought.", icon: "Layers" },
    ],
  },
  founderStory: {
    eyebrow: "Our Story",
    headlineDark: "How One Burger Joint Became",
    headlineHighlight: "Sacramento's Smash Spot.",
    leadParagraph:
      "Maurice opened his first flat-top in 2018 with a single rule: no frozen patties, no exceptions. Six years later, the rule still stands.",
    timeline: [
      { year: "2018", title: "First location opens", body: "Maurice and his brother open the doors with one cook, one register, and one rule: hand-smashed only." },
      { year: "2020", title: "Late-night menu launches", body: "Pandemic hit. We pivoted to late-night curbside and built our delivery-only paper-wrap recipe." },
      { year: "2023", title: "Office catering takes off", body: "Local employers started ordering Friday lunch packs. We built a slider menu just for catering." },
      { year: "2026", title: "Audience-specific menus", body: "We launched dedicated menu pages for every kind of customer — because not everyone walks in for the same reason." },
    ],
    closingParagraph:
      "Same beef. Same flat-top. Same family running the place. Just a smarter way to feed everyone who walks through the door.",
  },
  stickyCta: {
    label: "Hungry? Order in 60 seconds.",
    sublabel: "Pickup, delivery, or catering. We'll have it ready.",
    primaryCtaLabel: "Order Now",
    primaryCtaTarget: "audit",
    secondaryCtaLabel: "Text Us",
    secondaryCtaTarget: "talk",
  },
  contact: {
    phone: "801-624-8688",
    email: "hello@mauriceburgers.com",
    addressLine: "Sacramento, CA",
  },
};
