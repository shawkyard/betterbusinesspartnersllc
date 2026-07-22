import ServicePageTemplate, { ServicePageProps } from '@/components/ServicePageTemplate';

const HOW_IT_WORKS = [
  { step: 1, title: 'Identify the Decision', description: 'We identify the key purchase decision your calculator needs to support and what numbers matter most.' },
  { step: 2, title: 'Define Inputs', description: 'We design the input fields — what does the prospect know about their business that feeds the calculation?' },
  { step: 3, title: 'Build the Formula', description: 'We build the calculation logic that turns their inputs into a compelling, credible ROI projection.' },
  { step: 4, title: 'Design the Output', description: 'We design the results display — charts, breakdowns, and a clear headline number that drives action.' },
  { step: 5, title: 'Add Lead Capture', description: 'We embed a lead capture form that offers to email the full report — turning calculator users into leads.' },
  { step: 6, title: 'Personalization', description: 'We add logic to personalize the results and recommendations based on the prospect\'s inputs.' },
  { step: 7, title: 'Integration', description: 'We connect the calculator to your CRM so every lead is captured with their specific numbers.' },
  { step: 8, title: 'Testing', description: 'We test every input combination to ensure the calculator produces accurate, believable results.' },
  { step: 9, title: 'Embed & Launch', description: 'We embed the calculator on your website and set up tracking to measure engagement and conversions.' },
  { step: 10, title: 'Optimize', description: 'We review calculator performance and optimize inputs, outputs, and lead capture based on data.' },
];

