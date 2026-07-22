/**
 * DIY Full Website Builder — Better Business Partners LLC
 * URL: /diy-website-builder
 * Design: matches new homepage — white bg, #F97316 orange, #111827 dark, Plus Jakarta Sans
 * 10 sections: Hero · For You · What's Included · How It Works · Audience Pages ·
 *              Path Comparison · Built for Owners · Comparison Table · Pricing · Add-On Tools · Final CTA
 */
import { useEffect } from 'react';
import { Link } from 'wouter';
import {
  CheckCircle, ChevronRight, Globe, FileText, Users, MessageSquare,
  Zap, Smartphone, PenTool, Rocket, Bot, BarChart3, ShoppingBag,
  Target, Calculator, Star, ArrowRight, Layout, Cpu
} from 'lucide-react';
const F = "'Plus Jakarta Sans', -apple-system, sans-serif";

// ─── Hero Builder Mockup ──────────────────────────────────────────────────────
function BuilderMockup() {
  return (
    <div style={{
      background: 'white',
      borderRadius: '16px',
      boxShadow: '0 20px 60px rgba(0,0,0,0.12)',
      border: '1px solid #e5e7eb',
      overflow: 'hidden',
      width: '100%',
      maxWidth: '560px',
    }}>
      {/* Top bar */}
      <div style={{ background: '#111827', padding: '12px 16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
        <div style={{ width: 10, height: 10, borderRadius: '50%', background: '#ef4444' }} />
        <div style={{ width: 10, height: 10, borderRadius: '50%', background: '#f59e0b' }} />
        <div style={{ width: 10, height: 10, borderRadius: '50%', background: '#22c55e' }} />
        <span style={{ marginLeft: '8px', color: 'rgba(255,255,255,0.6)', fontSize: '12px', fontFamily: F }}>AI Website Builder — Better Business Partners</span>
      </div>
      {/* 3-panel layout */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.2fr 1fr', minHeight: '260px' }}>
        {/* Left: Business Info */}
        <div style={{ background: '#f9fafb', borderRight: '1px solid #e5e7eb', padding: '16px' }}>
          <div style={{ fontSize: '10px', fontWeight: 800, color: '#F97316', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: '12px', fontFamily: F }}>Business Info</div>
          {[
            { label: 'Business Name', val: 'Peak Roofing Co.' },
            { label: 'Industry', val: 'Roofing & Exterior' },
            { label: 'Location', val: 'Salt Lake City, UT' },
            { label: 'Services', val: 'Roof Repair, Replace...' },
            { label: 'Best Customers', val: 'Homeowners, Mgrs' },
            { label: 'Website Goal', val: 'Get more leads' },
          ].map((row, i) => (
            <div key={i} style={{ marginBottom: '8px' }}>
              <div style={{ fontSize: '9px', color: '#9ca3af', fontFamily: F, marginBottom: '2px' }}>{row.label}</div>
              <div style={{ fontSize: '11px', color: '#111827', fontWeight: 600, fontFamily: F, background: 'white', borderRadius: '5px', padding: '4px 7px', border: '1px solid #e5e7eb' }}>{row.val}</div>
            </div>
          ))}
        </div>
        {/* Middle: AI Builder */}
        <div style={{ borderRight: '1px solid #e5e7eb', padding: '16px' }}>
          <div style={{ fontSize: '10px', fontWeight: 800, color: '#111827', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: '12px', fontFamily: F }}>AI Website Builder</div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '6px' }}>
            <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#22c55e', flexShrink: 0 }} />
            <span style={{ fontSize: '11px', color: '#374151', fontFamily: F }}>Homepage</span>
          </div>
          {['Service Pages', 'About Page', 'Contact Page', 'Lead Forms', 'Revenue Pages'].map((item, i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '6px' }}>
              <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: i < 3 ? '#22c55e' : '#F97316', flexShrink: 0 }} />
              <span style={{ fontSize: '11px', color: '#374151', fontFamily: F }}>{item}</span>
            </div>
          ))}
          <div style={{ marginTop: '12px', background: 'linear-gradient(135deg, #F97316, #ea580c)', borderRadius: '6px', padding: '6px 10px', textAlign: 'center' }}>
            <span style={{ fontSize: '10px', fontWeight: 700, color: 'white', fontFamily: F }}>Building your site...</span>
          </div>
          <div style={{ marginTop: '8px', height: '6px', background: '#f3f4f6', borderRadius: '3px', overflow: 'hidden' }}>
            <div style={{ width: '72%', height: '100%', background: 'linear-gradient(90deg, #F97316, #ea580c)', borderRadius: '3px' }} />
          </div>
          <div style={{ fontSize: '9px', color: '#9ca3af', fontFamily: F, marginTop: '4px', textAlign: 'right' }}>72% complete</div>
        </div>
        {/* Right: Preview */}
        <div style={{ padding: '16px' }}>
          <div style={{ fontSize: '10px', fontWeight: 800, color: '#111827', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: '12px', fontFamily: F }}>Website Preview</div>
          {/* Mini site preview */}
          <div style={{ background: '#111827', borderRadius: '6px', padding: '8px', marginBottom: '8px' }}>
            <div style={{ background: '#F97316', borderRadius: '3px', padding: '4px 6px', marginBottom: '4px' }}>
              <div style={{ fontSize: '8px', fontWeight: 700, color: 'white', fontFamily: F }}>Peak Roofing Co.</div>
            </div>
            <div style={{ fontSize: '7px', color: 'rgba(255,255,255,0.6)', fontFamily: F, marginBottom: '4px' }}>Trusted Roofing in Salt Lake City</div>
            <div style={{ display: 'flex', gap: '3px' }}>
              <div style={{ background: '#F97316', borderRadius: '2px', padding: '2px 5px', fontSize: '7px', color: 'white', fontFamily: F }}>Get Quote</div>
              <div style={{ background: 'rgba(255,255,255,0.1)', borderRadius: '2px', padding: '2px 5px', fontSize: '7px', color: 'white', fontFamily: F }}>Services</div>
            </div>
          </div>
          {/* Mobile preview */}
          <div style={{ background: '#f9fafb', borderRadius: '6px', padding: '6px', border: '1px solid #e5e7eb', marginBottom: '6px' }}>
            <div style={{ fontSize: '8px', color: '#6b7280', fontFamily: F, marginBottom: '3px' }}>📱 Mobile</div>
            <div style={{ background: '#111827', borderRadius: '3px', height: '30px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <span style={{ fontSize: '7px', color: '#F97316', fontFamily: F, fontWeight: 700 }}>Peak Roofing</span>
            </div>
          </div>
          <div style={{ background: '#fff7ed', borderRadius: '5px', padding: '5px 7px', border: '1px solid #fed7aa' }}>
            <div style={{ fontSize: '8px', color: '#ea580c', fontWeight: 700, fontFamily: F }}>Revenue Page</div>
            <div style={{ fontSize: '7px', color: '#9a3412', fontFamily: F }}>Homeowners · Insurance · Commercial</div>
          </div>
        </div>
      </div>
      {/* Badge */}
      <div style={{ background: '#f9fafb', borderTop: '1px solid #e5e7eb', padding: '10px 16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
        <Star size={13} color="#f59e0b" fill="#f59e0b" />
        <span style={{ fontSize: '12px', fontWeight: 700, color: '#111827', fontFamily: F }}>Full website + Revenue Pages built together.</span>
      </div>
    </div>
  );
}

// ─── What's Included Cards ────────────────────────────────────────────────────
const INCLUDED_CARDS = [
  { icon: <Globe size={22} />, title: 'Homepage', desc: 'Make a strong first impression and clearly explain who you are, what you do, and why customers should contact you.' },
  { icon: <FileText size={22} />, title: 'Service Pages', desc: 'Help customers quickly understand your services and how you solve their problem.' },
  { icon: <Users size={22} />, title: 'Revenue Pages', desc: 'Speak directly to different customer types, industries, or use cases so more visitors feel like your business is relevant to them. Revenue Pages are landing pages built for specific customer types, industries, services, or use cases.' },
  { icon: <MessageSquare size={22} />, title: 'Lead Capture Forms', desc: 'Turn visitors into real inquiries by collecting the information you need to follow up.' },
  { icon: <Zap size={22} />, title: 'Calls to Action', desc: 'Guide visitors toward the next step with clear buttons and conversion paths.' },
  { icon: <Smartphone size={22} />, title: 'Mobile-Friendly Layout', desc: 'Make sure your site works clearly and professionally on phones, tablets, and desktops.' },
  { icon: <PenTool size={22} />, title: 'AI-Written Copy', desc: 'Get practical website copy written around your business, services, and customer needs.' },
  { icon: <Rocket size={22} />, title: 'Launch-Ready Structure', desc: 'Start with a complete structure you can review, improve, and publish faster.' },
];

// ─── Process Steps ────────────────────────────────────────────────────────────
const PROCESS_STEPS = [
  { num: '1', title: 'Tell Us About Your Business', desc: 'Enter your business name, services, location, and goals. No technical knowledge needed.' },
  { num: '2', title: 'AI Builds Your Website Structure', desc: 'Your homepage, service pages, contact section, calls to action, and lead forms are created for you.' },
  { num: '3', title: 'AI Finds Your Customer Audiences', desc: 'The system identifies the different customer types your business should be speaking to directly.' },
  { num: '4', title: 'AI Creates Revenue Pages', desc: 'Each customer type gets a dedicated Revenue Page written around their needs, pain points, and reason to contact you.' },
  { num: '5', title: 'Review, Edit, and Launch', desc: 'Review your site, make changes, or get expert help to polish and publish faster.' },
];

// ─── Benefit Cards ────────────────────────────────────────────────────────────
const BENEFITS = [
  'No coding required',
  'No blank page problem',
  'Built around your business',
  'Includes lead capture',
  'Includes Revenue Pages',
  'Easy to review',
  'Upgrade to expert help if needed',
];

// ─── Add-On Tools ─────────────────────────────────────────────────────────────
const ADD_ON_TOOLS = [
  { icon: <Bot size={20} />, title: 'AI Virtual Assistant', href: '/services/ai-virtual-assistant' },
  { icon: <MessageSquare size={20} />, title: 'AI Chatbot Agent', href: '/services/ai-chatbots' },
  { icon: <Target size={20} />, title: 'AI Lead Generation Tool', href: '/ai-lead-generation-tool' },
  { icon: <PenTool size={20} />, title: 'AI Copywriting Tool', href: '/services/ai-copywriting' },
  { icon: <Calculator size={20} />, title: 'ROI Calculator', href: '/tools/roi-calculator' },
  { icon: <Cpu size={20} />, title: 'AI Consulting', href: '/ai-consulting' },
  { icon: <Layout size={20} />, title: 'AI Logo & Brand Design', href: '/services/brand-identity' },
  { icon: <ShoppingBag size={20} />, title: 'AI Marketplace', href: '/ai-marketplace' },
];

// ─── Main ─────────────────────────────────────────────────────────────────────
export default function DIYWebsiteBuilder() {
  useEffect(() => {
    document.title = 'DIY AI Website Builder for Small Businesses | Better Business Partners LLC';
    const meta = document.querySelector('meta[name="description"]');
    if (meta) meta.setAttribute('content', 'Build a complete AI-powered business website with homepage, service pages, lead capture, and audience-specific revenue pages using Better Business Partners LLC.');
  }, []);

  return (
    <div className="bbp-page-frame" style={{ background: '#ffffff', minHeight: '100vh', fontFamily: F }}>
      {/* ── HERO ─────────────────────────────────────────────────────────────── */}
      <section style={{ background: '#ffffff', paddingTop: '80px' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '60px 24px 48px' }}>
          <div className="hero-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '60px', alignItems: 'center' }}>
            {/* Left */}
            <div>
              {/* Eyebrow */}
              <div style={{
                display: 'inline-flex', alignItems: 'center', gap: '8px',
                background: '#fff7ed', border: '1px solid #fed7aa',
                borderRadius: '100px', padding: '5px 14px', marginBottom: '20px',
              }}>
                <Rocket size={13} color="#F97316" />
                <span style={{ fontFamily: F, fontWeight: 700, fontSize: '12px', color: '#ea580c', letterSpacing: '0.05em' }}>DIY AI Website Builder</span>
              </div>
              <h1 style={{
                fontFamily: F, fontWeight: 800,
                fontSize: 'clamp(28px, 4vw, 50px)',
                lineHeight: 1.1, letterSpacing: '-0.025em',
                color: '#111827', margin: '0 0 20px',
              }}>
                Build a Full Business Website With AI —{' '}
                <span style={{ color: '#F97316' }}>Then Add Revenue Pages</span>{' '}
                for Every Customer Type
              </h1>
              <p style={{ fontSize: '17px', color: '#4b5563', lineHeight: 1.7, margin: '0 0 32px', maxWidth: '480px' }}>
                Build a complete business website with the pages, lead capture, and audience-specific revenue pages you need to attract more customers, explain your value clearly, and turn visitors into leads.
              </p>
              <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
                <Link href="/website-studio">
                  <button style={{
                    padding: '14px 24px', borderRadius: '10px',
                    background: 'linear-gradient(135deg, #F97316, #ea580c)',
                    border: 'none', cursor: 'pointer', fontFamily: F,
                    fontWeight: 700, fontSize: '15px', color: 'white',
                    boxShadow: '0 4px 18px rgba(249,115,22,0.42)',
                    display: 'flex', alignItems: 'center', gap: '8px',
                  }}>
                    Build My Website <ArrowRight size={16} />
                  </button>
                </Link>
                <a href="#how-it-works">
                  <button style={{
                    padding: '14px 24px', borderRadius: '10px',
                    background: 'white', border: '1.5px solid #d1d5db',
                    cursor: 'pointer', fontFamily: F,
                    fontWeight: 700, fontSize: '15px', color: '#111827',
                    display: 'flex', alignItems: 'center', gap: '8px',
                  }}>
                    See How It Works <ChevronRight size={16} />
                  </button>
                </a>
              </div>
            </div>
            {/* Right: Mockup */}
            <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
              <BuilderMockup />
            </div>
          </div>
        </div>
      </section>

      {/* ── SECTION 1: For Businesses That Need a Real Website ───────────────── */}
      <section style={{ background: '#f9fafb', padding: '64px 24px' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <div className="s1-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '60px', alignItems: 'center' }}>
            <div>
              <h2 style={{ fontFamily: F, fontWeight: 800, fontSize: 'clamp(22px, 3vw, 34px)', color: '#111827', margin: '0 0 16px', lineHeight: 1.2 }}>
                This Is for Businesses That Need a Real Website Fast
              </h2>
              <p style={{ color: '#4b5563', fontSize: '15px', lineHeight: 1.7, marginBottom: '24px' }}>
                If you do not have a website, or your current website is outdated, weak, confusing, or not bringing in leads, this tool helps you build a complete business website without starting from scratch.
              </p>
              <p style={{ color: '#4b5563', fontSize: '15px', lineHeight: 1.7, marginBottom: '20px' }}>
                It is designed for normal business owners who need something practical:
              </p>
              {[
                'A professional homepage',
                'Clear service pages',
                'Strong calls to action',
                'Mobile-friendly design',
                'Lead capture',
                'Customer-specific Revenue Pages',
                'A site that explains what you do and why people should contact you',
              ].map((item, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', marginBottom: '10px' }}>
                  <CheckCircle size={16} color="#F97316" style={{ flexShrink: 0, marginTop: '2px' }} />
                  <span style={{ fontSize: '14px', color: '#374151', lineHeight: 1.5 }}>{item}</span>
                </div>
              ))}
            </div>
            {/* Visual callout */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              {[
                { icon: '🏗️', title: 'No website yet?', desc: 'Build your full business website from scratch — fast.' },
                { icon: '😕', title: 'Outdated website?', desc: 'Replace it with a modern, lead-generating site.' },
                { icon: '📉', title: 'Not getting leads?', desc: 'Add Revenue Pages that speak directly to each customer type.' },
              ].map((card, i) => (
                <div key={i} style={{ background: 'white', borderRadius: '14px', padding: '20px 24px', border: '1.5px solid #e5e7eb', display: 'flex', alignItems: 'flex-start', gap: '16px' }}>
                  <span style={{ fontSize: '28px', flexShrink: 0 }}>{card.icon}</span>
                  <div>
                    <div style={{ fontWeight: 700, fontSize: '15px', color: '#111827', marginBottom: '4px' }}>{card.title}</div>
                    <div style={{ fontSize: '13px', color: '#6b7280', lineHeight: 1.5 }}>{card.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── SECTION 2: What Your Website Includes ────────────────────────────── */}
      <section style={{ background: '#ffffff', padding: '64px 24px' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '40px' }}>
            <h2 style={{ fontFamily: F, fontWeight: 800, fontSize: 'clamp(22px, 3vw, 34px)', color: '#111827', margin: '0 0 8px' }}>
              What Your Website Includes
            </h2>
            <p style={{ color: '#6b7280', fontSize: '15px', margin: 0 }}>Everything a real business website needs — built by AI, guided by you.</p>
          </div>
          <div className="cards-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '16px' }}>
            {INCLUDED_CARDS.map((card, i) => (
              <div key={i} style={{ background: '#f9fafb', borderRadius: '14px', padding: '24px 20px', border: '1.5px solid #e5e7eb' }}>
                <div style={{ color: '#F97316', marginBottom: '12px' }}>{card.icon}</div>
                <div style={{ fontWeight: 700, fontSize: '14px', color: '#111827', marginBottom: '8px' }}>{card.title}</div>
                <div style={{ fontSize: '13px', color: '#6b7280', lineHeight: 1.6 }}>{card.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SECTION 3: How It Works ───────────────────────────────────────────── */}
      <section id="how-it-works" style={{ background: '#f9fafb', padding: '64px 24px' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '48px' }}>
            <h2 style={{ fontFamily: F, fontWeight: 800, fontSize: 'clamp(22px, 3vw, 34px)', color: '#111827', margin: '0 0 8px' }}>
              How the DIY Website Builder Works
            </h2>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0' }}>
            {PROCESS_STEPS.map((step, i) => (
              <div key={i} style={{ display: 'flex', gap: '24px', alignItems: 'flex-start', marginBottom: i < PROCESS_STEPS.length - 1 ? '0' : '0' }}>
                {/* Step number + connector */}
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', flexShrink: 0 }}>
                  <div style={{
                    width: '52px', height: '52px', borderRadius: '50%',
                    background: i === 0 ? 'linear-gradient(135deg, #F97316, #ea580c)' : '#111827',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    color: 'white', fontWeight: 800, fontSize: '18px', fontFamily: F,
                    boxShadow: i === 0 ? '0 4px 14px rgba(249,115,22,0.4)' : 'none',
                    flexShrink: 0,
                  }}>{step.num}</div>
                  {i < PROCESS_STEPS.length - 1 && (
                    <div style={{ width: '2px', height: '40px', background: '#e5e7eb', margin: '4px 0' }} />
                  )}
                </div>
                {/* Content */}
                <div style={{ paddingBottom: i < PROCESS_STEPS.length - 1 ? '24px' : '0', paddingTop: '12px' }}>
                  <div style={{ fontWeight: 700, fontSize: '16px', color: '#111827', marginBottom: '6px' }}>{step.title}</div>
                  <div style={{ fontSize: '14px', color: '#6b7280', lineHeight: 1.6, maxWidth: '560px' }}>{step.desc}</div>
                </div>
              </div>
            ))}
          </div>
          <div style={{ marginTop: '40px', textAlign: 'center' }}>
            <Link href="/website-studio">
              <button style={{
                padding: '14px 28px', borderRadius: '10px',
                background: 'linear-gradient(135deg, #F97316, #ea580c)',
                border: 'none', cursor: 'pointer', fontFamily: F,
                fontWeight: 700, fontSize: '15px', color: 'white',
                boxShadow: '0 4px 18px rgba(249,115,22,0.42)',
                display: 'inline-flex', alignItems: 'center', gap: '8px',
              }}>
                Start Building My Website <ArrowRight size={16} />
              </button>
            </Link>
          </div>
        </div>
      </section>

      {/* ── SECTION 4: Why Revenue Pages ────────────────────────────────────── */}
      <section style={{ background: '#ffffff', padding: '64px 24px' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <div className="s4-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '60px', alignItems: 'center' }}>
            <div>
              <h2 style={{ fontFamily: F, fontWeight: 800, fontSize: 'clamp(22px, 3vw, 34px)', color: '#111827', margin: '0 0 16px', lineHeight: 1.2 }}>
                Why We Add Revenue Pages to Every Website
              </h2>
              <p style={{ color: '#4b5563', fontSize: '15px', lineHeight: 1.7, marginBottom: '16px' }}>
                Most websites are too general. They explain the business once and hope every customer understands the value. But different customers care about different problems.
              </p>
              <p style={{ color: '#4b5563', fontSize: '15px', lineHeight: 1.7, marginBottom: '16px' }}>
                Revenue Pages help your business speak directly to each type of customer. Revenue Pages are landing pages built for specific customer types, industries, services, or use cases.
              </p>
              <div style={{ background: '#fff7ed', borderRadius: '12px', padding: '20px', border: '1px solid #fed7aa', marginBottom: '20px' }}>
                <div style={{ fontWeight: 700, fontSize: '13px', color: '#ea580c', marginBottom: '8px' }}>Example: A Contractor</div>
                <p style={{ fontSize: '13px', color: '#9a3412', lineHeight: 1.6, margin: '0 0 8px' }}>
                  A contractor may need different pages for homeowners, property managers, builders, real estate agents, insurance work, and commercial projects.
                </p>
              </div>
              <p style={{ color: '#4b5563', fontSize: '14px', lineHeight: 1.7, marginBottom: '12px' }}>Each audience page can explain:</p>
              {["The customer's problem", 'Why your service matters', 'What outcome they want', 'Why they should trust you', 'What they should do next'].map((item, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
                  <CheckCircle size={14} color="#F97316" />
                  <span style={{ fontSize: '13px', color: '#374151' }}>{item}</span>
                </div>
              ))}
            </div>
            {/* Visual: audience page examples */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <div style={{ fontWeight: 700, fontSize: '13px', color: '#6b7280', marginBottom: '4px', textTransform: 'uppercase', letterSpacing: '0.06em' }}>Revenue Pages for a Contractor</div>
              {['Homeowners', 'Property Managers', 'Builders & Developers', 'Real Estate Agents', 'Insurance Work', 'Commercial Projects'].map((audience, i) => (
                <div key={i} style={{
                  background: 'white', borderRadius: '10px', padding: '14px 18px',
                  border: '1.5px solid #e5e7eb',
                  display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#F97316', flexShrink: 0 }} />
                    <span style={{ fontWeight: 600, fontSize: '14px', color: '#111827' }}>{audience}</span>
                  </div>
                  <div style={{ background: '#f9fafb', borderRadius: '6px', padding: '3px 10px', fontSize: '11px', color: '#6b7280', fontWeight: 600 }}>Revenue Page</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── SECTION 5: Path Comparison ───────────────────────────────────────── */}
      <section style={{ background: '#f9fafb', padding: '64px 24px' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '40px' }}>
            <h2 style={{ fontFamily: F, fontWeight: 800, fontSize: 'clamp(22px, 3vw, 34px)', color: '#111827', margin: '0 0 8px' }}>
              New Website Path vs. Existing Website Path
            </h2>
            <p style={{ color: '#6b7280', fontSize: '15px', margin: 0 }}>Choose the path that fits where you are right now.</p>
          </div>
          <div className="path-grid" style={{ display: 'grid', gridTemplateColumns: '1fr auto 1fr', gap: '24px', alignItems: 'start' }}>
            {/* New Website */}
            <div style={{ background: 'white', borderRadius: '16px', padding: '32px', border: '2px solid #F97316', boxShadow: '0 4px 20px rgba(249,115,22,0.12)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '8px' }}>
                <Rocket size={20} color="#F97316" />
                <div style={{ fontWeight: 800, fontSize: '18px', color: '#111827' }}>New Website Path</div>
              </div>
              <div style={{ fontSize: '12px', color: '#F97316', fontWeight: 700, marginBottom: '16px' }}>Best for:</div>
              {['New businesses', 'Businesses with no website', 'Outdated websites', 'Weak websites', 'Businesses starting from scratch'].map((item, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
                  <CheckCircle size={13} color="#F97316" />
                  <span style={{ fontSize: '13px', color: '#374151' }}>{item}</span>
                </div>
              ))}
              <div style={{ borderTop: '1px solid #f3f4f6', margin: '20px 0 16px' }} />
              <div style={{ fontSize: '12px', color: '#6b7280', fontWeight: 700, marginBottom: '12px' }}>You get:</div>
              {['Full AI-built website', 'Homepage', 'Service pages', 'Contact page', 'Lead capture', 'Revenue Pages'].map((item, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
                  <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#F97316', flexShrink: 0 }} />
                  <span style={{ fontSize: '13px', color: '#374151' }}>{item}</span>
                </div>
              ))}
              <Link href="/website-studio">
                <button style={{
                  width: '100%', marginTop: '20px', padding: '13px',
                  borderRadius: '10px',
                  background: 'linear-gradient(135deg, #F97316, #ea580c)',
                  border: 'none', cursor: 'pointer', fontFamily: F,
                  fontWeight: 700, fontSize: '14px', color: 'white',
                }}>
                  Build My Full Website →
                </button>
              </Link>
            </div>
            {/* OR */}
            <div style={{
              width: '48px', height: '48px', borderRadius: '50%',
              background: 'white', border: '1.5px solid #e5e7eb',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontWeight: 800, fontSize: '12px', color: '#6b7280', flexShrink: 0,
              marginTop: '80px',
            }}>OR</div>
            {/* Existing Website */}
            <div style={{ background: 'white', borderRadius: '16px', padding: '32px', border: '1.5px solid #e5e7eb' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '8px' }}>
                <BarChart3 size={20} color="#3b82f6" />
                <div style={{ fontWeight: 800, fontSize: '18px', color: '#111827' }}>Existing Website Path</div>
              </div>
              <div style={{ fontSize: '12px', color: '#3b82f6', fontWeight: 700, marginBottom: '16px' }}>Best for:</div>
              {['Businesses that already have a website', 'Businesses that want more leads', 'Websites missing customer audiences', 'Companies that want targeted Revenue Pages'].map((item, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
                  <CheckCircle size={13} color="#3b82f6" />
                  <span style={{ fontSize: '13px', color: '#374151' }}>{item}</span>
                </div>
              ))}
              <div style={{ borderTop: '1px solid #f3f4f6', margin: '20px 0 16px' }} />
              <div style={{ fontSize: '12px', color: '#6b7280', fontWeight: 700, marginBottom: '12px' }}>You get:</div>
              {['Website scan', 'Missed audience report', 'One free sample revenue page', 'Option to activate full Revenue Page Hub'].map((item, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
                  <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#3b82f6', flexShrink: 0 }} />
                  <span style={{ fontSize: '13px', color: '#374151' }}>{item}</span>
                </div>
              ))}
              <Link href="/hub-demo">
                <button style={{
                  width: '100%', marginTop: '20px', padding: '13px',
                  borderRadius: '10px',
                  background: 'linear-gradient(135deg, #3b82f6, #2563eb)',
                  border: 'none', cursor: 'pointer', fontFamily: F,
                  fontWeight: 700, fontSize: '14px', color: 'white',
                }}>
                  Scan My Current Website →
                </button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── SECTION 6: Built for Owners ──────────────────────────────────────── */}
      <section style={{ background: '#ffffff', padding: '64px 24px' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <div className="s6-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '60px', alignItems: 'center' }}>
            <div>
              <h2 style={{ fontFamily: F, fontWeight: 800, fontSize: 'clamp(22px, 3vw, 34px)', color: '#111827', margin: '0 0 16px', lineHeight: 1.2 }}>
                Built for Business Owners,{' '}
                <span style={{ color: '#F97316' }}>Not Web Designers</span>
              </h2>
              <p style={{ color: '#4b5563', fontSize: '15px', lineHeight: 1.7, marginBottom: '0' }}>
                You do not need to know coding, design, hosting, SEO structure, funnels, or AI prompting. The builder walks you through the information it needs, then helps create a practical website designed around business growth.
              </p>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
              {BENEFITS.map((benefit, i) => (
                <div key={i} style={{
                  background: '#f9fafb', borderRadius: '10px', padding: '16px',
                  border: '1.5px solid #e5e7eb',
                  display: 'flex', alignItems: 'center', gap: '10px',
                }}>
                  <CheckCircle size={16} color="#F97316" style={{ flexShrink: 0 }} />
                  <span style={{ fontSize: '13px', fontWeight: 600, color: '#111827' }}>{benefit}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── SECTION 7: Comparison Table ──────────────────────────────────────── */}
      <section style={{ background: '#f9fafb', padding: '64px 24px' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '40px' }}>
            <h2 style={{ fontFamily: F, fontWeight: 800, fontSize: 'clamp(22px, 3vw, 34px)', color: '#111827', margin: '0 0 8px' }}>
              What Makes This Different From a Basic Website Builder?
            </h2>
          </div>
          <div style={{ background: 'white', borderRadius: '16px', border: '1.5px solid #e5e7eb', overflow: 'hidden' }}>
            {/* Table header */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', background: '#111827' }}>
              <div style={{ padding: '16px 20px', fontSize: '13px', fontWeight: 700, color: 'rgba(255,255,255,0.5)', fontFamily: F }}>Feature</div>
              <div style={{ padding: '16px 20px', fontSize: '13px', fontWeight: 700, color: 'rgba(255,255,255,0.6)', fontFamily: F, borderLeft: '1px solid rgba(255,255,255,0.1)' }}>Basic Website Builder</div>
              <div style={{ padding: '16px 20px', fontSize: '13px', fontWeight: 700, color: '#F97316', fontFamily: F, borderLeft: '1px solid rgba(255,255,255,0.1)' }}>BBP DIY Website Builder</div>
            </div>
            {[
              ['Starting point', 'Empty templates', 'Your business information'],
              ['Copy & content', 'You write everything', 'AI writes practical business copy'],
              ['Website structure', 'One general website', 'Full website structure'],
              ['Customer audiences', 'Does not identify missed audiences', 'Identifies customer audiences'],
              ['Sales pages', 'No customer-specific pages', 'Creates Revenue Pages'],
              ['Focus', 'Leaves you guessing what to say', 'Focuses on leads and revenue'],
              ['Support', 'On your own', 'Consulting & expert help available'],
            ].map((row, i) => (
              <div key={i} style={{
                display: 'grid', gridTemplateColumns: '1fr 1fr 1fr',
                borderTop: '1px solid #f3f4f6',
                background: i % 2 === 0 ? 'white' : '#fafafa',
              }}>
                <div style={{ padding: '14px 20px', fontSize: '13px', fontWeight: 700, color: '#374151', fontFamily: F }}>{row[0]}</div>
                <div style={{ padding: '14px 20px', fontSize: '13px', color: '#6b7280', fontFamily: F, borderLeft: '1px solid #f3f4f6', display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <span style={{ color: '#ef4444', fontSize: '14px' }}>✗</span> {row[1]}
                </div>
                <div style={{ padding: '14px 20px', fontSize: '13px', color: '#374151', fontFamily: F, borderLeft: '1px solid #f3f4f6', display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <span style={{ color: '#22c55e', fontSize: '14px' }}>✓</span> {row[2]}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── WHY THIS MAKES BUSINESS SENSE ────────────────────────────────────── */}
      <section style={{ background: '#ffffff', padding: '64px 24px' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '40px' }}>
            <h2 style={{ fontFamily: F, fontWeight: 800, fontSize: 'clamp(22px, 3vw, 34px)', color: '#111827', margin: '0 0 8px' }}>
              Why This Makes Business Sense
            </h2>
            <p style={{ color: '#6b7280', fontSize: '15px', margin: 0 }}>A website built around business growth, not just a web presence.</p>
          </div>
          <div className="business-sense-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '20px' }}>
            {[
              { icon: '🚀', title: 'Launch Faster', desc: 'Stop waiting months for a traditional website project. Start with a complete AI-built structure faster.' },
              { icon: '🎯', title: 'Speak to More Customer Types', desc: 'Add audience-specific pages so more potential customers see why your business fits their needs.' },
              { icon: '📋', title: 'Turn Your Website Into a Lead Tool', desc: 'Use strong calls to action, lead forms, and customer-focused pages to help generate more inquiries.' },
              { icon: '💡', title: 'Stop Guessing What Pages You Need', desc: 'The system helps create the key pages most businesses need to explain, convert, and grow.' },
            ].map((card, i) => (
              <div key={i} style={{
                background: '#111827', borderRadius: '16px', padding: '28px 24px',
                border: '1.5px solid #1f2937',
              }}>
                <div style={{ fontSize: '28px', marginBottom: '14px' }}>{card.icon}</div>
                <div style={{ fontWeight: 700, fontSize: '15px', color: 'white', marginBottom: '10px', lineHeight: 1.3 }}>{card.title}</div>
                <div style={{ fontSize: '13px', color: 'rgba(255,255,255,0.6)', lineHeight: 1.6 }}>{card.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SECTION 8: Pricing ───────────────────────────────────────────────── */}
      <section style={{ background: '#f9fafb', padding: '64px 24px' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '40px' }}>
            <h2 style={{ fontFamily: F, fontWeight: 800, fontSize: 'clamp(22px, 3vw, 34px)', color: '#111827', margin: '0 0 8px' }}>
              Simple Pricing
            </h2>
          </div>
          <div className="pricing-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '24px' }}>
            {/* Card 1 */}
            <div style={{ background: 'white', borderRadius: '16px', padding: '32px', border: '1.5px solid #e5e7eb' }}>
              <div style={{ fontWeight: 700, fontSize: '16px', color: '#111827', marginBottom: '6px' }}>DIY Website Starter</div>
              <div style={{ fontWeight: 800, fontSize: '28px', color: '#111827', marginBottom: '4px' }}>Free to start</div>
              <div style={{ fontSize: '13px', color: '#6b7280', marginBottom: '20px' }}>DIY — build it yourself</div>
              {['AI-built website structure', 'Homepage', 'Core service pages', 'Contact page', 'Lead capture form', 'Mobile-friendly layout'].map((item, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
                  <CheckCircle size={14} color="#F97316" />
                  <span style={{ fontSize: '13px', color: '#374151' }}>{item}</span>
                </div>
              ))}
              <Link href="/website-studio">
                <button style={{
                  width: '100%', marginTop: '20px', padding: '13px',
                  borderRadius: '10px',
                  background: 'linear-gradient(135deg, #F97316, #ea580c)',
                  border: 'none', cursor: 'pointer', fontFamily: F,
                  fontWeight: 700, fontSize: '14px', color: 'white',
                }}>
                  Start My Website →
                </button>
              </Link>
            </div>
            {/* Card 2 — Featured */}
            <div style={{ background: '#111827', borderRadius: '16px', padding: '32px', border: '2px solid #F97316', boxShadow: '0 8px 30px rgba(249,115,22,0.2)', position: 'relative' }}>
              <div style={{ position: 'absolute', top: '-12px', left: '50%', transform: 'translateX(-50%)', background: '#F97316', borderRadius: '100px', padding: '4px 16px', fontSize: '11px', fontWeight: 800, color: 'white', whiteSpace: 'nowrap' }}>MOST POPULAR</div>
              <div style={{ fontWeight: 700, fontSize: '16px', color: 'white', marginBottom: '6px' }}>Website + Revenue Pages</div>
              <div style={{ fontWeight: 800, fontSize: '28px', color: 'white', marginBottom: '4px' }}>$395<span style={{ fontSize: '14px', color: 'rgba(255,255,255,0.55)', fontWeight: 600 }}>/month</span></div>
              <div style={{ fontWeight: 700, fontSize: '14px', color: '#F97316', marginBottom: '20px' }}>$0 setup fee · 12-month initial agreement</div>
              {['Full website', 'Customer-specific Revenue Pages', 'Hosted Revenue Page Hub', 'Lead capture structure', 'Ongoing updates & support', 'Built to help generate more leads'].map((item, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
                  <CheckCircle size={14} color="#F97316" />
                  <span style={{ fontSize: '13px', color: 'rgba(255,255,255,0.85)' }}>{item}</span>
                </div>
              ))}
              <Link href="/website-studio">
                <button style={{
                  width: '100%', marginTop: '20px', padding: '13px',
                  borderRadius: '10px',
                  background: 'linear-gradient(135deg, #F97316, #ea580c)',
                  border: 'none', cursor: 'pointer', fontFamily: F,
                  fontWeight: 700, fontSize: '14px', color: 'white',
                  boxShadow: '0 4px 14px rgba(249,115,22,0.4)',
                }}>
                  Build My Website System →
                </button>
              </Link>
            </div>
            {/* Card 3 */}
            <div style={{ background: 'white', borderRadius: '16px', padding: '32px', border: '1.5px solid #e5e7eb' }}>
              <div style={{ fontWeight: 700, fontSize: '16px', color: '#111827', marginBottom: '6px' }}>Done-With-You Website Build</div>
              <div style={{ fontWeight: 800, fontSize: '28px', color: '#111827', marginBottom: '4px' }}>Custom Quote</div>
              <div style={{ fontSize: '13px', color: '#6b7280', marginBottom: '20px' }}>Tailored to your needs</div>
              {['AI website build', 'Better Business Partners review', 'Copy refinement', 'Page polish', 'Launch support', 'Consulting add-on'].map((item, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
                  <CheckCircle size={14} color="#F97316" />
                  <span style={{ fontSize: '13px', color: '#374151' }}>{item}</span>
                </div>
              ))}
              <Link href="/ai-consulting">
                <button style={{
                  width: '100%', marginTop: '20px', padding: '13px',
                  borderRadius: '10px',
                  background: 'white', border: '1.5px solid #d1d5db',
                  cursor: 'pointer', fontFamily: F,
                  fontWeight: 700, fontSize: '14px', color: '#111827',
                }}>
                  Get Help Building It →
                </button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── SECTION 9: Add-On Tools ───────────────────────────────────────────── */}
      <section style={{ background: '#f9fafb', padding: '64px 24px' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '40px' }}>
            <h2 style={{ fontFamily: F, fontWeight: 800, fontSize: 'clamp(22px, 3vw, 34px)', color: '#111827', margin: '0 0 8px' }}>
              Add AI Tools When You Are Ready
            </h2>
            <p style={{ color: '#6b7280', fontSize: '15px', margin: 0 }}>Once your website is built, you can add more AI tools to help your business grow.</p>
          </div>
          <div className="tools-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '14px' }}>
            {ADD_ON_TOOLS.map((tool, i) => (
              <Link key={i} href={tool.href}>
                <div style={{
                  background: 'white', borderRadius: '12px', padding: '20px 16px',
                  border: '1.5px solid #e5e7eb', cursor: 'pointer',
                  display: 'flex', alignItems: 'center', gap: '12px',
                  transition: 'all 0.2s ease',
                }}
                  onMouseEnter={e => { (e.currentTarget as HTMLDivElement).style.borderColor = '#F97316'; (e.currentTarget as HTMLDivElement).style.boxShadow = '0 4px 16px rgba(249,115,22,0.12)'; }}
                  onMouseLeave={e => { (e.currentTarget as HTMLDivElement).style.borderColor = '#e5e7eb'; (e.currentTarget as HTMLDivElement).style.boxShadow = 'none'; }}
                >
                  <div style={{ color: '#F97316', flexShrink: 0 }}>{tool.icon}</div>
                  <span style={{ fontWeight: 700, fontSize: '13px', color: '#111827', lineHeight: 1.3 }}>{tool.title}</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── SECTION 10: Final CTA ─────────────────────────────────────────────── */}
      <section className="bbp-bottom-frame" style={{ background: '#111827', padding: '72px 24px' }}>
        <div style={{ maxWidth: '700px', margin: '0 auto', textAlign: 'center' }}>
          <h2 style={{ fontFamily: F, fontWeight: 800, fontSize: 'clamp(24px, 4vw, 40px)', color: 'white', margin: '0 0 16px', lineHeight: 1.2 }}>
            Ready to Launch a Website That Helps Bring In Business?
          </h2>
          <p style={{ color: 'rgba(255,255,255,0.65)', fontSize: '16px', lineHeight: 1.7, marginBottom: '36px' }}>
            Build your full website, add audience-specific revenue pages, and create a stronger online presence designed to turn visitors into leads.
          </p>
          <div style={{ display: 'flex', gap: '14px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link href="/website-studio">
              <button style={{
                padding: '15px 28px', borderRadius: '10px',
                background: 'linear-gradient(135deg, #F97316, #ea580c)',
                border: 'none', cursor: 'pointer', fontFamily: F,
                fontWeight: 700, fontSize: '15px', color: 'white',
                boxShadow: '0 4px 18px rgba(249,115,22,0.45)',
                display: 'flex', alignItems: 'center', gap: '8px',
              }}>
                Build My Website <ArrowRight size={16} />
              </button>
            </Link>
            <Link href="/hub-demo">
              <button style={{
                padding: '15px 28px', borderRadius: '10px',
                background: 'rgba(255,255,255,0.08)',
                border: '1.5px solid rgba(255,255,255,0.2)',
                cursor: 'pointer', fontFamily: F,
                fontWeight: 700, fontSize: '15px', color: 'white',
              }}>
                Scan My Existing Website Instead
              </button>
            </Link>
          </div>
        </div>
      </section>
      {/* Responsive */}
      <style>{`
        @media (max-width: 960px) {
          .hero-grid { grid-template-columns: 1fr !important; }
          .s1-grid { grid-template-columns: 1fr !important; }
          .s4-grid { grid-template-columns: 1fr !important; }
          .s6-grid { grid-template-columns: 1fr !important; }
          .path-grid { grid-template-columns: 1fr !important; }
          .cards-grid { grid-template-columns: repeat(2, 1fr) !important; }
          .pricing-grid { grid-template-columns: 1fr !important; }
          .tools-grid { grid-template-columns: repeat(2, 1fr) !important; }
          .business-sense-grid { grid-template-columns: repeat(2, 1fr) !important; }
        }
        @media (max-width: 600px) {
          .cards-grid { grid-template-columns: 1fr !important; }
          .tools-grid { grid-template-columns: 1fr 1fr !important; }
        }
      `}</style>
    </div>
  );
}
