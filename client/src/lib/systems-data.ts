// ============================================================
// betterbusinesspartnersllc.com — Systems & Client Sites Data
// Central data store for all live system entries AND client builds
//
// HOW TO ADD A NEW CLIENT SITE:
// 1. Add a new entry to CLIENT_SITES array below
// 2. Set subdomain to: clientname.betterbusinesspartnersllc.com
// 3. Set status to 'Live' once the site is deployed
// 4. The site will automatically appear on the homepage
//    "Live Client Sites" section and the /clients directory
//
// Scalable to 300+ entries — just keep appending to CLIENT_SITES
// ============================================================

export type SystemStatus = 'Live' | 'In Development' | 'Coming Soon';
export type RevenueModel = 'Lead Generation' | 'SaaS' | 'Affiliate' | 'Direct Sales' | 'Subscription' | 'Service';
export type ClientSiteStatus = 'Live' | 'In Development' | 'Coming Soon';
export type ClientIndustry =
  | 'IT / Technology'
  | 'Healthcare / Medical'
  | 'Legal / Law'
  | 'Real Estate'
  | 'Construction / Trades'
  | 'Automotive'
  | 'Finance / Insurance'
  | 'Retail / eCommerce'
  | 'Restaurant / Food'
  | 'Professional Services'
  | 'Home Services'
  | 'Education'
  | 'Fitness / Wellness'
  | 'Marketing / Agency'
  | 'Nonprofit'
  | 'Other';

// ============================================================
// CLIENT SITE — represents a real client build deployed as
// a subdomain of betterbusinesspartnersllc.com (e.g. radius-it.betterbusinesspartnersllc.com)
// ============================================================
export interface ClientSite {
  id: string;
  slug: string;                  // URL slug for the detail page
  clientName: string;            // Business name (e.g. "Radius IT Solutions")
  subdomain: string;             // Full subdomain (e.g. "radius-it.betterbusinesspartnersllc.com")
  tagline: string;               // One-line description
  description: string;           // 2-3 sentence description
  industry: ClientIndustry;
  siteType: string;              // e.g. "Lead Generation Site", "Service Platform"
  status: ClientSiteStatus;
  featured: boolean;             // Show in homepage featured row
  dateAdded: string;             // ISO date string
  accentColor: string;           // Hex color for card accent (matches client brand)
  gradient: string;              // CSS gradient for card header
  tags: string[];                // Searchable tags
  highlights: string[];          // 3-4 key features/outcomes for the card
  thumbnail?: string;            // Optional: URL to screenshot or preview image
  screenshotUrl?: string;         // Full-size screenshot URL for lightbox
  launchDate?: string;            // Human-readable launch date (e.g. "April 2026")
}

