import ServicePageTemplate, { ServicePageProps } from '@/components/ServicePageTemplate';

const HOW_IT_WORKS = [
  { step: 1, title: 'Brand Voice Audit', description: 'We analyze your existing content, tone, and messaging to understand your brand voice.' },
  { step: 2, title: 'Audience Research', description: 'We research your target customers — their language, pain points, objections, and desires.' },
  { step: 3, title: 'Messaging Framework', description: 'We build a core messaging framework — positioning, value propositions, and key differentiators.' },
  { step: 4, title: 'Content Strategy', description: 'We map what content you need, for which audiences, at each stage of the funnel.' },
  { step: 5, title: 'AI Training', description: 'We train AI models on your brand voice, industry terminology, and messaging guidelines.' },
  { step: 6, title: 'Content Creation', description: 'We produce the content — website copy, emails, ads, social posts, and more.' },
  { step: 7, title: 'Human Review', description: 'Every piece of AI-assisted content is reviewed and refined by our human copywriters.' },
  { step: 8, title: 'SEO Optimization', description: 'We optimize all content for search engines without sacrificing readability or conversion.' },
  { step: 9, title: 'Delivery & Revision', description: 'We deliver content and revise based on your feedback until it\'s exactly right.' },
  { step: 10, title: 'Content System', description: 'We set up a content production system so you can generate on-brand content at scale.' },
];

