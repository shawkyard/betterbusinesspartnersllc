import ServicePageTemplate, { ServicePageProps } from '@/components/ServicePageTemplate';

const HOW_IT_WORKS = [
  { step: 1, title: 'Discover', description: 'We audit your current customer touchpoints, FAQs, and support tickets to understand what your bot needs to handle.' },
  { step: 2, title: 'Map', description: 'We map every conversation flow — greetings, objections, escalations, bookings, and edge cases.' },
  { step: 3, title: 'Collect', description: 'We gather your existing knowledge base, product info, pricing, and policies to train the bot.' },
  { step: 4, title: 'Design', description: 'We design the conversation UX — tone, personality, fallback responses, and handoff triggers.' },
  { step: 5, title: 'Build', description: 'We build the chatbot using OpenAI or Claude, integrated with your CRM, calendar, or helpdesk.' },
  { step: 6, title: 'Test', description: 'We run hundreds of test conversations to catch gaps, wrong answers, and poor flows.' },
  { step: 7, title: 'Guardrails', description: 'We add safety filters, topic restrictions, and escalation logic to keep the bot on-brand and on-task.' },
  { step: 8, title: 'Launch', description: 'We deploy the bot to your website, SMS, or messaging platform with a soft rollout.' },
  { step: 9, title: 'Measure', description: 'We track containment rate, CSAT, escalation rate, and conversion metrics from day one.' },
  { step: 10, title: 'Improve', description: 'We review conversation logs monthly and retrain the bot to handle new questions and scenarios.' },
];

