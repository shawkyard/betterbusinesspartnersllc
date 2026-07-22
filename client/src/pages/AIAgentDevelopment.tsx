import ServicePageTemplate, { ServicePageProps } from '@/components/ServicePageTemplate';

const HOW_IT_WORKS = [
  { step: 1, title: 'Discover', description: 'We map your highest-value workflows — the ones that eat time, require decisions, and repeat every week.' },
  { step: 2, title: 'Map', description: 'We document every step, decision point, tool, and data source involved in the target workflow.' },
  { step: 3, title: 'Collect', description: 'We gather your existing data, credentials, API access, and business rules the agent needs to operate.' },
  { step: 4, title: 'Design', description: 'We architect the agent — its goals, tools, memory, decision logic, and escalation conditions.' },
  { step: 5, title: 'Build', description: 'We build the agent using OpenAI, Claude, or Gemini with custom tool integrations and memory systems.' },
  { step: 6, title: 'Test', description: 'We run the agent through hundreds of real scenarios, edge cases, and failure modes before deployment.' },
  { step: 7, title: 'Guardrails', description: 'We add safety rails, approval gates, and human-in-the-loop checkpoints for high-stakes decisions.' },
  { step: 8, title: 'Launch', description: 'We deploy the agent with monitoring, logging, and alerting so you always know what it\'s doing.' },
  { step: 9, title: 'Measure', description: 'We track tasks completed, time saved, errors caught, and business outcomes from day one.' },
  { step: 10, title: 'Improve', description: 'We review agent performance monthly and expand its capabilities as your business evolves.' },
];

