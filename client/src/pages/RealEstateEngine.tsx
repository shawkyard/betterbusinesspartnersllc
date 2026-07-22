/**
 * AI Real Estate Opportunity Engine — Better Business Partners
 * Design: Dark navy (#060612), gold (#F59E0B) + electric blue (#3B82F6) accents
 * Premium territory intelligence platform for licensed Realtors
 */

import { useState } from 'react';
import { Link } from 'wouter';
const HERO_IMAGE = 'https://d2xsxph8kpxj0f.cloudfront.net/310519663573907938/doJSz6onn7XNh5Ld5TMCTT/graphic-realestate-engine-hero-TzaLhfZiqcMHrX49ySnUeM.webp';

const SCORECARD_ITEMS = [
  { label: 'Estimated Equity', score: 91, color: '#F59E0B' },
  { label: 'Years in Home', score: 87, color: '#F59E0B' },
  { label: 'Local Appreciation', score: 78, color: '#3B82F6' },
  { label: 'Possible Downsizing Fit', score: 65, color: '#3B82F6' },
  { label: 'Investor Potential', score: 72, color: '#8B5CF6' },
  { label: 'Rental/Investor Opportunity', score: 68, color: '#8B5CF6' },
  { label: 'Absentee Owner Indicator', score: 55, color: '#10B981' },
  { label: 'Expired/Old Listing Signal', score: 48, color: '#10B981' },
  { label: 'Neighborhood Turnover Rate', score: 82, color: '#F59E0B' },
  { label: 'Move-Up / Home Improvement', score: 74, color: '#3B82F6' },
];

const USE_CASES = [
  {
    icon: '🏠',
    title: 'Seller Opportunity Engine',
    desc: 'Find homeowners who may have strong equity, long ownership, or possible move-up/downsize triggers. Reach them before they list.',
    color: '#F59E0B',
  },
  {
    icon: '🔑',
    title: 'Buyer Opportunity Engine',
    desc: 'Capture buyers searching specific neighborhoods, loan options, or affordability ranges. Build landing pages that answer their questions.',
    color: '#3B82F6',
  },
  {
    icon: '📈',
    title: 'Investor Opportunity Engine',
    desc: 'Identify rental, flip, or equity-based opportunities. Reach investors actively looking for their next acquisition in your territory.',
    color: '#8B5CF6',
  },
  {
    icon: '🌄',
    title: 'Relocation / Lifestyle Engine',
    desc: 'Build landing pages around lifestyle markets: golf communities, retirement areas, mountain towns, lake areas, family neighborhoods.',
    color: '#10B981',
  },
];

const WORKFLOW_STEPS = [
  { step: '01', title: 'Territory Selection', desc: 'Agent/broker chooses approved zip codes, neighborhoods, or counties for their exclusive territory.' },
  { step: '02', title: 'Market Data Build', desc: 'Property records, estimated values, ownership signals, and market trends are assembled into a working dataset.' },
  { step: '03', title: 'Opportunity Scoring', desc: 'AI ranks homes and prospects by likely real estate opportunity using 10+ scoring factors.' },
  { step: '04', title: 'Local Landing Pages', desc: 'We build neighborhood-specific landing pages with your agent branding, disclosures, and forms.' },
  { step: '05', title: 'Compliance Review', desc: 'You and your supervising broker approve all messaging, disclosures, forms, and campaign rules before launch.' },
  { step: '06', title: 'Outreach + Content Engine', desc: 'AI-assisted email, content, SEO, and landing page campaigns go live in your approved territory.' },
  { step: '07', title: 'Lead Routing', desc: 'Interested prospects schedule a consultation, valuation, buyer review, or investment conversation directly with you.' },
];

const FUNNEL_STEPS = [
  { label: '10,000 Homeowner Records', value: '10,000', color: '#3B82F6' },
  { label: 'Potential Real Estate Opportunities', value: '2,500', color: '#6366F1' },
  { label: 'Enriched Contacts', value: '1,250', color: '#8B5CF6' },
  { label: 'Delivered Outreach Contacts', value: '625', color: '#A78BFA' },
  { label: 'Interested Responses', value: '12', color: '#F59E0B' },
  { label: 'Closed Transactions', value: '2', color: '#10B981' },
  { label: 'Avg. Gross Commission Each', value: '$40,000', color: '#F59E0B' },
  { label: 'Gross Commission Opportunity', value: '$80,000', color: '#F59E0B' },
];

const LANDING_PAGE_MODULES = [
  '"What is your home worth in today\'s market?"',
  '"Should you sell, hold, rent, or buy another property?"',
  'Neighborhood market report',
  'Home equity education section',
  'Agent profile and brokerage disclosure',
  'Seller consultation form',
  'Buyer consultation form',
  'Investor opportunity form',
  'Privacy / opt-out links',
];