const pageData: ServicePageProps = {
  slug: 'ai-chatbots-training-bots',
  serviceName: 'AI Chatbots & Training Bots',
  tagline: 'Answer every question. Capture every lead. Never miss a customer.',

  heroHeadline: 'AI Chatbots That Work Harder Than Your Best Employee',
  heroSubheadline: 'Your customers ask questions at 2am on Sunday. Your chatbot answers instantly, qualifies the lead, books the appointment, and hands off to your team — all without you lifting a finger.',
  heroBullets: [
    'Handles FAQs, bookings, and lead capture 24/7',
    'Trained on your business, your voice, your products',
    'Integrates with your CRM, calendar, and helpdesk',
    'Escalates to a human when it matters most',
  ],

  audiencePainTitle: 'Your Business Is Losing Leads While You Sleep',
  audiencePainIntro: 'Most small and mid-size businesses lose 40–60% of potential customers simply because no one was available to answer a question. Here\'s what that looks like in the real world:',
  painPoints: [
    { title: 'Missed after-hours inquiries', description: 'A prospect visits your site at 9pm, has a question, gets no answer, and books your competitor by morning.' },
    { title: 'Repetitive support tickets', description: 'Your team spends hours answering the same 20 questions every week instead of doing high-value work.' },
    { title: 'Slow response times', description: 'Studies show 78% of customers buy from whoever responds first. If you\'re not first, you\'re losing.' },
    { title: 'No lead qualification', description: 'You\'re spending sales time on tire-kickers instead of buyers who are ready to move.' },
    { title: 'Inconsistent messaging', description: 'Different team members give different answers, creating confusion and eroding trust.' },
    { title: 'High support costs', description: 'Hiring more support staff is expensive. A well-trained chatbot handles volume without adding headcount.' },
  ],

  whatWeBuildTitle: 'Custom AI Chatbots Built for Your Business',
  whatWeBuildItems: [
    { icon: '💬', title: 'Website Chat Widget', description: 'A branded chat widget that lives on your site, answers questions, and captures leads around the clock.' },
    { icon: '📅', title: 'Appointment Booking Bot', description: 'Connects to your calendar and lets customers self-schedule without phone tag or email chains.' },
    { icon: '🎓', title: 'Training & Onboarding Bots', description: 'Internal bots that train new employees, answer HR questions, and walk through SOPs step by step.' },
    { icon: '🛒', title: 'E-commerce Support Bot', description: 'Handles order tracking, returns, product questions, and upsells — reducing support tickets by up to 70%.' },
    { icon: '🏥', title: 'Industry-Specific Bots', description: 'Custom-trained for healthcare, legal, real estate, home services, and more — with compliance guardrails built in.' },
    { icon: '📱', title: 'SMS & Messaging Bots', description: 'Chatbots that work via text message, WhatsApp, or Facebook Messenger — meeting customers where they are.' },
    { icon: '🔗', title: 'CRM-Integrated Bots', description: 'Every conversation is logged, leads are scored, and follow-ups are triggered automatically in your CRM.' },
    { icon: '🧠', title: 'Knowledge Base Bots', description: 'Trained on your documentation, manuals, and policies — so customers and staff get accurate answers instantly.' },
  ],

  whyItMattersTitle: 'The Businesses That Win Are the Ones That Respond First',
  whyItMattersBody: 'AI chatbots aren\'t a gimmick — they\'re a competitive advantage. When your competitor is still sleeping, your bot is qualifying leads, booking appointments, and building trust with prospects. The ROI is measurable, the setup is one-time, and the results compound over time. Every business that deploys a well-trained chatbot reports the same thing: they wish they\'d done it sooner.',
  whyItMattersStats: [
    { value: '78%', label: 'of customers buy from the first responder' },
    { value: '67%', label: 'of consumers prefer self-service over calling' },
    { value: '30%', label: 'average reduction in support costs' },
    { value: '3x', label: 'more leads captured after hours' },
  ],

  useCasesTitle: 'Who Uses AI Chatbots — And How',
  useCases: [
    { icon: '🏠', title: 'Home Services', description: 'A plumbing company\'s bot handles after-hours emergency requests, books service calls, and upsells maintenance plans — all while the owner sleeps.' },
    { icon: '💆', title: 'Salons & Spas', description: 'Clients book appointments, ask about services, and get reminders via chatbot — reducing no-shows by 40%.' },
    { icon: '⚖️', title: 'Law Firms', description: 'A bot pre-qualifies potential clients, collects case details, and schedules consultations — saving attorneys 10+ hours per week.' },
    { icon: '🏥', title: 'Medical Practices', description: 'Patients ask about services, insurance, and availability without calling. The bot books appointments and sends intake forms automatically.' },
    { icon: '🏗️', title: 'Contractors', description: 'A remodeling company\'s bot collects project details, provides ballpark estimates, and books site visits — converting 3x more website visitors.' },
    { icon: '📚', title: 'Education & Coaching', description: 'Course creators use training bots to deliver onboarding, answer student questions, and guide learners through curriculum 24/7.' },
  ],

  businessOutcomesTitle: 'What Changes When You Deploy a Chatbot',
  businessOutcomes: [
    { outcome: 'More leads captured', detail: 'Your bot engages every visitor, not just the ones who fill out a form.' },
    { outcome: 'Faster response times', detail: 'Instant answers instead of hours-long email delays.' },
    { outcome: 'Lower support costs', detail: 'Fewer tickets, fewer calls, less staff time on repetitive questions.' },
    { outcome: 'Higher conversion rates', detail: 'Qualified leads move faster when their questions are answered immediately.' },
    { outcome: 'Consistent brand voice', detail: 'Every customer gets the same accurate, on-brand response every time.' },
    { outcome: 'Scalable customer service', detail: 'Handle 10x the volume without 10x the headcount.' },
  ],

  kpisTitle: 'Metrics That Move When You Deploy AI Chatbots',
  kpis: [
    { metric: 'Lead capture rate', improvement: '+35–60%', timeframe: 'First 30 days' },
    { metric: 'Support ticket volume', improvement: '-40–70%', timeframe: '60–90 days' },
    { metric: 'Response time', improvement: 'From hours to seconds', timeframe: 'Day 1' },
    { metric: 'Appointment bookings', improvement: '+25–45%', timeframe: 'First 60 days' },
    { metric: 'Customer satisfaction (CSAT)', improvement: '+15–30 points', timeframe: '90 days' },
    { metric: 'Cost per support interaction', improvement: '-50–80%', timeframe: '90 days' },
  ],

  howItWorksSteps: HOW_IT_WORKS,

  roiConfig: {
    inputs: [
      { id: 'monthlyVisitors', label: 'Monthly Website Visitors', defaultValue: 2000, min: 100, max: 50000, step: 100 },
      { id: 'currentLeadRate', label: 'Current Lead Rate (%)', defaultValue: 2, min: 0.5, max: 20, step: 0.5, suffix: '%' },
      { id: 'avgDealValue', label: 'Average Deal Value', defaultValue: 1500, min: 100, max: 50000, step: 100, prefix: '$' },
      { id: 'closeRate', label: 'Lead-to-Close Rate (%)', defaultValue: 20, min: 5, max: 80, step: 5, suffix: '%' },
    ],
    calculate: (inputs) => {
      const currentLeads = inputs.monthlyVisitors * (inputs.currentLeadRate / 100);
      const newLeadRate = inputs.currentLeadRate * 1.45;
      const newLeads = inputs.monthlyVisitors * (newLeadRate / 100);
      const additionalLeads = newLeads - currentLeads;
      const additionalRevenue = additionalLeads * (inputs.closeRate / 100) * inputs.avgDealValue;
      const annualRevenue = additionalRevenue * 12;
      return [
        { label: 'Current monthly leads', value: Math.round(currentLeads).toString() },
        { label: 'Estimated leads with chatbot', value: Math.round(newLeads).toString() },
        { label: 'Additional leads per month', value: `+${Math.round(additionalLeads)}` },
        { label: 'Additional monthly revenue', value: `$${Math.round(additionalRevenue).toLocaleString()}`, highlight: true },
        { label: 'Estimated annual revenue lift', value: `$${Math.round(annualRevenue).toLocaleString()}`, highlight: true },
      ];
    },
  },

  examples: [
    { name: 'Artecore Salon', industry: 'Beauty & Wellness', result: 'Booking bot reduced phone calls by 60% and increased appointment bookings by 38%', quote: 'Our chatbot handles all the "what are your hours?" and "do you do balayage?" questions so my staff can focus on clients in the chair. It\'s been a game changer.', isPlaceholder: true },
    { name: 'Home Services Company', industry: 'Plumbing & HVAC', result: 'After-hours bot captured 23 additional leads per month that previously went to voicemail', quote: 'We used to lose so many leads after 6pm. Now the bot qualifies them, gets their info, and I call them back in the morning. We\'ve closed deals we never would have seen.', isPlaceholder: true },
    { name: 'Regional Law Firm', industry: 'Legal Services', result: 'Intake bot reduced consultation scheduling time from 3 days to same-day', quote: 'The bot asks all the right questions before the consultation. By the time I get on the call, I already know if they\'re a good fit. It\'s made my practice dramatically more efficient.', isPlaceholder: true },
  ],

  packages: [
    {
      name: 'Starter',
      description: 'A focused chatbot for one primary use case — lead capture, FAQ, or booking.',
      features: ['Single-purpose chatbot', 'Up to 50 trained Q&A pairs', 'Website embed', 'Email lead notifications', 'Basic analytics dashboard', '30-day post-launch support'],
      cta: 'Start with Starter',
    },
    {
      name: 'Growth',
      badge: 'Most Popular',
      description: 'A multi-flow bot that handles leads, FAQs, bookings, and CRM integration.',
      features: ['Multi-flow conversation design', 'Up to 200 trained Q&A pairs', 'CRM integration (HubSpot, Salesforce, etc.)', 'Calendar booking integration', 'Human handoff triggers', 'Monthly optimization review', '60-day post-launch support'],
      cta: 'Get Growth Package',
      highlight: true,
    },
    {
      name: 'Advanced',
      description: 'A fully custom AI assistant with deep integrations and ongoing training.',
      features: ['Unlimited conversation flows', 'Full knowledge base training', 'Multi-channel deployment (web, SMS, Messenger)', 'Custom CRM + helpdesk integrations', 'Advanced analytics & reporting', 'Quarterly retraining sessions', '90-day post-launch support'],
      cta: 'Build Advanced Bot',
    },
    {
      name: 'Custom',
      description: 'Enterprise-grade bots for complex workflows, multiple departments, or white-label needs.',
      features: ['Custom architecture & integrations', 'Multi-department or multi-brand support', 'Compliance & security review', 'Dedicated project manager', 'Ongoing managed service option', 'SLA-backed support'],
      cta: 'Talk to Us',
    },
  ],

  faqs: [
    { question: 'How is this different from a basic FAQ widget?', answer: 'A basic FAQ widget shows static answers. Our AI chatbots understand natural language, handle follow-up questions, remember context within a conversation, and take actions like booking appointments or logging leads in your CRM.' },
    { question: 'What AI models do you use?', answer: 'We primarily build on OpenAI (GPT-4) and Anthropic (Claude), choosing the best model for your use case. We never use proprietary locked-in platforms — you own your bot.' },
    { question: 'How long does it take to build and launch?', answer: 'A Starter bot typically launches in 1–2 weeks. Growth and Advanced bots take 3–6 weeks depending on integration complexity and the amount of content to train.' },
    { question: 'Can the bot book appointments on my calendar?', answer: 'Yes. We integrate with Google Calendar, Calendly, Acuity, and most major scheduling platforms. The bot checks real-time availability and books without any manual intervention.' },
    { question: 'What happens when the bot doesn\'t know the answer?', answer: 'We build escalation logic into every bot. When confidence is low, the bot gracefully hands off to a human via email, SMS, or live chat — and logs the unanswered question for future training.' },
    { question: 'Can I train the bot on my own documents?', answer: 'Yes. We can train on PDFs, Word docs, your website content, knowledge base articles, and more. The more context you provide, the more accurate the bot becomes.' },
    { question: 'Will the bot sound like a robot?', answer: 'No. We spend significant time on tone, personality, and conversation design. Your bot will sound like a knowledgeable, friendly version of your brand — not a generic AI.' },
    { question: 'Is there ongoing maintenance required?', answer: 'We recommend monthly reviews to update the bot with new products, policies, or FAQs. We offer managed maintenance plans or can train your team to do it themselves.' },
    { question: 'Can I use the bot for internal employee training?', answer: 'Absolutely. Training bots are one of our most popular use cases — onboarding new hires, answering HR questions, walking through SOPs, and quizzing employees on procedures.' },
    { question: 'What does it cost?', answer: 'AI chatbots start at $199 down + $99/mo as an add-on to any website plan. Setup includes training, integration, and testing. Text us at 801-624-8688 to get started.' },
  ],

  relatedServices: [
    { title: 'AI Agent Development', href: '/ai-agent-development', description: 'Autonomous agents that take actions, not just answer questions' },
    { title: 'AI Lead Generation', href: '/ai-lead-generation', description: 'Outbound AI systems that find and qualify your ideal customers' },
    { title: 'AI Virtual Assistant', href: '/ai-virtual-assistant', description: 'A dedicated AI assistant for your team\'s daily operations' },
    { title: 'Website Design & Development', href: '/websites', description: 'The platform your chatbot lives on — built to convert' },
    { title: 'AI Automation', href: '/ai-automation', description: 'Connect your chatbot to your entire business workflow' },
    { title: 'ROI Calculators', href: '/roi-calculators', description: 'Interactive calculators that help prospects see their own ROI' },
  ],
};

export default function AIChatbotsTrainingBots() {
  return <ServicePageTemplate {...pageData} />;
}
