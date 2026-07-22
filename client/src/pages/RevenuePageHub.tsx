/**
 * Revenue Page Hub — Better Business Partners LLC
 * URL: /revenue-page-hub
 * Design: BBP design system — white bg, #F97316 orange, #111827 dark, Plus Jakarta Sans
 * 15 sections: Hero · Problem · What Are Revenue Pages · How It Works · Scan Areas ·
 *              GPS Example · Free Page · Deliverables · Use Cases · Before/After ·
 *              Who It's For · Business Sense · Pricing · AI Tools · FAQ · Final CTA
 */
import { useEffect, useState } from 'react';
import { Link } from 'wouter';
import {
  CheckCircle, ChevronRight, Globe, FileText, Users, MessageSquare,
  Zap, Smartphone, Bot, BarChart3, Target, Calculator, ArrowRight,
  Search, TrendingUp, DollarSign, ChevronDown, ChevronUp, Star,
  Building2, Home, Briefcase, Heart, ShoppingBag, Cpu
} from 'lucide-react';
const F = "'Plus Jakarta Sans', -apple-system, sans-serif";

const SEO_TITLE = 'Revenue Page Hub | Find Missed Customers with AI | Better Business Partners LLC';
const SEO_DESC = 'Scan your website, find missed customer audiences, get one free Revenue Page, and activate a full Revenue Page Hub designed to help generate more leads.';

// ─── Hero Dashboard Mockup ────────────────────────────────────────────────────
function HubMockup() {
  return (
    <div style={{
      background: 'white',
      borderRadius: '16px',
      boxShadow: '0 20px 60px rgba(0,0,0,0.12)',
      border: '1px solid #e5e7eb',
      overflow: 'hidden',
      width: '100%',
      maxWidth: '620px',
    }}>
      {/* Top bar */}
      <div style={{ background: '#111827', padding: '10px 16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
        <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#ef4444' }} />
        <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#f59e0b' }} />
        <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#22c55e' }} />
        <span style={{ fontFamily: F, fontSize: '11px', color: 'rgba(255,255,255,0.6)', marginLeft: '8px' }}>Revenue Page Hub — Scan Dashboard</span>
      </div>
      {/* Three-panel body */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.1fr 1.1fr', minHeight: '240px' }}>
        {/* Left: Scan Input */}
        <div style={{ background: '#f9fafb', borderRight: '1px solid #e5e7eb', padding: '14px 12px' }}>
          <div style={{ fontFamily: F, fontWeight: 700, fontSize: '10px', color: '#F97316', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '10px' }}>Website Scan</div>
          {['Website URL', 'Business Name', 'Industry', 'Service Area'].map((label, i) => (
            <div key={i} style={{ marginBottom: '8px' }}>
              <div style={{ fontFamily: F, fontSize: '9px', color: '#6b7280', marginBottom: '3px' }}>{label}</div>
              <div style={{ background: 'white', border: '1px solid #d1d5db', borderRadius: '4px', padding: '5px 8px', fontFamily: F, fontSize: '9px', color: '#374151' }}>
                {i === 0 ? 'yoursite.com' : i === 1 ? 'Acme GPS Co.' : i === 2 ? 'Fleet Tracking' : 'Nationwide'}
              </div>
            </div>
          ))}
          <div style={{ background: '#F97316', borderRadius: '6px', padding: '7px 10px', textAlign: 'center', marginTop: '10px' }}>
            <span style={{ fontFamily: F, fontWeight: 700, fontSize: '9px', color: 'white' }}>Scan My Website →</span>
          </div>
        </div>
        {/* Middle: Missed Audiences */}
        <div style={{ background: 'white', borderRight: '1px solid #e5e7eb', padding: '14px 12px' }}>
          <div style={{ fontFamily: F, fontWeight: 700, fontSize: '10px', color: '#F97316', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '10px' }}>Missed Audiences Found</div>
          {['Homeowners', 'Property Managers', 'Contractors', 'Real Estate Agents', 'Commercial Buyers', 'Local Service Cos.'].map((aud, i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '6px' }}>
              <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: i < 3 ? '#F97316' : '#d1d5db', flexShrink: 0 }} />
              <span style={{ fontFamily: F, fontSize: '9px', color: i < 3 ? '#111827' : '#9ca3af' }}>{aud}</span>
              {i < 3 && <span style={{ marginLeft: 'auto', fontFamily: F, fontSize: '8px', color: '#22c55e', fontWeight: 700 }}>High</span>}
            </div>
          ))}
        </div>
        {/* Right: Free Page Preview */}
        <div style={{ background: '#fff7ed', padding: '14px 12px', position: 'relative' }}>
          <div style={{ position: 'absolute', top: '8px', right: '8px', background: '#F97316', borderRadius: '4px', padding: '2px 6px' }}>
            <span style={{ fontFamily: F, fontSize: '8px', fontWeight: 700, color: 'white' }}>Free Sample</span>
          </div>
          <div style={{ fontFamily: F, fontWeight: 700, fontSize: '10px', color: '#F97316', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '10px' }}>Free Revenue Page</div>
          <div style={{ fontFamily: F, fontWeight: 700, fontSize: '10px', color: '#111827', marginBottom: '4px' }}>GPS for Contractors</div>
          <div style={{ fontFamily: F, fontSize: '9px', color: '#6b7280', marginBottom: '8px', lineHeight: 1.4 }}>Track crews, equipment & jobsite costs in real time.</div>
          {['Crew visibility', 'Equipment theft alerts', 'Job cost tracking'].map((pt, i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '4px', marginBottom: '4px' }}>
              <CheckCircle size={8} color="#22c55e" />
              <span style={{ fontFamily: F, fontSize: '8px', color: '#374151' }}>{pt}</span>
            </div>
          ))}
          <div style={{ background: '#111827', borderRadius: '4px', padding: '5px 8px', textAlign: 'center', marginTop: '8px' }}>
            <span style={{ fontFamily: F, fontWeight: 700, fontSize: '8px', color: 'white' }}>Get a Free Quote →</span>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── FAQ Item ─────────────────────────────────────────────────────────────────
function FAQItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div style={{ borderBottom: '1px solid #e5e7eb' }}>
      <button
        onClick={() => setOpen(o => !o)}
        style={{
          width: '100%', display: 'flex', justifyContent: 'space-between', alignItems: 'center',
          padding: '18px 0', background: 'none', border: 'none', cursor: 'pointer',
          fontFamily: F, fontWeight: 700, fontSize: '15px', color: '#111827', textAlign: 'left', gap: '12px',
        }}
      >
        <span>{q}</span>
        {open ? <ChevronUp size={18} color="#F97316" style={{ flexShrink: 0 }} /> : <ChevronDown size={18} color="#F97316" style={{ flexShrink: 0 }} />}
      </button>
      {open && (
        <div style={{ fontFamily: F, fontSize: '14px', color: '#4b5563', lineHeight: 1.7, paddingBottom: '18px' }}>{a}</div>
      )}
    </div>
  );
}