const pageData: ServicePageProps = {
  slug: 'ai-agent-development',
  serviceName: 'AI Agent Development',
  tagline: 'Autonomous AI that thinks, decides, and acts on your behalf.',

  heroHeadline: 'AI Agents That Run Your Business While You Focus on Growing It',
  heroSubheadline: 'AI agents don\'t just answer questions — they take action. They research, decide, execute, and report back. We build custom AI agents that handle your most complex, repetitive workflows end-to-end.',
  heroBullets: [
    'Autonomous agents that complete multi-step tasks without supervision',
    'Integrates with your CRM, email, calendar, databases, and APIs',
    'Built on OpenAI, Claude, and Gemini — not locked-in platforms',
    'Full audit trail so you always know what the agent did and why',
  ],

  audiencePainTitle: 'Your Most Valuable People Are Doing Work a Machine Should Do',
  audiencePainIntro: 'The biggest bottleneck in most businesses isn\'t strategy — it\'s execution. Here\'s what that looks like when it\'s costing you:',
  painPoints: [
    { title: 'Manual data entry and reporting', description: 'Hours every week pulling data from multiple sources, formatting it, and sending reports that could be automated completely.' },
    { title: 'Complex multi-step workflows', description: 'Tasks that require checking multiple systems, making decisions, and taking actions — too complex for simple automation.' },
    { title: 'Research and prospecting', description: 'Your sales team spends 40% of their time on research that an AI agent could do in minutes.' },
    { title: 'Follow-up and outreach', description: 'Leads fall through the cracks because no one has time to follow up consistently across every channel.' },
    { title: 'Content and communication', description: 'Drafting emails, proposals, and reports takes hours that could be compressed to minutes with AI.' },
    { title: 'Monitoring and alerting', description: 'Critical business events go unnoticed because no one is watching every system 24/7.' },
  ],

  whatWeBuildTitle: 'Custom AI Agents for Every Business Function',
  whatWeBuildItems: [
    { icon: '🔍', title: 'Research Agents', description: 'Agents that scour the web, databases, and your internal data to compile research reports, competitor analysis, and market intelligence.' },
    { icon: '📧', title: 'Outreach & Follow-Up Agents', description: 'Personalized outreach agents that research prospects, craft custom messages, and follow up across email, LinkedIn, and SMS.' },
    { icon: '📊', title: 'Reporting & Analytics Agents', description: 'Agents that pull data from multiple sources, analyze trends, and deliver formatted reports to your inbox on schedule.' },
    { icon: '🤝', title: 'CRM Management Agents', description: 'Agents that update records, score leads, trigger workflows, and keep your CRM clean and current without manual input.' },
    { icon: '📝', title: 'Content Creation Agents', description: 'Agents that draft blog posts, social content, email campaigns, and proposals based on your brand voice and guidelines.' },
    { icon: '🛡️', title: 'Monitoring & Alert Agents', description: 'Agents that watch your business metrics, competitor activity, and market signals — alerting you when action is needed.' },
    { icon: '🔄', title: 'Workflow Orchestration Agents', description: 'Master agents that coordinate multiple sub-agents and tools to complete complex, multi-step business processes.' },
    { icon: '💼', title: 'Operations Agents', description: 'Agents that manage scheduling, vendor communications, order processing, and internal coordination tasks.' },
  ],

  whyItMattersTitle: 'The Gap Between AI-Enabled and AI-Left-Behind Is Growing Fast',
  whyItMattersBody: 'Companies deploying AI agents are completing in hours what used to take weeks. They\'re outpacing competitors, serving more customers, and doing it with leaner teams. The businesses that wait are not just missing an opportunity — they\'re falling further behind every month. AI agents aren\'t the future. They\'re the present competitive advantage.',
  whyItMattersStats: [
    { value: '10x', label: 'faster execution on research tasks' },
    { value: '40%', label: 'of knowledge worker time is automatable' },
    { value: '$2.6T', label: 'annual productivity value of AI agents (McKinsey)' },
    { value: '24/7', label: 'agents work without breaks, vacations, or sick days' },
  ],

  useCasesTitle: 'Real Workflows AI Agents Are Handling Right Now',
  useCases: [
    { icon: '🏢', title: 'B2B Sales Prospecting', description: 'An agent researches 500 target companies daily, identifies decision-makers, drafts personalized outreach, and logs everything in the CRM.' },
    { icon: '🏠', title: 'Real Estate Research', description: 'An agent monitors new listings, analyzes comps, drafts property summaries, and alerts agents when a match hits the market.' },
    { icon: '⚖️', title: 'Legal Document Review', description: 'An agent reviews contracts, flags non-standard clauses, summarizes key terms, and routes documents to the right attorney.' },
    { icon: '📈', title: 'Financial Reporting', description: 'An agent pulls data from QuickBooks, Stripe, and your CRM every Monday morning and delivers a formatted P&L summary.' },
    { icon: '🛒', title: 'E-commerce Operations', description: 'An agent monitors inventory, processes refund requests, updates product listings, and responds to customer inquiries.' },
    { icon: '🎯', title: 'Marketing Campaign Management', description: 'An agent monitors ad performance, adjusts budgets, generates weekly reports, and flags underperforming campaigns.' },
  ],

  businessOutcomesTitle: 'What AI Agents Deliver for Your Business',
  businessOutcomes: [
    { outcome: 'Reclaim 20–40 hours per week', detail: 'Per employee, on tasks that agents can handle autonomously.' },
    { outcome: 'Scale without hiring', detail: 'Handle 10x the volume with your current team size.' },
    { outcome: 'Eliminate human error', detail: 'Agents follow rules precisely — no forgotten steps, no typos, no off days.' },
    { outcome: 'Faster decision-making', detail: 'Real-time data synthesis means you\'re always working from current information.' },
    { outcome: 'Competitive intelligence', detail: 'Agents monitor your market 24/7 and surface insights your team would miss.' },
    { outcome: 'Compounding ROI', detail: 'Unlike employees, agents get better over time as you refine their instructions.' },
  ],

  kpisTitle: 'KPIs That Shift When You Deploy AI Agents',
  kpis: [
    { metric: 'Hours saved per employee/week', improvement: '15–40 hours', timeframe: '30–60 days' },
    { metric: 'Outreach volume', improvement: '+300–500%', timeframe: 'First 30 days' },
    { metric: 'Research time per project', improvement: '-80–90%', timeframe: 'Day 1' },
    { metric: 'CRM data accuracy', improvement: '+60–80%', timeframe: '60 days' },
    { metric: 'Report generation time', improvement: 'From days to minutes', timeframe: 'Day 1' },
    { metric: 'Lead follow-up rate', improvement: '+200–400%', timeframe: '30 days' },
  ],

  howItWorksSteps: HOW_IT_WORKS,

  roiConfig: {
    inputs: [
      { id: 'teamSize', label: 'Team Members Affected', defaultValue: 5, min: 1, max: 100, step: 1 },
      { id: 'hoursPerWeek', label: 'Hours/Week on Automatable Tasks', defaultValue: 15, min: 2, max: 60, step: 1, suffix: ' hrs' },
      { id: 'hourlyRate', label: 'Average Hourly Cost (salary + overhead)', defaultValue: 45, min: 15, max: 200, step: 5, prefix: '$' },
      { id: 'revenuePerHour', label: 'Revenue per Productive Hour', defaultValue: 150, min: 25, max: 1000, step: 25, prefix: '$' },
    ],
    calculate: (inputs) => {
      const weeklyHoursSaved = inputs.teamSize * inputs.hoursPerWeek * 0.7;
      const monthlyCostSaved = weeklyHoursSaved * 4 * inputs.hourlyRate;
      const monthlyRevenueUnlocked = weeklyHoursSaved * 4 * inputs.revenuePerHour * 0.3;
      const totalMonthlyValue = monthlyCostSaved + monthlyRevenueUnlocked;
      const annualValue = totalMonthlyValue * 12;
      return [
        { label: 'Hours saved per week', value: `${Math.round(weeklyHoursSaved)} hrs` },
        { label: 'Monthly labor cost saved', value: `$${Math.round(monthlyCostSaved).toLocaleString()}` },
        { label: 'Monthly revenue unlocked', value: `$${Math.round(monthlyRevenueUnlocked).toLocaleString()}` },
        { label: 'Total monthly value', value: `$${Math.round(totalMonthlyValue).toLocaleString()}`, highlight: true },
        { label: 'Estimated annual value', value: `$${Math.round(annualValue).toLocaleString()}`, highlight: true },
      ];
    },
  },

  examples: [
    { name: 'B2B SaaS Company', industry: 'Technology', result: 'Prospecting agent researched and contacted 2,400 leads in 30 days — work that previously took a full-time SDR 3 months', quote: 'We gave the agent our ICP and it just ran. Every morning I had a list of researched prospects with personalized outreach drafted. Our pipeline tripled in 60 days.', isPlaceholder: true },
    { name: 'Regional Accounting Firm', industry: 'Financial Services', result: 'Reporting agent saves 25 hours per week across the team — reports that took days now arrive in the inbox every Monday morning', quote: 'The agent pulls from QuickBooks, our CRM, and our project management tool and delivers a formatted weekly report. We stopped doing it manually completely.', isPlaceholder: true },
    { name: 'E-commerce Brand', industry: 'Retail', result: 'Operations agent handles 80% of customer service tickets, inventory alerts, and supplier communications autonomously', quote: 'We scaled from $200K to $800K in annual revenue without adding a single operations hire. The agents handle everything that used to require two people.', isPlaceholder: true },
  ],

  packages: [
    {
      name: 'Starter',
      description: 'A single-purpose agent for one well-defined workflow.',
      features: ['One custom AI agent', 'Up to 3 tool integrations', 'Defined workflow with guardrails', 'Basic monitoring dashboard', 'Email alerts on completion/errors', '30-day post-launch support'],
      cta: 'Start with One Agent',
    },
    {
      name: 'Growth',
      badge: 'Most Popular',
      description: 'A team of 2–4 coordinated agents handling your core workflows.',
      features: ['2–4 custom AI agents', 'Up to 8 tool integrations', 'Agent orchestration layer', 'CRM + calendar integration', 'Audit trail and logging', 'Monthly performance review', '60-day post-launch support'],
      cta: 'Build Agent Team',
      highlight: true,
    },
    {
      name: 'Advanced',
      description: 'A full agent infrastructure for complex, multi-department workflows.',
      features: ['5+ custom AI agents', 'Unlimited integrations', 'Master orchestration agent', 'Custom memory and knowledge base', 'Advanced monitoring & alerting', 'Quarterly expansion sessions', '90-day post-launch support'],
      cta: 'Build Agent Infrastructure',
    },
    {
      name: 'Custom',
      description: 'Enterprise agent systems with compliance, security, and managed operations.',
      features: ['Custom architecture design', 'Enterprise security review', 'Multi-department deployment', 'Dedicated agent engineer', 'Ongoing managed service', 'SLA-backed uptime'],
      cta: 'Talk to Us',
    },
  ],

  faqs: [
    { question: 'What\'s the difference between a chatbot and an AI agent?', answer: 'A chatbot responds to questions. An AI agent takes actions — it can browse the web, update your CRM, send emails, make decisions, and complete multi-step tasks without being prompted at each step.' },
    { question: 'What AI models do you use to build agents?', answer: 'We primarily use OpenAI (GPT-4o), Anthropic (Claude 3.5), and Google (Gemini). We choose the best model for each agent\'s specific task requirements.' },
    { question: 'How do you prevent agents from making mistakes?', answer: 'We build guardrails, approval gates, and confidence thresholds into every agent. High-stakes actions require human confirmation. Every action is logged so you can audit what the agent did.' },
    { question: 'Can agents access my existing tools and data?', answer: 'Yes. We build custom integrations with your CRM, email, calendar, databases, APIs, and any tool with an API or web interface. This is a core part of every agent build.' },
    { question: 'How long does it take to build an AI agent?', answer: 'A Starter agent typically takes 2–3 weeks. Growth packages take 4–8 weeks. Complex multi-agent systems can take 2–4 months depending on scope.' },
    { question: 'Do I need technical staff to manage the agents?', answer: 'No. We build agents with non-technical operators in mind. You\'ll get a dashboard, clear reporting, and the ability to adjust agent behavior without writing code.' },
    { question: 'What happens if an agent encounters something it can\'t handle?', answer: 'We build escalation logic into every agent. When it hits an edge case or low-confidence scenario, it pauses, logs the issue, and notifies a human for review.' },
    { question: 'Can agents work with each other?', answer: 'Yes — this is called multi-agent orchestration. A master agent can delegate tasks to specialized sub-agents, coordinate their outputs, and compile results. This is how we handle complex workflows.' },
    { question: 'Is my data secure?', answer: 'Yes. We use encrypted connections, minimal data retention policies, and can deploy agents within your own infrastructure if required. We never store your business data on third-party platforms without your consent.' },
    { question: 'What does it cost?', answer: 'Every agent is custom-scoped. Contact us for a discovery call — we\'ll assess your workflows and provide a transparent quote.' },
  ],

  relatedServices: [
    { title: 'AI Chatbots & Training Bots', href: '/ai-chatbots-training-bots', description: 'Conversational AI for customer-facing interactions' },
    { title: 'AI Lead Generation', href: '/ai-lead-generation', description: 'Agents that find, research, and qualify your ideal prospects' },
    { title: 'AI Workforce', href: '/ai-workforce', description: 'Build a full AI-powered team for your business' },
    { title: 'AI Automation', href: '/ai-automation', description: 'Connect your agents to your entire business workflow' },
    { title: 'AI Chief of Staff', href: '/ai-chief-of-staff', description: 'An AI that manages your schedule, priorities, and team' },
    { title: 'AI Consulting', href: '/ai-consulting', description: 'Strategy and roadmap for your AI transformation' },
  ],
};

export default function AIAgentDevelopment() {
  return <ServicePageTemplate {...pageData} />;
}
