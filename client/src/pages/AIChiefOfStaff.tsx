import ServicePageTemplate, { ServicePageProps } from '@/components/ServicePageTemplate';

const HOW_IT_WORKS = [
  { step: 1, title: 'Executive Onboarding', description: 'We spend the first week learning your business — goals, priorities, team, workflows, and biggest challenges.' },
  { step: 2, title: 'Priority Mapping', description: 'We map your top 3–5 strategic priorities and identify where AI and automation can accelerate each one.' },
  { step: 3, title: 'Quick Wins', description: 'We identify and implement 3–5 quick wins in the first 30 days to demonstrate immediate value.' },
  { step: 4, title: 'AI Stack Audit', description: 'We audit your current tools and identify gaps, redundancies, and opportunities to add AI.' },
  { step: 5, title: 'Team Enablement', description: 'We train your team on AI tools and workflows that make them dramatically more productive.' },
  { step: 6, title: 'Process Optimization', description: 'We redesign key processes with AI embedded — making them faster, cheaper, and more reliable.' },
  { step: 7, title: 'Strategic Initiatives', description: 'We lead or support major AI initiatives — new products, automation projects, or competitive moves.' },
  { step: 8, title: 'Vendor Management', description: 'We evaluate, negotiate, and manage AI vendors and technology partners on your behalf.' },
  { step: 9, title: 'Board & Investor Reporting', description: 'We prepare AI strategy updates for boards, investors, and key stakeholders.' },
  { step: 10, title: 'Ongoing Leadership', description: 'Monthly strategy sessions, quarterly reviews, and always-on access for urgent decisions.' },
];

