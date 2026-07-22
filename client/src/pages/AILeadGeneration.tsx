import ServicePageTemplate, { ServicePageProps } from '@/components/ServicePageTemplate';

const HOW_IT_WORKS = [
  { step: 1, title: 'Discover', description: 'We define your Ideal Customer Profile (ICP) — industry, company size, job title, pain points, and buying signals.' },
  { step: 2, title: 'Map', description: 'We map the full outreach sequence — channels, messaging, timing, and personalization variables.' },
  { step: 3, title: 'Collect', description: 'We build or source your prospect database using AI-powered research across LinkedIn, web, and data providers.' },
  { step: 4, title: 'Design', description: 'We design hyper-personalized message sequences that speak to each prospect\'s specific situation.' },
  { step: 5, title: 'Build', description: 'We build the outreach system — AI research agents, email sequences, LinkedIn automation, and CRM integration.' },
  { step: 6, title: 'Test', description: 'We A/B test subject lines, messaging angles, and CTAs before full deployment.' },
  { step: 7, title: 'Guardrails', description: 'We set sending limits, compliance rules, and opt-out handling to protect your domain reputation.' },
  { step: 8, title: 'Launch', description: 'We launch with a controlled ramp-up, monitoring deliverability and response rates daily.' },
  { step: 9, title: 'Measure', description: 'We track open rates, reply rates, meetings booked, and pipeline generated from day one.' },
  { step: 10, title: 'Improve', description: 'We optimize messaging, targeting, and sequences weekly based on real response data.' },
];

