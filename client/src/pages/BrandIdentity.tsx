import ServicePageTemplate, { ServicePageProps } from '@/components/ServicePageTemplate';

const HOW_IT_WORKS = [
  { step: 1, title: 'Brand Discovery', description: 'We learn your business, values, target customers, and competitive landscape through a structured discovery process.' },
  { step: 2, title: 'Market Research', description: 'We analyze your competitors\' visual identities to ensure yours stands out — not blends in.' },
  { step: 3, title: 'Concept Development', description: 'We develop 3 distinct brand directions, each with a different visual approach and rationale.' },
  { step: 4, title: 'Logo Design', description: 'We design your primary logo, alternate versions, and icon/favicon in multiple formats.' },
  { step: 5, title: 'Color System', description: 'We develop a complete color palette — primary, secondary, and accent colors — with usage guidelines.' },
  { step: 6, title: 'Typography', description: 'We select and pair typefaces that reinforce your brand personality across all touchpoints.' },
  { step: 7, title: 'Brand Elements', description: 'We design supporting elements — patterns, icons, photography style, and graphic treatments.' },
  { step: 8, title: 'Brand Guidelines', description: 'We compile everything into a comprehensive brand guide that ensures consistency across all uses.' },
  { step: 9, title: 'Asset Delivery', description: 'We deliver all files in every format you\'ll ever need — print, web, social, and more.' },
  { step: 10, title: 'Application', description: 'We apply your new brand to business cards, email signatures, social profiles, and your website.' },
];

