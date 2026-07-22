import ServicePageTemplate, { ServicePageProps } from '@/components/ServicePageTemplate';

const HOW_IT_WORKS = [
  { step: 1, title: 'Discovery', description: 'We map your app idea, target users, and core workflows to define the MVP scope.' },
  { step: 2, title: 'UX Design', description: 'We wireframe every screen, user flow, and interaction before writing a single line of code.' },
  { step: 3, title: 'UI Design', description: 'We design a pixel-perfect interface that matches your brand and delights users on every device.' },
  { step: 4, title: 'Development', description: 'We build with React Native for iOS and Android simultaneously from one codebase.' },
  { step: 5, title: 'Backend', description: 'We build the API, database, authentication, and push notification infrastructure.' },
  { step: 6, title: 'AI Integration', description: 'We embed AI features — chatbots, recommendations, smart search, or voice commands.' },
  { step: 7, title: 'QA Testing', description: 'We test on 20+ real devices across iOS and Android to catch every bug before launch.' },
  { step: 8, title: 'App Store Launch', description: 'We handle App Store and Google Play submissions, screenshots, and ASO optimization.' },
  { step: 9, title: 'Analytics', description: 'We wire up crash reporting, user analytics, and conversion funnels from day one.' },
  { step: 10, title: 'Ongoing Support', description: 'We maintain the app, push updates, and add features as your business grows.' },
];