const pageData: ServicePageProps = {
  slug: 'ai-lead-generation',
  serviceName: 'AI Lead Generation',
  tagline: 'Find your ideal customers, reach them first, and fill your pipeline on autopilot.',

  heroHeadline: 'AI-Powered Lead Generation That Fills Your Pipeline While You Sleep',
  heroSubheadline: 'Stop cold calling. Stop buying bad lists. Our AI lead generation systems research your ideal prospects, craft hyper-personalized outreach, and book meetings directly on your calendar — at a scale no human team can match.',
  heroBullets: [
    'AI researches and qualifies prospects before any outreach',
    'Hyper-personalized messages that don\'t sound like spam',
    'Multi-channel: email, LinkedIn, SMS, and retargeting',
    'Meetings booked directly on your calendar — you just show up',
  ],

  audiencePainTitle: 'Your Pipeline Is Dry Because Outreach Is Broken',
  audiencePainIntro: 'Traditional lead generation is slow, expensive, and increasingly ineffective. Here\'s what most businesses are struggling with:',
  painPoints: [
    { title: 'Generic outreach gets ignored', description: 'Prospects receive hundreds of "I noticed your company..." emails. Yours looks exactly like everyone else\'s.' },
    { title: 'Bad data wastes time', description: 'Purchased lists are 30–50% outdated. Your team spends hours cleaning data instead of selling.' },
    { title: 'Manual prospecting doesn\'t scale', description: 'A good SDR can research and contact 20–30 prospects per day. An AI system can do 500.' },
    { title: 'Inconsistent follow-up', description: 'Studies show 80% of sales require 5+ follow-ups, but most reps give up after 2.' },
    { title: 'Wrong ICP targeting', description: 'You\'re reaching out to people who will never buy — wasting budget and burning your domain reputation.' },
    { title: 'No pipeline visibility', description: 'You don\'t know what\'s working, what\'s not, or where deals are falling through.' },
  ],

  whatWeBuildTitle: 'AI Lead Generation Systems Built for Your Market',
  whatWeBuildItems: [
    { icon: '🎯', title: 'ICP Research Engine', description: 'AI that identifies your ideal customers based on firmographic data, buying signals, and behavioral patterns.' },
    { icon: '📧', title: 'Cold Email Automation', description: 'Hyper-personalized email sequences that research each prospect and write custom first lines — at scale.' },
    { icon: '💼', title: 'LinkedIn Outreach System', description: 'Automated LinkedIn connection requests, messages, and follow-ups that feel personal and convert.' },
    { icon: '📞', title: 'AI Calling & SMS', description: 'AI-assisted calling scripts and SMS sequences that qualify prospects before your team picks up the phone.' },
    { icon: '🔄', title: 'Multi-Touch Sequences', description: 'Coordinated outreach across email, LinkedIn, and phone — timed for maximum response rates.' },
    { icon: '📊', title: 'Lead Scoring & Qualification', description: 'AI that scores every lead based on engagement, fit, and buying signals — so your team focuses on the best opportunities.' },
    { icon: '🔗', title: 'CRM Integration', description: 'Every prospect, interaction, and outcome logged automatically in your CRM with no manual data entry.' },
    { icon: '📈', title: 'Pipeline Analytics', description: 'Real-time dashboards showing pipeline value, conversion rates, and revenue attribution by channel.' },
  ],

  whyItMattersTitle: 'The Businesses That Control Their Pipeline Control Their Destiny',
  whyItMattersBody: 'Relying on referrals and inbound marketing alone is a fragile growth strategy. The businesses that scale predictably are the ones with a repeatable, measurable outbound system. AI makes that system faster, cheaper, and more effective than any human team. When your competitors are still manually prospecting, you\'re booking 10x more meetings with better-fit prospects.',
  whyItMattersStats: [
    { value: '500+', label: 'prospects researched per day by AI vs. 20–30 manually' },
    { value: '3–5x', label: 'higher reply rates with AI personalization vs. generic templates' },
    { value: '80%', label: 'of sales require 5+ follow-ups — AI never forgets' },
    { value: '40%', label: 'lower cost per qualified lead vs. paid advertising' },
  ],

  useCasesTitle: 'Who Uses AI Lead Generation — And How',
  useCases: [
    { icon: '💼', title: 'B2B Service Companies', description: 'Agencies, consultants, and service firms use AI outreach to book discovery calls with decision-makers at target companies.' },
    { icon: '🏗️', title: 'Commercial Contractors', description: 'Construction and trade companies use AI to identify projects in the bidding phase and reach GCs before competitors.' },
    { icon: '🏠', title: 'Real Estate Investors', description: 'Investors use AI to identify motivated sellers, absentee owners, and distressed properties — then automate outreach.' },
    { icon: '💊', title: 'Healthcare & Med Spa', description: 'Practices use AI to identify and reach high-value patient demographics with targeted, compliant outreach.' },
    { icon: '📱', title: 'SaaS Companies', description: 'Software companies use AI to identify companies using competitor tools and reach them with targeted switching offers.' },
    { icon: '🎓', title: 'Coaches & Consultants', description: 'High-ticket coaches use AI to identify ideal clients, research their challenges, and book strategy calls at scale.' },
  ],

  businessOutcomesTitle: 'What Changes When Your Pipeline Is Full',
  businessOutcomes: [
    { outcome: 'Predictable revenue growth', detail: 'A full pipeline means you can forecast revenue with confidence instead of hoping referrals come in.' },
    { outcome: 'Better deals, better clients', detail: 'When you have options, you can be selective — taking only the clients and deals that fit your ideal profile.' },
    { outcome: 'Shorter sales cycles', detail: 'Warm, researched outreach converts faster than cold calls to unqualified lists.' },
    { outcome: 'Reduced cost per acquisition', detail: 'AI outreach costs a fraction of paid advertising for the same number of qualified conversations.' },
    { outcome: 'Sales team efficiency', detail: 'Your closers spend time closing, not prospecting — dramatically improving their output.' },
    { outcome: 'Market intelligence', detail: 'AI research surfaces insights about your market, competitors, and prospects that inform your strategy.' },
  ],

  kpisTitle: 'Pipeline Metrics That Move With AI Lead Generation',
  kpis: [
    { metric: 'Prospects contacted per week', improvement: '+400–1000%', timeframe: 'First 30 days' },
    { metric: 'Email open rate', improvement: '35–55% (vs. 15–20% industry avg)', timeframe: '30 days' },
    { metric: 'Reply rate', improvement: '8–15% (vs. 1–3% generic)', timeframe: '30 days' },
    { metric: 'Meetings booked per month', improvement: '+200–500%', timeframe: '60 days' },
    { metric: 'Cost per qualified meeting', improvement: '-50–70% vs. paid ads', timeframe: '90 days' },
    { metric: 'Pipeline value', improvement: '+150–400%', timeframe: '90 days' },
  ],

  howItWorksSteps: HOW_IT_WORKS,

  roiConfig: {
    inputs: [
      { id: 'monthlyProspects', label: 'Prospects Contacted per Month', defaultValue: 500, min: 50, max: 10000, step: 50 },
      { id: 'replyRate', label: 'Expected Reply Rate (%)', defaultValue: 8, min: 1, max: 25, step: 0.5, suffix: '%' },
      { id: 'meetingRate', label: 'Reply-to-Meeting Rate (%)', defaultValue: 30, min: 10, max: 70, step: 5, suffix: '%' },
      { id: 'closeRate', label: 'Meeting-to-Close Rate (%)', defaultValue: 25, min: 5, max: 60, step: 5, suffix: '%' },
      { id: 'dealValue', label: 'Average Deal Value', defaultValue: 5000, min: 500, max: 100000, step: 500, prefix: '$' },
    ],
    calculate: (inputs) => {
      const replies = inputs.monthlyProspects * (inputs.replyRate / 100);
      const meetings = replies * (inputs.meetingRate / 100);
      const closes = meetings * (inputs.closeRate / 100);
      const monthlyRevenue = closes * inputs.dealValue;
      const annualRevenue = monthlyRevenue * 12;
      return [
        { label: 'Monthly replies', value: Math.round(replies).toString() },
        { label: 'Monthly meetings booked', value: Math.round(meetings).toString() },
        { label: 'Monthly new clients', value: Math.round(closes).toString() },
        { label: 'Monthly revenue generated', value: `$${Math.round(monthlyRevenue).toLocaleString()}`, highlight: true },
        { label: 'Annual revenue generated', value: `$${Math.round(annualRevenue).toLocaleString()}`, highlight: true },
      ];
    },
  },

  examples: [
    { name: 'B2B Consulting Firm', industry: 'Professional Services', result: 'AI outreach system booked 47 qualified discovery calls in the first 60 days — 8 converted to clients', quote: 'We went from 2–3 new client conversations per month to 20+. The AI researches each prospect and writes a first line that references something specific about their business. The reply rates are unlike anything we\'ve seen.', isPlaceholder: true },
    { name: 'Commercial Roofing Company', industry: 'Construction', result: 'AI identified 340 commercial properties due for roof replacement and booked 12 site assessments in 30 days', quote: 'The AI found properties that matched our criteria, found the property manager\'s contact info, and sent personalized outreach. We closed two jobs worth $180K from the first month alone.', isPlaceholder: true },
    { name: 'SaaS Startup', industry: 'Technology', result: 'AI outreach to competitor customers generated 85 demo requests in 45 days — 12 converted to paying customers', quote: 'We targeted companies using our main competitor and sent them a comparison message. The AI personalized each one based on the company\'s size and use case. Our pipeline went from empty to $400K in 6 weeks.', isPlaceholder: true },
  ],

  packages: [
    {
      name: 'Starter',
      description: 'A single-channel outreach system for one target market.',
      features: ['One outreach channel (email or LinkedIn)', 'ICP definition and list building', 'Up to 500 prospects/month', '3-touch sequence', 'CRM integration', 'Monthly performance report', '30-day post-launch support'],
      cta: 'Start Generating Leads',
    },
    {
      name: 'Growth',
      badge: 'Most Popular',
      description: 'Multi-channel outreach with AI personalization and full CRM integration.',
      features: ['Email + LinkedIn outreach', 'AI-powered prospect research', 'Up to 2,000 prospects/month', '5–7 touch sequences', 'Hyper-personalized first lines', 'A/B testing framework', 'Full CRM integration', '60-day post-launch support'],
      cta: 'Build Growth System',
      highlight: true,
    },
    {
      name: 'Advanced',
      description: 'Full-stack outbound machine with AI research, multi-channel, and analytics.',
      features: ['Email + LinkedIn + SMS outreach', 'Deep AI prospect research', 'Unlimited prospects', 'Custom sequence logic', 'Lead scoring and routing', 'Pipeline analytics dashboard', 'Weekly optimization calls', '90-day post-launch support'],
      cta: 'Build Full Outbound Stack',
    },
    {
      name: 'Custom',
      description: 'Enterprise outbound infrastructure for large sales teams.',
      features: ['Multi-team deployment', 'Custom data sources and enrichment', 'Compliance review (GDPR, CAN-SPAM)', 'Dedicated campaign manager', 'Ongoing managed service', 'SLA-backed performance'],
      cta: 'Talk to Us',
    },
  ],

  faqs: [
    { question: 'Is AI outreach compliant with GDPR and CAN-SPAM?', answer: 'Yes, when done correctly. We build compliance into every system — proper opt-out handling, unsubscribe management, and sending practices that protect your domain reputation and legal standing.' },
    { question: 'How is this different from buying a lead list?', answer: 'Purchased lists are static, outdated, and generic. Our AI researches prospects in real-time, verifies contact information, and personalizes outreach based on each prospect\'s specific situation — dramatically improving response rates.' },
    { question: 'Will this hurt my email domain reputation?', answer: 'No — if done right. We use proper domain warming, sending limits, and deliverability best practices. We also use secondary domains for outreach to protect your primary domain.' },
    { question: 'How quickly will I see results?', answer: 'Most clients see their first meetings booked within 2–3 weeks of launch. Full ramp-up typically takes 30–60 days as we optimize based on real response data.' },
    { question: 'Can I use this for local businesses?', answer: 'Yes. We build local lead generation systems for home services, medical practices, law firms, and other local businesses — targeting by geography, industry, and buying signals.' },
    { question: 'What CRMs do you integrate with?', answer: 'HubSpot, Salesforce, Pipedrive, Close, GoHighLevel, and most major CRMs. We also build custom integrations for proprietary systems.' },
    { question: 'How do you personalize at scale?', answer: 'Our AI researches each prospect — their company, recent news, LinkedIn activity, job title, and industry — then generates a custom first line and message angle for each one. It takes seconds per prospect.' },
    { question: 'Do I need a sales team to use this?', answer: 'No. We can build systems that go all the way to booking meetings on your calendar. You just show up to the call. However, having a closer on your team maximizes the value of the meetings generated.' },
    { question: 'What industries work best for AI lead generation?', answer: 'B2B services, professional services, SaaS, construction, real estate, healthcare, and any business with a defined ICP and average deal value over $1,000.' },
    { question: 'What does it cost?', answer: 'Lead generation agents start at $199 down + $99/mo. Includes setup, configuration, and 30-day optimization. Text us at 801-624-8688 to get started today.' },
  ],

  relatedServices: [
    { title: 'AI Chatbots & Training Bots', href: '/ai-chatbots-training-bots', description: 'Convert the inbound leads your outreach generates' },
    { title: 'AI Agent Development', href: '/ai-agent-development', description: 'Autonomous agents that handle the full sales workflow' },
    { title: 'AI Copywriting', href: '/ai-copywriting', description: 'AI-powered copy for your outreach sequences and landing pages' },
    { title: 'ROI Calculators', href: '/roi-calculators', description: 'Help prospects see their ROI before they talk to you' },
    { title: 'Website Design & Development', href: '/websites', description: 'The destination your outreach drives prospects to' },
    { title: 'AI Virtual Assistant', href: '/ai-virtual-assistant', description: 'An AI that manages your calendar and follow-ups' },
  ],
};

export default function AILeadGeneration() {
  return <ServicePageTemplate {...pageData} />;
}
