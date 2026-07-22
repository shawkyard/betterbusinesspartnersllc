/**
 * ─── Case Study Config ────────────────────────────────────────────────────────
 *
 * HOW TO ADD A NEW CLIENT:
 * 1. Copy the GPS365 object below as a template.
 * 2. Fill in: id, clientName, industry, beforeCount, afterCount.
 * 3. Add each page to the `pages` array:
 *    - For pages that existed BEFORE: set beforeUrl to the screenshot path.
 *    - For brand-new pages (didn't exist before): set isNetNew: true, beforeUrl: null.
 *    - afterUrl: the screenshot (or live-site URL) of the new page.
 * 4. Add the client's "Why It Works" bullets to `whyItWorks`.
 * 5. Save the file — the Before & After section updates automatically.
 *
 * SCREENSHOT PATHS:
 * - Upload screenshots via: manus-upload-file --webdev path/to/screenshot.webp
 * - Use the returned path like: '/manus-storage/your-file-name_abc12345.webp'
 *
 * ICON OPTIONS for whatChanged / whyItWorks:
 *   'target'   → Target/Audience icon
 *   'pain'     → Pain Points (Zap)
 *   'diamond'  → Value Proposition (ShieldCheck)
 *   'star'     → Proof/Testimonials
 *   'chart'    → ROI/Results (BarChart3)
 *   'cta'      → CTA/Contact (ArrowRight)
 *   'bot'      → Chatbot (MessageSquare)
 *   'acq'      → Acquisition (TrendingUp)
 *   'conv'     → Conversion (Users)
 *   'ret'      → Retention (Heart)
 *   'missed'   → Missed Opportunity (AlertCircle) — use for isNetNew pages
 * ─────────────────────────────────────────────────────────────────────────────
 */

export interface WhatChangedItem {
  icon: string;
  title: string;
  desc: string;
}

export interface PagePair {
  id: string;
  label: string;
  beforeUrl: string | null;
  afterUrl: string | null;
  isNetNew?: boolean;
  whatChanged: WhatChangedItem[];
}

export interface WhyItem {
  icon: string;
  title: string;
  desc: string;
}

export interface CaseStudy {
  id: string;
  clientName: string;
  industry: string;
  /** How many pages the old site had */
  beforeCount: number;
  /** How many pages the new site has */
  afterCount: number;
  pages: PagePair[];
  whyItWorks: WhyItem[];
}