const COMPLIANCE_ITEMS = [
  'Agent and brokerage approval required before launch',
  'Brokerage name and licensing disclosures displayed on all pages',
  'No misleading claims or guaranteed sale prices',
  'No false urgency or pressure tactics',
  'No unapproved MLS use or data misrepresentation',
  'CAN-SPAM compliant outreach workflows',
  'Consent required for calls/texts where applicable',
  'Records retained for compliance review',
];

const PRICING_TIERS = [
  {
    name: 'Trusted Partner Pilot',
    price: 'Custom Pricing',
    sub: 'For friends, family & strategic partners',
    features: [
      'Reduced or waived setup fee',
      'Revenue share available',
      'Case study requested',
      'Full compliance review included',
      'Territory exclusivity available',
    ],
    cta: 'Talk to Us',
    highlight: false,
    color: '#6366F1',
  },
  {
    name: 'Local Territory Engine',
    price: '$3,995–$7,500',
    sub: 'Setup + $199/month',
    features: [
      'ZIP code / city / county exclusivity',
      'Homeowner opportunity scoring',
      'Neighborhood landing pages',
      'Compliant outreach campaigns',
      'Optional closed-deal success fee',
      'Agent-branded experience',
    ],
    cta: 'Request Territory Review',
    highlight: true,
    color: '#F59E0B',
  },
  {
    name: 'Team / Brokerage Engine',
    price: '$10,000+',
    sub: 'Setup + $3,500+/month',
    features: [
      'Multiple agents & territories',
      'Lead routing & distribution',
      'Dashboard and reporting',
      'Custom integrations',
      'Dedicated account manager',
      'Priority compliance support',
    ],
    cta: 'Schedule a Demo',
    highlight: false,
    color: '#3B82F6',
  },
];