const pageData: ServicePageProps = {
  slug: 'ai-copywriting',
  serviceName: 'AI Copywriting & Content',
  tagline: 'Words that sell. Content that ranks. Copy that converts — at scale.',
  heroHeadline: 'Stop Staring at a Blank Page. Start Publishing Content That Works.',
  heroSubheadline: 'We combine AI speed with human strategy to produce website copy, email sequences, ad copy, social content, and blog posts that sound like you — and convert like crazy.',
  heroBullets: [
    'Website copy that converts visitors',
    'Email sequences that close deals',
    'Ad copy that stops the scroll',
    'SEO content that ranks on Google',
  ],
  audiencePainTitle: 'Great Businesses Fail Because of Bad Copy',
  audiencePainIntro: 'You can have the best product or service in the world, but if your website doesn\'t communicate it clearly, if your emails don\'t engage, and if your ads don\'t convert — you\'re invisible. Most businesses know their copy is weak. They just don\'t know how to fix it.',
  painPoints: [
    { title: 'Website copy that doesn\'t convert', description: 'Visitors land on your site, don\'t understand what you do or why it matters, and leave without contacting you.' },
    { title: 'Generic content that sounds like everyone else', description: 'Your copy says "we\'re passionate about quality" and "customer-focused." So does every competitor.' },
    { title: 'No time to create content consistently', description: 'You know you need to blog, post on social, and send emails — but you never have time to do it.' },
    { title: 'AI content that sounds robotic', description: 'You\'ve tried ChatGPT. The output is generic, doesn\'t sound like you, and doesn\'t convert.' },
  ],
  whatWeBuildTitle: 'Every Type of Content Your Business Needs',
  whatWeBuildItems: [
    { icon: '🌐', title: 'Website Copywriting', description: 'Homepage, service pages, about pages, and landing pages written to convert visitors into customers.' },
    { icon: '📧', title: 'Email Marketing', description: 'Welcome sequences, nurture campaigns, promotional emails, and automated follow-up sequences.' },
    { icon: '📱', title: 'Social Media Content', description: 'LinkedIn posts, Instagram captions, Facebook ads, and Twitter/X content that builds your audience.' },
    { icon: '📝', title: 'Blog & SEO Content', description: 'Long-form articles, how-to guides, and thought leadership content that ranks on Google.' },
    { icon: '🎯', title: 'Ad Copy', description: 'Google Ads, Facebook Ads, and LinkedIn Ads copy that stops the scroll and drives clicks.' },
    { icon: '🔄', title: 'Content Rewriting', description: 'Take your existing content and rewrite it to be clearer, more compelling, and better optimized.' },
  ],
  whyItMattersTitle: 'Words Are Your Most Valuable Business Asset',
  whyItMattersBody: 'Every touchpoint a customer has with your business involves words. Your website, your emails, your ads, your proposals — all of it is copy. The difference between a business that grows and one that stagnates is often just the quality of its messaging. Great copy doesn\'t just describe your product — it makes people feel something, believe something, and do something.',
  whyItMattersStats: [
    { value: '80%', label: 'of readers never make it past the headline' },
    { value: '3x', label: 'higher conversion rate with optimized landing page copy' },
    { value: '47%', label: 'more leads from companies that blog consistently' },
    { value: '6x', label: 'higher ROI from email marketing vs social media' },
  ],
  useCasesTitle: 'Who Uses AI Copywriting — And How',
  useCases: [
    { icon: '🏢', title: 'B2B Companies', description: 'Website copy, case studies, email sequences, and LinkedIn content that generates qualified leads.' },
    { icon: '🛒', title: 'E-Commerce', description: 'Product descriptions, email campaigns, and ad copy that drives purchases and repeat buyers.' },
    { icon: '💼', title: 'Service Businesses', description: 'Service page copy, testimonial pages, and email sequences that convert inquiries into clients.' },
    { icon: '🏠', title: 'Real Estate', description: 'Property listings, neighborhood guides, agent bios, and email campaigns that close deals.' },
    { icon: '🏥', title: 'Healthcare & Wellness', description: 'Patient-focused content that educates, builds trust, and drives appointment bookings.' },
    { icon: '🎓', title: 'Coaches & Consultants', description: 'Personal brand content, course copy, and email sequences that build authority and sell programs.' },
  ],
  businessOutcomesTitle: 'What Changes When Your Copy Works',
  businessOutcomes: [
    { outcome: 'More website conversions', detail: 'Visitors understand what you do, why it matters, and what to do next.' },
    { outcome: 'Higher email open and click rates', detail: 'Subject lines that get opened, body copy that gets clicked.' },
    { outcome: 'Better ad performance', detail: 'Lower cost per click, higher conversion rates, better ROAS.' },
    { outcome: 'Consistent content output', detail: 'Regular blog posts, social content, and emails without burning out your team.' },
    { outcome: 'Stronger brand voice', detail: 'Every piece of content sounds like you — consistent, compelling, and on-brand.' },
    { outcome: 'Google rankings', detail: 'SEO-optimized content that brings organic traffic month after month.' },
  ],
  kpisTitle: 'Metrics That Move When Your Copy Improves',
  kpis: [
    { metric: 'Website conversion rate', improvement: '+50–200%', timeframe: '30–60 days' },
    { metric: 'Email open rate', improvement: '+20–40%', timeframe: 'First campaign' },
    { metric: 'Ad click-through rate', improvement: '+30–80%', timeframe: 'First campaign' },
    { metric: 'Organic traffic', improvement: '+40–120%', timeframe: '3–6 months' },
    { metric: 'Time on page', improvement: '+60%', timeframe: '30 days' },
    { metric: 'Bounce rate', improvement: '-25–40%', timeframe: '30 days' },
  ],
  howItWorksSteps: HOW_IT_WORKS,
  roiConfig: {
    inputs: [
      { id: 'monthlyVisitors', label: 'Monthly Website Visitors', defaultValue: 2000, min: 100, max: 100000, step: 100 },
      { id: 'currentConversion', label: 'Current Conversion Rate (%)', defaultValue: 1.5, min: 0.1, max: 20, step: 0.1, suffix: '%' },
      { id: 'avgDealValue', label: 'Average Deal Value ($)', defaultValue: 1500, min: 100, max: 100000, step: 100, prefix: '$' },
    ],
    calculate: (inputs) => {
      const currentLeads = inputs.monthlyVisitors * (inputs.currentConversion / 100);
      const newConversion = inputs.currentConversion * 2.0;
      const newLeads = inputs.monthlyVisitors * (newConversion / 100);
      const additionalLeads = newLeads - currentLeads;
      const additionalRevenue = additionalLeads * inputs.avgDealValue * 0.2 * 12;
      return [
        { label: 'Current monthly leads', value: Math.round(currentLeads).toString() },
        { label: 'Estimated leads with optimized copy', value: Math.round(newLeads).toString() },
        { label: 'Additional leads per month', value: `+${Math.round(additionalLeads)}` },
        { label: 'Additional annual revenue (est.)', value: `$${Math.round(additionalRevenue).toLocaleString()}`, highlight: true },
      ];
    },
  },
  examples: [
    { name: 'SaaS Company', industry: 'Technology', result: 'Homepage rewrite increased trial signups by 180%', quote: 'We\'d been tweaking our homepage for months with no improvement. One rewrite from the team doubled our trial signups. The copy finally explained what we do in a way people understood.', isPlaceholder: true },
    { name: 'Law Firm', industry: 'Legal Services', result: 'Email sequence converted 40% of cold leads into consultations', quote: 'We had a list of leads that had gone cold. A 5-email sequence brought 40% of them back and converted them into consultations. That\'s hundreds of thousands in new business.', isPlaceholder: true },
    { name: 'E-Commerce Brand', industry: 'Retail', result: 'Product page rewrites increased conversion rate by 65%', quote: 'Our product descriptions were generic. After the rewrite, customers could actually picture themselves using the product. Sales went up immediately.', isPlaceholder: true },
  ],
  packages: [
    {
      name: 'Copy Refresh',
      description: 'Rewrite your most important pages and emails for immediate impact.',
      features: [
        'Homepage copy rewrite',
        'Up to 3 service page rewrites',
        '5-email welcome sequence',
        'Brand voice guide',
        '2 rounds of revisions',
      ],
      cta: 'Refresh My Copy',
    },
    {
      name: 'Content Engine',
      badge: 'Most Popular',
      description: 'A complete content system that produces on-brand content at scale.',
      features: [
        'Full website copy (up to 10 pages)',
        'Email marketing setup (3 sequences)',
        '4 blog posts per month',
        'Social media content calendar',
        'Ad copy (Google + Facebook)',
        'SEO keyword strategy',
        'Monthly content delivery',
      ],
      cta: 'Build My Content Engine',
      highlight: true,
    },
    {
      name: 'Brand Voice & Content Platform',
      description: 'Complete brand messaging system with ongoing content production.',
      features: [
        'Full brand messaging framework',
        'AI trained on your brand voice',
        'Unlimited content requests',
        'Dedicated content strategist',
        'Monthly strategy sessions',
        'Content performance reporting',
      ],
      cta: 'Get Full Platform',
    },
  ],
  faqs: [
    { question: 'Will the content sound like AI wrote it?', answer: 'No. We use AI to accelerate production, but every piece is reviewed and refined by human copywriters. The output sounds like you — not like a robot.' },
    { question: 'Do you write for my specific industry?', answer: 'Yes. We research your industry, your competitors, and your customers before writing a single word. We don\'t use generic templates.' },
    { question: 'Can you rewrite my existing content?', answer: 'Absolutely. Content rewriting is one of our most popular services. We take what you have and make it clearer, more compelling, and better optimized.' },
    { question: 'How long does it take?', answer: 'A homepage rewrite typically takes 1–2 weeks. A full website takes 3–4 weeks. Ongoing content delivery starts within 2 weeks of onboarding.' },
    { question: 'Do you handle SEO?', answer: 'Yes. All content is optimized for relevant keywords without sacrificing readability. We do keyword research as part of every content engagement.' },
    { question: 'What if I don\'t like the copy?', answer: 'We include revision rounds in every package. We\'ll keep refining until you\'re happy with the output.' },
  ],
  relatedServices: [
    { title: 'AI Websites', href: '/services/ai-websites', description: 'The site your copy lives on' },
    { title: 'Lead Generation', href: '/services/lead-generation', description: 'Drive traffic to your optimized copy' },
    { title: 'Logo & Brand Identity', href: '/services/brand-identity', description: 'Visual brand to match your messaging' },
    { title: 'ROI Calculators', href: '/services/roi-calculators', description: 'Interactive tools that complement your copy' },
  ],
};

export default function AICopywriting() {
  return <ServicePageTemplate {...pageData} />;
}