const pageData: ServicePageProps = {
  slug: 'brand-identity',
  serviceName: 'Logo & Brand Identity',
  tagline: 'A brand that looks as good as your business actually is.',
  heroHeadline: 'Your Brand Is the First Thing Customers Judge You By',
  heroSubheadline: 'We design logos and brand identities that communicate professionalism, build trust, and make your business instantly recognizable — so you stop losing customers before they even talk to you.',
  heroBullets: [
    'Logo design in multiple formats',
    'Complete color & typography system',
    'Brand guidelines document',
    'All files delivered — print & digital',
  ],
  audiencePainTitle: 'A Weak Brand Is Costing You Customers You Never Even Meet',
  audiencePainIntro: 'Customers make a judgment about your business in 50 milliseconds based on how it looks. A generic logo, inconsistent colors, and mismatched fonts signal "amateur" — and customers go to your competitor who looks more established.',
  painPoints: [
    { title: 'Logo designed in Canva or by a cheap freelancer', description: 'It looks like every other business in your industry. There\'s nothing memorable or distinctive about it.' },
    { title: 'Inconsistent visual identity', description: 'Your website, business cards, social profiles, and emails all look different. Customers don\'t recognize you across touchpoints.' },
    { title: 'Can\'t scale your brand', description: 'You don\'t have the right file formats, can\'t find your brand colors, and have no guidelines for new employees or vendors.' },
    { title: 'Brand doesn\'t reflect your quality', description: 'You do excellent work, but your brand makes you look like a startup — not the established, trustworthy business you are.' },
  ],
  whatWeBuildTitle: 'A Complete Visual Identity System',
  whatWeBuildItems: [
    { icon: '✏️', title: 'Logo Design', description: 'Primary logo, horizontal version, stacked version, and icon/favicon — all in vector and raster formats.' },
    { icon: '🎨', title: 'Color System', description: 'Primary, secondary, and accent color palette with hex, RGB, CMYK, and Pantone values.' },
    { icon: '🔤', title: 'Typography System', description: 'Heading and body font pairings with usage guidelines for print and digital.' },
    { icon: '📐', title: 'Brand Elements', description: 'Supporting graphic elements — patterns, textures, icons, and photography style guidelines.' },
    { icon: '📖', title: 'Brand Guidelines', description: 'A comprehensive brand guide that ensures every employee and vendor uses your brand correctly.' },
    { icon: '🖨️', title: 'Brand Applications', description: 'Business cards, email signatures, social media templates, and letterhead designed and delivered.' },
  ],
  whyItMattersTitle: 'A Great Brand Is a Business Asset That Compounds',
  whyItMattersBody: 'Your brand isn\'t just a logo — it\'s the sum of every visual impression your business makes. When it\'s consistent, professional, and distinctive, it builds trust faster, commands higher prices, and creates the kind of recognition that turns customers into advocates. The businesses that invest in their brand early grow faster and more profitably than those that treat it as an afterthought.',
  whyItMattersStats: [
    { value: '50ms', label: 'time for customers to judge your brand' },
    { value: '23%', label: 'higher revenue from consistent brand presentation' },
    { value: '3x', label: 'more likely to be remembered with a distinctive visual identity' },
    { value: '60%', label: 'of consumers avoid brands with poor design' },
  ],
  useCasesTitle: 'Who Needs a Brand Identity — And When',
  useCases: [
    { icon: '🚀', title: 'New Businesses', description: 'Start with a professional brand from day one so you never have to rebrand later.' },
    { icon: '🔄', title: 'Rebranding', description: 'Your business has evolved but your brand hasn\'t. Time for a refresh that reflects who you are today.' },
    { icon: '📈', title: 'Growing Companies', description: 'Your brand needs to scale with you — to enterprise clients, new markets, and new products.' },
    { icon: '🏪', title: 'Franchise & Multi-Location', description: 'Consistent brand identity across all locations and franchisees.' },
    { icon: '💼', title: 'Professional Services', description: 'Lawyers, consultants, and advisors who need a brand that communicates expertise and trust.' },
    { icon: '🛒', title: 'E-Commerce & Retail', description: 'Product brands that need to stand out on shelves and in social feeds.' },
  ],
  businessOutcomesTitle: 'What Changes With a Professional Brand Identity',
  businessOutcomes: [
    { outcome: 'Instant credibility', detail: 'Customers trust you before they\'ve spoken to you.' },
    { outcome: 'Higher perceived value', detail: 'A premium brand allows you to charge premium prices.' },
    { outcome: 'Consistent customer experience', detail: 'Every touchpoint reinforces the same professional impression.' },
    { outcome: 'Easier marketing', detail: 'When your brand is clear, every piece of marketing is easier to create.' },
    { outcome: 'Stronger team pride', detail: 'Employees are proud to represent a brand that looks as good as it performs.' },
    { outcome: 'Scalable foundation', detail: 'A brand system that works at every size — from business card to billboard.' },
  ],
  kpisTitle: 'What We Deliver in Every Brand Identity Project',
  kpis: [
    { metric: 'Logo variations delivered', improvement: '4–6 versions', timeframe: 'Project completion' },
    { metric: 'File formats', improvement: 'SVG, PNG, PDF, EPS, JPG', timeframe: 'Project completion' },
    { metric: 'Color palette', improvement: 'HEX, RGB, CMYK, Pantone', timeframe: 'Project completion' },
    { metric: 'Brand guidelines pages', improvement: '20–40 pages', timeframe: 'Project completion' },
    { metric: 'Revision rounds', improvement: '3 included', timeframe: 'During project' },
    { metric: 'Turnaround time', improvement: '2–4 weeks', timeframe: 'From kickoff' },
  ],
  howItWorksSteps: HOW_IT_WORKS,
  roiConfig: {
    inputs: [
      { id: 'monthlyLeads', label: 'Monthly Leads or Inquiries', defaultValue: 50, min: 5, max: 5000, step: 5 },
      { id: 'closeRate', label: 'Current Close Rate (%)', defaultValue: 20, min: 5, max: 80, step: 5, suffix: '%' },
      { id: 'avgDealValue', label: 'Average Deal Value ($)', defaultValue: 2000, min: 100, max: 100000, step: 100, prefix: '$' },
    ],
    calculate: (inputs) => {
      const currentRevenue = inputs.monthlyLeads * (inputs.closeRate / 100) * inputs.avgDealValue * 12;
      const newCloseRate = inputs.closeRate * 1.15;
      const newRevenue = inputs.monthlyLeads * (newCloseRate / 100) * inputs.avgDealValue * 12;
      const lift = newRevenue - currentRevenue;
      return [
        { label: 'Current annual revenue from leads', value: `$${Math.round(currentRevenue).toLocaleString()}` },
        { label: 'Revenue with 15% better close rate', value: `$${Math.round(newRevenue).toLocaleString()}` },
        { label: 'Annual revenue lift from brand trust', value: `$${Math.round(lift).toLocaleString()}`, highlight: true },
        { label: 'ROI on brand investment', value: `${Math.round(lift / 5000)}x`, highlight: true },
      ];
    },
  },
  examples: [
    { name: 'Home Services Company', industry: 'Contracting', result: 'Rebrand led to 35% increase in average job value', quote: 'After the rebrand, customers stopped questioning our prices. We looked like the premium option in our market — because we were, but now our brand showed it.', isPlaceholder: true },
    { name: 'Consulting Firm', industry: 'Professional Services', result: 'New brand helped close enterprise clients previously out of reach', quote: 'We were doing excellent work but looked like a small shop. The new brand positioned us as a serious firm. We closed our first Fortune 500 client within 3 months of the rebrand.', isPlaceholder: true },
    { name: 'E-Commerce Brand', industry: 'Retail', result: 'Brand refresh increased conversion rate by 28%', quote: 'Our old brand looked like a generic dropshipping store. The new identity made us look like a real brand. Customers trusted us more and conversion went up immediately.', isPlaceholder: true },
  ],
  packages: [
    {
      name: 'Logo Package',
      description: 'A professional logo with the essential files and usage guidelines.',
      features: [
        'Primary logo design',
        'Horizontal + stacked versions',
        'Icon/favicon version',
        'Color palette (3 colors)',
        'Font selection',
        'All file formats (SVG, PNG, PDF)',
        '2 rounds of revisions',
      ],
      cta: 'Get My Logo',
    },
    {
      name: 'Brand Identity System',
      badge: 'Most Popular',
      description: 'A complete visual identity system that works across every touchpoint.',
      features: [
        'Everything in Logo Package',
        'Extended color system',
        'Typography system',
        'Brand elements & patterns',
        'Brand guidelines document',
        'Business card design',
        'Email signature design',
        'Social media profile templates',
        '3 rounds of revisions',
      ],
      cta: 'Build My Brand',
      highlight: true,
    },
    {
      name: 'Full Brand Launch',
      description: 'Complete brand identity plus application across your entire business.',
      features: [
        'Everything in Brand Identity System',
        'Website design integration',
        'Marketing collateral templates',
        'Presentation template',
        'Brand video intro',
        'Social media content templates',
        'Dedicated brand strategist',
      ],
      cta: 'Launch My Brand',
    },
  ],
  faqs: [
    { question: 'How many logo concepts will I see?', answer: 'We present 3 distinct brand directions, each with a different visual approach. You choose the direction you love and we refine it.' },
    { question: 'What file formats do I get?', answer: 'You get everything: SVG (vector), PNG (transparent background), PDF (print-ready), EPS (professional print), and JPG. You\'ll never need to ask for a different format.' },
    { question: 'Do I own the logo?', answer: 'Yes — 100%. You own all rights to your logo and brand assets. No licensing fees, no restrictions.' },
    { question: 'How long does it take?', answer: 'A Logo Package takes 1–2 weeks. A full Brand Identity System takes 3–4 weeks. A Full Brand Launch takes 5–7 weeks.' },
    { question: 'Can you redesign my existing logo?', answer: 'Yes. We can refresh your existing logo while maintaining brand equity, or start fresh if a complete rebrand is needed.' },
    { question: 'What if I don\'t like any of the concepts?', answer: 'We include revision rounds in every package. If none of the initial concepts are right, we\'ll develop new directions based on your feedback.' },
  ],
  relatedServices: [
    { title: 'AI Websites', href: '/services/ai-websites', description: 'Apply your new brand to a high-converting website' },
    { title: 'AI Copywriting', href: '/services/ai-copywriting', description: 'Brand voice and messaging to match your visual identity' },
    { title: 'Social Media Content', href: '/services/ai-copywriting', description: 'On-brand content for every platform' },
    { title: 'Business Automation', href: '/services/automation', description: 'Automate your marketing with your new brand' },
  ],
};

export default function BrandIdentity() {
  return <ServicePageTemplate {...pageData} />;
}
