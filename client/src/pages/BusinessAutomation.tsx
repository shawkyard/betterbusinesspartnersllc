import ServicePageTemplate, { ServicePageProps } from '@/components/ServicePageTemplate';

const HOW_IT_WORKS = [
  { step: 1, title: 'Process Audit', description: 'We map every manual task your team does — data entry, follow-ups, reporting, scheduling, and more.' },
  { step: 2, title: 'ROI Prioritization', description: 'We rank automation opportunities by time saved, error reduction, and revenue impact.' },
  { step: 3, title: 'Tool Selection', description: 'We choose the right automation stack — Zapier, Make, n8n, or custom code — based on your needs.' },
  { step: 4, title: 'Workflow Design', description: 'We design every automation flow with error handling, fallbacks, and notification logic.' },
  { step: 5, title: 'Integration Mapping', description: 'We connect your CRM, email, calendar, accounting, and other tools into unified workflows.' },
  { step: 6, title: 'Build & Configure', description: 'We build and configure every automation, testing each step before it goes live.' },
  { step: 7, title: 'Testing', description: 'We run hundreds of test scenarios to ensure automations work correctly in every situation.' },
  { step: 8, title: 'Training', description: 'We train your team on how to monitor, adjust, and extend the automations we build.' },
  { step: 9, title: 'Launch', description: 'We go live with a phased rollout, monitoring closely for the first 30 days.' },
  { step: 10, title: 'Optimize', description: 'We review automation performance monthly and add new workflows as your business grows.' },
];

