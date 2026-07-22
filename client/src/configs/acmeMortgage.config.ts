/**
 * ACME Mortgage — DEMO customer config.
 * Local mortgage brokerage. Same template, very different industry.
 */
import type { CustomerSiteConfig } from "@shared/customerSiteConfig";

export const acmeMortgageConfig: CustomerSiteConfig = {
  slug: "acme-mortgage",
  businessName: "ACME Mortgage",
  vertical: "Independent Mortgage Brokerage · Sacramento",
  brand: {
    primary: "#0EA5E9",
    primaryDark: "#0369A1",
    darkSurface: "#0a1424",
  },
  hero: {
    eyebrow: "Audience-Specific Pages — Built For Every Borrower",
    headlineDark: "Your Borrowers Aren't All The Same.",
    headlineHighlight: "Your Mortgage Site Shouldn't Be Either.",
    subheadline:
      "First-time buyers, self-employed, VA, FHA, refi, investors, jumbo, doctor loans — every borrower has different fears and different paperwork. We built a page for each.",
    primaryCtaLabel: "Get Pre-Approved",
    primaryCtaTarget: "audit",
    secondaryCtaLabel: "See Loan Options",
    secondaryCtaTarget: "#audiences",
    trustLine: "Licensed in CA · NMLS #1234567 · Equal Housing Lender",
  },
  audiencesIntro: {
    eyebrow: "10 Borrowers. 10 Pages. One Smart Lender.",
    headline: "We don't talk to every borrower the same way. Because they aren't.",
    body:
      "Most mortgage sites lump everyone onto one rates page and hope you find what fits. We built dedicated guides for every type of borrower — so you see what you qualify for in plain English.",
  },
  showcases: [
    {
      industryName: "ACME Mortgage",
      industryTagline: "10 borrower-specific pages. 1 great lender.",
      beforeDomain: "yourlocalmortgage.com",
      beforeHeadline: "Welcome to ACME Mortgage",
      beforeBlurb:
        "We help you get a home loan. View today's rates, apply online, and contact us for questions.",
      audiences: [
        { slug: "first-time", name: "First-Time Homebuyers", tagline: "Down payment as low as 3%", pain: "Can I even afford this?", outcome: "Step-by-step guide + FTHB programs", icon: "🏠" },
        { slug: "self-employed", name: "Self-Employed / 1099", tagline: "Bank-statement loans", pain: "W-2 lenders ghost me", outcome: "12-mo bank-statement programs", icon: "💼" },
        { slug: "va", name: "VA / Veterans", tagline: "Zero down. Zero PMI.", pain: "VA paperwork is a maze", outcome: "VA-only specialist on staff", icon: "🎖️" },
        { slug: "fha", name: "FHA Borrowers", tagline: "Lower credit OK", pain: "580+ FICO programs", outcome: "Down to 580 FICO", icon: "✅" },
        { slug: "refi", name: "Refinance Shoppers", tagline: "Cash-out or rate/term", pain: "Is it worth refi'ing?", outcome: "Same-day break-even calc", icon: "🔄" },
        { slug: "investor", name: "Real Estate Investors", tagline: "DSCR loans, no income docs", pain: "Conventional caps", outcome: "DSCR + portfolio products", icon: "📈" },
        { slug: "jumbo", name: "Jumbo Loan Buyers", tagline: "Over $766k", pain: "Slow private banks", outcome: "Jumbo programs to $3M", icon: "💎" },
        { slug: "doctors", name: "Doctor / Dental Loans", tagline: "MD, DO, DDS programs", pain: "Med-school debt hurts ratios", outcome: "Doctor loans w/ no PMI", icon: "🩺" },
        { slug: "newbuild", name: "New-Construction Buyers", tagline: "One-time-close construction", pain: "Builder lender lock-in", outcome: "Independent construction-to-perm", icon: "🏗️" },
        { slug: "credit-rebuild", name: "Credit-Challenged Buyers", tagline: "Non-QM + score programs", pain: "Recent collections", outcome: "Down to 540 FICO non-QM", icon: "🛠️" },
      ],
    },
  ],
  philosophy: {
    eyebrow: "How We Run This Brokerage",
    headlineDark: "We Lend To",
    headlineHighlight: "Every Kind Of Borrower.",
    subheadline:
      "Same lender. Same closing team. Different person applying — different fears, different docs. We meet you where you are.",
    principles: [
      { title: "Plain English, Always", body: "No jargon. No 30-page PDFs. Just the loan that fits and the steps to close it.", icon: "FileText" },
      { title: "Locally Owned", body: "Independent brokerage. Sacramento natives. We don't answer to a corporate call center — we answer to you.", icon: "Users" },
      { title: "Match The Borrower To The Loan", body: "Self-employed? Veteran? Investor? We have a page — and a program — for each. We don't force you into the wrong loan.", icon: "Target" },
      { title: "30-Day Close Guarantee", body: "If we say 30 days, we close in 30 days. Or you pay nothing for our work.", icon: "Zap" },
    ],
  },
  founderStory: {
    eyebrow: "Our Story",
    headlineDark: "Why We Started",
    headlineHighlight: "ACME Mortgage.",
    leadParagraph:
      "After ten years inside one of the big retail lenders, our founder watched too many good borrowers get rejected for paperwork reasons that an independent broker would have solved in a phone call.",
    timeline: [
      { year: "2014", title: "Inside the big bank", body: "Founder spent a decade at a top-3 retail mortgage lender, learning every product — and every rejection reason." },
      { year: "2019", title: "Independent brokerage opens", body: "Branched out as an independent brokerage with access to 40+ wholesale lenders. More products. More approvals." },
      { year: "2022", title: "Specialist programs added", body: "Added VA, FHA, doctor, DSCR, and bank-statement specialists so we could actually serve the borrowers the big lenders kept ghosting." },
      { year: "2026", title: "Audience-specific guides", body: "Launched borrower-specific pages so every applicant lands on the loan, paperwork, and rate program that actually fits them." },
    ],
    closingParagraph:
      "We're not a call center. We're a brokerage built around the borrower in front of us — whichever borrower that is.",
  },
  stickyCta: {
    label: "Want to know what you qualify for?",
    sublabel: "Free pre-approval. 24-hour turnaround. No credit pull yet.",
    primaryCtaLabel: "Get Pre-Approved",
    primaryCtaTarget: "audit",
    secondaryCtaLabel: "Text Us",
    secondaryCtaTarget: "talk",
  },
  contact: {
    phone: "801-624-8688",
    email: "hello@acmemortgage.com",
    addressLine: "Sacramento, CA",
  },
};