const pageData: ServicePageProps = {
  slug: 'ai-chief-of-staff',
  serviceName: 'AI Chief of Staff',
  tagline: 'Senior AI leadership for your business — without the enterprise price tag.',
  heroHeadline: 'Your Business Needs an AI Leader. You Can\'t Afford to Wait.',
  heroSubheadline: 'We serve as your Fractional AI Officer — providing senior-level AI strategy, implementation oversight, team enablement, and ongoing leadership that keeps your business ahead of the curve.',
  heroBullets: [
    'Senior AI strategy & leadership',
    'Team training & enablement',
    'AI initiative oversight',
    'Vendor evaluation & management',
  ],
  audiencePainTitle: 'AI Is Moving Too Fast to Navigate Without a Guide',
  audiencePainIntro: 'Every week there\'s a new AI tool, a new capability, a new competitive threat. Most business owners are trying to navigate this alone — reading articles, watching demos, and making expensive guesses. An AI Chief of Staff changes that.',
  painPoints: [
    { title: 'No one owns AI in your organization', description: 'Everyone is experimenting with AI tools individually, but there\'s no strategy, no coordination, and no accountability for results.' },
    { title: 'Can\'t afford a full-time AI executive', description: 'A Chief AI Officer costs $300K–$500K per year. Most businesses can\'t justify that — but they still need the leadership.' },
    { title: 'AI initiatives that don\'t get implemented', description: 'You\'ve identified AI opportunities but they sit on a list because no one has the time or expertise to drive them forward.' },
    { title: 'Falling behind competitors', description: 'Your competitors are moving fast with AI. Without dedicated leadership, you\'re always reacting instead of leading.' },
  ],
  whatWeBuildTitle: 'Senior AI Leadership Across Every Area of Your Business',
  whatWeBuildItems: [
    { icon: '🗺️', title: 'AI Strategy & Roadmap', description: 'A clear, prioritized AI strategy aligned with your business goals — updated quarterly as the landscape evolves.' },
    { icon: '🚀', title: 'Initiative Leadership', description: 'We lead or co-lead major AI initiatives from concept through implementation and measurement.' },
    { icon: '👥', title: 'Team Enablement', description: 'We train your team on AI tools, workflows, and best practices — making every person more productive.' },
    { icon: '🔍', title: 'Vendor Evaluation', description: 'We evaluate AI tools and vendors objectively — so you invest in what works, not what\'s hyped.' },
    { icon: '📊', title: 'Performance Measurement', description: 'We define KPIs for every AI initiative and report on ROI to leadership and stakeholders.' },
    { icon: '🤝', title: 'Executive Advisory', description: 'Always-on access for strategic decisions, vendor negotiations, and competitive intelligence.' },
  ],
  whyItMattersTitle: 'AI Leadership Is the Difference Between Winning and Falling Behind',
  whyItMattersBody: 'The companies winning with AI aren\'t the ones with the biggest budgets — they\'re the ones with the clearest strategy and the best execution. An AI Chief of Staff gives you the senior leadership to make the right decisions, avoid expensive mistakes, and move faster than competitors who are navigating this alone. It\'s the highest-leverage investment you can make in your business right now.',
  whyItMattersStats: [
    { value: '3x', label: 'faster AI adoption with dedicated leadership' },
    { value: '$300K+', label: 'cost of a full-time Chief AI Officer' },
    { value: '70%', label: 'of AI initiatives fail without proper leadership' },
    { value: '40%', label: 'competitive advantage gap between AI leaders and laggards' },
  ],
  useCasesTitle: 'Who Needs an AI Chief of Staff',
  useCases: [
    { icon: '🏢', title: 'Growing SMBs', description: 'Businesses with 10–200 employees that need AI leadership but can\'t justify a full-time hire.' },
    { icon: '👔', title: 'Founders & CEOs', description: 'Leaders who need a trusted AI advisor to help them navigate decisions and stay ahead of the curve.' },
    { icon: '💰', title: 'PE-Backed Companies', description: 'Portfolio companies that need to demonstrate AI-driven efficiency and growth to investors.' },
    { icon: '🏥', title: 'Healthcare Organizations', description: 'Medical practices and healthcare companies navigating AI in a regulated environment.' },
    { icon: '⚖️', title: 'Professional Services', description: 'Law firms, accounting firms, and consultancies that need AI to compete with larger players.' },
    { icon: '🏗️', title: 'Traditional Industries', description: 'Manufacturing, construction, and other traditional businesses that know AI matters but don\'t know where to start.' },
  ],
  businessOutcomesTitle: 'What Changes With an AI Chief of Staff',
  businessOutcomes: [
    { outcome: 'Clear AI direction', detail: 'Everyone in your organization knows the AI strategy and their role in it.' },
    { outcome: 'Faster implementation', detail: 'AI initiatives move from idea to production 3x faster with dedicated leadership.' },
    { outcome: 'Better investment decisions', detail: 'Stop wasting money on tools that don\'t deliver. Every AI investment is evaluated and justified.' },
    { outcome: 'More capable team', detail: 'Your team learns to work with AI effectively, multiplying their output.' },
    { outcome: 'Competitive intelligence', detail: 'Stay ahead of what competitors are doing with AI in your industry.' },
    { outcome: 'Board-ready AI narrative', detail: 'Communicate your AI strategy clearly to investors, partners, and stakeholders.' },
  ],
  kpisTitle: 'What We Deliver as Your AI Chief of Staff',
  kpis: [
    { metric: 'AI opportunities identified', improvement: '10–30 in first 30 days', timeframe: 'Month 1' },
    { metric: 'Quick wins implemented', improvement: '3–5 in first 60 days', timeframe: 'Month 2' },
    { metric: 'Team AI adoption rate', improvement: '80%+ within 90 days', timeframe: 'Month 3' },
    { metric: 'AI initiative completion rate', improvement: '3x vs self-managed', timeframe: 'Ongoing' },
    { metric: 'ROI on AI investments', improvement: 'Measured & reported monthly', timeframe: 'Ongoing' },
    { metric: 'Competitive positioning', improvement: 'Measurable advantage', timeframe: '6 months' },
  ],
  howItWorksSteps: HOW_IT_WORKS,
  roiConfig: {
    inputs: [
      { id: 'revenue', label: 'Annual Revenue ($)', defaultValue: 2000000, min: 200000, max: 100000000, step: 100000, prefix: '$' },
      { id: 'employees', label: 'Number of Employees', defaultValue: 25, min: 5, max: 500, step: 5 },
    ],
    calculate: (inputs) => {
      const productivityGain = inputs.employees * 60000 * 0.20;
      const revenueUplift = inputs.revenue * 0.10;
      const totalValue = productivityGain + revenueUplift;
      const serviceCost = 60000;
      const roi = Math.round(totalValue / serviceCost);
      return [
        { label: 'Productivity gains (20% per employee)', value: `$${Math.round(productivityGain).toLocaleString()}` },
        { label: 'Revenue uplift from AI initiatives (10%)', value: `$${Math.round(revenueUplift).toLocaleString()}` },
        { label: 'Total annual value created', value: `$${Math.round(totalValue).toLocaleString()}`, highlight: true },
        { label: 'ROI on AI Chief of Staff', value: `${roi}x`, highlight: true },
      ];
    },
  },
  examples: [
    { name: 'Regional Healthcare Group', industry: 'Healthcare', result: 'AI strategy delivered $1.8M in efficiency gains in year one', quote: 'Having a dedicated AI leader changed everything. We went from scattered experiments to a coordinated strategy. The ROI in year one was 12x our investment.', isPlaceholder: true },
    { name: 'Professional Services Firm', industry: 'Consulting', result: 'AI tools increased billable capacity by 40% without adding headcount', quote: 'Our AI Chief of Staff identified 15 opportunities in the first month. We\'ve implemented 8 of them and the productivity gains are real and measurable.', isPlaceholder: true },
    { name: 'Manufacturing Company', industry: 'Manufacturing', result: 'Won 3 enterprise contracts by demonstrating AI-driven efficiency', quote: 'Enterprise clients are asking about our AI capabilities in every sales conversation now. Having a clear strategy and a leader behind it has been a competitive differentiator.', isPlaceholder: true },
  ],
  packages: [
    {
      name: 'AI Strategy Sprint',
      description: 'A focused 30-day engagement to build your AI strategy and identify quick wins.',
      features: [
        'AI readiness assessment',
        'Priority opportunity mapping',
        '12-month AI roadmap',
        'Quick win identification',
        'Team AI training session',
        'Executive presentation',
      ],
      cta: 'Start Sprint',
    },
    {
      name: 'Fractional AI Officer',
      badge: 'Most Popular',
      description: 'Ongoing AI leadership — strategy, implementation oversight, and team enablement.',
      features: [
        'Monthly strategy sessions',
        'Initiative leadership & oversight',
        'Team training & enablement',
        'Vendor evaluation & management',
        'Quarterly roadmap reviews',
        'Always-on advisory access',
        'Board/investor reporting',
      ],
      cta: 'Get My AI Officer',
      highlight: true,
    },
    {
      name: 'Embedded AI Leader',
      description: 'Deep integration with your team — part-time executive presence driving AI transformation.',
      features: [
        'Everything in Fractional',
        '2 days/week on-site or virtual',
        'Direct team management',
        'P&L accountability for AI initiatives',
        'Hiring & vendor contract support',
        'Custom AI tool development',
      ],
      cta: 'Get Embedded Leader',
    },
  ],
  faqs: [
    { question: 'How is this different from AI consulting?', answer: 'Consulting gives you a plan. An AI Chief of Staff gives you ongoing leadership. We don\'t just advise — we drive implementation, manage vendors, train your team, and are accountable for results.' },
    { question: 'How much time do you spend with our business?', answer: 'The Fractional AI Officer engagement includes monthly strategy sessions, weekly check-ins, and always-on access for urgent questions. The Embedded option includes 2 days per week of direct presence.' },
    { question: 'Do you work with our existing team?', answer: 'Yes. We work alongside your leadership team and existing staff — not instead of them. We bring AI expertise; you bring business knowledge. Together we move faster.' },
    { question: 'What if we need to implement something you recommend?', answer: 'We can implement it ourselves or work with your team to do it. Many clients use us for both strategy and implementation.' },
    { question: 'How do you measure success?', answer: 'We define specific KPIs at the start of every engagement — productivity gains, cost savings, revenue impact, and initiative completion rates. We report on these monthly.' },
    { question: 'Can we start with a short-term engagement?', answer: 'Yes. The AI Strategy Sprint is a 30-day engagement with no ongoing commitment. Most clients continue to the Fractional AI Officer after seeing the value.' },
  ],
  relatedServices: [
    { title: 'AI Strategy & Consulting', href: '/services/ai-consulting', description: 'One-time strategy engagements' },
    { title: 'AI Training for Teams', href: '/ai-training', description: 'Train your team on AI tools and workflows' },
    { title: 'AI Agent Development', href: '/services/ai-agents', description: 'Build the AI agents your strategy calls for' },
    { title: 'Business Automation', href: '/services/automation', description: 'Implement automation across your business' },
  ],
};

export default function AIChiefOfStaff() {
  return <ServicePageTemplate {...pageData} />;
}