// ============================================================
// CLIENT SITES — add new entries here every time a site is built
// ============================================================
export const CLIENT_SITES: ClientSite[] = [
  {
    id: 'cs-001',
    slug: 'radius-it-solutions',
    clientName: 'Radius IT Solutions',
    subdomain: 'radius-it.betterbusinesspartnersllc.com',
    tagline: 'Managed IT services that scale with your business.',
    description: 'A high-converting managed IT services site for a regional provider. Built with trust architecture, service showcase, and a multi-step lead capture system targeting SMBs.',
    industry: 'IT / Technology',
    siteType: 'Lead Generation Site',
    status: 'Live',
    featured: true,
    dateAdded: '2024-06-15',
    accentColor: '#3B82F6',
    gradient: 'linear-gradient(135deg, #1E40AF, #3B82F6)',
    tags: ['IT', 'Managed Services', 'Lead Generation', 'B2B'],
    highlights: [
      'Multi-step inquiry form with qualification logic',
      'Service tier comparison table',
      'Trust signal architecture (certifications, reviews)',
      'Local SEO structure for regional targeting',
    ],
    launchDate: 'June 2026',
  },
  {
    id: 'cs-002',
    slug: 'peak-performance-physio',
    clientName: 'Peak Performance Physio',
    subdomain: 'peak-physio.hawktech.agency',
    tagline: 'Sports rehabilitation and performance therapy.',
    description: 'A premium physiotherapy practice site combining patient education, online booking integration, and a lead nurture system for sports injury recovery and performance programs.',
    industry: 'Healthcare / Medical',
    siteType: 'Healthcare Lead Site',
    status: 'Live',
    featured: true,
    dateAdded: '2024-07-01',
    accentColor: '#10B981',
    gradient: 'linear-gradient(135deg, #065F46, #10B981)',
    tags: ['Healthcare', 'Physiotherapy', 'Booking', 'Lead Generation'],
    highlights: [
      'Condition and treatment education pages',
      'Online consultation request system',
      'Sports performance program showcase',
      'Patient testimonial and results gallery',
    ],
    launchDate: 'July 2026',
  },
  {
    id: 'cs-003',
    slug: 'apex-roofing-co',
    clientName: 'Apex Roofing Co.',
    subdomain: 'apex-roofing.hawktech.agency',
    tagline: 'Residential and commercial roofing done right.',
    description: 'A conversion-focused roofing contractor site with an aggressive lead capture system, project gallery, and financing calculator — built to dominate local search and drive qualified estimates.',
    industry: 'Construction / Trades',
    siteType: 'Contractor Lead Site',
    status: 'Live',
    featured: true,
    dateAdded: '2024-07-15',
    accentColor: '#F59E0B',
    gradient: 'linear-gradient(135deg, #92400E, #F59E0B)',
    tags: ['Roofing', 'Contractor', 'Lead Generation', 'Local SEO'],
    highlights: [
      'Instant estimate request with address capture',
      'Before/after project gallery',
      'Financing calculator widget',
      'Google review integration and trust signals',
    ],
    launchDate: 'July 2026',
  },
  {
    id: 'cs-004',
    slug: 'cornerstone-regenerative',
    clientName: 'Cornerstone Regenerative',
    subdomain: 'cornerstone.hawktech.agency',
    tagline: 'Regenerative medicine consultations for real people.',
    description: 'A trust-first regenerative medicine site targeting adults 50+ and athletes. Features a 7-step patient journey, educational dinner model, and a soft-sell consultation booking flow.',
    industry: 'Healthcare / Medical',
    siteType: 'Healthcare Consultation Site',
    status: 'Live',
    featured: true,
    dateAdded: '2026-04-20',
    accentColor: '#00ACC1',
    gradient: 'linear-gradient(135deg, #0A1628, #00ACC1)',
    tags: ['Healthcare', 'Regenerative Medicine', 'Stem Cell', 'Consultation'],
    highlights: [
      '7-step guided patient journey',
      'Educational dinner model explained',
      'Physician-supervised process',
      'No-pressure consultation booking',
    ],
    launchDate: 'April 2026',
  },
  {
    id: 'cs-005',
    slug: 'fleettrack-gps',
    clientName: 'FleetTrack GPS',
    subdomain: 'fleettrack.hawktech.agency',
    tagline: 'Know where every vehicle is. Right now.',
    description: 'A SaaS lead generation site for a fleet GPS tracking platform. Features real-time map demo, ROI calculator, 3-tier pricing, and a free trial capture flow targeting fleet operators.',
    industry: 'IT / Technology',
    siteType: 'SaaS Lead Site',
    status: 'In Development',
    featured: false,
    dateAdded: '2026-04-22',
    accentColor: '#8B5CF6',
    gradient: 'linear-gradient(135deg, #4C1D95, #8B5CF6)',
    tags: ['GPS', 'Fleet', 'SaaS', 'Tracking', 'Lead Generation'],
    highlights: [
      'Live interactive GPS map demo',
      'Fleet ROI savings calculator',
      '3-tier pricing with free trial',
      'Mobile app showcase',
    ],
    launchDate: 'May 2026',
  },
  {
    id: 'cs-006',
    slug: 'loyalty-intelligence',
    clientName: 'Loyalty Intelligence Engine',
    subdomain: 'loyalty.hawktech.agency',
    tagline: 'Stop losing customers. Start keeping them.',
    description: 'An analytics and consulting platform for retail loyalty programs. Features an interactive ROI calculator, program benchmarking quiz, industry comparison tool, and free audit lead capture.',
    industry: 'Retail / eCommerce',
    siteType: 'Consulting Platform',
    status: 'In Development',
    featured: false,
    dateAdded: '2026-04-22',
    accentColor: '#EC4899',
    gradient: 'linear-gradient(135deg, #831843, #EC4899)',
    tags: ['Loyalty', 'Retail', 'Analytics', 'Consulting', 'ROI'],
    highlights: [
      'Interactive loyalty ROI calculator',
      'Program benchmarking quiz',
      'Industry comparison tool',
      'Free audit lead capture',
    ],
    launchDate: 'May 2026',
  },
  {
    id: 'cs-007',
    slug: 'engman',
    clientName: 'Engman Mortgage',
    subdomain: 'engman.hawktech.agency',
    tagline: 'Home loans made simple. Rates you can trust.',
    description: 'A high-converting mortgage lead generation site for Eric Engman. Built to capture purchase and refinance leads, showcase loan programs, and build trust with first-time homebuyers and investors.',
    industry: 'Finance / Insurance',
    siteType: 'Mortgage Lead Generation Site',
    status: 'In Development',
    featured: true,
    dateAdded: '2026-04-23',
    accentColor: '#0EA5E9',
    gradient: 'linear-gradient(135deg, #0369A1, #0EA5E9)',
    tags: ['Mortgage', 'Finance', 'Home Loans', 'Lead Generation', 'Real Estate'],
    highlights: [
      'Purchase & refinance lead capture',
      'Loan program showcase',
      'Mortgage calculator widget',
      'Trust signals & testimonials',
    ],
    launchDate: 'May 2026',
  },
  {
    id: 'cs-008',
    slug: 'tomahawk-yard',
    clientName: 'Tomahawk Yard',
    subdomain: 'tomahawkyard.betterbusinesspartnersllc.com',
    tagline: 'Outdoor living spaces built to last.',
    description: 'A conversion-focused landscaping and yard services site for Tomahawk Yard. Built with a bold, high-energy design, lead capture forms, project gallery, and mobile-first responsive layout.',
    industry: 'Home Services',
    siteType: 'Contractor Lead Site',
    status: 'In Development',
    featured: true,
    dateAdded: '2026-04-23',
    accentColor: '#F97316',
    gradient: 'linear-gradient(135deg, #C2410C, #F97316)',
    tags: ['Landscaping', 'Yard Services', 'Home Services', 'Lead Generation'],
    highlights: [
      'Bold conversion-focused design',
      'Project gallery with before/after',
      'Instant quote request form',
      'Mobile-first responsive layout',
    ],
    launchDate: 'May 2026',
  },
  {
    id: 'cs-009',
    slug: 'mutina',
    clientName: 'Mutina',
    subdomain: 'mutina.betterbusinesspartnersllc.com',
    tagline: 'Premium tile and surface design for modern spaces.',
    description: 'A high-end tile and surface design brand site for Mutina. Features a visual product showcase, project gallery, trade professional portal, and lead capture for designers and architects.',
    industry: 'Retail / eCommerce',
    siteType: 'Brand & Lead Site',
    status: 'In Development',
    featured: true,
    dateAdded: '2026-05-01',
    accentColor: '#A78BFA',
    gradient: 'linear-gradient(135deg, #4C1D95, #A78BFA)',
    tags: ['Tile', 'Design', 'Interior', 'Architecture', 'Luxury'],
    highlights: [
      'Visual product and collection showcase',
      'Trade professional portal',
      'Project gallery and inspiration board',
      'Designer and architect lead capture',
    ],
    launchDate: 'May 2026',
  },
  {
    id: 'cs-010',
    slug: 'gps-365',
    clientName: 'GPS 365',
    subdomain: 'gps365.betterbusinesspartnersllc.com',
    tagline: 'Real-time GPS tracking. Every asset. Every day.',
    description: 'A SaaS lead generation and sales site for GPS 365, a real-time asset and fleet tracking platform. Features a live map demo, ROI calculator, free trial capture, and tiered pricing.',
    industry: 'IT / Technology',
    siteType: 'SaaS Lead Site',
    status: 'In Development',
    featured: true,
    dateAdded: '2026-05-01',
    accentColor: '#22C55E',
    gradient: 'linear-gradient(135deg, #14532D, #22C55E)',
    tags: ['GPS', 'Tracking', 'Fleet', 'SaaS', 'Assets'],
    highlights: [
      'Live interactive GPS map demo',
      'Asset ROI savings calculator',
      'Free trial lead capture',
      '365-day monitoring dashboard preview',
    ],
    launchDate: 'May 2026',
  },
  {
    id: 'cs-011',
    slug: 'spartan-funding',
    clientName: 'Spartan Funding',
    subdomain: 'spartanfunding.betterbusinesspartnersllc.com',
    tagline: 'Fast capital for businesses that mean business.',
    description: 'A high-converting business funding and merchant cash advance site for Spartan Funding. Built to qualify and capture leads fast, with a multi-step application, funding calculator, and trust architecture.',
    industry: 'Finance / Insurance',
    siteType: 'Finance Lead Generation Site',
    status: 'In Development',
    featured: true,
    dateAdded: '2026-05-01',
    accentColor: '#EF4444',
    gradient: 'linear-gradient(135deg, #7F1D1D, #EF4444)',
    tags: ['Funding', 'Finance', 'MCA', 'Business Loans', 'Lead Generation'],
    highlights: [
      'Multi-step funding application',
      'Business funding calculator',
      'Fast approval trust signals',
      'Industry-specific funding options',
    ],
    launchDate: 'May 2026',
  },
  {
    id: 'cs-012',
    slug: 'steinberg-residences',
    clientName: 'Steinberg Residences',
    subdomain: 'steinbergresidences.betterbusinesspartnersllc.com',
    tagline: 'Luxury residential properties. Curated living.',
    description: 'A premium real estate and residential properties site for Steinberg Residences. Features a luxury property showcase, virtual tour integration, buyer and investor inquiry capture, and market insights.',
    industry: 'Real Estate',
    siteType: 'Real Estate Lead Site',
    status: 'In Development',
    featured: true,
    dateAdded: '2026-05-01',
    accentColor: '#D4AF37',
    gradient: 'linear-gradient(135deg, #78350F, #D4AF37)',
    tags: ['Real Estate', 'Luxury', 'Residential', 'Properties', 'Investment'],
    highlights: [
      'Luxury property showcase with galleries',
      'Virtual tour integration',
      'Buyer and investor inquiry capture',
      'Market insights and neighborhood data',
    ],
    launchDate: 'May 2026',
  },
  {
    id: 'cs-013',
    slug: 'personal-lake',
    clientName: 'Personal Lake',
    subdomain: 'personallake.betterbusinesspartnersllc.com',
    tagline: 'Your private lake retreat. Designed for you.',
    description: 'A premium lakefront property and retreat experience site for Personal Lake. Features a visual property showcase, availability calendar, private booking inquiry system, and luxury amenity highlights.',
    industry: 'Real Estate',
    siteType: 'Luxury Property & Booking Site',
    status: 'In Development',
    featured: true,
    dateAdded: '2026-05-01',
    accentColor: '#0EA5E9',
    gradient: 'linear-gradient(135deg, #0C4A6E, #0EA5E9)',
    tags: ['Lake', 'Retreat', 'Luxury', 'Real Estate', 'Vacation', 'Booking'],
    highlights: [
      'Immersive lakefront property showcase',
      'Availability calendar and booking inquiry',
      'Luxury amenity highlights',
      'Private retreat experience positioning',
    ],
    launchDate: 'May 2026',
  },
  {
    id: 'cs-014',
    slug: 'plr',
    clientName: 'PLR',
    subdomain: 'plr.betterbusinesspartnersllc.com',
    tagline: 'Private label rights. Ready to sell. Ready to scale.',
    description: 'A PLR (Private Label Rights) content and licensing platform site. Built to showcase digital product libraries, licensing options, and reseller opportunities for entrepreneurs and content creators.',
    industry: 'Marketing / Agency',
    siteType: 'Digital Product & Licensing Site',
    status: 'In Development',
    featured: true,
    dateAdded: '2026-05-01',
    accentColor: '#F59E0B',
    gradient: 'linear-gradient(135deg, #78350F, #F59E0B)',
    tags: ['PLR', 'Private Label Rights', 'Digital Products', 'Licensing', 'Reseller'],
    highlights: [
      'Digital product library showcase',
      'Licensing and reseller options',
      'Instant download and delivery',
      'Entrepreneur and creator focused',
    ],
    launchDate: 'May 2026',
  },
];