const pageData: ServicePageProps = {
  slug: 'mobile-apps',
  serviceName: 'Mobile App Development',
  tagline: 'iOS & Android apps that your customers actually use — and love.',
  heroHeadline: 'Mobile Apps That Turn Customers Into Loyal Fans',
  heroSubheadline: 'From concept to App Store in 60–90 days. We build native-quality mobile apps with AI features, clean UX, and the backend infrastructure to scale.',
  heroBullets: [
    'iOS & Android from one codebase',
    'AI-powered features built in',
    'App Store submission handled',
    'You own 100% of the code',
  ],
  audiencePainTitle: 'Your Competitors Have Apps. Your Customers Expect One.',
  audiencePainIntro: 'Mobile is no longer optional. 85% of consumers prefer apps over mobile websites. If you don\'t have one, you\'re losing customers to competitors who do.',
  painPoints: [
    { title: 'No mobile presence', description: 'Customers search on their phones, find your competitor\'s app, and never come back to your website.' },
    { title: 'Poor mobile website experience', description: 'A mobile website is not an app. Users expect native speed, offline access, and push notifications.' },
    { title: 'Manual processes that should be automated', description: 'Scheduling, ordering, payments, and communication that still require phone calls or emails.' },
    { title: 'No customer loyalty mechanism', description: 'Without a loyalty app, you have no way to bring customers back or reward repeat business.' },
  ],
  whatWeBuildTitle: 'Every Type of Mobile App, Built to Perform',
  whatWeBuildItems: [
    { icon: '🛒', title: 'E-Commerce & Retail Apps', description: 'Mobile storefronts with product catalogs, cart, checkout, loyalty points, and push promotions.' },
    { icon: '📅', title: 'Booking & Scheduling Apps', description: 'Appointment booking, service scheduling, and calendar management for service businesses.' },
    { icon: '🏥', title: 'Healthcare & Wellness Apps', description: 'Patient portals, telehealth, health tracking, and appointment management.' },
    { icon: '🏗️', title: 'Field Service Apps', description: 'Technician dispatch, job tracking, photo documentation, and customer sign-off.' },
    { icon: '🎓', title: 'Education & Training Apps', description: 'Course delivery, progress tracking, quizzes, and certification management.' },
    { icon: '🍽️', title: 'Restaurant & Food Apps', description: 'Online ordering, loyalty rewards, table reservations, and delivery tracking.' },
  ],
  whyItMattersTitle: 'Apps Create Loyalty That Websites Never Can',
  whyItMattersBody: 'A mobile app lives on your customer\'s phone. It sends them notifications. It remembers their preferences. It works offline. It\'s always one tap away. That\'s a relationship websites simply cannot replicate. Businesses with apps see 3x higher customer retention, 2x more repeat purchases, and dramatically higher lifetime customer value.',
  whyItMattersStats: [
    { value: '85%', label: 'of consumers prefer apps over mobile websites' },
    { value: '3x', label: 'higher customer retention with a loyalty app' },
    { value: '2x', label: 'more repeat purchases via app vs website' },
    { value: '60%', label: 'of app users make purchases within 24 hours of a push notification' },
  ],
  useCasesTitle: 'Who Uses Mobile Apps — And How',
  useCases: [
    { icon: '🏪', title: 'Retail & E-Commerce', description: 'Loyalty apps, mobile storefronts, and push notification campaigns that bring customers back.' },
    { icon: '🏥', title: 'Healthcare & Wellness', description: 'Patient portals, appointment booking, telehealth, and health tracking apps.' },
    { icon: '🏗️', title: 'Field Service Companies', description: 'Technician dispatch, job tracking, photo documentation, and customer communication apps.' },
    { icon: '🎓', title: 'Education & Training', description: 'Course delivery, progress tracking, quizzes, and certification apps.' },
    { icon: '🏠', title: 'Real Estate & Property', description: 'Property search, virtual tours, mortgage calculators, and agent communication apps.' },
    { icon: '🍽️', title: 'Restaurants & Food', description: 'Online ordering, loyalty rewards, table reservations, and delivery tracking apps.' },
  ],
  businessOutcomesTitle: 'What Changes When You Launch a Mobile App',
  businessOutcomes: [
    { outcome: 'Higher customer retention', detail: 'App users return 3x more often than website-only customers.' },
    { outcome: 'Direct marketing channel', detail: 'Push notifications deliver 90%+ open rates vs 20% for email.' },
    { outcome: 'Streamlined operations', detail: 'Booking, payments, and communication all in one place.' },
    { outcome: 'Competitive differentiation', detail: 'Most small businesses don\'t have apps — yours will stand out immediately.' },
    { outcome: 'Data and insights', detail: 'Understand exactly how customers use your product and where they drop off.' },
    { outcome: 'Revenue on autopilot', detail: 'In-app purchases, subscriptions, and upsells that run without your involvement.' },
  ],
  kpisTitle: 'Metrics That Move When You Launch a Mobile App',
  kpis: [
    { metric: 'Customer retention rate', improvement: '+40–60%', timeframe: 'First 90 days' },
    { metric: 'Repeat purchase rate', improvement: '+2x', timeframe: 'First 6 months' },
    { metric: 'Push notification open rate', improvement: '85–95%', timeframe: 'Ongoing' },
    { metric: 'Support call volume', improvement: '-30–50%', timeframe: '60 days' },
    { metric: 'Average order value', improvement: '+15–25%', timeframe: '90 days' },
    { metric: 'Customer lifetime value', improvement: '+35–55%', timeframe: '12 months' },
  ],
  howItWorksSteps: HOW_IT_WORKS,
  roiConfig: {
    inputs: [
      { id: 'customers', label: 'Monthly Active Customers', defaultValue: 500, min: 100, max: 50000, step: 100 },
      { id: 'avgOrder', label: 'Average Order Value ($)', defaultValue: 75, min: 10, max: 5000, step: 5, prefix: '$' },
      { id: 'pushConversion', label: 'Push Notification Conversion (%)', defaultValue: 8, min: 1, max: 30, step: 1, suffix: '%' },
    ],
    calculate: (inputs) => {
      const monthlyPushRevenue = inputs.customers * (inputs.pushConversion / 100) * inputs.avgOrder;
      const annualRevenue = monthlyPushRevenue * 12;
      const retentionLift = inputs.customers * 0.4 * inputs.avgOrder * 2;
      return [
        { label: 'Monthly push-driven revenue', value: `$${Math.round(monthlyPushRevenue).toLocaleString()}`, highlight: true },
        { label: 'Annual push revenue', value: `$${Math.round(annualRevenue).toLocaleString()}`, highlight: true },
        { label: 'Annual retention lift (est.)', value: `$${Math.round(retentionLift).toLocaleString()}` },
        { label: 'Total estimated annual lift', value: `$${Math.round(annualRevenue + retentionLift).toLocaleString()}`, highlight: true },
      ];
    },
  },
  examples: [
    { name: 'Field Service Company', industry: 'HVAC', result: '40% faster job completion, billing time cut in half', quote: 'Our techs used to call the office 10 times a day. Now everything is in the app — job details, photos, customer sign-off. It changed everything.', isPlaceholder: true },
    { name: 'Restaurant Group', industry: 'Food & Beverage', result: '3.2x repeat visits within 6 months of launch', quote: 'The loyalty app brought customers back who we hadn\'t seen in months. Push notifications for specials get people in the door same day.', isPlaceholder: true },
    { name: 'Fitness Studio', industry: 'Health & Wellness', result: 'Class bookings up 55%, no-shows down 40%', quote: 'Members book, pay, and get reminders all in the app. We\'ve never had better attendance or retention.', isPlaceholder: true },
  ],
  packages: [
    {
      name: 'MVP Launch',
      description: 'Get your app idea to market fast with a focused, polished MVP.',
      features: [
        'iOS + Android (React Native)',
        'Up to 8 screens',
        'User authentication',
        'Push notifications',
        'Basic backend API',
        'App Store submission',
        '30-day post-launch support',
      ],
      cta: 'Start Your MVP',
    },
    {
      name: 'Growth App',
      badge: 'Most Popular',
      description: 'A full-featured app with AI, analytics, and everything your business needs.',
      features: [
        'iOS + Android (React Native)',
        'Unlimited screens',
        'AI chatbot or recommendation engine',
        'In-app payments (Stripe)',
        'Admin dashboard',
        'User analytics & crash reporting',
        'App Store + Google Play launch',
        '90-day post-launch support',
      ],
      cta: 'Build My App',
      highlight: true,
    },
    {
      name: 'Enterprise Platform',
      description: 'Complex multi-role apps with custom integrations and enterprise security.',
      features: [
        'iOS + Android + Web (cross-platform)',
        'Multi-role user system',
        'Custom AI features',
        'Third-party API integrations',
        'Enterprise security & compliance',
        'Dedicated project manager',
        '12-month support & maintenance',
      ],
      cta: 'Get Enterprise Quote',
    },
  ],
  faqs: [
    { question: 'Do you build for both iOS and Android?', answer: 'Yes. We use React Native to build one codebase that runs natively on both platforms, cutting development time and cost in half.' },
    { question: 'How long does it take to build an app?', answer: 'A focused MVP takes 6–10 weeks. A full-featured app typically takes 10–16 weeks. Enterprise platforms vary based on complexity.' },
    { question: 'Do I own the source code?', answer: 'Yes — 100%. You own all code, assets, and intellectual property. We can hand it off to your team or continue maintaining it for you.' },
    { question: 'Can you add AI features to my app?', answer: 'Absolutely. We integrate AI chatbots, smart search, personalized recommendations, voice commands, and image recognition depending on your use case.' },
    { question: 'What does App Store submission involve?', answer: 'We handle screenshots, app descriptions, keyword optimization, privacy policy, and the full review process for both Apple App Store and Google Play.' },
    { question: 'What if I already have a website?', answer: 'Great — we can build the app to share data with your existing website or backend. Many clients run their website and app from the same API.' },
  ],
  relatedServices: [
    { title: 'Custom Web Apps', href: '/services/web-apps', description: 'Browser-based apps and dashboards' },
    { title: 'AI Chatbots', href: '/services/ai-chatbots', description: 'Conversational AI for your app' },
    { title: 'Business Automation', href: '/services/automation', description: 'Automate the workflows behind your app' },
    { title: 'AI Websites', href: '/services/ai-websites', description: 'The web presence that drives app downloads' },
  ],
};

export default function MobileApps() {
  return <ServicePageTemplate {...pageData} />;
}
