/**
 * AI Sales Messaging Engine
 * URL: /ai-sales-messaging-engine
 * 19 sections — Better Business Partners LLC
 */

import { useState, useEffect } from 'react';
import { Link } from 'wouter';
import {
  ArrowRight, ChevronDown, ChevronUp, CheckCircle, Zap, Target, Search,
  BarChart3, MessageSquare, Mail, Phone, Linkedin, FileText, Settings,
  Users, TrendingUp, Shield, Database, Play, Star,
} from 'lucide-react';
// ─── Brand Tokens ─────────────────────────────────────────────────────────────
const B = {
  font: "'Plus Jakarta Sans', sans-serif",
  orange: '#F97316',
  orangeDark: '#ea580c',
  navy: '#111827',
  dark: '#1f2937',
  darkest: '#0f172a',
  light: '#f9fafb',
  white: '#ffffff',
  textDark: '#111827',
  textMuted: '#6b7280',
};

const sectionPad = (bg: string): React.CSSProperties => ({ background: bg, padding: '80px 24px' });
const inner: React.CSSProperties = { maxWidth: '1200px', margin: '0 auto' };

function SectionLabel({ text }: { text: string }) {
  return (
    <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', background: 'rgba(249,115,22,0.08)', border: '1px solid rgba(249,115,22,0.2)', borderRadius: '100px', padding: '6px 16px', marginBottom: '20px' }}>
      <span style={{ width: '6px', height: '6px', background: B.orange, borderRadius: '50%' }} />
      <span style={{ fontFamily: B.font, fontWeight: 700, fontSize: '12px', color: B.orange, letterSpacing: '0.08em', textTransform: 'uppercase' }}>{text}</span>
    </div>
  );
}

function H2({ children, light = false }: { children: React.ReactNode; light?: boolean }) {
  return (
    <h2 style={{ fontFamily: B.font, fontWeight: 800, fontSize: 'clamp(28px,4vw,44px)', color: light ? 'white' : B.textDark, lineHeight: 1.1, letterSpacing: '-0.025em', margin: '0 0 16px' }}>
      {children}
    </h2>
  );
}

function Card({ children, style = {} }: { children: React.ReactNode; style?: React.CSSProperties }) {
  return (
    <div style={{ background: B.white, borderRadius: '16px', padding: '24px', border: '1px solid #e5e7eb', boxShadow: '0 2px 8px rgba(0,0,0,0.04)', ...style }}>
      {children}
    </div>
  );
}

function DarkCard({ children, style = {} }: { children: React.ReactNode; style?: React.CSSProperties }) {
  return (
    <div style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '16px', padding: '24px', ...style }}>
      {children}
    </div>
  );
}

