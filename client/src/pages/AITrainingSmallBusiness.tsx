import ServicePageTemplate, { ServicePageProps } from '@/components/ServicePageTemplate';

const HOW_IT_WORKS = [
  { step: 1, title: 'Discover', description: 'We assess your team\'s current AI knowledge, the tools you\'re already using, and where AI could have the biggest impact.' },
  { step: 2, title: 'Map', description: 'We map your business workflows to identify the top 10 tasks where AI training will deliver immediate ROI.' },
  { step: 3, title: 'Collect', description: 'We gather your existing processes, templates, and examples to build training materials specific to your business.' },
  { step: 4, title: 'Design', description: 'We design a custom training curriculum — hands-on, practical, and built around your actual work.' },
  { step: 5, title: 'Build', description: 'We build training materials, prompt libraries, and AI tool setups tailored to your team and industry.' },
  { step: 6, title: 'Test', description: 'We run a pilot session with your team, gather feedback, and refine the curriculum before full rollout.' },
  { step: 7, title: 'Guardrails', description: 'We establish AI usage policies, quality review processes, and guidelines to keep your team productive and safe.' },
  { step: 8, title: 'Launch', description: 'We deliver live training sessions — in-person or virtual — with hands-on exercises using real business scenarios.' },
  { step: 9, title: 'Measure', description: 'We track time saved, tasks automated, and team confidence scores before and after training.' },
  { step: 10, title: 'Improve', description: 'We provide follow-up sessions, updated materials, and ongoing support as AI tools evolve.' },
];