const pageData: ServicePageProps = {
  slug: 'roi-calculators',
  serviceName: 'ROI Calculators',
  tagline: 'Let your prospects sell themselves with their own numbers.',
  heroHeadline: 'The Most Powerful Sales Tool You\'re Not Using',
  heroSubheadline: 'Interactive ROI calculators turn skeptical prospects into convinced buyers by showing them — in their own numbers — exactly what your product or service will do for their business.',
  heroBullets: [
    'Prospects enter their own data',
    'Calculator shows personalized ROI',
    'Lead capture built in',
    'CRM integration included',
  ],
  audiencePainTitle: 'Your Prospects Don\'t Believe Your Claims — Until They See Their Own Numbers',
  audiencePainIntro: 'Generic claims like "save 20% on costs" or "increase revenue by 30%" don\'t convert. Prospects are skeptical. But when they enter their own numbers and see a personalized ROI projection, they believe it — because they built it themselves.',
  painPoints: [
    { title: 'Generic ROI claims don\'t convert', description: 'Saying "our clients see 3x ROI" means nothing to a prospect who doesn\'t know if that applies to their situation.' },
    { title: 'Long sales cycles', description: 'Prospects need to justify the purchase internally. Without numbers, that conversation is hard.' },
    { title: 'Price objections', description: 'When prospects can\'t see the ROI, your price feels like a cost — not an investment.' },
    { title: 'Low website engagement', description: 'Static pages don\'t engage. Interactive calculators keep prospects on your site and thinking about your solution.' },
  ],
  whatWeBuildTitle: 'Every Type of ROI Calculator, Built to Convert',
  whatWeBuildItems: [
    { icon: '💰', title: 'Cost Savings Calculators', description: 'Show prospects exactly how much they\'ll save by switching to your solution vs their current approach.' },
    { icon: '📈', title: 'Revenue Growth Calculators', description: 'Project the additional revenue a prospect can expect from your product or service.' },
    { icon: '⏱️', title: 'Time Savings Calculators', description: 'Calculate hours saved per week and translate that into dollar value for the prospect.' },
    { icon: '🏠', title: 'Industry-Specific Calculators', description: 'Mortgage payment calculators, contractor estimate tools, insurance premium comparisons, and more.' },
    { icon: '🤖', title: 'AI ROI Calculators', description: 'Show businesses exactly how much an AI chatbot, agent, or automation will save or earn them.' },
    { icon: '📊', title: 'Comparison Calculators', description: 'Side-by-side comparisons that show the cost of your solution vs the cost of doing nothing.' },
  ],
  whyItMattersTitle: 'Calculators Convert 3x Better Than Static Pages',
  whyItMattersBody: 'Interactive content generates 2x more conversions than passive content. ROI calculators are the highest-converting interactive tool in B2B sales because they do something no other content can: they make the prospect do the math themselves. When a prospect enters their own numbers and sees a compelling ROI, the sale is essentially made. Your job is just to close.',
  whyItMattersStats: [
    { value: '3x', label: 'higher conversion rate vs static pages' },
    { value: '2x', label: 'more time spent on page with interactive content' },
    { value: '88%', label: 'of buyers say interactive content helps them make purchase decisions' },
    { value: '40%', label: 'shorter sales cycles when ROI is quantified upfront' },
  ],
  useCasesTitle: 'Who Uses ROI Calculators — And How',
  useCases: [
    { icon: '🤖', title: 'AI & Software Companies', description: 'Show businesses the exact dollar value of automation, chatbots, or software before they buy.' },
    { icon: '🏠', title: 'Mortgage & Real Estate', description: 'Mortgage payment calculators, home affordability tools, and investment property ROI calculators.' },
    { icon: '⚡', title: 'Solar & Energy', description: 'Show homeowners exactly how much they\'ll save on energy bills and when they\'ll break even.' },
    { icon: '🏗️', title: 'Contractors & Builders', description: 'Estimate tools that help prospects understand project costs and financing options.' },
    { icon: '💼', title: 'B2B Services', description: 'Show businesses the ROI of hiring your agency, consultant, or service provider.' },
    { icon: '🏥', title: 'Healthcare & Wellness', description: 'Insurance comparison tools, treatment cost estimators, and health savings calculators.' },
  ],
  businessOutcomesTitle: 'What Changes When You Add an ROI Calculator',
  businessOutcomes: [
    { outcome: 'Higher conversion rates', detail: 'Prospects who use your calculator convert at 3x the rate of those who don\'t.' },
    { outcome: 'Shorter sales cycles', detail: 'When ROI is clear upfront, internal approval is faster and objections are fewer.' },
    { outcome: 'Better qualified leads', detail: 'Calculator users are actively evaluating your solution — they\'re your hottest leads.' },
    { outcome: 'More data on prospects', detail: 'Every calculator submission tells you exactly what the prospect\'s situation looks like.' },
    { outcome: 'Reduced price objections', detail: 'When prospects see 10x ROI, your price becomes a no-brainer.' },
    { outcome: 'Competitive differentiation', detail: 'Most competitors don\'t have calculators. Yours will stand out immediately.' },
  ],
  kpisTitle: 'Metrics That Move When You Add an ROI Calculator',
  kpis: [
    { metric: 'Lead conversion rate', improvement: '+150–300%', timeframe: 'First 30 days' },
    { metric: 'Time on page', improvement: '+200–400%', timeframe: 'First 30 days' },
    { metric: 'Sales cycle length', improvement: '-20–40%', timeframe: '90 days' },
    { metric: 'Price objections', improvement: '-40–60%', timeframe: '90 days' },
    { metric: 'Lead quality score', improvement: '+35%', timeframe: 'Ongoing' },
    { metric: 'Close rate', improvement: '+20–35%', timeframe: '90 days' },
  ],
  howItWorksSteps: HOW_IT_WORKS,
  roiConfig: {
    inputs: [
      { id: 'monthlyVisitors', label: 'Monthly Website Visitors', defaultValue: 1000, min: 100, max: 100000, step: 100 },
      { id: 'currentConversion', label: 'Current Lead Conversion Rate (%)', defaultValue: 2, min: 0.5, max: 20, step: 0.5, suffix: '%' },
      { id: 'avgDealValue', label: 'Average Deal Value ($)', defaultValue: 2000, min: 100, max: 100000, step: 100, prefix: '$' },
    ],
    calculate: (inputs) => {
      const currentLeads = inputs.monthlyVisitors * (inputs.currentConversion / 100);
      const newConversion = inputs.currentConversion * 2.5;
      const newLeads = inputs.monthlyVisitors * (newConversion / 100);
      const additionalLeads = newLeads - currentLeads;
      const additionalRevenue = additionalLeads * inputs.avgDealValue * 0.2 * 12;
      return [
        { label: 'Current monthly leads', value: Math.round(currentLeads).toString() },
        { label: 'Estimated leads with calculator', value: Math.round(newLeads).toString() },
        { label: 'Additional leads per month', value: `+${Math.round(additionalLeads)}` },
        { label: 'Additional annual revenue (est.)', value: `$${Math.round(additionalRevenue).toLocaleString()}`, highlight: true },
      ];
    },
  },
  examples: [
    { name: 'Solar Installation Company', industry: 'Energy', result: 'Calculator leads converted at 4x the rate of contact form leads', quote: 'When prospects see their exact savings number — their specific house, their specific utility bill — they\'re ready to buy. Our calculator is our best salesperson.', isPlaceholder: true },
    { name: 'AI Automation Agency', industry: 'Technology', result: 'Sales cycle shortened from 45 days to 18 days', quote: 'Prospects used to need multiple calls to understand the ROI. Now they calculate it themselves before the first call. We close faster and with fewer objections.', isPlaceholder: true },
    { name: 'Mortgage Broker', industry: 'Finance', result: '280% increase in qualified leads from calculator page', quote: 'The mortgage calculator is our #1 lead source. People use it, see their payment options, and call us ready to move forward. It\'s transformed our business.', isPlaceholder: true },
  ],
  packages: [
    {
      name: 'Single Calculator',
      description: 'One powerful ROI calculator built for your most important conversion point.',
      features: [
        'Custom calculation logic',
        'Branded design',
        'Lead capture form',
        'Email results delivery',
        'Basic analytics',
        'Website embed code',
      ],
      cta: 'Build My Calculator',
    },
    {
      name: 'Calculator Suite',
      badge: 'Most Popular',
      description: 'Multiple calculators covering every stage of your sales funnel.',
      features: [
        'Up to 3 custom calculators',
        'CRM integration',
        'Personalized results pages',
        'PDF report generation',
        'A/B testing',
        'Advanced analytics dashboard',
        'Lead scoring integration',
      ],
      cta: 'Build My Suite',
      highlight: true,
    },
    {
      name: 'Enterprise Calculator Platform',
      description: 'A full calculator platform with custom branding and enterprise integrations.',
      features: [
        'Unlimited calculators',
        'Custom domain & white-label',
        'Salesforce/HubSpot integration',
        'Dynamic personalization',
        'API access',
        'Dedicated success manager',
      ],
      cta: 'Get Enterprise Quote',
    },
  ],
  faqs: [
    { question: 'How accurate are the ROI projections?', answer: 'We build calculators based on real industry data and your historical results. We\'re transparent about assumptions and show ranges rather than false precision.' },
    { question: 'Can the calculator capture leads?', answer: 'Yes — we build lead capture into every calculator. Prospects can enter their email to receive a detailed PDF report of their results, which goes directly into your CRM.' },
    { question: 'Can I update the calculator formulas myself?', answer: 'Yes. We build admin interfaces that let you update inputs, formulas, and copy without touching code.' },
    { question: 'How long does it take to build?', answer: 'A single calculator typically takes 2–3 weeks. A full suite takes 4–6 weeks depending on complexity.' },
    { question: 'Can the calculator work on mobile?', answer: 'Yes — every calculator we build is fully responsive and works perfectly on phones and tablets.' },
    { question: 'Can I embed it on my existing website?', answer: 'Yes. We provide embed code that works on any website platform — WordPress, Webflow, Squarespace, or custom-built sites.' },
  ],
  relatedServices: [
    { title: 'AI Websites', href: '/services/ai-websites', description: 'The site your calculator lives on' },
    { title: 'Lead Generation', href: '/services/lead-generation', description: 'Turn calculator leads into closed deals' },
    { title: 'Custom Web Apps', href: '/services/web-apps', description: 'More complex interactive tools and portals' },
    { title: 'AI Chatbots', href: '/services/ai-chatbots', description: 'Conversational lead capture alongside your calculator' },
  ],
};

export default function ROICalculators() {
  return <ServicePageTemplate {...pageData} />;
}
