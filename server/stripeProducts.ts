/**
 * Stripe Products & Prices for Better Business Partners
 *
 * Base pricing (3x original):
 *   Starter:  $1,500 setup + $900/mo
 *   Standard: $2,100 setup + $1,500/mo
 *   Premium:  $3,000 setup + $2,100/mo
 *   Custom:   $6,000+ setup + $3,000+/mo
 *
 * 25% off promotional pricing (applied here):
 *   Starter:  $1,125 setup + $675/mo
 *   Standard: $1,575 setup + $1,125/mo
 *   Premium:  $2,250 setup + $1,575/mo
 *   Custom:   $4,500+ setup + $2,250+/mo
 *
 * Add-ons (no discount):
 *   AI Phone Agent:          $297/mo
 *   LinkedIn Prospector:     $197/mo
 *   Email Automation:        $147/mo
 *   Web Scraping & Leads:    $97/mo
 *   CRM Automation:          $97/mo
 *   Social Media Automation: $147/mo
 */

export interface PackagePlan {
  id: string;
  name: string;
  description: string;
  setupPriceOriginal: number;    // in cents
  setupPriceDiscounted: number;  // in cents (25% off)
  monthlyPriceOriginal: number;  // in cents
  monthlyPriceDiscounted: number; // in cents (25% off)
  discountPercent: number;
  features: string[];
  popular: boolean;
  color: string;
  isCustom?: boolean;
}

export const PACKAGES: PackagePlan[] = [
  {
    id: 'starter',
    name: 'Starter Site',
    description: 'A clean, professional online presence for local businesses getting started.',
    setupPriceOriginal: 150000,      // $1,500
    setupPriceDiscounted: 112500,    // $1,125 (25% off)
    monthlyPriceOriginal: 90000,     // $900
    monthlyPriceDiscounted: 67500,   // $675 (25% off)
    discountPercent: 25,
    features: [
      'Up to 15 pages',
      'Mobile-responsive design',
      'Custom branding & logo',
      'Contact & lead capture form',
      'Basic SEO setup',
      'Google Analytics integration',
      'SSL certificate & hosting',
      'AI chatbot (basic)',
      '1 revision round',
      'Hosted subdomain included',
      'ROI calculator included',
      'Source code yours after 1 year',
    ],
    popular: false,
    color: '#2563EB',
  },
  {
    id: 'standard',
    name: 'Standard Site',
    description: 'Up to 50 pages, full branding, AI chatbot, lead capture, and SEO — built to generate business.',
    setupPriceOriginal: 210000,      // $2,100
    setupPriceDiscounted: 157500,    // $1,575 (25% off)
    monthlyPriceOriginal: 150000,    // $1,500
    monthlyPriceDiscounted: 112500,  // $1,125 (25% off)
    discountPercent: 25,
    features: [
      'Up to 50 pages',
      'Custom branding & logo included',
      'Multi-step lead capture forms',
      'Full SEO optimization',
      'Google Business Profile setup',
      'AI chatbot (trained on your business)',
      'Appointment booking integration',
      'CRM integration',
      '3 revision rounds',
      'Your own domain (you own it)',
      'White-label — no agency branding',
      'Priority support',
      'ROI calculator included',
      'Source code yours after 1 year',
    ],
    popular: true,
    color: '#F97316',
  },
  {
    id: 'premium',
    name: 'Premium Platform',
    description: 'Full AI automation stack — website, agents, lead systems, and data all working together.',
    setupPriceOriginal: 300000,      // $3,000
    setupPriceDiscounted: 225000,    // $2,250 (25% off)
    monthlyPriceOriginal: 210000,    // $2,100
    monthlyPriceDiscounted: 157500,  // $1,575 (25% off)
    discountPercent: 25,
    features: [
      'Unlimited pages',
      'Everything in Standard Site',
      'Custom AI phone agent',
      'LinkedIn prospecting agent',
      'Email automation sequences',
      'Lead extraction & enrichment',
      'CRM automation',
      'Weekly AI analytics reports',
      'Social media automation',
      'Dedicated account manager',
      'Unlimited revisions',
      'ROI calculator included',
      'Source code yours after 1 year',
    ],
    popular: false,
    color: '#7C3AED',
  },
  {
    id: 'custom',
    name: 'Custom / Enterprise',
    description: 'Fully custom-scoped platform for multi-location businesses, franchises, and enterprise clients.',
    setupPriceOriginal: 600000,      // $6,000+
    setupPriceDiscounted: 450000,    // $4,500+ (25% off)
    monthlyPriceOriginal: 300000,    // $3,000+
    monthlyPriceDiscounted: 225000,  // $2,250+ (25% off)
    discountPercent: 25,
    features: [
      'Everything in Premium Platform',
      'Multi-location / franchise support',
      'Custom integrations & API connections',
      'Dedicated development team',
      'White-glove onboarding & strategy',
      'Custom AI agent workflows',
      'Advanced analytics & reporting dashboard',
      'SLA-backed uptime guarantee',
      'Quarterly business reviews',
      'Custom contract & payment terms',
      'Priority escalation support',
      'Full IP ownership from day one',
    ],
    popular: false,
    color: '#059669',
    isCustom: true,
  },
];

