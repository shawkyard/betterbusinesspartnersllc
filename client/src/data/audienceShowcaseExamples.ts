/**
 * audienceShowcaseExamples.ts
 *
 * The heart of the homepage funnel.
 * Ten industries. Each with a generic example business and the 10-18 dedicated
 * audience pages we would build for them. Each section closes with a tailored
 * call-to-action. Used by AudienceShowcase.tsx on Home.
 */

export interface AudiencePage {
  /** The page title we'd build, e.g. "First-Time Homebuyers" */
  title: string;
  /** One-line value prop / what that page actually says to that buyer */
  hook: string;
  /** Optional accent emoji for visual texture */
  emoji?: string;
}

export interface AudienceShowcaseExample {
  /** Stable id used as the section anchor (e.g. /#funnel-mortgage) */
  id: string;
  /** Short label shown in the eyebrow, e.g. "Mortgage Brokers" */
  industryLabel: string;
  /** Human-readable headline above the showcase */
  headline: string;
  /** One sentence sub-headline */
  subheadline: string;
  /** Generic example business name (kept fictional so we never claim a real client) */
  exampleBusinessName: string;
  /** Fictional URL shown in the browser-chrome of the "Before" mockup */
  exampleUrl: string;
  /** The pain line: what their current single page is doing wrong */
  genericPagePain: string;
  /** The brand color used for accents in this showcase */
  accent: string;
  /** Secondary brand color for gradient accents */
  accentLight: string;
  /** Tailored close line shown right above the CTA strip */
  closeLine: string;
  /** Audience pages we would build for them */
  audiencePages: AudiencePage[];
}