// ─── Main Component ───────────────────────────────────────────────────────────
export default function RevenuePageHub() {
  useEffect(() => {
    document.title = SEO_TITLE;
    const meta = document.querySelector('meta[name="description"]');
    if (meta) meta.setAttribute('content', SEO_DESC);
  }, []);

  const GPS_EXAMPLES = [
    { audience: 'Construction Companies', pain: 'Losing track of crews, equipment, and jobsite costs', why: 'Contractors need real-time visibility to control costs and prevent theft', cta: 'See GPS for Construction →' },
    { audience: 'Field Service Businesses', pain: 'Dispatching inefficiency and missed service windows', why: 'Field teams need live routing and job status to serve more customers', cta: 'See GPS for Field Service →' },
    { audience: 'Delivery Companies', pain: 'Late deliveries and fuel waste from poor routing', why: 'Delivery fleets need optimized routes and proof-of-delivery tracking', cta: 'See GPS for Delivery →' },
    { audience: 'Car Rental Companies', pain: 'Vehicles going missing or being misused', why: 'Rental fleets need real-time location and geofence alerts', cta: 'See GPS for Car Rental →' },
    { audience: 'Government Fleets', pain: 'Compliance reporting and public accountability', why: 'Government agencies need audit trails and utilization reports', cta: 'See GPS for Government →' },
    { audience: 'Insurance Use Cases', pain: 'High premiums and fraud risk without telematics data', why: 'Insurers and policyholders need driving behavior data for savings', cta: 'See GPS for Insurance →' },
    { audience: 'Heavy Equipment Rental', pain: 'Equipment left on jobsites or returned damaged', why: 'Rental companies need location history and usage hour tracking', cta: 'See GPS for Equipment Rental →' },
    { audience: 'Event & Mobile Operations', pain: 'Managing multiple vehicles across temporary locations', why: 'Event operators need real-time coordination for mobile fleets', cta: 'See GPS for Events →' },
  ];

  const WHO_FOR = [
    { icon: <Home size={20} color="#F97316" />, type: 'Local Service Businesses', why: 'Often serve multiple neighborhoods or customer types with one generic page', pages: 'Location pages, service-type pages, seasonal pages' },
    { icon: <Building2 size={20} color="#F97316" />, type: 'Contractors', why: 'Different trades, project sizes, and client types need different messaging', pages: 'Residential, commercial, emergency, project-type pages' },
    { icon: <Home size={20} color="#F97316" />, type: 'Home Service Companies', why: 'Homeowners, landlords, and property managers all buy differently', pages: 'Homeowner pages, landlord pages, property manager pages' },
    { icon: <Briefcase size={20} color="#F97316" />, type: 'Real Estate Professionals', why: 'Buyers, sellers, investors, and renters all need different conversations', pages: 'Buyer pages, seller pages, investor pages, neighborhood pages' },
    { icon: <DollarSign size={20} color="#F97316" />, type: 'Mortgage Brokers', why: 'First-time buyers, refinancers, and investors have different needs', pages: 'First-time buyer pages, refinance pages, investment property pages' },
    { icon: <Heart size={20} color="#F97316" />, type: 'Healthcare Clinics', why: 'Different conditions, demographics, and insurance situations', pages: 'Condition pages, demographic pages, insurance pages' },
    { icon: <Star size={20} color="#F97316" />, type: 'Med Spas', why: 'Different treatments, age groups, and outcome goals', pages: 'Treatment pages, age-group pages, outcome pages' },
    { icon: <ShoppingBag size={20} color="#F97316" />, type: 'Restaurants & Hospitality', why: 'Catering, events, takeout, and dine-in are different buyer journeys', pages: 'Catering pages, event pages, group dining pages' },
    { icon: <Briefcase size={20} color="#F97316" />, type: 'B2B Service Companies', why: 'Different industries, company sizes, and decision-makers', pages: 'Industry pages, company-size pages, role-based pages' },
    { icon: <Cpu size={20} color="#F97316" />, type: 'SaaS Companies', why: 'Different use cases, verticals, and user roles', pages: 'Use-case pages, vertical pages, role-based pages' },
    { icon: <Building2 size={20} color="#F97316" />, type: 'Distributors & Dealers', why: 'Different product lines and buyer categories', pages: 'Product-line pages, buyer-type pages, region pages' },
    { icon: <Users size={20} color="#F97316" />, type: 'Consultants & Agencies', why: 'Different client industries, project types, and outcomes', pages: 'Industry pages, service pages, outcome pages' },
  ];

  const USE_CASES = [
    { icon: <Search size={22} color="#F97316" />, title: 'Search / SEO', desc: 'Give different customer types a page that speaks directly to what they are searching for.' },
    { icon: <Target size={22} color="#F97316" />, title: 'Paid Ads', desc: 'Send ad traffic to a page written specifically for that audience instead of a generic homepage.' },
    { icon: <MessageSquare size={22} color="#F97316" />, title: 'Sales Outreach', desc: 'Use Revenue Pages in emails, LinkedIn messages, and follow-up conversations.' },
    { icon: <Users size={22} color="#F97316" />, title: 'Partner Campaigns', desc: 'Create pages for referral partners, distributors, local partners, or industry-specific campaigns.' },
    { icon: <Globe size={22} color="#F97316" />, title: 'Social Media', desc: 'Share focused pages that speak to one pain point or customer type.' },
    { icon: <TrendingUp size={22} color="#F97316" />, title: 'Sales Follow-Up', desc: 'Send prospects a page that reinforces the exact use case they care about.' },
  ];

  const SCAN_ITEMS = [
    'Customer audiences your site already reaches',
    'Customer audiences your site may be missing',
    'Unclear messaging',
    'Weak calls to action',
    'Missing service pages',
    'Missing industry pages',
    'Missing location pages',
    'Missing pain-point pages',
    'Missing lead capture opportunities',
    'Unclear value propositions',
    'Weak trust signals',
    'Poor conversion paths',
    'Missed use cases',
    'Missed customer questions',
    'Missed sales angles',
  ];

  const DELIVERABLES = [
    'Customer-specific Revenue Pages',
    'Hosted Revenue Page Hub',
    'Page copy written around each audience',
    'Lead capture structure',
    'Calls to action',
    'Mobile-friendly page layouts',
    'Audience value propositions',
    'Pain-point messaging',
    'Page recommendations',
    'Basic monthly updates and support',
    'Option to add AI assistant or chatbot',
    'Option to add lead generation support',
    'Option to add consulting',
  ];

  const AI_TOOLS = [
    { icon: <Bot size={20} color="#F97316" />, name: 'AI Virtual Assistant', desc: 'Answer customer questions automatically on every Revenue Page.' },
    { icon: <MessageSquare size={20} color="#F97316" />, name: 'AI Chatbot Agent', desc: 'Engage visitors and capture leads around the clock.' },
    { icon: <Users size={20} color="#F97316" />, name: 'AI Lead Generation Tool', desc: 'Find and qualify new customer prospects for your business.' },
    { icon: <FileText size={20} color="#F97316" />, name: 'AI Copywriting Tool', desc: 'Generate audience-specific copy for pages, emails, and ads.' },
    { icon: <Briefcase size={20} color="#F97316" />, name: 'AI Consulting', desc: 'Work directly with an AI strategist to grow your revenue system.' },
    { icon: <Calculator size={20} color="#F97316" />, name: 'ROI Calculator', desc: 'Show prospects the financial value of your product or service.' },
    { icon: <Cpu size={20} color="#F97316" />, name: 'AI Agent Development', desc: 'Build custom AI agents for your specific business workflows.' },
    { icon: <ShoppingBag size={20} color="#F97316" />, name: 'AI Marketplace', desc: 'Access a growing library of AI tools built for business growth.' },
  ];

  const FAQS = [
    { q: 'What is a Revenue Page?', a: 'A Revenue Page is a customer-specific landing page built for a particular audience, service, industry, location, or use case. It helps that visitor understand why your business is relevant to them.' },
    { q: 'Do I need a new website?', a: 'No. The Revenue Page Hub is for businesses that already have a website and want to add better customer-specific pages.' },
    { q: 'What do I get for free?', a: 'You get a website scan preview, a missed audience preview, and one free Revenue Page so you can see the opportunity.' },
    { q: 'Why do I need different pages for different audiences?', a: 'Different customers care about different problems. A focused page can speak more directly to each audience than a general homepage.' },
    { q: 'Can I use these pages for ads or email campaigns?', a: 'Yes. Revenue Pages can be used for paid ads, sales outreach, email follow-up, social campaigns, local SEO, and partner campaigns.' },
    { q: 'Can Better Business Partners help improve the pages?', a: 'Yes. You can use the system self-service or request done-with-you help, AI consulting, copy polish, campaign support, or custom build support.' },
    { q: 'Is this technical?', a: 'No. It is designed for normal business owners. The goal is simple: find missed audiences, create useful pages, and help generate more business.' },
  ];

  return (
    <div className="bbp-page-frame" style={{ background: '#ffffff', minHeight: '100vh', fontFamily: F }}>
      {/* ── HERO ─────────────────────────────────────────────────────────────── */}
      <section style={{ background: '#ffffff', paddingTop: '80px' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '64px 24px 48px' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '56px', alignItems: 'center' }}>
            {/* Left copy */}
            <div>
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', background: '#fff7ed', border: '1px solid #fed7aa', borderRadius: '100px', padding: '6px 14px', marginBottom: '20px' }}>
                <div style={{ width: '7px', height: '7px', borderRadius: '50%', background: '#22c55e' }} />
                <span style={{ fontFamily: F, fontWeight: 600, fontSize: '12px', color: '#c2410c' }}>Revenue Page Hub</span>
              </div>
              <h1 style={{ fontFamily: F, fontWeight: 800, fontSize: 'clamp(30px, 4vw, 52px)', lineHeight: 1.1, letterSpacing: '-0.02em', color: '#111827', margin: '0 0 18px' }}>
                Already Have a Website?{' '}
                <span style={{ background: 'linear-gradient(135deg, #F97316, #ea580c)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
                  Find the Customers Your Site Is Missing.
                </span>
              </h1>
              <p style={{ fontFamily: F, fontSize: '17px', color: '#4b5563', lineHeight: 1.7, margin: '0 0 28px', maxWidth: '480px' }}>
                Enter your website and we'll scan it for missed customer audiences, weak messaging, missing landing pages, and revenue opportunities. Then we'll build one free Revenue Page so you can see how your business could speak directly to a new customer type.
              </p>
              <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', marginBottom: '16px' }}>
                <Link href="/scan">
                  <button style={{ padding: '14px 26px', borderRadius: '10px', background: 'linear-gradient(135deg, #F97316, #ea580c)', border: 'none', cursor: 'pointer', fontFamily: F, fontWeight: 700, fontSize: '15px', color: 'white', display: 'flex', alignItems: 'center', gap: '8px', boxShadow: '0 4px 20px rgba(249,115,22,0.35)' }}>
                    <Search size={16} /> Scan My Website Free
                  </button>
                </Link>
                <button
                  onClick={() => document.getElementById('how-it-works')?.scrollIntoView({ behavior: 'smooth' })}
                  style={{ padding: '14px 26px', borderRadius: '10px', background: 'white', border: '2px solid #e5e7eb', cursor: 'pointer', fontFamily: F, fontWeight: 600, fontSize: '15px', color: '#374151', display: 'flex', alignItems: 'center', gap: '8px' }}
                >
                  See How Revenue Pages Work <ChevronRight size={16} />
                </button>
              </div>
              <p style={{ fontFamily: F, fontSize: '13px', color: '#6b7280', margin: 0 }}>
                One free Revenue Page. No credit card. See the opportunity before you activate the full hub.
              </p>
            </div>
            {/* Right mockup */}
            <div style={{ display: 'flex', justifyContent: 'center' }}>
              <HubMockup />
            </div>
          </div>
        </div>
      </section>

      {/* ── SECTION 1: Problem ───────────────────────────────────────────────── */}
      <section style={{ background: '#f9fafb', padding: '72px 24px' }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '48px' }}>
            <h2 style={{ fontFamily: F, fontWeight: 800, fontSize: 'clamp(24px, 3.5vw, 38px)', color: '#111827', margin: '0 0 16px' }}>Most Websites Only Speak to Part of the Market</h2>
            <p style={{ fontFamily: F, fontSize: '16px', color: '#6b7280', lineHeight: 1.7, maxWidth: '680px', margin: '0 auto' }}>
              A typical business website explains what the company does, but it often speaks to customers in one general way. The problem is that different customers care about different problems, outcomes, services, and reasons to buy.
            </p>
            <p style={{ fontFamily: F, fontSize: '16px', color: '#6b7280', lineHeight: 1.7, maxWidth: '680px', margin: '16px auto 0' }}>
              That means your website may be missing people who would be interested in your business if the message spoke directly to them. Better Business Partners helps fix that by finding the customer audiences your current website may not be reaching and creating Revenue Pages for them.
            </p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '24px' }}>
            {[
              { title: 'Your Website Is Too General', desc: 'A general homepage cannot always speak clearly to every customer type, service need, or buying situation.' },
              { title: 'Customers Do Not Always See Themselves', desc: 'If a visitor does not quickly see how your business helps their specific problem, they may leave without contacting you.' },
              { title: 'You May Be Missing Revenue Opportunities', desc: 'More focused pages can give your business more chances to attract, explain, and convert different types of customers.' },
            ].map((card, i) => (
              <div key={i} style={{ background: 'white', borderRadius: '16px', padding: '28px', border: '1px solid #e5e7eb', boxShadow: '0 2px 12px rgba(0,0,0,0.05)' }}>
                <div style={{ width: '40px', height: '40px', borderRadius: '10px', background: '#fff7ed', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '16px' }}>
                  <span style={{ fontFamily: F, fontWeight: 800, fontSize: '18px', color: '#F97316' }}>{i + 1}</span>
                </div>
                <h3 style={{ fontFamily: F, fontWeight: 700, fontSize: '17px', color: '#111827', margin: '0 0 10px' }}>{card.title}</h3>
                <p style={{ fontFamily: F, fontSize: '14px', color: '#6b7280', lineHeight: 1.6, margin: 0 }}>{card.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SECTION 2: What Are Revenue Pages ───────────────────────────────── */}
      <section style={{ background: '#ffffff', padding: '72px 24px' }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '56px', alignItems: 'start' }}>
            <div>
              <h2 style={{ fontFamily: F, fontWeight: 800, fontSize: 'clamp(24px, 3.5vw, 38px)', color: '#111827', margin: '0 0 20px' }}>What Are Revenue Pages?</h2>
              <p style={{ fontFamily: F, fontSize: '16px', color: '#4b5563', lineHeight: 1.7, margin: '0 0 20px' }}>
                Revenue Pages are customer-specific landing pages built for different audiences, industries, services, locations, or use cases. Each page is designed to speak directly to one type of customer and explain why your business is relevant to them.
              </p>
              <p style={{ fontFamily: F, fontWeight: 700, fontSize: '14px', color: '#111827', margin: '0 0 12px' }}>Each Revenue Page can include:</p>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
                {['A customer-specific headline', 'Pain points for that audience', 'Value propositions', 'Service explanation', 'Trust points', 'Lead capture', 'Calls to action', 'FAQs', 'Next-step recommendations'].map((item, i) => (
                  <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <CheckCircle size={14} color="#22c55e" style={{ flexShrink: 0 }} />
                    <span style={{ fontFamily: F, fontSize: '13px', color: '#374151' }}>{item}</span>
                  </div>
                ))}
              </div>
            </div>
            {/* General vs Revenue Page comparison */}
            <div>
              <div style={{ background: '#f9fafb', borderRadius: '16px', padding: '28px', border: '1px solid #e5e7eb', marginBottom: '16px' }}>
                <div style={{ fontFamily: F, fontWeight: 700, fontSize: '11px', color: '#9ca3af', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '10px' }}>General Website Page</div>
                <div style={{ fontFamily: F, fontWeight: 700, fontSize: '18px', color: '#374151', marginBottom: '8px' }}>"We offer GPS tracking."</div>
                <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', background: '#fee2e2', borderRadius: '6px', padding: '4px 10px' }}>
                  <span style={{ fontFamily: F, fontSize: '12px', color: '#dc2626', fontWeight: 600 }}>Broad message — speaks to everyone generally</span>
                </div>
              </div>
              <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '16px' }}>
                <ArrowRight size={24} color="#F97316" style={{ transform: 'rotate(90deg)' }} />
              </div>
              <div style={{ background: '#fff7ed', borderRadius: '16px', padding: '28px', border: '2px solid #fed7aa' }}>
                <div style={{ fontFamily: F, fontWeight: 700, fontSize: '11px', color: '#F97316', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '10px' }}>Revenue Page</div>
                <div style={{ fontFamily: F, fontWeight: 700, fontSize: '15px', color: '#111827', marginBottom: '8px', lineHeight: 1.4 }}>"GPS Tracking for Construction Companies That Need to Control Crews, Equipment, Trucks, and Jobsite Costs."</div>
                <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', background: '#dcfce7', borderRadius: '6px', padding: '4px 10px' }}>
                  <span style={{ fontFamily: F, fontSize: '12px', color: '#16a34a', fontWeight: 600 }}>Specific and more relevant to that buyer</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── SECTION 3: How It Works ──────────────────────────────────────────── */}
      <section id="how-it-works" style={{ background: '#f9fafb', padding: '72px 24px' }}>
        <div style={{ maxWidth: '900px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '48px' }}>
            <h2 style={{ fontFamily: F, fontWeight: 800, fontSize: 'clamp(24px, 3.5vw, 38px)', color: '#111827', margin: '0 0 12px' }}>How the Revenue Page Hub Works</h2>
            <p style={{ fontFamily: F, fontSize: '16px', color: '#6b7280', margin: 0 }}>A simple path from website scan to customer-specific pages.</p>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0' }}>
            {[
              { step: '01', title: 'Enter Your Website', desc: 'Give us your website URL, business name, industry, and contact information.' },
              { step: '02', title: 'We Scan Your Current Site', desc: 'The system reviews your messaging, services, customer focus, calls to action, and page structure.' },
              { step: '03', title: 'We Find Missed Customer Audiences', desc: 'We identify customer types your business could target more directly with dedicated Revenue Pages.' },
              { step: '04', title: 'We Build One Free Revenue Page', desc: 'You get one free sample page built for a high-value missed audience so you can see the opportunity.' },
              { step: '05', title: 'Activate the Full Revenue Page Hub', desc: 'When ready, activate the rest of your Revenue Pages and start using them for search, ads, outreach, email, social, and sales follow-up.' },
            ].map((s, i) => (
              <div key={i} style={{ display: 'flex', gap: '24px', alignItems: 'flex-start', position: 'relative', paddingBottom: i < 4 ? '32px' : '0' }}>
                {/* Connector line */}
                {i < 4 && <div style={{ position: 'absolute', left: '27px', top: '56px', width: '2px', height: 'calc(100% - 24px)', background: 'linear-gradient(to bottom, #F97316, #fed7aa)', borderRadius: '1px' }} />}
                <div style={{ width: '56px', height: '56px', borderRadius: '50%', background: i === 3 ? 'linear-gradient(135deg, #F97316, #ea580c)' : 'white', border: i === 3 ? 'none' : '2px solid #F97316', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, boxShadow: '0 4px 12px rgba(249,115,22,0.2)', zIndex: 1 }}>
                  <span style={{ fontFamily: F, fontWeight: 800, fontSize: '14px', color: i === 3 ? 'white' : '#F97316' }}>{s.step}</span>
                </div>
                <div style={{ background: 'white', borderRadius: '14px', padding: '20px 24px', border: '1px solid #e5e7eb', flex: 1, boxShadow: '0 2px 8px rgba(0,0,0,0.04)' }}>
                  <h3 style={{ fontFamily: F, fontWeight: 700, fontSize: '17px', color: '#111827', margin: '0 0 6px' }}>{s.title}</h3>
                  <p style={{ fontFamily: F, fontSize: '14px', color: '#6b7280', lineHeight: 1.6, margin: 0 }}>{s.desc}</p>
                </div>
              </div>
            ))}
          </div>
          <div style={{ textAlign: 'center', marginTop: '40px' }}>
            <Link href="/scan">
              <button style={{ padding: '14px 32px', borderRadius: '10px', background: 'linear-gradient(135deg, #F97316, #ea580c)', border: 'none', cursor: 'pointer', fontFamily: F, fontWeight: 700, fontSize: '16px', color: 'white', boxShadow: '0 4px 20px rgba(249,115,22,0.35)', display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
                <Search size={16} /> Scan My Website Free
              </button>
            </Link>
          </div>
        </div>
      </section>

      {/* ── SECTION 4: What the Scan Looks For ──────────────────────────────── */}
      <section style={{ background: '#ffffff', padding: '72px 24px' }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '48px' }}>
            <h2 style={{ fontFamily: F, fontWeight: 800, fontSize: 'clamp(24px, 3.5vw, 38px)', color: '#111827', margin: '0 0 12px' }}>What the Website Scan Looks For</h2>
            <p style={{ fontFamily: F, fontSize: '16px', color: '#6b7280', margin: 0 }}>We are not just checking design. We are looking for missed business opportunities.</p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: '14px' }}>
            {SCAN_ITEMS.map((item, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', background: '#f9fafb', borderRadius: '10px', padding: '14px 16px', border: '1px solid #e5e7eb' }}>
                <CheckCircle size={16} color="#F97316" style={{ flexShrink: 0, marginTop: '1px' }} />
                <span style={{ fontFamily: F, fontSize: '14px', color: '#374151', lineHeight: 1.5 }}>{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SECTION 5: GPS Example ───────────────────────────────────────────── */}
      <section style={{ background: '#f9fafb', padding: '72px 24px' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '16px' }}>
            <h2 style={{ fontFamily: F, fontWeight: 800, fontSize: 'clamp(24px, 3.5vw, 38px)', color: '#111827', margin: '0 0 12px' }}>Example: One Business, Many Revenue Pages</h2>
            <p style={{ fontFamily: F, fontSize: '16px', color: '#6b7280', maxWidth: '680px', margin: '0 auto 8px', lineHeight: 1.7 }}>
              One business may sell one core product or service, but different customers buy for different reasons. Revenue Pages help each customer type understand the value in their own language.
            </p>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', background: '#fff7ed', border: '1px solid #fed7aa', borderRadius: '8px', padding: '8px 16px', marginTop: '8px' }}>
              <span style={{ fontFamily: F, fontWeight: 700, fontSize: '13px', color: '#c2410c' }}>Example Business: GPS Tracking Company</span>
            </div>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: '20px', marginTop: '32px' }}>
            {GPS_EXAMPLES.map((ex, i) => (
              <div key={i} style={{ background: 'white', borderRadius: '14px', padding: '22px', border: '1px solid #e5e7eb', boxShadow: '0 2px 10px rgba(0,0,0,0.04)' }}>
                <h3 style={{ fontFamily: F, fontWeight: 700, fontSize: '14px', color: '#111827', margin: '0 0 8px' }}>GPS Tracking for {ex.audience}</h3>
                <div style={{ fontFamily: F, fontSize: '12px', color: '#6b7280', marginBottom: '6px' }}><strong style={{ color: '#374151' }}>Pain:</strong> {ex.pain}</div>
                <div style={{ fontFamily: F, fontSize: '12px', color: '#6b7280', marginBottom: '12px' }}><strong style={{ color: '#374151' }}>Why it matters:</strong> {ex.why}</div>
                <div style={{ fontFamily: F, fontSize: '12px', color: '#F97316', fontWeight: 600, cursor: 'pointer' }}>{ex.cta}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SECTION 6: Free Revenue Page ────────────────────────────────────── */}
      <section style={{ background: '#111827', padding: '72px 24px' }}>
        <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '40px' }}>
            <h2 style={{ fontFamily: F, fontWeight: 800, fontSize: 'clamp(24px, 3.5vw, 38px)', color: 'white', margin: '0 0 12px' }}>Your Free Revenue Page</h2>
            <p style={{ fontFamily: F, fontSize: '16px', color: 'rgba(255,255,255,0.65)', margin: 0 }}>We build one page first so you can see the value before activating the full hub.</p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '32px', alignItems: 'center' }}>
            {/* Preview card */}
            <div style={{ background: '#fff7ed', borderRadius: '20px', padding: '32px', border: '2px solid #fed7aa', position: 'relative' }}>
              <div style={{ position: 'absolute', top: '-12px', left: '24px', background: '#F97316', borderRadius: '8px', padding: '4px 14px' }}>
                <span style={{ fontFamily: F, fontWeight: 700, fontSize: '12px', color: 'white' }}>Free Sample Page</span>
              </div>
              <div style={{ fontFamily: F, fontWeight: 800, fontSize: '18px', color: '#111827', marginBottom: '8px' }}>GPS Tracking for Construction Companies</div>
              <div style={{ fontFamily: F, fontSize: '13px', color: '#6b7280', marginBottom: '16px' }}>Why this audience matters: Construction companies lose thousands monthly to equipment theft, crew inefficiency, and poor jobsite cost tracking.</div>
              <div style={{ marginBottom: '16px' }}>
                <div style={{ fontFamily: F, fontWeight: 700, fontSize: '12px', color: '#374151', marginBottom: '8px' }}>Pain points addressed:</div>
                {['Crews going off-route', 'Equipment theft and loss', 'Inaccurate job cost tracking', 'No real-time visibility'].map((pt, i) => (
                  <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px' }}>
                    <CheckCircle size={13} color="#22c55e" />
                    <span style={{ fontFamily: F, fontSize: '13px', color: '#374151' }}>{pt}</span>
                  </div>
                ))}
              </div>
              <div style={{ fontFamily: F, fontSize: '12px', color: '#6b7280', marginBottom: '16px' }}><strong>Page goal:</strong> Capture leads from construction company owners and fleet managers searching for GPS solutions.</div>
              <div style={{ background: '#F97316', borderRadius: '8px', padding: '10px 16px', textAlign: 'center', marginBottom: '10px', cursor: 'pointer' }}>
                <span style={{ fontFamily: F, fontWeight: 700, fontSize: '14px', color: 'white' }}>Get a Free Quote for Your Fleet →</span>
              </div>
              <div style={{ background: 'white', borderRadius: '8px', padding: '12px', border: '1px solid #e5e7eb' }}>
                <div style={{ fontFamily: F, fontSize: '11px', color: '#9ca3af', marginBottom: '6px' }}>Quick Contact Form</div>
                {['Your Name', 'Company Name', 'Email Address'].map((field, i) => (
                  <div key={i} style={{ background: '#f9fafb', border: '1px solid #e5e7eb', borderRadius: '4px', padding: '6px 10px', marginBottom: '6px', fontFamily: F, fontSize: '11px', color: '#9ca3af' }}>{field}</div>
                ))}
              </div>
            </div>
            {/* Copy */}
            <div>
              <p style={{ fontFamily: F, fontSize: '16px', color: 'rgba(255,255,255,0.8)', lineHeight: 1.7, margin: '0 0 28px' }}>
                Instead of asking you to guess whether this will help, we build one free sample page. You can review the page, see the audience angle, and decide whether you want to activate the full Revenue Page Hub.
              </p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                <Link href="/scan">
                  <button style={{ padding: '14px 28px', borderRadius: '10px', background: 'linear-gradient(135deg, #F97316, #ea580c)', border: 'none', cursor: 'pointer', fontFamily: F, fontWeight: 700, fontSize: '15px', color: 'white', display: 'flex', alignItems: 'center', gap: '8px', boxShadow: '0 4px 20px rgba(249,115,22,0.4)' }}>
                    <Search size={16} /> Get My Free Revenue Page
                  </button>
                </Link>
                <button
                  type="button"
                  onClick={() => { const el = document.getElementById('how-it-works'); if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' }); }}
                  style={{ padding: '14px 28px', borderRadius: '10px', background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.2)', cursor: 'pointer', fontFamily: F, fontWeight: 600, fontSize: '15px', color: 'white', display: 'flex', alignItems: 'center', gap: '8px' }}
                >
                  See Example Revenue Page <ChevronRight size={16} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── SECTION 7: Deliverables ──────────────────────────────────────────── */}
      <section style={{ background: '#ffffff', padding: '72px 24px' }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '48px' }}>
            <h2 style={{ fontFamily: F, fontWeight: 800, fontSize: 'clamp(24px, 3.5vw, 38px)', color: '#111827', margin: '0 0 12px' }}>What You Get When You Activate the Full Hub</h2>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: '14px' }}>
            {DELIVERABLES.map((item, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', background: '#f9fafb', borderRadius: '10px', padding: '14px 16px', border: '1px solid #e5e7eb' }}>
                <CheckCircle size={16} color="#22c55e" style={{ flexShrink: 0, marginTop: '1px' }} />
                <span style={{ fontFamily: F, fontSize: '14px', color: '#374151', lineHeight: 1.5 }}>{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SECTION 8: Use Cases ─────────────────────────────────────────────── */}
      <section style={{ background: '#f9fafb', padding: '72px 24px' }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '48px' }}>
            <h2 style={{ fontFamily: F, fontWeight: 800, fontSize: 'clamp(24px, 3.5vw, 38px)', color: '#111827', margin: '0 0 12px' }}>How You Can Use Revenue Pages</h2>
            <p style={{ fontFamily: F, fontSize: '16px', color: '#6b7280', margin: 0 }}>These pages are not just for your website. They can support your entire sales and marketing system.</p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '20px' }}>
            {USE_CASES.map((uc, i) => (
              <div key={i} style={{ background: 'white', borderRadius: '14px', padding: '24px', border: '1px solid #e5e7eb', boxShadow: '0 2px 10px rgba(0,0,0,0.04)' }}>
                <div style={{ width: '44px', height: '44px', borderRadius: '12px', background: '#fff7ed', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '14px' }}>{uc.icon}</div>
                <h3 style={{ fontFamily: F, fontWeight: 700, fontSize: '16px', color: '#111827', margin: '0 0 8px' }}>{uc.title}</h3>
                <p style={{ fontFamily: F, fontSize: '14px', color: '#6b7280', lineHeight: 1.6, margin: 0 }}>{uc.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SECTION 9: Before / After ────────────────────────────────────────── */}
      <section style={{ background: '#ffffff', padding: '72px 24px' }}>
        <div style={{ maxWidth: '900px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '48px' }}>
            <h2 style={{ fontFamily: F, fontWeight: 800, fontSize: 'clamp(24px, 3.5vw, 38px)', color: '#111827', margin: 0 }}>Before and After</h2>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px' }}>
            {/* Before */}
            <div style={{ background: '#f9fafb', borderRadius: '16px', padding: '28px', border: '2px solid #e5e7eb' }}>
              <div style={{ fontFamily: F, fontWeight: 800, fontSize: '16px', color: '#374151', marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#9ca3af' }} />
                Generic Website
              </div>
              {['One broad message', 'Unclear customer targeting', 'Few dedicated landing pages', 'Weaker campaign fit', 'Visitors may not see themselves', 'Harder to explain different use cases'].map((item, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '8px', marginBottom: '10px' }}>
                  <div style={{ width: '16px', height: '16px', borderRadius: '50%', background: '#fee2e2', border: '1px solid #fca5a5', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, marginTop: '1px' }}>
                    <span style={{ color: '#dc2626', fontSize: '10px', fontWeight: 700 }}>✕</span>
                  </div>
                  <span style={{ fontFamily: F, fontSize: '14px', color: '#6b7280', lineHeight: 1.5 }}>{item}</span>
                </div>
              ))}
            </div>
            {/* After */}
            <div style={{ background: '#fff7ed', borderRadius: '16px', padding: '28px', border: '2px solid #fed7aa' }}>
              <div style={{ fontFamily: F, fontWeight: 800, fontSize: '16px', color: '#111827', marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#F97316' }} />
                Revenue Page Hub
              </div>
              {['Customer-specific pages', 'Clearer value propositions', 'Better audience targeting', 'Stronger sales follow-up', 'Better campaign destinations', 'More reasons for visitors to contact you'].map((item, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '8px', marginBottom: '10px' }}>
                  <CheckCircle size={16} color="#22c55e" style={{ flexShrink: 0, marginTop: '1px' }} />
                  <span style={{ fontFamily: F, fontSize: '14px', color: '#374151', lineHeight: 1.5 }}>{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── SECTION 10: Who This Is For ──────────────────────────────────────── */}
      <section style={{ background: '#f9fafb', padding: '72px 24px' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '48px' }}>
            <h2 style={{ fontFamily: F, fontWeight: 800, fontSize: 'clamp(24px, 3.5vw, 38px)', color: '#111827', margin: 0 }}>Who This Is For</h2>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: '20px' }}>
            {WHO_FOR.map((item, i) => (
              <div key={i} style={{ background: 'white', borderRadius: '14px', padding: '22px', border: '1px solid #e5e7eb', boxShadow: '0 2px 10px rgba(0,0,0,0.04)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '12px' }}>
                  <div style={{ width: '36px', height: '36px', borderRadius: '10px', background: '#fff7ed', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>{item.icon}</div>
                  <h3 style={{ fontFamily: F, fontWeight: 700, fontSize: '14px', color: '#111827', margin: 0 }}>{item.type}</h3>
                </div>
                <p style={{ fontFamily: F, fontSize: '12px', color: '#6b7280', lineHeight: 1.5, margin: '0 0 8px' }}><strong style={{ color: '#374151' }}>Why:</strong> {item.why}</p>
                <p style={{ fontFamily: F, fontSize: '12px', color: '#F97316', fontWeight: 600, margin: 0 }}>Pages: {item.pages}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SECTION 11: Why This Makes Business Sense ───────────────────────── */}
      <section style={{ background: '#111827', padding: '72px 24px' }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '48px' }}>
            <h2 style={{ fontFamily: F, fontWeight: 800, fontSize: 'clamp(24px, 3.5vw, 38px)', color: 'white', margin: 0 }}>Why This Makes Business Sense</h2>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: '20px' }}>
            {[
              { title: 'More Relevant Messaging', desc: 'Each page speaks directly to one customer type, making your business feel more relevant.', icon: <MessageSquare size={22} color="#F97316" /> },
              { title: 'More Lead Opportunities', desc: 'More focused pages give your business more ways to attract and convert potential customers.', icon: <TrendingUp size={22} color="#F97316" /> },
              { title: 'Better Sales Conversations', desc: 'Revenue Pages help prospects understand the exact value before they contact you.', icon: <Users size={22} color="#F97316" /> },
              { title: 'One Extra Customer Can Pay for It', desc: 'For many businesses, one new customer can cover the cost of the Revenue Page Hub.', icon: <DollarSign size={22} color="#F97316" /> },
            ].map((card, i) => (
              <div key={i} style={{ background: 'rgba(255,255,255,0.06)', borderRadius: '16px', padding: '28px', border: '1px solid rgba(255,255,255,0.1)' }}>
                <div style={{ width: '44px', height: '44px', borderRadius: '12px', background: 'rgba(249,115,22,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '16px' }}>{card.icon}</div>
                <h3 style={{ fontFamily: F, fontWeight: 700, fontSize: '16px', color: 'white', margin: '0 0 10px' }}>{card.title}</h3>
                <p style={{ fontFamily: F, fontSize: '14px', color: 'rgba(255,255,255,0.65)', lineHeight: 1.6, margin: 0 }}>{card.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SECTION 12: Pricing ──────────────────────────────────────────────── */}
      <section style={{ background: '#f9fafb', padding: '72px 24px' }}>
        <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '16px' }}>
            <h2 style={{ fontFamily: F, fontWeight: 800, fontSize: 'clamp(24px, 3.5vw, 38px)', color: '#111827', margin: '0 0 12px' }}>Simple Pricing</h2>
            <p style={{ fontFamily: F, fontSize: '16px', color: '#6b7280', margin: 0 }}>Start with a free scan and one free Revenue Page. Activate the full hub when you see the value.</p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '24px', marginTop: '40px' }}>
            {/* Card 1: Free */}
            <div style={{ background: 'white', borderRadius: '20px', padding: '32px', border: '1px solid #e5e7eb', boxShadow: '0 4px 20px rgba(0,0,0,0.06)' }}>
              <div style={{ fontFamily: F, fontWeight: 700, fontSize: '14px', color: '#6b7280', marginBottom: '8px' }}>Free Website Scan</div>
              <div style={{ fontFamily: F, fontWeight: 800, fontSize: '36px', color: '#111827', marginBottom: '4px' }}>$0</div>
              <div style={{ fontFamily: F, fontSize: '13px', color: '#9ca3af', marginBottom: '24px' }}>No credit card required</div>
              {['Website scan preview', 'Missed audience preview', 'One free Revenue Page', 'Recommended next steps', 'No credit card required'].map((f, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '10px' }}>
                  <CheckCircle size={15} color="#22c55e" />
                  <span style={{ fontFamily: F, fontSize: '14px', color: '#374151' }}>{f}</span>
                </div>
              ))}
              <Link href="/scan">
                <button style={{ width: '100%', padding: '13px', borderRadius: '10px', background: 'white', border: '2px solid #F97316', cursor: 'pointer', fontFamily: F, fontWeight: 700, fontSize: '15px', color: '#F97316', marginTop: '20px' }}>
                  Scan My Website Free
                </button>
              </Link>
            </div>
            {/* Card 2: Revenue Page Hub — featured */}
            <div style={{ background: '#111827', borderRadius: '20px', padding: '32px', border: '2px solid #F97316', boxShadow: '0 8px 40px rgba(249,115,22,0.25)', position: 'relative' }}>
              <div style={{ position: 'absolute', top: '-12px', left: '50%', transform: 'translateX(-50%)', background: 'linear-gradient(135deg, #F97316, #ea580c)', borderRadius: '8px', padding: '4px 16px', whiteSpace: 'nowrap' }}>
                <span style={{ fontFamily: F, fontWeight: 700, fontSize: '12px', color: 'white' }}>Most Popular</span>
              </div>
              <div style={{ fontFamily: F, fontWeight: 700, fontSize: '14px', color: '#F97316', marginBottom: '8px' }}>Revenue Page Hub</div>
              <div style={{ display: 'flex', alignItems: 'baseline', gap: '4px', marginBottom: '4px' }}>
                <span style={{ fontFamily: F, fontWeight: 800, fontSize: '36px', color: 'white' }}>$495</span>
                <span style={{ fontFamily: F, fontSize: '14px', color: 'rgba(255,255,255,0.5)' }}>setup</span>
              </div>
              <div style={{ fontFamily: F, fontSize: '14px', color: 'rgba(255,255,255,0.5)', marginBottom: '24px' }}>+ $199/month</div>
              {['Customer-specific Revenue Pages', 'Hosted Revenue Page Hub', 'Lead capture structure', 'Page activation', 'Ongoing updates and support', 'Built to help generate more leads'].map((f, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '10px' }}>
                  <CheckCircle size={15} color="#22c55e" />
                  <span style={{ fontFamily: F, fontSize: '14px', color: 'rgba(255,255,255,0.85)' }}>{f}</span>
                </div>
              ))}
              <Link href="/scan">
                <button style={{ width: '100%', padding: '13px', borderRadius: '10px', background: 'linear-gradient(135deg, #F97316, #ea580c)', border: 'none', cursor: 'pointer', fontFamily: F, fontWeight: 700, fontSize: '15px', color: 'white', marginTop: '20px', boxShadow: '0 4px 16px rgba(249,115,22,0.4)' }}>
                  Activate My Revenue Page Hub
                </button>
              </Link>
            </div>
            {/* Card 3: Custom */}
            <div style={{ background: 'white', borderRadius: '20px', padding: '32px', border: '1px solid #e5e7eb', boxShadow: '0 4px 20px rgba(0,0,0,0.06)' }}>
              <div style={{ fontFamily: F, fontWeight: 700, fontSize: '14px', color: '#6b7280', marginBottom: '8px' }}>Done-With-You Growth Support</div>
              <div style={{ fontFamily: F, fontWeight: 800, fontSize: '36px', color: '#111827', marginBottom: '4px' }}>Custom</div>
              <div style={{ fontFamily: F, fontSize: '13px', color: '#9ca3af', marginBottom: '24px' }}>Request a quote</div>
              {['Page review and polish', 'Copy refinement', 'Campaign recommendations', 'AI consulting add-on', 'Lead generation support', 'Custom AI tools or assistant options'].map((f, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '10px' }}>
                  <CheckCircle size={15} color="#22c55e" />
                  <span style={{ fontFamily: F, fontSize: '14px', color: '#374151' }}>{f}</span>
                </div>
              ))}
              <Link href="/ai-consulting">
                <button style={{ width: '100%', padding: '13px', borderRadius: '10px', background: 'white', border: '2px solid #e5e7eb', cursor: 'pointer', fontFamily: F, fontWeight: 700, fontSize: '15px', color: '#374151', marginTop: '20px' }}>
                  Request Growth Support
                </button>
              </Link>
              <p style={{ fontFamily: F, fontSize: '11px', color: '#9ca3af', lineHeight: 1.5, marginTop: '12px', marginBottom: 0 }}>
                Third-party tools, advanced integrations, custom CRM connections, paid databases, paid APIs, advertising spend, and specialized build work may be quoted separately.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── SECTION 13: AI Tools Add-Ons ────────────────────────────────────── */}
      <section style={{ background: '#ffffff', padding: '72px 24px' }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '48px' }}>
            <h2 style={{ fontFamily: F, fontWeight: 800, fontSize: 'clamp(24px, 3.5vw, 38px)', color: '#111827', margin: '0 0 12px' }}>Add AI Tools When You Are Ready</h2>
            <p style={{ fontFamily: F, fontSize: '16px', color: '#6b7280', margin: 0 }}>Your Revenue Page Hub can become the starting point for a larger AI growth system.</p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: '16px' }}>
            {AI_TOOLS.map((tool, i) => (
              <div key={i} style={{ background: '#f9fafb', borderRadius: '14px', padding: '20px', border: '1px solid #e5e7eb', display: 'flex', alignItems: 'flex-start', gap: '12px' }}>
                <div style={{ width: '40px', height: '40px', borderRadius: '10px', background: '#fff7ed', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>{tool.icon}</div>
                <div>
                  <h3 style={{ fontFamily: F, fontWeight: 700, fontSize: '14px', color: '#111827', margin: '0 0 4px' }}>{tool.name}</h3>
                  <p style={{ fontFamily: F, fontSize: '12px', color: '#6b7280', lineHeight: 1.5, margin: 0 }}>{tool.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SECTION 14: FAQ ──────────────────────────────────────────────────── */}
      <section style={{ background: '#f9fafb', padding: '72px 24px' }}>
        <div style={{ maxWidth: '760px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '48px' }}>
            <h2 style={{ fontFamily: F, fontWeight: 800, fontSize: 'clamp(24px, 3.5vw, 38px)', color: '#111827', margin: 0 }}>Frequently Asked Questions</h2>
          </div>
          <div style={{ background: 'white', borderRadius: '16px', padding: '8px 32px', border: '1px solid #e5e7eb', boxShadow: '0 2px 12px rgba(0,0,0,0.05)' }}>
            {FAQS.map((faq, i) => <FAQItem key={i} q={faq.q} a={faq.a} />)}
          </div>
        </div>
      </section>

      {/* ── SECTION 15: Final CTA ────────────────────────────────────────────── */}
      <section className="bbp-bottom-frame" style={{ background: '#111827', padding: '80px 24px' }}>
        <div style={{ maxWidth: '700px', margin: '0 auto', textAlign: 'center' }}>
          <h2 style={{ fontFamily: F, fontWeight: 800, fontSize: 'clamp(24px, 4vw, 42px)', color: 'white', margin: '0 0 16px', lineHeight: 1.2 }}>
            Ready to Find the Customers Your Website Is Missing?
          </h2>
          <p style={{ fontFamily: F, fontSize: '17px', color: 'rgba(255,255,255,0.7)', lineHeight: 1.7, margin: '0 0 36px' }}>
            Start with a free scan. We'll identify missed customer audiences and build one free Revenue Page so you can see how your site could bring in more business.
          </p>
          <div style={{ display: 'flex', gap: '14px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link href="/scan">
              <button style={{ padding: '15px 32px', borderRadius: '12px', background: 'linear-gradient(135deg, #F97316, #ea580c)', border: 'none', cursor: 'pointer', fontFamily: F, fontWeight: 700, fontSize: '16px', color: 'white', display: 'flex', alignItems: 'center', gap: '8px', boxShadow: '0 6px 24px rgba(249,115,22,0.45)' }}>
                <Search size={17} /> Scan My Website Free
              </button>
            </Link>
            <Link href="/scan">
              <button style={{ padding: '15px 32px', borderRadius: '12px', background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.2)', cursor: 'pointer', fontFamily: F, fontWeight: 600, fontSize: '16px', color: 'white', display: 'flex', alignItems: 'center', gap: '8px' }}>
                Activate Revenue Page Hub <ArrowRight size={17} />
              </button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
