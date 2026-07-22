import ServicePageTemplate, { ServicePageProps } from '@/components/ServicePageTemplate';

const HOW_IT_WORKS = [
  { step: 1, title: 'Security Assessment', description: 'We audit your current security posture — network, software, access controls, and employee practices.' },
  { step: 2, title: 'Risk Identification', description: 'We identify your highest-risk vulnerabilities and rank them by likelihood and potential impact.' },
  { step: 3, title: 'Threat Modeling', description: 'We model the specific threats your business faces based on your industry, size, and data.' },
  { step: 4, title: 'Security Roadmap', description: 'We build a prioritized security roadmap with quick wins and long-term protections.' },
  { step: 5, title: 'Implementation', description: 'We implement security controls — firewalls, MFA, encryption, monitoring, and more.' },
  { step: 6, title: 'AI-Powered Monitoring', description: 'We deploy AI-powered threat detection that monitors your systems 24/7 for anomalies.' },
  { step: 7, title: 'Employee Training', description: 'We train your team on phishing, social engineering, and security best practices.' },
  { step: 8, title: 'Incident Response Plan', description: 'We build a documented incident response plan so you know exactly what to do if something happens.' },
  { step: 9, title: 'Compliance Review', description: 'We ensure your security practices meet relevant compliance requirements (HIPAA, PCI, SOC 2, etc.).' },
  { step: 10, title: 'Ongoing Monitoring', description: 'We monitor your systems continuously and alert you to threats before they become breaches.' },
];