export default function RealEstateEngine() {
  const [formData, setFormData] = useState({
    name: '', brokerage: '', licenseState: '', targetMarket: '',
    primaryFocus: '', email: '', phone: '', message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Real Estate Engine lead:', formData);
    setSubmitted(true);
  };

  return (
    <div style={{ background: '#060612', minHeight: '100vh', color: '#fff', fontFamily: 'Inter, sans-serif' }}>
      {/* SEO meta hint via noscript */}
      <noscript>
        <h1>AI Real Estate Lead Engine for Realtors | Better Business Partners</h1>
        <p>Better Business Partners builds territory-based AI real estate lead engines for licensed Realtors, helping identify seller, buyer, investor, and relocation opportunities through compliant data-driven marketing systems.</p>
      </noscript>

      {/* ── HERO ── */}
      <section style={{ position: 'relative', overflow: 'hidden', paddingTop: '100px' }}>
        <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at 60% 50%, rgba(245,158,11,0.08) 0%, transparent 60%), radial-gradient(ellipse at 20% 80%, rgba(59,130,246,0.08) 0%, transparent 60%)' }} />
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '80px 24px 60px', position: 'relative' }}>
          {/* Compliance badge */}
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', background: 'rgba(245,158,11,0.1)', border: '1px solid rgba(245,158,11,0.3)', borderRadius: '999px', padding: '6px 16px', marginBottom: '24px' }}>
            <span style={{ fontSize: '12px', color: '#F59E0B', fontWeight: 700, letterSpacing: '0.1em' }}>LICENSED-AGENT-LED · COMPLIANCE-FIRST · TERRITORY-BASED</span>
          </div>

          <h1 style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)', fontWeight: 900, lineHeight: 1.1, marginBottom: '24px', maxWidth: '900px' }}>
            AI-Powered Real Estate Lead Engines for{' '}
            <span style={{ background: 'linear-gradient(135deg, #F59E0B, #FCD34D)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
              Licensed Realtors
            </span>{' '}
            and Local Market Experts.
          </h1>

          <p style={{ fontSize: '1.2rem', color: '#94A3B8', maxWidth: '800px', lineHeight: 1.7, marginBottom: '32px' }}>
            Better Business Partners helps Realtors identify higher-probability seller, buyer, investor, and relocation opportunities using territory intelligence, property data, market signals, and compliant AI outreach workflows.
          </p>

          <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap', marginBottom: '40px' }}>
            <a href="#territory-form" style={{ background: 'linear-gradient(135deg, #F59E0B, #D97706)', color: '#000', padding: '16px 32px', borderRadius: '8px', fontWeight: 700, fontSize: '1rem', textDecoration: 'none', display: 'inline-block' }}>
              Request a Territory Review
            </a>
            <a href="#workflow" style={{ background: 'transparent', color: '#fff', padding: '16px 32px', borderRadius: '8px', fontWeight: 600, fontSize: '1rem', textDecoration: 'none', border: '1px solid rgba(255,255,255,0.2)', display: 'inline-block' }}>
              See the Real Estate Engine
            </a>
          </div>

          {/* Compliance box */}
          <div style={{ background: 'rgba(59,130,246,0.08)', border: '1px solid rgba(59,130,246,0.2)', borderRadius: '8px', padding: '16px 20px', maxWidth: '800px' }}>
            <p style={{ fontSize: '0.8rem', color: '#94A3B8', margin: 0, lineHeight: 1.6 }}>
              <strong style={{ color: '#3B82F6' }}>Compliance Notice:</strong> Better Business Partners is a marketing technology and lead intelligence provider. We are not a real estate brokerage and do not provide real estate representation. Campaigns must be reviewed and approved by the licensed Realtor, supervising broker, and applicable compliance/legal advisors before launch.
            </p>
          </div>

          {/* Hero image */}
          <div style={{ marginTop: '48px', borderRadius: '16px', overflow: 'hidden', border: '1px solid rgba(245,158,11,0.2)', boxShadow: '0 0 60px rgba(245,158,11,0.1)' }}>
            <img src={HERO_IMAGE} alt="AI Real Estate Opportunity Engine — Territory Map and Commission Funnel" style={{ width: '100%', display: 'block' }} />
          </div>
        </div>
      </section>

      {/* ── SECTION 1: THE PROBLEM ── */}
      <section style={{ padding: '80px 24px', maxWidth: '1200px', margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: '48px' }}>
          <div style={{ display: 'inline-block', background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.3)', borderRadius: '999px', padding: '6px 16px', marginBottom: '16px' }}>
            <span style={{ fontSize: '12px', color: '#EF4444', fontWeight: 700, letterSpacing: '0.1em' }}>THE PROBLEM WITH REAL ESTATE LEADS</span>
          </div>
          <h2 style={{ fontSize: 'clamp(1.8rem, 4vw, 2.8rem)', fontWeight: 800, marginBottom: '16px' }}>Why Most Real Estate Lead Systems Fail Agents</h2>
          <p style={{ color: '#94A3B8', maxWidth: '600px', margin: '0 auto', lineHeight: 1.7 }}>The traditional lead generation model is broken. Here's what agents are dealing with every day.</p>
        </div>

        {/* Messy funnel visualization */}
        <div style={{ background: 'rgba(239,68,68,0.05)', border: '1px solid rgba(239,68,68,0.15)', borderRadius: '16px', padding: '40px', marginBottom: '48px' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '12px', flexWrap: 'wrap', textAlign: 'center' }}>
            {[
              { label: '10,000 Homeowners', icon: '🏘️', color: '#94A3B8' },
              { arrow: '→', color: '#EF4444' },
              { label: 'Generic Ads', icon: '📢', color: '#EF4444' },
              { arrow: '→', color: '#EF4444' },
              { label: 'Shared Leads', icon: '👥', color: '#EF4444' },
              { arrow: '→', color: '#EF4444' },
              { label: 'Low Trust', icon: '❌', color: '#EF4444' },
              { arrow: '→', color: '#EF4444' },
              { label: 'Wasted Agent Time', icon: '⏰', color: '#EF4444' },
            ].map((item, i) =>
              'arrow' in item ? (
                <span key={i} style={{ color: item.color, fontSize: '1.5rem', fontWeight: 700 }}>{item.arrow}</span>
              ) : (
                <div key={i} style={{ background: 'rgba(255,255,255,0.05)', borderRadius: '8px', padding: '12px 16px', minWidth: '120px' }}>
                  <div style={{ fontSize: '1.5rem', marginBottom: '4px' }}>{item.icon}</div>
                  <div style={{ fontSize: '0.8rem', color: item.color, fontWeight: 600 }}>{item.label}</div>
                </div>
              )
            )}
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '20px' }}>
          {[
            { icon: '🔄', title: 'Shared Leads', desc: 'Purchased leads are often sold to 3–5 agents simultaneously. You\'re competing before you even make the call.' },
            { icon: '💸', title: 'Portal Costs', desc: 'Zillow, Realtor.com, and similar portals charge premium prices for leads that are rarely exclusive.' },
            { icon: '😴', title: 'Not Ready', desc: 'Many leads are months or years away from acting. You spend time nurturing people who aren\'t close to a decision.' },
            { icon: '🎯', title: 'Weak Intent', desc: 'Generic ads don\'t explain why someone should act now. No context, no urgency, no relationship.' },
            { icon: '❓', title: 'No Local Story', desc: 'Mass-market ads don\'t speak to a homeowner\'s specific neighborhood, equity position, or life stage.' },
          ].map((item, i) => (
            <div key={i} style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '12px', padding: '24px' }}>
              <div style={{ fontSize: '2rem', marginBottom: '12px' }}>{item.icon}</div>
              <h3 style={{ fontSize: '1rem', fontWeight: 700, marginBottom: '8px', color: '#EF4444' }}>{item.title}</h3>
              <p style={{ fontSize: '0.85rem', color: '#94A3B8', lineHeight: 1.6, margin: 0 }}>{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── SECTION 2: THE HAWKTECH APPROACH ── */}
      <section style={{ padding: '80px 24px', background: 'rgba(245,158,11,0.03)' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '48px' }}>
            <div style={{ display: 'inline-block', background: 'rgba(245,158,11,0.1)', border: '1px solid rgba(245,158,11,0.3)', borderRadius: '999px', padding: '6px 16px', marginBottom: '16px' }}>
              <span style={{ fontSize: '12px', color: '#F59E0B', fontWeight: 700, letterSpacing: '0.1em' }}>THE HAWKTECH APPROACH</span>
            </div>
            <h2 style={{ fontSize: 'clamp(1.8rem, 4vw, 2.8rem)', fontWeight: 800, marginBottom: '16px' }}>We Build Territory Engines, Not Random Lead Lists</h2>
            <p style={{ color: '#94A3B8', maxWidth: '600px', margin: '0 auto', lineHeight: 1.7 }}>Instead of buying shared leads, we build you a dedicated intelligence system for your specific market.</p>
          </div>

          {/* Animated territory drill-down */}
          <div style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(245,158,11,0.2)', borderRadius: '16px', padding: '40px', marginBottom: '48px', textAlign: 'center' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', flexWrap: 'wrap' }}>
              {[
                { label: 'United States', icon: '🇺🇸', size: '1rem' },
                { arrow: '→' },
                { label: 'Utah / California', icon: '📍', size: '0.95rem' },
                { arrow: '→' },
                { label: 'County', icon: '🗺️', size: '0.9rem' },
                { arrow: '→' },
                { label: 'ZIP Code', icon: '📮', size: '0.85rem' },
                { arrow: '→' },
                { label: 'Neighborhood', icon: '🏘️', size: '0.8rem' },
                { arrow: '→' },
                { label: 'Homeowner Opportunity Nodes', icon: '⚡', size: '0.75rem', highlight: true },
              ].map((item, i) =>
                'arrow' in item ? (
                  <span key={i} style={{ color: '#F59E0B', fontSize: '1.2rem' }}>{item.arrow}</span>
                ) : (
                  <div key={i} style={{ background: item.highlight ? 'rgba(245,158,11,0.15)' : 'rgba(255,255,255,0.05)', border: `1px solid ${item.highlight ? 'rgba(245,158,11,0.4)' : 'rgba(255,255,255,0.1)'}`, borderRadius: '8px', padding: '10px 14px', textAlign: 'center' }}>
                    <div style={{ fontSize: '1.2rem' }}>{item.icon}</div>
                    <div style={{ fontSize: item.size, color: item.highlight ? '#F59E0B' : '#CBD5E1', fontWeight: item.highlight ? 700 : 500, marginTop: '4px', whiteSpace: 'nowrap' }}>{item.label}</div>
                  </div>
                )
              )}
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '20px' }}>
            {[
              { step: '1', title: 'Select Target Territory', desc: 'Choose your city, county, or zip codes. We build your engine for that specific market.' },
              { step: '2', title: 'Build Homeowner Dataset', desc: 'Property records, ownership data, estimated values, and market signals assembled for your territory.' },
              { step: '3', title: 'Estimate Market Opportunity', desc: 'We calculate the total addressable opportunity in your market before you spend a dollar.' },
              { step: '4', title: 'Score Properties & Owners', desc: 'AI ranks every homeowner by their likelihood to sell, buy, invest, or relocate.' },
              { step: '5', title: 'Build Landing Pages', desc: 'Neighborhood-specific pages with your branding, agent profile, and brokerage disclosures.' },
              { step: '6', title: 'Launch Compliant Campaigns', desc: 'Outreach and content campaigns go live after your broker approval.' },
              { step: '7', title: 'Route Leads to You', desc: 'Interested prospects come directly to you — no sharing, no competition.' },
            ].map((item, i) => (
              <div key={i} style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '12px', padding: '24px', display: 'flex', gap: '16px', alignItems: 'flex-start' }}>
                <div style={{ background: 'linear-gradient(135deg, #F59E0B, #D97706)', color: '#000', width: '36px', height: '36px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 900, fontSize: '0.9rem', flexShrink: 0 }}>{item.step}</div>
                <div>
                  <h3 style={{ fontSize: '0.95rem', fontWeight: 700, marginBottom: '6px', margin: '0 0 6px 0' }}>{item.title}</h3>
                  <p style={{ fontSize: '0.82rem', color: '#94A3B8', lineHeight: 1.6, margin: 0 }}>{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SECTION 3: OPPORTUNITY SCORECARD ── */}
      <section style={{ padding: '80px 24px', maxWidth: '1200px', margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: '48px' }}>
          <div style={{ display: 'inline-block', background: 'rgba(59,130,246,0.1)', border: '1px solid rgba(59,130,246,0.3)', borderRadius: '999px', padding: '6px 16px', marginBottom: '16px' }}>
            <span style={{ fontSize: '12px', color: '#3B82F6', fontWeight: 700, letterSpacing: '0.1em' }}>REAL ESTATE OPPORTUNITY SCORE</span>
          </div>
          <h2 style={{ fontSize: 'clamp(1.8rem, 4vw, 2.8rem)', fontWeight: 800, marginBottom: '16px' }}>Sample Homeowner Opportunity Scorecard</h2>
          <p style={{ color: '#94A3B8', maxWidth: '600px', margin: '0 auto', lineHeight: 1.7 }}>Each homeowner in your territory is evaluated across 10 real estate opportunity factors.</p>
        </div>

        <div style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(59,130,246,0.2)', borderRadius: '16px', padding: '40px', maxWidth: '800px', margin: '0 auto' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '32px' }}>
            <div>
              <div style={{ fontSize: '0.8rem', color: '#64748B', marginBottom: '4px' }}>SAMPLE PROPERTY — 4521 Maple Grove Dr</div>
              <div style={{ fontSize: '1.1rem', fontWeight: 700 }}>Opportunity Score</div>
            </div>
            <div style={{ textAlign: 'right' }}>
              <div style={{ fontSize: '3rem', fontWeight: 900, color: '#F59E0B', lineHeight: 1 }}>78</div>
              <div style={{ fontSize: '0.75rem', color: '#F59E0B' }}>HIGH OPPORTUNITY</div>
            </div>
          </div>

          {SCORECARD_ITEMS.map((item, i) => (
            <div key={i} style={{ marginBottom: '16px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px' }}>
                <span style={{ fontSize: '0.85rem', color: '#CBD5E1' }}>{item.label}</span>
                <span style={{ fontSize: '0.85rem', fontWeight: 700, color: item.color }}>{item.score}/100</span>
              </div>
              <div style={{ height: '6px', background: 'rgba(255,255,255,0.08)', borderRadius: '3px', overflow: 'hidden' }}>
                <div style={{ height: '100%', width: `${item.score}%`, background: `linear-gradient(90deg, ${item.color}88, ${item.color})`, borderRadius: '3px', transition: 'width 1s ease' }} />
              </div>
            </div>
          ))}

          <p style={{ fontSize: '0.75rem', color: '#64748B', marginTop: '24px', fontStyle: 'italic' }}>
            Sample scoring logic. Actual data availability varies by market and source. This is an illustrative example only.
          </p>
        </div>
      </section>

      {/* ── SECTION 4: USE CASES ── */}
      <section style={{ padding: '80px 24px', background: 'rgba(59,130,246,0.03)' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '48px' }}>
            <div style={{ display: 'inline-block', background: 'rgba(139,92,246,0.1)', border: '1px solid rgba(139,92,246,0.3)', borderRadius: '999px', padding: '6px 16px', marginBottom: '16px' }}>
              <span style={{ fontSize: '12px', color: '#8B5CF6', fontWeight: 700, letterSpacing: '0.1em' }}>EXAMPLE USE CASES</span>
            </div>
            <h2 style={{ fontSize: 'clamp(1.8rem, 4vw, 2.8rem)', fontWeight: 800, marginBottom: '16px' }}>Four Types of Real Estate Opportunity Engines</h2>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '24px' }}>
            {USE_CASES.map((uc, i) => (
              <div key={i} style={{ background: 'rgba(255,255,255,0.03)', border: `1px solid ${uc.color}33`, borderRadius: '16px', padding: '32px', transition: 'transform 0.2s', cursor: 'default' }}
                onMouseEnter={e => (e.currentTarget.style.transform = 'translateY(-4px)')}
                onMouseLeave={e => (e.currentTarget.style.transform = 'translateY(0)')}>
                <div style={{ fontSize: '2.5rem', marginBottom: '16px' }}>{uc.icon}</div>
                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '12px', color: uc.color }}>{uc.title}</h3>
                <p style={{ fontSize: '0.9rem', color: '#94A3B8', lineHeight: 1.7, margin: 0 }}>{uc.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SECTION 5: WORKFLOW ── */}
      <section id="workflow" style={{ padding: '80px 24px', maxWidth: '1200px', margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: '48px' }}>
          <div style={{ display: 'inline-block', background: 'rgba(16,185,129,0.1)', border: '1px solid rgba(16,185,129,0.3)', borderRadius: '999px', padding: '6px 16px', marginBottom: '16px' }}>
            <span style={{ fontSize: '12px', color: '#10B981', fontWeight: 700, letterSpacing: '0.1em' }}>HOW THE AI AGENT WORKFLOW WORKS</span>
          </div>
          <h2 style={{ fontSize: 'clamp(1.8rem, 4vw, 2.8rem)', fontWeight: 800, marginBottom: '16px' }}>7-Step Territory Engine Process</h2>
        </div>

        <div style={{ position: 'relative' }}>
          {WORKFLOW_STEPS.map((step, i) => (
            <div key={i} style={{ display: 'flex', gap: '24px', marginBottom: '24px', alignItems: 'flex-start' }}>
              <div style={{ flexShrink: 0, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                <div style={{ width: '56px', height: '56px', borderRadius: '50%', background: 'linear-gradient(135deg, #F59E0B, #D97706)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 900, fontSize: '1.1rem', color: '#000' }}>{step.step}</div>
                {i < WORKFLOW_STEPS.length - 1 && <div style={{ width: '2px', height: '32px', background: 'rgba(245,158,11,0.3)', marginTop: '4px' }} />}
              </div>
              <div style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '12px', padding: '20px 24px', flex: 1 }}>
                <h3 style={{ fontSize: '1rem', fontWeight: 700, marginBottom: '6px', margin: '0 0 6px 0' }}>{step.title}</h3>
                <p style={{ fontSize: '0.9rem', color: '#94A3B8', lineHeight: 1.6, margin: 0 }}>{step.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── SECTION 6: ECONOMICS ── */}
      <section style={{ padding: '80px 24px', background: 'rgba(245,158,11,0.03)' }}>
        <div style={{ maxWidth: '900px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '48px' }}>
            <div style={{ display: 'inline-block', background: 'rgba(245,158,11,0.1)', border: '1px solid rgba(245,158,11,0.3)', borderRadius: '999px', padding: '6px 16px', marginBottom: '16px' }}>
              <span style={{ fontSize: '12px', color: '#F59E0B', fontWeight: 700, letterSpacing: '0.1em' }}>EXAMPLE ECONOMICS</span>
            </div>
            <h2 style={{ fontSize: 'clamp(1.8rem, 4vw, 2.8rem)', fontWeight: 800, marginBottom: '16px' }}>What the Math Can Look Like</h2>
            <p style={{ color: '#94A3B8', maxWidth: '600px', margin: '0 auto', lineHeight: 1.7 }}>Illustrative example only — not a guarantee. Actual results vary by market, territory, and execution.</p>
          </div>

          <div style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(245,158,11,0.2)', borderRadius: '16px', padding: '40px' }}>
            {FUNNEL_STEPS.map((step, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '16px', padding: '16px 0', borderBottom: i < FUNNEL_STEPS.length - 1 ? '1px solid rgba(255,255,255,0.06)' : 'none' }}>
                <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: step.color, flexShrink: 0 }} />
                <div style={{ flex: 1, fontSize: '0.95rem', color: '#CBD5E1' }}>{step.label}</div>
                <div style={{ fontSize: '1.1rem', fontWeight: 800, color: step.color, minWidth: '100px', textAlign: 'right' }}>{step.value}</div>
              </div>
            ))}
            <div style={{ marginTop: '24px', padding: '16px', background: 'rgba(245,158,11,0.1)', borderRadius: '8px', textAlign: 'center' }}>
              <div style={{ fontSize: '0.75rem', color: '#F59E0B', fontWeight: 700, letterSpacing: '0.1em', marginBottom: '4px' }}>GROSS COMMISSION OPPORTUNITY</div>
              <div style={{ fontSize: '2.5rem', fontWeight: 900, color: '#F59E0B' }}>$80,000</div>
              <div style={{ fontSize: '0.75rem', color: '#94A3B8', fontStyle: 'italic', marginTop: '8px' }}>Illustrative Example Only — Not a Guarantee</div>
            </div>
          </div>
        </div>
      </section>

      {/* ── SECTION 7: LANDING PAGE EXPERIENCE ── */}
      <section style={{ padding: '80px 24px', maxWidth: '1200px', margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: '48px' }}>
          <div style={{ display: 'inline-block', background: 'rgba(99,102,241,0.1)', border: '1px solid rgba(99,102,241,0.3)', borderRadius: '999px', padding: '6px 16px', marginBottom: '16px' }}>
            <span style={{ fontSize: '12px', color: '#6366F1', fontWeight: 700, letterSpacing: '0.1em' }}>LANDING PAGE EXPERIENCE</span>
          </div>
          <h2 style={{ fontSize: 'clamp(1.8rem, 4vw, 2.8rem)', fontWeight: 800, marginBottom: '16px' }}>What Your Territory Landing Pages Include</h2>
          <p style={{ color: '#94A3B8', maxWidth: '600px', margin: '0 auto', lineHeight: 1.7 }}>Every landing page is built for your specific market, branded to you, and compliant with your brokerage requirements.</p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '16px' }}>
          {LANDING_PAGE_MODULES.map((mod, i) => (
            <div key={i} style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(99,102,241,0.2)', borderRadius: '10px', padding: '16px 20px', display: 'flex', alignItems: 'center', gap: '12px' }}>
              <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#6366F1', flexShrink: 0 }} />
              <span style={{ fontSize: '0.9rem', color: '#CBD5E1' }}>{mod}</span>
            </div>
          ))}
        </div>
      </section>

      {/* ── SECTION 8: COMPLIANCE ── */}
      <section style={{ padding: '80px 24px', background: 'rgba(16,185,129,0.03)' }}>
        <div style={{ maxWidth: '900px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '48px' }}>
            <div style={{ display: 'inline-block', background: 'rgba(16,185,129,0.1)', border: '1px solid rgba(16,185,129,0.3)', borderRadius: '999px', padding: '6px 16px', marginBottom: '16px' }}>
              <span style={{ fontSize: '12px', color: '#10B981', fontWeight: 700, letterSpacing: '0.1em' }}>COMPLIANCE-FIRST MODEL</span>
            </div>
            <h2 style={{ fontSize: 'clamp(1.8rem, 4vw, 2.8rem)', fontWeight: 800, marginBottom: '16px' }}>Built for Licensed Professionals</h2>
            <p style={{ color: '#94A3B8', maxWidth: '600px', margin: '0 auto', lineHeight: 1.7 }}>Every campaign we build must be approved by you and your supervising broker. No exceptions.</p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '16px' }}>
            {COMPLIANCE_ITEMS.map((item, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '12px', background: 'rgba(16,185,129,0.05)', border: '1px solid rgba(16,185,129,0.15)', borderRadius: '10px', padding: '16px 20px' }}>
                <span style={{ color: '#10B981', fontSize: '1rem', flexShrink: 0, marginTop: '2px' }}>✓</span>
                <span style={{ fontSize: '0.9rem', color: '#CBD5E1', lineHeight: 1.5 }}>{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SECTION 9: PRICING ── */}
      <section style={{ padding: '80px 24px', maxWidth: '1200px', margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: '48px' }}>
          <div style={{ display: 'inline-block', background: 'rgba(245,158,11,0.1)', border: '1px solid rgba(245,158,11,0.3)', borderRadius: '999px', padding: '6px 16px', marginBottom: '16px' }}>
            <span style={{ fontSize: '12px', color: '#F59E0B', fontWeight: 700, letterSpacing: '0.1em' }}>PRICING</span>
          </div>
          <h2 style={{ fontSize: 'clamp(1.8rem, 4vw, 2.8rem)', fontWeight: 800, marginBottom: '16px' }}>Territory Engine Pricing</h2>
          <p style={{ color: '#94A3B8', maxWidth: '600px', margin: '0 auto', lineHeight: 1.7 }}>Setup fee + monthly subscription. Success fee options available. 1-year commitment.</p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '24px', marginBottom: '40px' }}>
          {PRICING_TIERS.map((tier, i) => (
            <div key={i} style={{ background: tier.highlight ? `rgba(245,158,11,0.08)` : 'rgba(255,255,255,0.03)', border: `2px solid ${tier.highlight ? '#F59E0B' : `${tier.color}33`}`, borderRadius: '16px', padding: '32px', position: 'relative' }}>
              {tier.highlight && (
                <div style={{ position: 'absolute', top: '-14px', left: '50%', transform: 'translateX(-50%)', background: 'linear-gradient(135deg, #F59E0B, #D97706)', color: '#000', padding: '4px 16px', borderRadius: '999px', fontSize: '0.75rem', fontWeight: 700, whiteSpace: 'nowrap' }}>MOST POPULAR</div>
              )}
              <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '8px', color: tier.color }}>{tier.name}</h3>
              <div style={{ fontSize: '1.8rem', fontWeight: 900, marginBottom: '4px' }}>{tier.price}</div>
              <div style={{ fontSize: '0.85rem', color: '#64748B', marginBottom: '24px' }}>{tier.sub}</div>
              <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 24px 0' }}>
                {tier.features.map((f, j) => (
                  <li key={j} style={{ display: 'flex', alignItems: 'flex-start', gap: '8px', marginBottom: '10px', fontSize: '0.88rem', color: '#CBD5E1' }}>
                    <span style={{ color: tier.color, flexShrink: 0 }}>✓</span>
                    {f}
                  </li>
                ))}
              </ul>
              <a href="#territory-form" style={{ display: 'block', textAlign: 'center', background: tier.highlight ? 'linear-gradient(135deg, #F59E0B, #D97706)' : `${tier.color}22`, color: tier.highlight ? '#000' : tier.color, border: tier.highlight ? 'none' : `1px solid ${tier.color}44`, padding: '12px', borderRadius: '8px', fontWeight: 700, fontSize: '0.9rem', textDecoration: 'none' }}>
                {tier.cta}
              </a>
            </div>
          ))}
        </div>

        <div style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '12px', padding: '24px', textAlign: 'center' }}>
          <h3 style={{ fontSize: '1rem', fontWeight: 700, marginBottom: '8px', color: '#F59E0B' }}>Success Fee Options Available</h3>
          <p style={{ color: '#94A3B8', fontSize: '0.9rem', margin: 0 }}>15%–25% of closed-side commission, or a flat success fee per closed transaction. Ask us about hybrid models.</p>
        </div>
      </section>

      {/* ── SECTION 10: FINAL CTA + FORM ── */}
      <section id="territory-form" style={{ padding: '80px 24px', background: 'linear-gradient(135deg, rgba(245,158,11,0.08), rgba(59,130,246,0.08))' }}>
        <div style={{ maxWidth: '800px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '48px' }}>
            <h2 style={{ fontSize: 'clamp(1.8rem, 4vw, 2.8rem)', fontWeight: 800, marginBottom: '16px' }}>
              Stop Buying Random Leads.<br />
              <span style={{ background: 'linear-gradient(135deg, #F59E0B, #FCD34D)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>Build a Local Real Estate Opportunity Engine.</span>
            </h2>
            <p style={{ color: '#94A3B8', maxWidth: '600px', margin: '0 auto', lineHeight: 1.7 }}>Tell us about your market and we'll put together a territory review showing what's possible in your area.</p>
          </div>

          {submitted ? (
            <div style={{ background: 'rgba(16,185,129,0.1)', border: '1px solid rgba(16,185,129,0.3)', borderRadius: '16px', padding: '48px', textAlign: 'center' }}>
              <div style={{ fontSize: '3rem', marginBottom: '16px' }}>✅</div>
              <h3 style={{ fontSize: '1.5rem', fontWeight: 700, marginBottom: '12px', color: '#10B981' }}>Territory Review Requested!</h3>
              <p style={{ color: '#94A3B8' }}>We'll review your market and reach out within 24–48 hours with what we find.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '16px', padding: '40px' }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '20px', marginBottom: '20px' }}>
                {[
                  { key: 'name', label: 'Your Name *', placeholder: 'Tom Anderson', type: 'text' },
                  { key: 'brokerage', label: 'Brokerage Name *', placeholder: 'Keller Williams Salt Lake', type: 'text' },
                  { key: 'licenseState', label: 'License State(s) *', placeholder: 'UT, CA, NV', type: 'text' },
                  { key: 'targetMarket', label: 'Target Market / Territory *', placeholder: 'Salt Lake City, ZIP 84101-84120', type: 'text' },
                  { key: 'email', label: 'Email Address *', placeholder: 'tom@yourteam.com', type: 'email' },
                  { key: 'phone', label: 'Phone Number', placeholder: '(801) 555-0100', type: 'tel' },
                ].map(field => (
                  <div key={field.key}>
                    <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, color: '#94A3B8', marginBottom: '6px', textTransform: 'uppercase', letterSpacing: '0.05em' }}>{field.label}</label>
                    <input
                      type={field.type}
                      placeholder={field.placeholder}
                      value={(formData as any)[field.key]}
                      onChange={e => setFormData(prev => ({ ...prev, [field.key]: e.target.value }))}
                      required={field.label.includes('*')}
                      style={{ width: '100%', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.15)', borderRadius: '8px', padding: '12px 16px', color: '#fff', fontSize: '0.9rem', outline: 'none', boxSizing: 'border-box' }}
                    />
                  </div>
                ))}
              </div>

              <div style={{ marginBottom: '20px' }}>
                <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, color: '#94A3B8', marginBottom: '6px', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Primary Focus *</label>
                <select
                  value={formData.primaryFocus}
                  onChange={e => setFormData(prev => ({ ...prev, primaryFocus: e.target.value }))}
                  required
                  style={{ width: '100%', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.15)', borderRadius: '8px', padding: '12px 16px', color: '#fff', fontSize: '0.9rem', outline: 'none' }}>
                  <option value="" style={{ background: '#1e293b' }}>Select your primary focus...</option>
                  <option value="sellers" style={{ background: '#1e293b' }}>Seller Leads</option>
                  <option value="buyers" style={{ background: '#1e293b' }}>Buyer Leads</option>
                  <option value="investors" style={{ background: '#1e293b' }}>Investor Leads</option>
                  <option value="relocation" style={{ background: '#1e293b' }}>Relocation / Lifestyle</option>
                  <option value="luxury" style={{ background: '#1e293b' }}>Luxury Market</option>
                  <option value="first-time" style={{ background: '#1e293b' }}>First-Time Buyers</option>
                  <option value="all" style={{ background: '#1e293b' }}>All of the Above</option>
                </select>
              </div>

              <div style={{ marginBottom: '24px' }}>
                <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, color: '#94A3B8', marginBottom: '6px', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Message / Additional Context</label>
                <textarea
                  placeholder="Tell us about your market, your goals, or any specific questions..."
                  value={formData.message}
                  onChange={e => setFormData(prev => ({ ...prev, message: e.target.value }))}
                  rows={4}
                  style={{ width: '100%', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.15)', borderRadius: '8px', padding: '12px 16px', color: '#fff', fontSize: '0.9rem', outline: 'none', resize: 'vertical', boxSizing: 'border-box' }}
                />
              </div>

              <button type="submit" style={{ width: '100%', background: 'linear-gradient(135deg, #F59E0B, #D97706)', color: '#000', padding: '16px', borderRadius: '8px', fontWeight: 800, fontSize: '1rem', border: 'none', cursor: 'pointer', letterSpacing: '0.02em' }}>
                Request My Territory Review →
              </button>

              <p style={{ fontSize: '0.75rem', color: '#64748B', textAlign: 'center', marginTop: '16px', lineHeight: 1.6 }}>
                Better Business Partners is not a real estate brokerage, lender, financial advisor, or legal advisor. All campaigns must be reviewed and approved by the licensed professional and supervising broker where applicable.
              </p>
            </form>
          )}
        </div>
      </section>
    </div>
  );
}