const pageData: ServicePageProps = {
  slug: 'ai-training-small-business',
  serviceName: 'AI Training for Small Business',
  tagline: 'Teach your team to use AI — and watch productivity multiply.',

  heroHeadline: 'Stop Watching Your Competitors Use AI While You\'re Still Doing Everything Manually',
  heroSubheadline: 'AI tools are everywhere, but most small business owners and teams don\'t know how to use them effectively. We deliver hands-on, practical AI training that turns your team into power users — starting with the tasks that matter most to your business.',
  heroBullets: [
    'Custom training built around your actual business workflows',
    'Hands-on sessions with real tools: ChatGPT, Claude, Gemini, and more',
    'Prompt libraries and templates your team keeps and uses immediately',
    'Ongoing support as AI tools evolve — you\'re never left behind',
  ],

  audiencePainTitle: 'Your Team Is Overwhelmed, Undertrained, and Falling Behind',
  audiencePainIntro: 'AI is moving fast. Most small businesses are struggling to keep up — not because they don\'t want to use AI, but because they don\'t know where to start or how to use it effectively:',
  painPoints: [
    { title: 'No idea where to start', description: 'There are hundreds of AI tools. Your team doesn\'t know which ones to use, how to use them, or which ones are worth paying for.' },
    { title: 'Generic prompts get generic results', description: 'Your team has tried ChatGPT but gets mediocre output because they don\'t know how to prompt effectively.' },
    { title: 'Fear of being replaced', description: 'Team members resist AI because they\'re worried about their jobs — instead of learning to use it as a superpower.' },
    { title: 'No consistent AI strategy', description: 'Different team members use different tools in different ways, creating inconsistent quality and wasted effort.' },
    { title: 'Wasted subscriptions', description: 'You\'re paying for AI tools that nobody is using to their full potential.' },
    { title: 'Competitors are pulling ahead', description: 'Other businesses in your industry are using AI to work faster, cheaper, and better — and the gap is growing.' },
  ],

  whatWeBuildTitle: 'AI Training Programs Built for Your Business',
  whatWeBuildItems: [
    { icon: '🎯', title: 'Custom Prompt Libraries', description: 'A library of proven prompts for your most common tasks — writing, research, analysis, customer communication, and more.' },
    { icon: '📋', title: 'Workflow-Specific Training', description: 'Training sessions built around your actual workflows — not generic AI theory.' },
    { icon: '🛠️', title: 'Tool Setup & Configuration', description: 'We set up ChatGPT, Claude, Gemini, and other tools with custom instructions, personas, and integrations for your business.' },
    { icon: '📚', title: 'AI Policy & Guidelines', description: 'A clear AI usage policy for your team — what to use, when, how to review outputs, and what to never share with AI.' },
    { icon: '🎓', title: 'Live Training Sessions', description: 'Interactive workshops where your team practices on real tasks with immediate feedback and coaching.' },
    { icon: '📹', title: 'Recorded Training Library', description: 'All sessions recorded and organized so new hires can onboard and team members can review anytime.' },
    { icon: '🔄', title: 'Ongoing Updates', description: 'Monthly check-ins and updated materials as AI tools evolve — so your team stays current.' },
    { icon: '💡', title: 'AI Opportunity Audit', description: 'A full audit of your business to identify every place AI could save time, reduce costs, or improve quality.' },
  ],

  whyItMattersTitle: 'The ROI of AI Training Is Immediate and Compounding',
  whyItMattersBody: 'A team member who knows how to use AI effectively can do in 1 hour what used to take 4. That\'s not an exaggeration — it\'s what we see consistently across every business we train. The investment in AI training pays back in the first week and compounds every month as your team gets better. The businesses that train their teams now will have an insurmountable advantage over those that wait.',
  whyItMattersStats: [
    { value: '4x', label: 'productivity increase for AI-trained knowledge workers' },
    { value: '2.5 hrs', label: 'saved per employee per day with proper AI usage' },
    { value: '90%', label: 'of employees say AI training increased job satisfaction' },
    { value: '1 week', label: 'average time to see measurable ROI from training' },
  ],

  useCasesTitle: 'Who Gets the Most From AI Training',
  useCases: [
    { icon: '✍️', title: 'Marketing & Content Teams', description: 'Learn to produce 10x more content — blog posts, social media, email campaigns, ad copy — in the same amount of time.' },
    { icon: '📞', title: 'Sales Teams', description: 'Use AI to research prospects, personalize outreach, draft proposals, and follow up faster than ever before.' },
    { icon: '💬', title: 'Customer Service Teams', description: 'Train AI to draft responses, summarize tickets, and handle routine inquiries — freeing reps for complex issues.' },
    { icon: '📊', title: 'Operations & Admin', description: 'Automate report generation, data analysis, scheduling, and communication tasks that eat hours every week.' },
    { icon: '🏥', title: 'Healthcare Practices', description: 'Train staff to use AI for documentation, patient communication, and administrative tasks — compliantly.' },
    { icon: '🏠', title: 'Real Estate Teams', description: 'Use AI to write listings, research properties, draft contracts, and communicate with clients at scale.' },
  ],

  businessOutcomesTitle: 'What Happens After Your Team Is AI-Trained',
  businessOutcomes: [
    { outcome: 'Immediate productivity gains', detail: 'Most teams save 2–4 hours per person per day within the first week.' },
    { outcome: 'Better quality output', detail: 'AI-assisted work is more consistent, more thorough, and better written than manual work.' },
    { outcome: 'Higher team morale', detail: 'Teams love AI training — it makes their jobs easier and more interesting.' },
    { outcome: 'Competitive advantage', detail: 'Your team can outproduce competitors who haven\'t trained yet.' },
    { outcome: 'Reduced hiring pressure', detail: 'AI-trained teams do more with the same headcount — delaying or eliminating the need to hire.' },
    { outcome: 'Culture of innovation', detail: 'Once your team sees what\'s possible, they keep finding new ways to use AI.' },
  ],

  kpisTitle: 'What Changes After AI Training',
  kpis: [
    { metric: 'Time spent on repetitive tasks', improvement: '-50–75%', timeframe: 'First 2 weeks' },
    { metric: 'Content production volume', improvement: '+300–500%', timeframe: 'First 30 days' },
    { metric: 'Email response time', improvement: '-60–80%', timeframe: 'First week' },
    { metric: 'Report generation time', improvement: '-70–90%', timeframe: 'First week' },
    { metric: 'Employee satisfaction score', improvement: '+20–35 points', timeframe: '30 days' },
    { metric: 'Revenue per employee', improvement: '+30–80%', timeframe: '90 days' },
  ],

  howItWorksSteps: HOW_IT_WORKS,

  roiConfig: {
    inputs: [
      { id: 'teamSize', label: 'Team Members to Train', defaultValue: 5, min: 1, max: 50, step: 1 },
      { id: 'hoursPerDay', label: 'Hours/Day on AI-Automatable Tasks', defaultValue: 3, min: 0.5, max: 8, step: 0.5, suffix: ' hrs' },
      { id: 'hourlyRate', label: 'Average Hourly Cost per Employee', defaultValue: 35, min: 15, max: 150, step: 5, prefix: '$' },
      { id: 'efficiencyGain', label: 'Expected Efficiency Gain (%)', defaultValue: 50, min: 20, max: 80, step: 5, suffix: '%' },
    ],
    calculate: (inputs) => {
      const dailyHoursSaved = inputs.teamSize * inputs.hoursPerDay * (inputs.efficiencyGain / 100);
      const monthlyHoursSaved = dailyHoursSaved * 22;
      const monthlyCostSaved = monthlyHoursSaved * inputs.hourlyRate;
      const annualCostSaved = monthlyCostSaved * 12;
      return [
        { label: 'Daily hours saved (team total)', value: `${dailyHoursSaved.toFixed(1)} hrs` },
        { label: 'Monthly hours saved', value: `${Math.round(monthlyHoursSaved)} hrs` },
        { label: 'Monthly cost saved', value: `$${Math.round(monthlyCostSaved).toLocaleString()}`, highlight: true },
        { label: 'Annual cost saved', value: `$${Math.round(annualCostSaved).toLocaleString()}`, highlight: true },
      ];
    },
  },

  examples: [
    { name: 'Marketing Agency', industry: 'Marketing Services', result: 'Team of 6 trained on AI content creation — monthly output tripled with no new hires', quote: 'After training, our team went from producing 8 blog posts a month to 30. The quality actually improved because AI handles the research and drafting, and our writers focus on editing and strategy.', isPlaceholder: true },
    { name: 'Property Management Company', industry: 'Real Estate', result: 'Admin team trained on AI — saved 25 hours per week on tenant communications and reporting', quote: 'Our property manager used to spend 3 hours every Monday on reports. Now AI does it in 15 minutes. She uses the time to actually talk to tenants and solve problems.', isPlaceholder: true },
    { name: 'Dental Practice', industry: 'Healthcare', result: 'Front desk team trained on AI for patient communications — response time cut from 4 hours to 20 minutes', quote: 'We were skeptical about AI in a healthcare setting. But the training showed us exactly how to use it safely — for drafting, not deciding. Our team loves it now.', isPlaceholder: true },
  ],

  packages: [
    {
      name: 'Starter',
      description: 'A focused half-day training session for a small team.',
      features: ['Half-day live training (4 hours)', 'Up to 5 team members', 'Custom prompt library (20 prompts)', 'AI tool setup for your business', 'Recording of session', '30-day email support'],
      cta: 'Book Starter Training',
    },
    {
      name: 'Growth',
      badge: 'Most Popular',
      description: 'A full-day intensive with workflow-specific training and ongoing support.',
      features: ['Full-day live training (8 hours)', 'Up to 15 team members', 'Custom prompt library (50+ prompts)', 'Workflow-specific breakout sessions', 'AI policy document', 'Recorded training library', '60-day follow-up support'],
      cta: 'Book Growth Training',
      highlight: true,
    },
    {
      name: 'Advanced',
      description: 'Multi-session training program with custom curriculum and ongoing coaching.',
      features: ['3-session training program', 'Unlimited team members', 'Custom curriculum per department', 'AI opportunity audit', 'Tool integrations and setup', 'Monthly coaching calls for 3 months', 'Updated materials as tools evolve'],
      cta: 'Build Training Program',
    },
    {
      name: 'Custom',
      description: 'Enterprise AI training with ongoing managed learning and certification.',
      features: ['Custom enterprise curriculum', 'Train-the-trainer program', 'AI governance and policy framework', 'Ongoing learning management', 'Quarterly curriculum updates', 'Dedicated training manager'],
      cta: 'Talk to Us',
    },
  ],

  faqs: [
    { question: 'Do my employees need to be tech-savvy to benefit?', answer: 'No. We design training for non-technical users. If your team can use email and Google, they can learn to use AI effectively. We start from the basics and build from there.' },
    { question: 'Which AI tools do you train on?', answer: 'We focus on the most practical tools for small business: ChatGPT, Claude, Gemini, Perplexity, and industry-specific tools relevant to your business. We don\'t train on tools for the sake of it — we focus on what delivers ROI.' },
    { question: 'Is the training in-person or virtual?', answer: 'Both options are available. Virtual training via Zoom is most common. In-person training is available for teams in the Salt Lake City area or for groups willing to cover travel costs.' },
    { question: 'How do you customize training for our industry?', answer: 'Before every training, we conduct a workflow audit. We build all examples, prompts, and exercises around your actual business tasks — not generic scenarios.' },
    { question: 'What if AI tools change after our training?', answer: 'AI tools evolve constantly. Our Growth and Advanced packages include updated materials and follow-up sessions. We also send monthly updates to all training clients about significant changes.' },
    { question: 'Can you train our team on using AI with our specific software?', answer: 'Yes. We can train on AI features within tools you already use (like Salesforce Einstein, HubSpot AI, Microsoft Copilot) as well as standalone AI tools.' },
    { question: 'How do we handle data privacy and security in AI training?', answer: 'We cover AI data privacy in every training — what to share, what never to share, how to use AI without exposing sensitive client or business data.' },
    { question: 'What\'s the ROI of AI training?', answer: 'Most teams save 2–4 hours per person per day within the first week. At even $25/hour, a 5-person team saving 2 hours each saves $250/day — that\'s $65,000/year in recovered productivity.' },
    { question: 'Can you train just one or two people?', answer: 'Yes. We offer 1-on-1 coaching for business owners and executives who want personalized AI training for their specific role and workflows.' },
    { question: 'What does it cost?', answer: 'Training packages start at a few hundred dollars for a focused session and scale based on team size, duration, and ongoing support needs. Contact us for a custom quote.' },
  ],

  relatedServices: [
    { title: 'AI Workforce', href: '/ai-workforce', description: 'Deploy AI workers to handle the tasks your team learns to automate' },
    { title: 'AI Consulting', href: '/ai-consulting', description: 'Strategic AI roadmap for your entire business' },
    { title: 'AI Agent Development', href: '/ai-agent-development', description: 'Custom AI agents for your most complex workflows' },
    { title: 'AI Chatbots & Training Bots', href: '/ai-chatbots-training-bots', description: 'AI-powered training bots for employee onboarding' },
    { title: 'AI Virtual Assistant', href: '/ai-virtual-assistant', description: 'An AI assistant your trained team can work alongside' },
    { title: 'AI Automation', href: '/ai-automation', description: 'Automate the workflows your team identifies in training' },
  ],
};

export default function AITrainingSmallBusiness() {
  return <ServicePageTemplate {...pageData} />;
}