// ─── Hero Dashboard Mockup ────────────────────────────────────────────────────
function HeroDashboard() {
  const panelStyle: React.CSSProperties = { background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '14px', padding: '16px', flex: 1 };
  const labelStyle: React.CSSProperties = { fontFamily: B.font, fontSize: '10px', fontWeight: 700, color: B.orange, textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '10px' };
  const rowStyle: React.CSSProperties = { display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '5px 0', borderBottom: '1px solid rgba(255,255,255,0.06)' };
  const keyStyle: React.CSSProperties = { fontFamily: B.font, fontSize: '11px', color: 'rgba(255,255,255,0.45)', fontWeight: 500 };
  const valStyle: React.CSSProperties = { fontFamily: B.font, fontSize: '11px', color: 'rgba(255,255,255,0.85)', fontWeight: 600 };

  return (
    <div style={{ background: '#0d0d1f', border: '1px solid rgba(249,115,22,0.2)', borderRadius: '20px', padding: '20px', boxShadow: '0 20px 60px rgba(0,0,0,0.5)' }}>
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px' }}>
        <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#22C55E', animation: 'pulse 2s infinite' }} />
        <span style={{ fontFamily: B.font, fontSize: '12px', fontWeight: 700, color: 'rgba(255,255,255,0.6)' }}>AI Sales Messaging Engine</span>
        <div style={{ marginLeft: 'auto', background: 'rgba(249,115,22,0.15)', border: '1px solid rgba(249,115,22,0.3)', borderRadius: '6px', padding: '3px 8px', fontFamily: B.font, fontSize: '10px', fontWeight: 700, color: B.orange }}>Account-Specific ABM</div>
      </div>
      {/* 3 panels */}
      <div style={{ display: 'flex', gap: '10px' }}>
        {/* Panel 1: Seller Profile */}
        <div style={panelStyle}>
          <div style={labelStyle}>Seller Profile</div>
          {[['Name', 'Alex Rivera'], ['Title', 'VP Sales'], ['Company', 'CI360'], ['Email', 'alex@ci360.com'], ['Phone', '(801) 555-0199'], ['Solution', 'Customer Intelligence'], ['Proof Point', '22% retention lift'], ['CTA Goal', 'Book discovery call']].map(([k, v]) => (
            <div key={k} style={rowStyle}><span style={keyStyle}>{k}</span><span style={valStyle}>{v}</span></div>
          ))}
        </div>
        {/* Panel 2: Target Account */}
        <div style={panelStyle}>
          <div style={labelStyle}>Target Account Research</div>
          {[['Company', 'RetailCo Inc.'], ['Buyer', 'CMO'], ['Public Signals', 'Retention pressure'], ['Tech Stack', 'Salesforce, Klaviyo'], ['Business Issue', 'Disconnected data'], ['Pain Points', 'Low repeat purchase'], ['KPI Drivers', 'LTV, retention rate']].map(([k, v]) => (
            <div key={k} style={rowStyle}><span style={keyStyle}>{k}</span><span style={valStyle}>{v}</span></div>
          ))}
        </div>
        {/* Panel 3: Generated Messages */}
        <div style={panelStyle}>
          <div style={labelStyle}>Generated Messages</div>
          {[
            { icon: <Mail size={10} color={B.orange} />, label: 'Cold Email', status: 'Ready' },
            { icon: <Linkedin size={10} color={B.orange} />, label: 'LinkedIn Message', status: 'Ready' },
            { icon: <Phone size={10} color={B.orange} />, label: 'Voicemail Script', status: 'Ready' },
            { icon: <MessageSquare size={10} color={B.orange} />, label: 'Follow-Up Sequence', status: 'Ready' },
            { icon: <FileText size={10} color={B.orange} />, label: 'HTML Email', status: 'Ready' },
            { icon: <FileText size={10} color={B.orange} />, label: 'Outlook-Ready Copy', status: 'Ready' },
          ].map(m => (
            <div key={m.label} style={{ display: 'flex', alignItems: 'center', gap: '6px', padding: '5px 0', borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
              {m.icon}
              <span style={{ fontFamily: B.font, fontSize: '11px', color: 'rgba(255,255,255,0.8)', flex: 1 }}>{m.label}</span>
              <span style={{ fontFamily: B.font, fontSize: '10px', color: '#22C55E', fontWeight: 700 }}>{m.status}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── Main Component ───────────────────────────────────────────────────────────
export default function AISalesMessagingEngine() {
  const [faqOpen, setFaqOpen] = useState<number | null>(null);

  useEffect(() => {
    document.title = 'AI Sales Messaging Engine | Better Business Partners LLC';
    let meta = document.querySelector('meta[name="description"]');
    if (!meta) { meta = document.createElement('meta'); meta.setAttribute('name', 'description'); document.head.appendChild(meta); }
    meta.setAttribute('content', 'Create researched sales messages with AI. Build account-specific emails, LinkedIn messages, voicemail scripts, sequences, and ICP-based outreach tied to buyer pain and KPIs.');
  }, []);

  const TOOL_CARDS = [
    { icon: <Users size={20} color={B.orange} />, title: 'Builds the Seller Profile', desc: 'Captures the salesperson\'s name, title, company, product, contact details, proof points, and preferred CTA.' },
    { icon: <Search size={20} color={B.orange} />, title: 'Researches the Target Account', desc: 'Uses public and user-provided information to understand the target company, business model, public issues, and possible priorities.' },
    { icon: <Target size={20} color={B.orange} />, title: 'Identifies Buyer Pain', desc: 'Finds likely pain points based on the company, buyer role, product fit, public business signals, and KPI pressure.' },
    { icon: <Zap size={20} color={B.orange} />, title: 'Maps Product Fit', desc: 'Explains how the seller\'s solution fits into the target company\'s situation, tech stack, workflow, or business goals.' },
    { icon: <BarChart3 size={20} color={B.orange} />, title: 'Finds KPI Drivers', desc: 'Connects the message to business outcomes like revenue, margin, retention, conversion, efficiency, risk reduction, or time savings.' },
    { icon: <TrendingUp size={20} color={B.orange} />, title: 'Creates Message Angles', desc: 'Generates specific sales angles based on the buyer\'s role, company context, problem, and likely motivation.' },
    { icon: <MessageSquare size={20} color={B.orange} />, title: 'Creates Multi-Channel Messages', desc: 'Produces email, LinkedIn, voicemail, social DM, follow-up, HTML, Outlook-ready, and Gmail-ready versions.' },
    { icon: <ArrowRight size={20} color={B.orange} />, title: 'Builds Follow-Up Sequences', desc: 'Creates multiple touches so the salesperson has a full outreach path instead of just one message.' },
  ];

  const OUTPUT_CARDS = [
    { icon: <Mail size={22} color={B.orange} />, title: 'Cold Email', desc: 'A researched email that connects the target account\'s likely pain to the seller\'s solution and CTA.' },
    { icon: <Linkedin size={22} color={B.orange} />, title: 'LinkedIn Message', desc: 'A shorter social message designed to start a conversation without sounding like a mass pitch.' },
    { icon: <Phone size={22} color={B.orange} />, title: 'Voicemail Script', desc: 'A short phone message that gives the buyer a reason to call back.' },
    { icon: <MessageSquare size={22} color={B.orange} />, title: 'Follow-Up Sequence', desc: 'Multiple touches that build context, add proof, and keep the message relevant.' },
    { icon: <FileText size={22} color={B.orange} />, title: 'HTML Email', desc: 'A formatted email option with headline, body, CTA button, and optional proof section.' },
    { icon: <FileText size={22} color={B.orange} />, title: 'Outlook / Gmail Ready Copy', desc: 'Copy that can be pasted into email tools with clean formatting and subject line options.' },
    { icon: <Star size={22} color={B.orange} />, title: 'Executive Brief', desc: 'A short account summary explaining why the message angle was chosen.' },
    { icon: <Settings size={22} color={B.orange} />, title: 'Sales Call Prep', desc: 'Talking points, likely objections, discovery questions, and recommended next steps.' },
  ];

  const WHO_CARDS = [
    { title: 'Salespeople', desc: 'Create better account-based messages faster and stop sending generic outreach.' },
    { title: 'Founders', desc: 'Turn product ideas and early traction into more targeted sales messaging.' },
    { title: 'Consultants', desc: 'Create customized outreach for different client segments, accounts, and buyer types.' },
    { title: 'Agencies', desc: 'Build better prospecting campaigns, offers, and message angles for clients.' },
    { title: 'B2B Companies', desc: 'Improve outbound messaging, target account research, and buyer-specific value propositions.' },
    { title: 'Local Businesses', desc: 'Create clearer messages for referral partners, commercial accounts, and high-value customer groups.' },
  ];

  const VALUE_CARDS = [
    { title: 'Better Messages', desc: 'Create messages that are specific to the account, buyer, pain, KPI, and product fit.' },
    { title: 'Faster Research', desc: 'Reduce the time it takes to understand an account and prepare a useful message.' },
    { title: 'Stronger Sales Angles', desc: 'Tie your product to the buyer\'s business problem and measurable outcomes.' },
    { title: 'More Consistent Outreach', desc: 'Create repeatable message sequences while still keeping personalization and relevance.' },
  ];

  const FAQS = [
    { q: 'Is this just a cold email generator?', a: 'No. It is designed to research the account, identify buyer pain, connect the message to KPIs, and create account-specific outreach across multiple channels.' },
    { q: 'Can it write LinkedIn messages?', a: 'Yes. It can create LinkedIn connection messages, follow-ups, social DMs, and shorter social-friendly versions.' },
    { q: 'Can it research public companies?', a: 'Yes, where public information is available. For public companies, the tool should look at websites, public filings, annual reports, investor materials, news, and other public sources.' },
    { q: 'Can it use 10-Ks?', a: 'Yes, for public companies where 10-Ks or annual reports are available. It should summarize relevant business issues and connect them to the seller\'s solution only when appropriate.' },
    { q: 'Does it send the messages automatically?', a: 'No. Messages should be reviewed and approved by a human before sending.' },
    { q: 'Can it create multiple versions?', a: 'Yes. The user can control tone, length, channel, message type, personalization depth, and number of versions.' },
    { q: 'What is the Multi-ICP Detector?', a: 'It scans the seller\'s business, product, website, and offer to identify the best customer profiles, buyer personas, pains, KPIs, and messaging angles.' },
    { q: 'Can it save messages to CRM?', a: 'Yes. The tool should save contacts, companies, target ICPs, message angles, generated copy, follow-up tasks, and next steps inside the dashboard CRM.' },
    { q: 'Is this for salespeople?', a: 'Yes. This should be positioned as one of the strongest tools for salespeople, founders, consultants, and business owners who need better outreach.' },
  ];

  const PRICING = [
    {
      name: 'Free Message Preview', price: '$0', period: '', featured: false,
      features: ['Limited seller profile', 'Limited target account input', 'One sample message', 'Basic message angle', 'No export / limited save'],
      cta: 'Create Free Message Preview',
    },
    {
      name: 'AI Sales Messaging Tool', price: '$49', period: '/month', featured: false,
      features: ['Sales message generation', 'Email and LinkedIn copy', 'Voicemail scripts', 'Tone and length controls', 'Saved message projects', 'Limited monthly generations'],
      cta: 'Start Messaging Tool',
    },
    {
      name: 'Sales Messaging Pro', price: '$99', period: '/month', featured: true,
      features: ['Deeper account research', 'Multi-ICP Detector', 'Sequences', 'HTML / Outlook-ready formats', 'CRM saving', 'More monthly generations', 'Revenue Page recommendations'],
      cta: 'Upgrade to Pro',
    },
    {
      name: 'ABM Messaging System', price: '$395', period: '/month · $0 setup', featured: false,
      features: ['Account-based messaging setup', 'ICP refinement', 'Message sequence templates', 'CRM workflow setup', 'Revenue Page alignment', 'Consulting review option'],
      cta: 'Build My ABM Messaging System',
    },
    {
      name: 'AI Consulting Add-On', price: '$350', period: '/hour', featured: false,
      features: ['Messaging review', 'ICP strategy', 'Outreach strategy', 'Account selection', 'Sales process guidance'],
      cta: 'Book AI Consulting',
    },
  ];

  const ICP_TABLE = [
    { icp: 'Omnichannel Retailers', buyer: 'CMO / Loyalty Leader', pain: 'Disconnected customer data and retention pressure', kpi: 'Repeat purchase, LTV, campaign efficiency', angle: 'Improve decisioning and personalization across channels', revPage: 'Customer Decisioning for Omnichannel Retailers', priority: 'High' },
    { icp: 'Building Supply Manufacturers', buyer: 'VP Sales / Channel Marketing', pain: 'Need to drive contractor loyalty and distributor engagement', kpi: 'Repeat purchase, channel sales, dealer activation', angle: 'Use loyalty intelligence to grow contractor engagement', revPage: 'Loyalty Programs for Contractor-Focused Brands', priority: 'High' },
    { icp: 'Franchise Systems', buyer: 'Franchise Marketing Leader', pain: 'Inconsistent local marketing and customer engagement', kpi: 'Local lead generation, repeat visits, franchisee performance', angle: 'Create targeted customer pages and AI follow-up tools', revPage: 'AI Growth Systems for Franchise Brands', priority: 'Medium-High' },
  ];

  const WORKFLOW_STEPS = [
    'Define your product', 'Run Multi-ICP Detector', 'Pick target ICP', 'Add target account',
    'Research account', 'Map pain to KPI', 'Generate messages', 'Human reviews',
    'Save to CRM', 'Launch outreach / follow-up',
  ];

  const TRUST_POINTS = [
    'Use public and user-provided information only',
    'Label confidence levels on all research',
    'No private-system scraping',
    'No stolen data or unauthorized access',
    'No fake personalization or unsupported claims',
    'Human review required before sending',
    'User is responsible for following email, SMS, social, and platform rules',
    'Message quality matters more than mass volume',
  ];

  const SELLER_FIELDS_1 = ['Sender name', 'Sender title', 'Sender company', 'Sender email', 'Sender phone', 'Sender LinkedIn URL', 'Company website'];
  const SELLER_FIELDS_2 = ['Product name', 'Product description', 'Who the product helps', 'Primary pain solved', 'Main outcomes delivered', 'Key differentiators', 'Competitors or alternatives', 'Proof points', 'Case studies / testimonials', 'Offer or CTA', 'Landing page / Revenue Page URL'];
  const GOAL_OPTIONS = ['Book meeting', 'Send resource', 'Introduce solution', 'Invite to demo', 'Follow up after event', 'Reconnect', 'Referral request', 'Partner outreach', 'Drive to landing page'];

  const TARGET_COMPANY_FIELDS = ['Target company name', 'Target company website', 'Industry', 'Company size if known', 'Location / region', 'Public or private company', 'Known technology stack', 'Notes about account', 'Why the seller wants to reach them'];
  const TARGET_BUYER_FIELDS = ['Buyer name if known', 'Title', 'Department', 'Persona', 'Seniority level', 'LinkedIn URL if available', 'Email if available', 'Phone if available', 'Known priorities', 'Known pain points', 'Relationship status'];
  const PERSONAS = ['CEO / Founder', 'CMO', 'VP Marketing', 'VP Sales', 'VP Customer Experience', 'CIO / CTO', 'Operations Leader', 'Finance Leader', 'HR Leader', 'Product Leader', 'Store Operations', 'Franchise Owner', 'Agency Owner', 'Local Business Owner', 'Custom persona'];

  const KPI_CATEGORIES = [
    { label: 'Revenue KPIs', items: ['Revenue growth', 'Customer acquisition', 'Conversion rate', 'Average order value', 'Repeat purchase', 'Retention', 'Lifetime value', 'Pipeline growth'] },
    { label: 'Marketing KPIs', items: ['Campaign performance', 'Personalization', 'Customer segmentation', 'Attribution', 'Engagement', 'Email/SMS performance', 'Loyalty performance', 'Customer data quality'] },
    { label: 'Sales KPIs', items: ['Pipeline quality', 'Meeting conversion', 'Sales cycle time', 'Lead qualification', 'Win rate', 'Account penetration', 'Follow-up consistency'] },
    { label: 'Operations KPIs', items: ['Cost reduction', 'Time savings', 'Process efficiency', 'Manual work reduction', 'Service speed', 'Fulfillment', 'Staffing efficiency'] },
    { label: 'Customer Experience KPIs', items: ['Satisfaction', 'Loyalty', 'Churn reduction', 'Service quality', 'Response time', 'Personalization', 'Digital experience'] },
    { label: 'Risk / Security KPIs', items: ['Compliance risk', 'Data risk', 'Fraud prevention', 'Operational risk', 'Vendor risk', 'AI usage risk'] },
  ];

  const CONTROLS = [
    { label: 'Tone', options: ['Professional', 'Direct', 'Friendly', 'Executive', 'Consultative', 'Casual', 'Bold', 'Highly personalized', 'Concise'] },
    { label: 'Length', options: ['Ultra-short', 'Short', 'Medium', 'Detailed', 'Executive brief', 'Full ABM message'] },
    { label: 'Channel', options: ['Email', 'LinkedIn connection request', 'LinkedIn follow-up', 'Social DM', 'Voicemail', 'Text/SMS draft', 'HTML email', 'Outlook-ready copy', 'Gmail-ready copy'] },
    { label: 'Message Type', options: ['First touch', 'Follow-up', 'Breakup email', 'Referral ask', 'Partner outreach', 'Post-event follow-up', 'Demo invite', 'Case study send', 'Landing page send', 'Executive note'] },
    { label: 'Personalization Depth', options: ['Light personalization', 'Moderate personalization', 'Deep account research', 'Financial/KPI-based', 'Tech-stack based', 'Competitor-context based', 'Pain-specific'] },
    { label: 'CTA', options: ['Book a meeting', 'Reply with interest', 'Review page', 'Watch demo', 'Download resource', 'Visit Revenue Page', 'Request audit', 'Schedule consultation'] },
    { label: 'Number of Versions', options: ['1 version', '3 versions', '5 versions', '10 versions'] },
    { label: 'Sequence Length', options: ['Single message', '3-touch sequence', '5-touch sequence', '7-touch sequence'] },
  ];

  return (
    <div className="bbp-page-frame" style={{ background: B.white, minHeight: '100vh', paddingTop: '68px' }}>
      {/* ── HERO ─────────────────────────────────────────────────────────────── */}
      <section style={{ position: 'relative', overflow: 'hidden', padding: '80px 24px 60px', background: 'linear-gradient(180deg, #0d0d1f 0%, #080810 100%)' }}>
        <div style={{ position: 'absolute', top: '-100px', left: '50%', transform: 'translateX(-50%)', width: '900px', height: '500px', background: 'radial-gradient(ellipse, rgba(249,115,22,0.1) 0%, transparent 70%)', pointerEvents: 'none' }} />
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '60px', alignItems: 'center' }} className="hero-grid">
            <div>
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', background: 'rgba(249,115,22,0.1)', border: '1px solid rgba(249,115,22,0.25)', borderRadius: '100px', padding: '6px 14px', marginBottom: '20px' }}>
                <span style={{ fontFamily: B.font, fontWeight: 700, fontSize: '12px', color: B.orange, letterSpacing: '0.06em', textTransform: 'uppercase' }}>AI Sales Messaging Engine</span>
              </div>
              <h1 style={{ fontFamily: B.font, fontWeight: 800, fontSize: 'clamp(32px,4.5vw,54px)', lineHeight: 1.1, letterSpacing: '-0.03em', color: 'white', margin: '0 0 20px' }}>
                Create Researched Sales Messages That Speak to the{' '}
                <span style={{ background: 'linear-gradient(135deg, #F97316, #fb923c)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
                  Exact Buyer, Company, Pain, and KPI
                </span>
              </h1>
              <p style={{ fontFamily: B.font, fontSize: '17px', color: 'rgba(255,255,255,0.65)', lineHeight: 1.7, margin: '0 0 32px', maxWidth: '520px' }}>
                Enter your product, your target account, and the buyer you want to reach. The AI researches the company, identifies likely business pains, connects your solution to their KPIs, and creates account-specific messages for email, LinkedIn, voicemail, social outreach, and follow-up.
              </p>
              <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', marginBottom: '20px' }}>
                <Link href="/tools/sales-email-generator">
                  <button style={{ padding: '14px 28px', borderRadius: '12px', background: `linear-gradient(135deg, ${B.orange}, ${B.orangeDark})`, border: 'none', cursor: 'pointer', fontFamily: B.font, fontWeight: 700, fontSize: '15px', color: 'white', boxShadow: '0 6px 25px rgba(249,115,22,0.45)', display: 'flex', alignItems: 'center', gap: '8px' }}>
                    Create My Sales Message <ArrowRight size={16} />
                  </button>
                </Link>
                <button onClick={() => document.getElementById('multi-icp')?.scrollIntoView({ behavior: 'smooth' })} style={{ padding: '14px 28px', borderRadius: '12px', background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.15)', cursor: 'pointer', fontFamily: B.font, fontWeight: 600, fontSize: '15px', color: 'white' }}>
                  Run Multi-ICP Detector
                </button>
              </div>
              <p style={{ fontFamily: B.font, fontSize: '13px', color: 'rgba(255,255,255,0.4)', margin: 0 }}>Specific messages. Better angles. Stronger outreach. Less generic sales copy.</p>
            </div>
            <HeroDashboard />
          </div>
        </div>
      </section>

      {/* ── SECTION 1: Problem ───────────────────────────────────────────────── */}
      <section style={sectionPad(B.light)}>
        <div style={inner}>
          <div style={{ textAlign: 'center', marginBottom: '48px' }}>
            <SectionLabel text="THE PROBLEM" />
            <H2>Generic Outreach Is Easy to Ignore</H2>
            <p style={{ fontFamily: B.font, fontSize: '17px', color: B.textMuted, maxWidth: '680px', margin: '0 auto', lineHeight: 1.7 }}>
              Most sales messages fail because they sound like they could have been sent to anyone. They mention the industry, use broad pain points, and never prove that the salesperson understands the actual company, buyer, or business problem. The AI Sales Messaging Engine helps fix that.
            </p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '24px' }}>
            {[
              { title: 'Generic Messages Get Deleted', desc: 'If the message could apply to any company, it usually does not feel important to the buyer.' },
              { title: 'Salespeople Do Not Have Time to Research Every Account', desc: 'Good account research takes time. The tool helps organize public signals, company context, and likely pain points faster.' },
              { title: 'The Message Must Connect to KPIs', desc: 'The best sales messages connect the buyer\'s pain to measurable outcomes like revenue, retention, conversion, cost, risk, time, efficiency, or customer growth.' },
            ].map(c => (
              <Card key={c.title}>
                <h3 style={{ fontFamily: B.font, fontWeight: 700, fontSize: '17px', color: B.textDark, marginBottom: '10px' }}>{c.title}</h3>
                <p style={{ fontFamily: B.font, fontSize: '14px', color: B.textMuted, lineHeight: 1.6, margin: 0 }}>{c.desc}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* ── SECTION 2: What It Does ──────────────────────────────────────────── */}
      <section style={sectionPad(B.white)}>
        <div style={inner}>
          <div style={{ textAlign: 'center', marginBottom: '48px' }}>
            <SectionLabel text="TOOL CAPABILITIES" />
            <H2>What the AI Sales Messaging Engine Does</H2>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: '20px' }}>
            {TOOL_CARDS.map(c => (
              <Card key={c.title}>
                <div style={{ marginBottom: '12px' }}>{c.icon}</div>
                <h3 style={{ fontFamily: B.font, fontWeight: 700, fontSize: '15px', color: B.textDark, marginBottom: '8px' }}>{c.title}</h3>
                <p style={{ fontFamily: B.font, fontSize: '13px', color: B.textMuted, lineHeight: 1.6, margin: 0 }}>{c.desc}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* ── SECTION 3: Seller Input Flow ─────────────────────────────────────── */}
      <section style={sectionPad(B.light)}>
        <div style={inner}>
          <div style={{ textAlign: 'center', marginBottom: '48px' }}>
            <SectionLabel text="SELLER INPUT" />
            <H2>Salesperson Input Flow</H2>
            <p style={{ fontFamily: B.font, fontSize: '17px', color: B.textMuted, maxWidth: '560px', margin: '0 auto', lineHeight: 1.7 }}>
              The tool starts by understanding who is sending the message and what they sell.
            </p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '24px' }}>
            <Card>
              <h3 style={{ fontFamily: B.font, fontWeight: 700, fontSize: '15px', color: B.textDark, marginBottom: '14px' }}>Seller Information</h3>
              {SELLER_FIELDS_1.map(f => (
                <div key={f} style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '7px 0', borderBottom: '1px solid #f3f4f6' }}>
                  <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: B.orange, flexShrink: 0 }} />
                  <span style={{ fontFamily: B.font, fontSize: '13px', color: B.textMuted }}>{f}</span>
                </div>
              ))}
            </Card>
            <Card>
              <h3 style={{ fontFamily: B.font, fontWeight: 700, fontSize: '15px', color: B.textDark, marginBottom: '14px' }}>Product / Solution Information</h3>
              {SELLER_FIELDS_2.map(f => (
                <div key={f} style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '7px 0', borderBottom: '1px solid #f3f4f6' }}>
                  <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: B.orange, flexShrink: 0 }} />
                  <span style={{ fontFamily: B.font, fontSize: '13px', color: B.textMuted }}>{f}</span>
                </div>
              ))}
            </Card>
            <Card>
              <h3 style={{ fontFamily: B.font, fontWeight: 700, fontSize: '15px', color: B.textDark, marginBottom: '14px' }}>Message Goal</h3>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                {GOAL_OPTIONS.map(g => (
                  <div key={g} style={{ background: B.light, border: '1px solid #e5e7eb', borderRadius: '100px', padding: '5px 12px', fontFamily: B.font, fontSize: '12px', color: B.textMuted, fontWeight: 500 }}>{g}</div>
                ))}
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* ── SECTION 4: Target Account Input ─────────────────────────────────── */}
      <section style={sectionPad(B.white)}>
        <div style={inner}>
          <div style={{ textAlign: 'center', marginBottom: '48px' }}>
            <SectionLabel text="TARGET ACCOUNT" />
            <H2>Target Account Input Flow</H2>
            <p style={{ fontFamily: B.font, fontSize: '17px', color: B.textMuted, maxWidth: '560px', margin: '0 auto', lineHeight: 1.7 }}>
              Next, the user enters the company and buyer they want to reach.
            </p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '24px' }}>
            <Card>
              <h3 style={{ fontFamily: B.font, fontWeight: 700, fontSize: '15px', color: B.textDark, marginBottom: '14px' }}>Target Company</h3>
              {TARGET_COMPANY_FIELDS.map(f => (
                <div key={f} style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '7px 0', borderBottom: '1px solid #f3f4f6' }}>
                  <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: B.orange, flexShrink: 0 }} />
                  <span style={{ fontFamily: B.font, fontSize: '13px', color: B.textMuted }}>{f}</span>
                </div>
              ))}
            </Card>
            <Card>
              <h3 style={{ fontFamily: B.font, fontWeight: 700, fontSize: '15px', color: B.textDark, marginBottom: '14px' }}>Target Buyer</h3>
              {TARGET_BUYER_FIELDS.map(f => (
                <div key={f} style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '7px 0', borderBottom: '1px solid #f3f4f6' }}>
                  <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: B.orange, flexShrink: 0 }} />
                  <span style={{ fontFamily: B.font, fontSize: '13px', color: B.textMuted }}>{f}</span>
                </div>
              ))}
            </Card>
            <Card>
              <h3 style={{ fontFamily: B.font, fontWeight: 700, fontSize: '15px', color: B.textDark, marginBottom: '14px' }}>Buyer Persona Options</h3>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                {PERSONAS.map(p => (
                  <div key={p} style={{ background: B.light, border: '1px solid #e5e7eb', borderRadius: '100px', padding: '5px 12px', fontFamily: B.font, fontSize: '12px', color: B.textMuted, fontWeight: 500 }}>{p}</div>
                ))}
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* ── SECTION 5: Research Engine ───────────────────────────────────────── */}
      <section style={sectionPad(B.light)}>
        <div style={inner}>
          <div style={{ textAlign: 'center', marginBottom: '48px' }}>
            <SectionLabel text="ACCOUNT RESEARCH" />
            <H2>Target Account Research Engine</H2>
            <p style={{ fontFamily: B.font, fontSize: '17px', color: B.textMuted, maxWidth: '680px', margin: '0 auto', lineHeight: 1.7 }}>
              The tool should research the account before writing the message. For public companies, it looks at filings, annual reports, 10-Ks, investor pages, and public statements. For private companies, it uses website content, news, job posts, public profiles, reviews, and user-provided information.
            </p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: '16px', marginBottom: '32px' }}>
            {['Company website', 'Product/service pages', 'Public news', 'Public financial filings', '10-K / annual report', 'Investor presentations', 'Public leadership pages', 'Job postings', 'Press releases', 'Case studies', 'Public technology stack clues', 'Public marketing stack clues', 'Competitor context', 'Public customer reviews', 'Market/category trends', 'Public pain signals', 'Growth signals', 'Risk signals', 'Retention/CX signals', 'Revenue growth signals'].map(r => (
              <div key={r} style={{ background: B.white, border: '1px solid #e5e7eb', borderRadius: '10px', padding: '12px 16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Search size={12} color={B.orange} style={{ flexShrink: 0 }} />
                <span style={{ fontFamily: B.font, fontSize: '13px', color: B.textMuted }}>{r}</span>
              </div>
            ))}
          </div>
          {/* Confidence labels */}
          <div style={{ background: B.white, borderRadius: '16px', padding: '24px', border: '1px solid #e5e7eb' }}>
            <h3 style={{ fontFamily: B.font, fontWeight: 700, fontSize: '16px', color: B.textDark, marginBottom: '16px' }}>Confidence Labels</h3>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '12px' }}>
              {[
                { label: 'Confirmed from public source', color: '#22C55E' },
                { label: 'Inferred from public signals', color: B.orange },
                { label: 'User-provided', color: '#3B82F6' },
                { label: 'Hypothesis to verify', color: '#8B5CF6' },
              ].map(c => (
                <div key={c.label} style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '10px 14px', background: B.light, borderRadius: '10px', border: '1px solid #e5e7eb' }}>
                  <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: c.color, flexShrink: 0 }} />
                  <span style={{ fontFamily: B.font, fontSize: '13px', color: B.textMuted }}>{c.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── SECTION 6: KPI & Pain Mapping ────────────────────────────────────── */}
      <section style={sectionPad(B.white)}>
        <div style={inner}>
          <div style={{ textAlign: 'center', marginBottom: '48px' }}>
            <SectionLabel text="KPI MAPPING" />
            <H2>KPI and Pain Mapping</H2>
            <p style={{ fontFamily: B.font, fontSize: '17px', color: B.textMuted, maxWidth: '560px', margin: '0 auto', lineHeight: 1.7 }}>
              Every message should connect to something the buyer actually cares about.
            </p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '20px', marginBottom: '40px' }}>
            {KPI_CATEGORIES.map(cat => (
              <Card key={cat.label}>
                <h3 style={{ fontFamily: B.font, fontWeight: 700, fontSize: '14px', color: B.orange, marginBottom: '12px', textTransform: 'uppercase', letterSpacing: '0.06em' }}>{cat.label}</h3>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                  {cat.items.map(item => (
                    <div key={item} style={{ background: B.light, border: '1px solid #e5e7eb', borderRadius: '100px', padding: '4px 10px', fontFamily: B.font, fontSize: '12px', color: B.textMuted }}>{item}</div>
                  ))}
                </div>
              </Card>
            ))}
          </div>
          {/* Message framework */}
          <div style={{ background: B.navy, borderRadius: '16px', padding: '28px 32px' }}>
            <h3 style={{ fontFamily: B.font, fontWeight: 700, fontSize: '16px', color: 'white', marginBottom: '16px' }}>The Message Should Identify</h3>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '12px' }}>
              {["Buyer's likely KPI", "Target company pain", "Why the pain matters", "How the seller's solution helps", "Proof or testimonial", "Clear CTA"].map(item => (
                <div key={item} style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <CheckCircle size={14} color={B.orange} style={{ flexShrink: 0 }} />
                  <span style={{ fontFamily: B.font, fontSize: '13px', color: 'rgba(255,255,255,0.8)' }}>{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── SECTION 7: Message Builder Controls ─────────────────────────────── */}
      <section style={sectionPad(B.light)}>
        <div style={inner}>
          <div style={{ textAlign: 'center', marginBottom: '48px' }}>
            <SectionLabel text="CONTROLS" />
            <H2>Message Builder Controls</H2>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '20px' }}>
            {CONTROLS.map(ctrl => (
              <Card key={ctrl.label}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px' }}>
                  <Settings size={14} color={B.orange} />
                  <h3 style={{ fontFamily: B.font, fontWeight: 700, fontSize: '14px', color: B.textDark, margin: 0 }}>{ctrl.label}</h3>
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                  {ctrl.options.map(o => (
                    <div key={o} style={{ background: B.light, border: '1px solid #e5e7eb', borderRadius: '100px', padding: '4px 10px', fontFamily: B.font, fontSize: '12px', color: B.textMuted }}>{o}</div>
                  ))}
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* ── SECTION 8: Output Types ──────────────────────────────────────────── */}
      <section style={sectionPad(B.white)}>
        <div style={inner}>
          <div style={{ textAlign: 'center', marginBottom: '48px' }}>
            <SectionLabel text="OUTPUT FORMATS" />
            <H2>Message Output Types</H2>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: '20px' }}>
            {OUTPUT_CARDS.map(c => (
              <Card key={c.title}>
                <div style={{ marginBottom: '12px' }}>{c.icon}</div>
                <h3 style={{ fontFamily: B.font, fontWeight: 700, fontSize: '15px', color: B.textDark, marginBottom: '8px' }}>{c.title}</h3>
                <p style={{ fontFamily: B.font, fontSize: '13px', color: B.textMuted, lineHeight: 1.6, margin: 0 }}>{c.desc}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* ── SECTION 9: Example Message ───────────────────────────────────────── */}
      <section style={sectionPad(B.light)}>
        <div style={inner}>
          <div style={{ textAlign: 'center', marginBottom: '48px' }}>
            <SectionLabel text="EXAMPLE OUTPUT" />
            <H2>Example: Account-Specific Message</H2>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '32px', alignItems: 'start' }}>
            {/* Context */}
            <div>
              <Card>
                <h3 style={{ fontFamily: B.font, fontWeight: 700, fontSize: '15px', color: B.textDark, marginBottom: '16px' }}>Example Context</h3>
                {[
                  ['Seller Company', 'CI360'],
                  ['Product', 'Customer intelligence and decisioning platform'],
                  ['Target Account', 'Large enterprise retailer'],
                  ['Target Buyer', 'CMO'],
                  ['Research Signals', 'Complex customer journeys, multiple sales channels, retention pressure, personalization opportunity'],
                  ['Likely KPI', 'Customer retention, repeat purchase, personalization performance, campaign efficiency'],
                  ['Pain Hypothesis', 'Marketing team trying to improve customer engagement across channels while reducing wasted campaigns and disconnected data'],
                ].map(([k, v]) => (
                  <div key={k} style={{ padding: '8px 0', borderBottom: '1px solid #f3f4f6' }}>
                    <div style={{ fontFamily: B.font, fontSize: '11px', fontWeight: 700, color: B.orange, textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '2px' }}>{k}</div>
                    <div style={{ fontFamily: B.font, fontSize: '13px', color: B.textMuted }}>{v}</div>
                  </div>
                ))}
              </Card>
            </div>
            {/* Generated email */}
            <div>
              <div style={{ background: B.navy, borderRadius: '16px', padding: '28px', border: '1px solid rgba(249,115,22,0.2)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '20px' }}>
                  <Mail size={14} color={B.orange} />
                  <span style={{ fontFamily: B.font, fontWeight: 700, fontSize: '13px', color: B.orange, textTransform: 'uppercase', letterSpacing: '0.06em' }}>Generated Cold Email</span>
                </div>
                <div style={{ marginBottom: '12px' }}>
                  <div style={{ fontFamily: B.font, fontSize: '11px', color: 'rgba(255,255,255,0.4)', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '4px' }}>Subject</div>
                  <div style={{ fontFamily: B.font, fontSize: '14px', fontWeight: 700, color: 'white' }}>Quick idea around retention and customer decisioning</div>
                </div>
                <div style={{ fontFamily: B.font, fontSize: '14px', color: 'rgba(255,255,255,0.75)', lineHeight: 1.75 }}>
                  <p>Hi [First Name],</p>
                  <p>I was looking at how [Target Company] manages customer engagement across multiple channels, and one thing that stood out is how important retention, personalization, and campaign efficiency likely are at your scale.</p>
                  <p>CI360 helps marketing teams connect customer data, decisioning, and personalized engagement so campaigns can become more relevant and easier to optimize across the customer journey.</p>
                  <p>The reason I thought this might be worth a conversation is that when customer data, offers, and decisioning live in disconnected systems, it can become harder to know which message, offer, or action should happen next for each customer.</p>
                  <p>Would it be worth a short conversation to compare where your current stack is strong versus where decisioning could create more lift?</p>
                  <p>Best,<br />[Sender Name]</p>
                </div>
                <div style={{ marginTop: '16px', padding: '12px', background: 'rgba(249,115,22,0.08)', borderRadius: '8px', border: '1px solid rgba(249,115,22,0.15)' }}>
                  <p style={{ fontFamily: B.font, fontSize: '12px', color: 'rgba(255,255,255,0.5)', margin: 0, fontStyle: 'italic' }}>This is an example. Real outputs use confirmed public data, user-provided context, and confidence labels.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── SECTION 10: Multi-ICP Detector ──────────────────────────────────── */}
      <section id="multi-icp" style={sectionPad(B.darkest)}>
        <div style={inner}>
          <div style={{ textAlign: 'center', marginBottom: '48px' }}>
            <SectionLabel text="MULTI-ICP DETECTOR" />
            <h2 style={{ fontFamily: B.font, fontWeight: 800, fontSize: 'clamp(28px,4vw,44px)', color: 'white', lineHeight: 1.1, letterSpacing: '-0.025em', margin: '0 0 16px' }}>
              Multi-ICP Detector
            </h2>
            <p style={{ fontFamily: B.font, fontSize: '17px', color: 'rgba(255,255,255,0.6)', maxWidth: '680px', margin: '0 auto', lineHeight: 1.7 }}>
              Before you write messages, find the audiences most likely to buy. The Multi-ICP Detector scans your company, website, product, offer, and value proposition to identify the best-fit customer profiles and messaging angles.
            </p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '40px' }}>
            <DarkCard>
              <h3 style={{ fontFamily: B.font, fontWeight: 700, fontSize: '15px', color: B.orange, marginBottom: '16px', textTransform: 'uppercase', letterSpacing: '0.06em' }}>What It Detects</h3>
              {['Best ICPs', 'Buyer personas', 'Account types', 'Industries', 'Company sizes', 'Use cases', 'Pain points', 'KPI drivers', 'Value propositions', 'Proof needs', 'Sales angles', 'Recommended Revenue Pages', 'Recommended outreach messages'].map(item => (
                <div key={item} style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '5px 0', borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
                  <CheckCircle size={12} color={B.orange} style={{ flexShrink: 0 }} />
                  <span style={{ fontFamily: B.font, fontSize: '13px', color: 'rgba(255,255,255,0.75)' }}>{item}</span>
                </div>
              ))}
            </DarkCard>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <DarkCard>
                <h3 style={{ fontFamily: B.font, fontWeight: 700, fontSize: '15px', color: B.orange, marginBottom: '12px', textTransform: 'uppercase', letterSpacing: '0.06em' }}>Inputs</h3>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                  {['Company website', 'Product name', 'Product description', 'Target market', 'Current customers', 'Best customers', 'Customer types to avoid', 'Competitors', 'Pricing', 'Proof points', 'Case studies', 'Geographic focus', 'Sales cycle notes'].map(i => (
                    <div key={i} style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '100px', padding: '4px 10px', fontFamily: B.font, fontSize: '12px', color: 'rgba(255,255,255,0.6)' }}>{i}</div>
                  ))}
                </div>
              </DarkCard>
              <DarkCard>
                <h3 style={{ fontFamily: B.font, fontWeight: 700, fontSize: '15px', color: B.orange, marginBottom: '12px', textTransform: 'uppercase', letterSpacing: '0.06em' }}>Outputs</h3>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                  {['ICP list', 'Why each ICP fits', 'Buyer personas', 'Core pains', 'KPI drivers', 'Messaging angle', 'Recommended CTA', 'Recommended Revenue Page', 'Sample outreach', 'Priority ranking'].map(o => (
                    <div key={o} style={{ background: 'rgba(249,115,22,0.1)', border: '1px solid rgba(249,115,22,0.2)', borderRadius: '100px', padding: '4px 10px', fontFamily: B.font, fontSize: '12px', color: B.orange }}>{o}</div>
                  ))}
                </div>
              </DarkCard>
              <Link href="/tools/icp-scanner">
                <button style={{ padding: '14px 28px', borderRadius: '12px', background: `linear-gradient(135deg, ${B.orange}, ${B.orangeDark})`, border: 'none', cursor: 'pointer', fontFamily: B.font, fontWeight: 700, fontSize: '15px', color: 'white', boxShadow: '0 6px 25px rgba(249,115,22,0.4)', display: 'flex', alignItems: 'center', gap: '8px', width: '100%', justifyContent: 'center' }}>
                  Run Multi-ICP Detector <ArrowRight size={16} />
                </button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── SECTION 11: ICP Output Table ─────────────────────────────────────── */}
      <section style={sectionPad(B.light)}>
        <div style={inner}>
          <div style={{ textAlign: 'center', marginBottom: '48px' }}>
            <SectionLabel text="ICP OUTPUT EXAMPLE" />
            <H2>ICP Output Example</H2>
          </div>
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontFamily: B.font }}>
              <thead>
                <tr style={{ background: B.navy }}>
                  {['ICP', 'Buyer Persona', 'Pain', 'KPI', 'Message Angle', 'Revenue Page Recommendation', 'Priority'].map(h => (
                    <th key={h} style={{ padding: '12px 16px', textAlign: 'left', fontWeight: 700, fontSize: '12px', color: 'rgba(255,255,255,0.7)', textTransform: 'uppercase', letterSpacing: '0.06em', whiteSpace: 'nowrap' }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {ICP_TABLE.map((row, i) => (
                  <tr key={i} style={{ background: i % 2 === 0 ? B.white : B.light, borderBottom: '1px solid #e5e7eb' }}>
                    <td style={{ padding: '14px 16px', fontWeight: 700, fontSize: '13px', color: B.textDark }}>{row.icp}</td>
                    <td style={{ padding: '14px 16px', fontSize: '13px', color: B.textMuted }}>{row.buyer}</td>
                    <td style={{ padding: '14px 16px', fontSize: '13px', color: B.textMuted, maxWidth: '200px' }}>{row.pain}</td>
                    <td style={{ padding: '14px 16px', fontSize: '13px', color: B.textMuted }}>{row.kpi}</td>
                    <td style={{ padding: '14px 16px', fontSize: '13px', color: B.textMuted }}>{row.angle}</td>
                    <td style={{ padding: '14px 16px', fontSize: '13px', color: B.orange, fontWeight: 600 }}>{row.revPage}</td>
                    <td style={{ padding: '14px 16px' }}>
                      <span style={{ background: row.priority === 'High' ? 'rgba(34,197,94,0.1)' : 'rgba(249,115,22,0.1)', border: `1px solid ${row.priority === 'High' ? 'rgba(34,197,94,0.3)' : 'rgba(249,115,22,0.3)'}`, borderRadius: '100px', padding: '3px 10px', fontFamily: B.font, fontSize: '12px', fontWeight: 700, color: row.priority === 'High' ? '#22C55E' : B.orange }}>{row.priority}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* ── SECTION 12: Workflow ─────────────────────────────────────────────── */}
      <section style={sectionPad(B.white)}>
        <div style={inner}>
          <div style={{ textAlign: 'center', marginBottom: '60px' }}>
            <SectionLabel text="WORKFLOW" />
            <H2>Where the Messaging Engine Fits in the Sales Workflow</H2>
          </div>
          <div style={{ maxWidth: '800px', margin: '0 auto' }}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: '12px', marginBottom: '32px' }}>
              {WORKFLOW_STEPS.map((step, i) => (
                <div key={i} style={{ textAlign: 'center' }}>
                  <div style={{ width: '44px', height: '44px', borderRadius: '50%', background: `linear-gradient(135deg, ${B.orange}, ${B.orangeDark})`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: B.font, fontWeight: 800, fontSize: '14px', color: 'white', margin: '0 auto 8px', boxShadow: '0 4px 14px rgba(249,115,22,0.35)' }}>{i + 1}</div>
                  <div style={{ fontFamily: B.font, fontSize: '12px', color: B.textMuted, lineHeight: 1.4 }}>{step}</div>
                </div>
              ))}
            </div>
            <div style={{ textAlign: 'center' }}>
              <Link href="/tools/sales-email-generator">
                <button style={{ padding: '14px 32px', borderRadius: '12px', background: `linear-gradient(135deg, ${B.orange}, ${B.orangeDark})`, border: 'none', cursor: 'pointer', fontFamily: B.font, fontWeight: 700, fontSize: '15px', color: 'white', boxShadow: '0 6px 25px rgba(249,115,22,0.4)', display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
                  Start Building Messages <ArrowRight size={16} />
                </button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── SECTION 13: CRM Integration ──────────────────────────────────────── */}
      <section style={sectionPad(B.light)}>
        <div style={inner}>
          <div style={{ textAlign: 'center', marginBottom: '48px' }}>
            <SectionLabel text="CRM & CAMPAIGNS" />
            <H2>CRM and Campaign Integration</H2>
            <p style={{ fontFamily: B.font, fontSize: '17px', color: B.textMuted, maxWidth: '680px', margin: '0 auto', lineHeight: 1.7 }}>
              Messages should not disappear after they are created. The tool should let users save targets, messages, account notes, follow-up tasks, and campaign sequences inside the dashboard CRM.
            </p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '32px' }}>
            <Card>
              <h3 style={{ fontFamily: B.font, fontWeight: 700, fontSize: '15px', color: B.textDark, marginBottom: '14px' }}>CRM Fields</h3>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                {['Contact', 'Company', 'Title', 'Email', 'Phone', 'LinkedIn', 'Target ICP', 'Pain hypothesis', 'KPI driver', 'Message angle', 'Generated messages', 'Follow-up status', 'Next action', 'Notes', 'Confidence level'].map(f => (
                  <div key={f} style={{ background: B.light, border: '1px solid #e5e7eb', borderRadius: '100px', padding: '4px 10px', fontFamily: B.font, fontSize: '12px', color: B.textMuted }}>{f}</div>
                ))}
              </div>
            </Card>
            <Card>
              <h3 style={{ fontFamily: B.font, fontWeight: 700, fontSize: '15px', color: B.textDark, marginBottom: '14px' }}>Campaign Options</h3>
              {['Save as draft', 'Create email sequence', 'Create LinkedIn sequence', 'Create call task', 'Schedule follow-up reminder', 'Send to CRM', 'Export copy', 'Send to Outlook/Gmail (placeholder)'].map(o => (
                <div key={o} style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '7px 0', borderBottom: '1px solid #f3f4f6' }}>
                  <CheckCircle size={13} color={B.orange} style={{ flexShrink: 0 }} />
                  <span style={{ fontFamily: B.font, fontSize: '13px', color: B.textMuted }}>{o}</span>
                </div>
              ))}
              <div style={{ marginTop: '14px', padding: '12px', background: 'rgba(249,115,22,0.05)', borderRadius: '8px', border: '1px solid rgba(249,115,22,0.15)' }}>
                <p style={{ fontFamily: B.font, fontSize: '12px', color: B.orange, margin: 0, fontWeight: 600 }}>Human approval required before sending. The tool drafts — you decide.</p>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* ── SECTION 14: Who It's For ─────────────────────────────────────────── */}
      <section style={sectionPad(B.white)}>
        <div style={inner}>
          <div style={{ textAlign: 'center', marginBottom: '48px' }}>
            <SectionLabel text="WHO IT'S FOR" />
            <H2>Who This Tool Is For</H2>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: '20px' }}>
            {WHO_CARDS.map(c => (
              <Card key={c.title}>
                <h3 style={{ fontFamily: B.font, fontWeight: 700, fontSize: '17px', color: B.textDark, marginBottom: '8px' }}>{c.title}</h3>
                <p style={{ fontFamily: B.font, fontSize: '14px', color: B.textMuted, lineHeight: 1.6, margin: 0 }}>{c.desc}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* ── SECTION 15: Business Value ───────────────────────────────────────── */}
      <section style={sectionPad(B.light)}>
        <div style={inner}>
          <div style={{ textAlign: 'center', marginBottom: '48px' }}>
            <SectionLabel text="BUSINESS VALUE" />
            <H2>Why This Makes Business Sense</H2>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: '24px' }}>
            {VALUE_CARDS.map(c => (
              <div key={c.title} style={{ background: B.navy, borderRadius: '16px', padding: '28px', border: '1px solid rgba(255,255,255,0.06)' }}>
                <h3 style={{ fontFamily: B.font, fontWeight: 700, fontSize: '18px', color: 'white', marginBottom: '10px' }}>{c.title}</h3>
                <p style={{ fontFamily: B.font, fontSize: '14px', color: 'rgba(255,255,255,0.6)', lineHeight: 1.6, margin: 0 }}>{c.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SECTION 16: Pricing ──────────────────────────────────────────────── */}
      <section style={sectionPad(B.white)}>
        <div style={inner}>
          <div style={{ textAlign: 'center', marginBottom: '48px' }}>
            <SectionLabel text="PRICING" />
            <H2>Pricing</H2>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: '20px' }}>
            {PRICING.map(p => (
              <div key={p.name} style={{ background: p.featured ? B.navy : B.light, border: p.featured ? `2px solid ${B.orange}` : '1px solid #e5e7eb', borderRadius: '20px', padding: '28px', position: 'relative', boxShadow: p.featured ? '0 8px 32px rgba(249,115,22,0.25)' : 'none' }}>
                {p.featured && <div style={{ position: 'absolute', top: '-12px', left: '50%', transform: 'translateX(-50%)', background: B.orange, borderRadius: '100px', padding: '4px 14px', fontFamily: B.font, fontSize: '11px', fontWeight: 700, color: 'white', whiteSpace: 'nowrap' }}>Recommended</div>}
                <div style={{ fontFamily: B.font, fontWeight: 700, fontSize: '14px', color: p.featured ? 'rgba(255,255,255,0.6)' : B.textMuted, marginBottom: '8px' }}>{p.name}</div>
                <div style={{ fontFamily: B.font, fontWeight: 900, fontSize: '32px', color: p.featured ? 'white' : B.textDark, lineHeight: 1, marginBottom: '4px' }}>{p.price}<span style={{ fontSize: '14px', fontWeight: 500, color: p.featured ? 'rgba(255,255,255,0.5)' : B.textMuted }}>{p.period}</span></div>
                <div style={{ height: '1px', background: p.featured ? 'rgba(255,255,255,0.1)' : '#e5e7eb', margin: '16px 0' }} />
                {p.features.map(f => (
                  <div key={f} style={{ display: 'flex', alignItems: 'flex-start', gap: '8px', marginBottom: '8px' }}>
                    <CheckCircle size={13} color={B.orange} style={{ flexShrink: 0, marginTop: '2px' }} />
                    <span style={{ fontFamily: B.font, fontSize: '13px', color: p.featured ? 'rgba(255,255,255,0.75)' : B.textMuted, lineHeight: 1.4 }}>{f}</span>
                  </div>
                ))}
                <Link href="/pricing">
                  <button style={{ marginTop: '20px', width: '100%', padding: '12px', borderRadius: '10px', background: p.featured ? `linear-gradient(135deg, ${B.orange}, ${B.orangeDark})` : 'transparent', border: p.featured ? 'none' : `1px solid ${B.orange}`, cursor: 'pointer', fontFamily: B.font, fontWeight: 700, fontSize: '13px', color: p.featured ? 'white' : B.orange, boxShadow: p.featured ? '0 4px 16px rgba(249,115,22,0.35)' : 'none' }}>{p.cta}</button>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SECTION 17: Ethical Outreach ─────────────────────────────────────── */}
      <section style={sectionPad(B.light)}>
        <div style={inner}>
          <div style={{ textAlign: 'center', marginBottom: '48px' }}>
            <SectionLabel text="ETHICAL OUTREACH" />
            <H2>Ethical Outreach and Human Review</H2>
            <p style={{ fontFamily: B.font, fontSize: '17px', color: B.textMuted, maxWidth: '680px', margin: '0 auto', lineHeight: 1.7 }}>
              This tool is designed to help users research, draft, organize, and improve sales messaging. It should not be used for spam, deception, private-data scraping, unsupported claims, or unauthorized automation.
            </p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '16px' }}>
            {TRUST_POINTS.map(p => (
              <div key={p} style={{ background: B.white, border: '1px solid #e5e7eb', borderRadius: '12px', padding: '16px 20px', display: 'flex', alignItems: 'flex-start', gap: '10px' }}>
                <Shield size={14} color={B.orange} style={{ flexShrink: 0, marginTop: '2px' }} />
                <span style={{ fontFamily: B.font, fontSize: '14px', color: B.textMuted, lineHeight: 1.5 }}>{p}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SECTION 18: FAQ ──────────────────────────────────────────────────── */}
      <section style={sectionPad(B.white)}>
        <div style={inner}>
          <div style={{ textAlign: 'center', marginBottom: '48px' }}>
            <SectionLabel text="FAQ" />
            <H2>Frequently Asked Questions</H2>
          </div>
          <div style={{ maxWidth: '760px', margin: '0 auto' }}>
            {FAQS.map((faq, i) => (
              <div key={i} style={{ borderBottom: '1px solid #e5e7eb' }}>
                <button onClick={() => setFaqOpen(faqOpen === i ? null : i)} style={{ width: '100%', display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '20px 0', background: 'none', border: 'none', cursor: 'pointer', textAlign: 'left', gap: '16px' }}>
                  <span style={{ fontFamily: B.font, fontWeight: 700, fontSize: '16px', color: B.textDark }}>{faq.q}</span>
                  {faqOpen === i ? <ChevronUp size={18} color={B.orange} style={{ flexShrink: 0 }} /> : <ChevronDown size={18} color={B.textMuted} style={{ flexShrink: 0 }} />}
                </button>
                {faqOpen === i && <div style={{ paddingBottom: '20px', fontFamily: B.font, fontSize: '15px', color: B.textMuted, lineHeight: 1.7 }}>{faq.a}</div>}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SECTION 19: Final CTA ────────────────────────────────────────────── */}
      <section className="bbp-bottom-frame" style={{ background: B.navy, padding: '80px 24px' }}>
        <div style={{ ...inner, textAlign: 'center' }}>
          <SectionLabel text="GET STARTED" />
          <h2 style={{ fontFamily: B.font, fontWeight: 800, fontSize: 'clamp(28px,4vw,48px)', color: 'white', lineHeight: 1.1, letterSpacing: '-0.025em', margin: '0 0 16px' }}>
            Ready to Build Better Sales Messages?
          </h2>
          <p style={{ fontFamily: B.font, fontSize: '17px', color: 'rgba(255,255,255,0.6)', maxWidth: '620px', margin: '0 auto 36px', lineHeight: 1.7 }}>
            Enter your product, target account, and buyer. The AI Sales Messaging Engine will research the account, identify likely pain, map your solution to KPIs, and create messages your sales team can actually use.
          </p>
          <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link href="/tools/sales-email-generator">
              <button style={{ padding: '16px 32px', borderRadius: '12px', background: `linear-gradient(135deg, ${B.orange}, ${B.orangeDark})`, border: 'none', cursor: 'pointer', fontFamily: B.font, fontWeight: 700, fontSize: '16px', color: 'white', boxShadow: '0 6px 25px rgba(249,115,22,0.5)', display: 'flex', alignItems: 'center', gap: '8px' }}>
                Create My First Message <ArrowRight size={16} />
              </button>
            </Link>
            <Link href="/tools/icp-scanner">
              <button style={{ padding: '16px 32px', borderRadius: '12px', background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.2)', cursor: 'pointer', fontFamily: B.font, fontWeight: 700, fontSize: '16px', color: 'white', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Play size={16} /> Run Multi-ICP Detector
              </button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