export interface AddOn {
  id: string;
  name: string;
  description: string;
  priceMonthly: number; // in cents
}

export const ADD_ONS: AddOn[] = [
  { id: 'ai_phone', name: 'AI Phone Agent', description: 'Makes outbound calls, qualifies leads, books meetings', priceMonthly: 29700 },
  { id: 'linkedin', name: 'LinkedIn Prospector', description: 'Automated connection requests and follow-up sequences', priceMonthly: 19700 },
  { id: 'email_auto', name: 'Email Automation', description: 'AI-written sequences with A/B testing and tracking', priceMonthly: 14700 },
  { id: 'scraping', name: 'Web Scraping & Lead Extraction', description: 'Pulls targeted lead lists from 400+ data sources', priceMonthly: 9700 },
  { id: 'crm_auto', name: 'CRM Automation', description: 'Auto-updates your CRM from calls, forms, and emails', priceMonthly: 9700 },
  { id: 'social', name: 'Social Media Automation', description: 'Posts, engages, and grows your audience on autopilot', priceMonthly: 14700 },
];

/** Format cents to display string: 112500 → "$1,125" */
export function formatPrice(cents: number): string {
  return `$${(cents / 100).toLocaleString('en-US', { minimumFractionDigits: 0, maximumFractionDigits: 0 })}`;
}

export interface WholesaleTier {
  id: 'wholesale_starter' | 'wholesale_growth' | 'wholesale_enterprise';
  name: string;
  subtitle: string;
  minAccounts: number;
  maxAccounts: number | null;
  pricePerAccount: number; // cents per account per month
  minMonthly: number; // cents minimum monthly
  color: string;
  popular: boolean;
  badge?: string;
  features: string[];
}

export const WHOLESALE_TIERS: WholesaleTier[] = [
  {
    id: 'wholesale_starter',
    name: 'Starter Volume',
    subtitle: '1,000 – 4,999 accounts',
    minAccounts: 1000,
    maxAccounts: 4999,
    pricePerAccount: 300, // $3.00 per account/mo
    minMonthly: 300000,   // $3,000/mo minimum
    color: '#3B82F6',
    popular: false,
    features: [
      'Loyalty & TellIQ platform access for all accounts',
      'White-label branding for your platform',
      'Dedicated onboarding support',
      'API access for your e-commerce or software platform',
      'Monthly billing per active account',
      'BBP calls you within 24 hours to scope the build',
      'Custom website built for your vendor platform',
      'AI agent integration available as add-on',
    ],
  },
  {
    id: 'wholesale_growth',
    name: 'Growth Volume',
    subtitle: '5,000 – 9,999 accounts',
    minAccounts: 5000,
    maxAccounts: 9999,
    pricePerAccount: 200, // $2.00 per account/mo
    minMonthly: 1000000,  // $10,000/mo minimum
    color: '#F97316',
    popular: true,
    badge: 'Best Value',
    features: [
      'Everything in Starter Volume',
      'Priority onboarding & dedicated account manager',
      'Custom AI chatbot trained on your platform',
      'Advanced analytics dashboard for your accounts',
      'Bulk account provisioning tools',
      'Co-branded marketing materials',
      'Quarterly business reviews with BBP team',
      'SLA-backed uptime guarantee',
    ],
  },
  {
    id: 'wholesale_enterprise',
    name: 'Enterprise Volume',
    subtitle: '10,000+ accounts',
    minAccounts: 10000,
    maxAccounts: null,
    pricePerAccount: 100, // $1.00 per account/mo
    minMonthly: 1000000,  // $10,000/mo minimum
    color: '#7C3AED',
    popular: false,
    badge: 'Maximum Scale',
    features: [
      'Everything in Growth Volume',
      'Custom contract & enterprise payment terms',
      'Dedicated development team for your platform',
      'Full white-label with your branding everywhere',
      'Custom AI agent workflows for your use case',
      'Real-time account management dashboard',
      'Direct engineering support line',
      'Volume discounts negotiable above 50,000 accounts',
    ],
  },
];