// ─────────────────────────────────────────────────────────────────────────────
// ALL CASE STUDIES — add new clients here
// ─────────────────────────────────────────────────────────────────────────────
export const CASE_STUDIES: CaseStudy[] = [
  // ── CLIENT 1: GPS 365 ───────────────────────────────────────────────────────
  {
    id: 'gps365',
    clientName: 'GPS 365',
    industry: 'Fleet / GPS Tracking',
    beforeCount: 5,
    afterCount: 27,
    whyItWorks: [
      { icon: 'target', title: 'Target Audience', desc: "Speak directly to each audience's unique goals and challenges." },
      { icon: 'pain', title: 'Pain Points', desc: 'Address specific problems that keep them up at night.' },
      { icon: 'diamond', title: 'Value Proposition', desc: 'Clearly communicate how we solve problems better.' },
      { icon: 'star', title: 'Proof / Testimonials', desc: 'Build trust with real results and client success stories.' },
      { icon: 'chart', title: 'ROI / Results', desc: 'Show measurable outcomes that impact their bottom line.' },
      { icon: 'cta', title: 'CTA / Contact Form', desc: 'Make it easy for visitors to take the next step.' },
      { icon: 'bot', title: 'Chatbot', desc: 'Engage visitors 24/7 and answer questions instantly.' },
      { icon: 'acq', title: 'Acquisition', desc: 'Attract qualified traffic with targeted, relevant content.' },
      { icon: 'conv', title: 'Conversion', desc: 'Turn visitors into leads and paying customers.' },
      { icon: 'ret', title: 'Retention', desc: 'Delight users and keep them coming back.' },
    ],
    pages: [
      // ── Original 5 pages (BEFORE screenshots exist) ──────────────────────
      {
        id: 'homepage',
        label: 'Homepage',
        beforeUrl: '/manus-storage/gps365-fullpage-user_c204d880.webp',
        afterUrl: '/manus-storage/gps365-after-homepage-new_2c9ea555.webp',
        whatChanged: [
          { icon: 'target', title: 'Clear Audience Targeting', desc: 'Speaks directly to fleet and operations managers.' },
          { icon: 'pain', title: 'Specific Pain Points', desc: 'Highlights real challenges like costs, safety, and productivity.' },
          { icon: 'diamond', title: 'Tailored Value Proposition', desc: 'Outcome-driven messaging focused on results.' },
          { icon: 'star', title: 'Stronger Proof / Testimonials', desc: 'Trust signals, reviews, and customer logos.' },
          { icon: 'chart', title: 'ROI and Results Focus', desc: 'Quantifies benefits like cost savings and efficiency gains.' },
          { icon: 'cta', title: 'Better CTA & Contact Form', desc: 'Clear, benefit-driven CTAs above the fold.' },
          { icon: 'bot', title: 'Chatbot for Instant Answers', desc: 'Engages visitors 24/7 and reduces friction.' },
          { icon: 'acq', title: 'Built for Growth (A.C.R.)', desc: 'Content structured for Acquisition, Conversion, and Retention.' },
        ],
      },
      {
        id: 'demo',
        label: 'Demo Page',
        beforeUrl: '/manus-storage/gps365-before-demo_d3a7a0ad.webp',
        afterUrl: '/manus-storage/gps365-after-demo-new_01887509.webp',
        whatChanged: [
          { icon: 'target', title: 'Interactive Fleet Heatmap', desc: 'Shows 2.8M+ commercial trucks and 12.4M+ passenger fleets.' },
          { icon: 'chart', title: 'Real Market Opportunity', desc: '6 vehicle type layers prove the scale of opportunity.' },
          { icon: 'cta', title: 'Instant Demo Access', desc: 'One-click demo with no friction or signup required.' },
          { icon: 'bot', title: 'Live Data Visualization', desc: 'Real fleet density data across the entire US.' },
        ],
      },
      {
        id: 'pricing',
        label: 'Pricing',
        beforeUrl: '/manus-storage/gps365-before-prices_c5882c57.webp',
        afterUrl: '/manus-storage/gps365-after-pricing_aeffbb4a.webp',
        whatChanged: [
          { icon: 'chart', title: 'ROI Calculator', desc: 'Shows exact dollar savings before they commit.' },
          { icon: 'star', title: 'Social Proof Per Tier', desc: 'Testimonials matched to each pricing level.' },
          { icon: 'cta', title: 'Risk Reversal', desc: 'Money-back guarantee and free trial messaging.' },
        ],
      },
      {
        id: 'faq',
        label: 'FAQ',
        beforeUrl: '/manus-storage/gps365-before-faq_d0f24b0a.webp',
        afterUrl: '/manus-storage/gps365-after-faq_c73dfa3d.webp',
        whatChanged: [
          { icon: 'target', title: 'Industry-Specific FAQs', desc: 'Questions tailored to fleet managers and logistics companies.' },
          { icon: 'cta', title: 'Lead Capture at Bottom', desc: 'Every FAQ ends with a clear next step.' },
        ],
      },
      {
        id: 'contact',
        label: 'Contact',
        beforeUrl: '/manus-storage/gps365-before-contact_0ddccf7a.webp',
        afterUrl: '/manus-storage/gps365-core-contact-v2_c6fb703f.webp',
        whatChanged: [
          { icon: 'cta', title: 'Smart Contact Form', desc: 'Pre-qualifies leads with industry and fleet size fields.' },
          { icon: 'bot', title: 'Instant Demo Booking', desc: 'Calendar integration for zero-friction scheduling.' },
        ],
      },
      // ── Core pages (NET NEW — didn't exist before) ───────────────────────
      {
        id: 'use-cases',
        label: 'Use Cases',
        isNetNew: true,
        beforeUrl: null,
        afterUrl: '/manus-storage/gps365-core-use-cases_6565f43a.webp',
        whatChanged: [
          { icon: 'missed', title: 'Homepage Shown to Every Visitor', desc: 'The Use Cases page is expected to show each business type exactly how GPS365 fits their operation — but visitors land on a generic homepage and must figure out the relevance themselves.' },
          { icon: 'target', title: 'Business-Type Targeting', desc: 'Audience tabs for Small Business, Delivery, Construction, Field Service.' },
          { icon: 'pain', title: 'Pain-Point-First Copy', desc: 'Each segment leads with the exact problem they face.' },
          { icon: 'chart', title: 'Proven Results Per Segment', desc: 'ROI stats and testimonials matched to each use case.' },
          { icon: 'cta', title: 'Segment-Specific CTAs', desc: 'Demo and ROI calculator CTAs tailored per audience.' },
        ],
      },
      {
        id: 'roi-calculator',
        label: 'ROI Calculator',
        isNetNew: true,
        beforeUrl: null,
        afterUrl: '/manus-storage/gps365-core-roi-calculator_85f09928.webp',
        whatChanged: [
          { icon: 'missed', title: 'Homepage Shown Instead of ROI Proof', desc: 'The ROI Calculator page is expected to show prospects exactly how much money GPS365 will save their specific fleet — but they land on a generic homepage and are left to guess the value on their own.' },
          { icon: 'chart', title: 'Research-Backed Calculator', desc: 'Built on FMCSA, J.D. Power, GPS Insight, and 454 industry studies.' },
          { icon: 'diamond', title: 'Instant Savings Estimate', desc: 'Shows exact dollar savings (e.g. $67,606/yr) in under 60 seconds.' },
          { icon: 'star', title: 'Verified Proof Section', desc: '"The Numbers Don\'t Lie" — 12 cited statistics with sources.' },
          { icon: 'acq', title: 'Fleet Benchmarking', desc: '"How Does Your Fleet Compare?" industry averages section.' },
        ],
      },
      {
        id: 'why-gps365',
        label: 'Why GPS365',
        isNetNew: true,
        beforeUrl: null,
        afterUrl: '/manus-storage/gps365-core-why-gps365_395f53bb.webp',
        whatChanged: [
          { icon: 'missed', title: 'Homepage Shown to Comparison Shoppers', desc: 'The Why GPS365 page is expected to directly address prospects comparing GPS solutions — but they land on a generic homepage and never see the feature-by-feature proof that GPS365 wins.' },
          { icon: 'target', title: 'Competitor Comparison Table', desc: 'Feature-by-feature vs. Samsara, Verizon, Motive, and Azuga.' },
          { icon: 'pain', title: 'What\'s Wrong With Others', desc: 'Tabbed breakdown: Enterprise bloat, Telematic SaaS, SMB-only tools.' },
          { icon: 'chart', title: 'KPIs Others Can\'t Match', desc: 'Crash reduction, uptime, payback period, and insurance savings.' },
          { icon: 'cta', title: '60-Second Switch CTA', desc: 'Ready to Switch? It Takes 60 Seconds — no contracts.' },
        ],
      },
      {
        id: 'testimonials',
        label: 'Case Studies',
        isNetNew: true,
        beforeUrl: null,
        afterUrl: '/manus-storage/gps365-core-testimonials_3ec9702c.webp',
        whatChanged: [
          { icon: 'missed', title: 'Homepage Shown to Trust-Seekers', desc: 'The Case Studies page is expected to build trust with verified proof from real fleets — but skeptical prospects land on a generic homepage and never see the documented results that would convert them.' },
          { icon: 'star', title: 'Verified Industry Case Studies', desc: 'City of Denver Fleet, PepsiCo Mexico, Baltimore Motor Carrier.' },
          { icon: 'chart', title: 'Real Metrics Per Case Study', desc: '60% crash reduction, 50% false insurance claims eliminated.' },
          { icon: 'conv', title: '9 Industry Testimonials', desc: 'HVAC, Delivery, Construction, Field Service, Logistics, Landscaping.' },
          { icon: 'acq', title: 'Bottom-Line Stats', desc: '62% report positive ROI, 4–6 mo payback, 29% crash reduction.' },
        ],
      },
      {
        id: 'partners',
        label: 'Partner Program',
        isNetNew: true,
        beforeUrl: null,
        afterUrl: '/manus-storage/gps365-core-partners_4110abfb.webp',
        whatChanged: [
          { icon: 'missed', title: 'Homepage Shown to Potential Partners', desc: 'The Partner Program page is expected to show resellers, referrers, and distributors exactly how to earn recurring revenue with GPS365 — but they land on a customer homepage and never find the opportunity.' },
          { icon: 'diamond', title: 'Three Partner Paths', desc: 'Referral (15%), Reseller (25%), Distributor (40%) tiers.' },
          { icon: 'chart', title: 'Commission Tier Table', desc: 'Clear comparison of benefits at each partnership level.' },
          { icon: 'cta', title: 'Inline Application Form', desc: 'Apply directly on the page — no redirect or friction.' },
          { icon: 'acq', title: 'Recurring Revenue Focus', desc: 'Earn monthly commissions for the lifetime of each customer.' },
        ],
      },
      {
        id: 'distributors',
        label: 'Distributors',
        isNetNew: true,
        beforeUrl: null,
        afterUrl: '/manus-storage/gps365-core-distributors_ce0e6390.webp',
        whatChanged: [
          { icon: 'missed', title: 'Homepage Shown to Distribution Prospects', desc: 'The Distributors page is expected to show territory-based business owners how to build a $28K+/yr recurring revenue stream — but they land on a fleet-owner homepage and the opportunity is invisible.' },
          { icon: 'chart', title: 'Up to 40% Margin', desc: 'Highest commission tier with exclusive territory rights.' },
          { icon: 'diamond', title: 'Revenue Opportunity Model', desc: '200 vehicles = $5,980/mo gross, $28,704/yr recurring.' },
          { icon: 'star', title: '4-Step Onboarding Process', desc: 'Apply → Discovery Call → Agreement → Launch & Sell.' },
          { icon: 'cta', title: 'Distributor Application Form', desc: 'Full qualification form with territory and revenue fields.' },
        ],
      },
      {
        id: 'gps-history',
        label: 'GPS History',
        isNetNew: true,
        beforeUrl: null,
        afterUrl: '/manus-storage/gps365-gps-history-new_e0b061f0.webp',
        whatChanged: [
          { icon: 'missed', title: 'Homepage Shown to Research-Stage Visitors', desc: 'The GPS History page is expected to build authority and capture organic search traffic from people researching GPS technology — but they land on a sales homepage that doesn\'t serve their intent.' },
          { icon: 'acq', title: 'SEO-Rich Long-Form Page', desc: 'Targets informational search queries for organic traffic.' },
          { icon: 'conv', title: 'Contextual CTAs', desc: 'GPS history content flows naturally into GPS365 Pro CTAs.' },
        ],
      },
      {
        id: 'fleet-heatmap-page',
        label: 'Fleet Heatmap',
        beforeUrl: '/manus-storage/gps365-before-demo_d3a7a0ad.webp',
        afterUrl: '/manus-storage/gps365-core-fleet-heatmap_664fddb6.webp',
        whatChanged: [
          { icon: 'target', title: 'US Fleet Density by Vehicle Type', desc: '6 toggleable layers: Trucks, Passenger, Aircraft, Marine, Delivery, Gov.' },
          { icon: 'chart', title: 'Live Market Opportunity Data', desc: '2.8M+ trucks, 12.4M+ passenger fleets, 1.2M+ vans visualized.' },
          { icon: 'bot', title: 'Interactive Google Maps Layer', desc: 'Real heatmap data showing where fleets are concentrated.' },
          { icon: 'cta', title: 'Prospect-Qualifying Tool', desc: 'Every dot on the map is a potential GPS365 customer.' },
        ],
      },
      // ── Industry pages (NET NEW) ─────────────────────────────────────────
      {
        id: 'ind-construction',
        label: 'Construction',
        isNetNew: true,
        beforeUrl: null,
        afterUrl: '/manus-storage/gps365-industry-construction_d8797d0a.webp',
        whatChanged: [
          { icon: 'missed', title: 'Homepage Shown to Construction Fleets', desc: 'A contractor visiting GPS365 is expected to immediately see how it protects their equipment, reduces fuel theft, and proves job-site hours — but the homepage speaks to everyone and connects the dots for no one.' },
          { icon: 'target', title: 'Construction-Specific Targeting', desc: 'Speaks directly to contractors and equipment fleet managers.' },
          { icon: 'pain', title: 'Equipment Theft & Idle Time', desc: 'Addresses the #1 pain: knowing where equipment is at all times.' },
          { icon: 'chart', title: 'Job Site ROI Stats', desc: 'Fuel waste, unauthorized use, and maintenance cost savings.' },
          { icon: 'cta', title: 'Industry-Specific Demo CTA', desc: 'Demo tailored to construction fleet scenarios.' },
        ],
      },
      {
        id: 'ind-construction2',
        label: 'Construction (Alt)',
        isNetNew: true,
        beforeUrl: null,
        afterUrl: '/manus-storage/gps365-industry-construction2_cf35c2de.webp',
        whatChanged: [
          { icon: 'missed', title: 'Same Generic Homepage, Different Contractor', desc: 'A safety-focused construction manager and an equipment-focused contractor have different concerns — but both land on the same generic homepage and must figure out on their own whether GPS365 is right for them.' },
          { icon: 'target', title: 'Alternative Construction View', desc: 'Second construction page variant for A/B testing.' },
          { icon: 'pain', title: 'Different Pain-Point Angle', desc: 'Focuses on compliance, safety, and driver behavior.' },
        ],
      },
      {
        id: 'ind-outside-sales',
        label: 'Outside Sales',
        isNetNew: true,
        beforeUrl: null,
        afterUrl: '/manus-storage/gps365-industry-outside-sales_e6260802.webp',
        whatChanged: [
          { icon: 'missed', title: 'Homepage Shown to Sales Managers', desc: 'A sales director looking to track field reps is expected to immediately see how GPS365 improves territory coverage and rep accountability — but the homepage talks about trucks and fleets, not sales teams.' },
          { icon: 'target', title: 'Sales Team Accountability', desc: 'Tracks reps in the field — territory coverage and visit logs.' },
          { icon: 'chart', title: 'Revenue Per Rep Metrics', desc: 'Shows how GPS data ties directly to sales performance.' },
          { icon: 'cta', title: 'Sales Manager Demo CTA', desc: 'Targeted to sales ops and field sales directors.' },
        ],
      },
      {
        id: 'ind-home-health',
        label: 'Home Health',
        isNetNew: true,
        beforeUrl: null,
        afterUrl: '/manus-storage/gps365-industry-home-health_7393ac7a.webp',
        whatChanged: [
          { icon: 'missed', title: 'Homepage Shown to Home Health Agencies', desc: 'A home health agency director is expected to see how GPS365 verifies caregiver visits, supports Medicaid billing, and protects patients — but the homepage shows generic fleet messaging that doesn\'t speak to their world.' },
          { icon: 'target', title: 'Patient Safety & Compliance', desc: 'Addresses caregiver routing, visit verification, and HIPAA concerns.' },
          { icon: 'pain', title: 'Caregiver Accountability', desc: 'Tracks arrival/departure times and mileage for billing accuracy.' },
          { icon: 'cta', title: 'Home Health Agency CTA', desc: 'Demo and pricing tailored to home health fleet sizes.' },
        ],
      },
      {
        id: 'ind-hvac',
        label: 'HVAC & Trades',
        isNetNew: true,
        beforeUrl: null,
        afterUrl: '/manus-storage/gps365-industry-hvac_48323997.webp',
        whatChanged: [
          { icon: 'missed', title: 'Homepage Shown to HVAC & Trades Owners', desc: 'An HVAC owner losing money to ghost time and fuel theft is expected to immediately see how GPS365 solves their exact problem — but the homepage speaks generically to all fleet types and the connection is never made.' },
          { icon: 'target', title: 'Trades-Specific Messaging', desc: 'HVAC, plumbing, electrical — speaks their language.' },
          { icon: 'pain', title: 'Ghost Time & Fuel Waste', desc: 'Addresses techs clocking out early and unauthorized stops.' },
          { icon: 'chart', title: 'Payback in Under 30 Days', desc: 'Shows how one caught ghost-time incident pays for a year.' },
        ],
      },
      {
        id: 'ind-cleaning',
        label: 'Cleaning Services',
        isNetNew: true,
        beforeUrl: null,
        afterUrl: '/manus-storage/gps365-industry-cleaning_cbc6c79b.webp',
        whatChanged: [
          { icon: 'missed', title: 'Homepage Shown to Cleaning Companies', desc: 'A cleaning company owner needs to know GPS365 can prove their crews arrived on time and completed jobs — but the homepage doesn\'t speak to their client accountability concerns, so they move on.' },
          { icon: 'target', title: 'Cleaning Fleet Targeting', desc: 'Commercial and residential cleaning company messaging.' },
          { icon: 'pain', title: 'Route Efficiency & Proof of Service', desc: 'GPS logs prove cleaners arrived and completed jobs on time.' },
          { icon: 'cta', title: '3-Minute Setup CTA', desc: 'Plug-and-drive — live in 3 minutes per vehicle.' },
        ],
      },
      {
        id: 'ind-nemt',
        label: 'NEMT',
        isNetNew: true,
        beforeUrl: null,
        afterUrl: '/manus-storage/gps365-industry-nemt_8486c8af.webp',
        whatChanged: [
          { icon: 'missed', title: 'Homepage Shown to NEMT Operators', desc: 'An NEMT provider is expected to see how GPS365 supports Medicaid trip verification and compliance — but the homepage shows general fleet messaging, and a highly regulated operator won\'t assume it applies to them.' },
          { icon: 'target', title: 'Non-Emergency Medical Transport', desc: 'Compliance, on-time performance, and Medicaid billing accuracy.' },
          { icon: 'pain', title: 'Trip Verification & Billing', desc: 'GPS logs validate every trip for clean Medicaid reimbursements.' },
          { icon: 'chart', title: 'Reduce No-Shows & Disputes', desc: 'Real-time ETA sharing cuts patient no-shows and complaints.' },
        ],
      },
      {
        id: 'ind-driving-schools',
        label: 'Driving Schools',
        isNetNew: true,
        beforeUrl: null,
        afterUrl: '/manus-storage/gps365-industry-driving-schools_26896bcc.webp',
        whatChanged: [
          { icon: 'missed', title: 'Homepage Shown to Driving School Owners', desc: 'A driving school owner is expected to see how GPS365 monitors student behavior and reduces liability during lessons — but the homepage focuses on commercial fleet ROI, leaving them to wonder if this product is even for them.' },
          { icon: 'target', title: 'Instructor & Student Safety', desc: 'Monitor driving behavior during lessons in real time.' },
          { icon: 'pain', title: 'Liability & Insurance Costs', desc: 'Incident documentation reduces insurance claims and disputes.' },
          { icon: 'chart', title: 'Fleet Utilization Reports', desc: 'Optimize vehicle scheduling across multiple instructors.' },
        ],
      },
      {
        id: 'ind-peer-rental',
        label: 'Peer Rental',
        isNetNew: true,
        beforeUrl: null,
        afterUrl: '/manus-storage/gps365-industry-peer-rental_3fc81354.webp',
        whatChanged: [
          { icon: 'missed', title: 'Homepage Shown to Peer Rental Hosts', desc: 'A Turo or Getaround host is expected to immediately see how GPS365 protects their vehicles from theft and unauthorized use — but the homepage speaks to corporate fleet managers, not individual vehicle owners.' },
          { icon: 'target', title: 'Vehicle Rental & Sharing Fleets', desc: 'Turo, Getaround, and peer-to-peer rental operators.' },
          { icon: 'pain', title: 'Theft Prevention & Recovery', desc: '90%+ stolen vehicle recovery rate with real-time GPS.' },
          { icon: 'chart', title: 'Geofence Alerts', desc: 'Instant alerts when vehicles leave approved zones.' },
        ],
      },
      {
        id: 'ind-real-estate',
        label: 'Real Estate',
        isNetNew: true,
        beforeUrl: null,
        afterUrl: '/manus-storage/gps365-industry-real-estate_86277e6e.webp',
        whatChanged: [
          { icon: 'missed', title: 'Homepage Shown to Real Estate Fleets', desc: 'A property management company or real estate brokerage is expected to see how GPS365 handles agent vehicles and maintenance crews — but the homepage doesn\'t speak to their world, so they assume it\'s not for them.' },
          { icon: 'target', title: 'Real Estate Agent Fleets', desc: 'Track showing vehicles, property management vans, and maintenance crews.' },
          { icon: 'pain', title: 'Mileage Reimbursement Accuracy', desc: 'Automated logbooks eliminate manual mileage tracking disputes.' },
          { icon: 'chart', title: 'Client ETA Sharing', desc: 'Share live agent location with buyers for seamless showings.' },
        ],
      },
      {
        id: 'ind-pharma',
        label: 'Pharma & Medical',
        isNetNew: true,
        beforeUrl: null,
        afterUrl: '/manus-storage/gps365-industry-pharma_6566f10c.webp',
        whatChanged: [
          { icon: 'missed', title: 'Homepage Shown to Pharma Fleet Managers', desc: 'A pharmaceutical company managing medical reps and sample delivery vans is expected to see how GPS365 supports compliance and chain of custody — but the homepage shows no understanding of their regulated environment.' },
          { icon: 'target', title: 'Pharmaceutical Sales Fleets', desc: 'Track medical reps, sample delivery vans, and lab couriers.' },
          { icon: 'pain', title: 'Compliance & Chain of Custody', desc: 'GPS logs provide audit trail for regulated deliveries.' },
          { icon: 'chart', title: 'Territory Coverage Analytics', desc: 'Ensure reps are covering their assigned territories efficiently.' },
        ],
      },
      {
        id: 'ind-insurance',
        label: 'Insurance Adjusters',
        isNetNew: true,
        beforeUrl: null,
        afterUrl: '/manus-storage/gps365-industry-insurance_1b1db603.webp',
        whatChanged: [
          { icon: 'missed', title: 'Homepage Shown to Insurance Fleet Managers', desc: 'An insurance company managing field adjusters across large territories is expected to see how GPS365 reduces claim cycle time and eliminates inflated expense reports — but the homepage doesn\'t speak to their specific challenges.' },
          { icon: 'target', title: 'Claims Adjuster Fleet Tracking', desc: 'Monitor field adjusters across large geographic territories.' },
          { icon: 'pain', title: 'Claim Volume & Response Time', desc: 'Dispatch nearest adjuster to reduce claim cycle time.' },
          { icon: 'chart', title: 'Mileage & Expense Accuracy', desc: 'Automated reports eliminate inflated expense claims.' },
        ],
      },
      {
        id: 'ind-landscaping',
        label: 'Landscaping',
        isNetNew: true,
        beforeUrl: null,
        afterUrl: '/manus-storage/gps365-industry-landscaping_c37240c6.webp',
        whatChanged: [
          { icon: 'missed', title: 'Homepage Shown to Landscaping Companies', desc: 'A landscaping owner dealing with crew disputes and route inefficiency is expected to see how GPS365 solves their exact problems — but the homepage is generic, and they leave without ever connecting the dots.' },
          { icon: 'target', title: 'Lawn & Landscape Fleet Targeting', desc: 'Speaks to crew routing, equipment trailers, and seasonal scheduling.' },
          { icon: 'pain', title: 'Crew Accountability & Route Gaps', desc: 'Drivers arguing about routes is eliminated with GPS proof.' },
          { icon: 'chart', title: 'Fuel & Overtime Savings', desc: 'Optimized routes cut fuel costs and unauthorized overtime.' },
        ],
      },
      {
        id: 'ind-local-delivery',
        label: 'Local Delivery',
        isNetNew: true,
        beforeUrl: null,
        afterUrl: '/manus-storage/gps365-industry-local-delivery_8743dee9.webp',
        whatChanged: [
          { icon: 'missed', title: 'Homepage Shown to Delivery Operators', desc: 'A local delivery company focused on on-time rates and customer ETAs is expected to see how GPS365 directly improves their SLAs — but the homepage doesn\'t address delivery-specific challenges, and the opportunity is lost.' },
          { icon: 'target', title: 'Last-Mile Delivery Fleets', desc: 'Food delivery, courier services, and same-day logistics.' },
          { icon: 'pain', title: 'On-Time Delivery Rate', desc: 'Real-time dispatch and route optimization improve delivery SLAs.' },
          { icon: 'chart', title: 'Customer ETA Notifications', desc: 'Live tracking links reduce "where is my order?" calls by 68%.' },
        ],
      },
      {
        id: 'ind-limo',
        label: 'Limo & Black Car',
        isNetNew: true,
        beforeUrl: null,
        afterUrl: '/manus-storage/gps365-industry-limo_808e1e49.webp',
        whatChanged: [
          { icon: 'missed', title: 'Homepage Shown to Luxury Transport Operators', desc: 'A limo or black car company is expected to see how GPS365 elevates their client experience and protects their brand reputation — but the homepage speaks to cost-cutting fleet managers, not white-glove service providers.' },
          { icon: 'target', title: 'Luxury Transportation Fleets', desc: 'Limo, black car, charter, and executive transport operators.' },
          { icon: 'star', title: 'White-Glove Client Experience', desc: 'Live tracking links for clients — know exactly when driver arrives.' },
          { icon: 'chart', title: 'Driver Behavior Monitoring', desc: 'Speeding and hard-braking alerts protect brand reputation.' },
        ],
      },
      {
        id: 'ind-auto',
        label: 'Auto Dealerships',
        isNetNew: true,
        beforeUrl: null,
        afterUrl: '/manus-storage/gps365-industry-auto_620f3c78.webp',
        whatChanged: [
          { icon: 'missed', title: 'Homepage Shown to Auto Dealerships', desc: 'A dealership manager looking to protect test drives and track loaner vehicles is expected to see how GPS365 solves their specific liability concerns — but the homepage addresses commercial fleets, not dealer lots.' },
          { icon: 'target', title: 'Dealer Lot & Loaner Fleet Tracking', desc: 'Track test drives, loaner vehicles, and shuttle fleets.' },
          { icon: 'pain', title: 'Test Drive Liability', desc: 'Geofence alerts when test drives leave approved areas.' },
          { icon: 'chart', title: 'Loaner Fleet Utilization', desc: 'Know which loaners are out, overdue, or sitting idle.' },
        ],
      },
      {
        id: 'ind-government',
        label: 'Government',
        isNetNew: true,
        beforeUrl: null,
        afterUrl: '/manus-storage/gps365-industry-government_bb3b091c.webp',
        whatChanged: [
          { icon: 'missed', title: 'Homepage Shown to Government Fleet Managers', desc: 'A city fleet manager is expected to see how GPS365 meets public accountability standards and provides FOIA-ready audit trails — but the homepage speaks to private businesses, not government procurement requirements.' },
          { icon: 'target', title: 'Municipal & Government Fleets', desc: 'City vehicles, public works, transit, and emergency services.' },
          { icon: 'diamond', title: 'Public Accountability & Compliance', desc: 'FOIA-ready reports and audit trails for taxpayer transparency.' },
          { icon: 'chart', title: 'Budget Justification Data', desc: 'ROI reports that justify fleet technology spend to city councils.' },
        ],
      },
    ],
  },

  // ── ADD NEW CLIENTS BELOW ───────────────────────────────────────────────────
  // Copy the GPS365 block above as a template. Just fill in the fields.
  // The Before & After section will automatically pick it up.
  //
  // Example skeleton:
  // {
  //   id: 'client-name',
  //   clientName: 'Client Name',
  //   industry: 'Their Industry',
  //   beforeCount: 3,    // how many pages their old site had
  //   afterCount: 15,    // how many pages the new site has
  //   whyItWorks: [
  //     { icon: 'target', title: 'Audience Targeting', desc: 'Each page speaks to one specific customer type.' },
  //     // ... add more bullets
  //   ],
  //   pages: [
  //     {
  //       id: 'homepage',
  //       label: 'Homepage',
  //       beforeUrl: '/manus-storage/clientname-before-homepage_abc12345.webp',
  //       afterUrl: '/manus-storage/clientname-after-homepage_def67890.webp',
  //       whatChanged: [
  //         { icon: 'target', title: 'What improved', desc: 'Description of the improvement.' },
  //       ],
  //     },
  //     {
  //       id: 'new-page',
  //       label: 'New Page Name',
  //       isNetNew: true,
  //       beforeUrl: null,
  //       afterUrl: '/manus-storage/clientname-after-newpage_xyz99999.webp',
  //       whatChanged: [
  //         { icon: 'missed', title: 'This page did not exist', desc: 'Their old site had no page for this audience.' },
  //         { icon: 'target', title: 'What it does now', desc: 'Description.' },
  //       ],
  //     },
  //   ],
  // },
];
