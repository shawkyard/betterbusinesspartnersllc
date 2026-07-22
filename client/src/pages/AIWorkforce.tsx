import ServicePageTemplate, { ServicePageProps } from '@/components/ServicePageTemplate';

const HOW_IT_WORKS = [
  { step: 1, title: 'Discover', description: 'We audit every role and function in your business to identify where AI workers can replace or augment human effort.' },
  { step: 2, title: 'Map', description: 'We map your org chart and workflows to design an AI workforce architecture that mirrors your real operations.' },
  { step: 3, title: 'Collect', description: 'We gather your SOPs, templates, data sources, and business rules that each AI worker needs to operate.' },
  { step: 4, title: 'Design', description: 'We design each AI worker\'s role, responsibilities, tools, and escalation conditions.' },
  { step: 5, title: 'Build', description: 'We build each AI worker with custom integrations, memory, and decision logic tailored to their function.' },
  { step: 6, title: 'Test', description: 'We run each worker through real scenarios, edge cases, and stress tests before deployment.' },
  { step: 7, title: 'Guardrails', description: 'We implement oversight systems, approval workflows, and audit trails for every AI worker.' },
  { step: 8, title: 'Launch', description: 'We deploy your AI workforce in a phased rollout, starting with the highest-impact roles.' },
  { step: 9, title: 'Measure', description: 'We track output quality, task completion rates, and business impact across your entire AI workforce.' },
  { step: 10, title: 'Improve', description: 'We expand capabilities, add new AI workers, and continuously optimize performance as your business grows.' },
];