export const SHOWCASE_EXAMPLES: AudienceShowcaseExample[] = [
  // ─── 1. CREDIT REPORTING AGENCY ────────────────────────────────────────
  {
    id: 'funnel-cra',
    industryLabel: 'Credit Reporting Agencies',
    headline: 'One CRA homepage. Twelve audiences. Zero conversion.',
    subheadline: "Most credit-reporting agencies put every product on one homepage and hope mortgage brokers, landlords, employers, and auto dealers all figure it out.",
    exampleBusinessName: 'Apex Credit Bureau',
    exampleUrl: 'apexcreditbureau.com',
    genericPagePain: '"Empowering Financial Futures" — beautiful slogan, zero targeting. A loan officer, a property manager, and an HR director all see the same page.',
    accent: '#7c3aed',
    accentLight: '#a78bfa',
    closeLine: "Want a CRA-grade audience map for your bureau? We'll show you the 12 pages your homepage is hiding.",
    audiencePages: [
      { title: 'Mortgage Brokers & Lenders', hook: 'Tri-merge reports, rapid rescores, soft pulls — built for mortgage workflow.', emoji: '🏦' },
      { title: 'Property Management Firms', hook: 'Tenant screening packages with eviction history and rental verification.', emoji: '🏢' },
      { title: 'Auto Dealers & F&I Managers', hook: 'Dealer-specific pulls with auto-FICO scoring and prequalification.', emoji: '🚗' },
      { title: 'Employment Background Screeners', hook: 'FCRA-compliant employment reports for HR and staffing firms.', emoji: '💼' },
      { title: 'Commercial Lenders', hook: 'D&B + experian commercial bundles for business credit decisioning.', emoji: '🏗️' },
      { title: 'Credit Repair Companies', hook: 'Bulk reseller pricing and audit-trail reports for credit-repair workflow.', emoji: '🧾' },
      { title: 'Insurance Underwriters', hook: 'Insurance-score pulls calibrated to actuarial models and state rules.', emoji: '🛡️' },
      { title: 'Healthcare & Dental Credit', hook: 'Patient-financing soft pulls with instant decisioning at the front desk.', emoji: '🏥' },
      { title: 'Solar & Home-Improvement Lenders', hook: 'Specialty soft-pull workflows for in-home consultations.', emoji: '☀️' },
      { title: 'Small Business Banks & Credit Unions', hook: 'White-labeled credit packages for community FIs.', emoji: '🏛️' },
      { title: 'Loan Officers (Direct)', hook: 'A page built for individual LOs — fast signup, transparent pricing.', emoji: '👤' },
      { title: 'Realtor Partner Programs', hook: 'Co-marketing pages for realtor referrals and prequalification flows.', emoji: '🤝' },
    ],
  },

  // ─── 2. MORTGAGE / REAL ESTATE FINANCE ─────────────────────────────────
  {
    id: 'funnel-mortgage',
    industryLabel: 'Mortgage Brokers & Lenders',
    headline: 'A loan officer\'s site that finally talks to every borrower.',
    subheadline: 'Your buyers aren\'t one shape. They\'re first-timers, self-employed, vets, refis, investors, jumbo, FHA, and renovation. Each one needs a page.',
    exampleBusinessName: 'Bridgepoint Lending',
    exampleUrl: 'bridgepointlending.com',
    genericPagePain: '"We have great rates" — meanwhile a self-employed buyer with 1099 income and a VA-eligible vet both bounce because nothing on the page speaks to them.',
    accent: '#0891b2',
    accentLight: '#22d3ee',
    closeLine: "Want a mortgage-specific audience map? We'll deliver 14 pages tuned to YOUR loan products.",
    audiencePages: [
      { title: 'First-Time Homebuyers', hook: 'Down-payment assistance programs, FTHB checklist, side-by-side payment scenarios.', emoji: '🔑' },
      { title: 'Self-Employed Borrowers', hook: 'Bank-statement loans, 1099 underwriting, P&L-only programs.', emoji: '💼' },
      { title: 'VA & Active Military', hook: 'Zero-down VA eligibility, funding-fee waivers, BAH calculator.', emoji: '🎖️' },
      { title: 'FHA Buyers', hook: 'Low credit floors, gift funds, MIP explained simply.', emoji: '🏡' },
      { title: 'Refinance — Rate & Term', hook: 'Live break-even calculator and current rate vs your rate side by side.', emoji: '📉' },
      { title: 'Cash-Out Refinance', hook: 'Equity calculator, debt-payoff scenario builder, HELOC vs cash-out.', emoji: '💵' },
      { title: 'Real Estate Investors', hook: 'DSCR loans, portfolio loans, BRRRR math, no-tax-return programs.', emoji: '🏘️' },
      { title: 'Jumbo Buyers', hook: 'Conforming-jumbo blends, asset-utilization underwriting, pied-à-terre rules.', emoji: '🏛️' },
      { title: 'Renovation / 203(k)', hook: 'Fix-and-finance with a single closing — repair scopes and contractor flow.', emoji: '🔨' },
      { title: 'Reverse Mortgage / Senior', hook: 'HECM eligibility, age-based draws, family conversation guide.', emoji: '👴' },
      { title: 'Doctor / Professional Loans', hook: 'Student-debt-friendly underwriting and 100% financing programs.', emoji: '🩺' },
      { title: 'New Construction Buyers', hook: 'One-time-close construction loans and builder-rate buydown lock options.', emoji: '🏗️' },
      { title: 'Realtor Partners', hook: 'Co-branded buyer flow, joint-marketing assets, instant prequal links.', emoji: '🤝' },
      { title: 'Past Clients (Win-Back)', hook: 'Lower-rate watch list, rate-alert drip, anniversary equity reports.', emoji: '🔁' },
    ],
  },

  // ─── 3. REAL ESTATE AGENTS & BROKERS ───────────────────────────────────
  {
    id: 'funnel-realtor',
    industryLabel: 'Real Estate Agents & Brokers',
    headline: '"I help buyers and sellers" is killing your conversion.',
    subheadline: 'A relocating exec, a downsizing senior, and a luxury seller all need very different pages. We build all of them.',
    exampleBusinessName: 'Northgate Realty',
    exampleUrl: 'northgaterealty.com',
    genericPagePain: 'A homepage with one MLS search bar and a stock photo. Every visitor — buyer or seller, luxury or first-timer — gets the same page.',
    accent: '#059669',
    accentLight: '#34d399',
    closeLine: "Want a realtor audience map? We build agent-specific pages that double-source your pipeline.",
    audiencePages: [
      { title: 'First-Time Homebuyers', hook: 'Buyer-education flow, school zoning, neighborhood guides, lender intros.', emoji: '🔑' },
      { title: 'Luxury Sellers ($1M+)', hook: 'Curated marketing plan, drone media, off-market network, pre-list prep.', emoji: '🏝️' },
      { title: 'Relocation / Corporate Buyers', hook: 'City-tour videos, neighborhood comparison, school + commute matching.', emoji: '✈️' },
      { title: 'Downsizing & 55+', hook: 'Single-level living, age-restricted communities, equity-bridge planning.', emoji: '👵' },
      { title: 'Investors & Landlords', hook: 'Cap-rate comps, off-market deal flow, 1031 coordination.', emoji: '💰' },
      { title: 'New-Construction Buyers', hook: 'Builder rep negotiation, upgrade ROI, timeline coordination.', emoji: '🏗️' },
      { title: 'Sellers (Equity Calculator)', hook: 'What\'s my home worth — instant CMA + suggested net-proceeds.', emoji: '📊' },
      { title: 'Distressed / Pre-Foreclosure', hook: 'Quiet sale options, short-sale path, equity-protection moves.', emoji: '🆘' },
      { title: 'FSBO Conversion Page', hook: 'For Sale By Owner — what you\'re missing and why agents net you more.', emoji: '🪧' },
      { title: 'Vacation / Second-Home', hook: 'Short-term rental rules by area, financing options, management vendors.', emoji: '🏖️' },
      { title: 'Specific Neighborhood Pages', hook: 'Hyper-local pages — schools, comps, walk score, HOA, recent sales.', emoji: '📍' },
      { title: 'Recruiting Page (For Agents)', hook: 'Splits, tech stack, lead flow — built to recruit other agents to your team.', emoji: '🎯' },
    ],
  },

  // ─── 4. AUTO / DEALERS ─────────────────────────────────────────────────
  {
    id: 'funnel-auto',
    industryLabel: 'Auto Dealers',
    headline: 'Inventory pages don\'t close cars. Audience pages do.',
    subheadline: 'Credit-challenged buyers, fleet operators, first-time buyers, trade-ins, and lease customers all walk in differently. Their pages should too.',
    exampleBusinessName: 'Crestline Auto Group',
    exampleUrl: 'crestlineauto.com',
    genericPagePain: 'Hero says "Best Deals in Town." Below it: 400 cars in a grid. No targeting, no story, no follow-up — just inventory.',
    accent: '#dc2626',
    accentLight: '#f87171',
    closeLine: "Want an audience map for your dealership? We build segment pages that lift gross per copy.",
    audiencePages: [
      { title: 'Credit-Challenged Buyers', hook: 'Soft-pull prequalification, second-chance financing, no SSN required to start.', emoji: '🟢' },
      { title: 'First-Time Buyers', hook: 'Co-signer help, build-credit programs, what-to-bring checklist.', emoji: '🆕' },
      { title: 'Fleet & Commercial Buyers', hook: 'Bulk fleet pricing, upfit packages, single point of contact.', emoji: '🚚' },
      { title: 'Trade-In Customers', hook: 'Instant trade value tool, buyback offers, equity-position calculator.', emoji: '🔁' },
      { title: 'Lease Customers', hook: 'Lease vs buy calculator, mileage planner, lease-end transition page.', emoji: '📄' },
      { title: 'Military & First Responders', hook: 'Dedicated military pricing programs and respect-and-discount messaging.', emoji: '🎖️' },
      { title: 'EV / Hybrid Buyers', hook: 'Tax-credit eligibility, charger install partners, range-confidence content.', emoji: '⚡' },
      { title: 'Service Customers', hook: 'Online service scheduling, service specials, vehicle-history records.', emoji: '🔧' },
      { title: 'Recent Customers (Repeat)', hook: 'Loyalty pricing, equity-mining alerts, refer-a-friend bonus structure.', emoji: '🤝' },
      { title: 'Out-of-State Buyers', hook: 'Title transfer help, shipping coordination, video walkarounds.', emoji: '🌎' },
      { title: 'Specific Model Audience Pages', hook: 'A page per top model with comparisons, reviews, financing tailored to it.', emoji: '🚗' },
      { title: 'Rideshare / Gig Drivers', hook: 'Uber/Lyft-friendly inventory, mileage warranties, fuel-economy filtering.', emoji: '🛺' },
    ],
  },

  // ─── 5. LOCAL SERVICE BUSINESSES ──────────────────────────────────────
  {
    id: 'funnel-local-service',
    industryLabel: 'Local Service Businesses',
    headline: 'Plumbers, HVAC, roofers — your one homepage is leaving money on the table.',
    subheadline: 'Emergency vs scheduled. Residential vs commercial. New install vs repair. Each is a different sale, and deserves a different page.',
    exampleBusinessName: 'Northstar Plumbing & HVAC',
    exampleUrl: 'northstarplumbinghvac.com',
    genericPagePain: '"We do plumbing AND HVAC AND drains AND water heaters." Visitors with a burst pipe and visitors planning a new install both bounce.',
    accent: '#d97706',
    accentLight: '#fbbf24',
    closeLine: "Want pages that turn 2 AM emergencies into booked calls? We map every service \u00d7 audience combo.",
    audiencePages: [
      { title: 'Emergency Service (24/7)', hook: 'Big tap-to-call, ETA promise, emergency pricing transparency.', emoji: '🚨' },
      { title: 'Scheduled Repair', hook: 'Online booking, service-call price, what-to-expect timeline.', emoji: '📅' },
      { title: 'New Install / Replacement', hook: 'Financing options, lifespan ROI, brand-comparison content.', emoji: '🛠️' },
      { title: 'Maintenance Plans', hook: 'Membership perks, priority scheduling, locked-in service pricing.', emoji: '⭐' },
      { title: 'Commercial Properties', hook: 'Multi-unit, property-manager workflow, after-hours service contracts.', emoji: '🏢' },
      { title: 'Real Estate Agents (Pre-Listing)', hook: 'Pre-listing inspections, fast turnarounds, agent-only pricing.', emoji: '🏡' },
      { title: 'Home Warranty Customers', hook: 'Warranty-network workflow, deductible explanation, scope clarity.', emoji: '📋' },
      { title: 'Water Damage / Insurance Claims', hook: 'Insurance-coordinated repair, documentation packet, billing direct to carrier.', emoji: '💧' },
      { title: 'Senior / Fixed-Income Customers', hook: 'Plain-language quotes, senior discounts, no-pressure approach.', emoji: '👵' },
      { title: 'Specific Brand Repair Pages', hook: 'A page per brand we service — Carrier, Lennox, Trane — for SEO.', emoji: '🏷️' },
      { title: 'Specific Neighborhood Pages', hook: 'Hyper-local landing pages with local reviews and response times.', emoji: '📍' },
      { title: 'Recruiting / Hiring Page', hook: 'Recruit techs — pay, benefits, vehicle, growth path.', emoji: '🧰' },
    ],
  },

  // ─── 6. HEALTHCARE / MEDICAL / REGEN ──────────────────────────────────
  {
    id: 'funnel-healthcare',
    industryLabel: 'Healthcare & Medical Practices',
    headline: 'Patients aren\'t one type. Your site shouldn\'t treat them like they are.',
    subheadline: 'New patients, workers comp, cash-pay specialty, second opinions, and referrals each need a totally different journey.',
    exampleBusinessName: 'Meridian Health Group',
    exampleUrl: 'meridianhealthgroup.com',
    genericPagePain: '"Compassionate care for the whole family" — same page for a workers-comp injury, a cash-pay regen patient, and a Medicare new patient.',
    accent: '#0284c7',
    accentLight: '#38bdf8',
    closeLine: "Want a HIPAA-friendly audience map for your practice? We build clinic-grade pages that fill the schedule.",
    audiencePages: [
      { title: 'New Patient Intake', hook: 'Insurance check, online intake forms, what-to-bring, parking & directions.', emoji: '🆕' },
      { title: 'Workers\' Comp Patients', hook: 'Adjuster-coordination, MMI documentation, work-status notes.', emoji: '🦺' },
      { title: 'Auto Accident / PI', hook: 'Lien-based treatment, attorney referral flow, case-record exports.', emoji: '🚗' },
      { title: 'Cash-Pay / Concierge', hook: 'Transparent self-pay pricing, bundles, membership models.', emoji: '💎' },
      { title: 'Medicare / Senior Patients', hook: 'Coverage explainer, transportation help, large-print resources.', emoji: '👵' },
      { title: 'Specialty Service Pages', hook: 'A dedicated page per specialty — regen, PT, IV therapy, etc.', emoji: '🧬' },
      { title: 'Referral Sources (Doctors)', hook: 'Referral fax templates, EMR integration notes, outcome reports.', emoji: '🤝' },
      { title: 'Telehealth Patients', hook: 'Tech-check, intake, prescription delivery, follow-up flow.', emoji: '💻' },
      { title: 'Pediatric Families', hook: 'Family-friendly intake, vaccine schedules, school-form requests.', emoji: '👶' },
      { title: 'Pre-Surgical / Pre-Op', hook: 'Pre-op instructions, payment plans, recovery timeline.', emoji: '🏥' },
      { title: 'Post-Op / Recovery', hook: 'Aftercare protocols, milestone tracking, when-to-call guidance.', emoji: '💊' },
      { title: 'Employer Wellness Partners', hook: 'On-site clinics, biometric screenings, occupational health programs.', emoji: '🏢' },
    ],
  },

  // ─── 7. MANUFACTURERS / B2B INDUSTRIAL ────────────────────────────────
  {
    id: 'funnel-manufacturer',
    industryLabel: 'Manufacturers & B2B Industrial',
    headline: 'Your product catalog isn\'t a buyer journey.',
    subheadline: 'OEMs, distributors, MRO buyers, engineers, and procurement officers all need different proof, different specs, different CTAs.',
    exampleBusinessName: 'Ironclad Components',
    exampleUrl: 'ironcladcomponents.com',
    genericPagePain: 'A 600-SKU catalog dumped onto a homepage. An engineer wants spec sheets. A distributor wants pricing. They both leave empty-handed.',
    accent: '#374151',
    accentLight: '#9ca3af',
    closeLine: "Want a manufacturer-grade audience map? We build pages that win RFQs and shorten sales cycles.",
    audiencePages: [
      { title: 'OEM Buyers', hook: 'Volume pricing, NDA flow, custom-engineering conversations.', emoji: '🏭' },
      { title: 'Distributors & Resellers', hook: 'Distributor portal, MAP policy, co-branded marketing assets.', emoji: '📦' },
      { title: 'MRO Buyers (Maintenance)', hook: 'Same-day shipping, cross-reference tool, drop-ship workflow.', emoji: '🔧' },
      { title: 'Engineers & Spec-Writers', hook: 'CAD downloads, spec sheets, performance curves, white-label specs.', emoji: '📐' },
      { title: 'Procurement / Purchasing', hook: 'Quoting workflow, lead-time guarantees, terms and conditions.', emoji: '📋' },
      { title: 'Industry-Specific Pages', hook: 'A page per vertical — aerospace, food-grade, oil & gas — with proof.', emoji: '🛢️' },
      { title: 'Custom / Build-to-Order', hook: 'Engineering intake form, prototype pricing, NDA + ITAR options.', emoji: '🛠️' },
      { title: 'International Buyers', hook: 'Incoterms explained, export-compliance, certifications by country.', emoji: '🌐' },
      { title: 'Government / GSA', hook: 'GSA schedule, NAICS codes, DUNS/CAGE, set-aside qualifications.', emoji: '🏛️' },
      { title: 'Quality / Certifications', hook: 'ISO, AS9100, NIST, country-of-origin docs and audit trails.', emoji: '✅' },
      { title: 'Service & Repair', hook: 'Repair kits, RMA flow, field-service scheduling, warranty claims.', emoji: '🔩' },
      { title: 'Recruiting (Engineers/Floor)', hook: 'Talent pipeline page — culture, benefits, path to senior roles.', emoji: '🎯' },
    ],
  },

  // ─── 8. SOFTWARE / TECH STARTUPS ───────────────────────────────────────
  {
    id: 'funnel-software',
    industryLabel: 'Software & Tech Startups',
    headline: 'Engineers can build it. They can\'t sell it.',
    subheadline: 'A founder, an SMB ops lead, a mid-market head of revenue, and an enterprise architect each need their own pitch — not a one-size-fits-all "platform" page.',
    exampleBusinessName: 'Tempo Analytics',
    exampleUrl: 'tempoanalytics.io',
    genericPagePain: '"Modern data infrastructure for modern teams." Beautiful headline. Zero conversion. Nobody knows what it does or who it\'s for.',
    accent: '#2563eb',
    accentLight: '#60a5fa',
    closeLine: "Want a SaaS-grade audience map? We build pages that fill demo calendars and shorten enterprise cycles.",
    audiencePages: [
      { title: 'Solo Founders / Indie Hackers', hook: 'Self-serve free tier, fast onboarding, plain-language pricing.', emoji: '🧑‍💻' },
      { title: 'SMB Ops & Owners', hook: 'Time-savings calculator, ROI in their terms, no-IT setup.', emoji: '🏪' },
      { title: 'Mid-Market RevOps & GTM', hook: 'Workflow templates, integrations, RevOps-tested case studies.', emoji: '📊' },
      { title: 'Enterprise / Architects', hook: 'SSO, SOC 2, deployment options, security white papers.', emoji: '🏛️' },
      { title: 'Specific Persona Pages', hook: 'A page each for "for marketers," "for CFOs," "for engineers" — same product, different language.', emoji: '🎯' },
      { title: 'Specific Use-Case Pages', hook: 'A page per workflow you solve — onboarding, churn, attribution, etc.', emoji: '⚙️' },
      { title: 'Channel Partners & Resellers', hook: 'Partner program, margin tiers, co-marketing assets, MDF.', emoji: '🤝' },
      { title: 'Investors / Press / Analysts', hook: 'Traction metrics, press kit, leadership bios, customer logos.', emoji: '📰' },
      { title: 'Integrations Pages', hook: 'A page per major integration — Salesforce, HubSpot, Slack — for SEO.', emoji: '🔗' },
      { title: 'Migration From Competitor', hook: 'Side-by-side comparison, switching guide, migration tooling.', emoji: '🔄' },
      { title: 'Customers (Login + Resources)', hook: 'Existing-customer hub — docs, status, community, expansion path.', emoji: '📚' },
      { title: 'Recruiting / Engineering Brand', hook: 'Engineering blog feed, mission, hiring funnel, perks.', emoji: '👥' },
    ],
  },

  // ─── 9. CHAMBER / ASSOCIATION ─────────────────────────────────────────
  {
    id: 'funnel-chamber',
    industryLabel: 'Chambers & Associations',
    headline: 'A members directory is not a sales page.',
    subheadline: 'Members, prospective members, sponsors, event-goers, and the general public all need pages tailored to them.',
    exampleBusinessName: 'Greater Lakeside Chamber',
    exampleUrl: 'greaterlakesidechamber.org',
    genericPagePain: '"About / Members / Events / Contact" — a four-tab homepage that asks every visitor to do their own work.',
    accent: '#65a30d',
    accentLight: '#a3e635',
    closeLine: "Want an association-grade audience map? We build pages that grow membership and event attendance.",
    audiencePages: [
      { title: 'Prospective Members', hook: 'Tier comparison, ROI of membership, member testimonial wall.', emoji: '🎯' },
      { title: 'Existing Members (Hub)', hook: 'Member-only resources, benefits checklist, renewal flow.', emoji: '🪪' },
      { title: 'Sponsors & Partners', hook: 'Sponsorship tiers, audience demographics, deliverables one-pager.', emoji: '🤝' },
      { title: 'Event Attendees', hook: 'Event landing pages, agenda, speakers, ticketing flow.', emoji: '🎟️' },
      { title: 'Specific Industry Councils', hook: 'A page per council — restaurant, manufacturing, tech, healthcare.', emoji: '🏛️' },
      { title: 'Young Professionals / NextGen', hook: 'YPN page with networking events, mentorship, programming.', emoji: '🚀' },
      { title: 'Government Affairs / Advocacy', hook: 'Issue tracker, position papers, action alerts, member voice.', emoji: '🏛️' },
      { title: 'Education & Workforce', hook: 'Training programs, apprenticeships, talent-pipeline partnerships.', emoji: '🎓' },
      { title: 'Press & Media Page', hook: 'Press releases, media contacts, brand assets, member spotlights.', emoji: '📰' },
      { title: 'Tourism / Visitor Page', hook: 'Visitor guide, member-business directory, "things to do."', emoji: '🗺️' },
      { title: 'Job Board (Member-Posted)', hook: 'Member companies post jobs; job seekers join the talent network.', emoji: '💼' },
      { title: 'Donation / Foundation Page', hook: 'Foundation arm, scholarship fund, donor recognition tiers.', emoji: '❤️' },
    ],
  },

  // ─── 10. LOGISTICS / FLEET ────────────────────────────────────────────
  {
    id: 'funnel-logistics',
    industryLabel: 'Logistics, Fleet & Tracking',
    headline: 'Fleet, trucking, last-mile, field service — they don\'t shop the same way.',
    subheadline: 'A 5-truck plumbing fleet and a 5,000-truck regional carrier need totally different sales experiences. Same software. Different page.',
    exampleBusinessName: 'PathTrack Fleet Solutions',
    exampleUrl: 'pathtrackfleet.com',
    genericPagePain: 'Hero says "GPS Tracking for Every Fleet" — and then asks both an HVAC owner and a freight CFO to fill out the same demo form.',
    accent: '#db2777',
    accentLight: '#f472b6',
    closeLine: "Want a fleet-grade audience map? We build pages that double demo-form completion rates.",
    audiencePages: [
      { title: 'Small Fleet (1-25)', hook: 'Self-serve setup, simple per-vehicle pricing, plug-and-play install.', emoji: '🚐' },
      { title: 'Mid-Fleet (25-250)', hook: 'Dispatcher tools, geofencing, idle-time savings calculator.', emoji: '🚚' },
      { title: 'Enterprise (250+)', hook: 'API access, custom reporting, dedicated CSM, SLA.', emoji: '🏛️' },
      { title: 'Trucking / Long-Haul', hook: 'ELD compliance, IFTA reporting, driver-hours tracking.', emoji: '🛣️' },
      { title: 'Last-Mile Delivery', hook: 'Route optimization, customer-ETA links, proof-of-delivery photos.', emoji: '📦' },
      { title: 'HVAC / Plumbing / Field Service', hook: 'Tech routing, customer ETA texts, integration with FSM software.', emoji: '🔧' },
      { title: 'Construction Equipment', hook: 'Asset tracking, idle alerts, geofence-based time on job-site.', emoji: '🏗️' },
      { title: 'Government / Municipal', hook: 'Cooperative-purchasing, public-bidding workflow, compliance reporting.', emoji: '🏛️' },
      { title: 'Insurance / Risk Pages', hook: 'Telematics-discount partnerships, risk-score reporting, driver-coaching.', emoji: '🛡️' },
      { title: 'Resellers & Installers', hook: 'Partner program, hardware kits, install-tech certification.', emoji: '🔌' },
      { title: 'Specific Industry Pages', hook: 'A page per vertical — pest control, landscaping, oil & gas, etc.', emoji: '🌳' },
      { title: 'Driver-Recruiting Help', hook: 'Co-branded driver-recruitment pages your fleet customers can use.', emoji: '🎯' },
    ],
  },
];