// ============================================================
// Helper functions for CLIENT_SITES
// ============================================================
export function getClientSiteBySlug(slug: string): ClientSite | undefined {
  return CLIENT_SITES.find(s => s.slug === slug);
}

export function getLiveClientSites(): ClientSite[] {
  return CLIENT_SITES.filter(s => s.status === 'Live');
}

export function getFeaturedClientSites(): ClientSite[] {
  return CLIENT_SITES.filter(s => s.featured && s.status === 'Live');
}

export function getClientSitesByIndustry(industry: string): ClientSite[] {
  if (industry === 'All') return CLIENT_SITES;
  return CLIENT_SITES.filter(s => s.industry === industry);
}

export const CLIENT_INDUSTRIES: string[] = [
  'All',
  'IT / Technology',
  'Healthcare / Medical',
  'Legal / Law',
  'Real Estate',
  'Construction / Trades',
  'Automotive',
  'Finance / Insurance',
  'Retail / eCommerce',
  'Restaurant / Food',
  'Professional Services',
  'Home Services',
  'Education',
  'Fitness / Wellness',
  'Marketing / Agency',
  'Nonprofit',
  'Other',
];

// ============================================================
// SYSTEM TYPES (betterbusinesspartnersllc.com internal platform builds)
// ============================================================
export type System = {
  id: string;
  slug: string;
  title: string;
  category: string;
  tags: string[];
  description: string;
  longDescription: string;
  status: SystemStatus;
  featured: boolean;
  subdomain?: string;
  externalUrl?: string;
  thumbnail?: string;
  emoji?: string;
  industry: string;
  useCase: string;
  buildType: string;
  revenueModel: RevenueModel;
  dateAdded: string;
  features: string[];
  outcomes: string[];
};