const pageData: ServicePageProps = {
  slug: 'cybersecurity',
  serviceName: 'Cybersecurity & AI Security',
  tagline: 'Protect your business before the breach — not after.',
  heroHeadline: 'One Cyberattack Can Destroy What Took You Years to Build',
  heroSubheadline: 'We help small and mid-size businesses implement enterprise-grade cybersecurity — AI-powered threat detection, employee training, compliance, and incident response — at a price that makes sense.',
  heroBullets: [
    'AI-powered 24/7 threat monitoring',
    'Employee phishing & security training',
    'Compliance (HIPAA, PCI, SOC 2)',
    'Incident response planning',
  ],
  audiencePainTitle: 'Small Businesses Are the #1 Target for Cyberattacks',
  audiencePainIntro: '43% of cyberattacks target small businesses. The average cost of a data breach for a small business is $200,000 — enough to shut most businesses down. And 60% of small businesses that suffer a major cyberattack close within 6 months.',
  painPoints: [
    { title: 'You think you\'re too small to be a target', description: 'Hackers specifically target small businesses because they know security is weak. You\'re not too small — you\'re an easy target.' },
    { title: 'Employees are your biggest vulnerability', description: 'Over 90% of breaches start with a phishing email. One click from an untrained employee can compromise your entire business.' },
    { title: 'Compliance requirements you don\'t understand', description: 'HIPAA, PCI DSS, and other regulations have specific security requirements. Non-compliance means fines and liability.' },
    { title: 'No plan for when something goes wrong', description: 'Most businesses have no incident response plan. When a breach happens, they panic and make it worse.' },
  ],
  whatWeBuildTitle: 'Layered Security That Protects Every Part of Your Business',
  whatWeBuildItems: [
    { icon: '🔍', title: 'Security Assessment', description: 'A comprehensive audit of your current security posture with a prioritized list of vulnerabilities to fix.' },
    { icon: '🤖', title: 'AI Threat Detection', description: '24/7 AI-powered monitoring that detects and responds to threats before they become breaches.' },
    { icon: '🎓', title: 'Employee Security Training', description: 'Phishing simulations, security awareness training, and ongoing education for your entire team.' },
    { icon: '🔐', title: 'Access Control & MFA', description: 'Multi-factor authentication, role-based access control, and zero-trust security architecture.' },
    { icon: '📋', title: 'Compliance Management', description: 'HIPAA, PCI DSS, SOC 2, and other compliance frameworks implemented and maintained.' },
    { icon: '🚨', title: 'Incident Response', description: 'A documented response plan and 24/7 support when something goes wrong.' },
  ],
  whyItMattersTitle: 'The Cost of a Breach Is 100x the Cost of Prevention',
  whyItMattersBody: 'Cybersecurity isn\'t an IT expense — it\'s business insurance. The average cost of a data breach is $200,000 for a small business. The cost of proper security is a fraction of that. But beyond the financial cost, a breach destroys customer trust, damages your reputation, and can trigger regulatory fines that compound the damage. Prevention is the only strategy that makes sense.',
  whyItMattersStats: [
    { value: '43%', label: 'of cyberattacks target small businesses' },
    { value: '$200K', label: 'average cost of a small business data breach' },
    { value: '60%', label: 'of breached small businesses close within 6 months' },
    { value: '90%', label: 'of breaches start with a phishing email' },
  ],
  useCasesTitle: 'Who Needs Cybersecurity — And Why Now',
  useCases: [
    { icon: '🏥', title: 'Healthcare', description: 'HIPAA compliance, patient data protection, and ransomware prevention for medical practices.' },
    { icon: '⚖️', title: 'Legal & Professional Services', description: 'Client confidentiality, privilege protection, and compliance for law firms and consultants.' },
    { icon: '💰', title: 'Financial Services', description: 'PCI DSS compliance, fraud prevention, and customer financial data protection.' },
    { icon: '🛒', title: 'E-Commerce', description: 'Payment security, customer data protection, and PCI compliance for online stores.' },
    { icon: '🏗️', title: 'Contractors & Construction', description: 'Protect project data, client information, and financial records from ransomware.' },
    { icon: '🏢', title: 'Any Business with Customer Data', description: 'If you store customer names, emails, or payment info, you have a legal and ethical obligation to protect it.' },
  ],
  businessOutcomesTitle: 'What Changes When You Take Security Seriously',
  businessOutcomes: [
    { outcome: 'Peace of mind', detail: 'Know your business is protected and you\'re not one click away from disaster.' },
    { outcome: 'Compliance confidence', detail: 'Meet regulatory requirements without scrambling or guessing.' },
    { outcome: 'Customer trust', detail: 'Customers and partners trust businesses that take security seriously.' },
    { outcome: 'Faster incident response', detail: 'If something does happen, you have a plan and support to contain it quickly.' },
    { outcome: 'Lower cyber insurance premiums', detail: 'Documented security practices reduce your insurance costs.' },
    { outcome: 'Competitive advantage', detail: 'Enterprise clients increasingly require security certifications from vendors.' },
  ],
  kpisTitle: 'What We Measure in Every Security Engagement',
  kpis: [
    { metric: 'Vulnerabilities identified', improvement: 'Avg. 15–40 per assessment', timeframe: 'Week 1' },
    { metric: 'Critical vulnerabilities remediated', improvement: '100% within 30 days', timeframe: 'First month' },
    { metric: 'Employee phishing click rate', improvement: '-70–90% after training', timeframe: '60 days' },
    { metric: 'Threat detection time', improvement: 'From days to minutes', timeframe: 'After deployment' },
    { metric: 'Compliance gaps closed', improvement: '100% of required controls', timeframe: '90 days' },
    { metric: 'Incident response time', improvement: 'From hours to minutes', timeframe: 'After planning' },
  ],
  howItWorksSteps: HOW_IT_WORKS,
  roiConfig: {
    inputs: [
      { id: 'revenue', label: 'Annual Revenue ($)', defaultValue: 500000, min: 50000, max: 50000000, step: 25000, prefix: '$' },
      { id: 'employees', label: 'Number of Employees', defaultValue: 10, min: 1, max: 500, step: 1 },
    ],
    calculate: (inputs) => {
      const breachCost = Math.max(200000, inputs.revenue * 0.15);
      const annualRisk = breachCost * 0.15;
      const securityCost = inputs.employees * 500 + 5000;
      const netSavings = annualRisk - securityCost;
      return [
        { label: 'Estimated breach cost if attacked', value: `$${Math.round(breachCost).toLocaleString()}` },
        { label: 'Annual risk exposure (15% probability)', value: `$${Math.round(annualRisk).toLocaleString()}` },
        { label: 'Annual security investment', value: `$${Math.round(securityCost).toLocaleString()}` },
        { label: 'Annual risk reduction value', value: `$${Math.round(netSavings).toLocaleString()}`, highlight: true },
      ];
    },
  },
  examples: [
    { name: 'Medical Practice', industry: 'Healthcare', result: 'Achieved HIPAA compliance and prevented 3 phishing attacks in first month', quote: 'We had no idea how exposed we were until the assessment. The team fixed our critical vulnerabilities fast and trained our staff. We sleep better now.', isPlaceholder: true },
    { name: 'Law Firm', industry: 'Legal Services', result: 'Passed security audit required by enterprise client, won $2M contract', quote: 'A major client required a security certification before signing. We didn\'t have one. The team got us compliant in 60 days and we won the contract.', isPlaceholder: true },
    { name: 'E-Commerce Company', industry: 'Retail', result: 'Ransomware attack contained in 2 hours vs days without a plan', quote: 'We got hit with ransomware. Because we had an incident response plan and monitoring in place, we contained it in 2 hours and restored from backup. Without the plan, we would have been down for days.', isPlaceholder: true },
  ],
  packages: [
    {
      name: 'Security Assessment',
      description: 'Know exactly where your vulnerabilities are and what to fix first.',
      features: [
        'Comprehensive security audit',
        'Vulnerability identification & ranking',
        'Compliance gap analysis',
        'Prioritized remediation roadmap',
        'Executive summary report',
        '2-week engagement',
      ],
      cta: 'Get Assessed',
    },
    {
      name: 'Security Foundation',
      badge: 'Most Popular',
      description: 'Fix your critical vulnerabilities and build a security foundation.',
      features: [
        'Everything in Assessment',
        'Critical vulnerability remediation',
        'MFA & access control setup',
        'Employee security training',
        'Phishing simulation',
        'Incident response plan',
        '90-day implementation',
      ],
      cta: 'Build My Foundation',
      highlight: true,
    },
    {
      name: 'Managed Security',
      description: 'Ongoing security monitoring, management, and support.',
      features: [
        'Everything in Foundation',
        'AI-powered 24/7 monitoring',
        'Monthly security reviews',
        'Ongoing compliance management',
        'Incident response support',
        'Quarterly training updates',
        'Dedicated security advisor',
      ],
      cta: 'Get Managed Security',
    },
  ],
  faqs: [
    { question: 'Do I need cybersecurity if I\'m a small business?', answer: '43% of cyberattacks target small businesses specifically because they have weaker security. Being small doesn\'t protect you — it makes you a target.' },
    { question: 'What\'s the most important thing to fix first?', answer: 'It depends on your specific situation, but most small businesses need to start with employee training (90% of breaches start with phishing), multi-factor authentication, and regular backups.' },
    { question: 'How long does a security assessment take?', answer: 'A comprehensive security assessment typically takes 1–2 weeks depending on the size and complexity of your business.' },
    { question: 'What compliance frameworks do you work with?', answer: 'HIPAA (healthcare), PCI DSS (payment cards), SOC 2 (SaaS/tech), GDPR (EU data), CCPA (California), and general cybersecurity best practices.' },
    { question: 'What happens if we get breached while you\'re managing our security?', answer: 'We have an incident response plan ready to execute immediately. We contain the breach, preserve evidence, notify required parties, and restore operations as quickly as possible.' },
    { question: 'Do you work with our existing IT team?', answer: 'Yes. We work alongside your IT team or managed service provider, not instead of them. We bring specialized security expertise that complements general IT support.' },
  ],
  relatedServices: [
    { title: 'AI Consulting', href: '/services/ai-consulting', description: 'Strategic AI planning including security considerations' },
    { title: 'Custom Web Apps', href: '/services/web-apps', description: 'Secure web applications built from the ground up' },
    { title: 'Business Automation', href: '/services/automation', description: 'Automate security monitoring and compliance reporting' },
    { title: 'AI Training', href: '/ai-training', description: 'Train your team on AI security risks and best practices' },
  ],
};

export default function Cybersecurity() {
  return <ServicePageTemplate {...pageData} />;
}