const pageData: ServicePageProps = {
  slug: 'automation',
  serviceName: 'Business Automation',
  tagline: 'Stop doing manually what a machine can do better, faster, and cheaper.',
  heroHeadline: 'Automate the Work That\'s Eating Your Day',
  heroSubheadline: 'We identify, design, and build custom automation workflows that eliminate repetitive tasks, reduce errors, and free your team to focus on what actually grows your business.',
  heroBullets: [
    'CRM, email, and calendar automation',
    'Lead follow-up on autopilot',
    'Reporting and data sync automated',
    'Scales without adding headcount',
  ],
  audiencePainTitle: 'Your Team Is Doing Work That Should Be Automated',
  audiencePainIntro: 'The average employee spends 19% of their workweek on repetitive, manual tasks that could be automated. That\'s nearly one full day per week, per person — wasted on copy-pasting, sending follow-up emails, and updating spreadsheets.',
  painPoints: [
    { title: 'Manual data entry between systems', description: 'Your team copies data from one tool to another all day. Every copy is a chance for an error and a waste of time.' },
    { title: 'Leads falling through the cracks', description: 'New leads come in, get logged manually, and sometimes never get followed up because someone forgot or got busy.' },
    { title: 'Reporting that takes hours', description: 'Someone spends hours every week pulling data from multiple sources to build reports that could be generated automatically.' },
    { title: 'Disconnected tools that don\'t talk to each other', description: 'Your CRM, email platform, calendar, and accounting software all operate in silos, creating duplicate work.' },
  ],
  whatWeBuildTitle: 'Automation That Runs Your Business While You Sleep',
  whatWeBuildItems: [
    { icon: '📧', title: 'Lead Follow-Up Automation', description: 'New leads automatically get a personalized email sequence, SMS follow-up, and CRM entry — within seconds of submission.' },
    { icon: '📊', title: 'Automated Reporting', description: 'Weekly and monthly reports generated and emailed automatically — no manual data pulling required.' },
    { icon: '🔄', title: 'CRM & Data Sync', description: 'Your CRM, email platform, calendar, and accounting tools stay in sync automatically — no copy-pasting.' },
    { icon: '📅', title: 'Appointment & Booking Automation', description: 'Confirmations, reminders, follow-ups, and rescheduling handled automatically for every appointment.' },
    { icon: '💰', title: 'Invoice & Payment Automation', description: 'Invoices generated, sent, and followed up automatically. Payments reconciled without manual intervention.' },
    { icon: '🤖', title: 'AI-Powered Workflows', description: 'Intelligent automations that use AI to categorize, respond, prioritize, and route tasks based on content.' },
  ],
  whyItMattersTitle: 'Automation Is the Competitive Advantage You Can\'t Ignore',
  whyItMattersBody: 'Your competitors who automate can serve more customers with fewer people, respond faster, make fewer errors, and scale without proportional cost increases. Automation isn\'t about replacing people — it\'s about making your people 10x more effective. Every hour saved on manual work is an hour that can go toward growth, strategy, and customer relationships.',
  whyItMattersStats: [
    { value: '19%', label: 'of workweek lost to manual repetitive tasks' },
    { value: '10x', label: 'more output per employee with automation' },
    { value: '90%', label: 'reduction in data entry errors' },
    { value: '$50K+', label: 'average annual savings for a 10-person team' },
  ],
  useCasesTitle: 'Who Uses Business Automation — And How',
  useCases: [
    { icon: '🏠', title: 'Home Services', description: 'Leads from the website automatically get a quote request, follow-up sequence, and appointment booking — without anyone touching a keyboard.' },
    { icon: '⚖️', title: 'Law Firms', description: 'New client inquiries trigger intake forms, conflict checks, retainer agreements, and calendar invites — all automated.' },
    { icon: '🏥', title: 'Medical Practices', description: 'Appointment reminders, intake forms, post-visit follow-ups, and review requests all run on autopilot.' },
    { icon: '🏗️', title: 'Contractors', description: 'Estimates, contracts, project updates, and invoice reminders sent automatically at every stage of the job.' },
    { icon: '💼', title: 'Agencies & Consultants', description: 'Client onboarding, project kickoffs, weekly updates, and invoicing all automated to save hours every week.' },
    { icon: '🛒', title: 'E-Commerce', description: 'Order confirmations, shipping updates, review requests, and abandoned cart recovery all running 24/7.' },
  ],
  businessOutcomesTitle: 'What Changes When You Automate',
  businessOutcomes: [
    { outcome: 'More time for high-value work', detail: 'Your team stops doing data entry and starts doing strategy, sales, and service.' },
    { outcome: 'Zero leads fall through the cracks', detail: 'Every lead gets followed up, every time, within seconds.' },
    { outcome: 'Fewer errors', detail: 'Automated processes are 90%+ more accurate than manual ones.' },
    { outcome: 'Faster response times', detail: 'Customers get instant confirmations, follow-ups, and updates.' },
    { outcome: 'Scale without hiring', detail: 'Handle 3x the volume with the same team size.' },
    { outcome: 'Real-time visibility', detail: 'Automated reporting gives you a live view of your business at all times.' },
  ],
  kpisTitle: 'Metrics That Move When You Automate',
  kpis: [
    { metric: 'Time spent on manual tasks', improvement: '-60–80%', timeframe: 'First 30 days' },
    { metric: 'Lead response time', improvement: 'From hours to seconds', timeframe: 'Day 1' },
    { metric: 'Data entry errors', improvement: '-85–95%', timeframe: 'First 30 days' },
    { metric: 'Revenue per employee', improvement: '+25–40%', timeframe: '90 days' },
    { metric: 'Customer follow-up rate', improvement: '100% (vs ~60% manual)', timeframe: 'Day 1' },
    { metric: 'Reporting time', improvement: '-90%', timeframe: 'First 30 days' },
  ],
  howItWorksSteps: HOW_IT_WORKS,
  roiConfig: {
    inputs: [
      { id: 'employees', label: 'Number of Employees', defaultValue: 5, min: 1, max: 500, step: 1 },
      { id: 'hourlyRate', label: 'Average Hourly Rate ($)', defaultValue: 25, min: 10, max: 200, step: 5, prefix: '$' },
      { id: 'hoursWasted', label: 'Hours/Week on Manual Tasks (per person)', defaultValue: 8, min: 1, max: 40, step: 1 },
    ],
    calculate: (inputs) => {
      const weeklyWaste = inputs.employees * inputs.hoursWasted * inputs.hourlyRate;
      const annualWaste = weeklyWaste * 52;
      const automationSavings = annualWaste * 0.70;
      return [
        { label: 'Weekly cost of manual tasks', value: `$${Math.round(weeklyWaste).toLocaleString()}` },
        { label: 'Annual cost of manual tasks', value: `$${Math.round(annualWaste).toLocaleString()}` },
        { label: 'Estimated annual savings (70% automation)', value: `$${Math.round(automationSavings).toLocaleString()}`, highlight: true },
        { label: 'Hours saved per year', value: `${Math.round(inputs.employees * inputs.hoursWasted * 52 * 0.70).toLocaleString()} hours`, highlight: true },
      ];
    },
  },
  examples: [
    { name: 'HVAC Company', industry: 'Home Services', result: 'Saved 25 hours/week on scheduling and follow-ups', quote: 'We used to have someone manually sending appointment reminders and following up on quotes. Now it\'s all automatic. We\'ve closed 30% more jobs just because we follow up faster.', isPlaceholder: true },
    { name: 'Marketing Agency', industry: 'Professional Services', result: 'Client onboarding time cut from 3 days to 2 hours', quote: 'New clients used to require a ton of manual setup — contracts, kickoff calls, project setup. Now it\'s all triggered automatically when they sign. It\'s been transformative.', isPlaceholder: true },
    { name: 'Medical Practice', industry: 'Healthcare', result: 'No-show rate dropped 55% with automated reminders', quote: 'We were losing thousands of dollars a week to no-shows. Automated reminders via text and email cut that dramatically. The ROI was immediate.', isPlaceholder: true },
  ],
  packages: [
    {
      name: 'Starter Automation',
      description: 'Automate your most painful manual process and see immediate results.',
      features: [
        '1 core automation workflow',
        'Up to 3 app integrations',
        'Error handling & notifications',
        'Documentation & training',
        '30-day post-launch support',
      ],
      cta: 'Start Automating',
    },
    {
      name: 'Growth Automation',
      badge: 'Most Popular',
      description: 'A full automation suite covering lead management, reporting, and operations.',
      features: [
        'Up to 5 automation workflows',
        'Unlimited app integrations',
        'AI-powered routing & categorization',
        'Custom reporting dashboard',
        'Team training session',
        '90-day post-launch support',
      ],
      cta: 'Build My Automation',
      highlight: true,
    },
    {
      name: 'Enterprise Automation',
      description: 'Full-scale automation across every department with ongoing management.',
      features: [
        'Unlimited automation workflows',
        'Custom API integrations',
        'AI-powered decision logic',
        'Dedicated automation manager',
        'Monthly optimization reviews',
        '12-month managed service',
      ],
      cta: 'Get Enterprise Quote',
    },
  ],
  faqs: [
    { question: 'What tools do you use for automation?', answer: 'We work with Zapier, Make (formerly Integromat), n8n, and custom code depending on your needs. We choose the right tool for your use case, not the one we\'re most comfortable with.' },
    { question: 'Do I need to change my existing software?', answer: 'Usually not. We connect your existing tools together. If a tool doesn\'t have a good integration, we build a custom connector.' },
    { question: 'What if an automation breaks?', answer: 'We build error handling and notifications into every workflow. If something breaks, you\'ll know immediately and we\'ll fix it fast.' },
    { question: 'How long does it take to set up?', answer: 'A single workflow can be live in 1–2 weeks. A full automation suite typically takes 4–8 weeks depending on complexity and the number of integrations.' },
    { question: 'Can you automate AI tasks?', answer: 'Yes. We build AI-powered automations that use GPT-4 or Claude to categorize emails, draft responses, summarize documents, and make routing decisions.' },
    { question: 'What happens if I add new software later?', answer: 'We can extend your automations to include new tools at any time. Most integrations take 1–3 days to add.' },
  ],
  relatedServices: [
    { title: 'AI Agents', href: '/services/ai-agents', description: 'Autonomous AI that takes actions, not just triggers' },
    { title: 'AI Chatbots', href: '/services/ai-chatbots', description: 'Automate customer conversations' },
    { title: 'Custom Web Apps', href: '/services/web-apps', description: 'Build the platform your automations run on' },
    { title: 'CRM Integration', href: '/services/ai-agents', description: 'Connect your CRM to everything else' },
  ],
};

export default function BusinessAutomation() {
  return <ServicePageTemplate {...pageData} />;
}