const pageData: ServicePageProps = {
  slug: 'ai-workforce',
  serviceName: 'AI Workforce',
  tagline: 'Build a team of AI workers that never sleeps, never quits, and scales instantly.',

  heroHeadline: 'Replace Repetitive Roles With an AI Workforce That Scales Without Limits',
  heroSubheadline: 'Imagine having a marketing coordinator, sales researcher, customer service rep, data analyst, and operations manager — all working 24/7, never calling in sick, and getting better every month. That\'s your AI workforce.',
  heroBullets: [
    'AI workers for every business function — sales, marketing, ops, support',
    'Each worker is trained on your SOPs, brand voice, and business rules',
    'Scales instantly — add capacity without hiring, training, or managing',
    'Full oversight and audit trail — you\'re always in control',
  ],

  audiencePainTitle: 'Hiring Is Expensive. Training Takes Forever. Turnover Kills Momentum.',
  audiencePainIntro: 'Growing a business through headcount alone is one of the most expensive and fragile strategies. Here\'s what most business owners are dealing with:',
  painPoints: [
    { title: 'Hiring costs are out of control', description: 'The average cost to hire and onboard a new employee is $4,000–$20,000. And that\'s before salary, benefits, and management overhead.' },
    { title: 'Turnover destroys institutional knowledge', description: 'When an employee leaves, they take their training, processes, and client relationships with them.' },
    { title: 'Scaling requires proportional headcount', description: 'To double revenue, you feel like you need to double your team. AI breaks that equation.' },
    { title: 'Repetitive work is killing morale', description: 'Your best people are doing work that a machine should do — and they\'re burning out because of it.' },
    { title: 'Inconsistent execution', description: 'Different employees do the same task differently, creating quality control nightmares.' },
    { title: 'Capacity constraints limit growth', description: 'You\'re turning away business or delivering slower because you don\'t have enough people.' },
  ],

  whatWeBuildTitle: 'AI Workers for Every Department',
  whatWeBuildItems: [
    { icon: '📣', title: 'AI Marketing Coordinator', description: 'Manages content calendars, drafts social posts, writes email campaigns, and reports on performance — all on autopilot.' },
    { icon: '🔍', title: 'AI Sales Researcher', description: 'Researches prospects, builds lead lists, personalizes outreach, and keeps your CRM updated without manual input.' },
    { icon: '💬', title: 'AI Customer Service Rep', description: 'Handles tier-1 support tickets, answers FAQs, processes returns, and escalates complex issues to humans.' },
    { icon: '📊', title: 'AI Data Analyst', description: 'Pulls data from multiple sources, identifies trends, builds reports, and surfaces actionable insights on schedule.' },
    { icon: '📅', title: 'AI Operations Coordinator', description: 'Manages scheduling, vendor communications, project tracking, and internal coordination tasks.' },
    { icon: '✍️', title: 'AI Content Writer', description: 'Produces blog posts, case studies, product descriptions, and ad copy in your brand voice at scale.' },
    { icon: '📱', title: 'AI Social Media Manager', description: 'Creates, schedules, and monitors social content across all platforms — responding to comments and tracking engagement.' },
    { icon: '🧾', title: 'AI Finance Assistant', description: 'Reconciles transactions, generates invoices, tracks expenses, and prepares financial summaries.' },
  ],

  whyItMattersTitle: 'The Companies That Win Will Be the Ones That Figured Out AI Leverage',
  whyItMattersBody: 'We\'re entering an era where a 10-person company with the right AI workforce can outcompete a 100-person company without one. The leverage is real, the technology is ready, and the businesses deploying it now are building moats that will be very hard to close. The question isn\'t whether to build an AI workforce — it\'s whether you do it before or after your competitors.',
  whyItMattersStats: [
    { value: '85M', label: 'jobs displaced by AI by 2025 (WEF)' },
    { value: '97M', label: 'new AI-augmented roles created (WEF)' },
    { value: '40%', label: 'of work tasks are automatable today' },
    { value: '3–5x', label: 'productivity multiplier for AI-augmented teams' },
  ],

  useCasesTitle: 'What an AI Workforce Looks Like in Practice',
  useCases: [
    { icon: '🏢', title: 'Lean Startup', description: 'A 3-person startup deploys AI workers for marketing, customer support, and data analysis — operating like a 15-person company from day one.' },
    { icon: '🏗️', title: 'Construction Company', description: 'AI workers handle bid research, subcontractor communications, project updates, and client reporting — freeing the owner to focus on site work.' },
    { icon: '🏥', title: 'Medical Practice', description: 'AI workers manage appointment reminders, insurance follow-ups, patient intake, and billing queries — reducing admin staff by 40%.' },
    { icon: '🛒', title: 'E-commerce Brand', description: 'AI workers handle customer service, inventory alerts, supplier communications, and marketing campaigns — scaling to 10x volume without new hires.' },
    { icon: '🏠', title: 'Real Estate Agency', description: 'AI workers research listings, draft property descriptions, follow up with leads, and manage transaction checklists for every deal.' },
    { icon: '📚', title: 'Online Education', description: 'AI workers onboard students, answer curriculum questions, grade assignments, and send progress reports — at any scale.' },
  ],

  businessOutcomesTitle: 'The Business Impact of an AI Workforce',
  businessOutcomes: [
    { outcome: 'Scale revenue without scaling headcount', detail: 'Grow 2–5x without proportional hiring costs.' },
    { outcome: 'Eliminate turnover risk', detail: 'AI workers don\'t quit, get poached, or take maternity leave.' },
    { outcome: 'Consistent execution at scale', detail: 'Every task done the same way, every time, according to your SOPs.' },
    { outcome: 'Faster time-to-market', detail: 'Launch campaigns, products, and initiatives faster with AI execution.' },
    { outcome: 'Redirect human talent', detail: 'Your people focus on strategy, relationships, and creativity — not repetitive execution.' },
    { outcome: 'Lower cost per output', detail: 'AI workers cost a fraction of human equivalents for the same volume of work.' },
  ],

  kpisTitle: 'KPIs That Transform With an AI Workforce',
  kpis: [
    { metric: 'Revenue per employee', improvement: '+200–500%', timeframe: '6–12 months' },
    { metric: 'Content output volume', improvement: '+400–800%', timeframe: '30 days' },
    { metric: 'Customer response time', improvement: 'From hours to seconds', timeframe: 'Day 1' },
    { metric: 'Operational cost per task', improvement: '-60–80%', timeframe: '90 days' },
    { metric: 'Lead follow-up consistency', improvement: '100% (vs. ~40% human)', timeframe: '30 days' },
    { metric: 'Reporting cycle time', improvement: 'From days to minutes', timeframe: 'Day 1' },
  ],

  howItWorksSteps: HOW_IT_WORKS,

  roiConfig: {
    inputs: [
      { id: 'rolesReplaced', label: 'Roles Partially Automated', defaultValue: 3, min: 1, max: 20, step: 1 },
      { id: 'avgSalary', label: 'Average Annual Salary per Role', defaultValue: 55000, min: 30000, max: 200000, step: 5000, prefix: '$' },
      { id: 'automationPct', label: 'Estimated Automation % per Role', defaultValue: 50, min: 20, max: 90, step: 5, suffix: '%' },
      { id: 'revenueGrowth', label: 'Expected Revenue Growth from Freed Capacity (%)', defaultValue: 25, min: 5, max: 100, step: 5, suffix: '%' },
    ],
    calculate: (inputs) => {
      const annualLaborSaved = inputs.rolesReplaced * inputs.avgSalary * (inputs.automationPct / 100);
      const currentRevenue = 500000;
      const revenueGrowthValue = currentRevenue * (inputs.revenueGrowth / 100);
      const totalAnnualValue = annualLaborSaved + revenueGrowthValue;
      const monthlyValue = totalAnnualValue / 12;
      return [
        { label: 'Annual labor cost saved', value: `$${Math.round(annualLaborSaved).toLocaleString()}` },
        { label: 'Estimated revenue growth value', value: `$${Math.round(revenueGrowthValue).toLocaleString()}` },
        { label: 'Monthly combined value', value: `$${Math.round(monthlyValue).toLocaleString()}`, highlight: true },
        { label: 'Annual combined value', value: `$${Math.round(totalAnnualValue).toLocaleString()}`, highlight: true },
      ];
    },
  },

  examples: [
    { name: 'Digital Marketing Agency', industry: 'Marketing Services', result: 'AI workforce handles content creation, reporting, and client communications — agency scaled from 8 to 40 clients with same team size', quote: 'We literally 5x\'d our client capacity without hiring a single person. The AI workers handle all the execution while our team focuses on strategy and client relationships.', isPlaceholder: true },
    { name: 'E-commerce Brand', industry: 'Retail', result: 'AI workforce manages customer service, inventory, and marketing — operating costs reduced by 45% while revenue grew 180%', quote: 'I used to have 6 people handling operations. Now I have 2 people and an AI workforce. We do more volume, faster, with fewer errors. The ROI is insane.', isPlaceholder: true },
    { name: 'Professional Services Firm', industry: 'Consulting', result: 'AI research and reporting workers save 30+ hours per week across the team — billable hours increased by 35%', quote: 'The AI workers do all the research, data pulling, and report formatting. Our consultants spend their time on analysis and client work — which is what they\'re paid for.', isPlaceholder: true },
  ],

  packages: [
    {
      name: 'Starter',
      description: 'Deploy 1–2 AI workers for your highest-impact functions.',
      features: ['1–2 AI workers', 'Up to 4 tool integrations each', 'Defined SOPs and workflows', 'Basic monitoring dashboard', 'Monthly performance review', '30-day post-launch support'],
      cta: 'Start Your AI Workforce',
    },
    {
      name: 'Growth',
      badge: 'Most Popular',
      description: 'A coordinated team of 3–5 AI workers covering your core operations.',
      features: ['3–5 AI workers', 'Cross-worker coordination', 'Up to 10 tool integrations', 'Custom SOPs and brand voice training', 'Oversight dashboard', 'Quarterly expansion planning', '60-day post-launch support'],
      cta: 'Build Your AI Team',
      highlight: true,
    },
    {
      name: 'Advanced',
      description: 'A full AI department covering multiple business functions.',
      features: ['6–10 AI workers', 'Department-level orchestration', 'Unlimited integrations', 'Custom knowledge bases per worker', 'Advanced analytics and reporting', 'Monthly optimization sessions', '90-day post-launch support'],
      cta: 'Build Full AI Department',
    },
    {
      name: 'Custom',
      description: 'Enterprise AI workforce with compliance, security, and managed operations.',
      features: ['Unlimited AI workers', 'Enterprise architecture', 'Security and compliance review', 'Dedicated workforce engineer', 'Ongoing managed service', 'SLA-backed performance'],
      cta: 'Talk to Us',
    },
  ],

  faqs: [
    { question: 'What\'s the difference between an AI workforce and simple automation?', answer: 'Simple automation follows rigid rules. AI workers use large language models to understand context, make decisions, handle exceptions, and adapt to new situations — much closer to how a human employee thinks.' },
    { question: 'Can AI workers really replace human employees?', answer: 'For repetitive, rule-based, and research-heavy tasks — yes, substantially. For tasks requiring deep human judgment, empathy, or physical presence — AI workers augment rather than replace. Most businesses find a hybrid approach works best.' },
    { question: 'How do you ensure AI workers follow our brand voice and SOPs?', answer: 'We train each AI worker on your specific documentation, examples, and guidelines. We also build review workflows so you can catch and correct any deviations during the initial deployment period.' },
    { question: 'What tools can AI workers integrate with?', answer: 'Any tool with an API — including Salesforce, HubSpot, Slack, Gmail, Google Workspace, QuickBooks, Shopify, Zapier, and hundreds more. We build custom integrations for tools without standard APIs.' },
    { question: 'How long does it take to deploy an AI workforce?', answer: 'A 2-worker Starter package typically deploys in 3–4 weeks. A full Growth package takes 6–10 weeks. We phase deployments to minimize disruption and maximize learning.' },
    { question: 'Who manages the AI workers after launch?', answer: 'We provide a management dashboard and training for your team. We also offer ongoing managed service packages where we handle all maintenance, updates, and optimization.' },
    { question: 'What happens when an AI worker makes a mistake?', answer: 'Every AI worker has error detection, logging, and escalation built in. Mistakes are flagged, reviewed, and used to improve the worker\'s performance. High-stakes actions require human approval.' },
    { question: 'Is this secure? What about sensitive business data?', answer: 'We use enterprise-grade security practices, encrypted connections, and minimal data retention. We can also deploy within your own infrastructure for maximum control.' },
    { question: 'Can we start small and expand?', answer: 'Absolutely. Most clients start with 1–2 workers in the highest-impact area and expand as they see results. We design every deployment to be modular and expandable.' },
    { question: 'What does it cost?', answer: 'Pricing depends on the number of workers, complexity of integrations, and ongoing service needs. Contact us for a custom quote after a discovery call.' },
  ],

  relatedServices: [
    { title: 'AI Agent Development', href: '/ai-agent-development', description: 'Custom autonomous agents for complex workflows' },
    { title: 'AI Chief of Staff', href: '/ai-chief-of-staff', description: 'An AI that manages your priorities and coordinates your team' },
    { title: 'AI Automation', href: '/ai-automation', description: 'Connect your AI workforce to your entire business stack' },
    { title: 'AI Consulting', href: '/ai-consulting', description: 'Strategy and roadmap for your AI transformation' },
    { title: 'AI Training for Small Business', href: '/ai-training-small-business', description: 'Train your team to work alongside AI effectively' },
    { title: 'AI Virtual Assistant', href: '/ai-virtual-assistant', description: 'A dedicated AI assistant for executive-level support' },
  ],
};

export default function AIWorkforce() {
  return <ServicePageTemplate {...pageData} />;
}