export const CATEGORIES = [
  'All',
  'AI Tools',
  'ROI / Analytics',
  'Lead Generation',
  'Local / Directory',
  'Loyalty / CRM',
  'Contractor / Services',
  'Healthcare',
  'Content / Publishing',
  'Utility / SaaS',
  'Landing Pages',
  'GPS / Tracking',
  'Data Intelligence',
];

export const SYSTEMS: System[] = [
  {
    id: '1',
    slug: 'roi-modeling-platform',
    title: 'ROI Modeling Platform',
    category: 'ROI / Analytics',
    tags: ['ROI / Analytics', 'Utility / SaaS'],
    description: 'Interactive calculators and business value systems designed to quantify revenue impact.',
    longDescription: 'A comprehensive ROI modeling environment that enables businesses to quantify the financial impact of technology investments, operational changes, and marketing spend. Built with dynamic input models and real-time output visualization.',
    status: 'Live',
    featured: true,
    subdomain: 'roi.hawktech.agency',
    industry: 'Finance / Business',
    useCase: 'Revenue quantification, investment justification, sales enablement',
    buildType: 'Interactive Web Application',
    revenueModel: 'Lead Generation',
    dateAdded: '2024-01-15',
    features: [
      'Dynamic input calculators',
      'Real-time ROI visualization',
      'PDF report export',
      'Multi-scenario modeling',
      'Embeddable widget',
    ],
    outcomes: [
      'Quantify business value in minutes',
      'Generate sales-ready ROI reports',
      'Reduce sales cycle friction',
    ],
  },
  {
    id: '2',
    slug: 'gps-tracking-system',
    title: 'GPS Tracking System',
    category: 'GPS / Tracking',
    tags: ['GPS / Tracking', 'Lead Generation'],
    description: 'A live service platform focused on vehicle tracking, monitoring, and commercial lead generation.',
    longDescription: 'A full-featured GPS tracking and fleet management platform targeting commercial vehicle operators, logistics companies, and field service businesses. Includes real-time map visualization, alert systems, and a lead capture engine.',
    status: 'Live',
    featured: true,
    subdomain: 'gps.hawktech.agency',
    industry: 'Logistics / Fleet',
    useCase: 'Fleet management, commercial lead generation, vehicle monitoring',
    buildType: 'SaaS Platform',
    revenueModel: 'Lead Generation',
    dateAdded: '2024-02-01',
    features: [
      'Real-time GPS map tracking',
      'Fleet dashboard',
      'Alert and notification system',
      'Commercial inquiry funnel',
      'Mobile-responsive interface',
    ],
    outcomes: [
      'Drive qualified fleet management leads',
      'Demonstrate live tracking capability',
      'Convert visitors to service inquiries',
    ],
  },
  {
    id: '3',
    slug: 'loyalty-intelligence-engine',
    title: 'Loyalty Intelligence Engine',
    category: 'Loyalty / CRM',
    tags: ['Loyalty / CRM', 'ROI / Analytics'],
    description: 'A system designed to benchmark, analyze, and support loyalty program strategy.',
    longDescription: 'A strategic intelligence platform for loyalty program professionals. Provides benchmarking tools, program analysis frameworks, and ROI modeling specific to customer retention and loyalty economics.',
    status: 'Live',
    featured: true,
    subdomain: 'loyalty.hawktech.agency',
    industry: 'Retail / Consumer',
    useCase: 'Loyalty benchmarking, program strategy, retention analytics',
    buildType: 'Intelligence Platform',
    revenueModel: 'Lead Generation',
    dateAdded: '2024-02-15',
    features: [
      'Program benchmarking tools',
      'Loyalty ROI calculator',
      'Industry comparison data',
      'Strategy framework library',
      'Consultant inquiry funnel',
    ],
    outcomes: [
      'Position as loyalty intelligence authority',
      'Generate qualified consulting leads',
      'Provide immediate value to visitors',
    ],
  },
  {
    id: '4',
    slug: 'contractor-lead-platform',
    title: 'Contractor Lead Platform',
    category: 'Contractor / Services',
    tags: ['Contractor / Services', 'Lead Generation'],
    description: 'A service-focused digital system built to drive inquiries, credibility, and conversion.',
    longDescription: 'A high-converting contractor services platform that combines professional credibility signals, service showcase, and an optimized lead capture system. Designed for contractors who need a serious digital presence that actually generates business.',
    status: 'Live',
    featured: false,
    subdomain: 'contractor.hawktech.agency',
    industry: 'Construction / Services',
    useCase: 'Lead generation, credibility building, service showcase',
    buildType: 'Lead Generation Site',
    revenueModel: 'Lead Generation',
    dateAdded: '2024-03-01',
    features: [
      'Service showcase pages',
      'Trust signal architecture',
      'Multi-step inquiry form',
      'Project gallery',
      'Review integration',
    ],
    outcomes: [
      'Convert visitors to qualified leads',
      'Establish contractor credibility',
      'Reduce cost per lead',
    ],
  },
  {
    id: '5',
    slug: 'local-business-directory',
    title: 'Local Business Directory',
    category: 'Local / Directory',
    tags: ['Local / Directory', 'Data Intelligence'],
    description: 'A searchable platform designed to organize and surface local business intelligence.',
    longDescription: 'A premium local business directory platform with advanced search, category filtering, and business profile pages. Built to serve specific geographic markets and generate affiliate or advertising revenue.',
    status: 'Live',
    featured: false,
    subdomain: 'local.hawktech.agency',
    industry: 'Local Business / Directory',
    useCase: 'Local SEO, business discovery, affiliate revenue',
    buildType: 'Directory Platform',
    revenueModel: 'Affiliate',
    dateAdded: '2024-03-15',
    features: [
      'Advanced search and filtering',
      'Business profile pages',
      'Category taxonomy',
      'Map integration',
      'Review and rating system',
    ],
    outcomes: [
      'Capture local search traffic',
      'Generate affiliate revenue',
      'Build category authority',
    ],
  },
  {
    id: '6',
    slug: 'plr-content-platform',
    title: 'PLR Content Platform',
    category: 'Content / Publishing',
    tags: ['Content / Publishing', 'Utility / SaaS'],
    description: 'A digital content environment built to package, organize, and deliver monetizable assets.',
    longDescription: 'A structured content delivery platform for private label rights (PLR) content. Enables content creators and marketers to browse, preview, license, and download high-value content packages across multiple niches.',
    status: 'Live',
    featured: false,
    subdomain: 'plr.hawktech.agency',
    industry: 'Content / Publishing',
    useCase: 'Content licensing, digital product sales, content marketing',
    buildType: 'Digital Product Platform',
    revenueModel: 'Direct Sales',
    dateAdded: '2024-04-01',
    features: [
      'Content catalog with preview',
      'Category and niche filtering',
      'Licensing tier system',
      'Instant download delivery',
      'Affiliate program integration',
    ],
    outcomes: [
      'Generate passive content revenue',
      'Build content licensing business',
      'Scale without inventory',
    ],
  },
  {
    id: '7',
    slug: 'ai-prompt-utility',
    title: 'AI Prompt Utility',
    category: 'AI Tools',
    tags: ['AI Tools', 'Utility / SaaS'],
    description: 'A structured prompt engineering tool for business professionals and content teams.',
    longDescription: 'A practical AI prompt utility that helps business users generate, organize, and deploy high-performance prompts for content creation, sales copy, research, and operational tasks. No technical background required.',
    status: 'Live',
    featured: true,
    subdomain: 'ai.hawktech.agency',
    industry: 'AI / Productivity',
    useCase: 'Prompt engineering, content generation, AI workflow automation',
    buildType: 'AI Utility Tool',
    revenueModel: 'Subscription',
    dateAdded: '2024-04-15',
    features: [
      'Prompt library with categories',
      'Custom prompt builder',
      'Output preview',
      'Team sharing',
      'Export to clipboard/doc',
    ],
    outcomes: [
      'Reduce AI prompt iteration time',
      'Standardize team AI workflows',
      'Generate subscription revenue',
    ],
  },
  {
    id: '8',
    slug: 'healthcare-education-site',
    title: 'Healthcare Education Platform',
    category: 'Healthcare',
    tags: ['Healthcare', 'Lead Generation'],
    description: 'A patient education and lead generation platform for regenerative and functional medicine.',
    longDescription: 'A premium healthcare education site targeting patients interested in regenerative medicine, functional health, and alternative treatment options. Combines authoritative content with a structured patient inquiry system.',
    status: 'Live',
    featured: false,
    subdomain: 'health.hawktech.agency',
    industry: 'Healthcare / Medical',
    useCase: 'Patient education, lead generation, practice marketing',
    buildType: 'Healthcare Lead Site',
    revenueModel: 'Lead Generation',
    dateAdded: '2024-05-01',
    features: [
      'Condition and treatment pages',
      'Patient FAQ system',
      'Consultation request form',
      'Provider directory',
      'Educational resource library',
    ],
    outcomes: [
      'Attract qualified patient inquiries',
      'Establish medical authority',
      'Reduce patient acquisition cost',
    ],
  },
  {
    id: '9',
    slug: 'data-intelligence-build',
    title: 'Data Intelligence Platform',
    category: 'Data Intelligence',
    tags: ['Data Intelligence', 'ROI / Analytics'],
    description: 'A research and intelligence platform delivering structured data insights for business decisions.',
    longDescription: 'A data intelligence environment that aggregates, structures, and presents market research, competitive intelligence, and business analytics in a consumable format for decision-makers and analysts.',
    status: 'In Development',
    featured: false,
    subdomain: 'data.hawktech.agency',
    industry: 'Business Intelligence',
    useCase: 'Market research, competitive analysis, business intelligence',
    buildType: 'Intelligence Platform',
    revenueModel: 'Subscription',
    dateAdded: '2024-05-15',
    features: [
      'Data dashboard',
      'Market segment reports',
      'Competitive benchmarking',
      'Export and sharing',
      'Custom alert system',
    ],
    outcomes: [
      'Deliver actionable market intelligence',
      'Generate subscription revenue',
      'Build data authority',
    ],
  },
  {
    id: '10',
    slug: 'service-revenue-site',
    title: 'Service Business Revenue Site',
    category: 'Contractor / Services',
    tags: ['Contractor / Services', 'Lead Generation', 'Landing Pages'],
    description: 'A high-performance service business website built to convert visitors into revenue.',
    longDescription: 'A conversion-optimized service business website template designed for home services, professional services, and B2B service providers. Combines strong trust architecture with an aggressive lead capture system.',
    status: 'Live',
    featured: false,
    industry: 'Professional Services',
    useCase: 'Service business marketing, lead generation, conversion optimization',
    buildType: 'Service Business Site',
    revenueModel: 'Lead Generation',
    dateAdded: '2024-06-01',
    features: [
      'Service page architecture',
      'Trust signal framework',
      'Multi-step lead form',
      'Testimonial system',
      'Local SEO structure',
    ],
    outcomes: [
      'Increase service inquiry volume',
      'Reduce bounce rate',
      'Improve local search visibility',
    ],
  },
];

export function getSystemBySlug(slug: string): System | undefined {
  return SYSTEMS.find(s => s.slug === slug);
}

export function getSystemsByCategory(category: string): System[] {
  if (category === 'All') return SYSTEMS;
  return SYSTEMS.filter(s => s.tags.includes(category));
}

export function getFeaturedSystems(): System[] {
  return SYSTEMS.filter(s => s.featured);
}

export function getLiveSystems(): System[] {
  return SYSTEMS.filter(s => s.status === 'Live');
}
