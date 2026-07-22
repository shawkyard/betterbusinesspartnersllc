/**
 * AI Lead Generation Tool — Better Business Partners LLC
 * URL: /ai-lead-generation-tool
 * Design: Matches BBP homepage premium standard (dark/light alternating, orange accents, Plus Jakarta Sans)
 * 12 sections + AI command center hero mockup + interactive form
 */
import React, { useEffect, useState } from 'react';
import { Link } from 'wouter';
import { ArrowRight, Phone, CheckCircle, ChevronRight, Star, Shield, Zap, Target, Users, Search, BarChart3, MessageSquare, TrendingUp } from 'lucide-react';
import ScottAgent from '@/components/ScottAgent';
import { toast } from 'sonner';

// ─── SECTION LABEL ────────────────────────────────────────────────────────────
function SectionLabel({ text, light = false }: { text: string; light?: boolean }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '16px', justifyContent: 'center' }}>
      <span style={{ width: '24px', height: '2px', background: '#F97316', display: 'block' }} />
      <span style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '11px', fontWeight: 700, letterSpacing: '0.16em', textTransform: 'uppercase', color: light ? 'rgba(255,255,255,0.55)' : '#F97316' }}>{text}</span>
      <span style={{ width: '24px', height: '2px', background: '#F97316', display: 'block' }} />
    </div>
  );
}

// ─── AGENT STATUSES ───────────────────────────────────────────────────────────
const AGENTS = [
  { id: 1, name: 'ICP Finder Agent', icon: '🎯', color: '#F97316', status: 'Scanning your website...', progress: 78, statusColor: '#22C55E' },
  { id: 2, name: 'Prospect Research Agent', icon: '🔍', color: '#3B82F6', status: 'Searching business directories...', progress: 54, statusColor: '#3B82F6' },
  { id: 3, name: 'Contact Intelligence Agent', icon: '👤', color: '#8B5CF6', status: 'Finding decision-makers...', progress: 41, statusColor: '#8B5CF6' },
  { id: 4, name: 'Lead Qualification Agent', icon: '⭐', color: '#10B981', status: 'Ranking lead fit scores...', progress: 92, statusColor: '#10B981' },
  { id: 5, name: 'Outreach Strategy Agent', icon: '✉️', color: '#F59E0B', status: 'Creating outreach angle...', progress: 33, statusColor: '#F59E0B' },
];

const LEAD_PREVIEW = {
  company: 'Sunrise HVAC Services',
  fitScore: 94,
  decisionMaker: 'Owner / Operations Manager',
  whyTheyFit: 'Local service business with no emergency landing page — high-intent traffic being lost.',
  painTrigger: 'Missing emergency repair search capture',
  recommendedOffer: 'Local lead capture page + AI phone agent',
  suggestedMessage: '"You may be missing high-intent emergency repair searches right now."',
  nextAction: 'Send free website scan',
};

// ─── AI COMMAND CENTER MOCKUP ─────────────────────────────────────────────────
function CommandCenter() {
  const [tick, setTick] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setTick(p => p + 1), 2000);
    return () => clearInterval(t);
  }, []);

  const statuses = [
    ['Scanning websites...', 'Analyzing buyer signals...', 'Mapping service areas...'],
    ['Checking business directories...', 'Searching local listings...', 'Reviewing public profiles...'],
    ['Identifying decision-makers...', 'Finding contact paths...', 'Checking LinkedIn signals...'],
    ['Ranking lead fit...', 'Scoring urgency...', 'Calculating revenue potential...'],
    ['Writing outreach angle...', 'Crafting pain opener...', 'Preparing value prop...'],
  ];

  return (
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', maxWidth: '900px', margin: '0 auto' }} className="command-center-grid">
      {/* Left: Agent Cards */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
        <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '11px', fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.4)', marginBottom: '4px', paddingLeft: '4px' }}>
          ● 5 AGENTS RUNNING
        </div>
        {AGENTS.map((agent, i) => {
          const statusIdx = tick % statuses[i].length;
          const prog = Math.min(100, agent.progress + (tick * 3) % 20);
          return (
            <div key={agent.id} style={{
              background: 'rgba(255,255,255,0.04)',
              border: `1px solid ${agent.color}30`,
              borderRadius: '12px',
              padding: '14px 16px',
              transition: 'border-color 0.5s',
            }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '8px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <span style={{ fontSize: '18px' }}>{agent.icon}</span>
                  <span style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: '13px', color: 'white' }}>{agent.name}</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
                  <span style={{ width: '6px', height: '6px', background: agent.color, borderRadius: '50%', animation: 'pulse 1.5s infinite' }} />
                  <span style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '10px', color: agent.color, fontWeight: 600 }}>ACTIVE</span>
                </div>
              </div>
              <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '11px', color: 'rgba(255,255,255,0.45)', marginBottom: '8px' }}>{statuses[i][statusIdx]}</div>
              <div style={{ background: 'rgba(255,255,255,0.08)', borderRadius: '4px', height: '4px', overflow: 'hidden' }}>
                <div style={{ height: '100%', background: `linear-gradient(90deg, ${agent.color}, ${agent.color}bb)`, width: `${prog}%`, transition: 'width 2s ease', borderRadius: '4px' }} />
              </div>
            </div>
          );
        })}
      </div>

      {/* Right: Lead Preview */}
      <div style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(249,115,22,0.25)', borderRadius: '16px', padding: '20px', display: 'flex', flexDirection: 'column', gap: '0' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px', paddingBottom: '12px', borderBottom: '1px solid rgba(255,255,255,0.08)' }}>
          <span style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: '13px', color: 'white' }}>Qualified Lead Preview</span>
          <div style={{ background: 'rgba(34,197,94,0.15)', border: '1px solid rgba(34,197,94,0.3)', borderRadius: '20px', padding: '3px 10px', fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '10px', fontWeight: 700, color: '#22C55E' }}>READY</div>
        </div>

        {/* Fit Score */}
        <div style={{ textAlign: 'center', marginBottom: '16px', padding: '12px', background: 'rgba(249,115,22,0.08)', borderRadius: '10px', border: '1px solid rgba(249,115,22,0.15)' }}>
          <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 900, fontSize: '36px', color: '#F97316', lineHeight: 1 }}>{LEAD_PREVIEW.fitScore}</div>
          <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '10px', color: 'rgba(255,255,255,0.45)', letterSpacing: '0.08em', textTransform: 'uppercase', marginTop: '2px' }}>Best Fit Score</div>
        </div>

        {[
          { label: 'Company', value: LEAD_PREVIEW.company },
          { label: 'Decision Maker', value: LEAD_PREVIEW.decisionMaker },
          { label: 'Why They Fit', value: LEAD_PREVIEW.whyTheyFit },
          { label: 'Pain Trigger', value: LEAD_PREVIEW.painTrigger },
          { label: 'Recommended Offer', value: LEAD_PREVIEW.recommendedOffer },
          { label: 'Suggested Message', value: LEAD_PREVIEW.suggestedMessage },
          { label: 'Next Best Action', value: LEAD_PREVIEW.nextAction },
        ].map(({ label, value }) => (
          <div key={label} style={{ padding: '8px 0', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
            <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '9px', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.35)', marginBottom: '2px' }}>{label}</div>
            <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '12px', color: 'rgba(255,255,255,0.8)', lineHeight: 1.4 }}>{value}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── STATS ────────────────────────────────────────────────────────────────────
const STATS = [
  { value: '5', label: 'AI Agents Running at Once' },
  { value: '24/7', label: 'Lead Research Engine' },
  { value: '3×', label: 'More Focused Prospecting' },
  { value: '60 sec', label: 'Free Initial Scan' },
];

// ─── HOW IT WORKS ─────────────────────────────────────────────────────────────
const STEPS = [
  { num: '01', title: 'Scan Your Business', body: 'The system reviews your website, services, audience, offer, location, and likely buyer types to understand exactly what you sell and who needs it.', color: '#F97316' },
  { num: '02', title: 'Build Your Ideal Customer Profile', body: 'The ICP Agent identifies the customers most likely to need your product based on industry, use case, pain, geography, buying signals, and economic fit.', color: '#3B82F6' },
  { num: '03', title: 'Launch Up to 5 Lead Agents', body: 'The system runs multiple agents at once to search different markets, verticals, or buyer types — all simultaneously, all in parallel.', color: '#8B5CF6' },
  { num: '04', title: 'Qualify and Rank Leads', body: 'The AI scores leads based on fit, urgency, public buying signals, service match, location, company type, and likelihood to convert.', color: '#10B981' },
  { num: '05', title: 'Create the Outreach Angle', body: 'Each qualified lead gets a pain-based opener, a value proposition, objection handling notes, a recommended landing page, and a suggested CTA.', color: '#F59E0B' },
];

// ─── 5 AGENTS ─────────────────────────────────────────────────────────────────
const AGENT_CARDS = [
  { icon: <Target size={28} color="#F97316" />, color: '#F97316', name: 'ICP Finder Agent', desc: 'Finds the best customer types for your business based on your website, offer, pricing, service area, and highest-value use cases. Builds a complete ideal customer profile before prospecting begins.' },
  { icon: <Search size={28} color="#3B82F6" />, color: '#3B82F6', name: 'Prospect Research Agent', desc: 'Searches for companies that match your target market using public business information, directories, websites, local search signals, industry pages, and other approved public sources.' },
  { icon: <Users size={28} color="#8B5CF6" />, color: '#8B5CF6', name: 'Contact Intelligence Agent', desc: 'Identifies likely decision-makers, public contact signals, website contact paths, social profile clues, and the most logical person to contact at each company.' },
  { icon: <BarChart3 size={28} color="#10B981" />, color: '#10B981', name: 'Lead Qualification Agent', desc: 'Scores each prospect using fit, urgency, revenue potential, location, industry, service match, and likelihood of needing your solution. Ranks leads so you know who to contact first.' },
  { icon: <MessageSquare size={28} color="#F59E0B" />, color: '#F59E0B', name: 'Outreach Strategy Agent', desc: 'Creates the sales angle, subject line, pain statement, value proposition, objection handling notes, landing page recommendation, and next best action for every qualified lead.' },
];

// ─── WHAT AI SEARCHES ─────────────────────────────────────────────────────────
const SEARCH_ITEMS = [
  'Companies that match your ideal customer profile',
  'Local businesses by city, region, industry, and service type',
  'Businesses with outdated or weak websites',
  'Businesses missing lead capture',
  'Businesses with poor calls to action',
  'Businesses with visible growth opportunities',
  'Companies with public team or owner information',
  'Public social and business profile signals',
  'Review and reputation signals',
  'Service area and location fit',
  'Competitor visibility gaps',
  'Industry-specific pain indicators',
];

// ─── LEAD OUTPUT TABLE ────────────────────────────────────────────────────────
const LEAD_ROWS = [
  {
    lead: 'Local HVAC Company',
    industry: 'Home Services',
    fit: 94,
    pain: 'Weak emergency service landing pages',
    path: 'Owner / Ops Manager',
    offer: 'Local lead capture page + AI phone agent',
    angle: '"You may be missing high-intent emergency repair searches."',
    action: 'Send website scan',
  },
  {
    lead: 'Mortgage Broker',
    industry: 'Finance',
    fit: 91,
    pain: 'Missing buyer/refinance calculators',
    path: 'Broker / Owner',
    offer: 'Lead-gen mortgage site with calculators',
    angle: '"Your site could convert more refinance and purchase traffic."',
    action: 'Send rebuilt page preview',
  },
  {
    lead: 'Med Spa / Clinic',
    industry: 'Healthcare',
    fit: 88,
    pain: 'Patients need education before booking',
    path: 'Owner / Practice Manager',
    offer: 'Educational landing pages + AI FAQ agent',
    angle: '"Your best prospects need more confidence before scheduling."',
    action: 'Send treatment-page demo',
  },
  {
    lead: 'Real Estate Agent',
    industry: 'Real Estate',
    fit: 86,
    pain: 'No neighborhood landing pages',
    path: 'Agent / Team Lead',
    offer: 'Local SEO buyer/seller pages',
    angle: '"You could rank for more local buyer and seller searches."',
    action: 'Send neighborhood page preview',
  },
];

// ─── SALES STAGES ─────────────────────────────────────────────────────────────
const SALES_STAGES = [
  { num: '01', icon: <Search size={22} color="#F97316" />, title: 'Prospect', body: 'Find the right buyers instead of chasing everyone. The AI identifies who actually needs your product right now.', color: '#F97316' },
  { num: '02', icon: <Target size={22} color="#3B82F6" />, title: 'Qualify', body: 'Filter out low-fit leads before they waste your time. Every prospect is scored on fit, urgency, and revenue potential.', color: '#3B82F6' },
  { num: '03', icon: <Zap size={22} color="#8B5CF6" />, title: 'Present', body: 'Match each lead with the right offer, page, and message. No more generic pitches — every lead gets a tailored angle.', color: '#8B5CF6' },
  { num: '04', icon: <Shield size={22} color="#10B981" />, title: 'Handle Objections', body: 'Predict likely concerns and prepare simple answers before you even make contact. Walk in ready.', color: '#10B981' },
  { num: '05', icon: <TrendingUp size={22} color="#F59E0B" />, title: 'Convert & Follow Up', body: 'Give the business owner a clear next action for every qualified lead. No guessing — just a simple sales workflow.', color: '#F59E0B' },
];

// ─── INDUSTRIES ───────────────────────────────────────────────────────────────
const INDUSTRIES = [
  { name: 'Local Service Companies', problem: 'No targeted landing pages for each service', finds: 'Businesses in your service area with weak web presence', offer: 'Local lead capture page per service' },
  { name: 'Mortgage Brokers', problem: 'Missing calculators and buyer/refi pages', finds: 'Homeowners and buyers showing purchase signals', offer: 'Lead-gen mortgage site with live rate tools' },
  { name: 'Real Estate Agents', problem: 'No neighborhood or community pages', finds: 'Buyers and sellers searching local markets', offer: 'Local SEO buyer/seller pages per neighborhood' },
  { name: 'Healthcare Clinics', problem: 'Patients not educated before booking', finds: 'Patients researching treatments in your area', offer: 'Educational landing pages + AI FAQ agent' },
  { name: 'Contractors', problem: 'Losing bids to competitors with better sites', finds: 'Homeowners with active project signals', offer: 'Project-specific landing pages with trust proof' },
  { name: 'Home Services', problem: 'Missing emergency and seasonal traffic', finds: 'High-intent searchers in your service area', offer: 'Emergency + seasonal lead capture pages' },
  { name: 'Med Spas', problem: 'Low booking confidence from new patients', finds: 'Prospects researching aesthetic treatments', offer: 'Treatment pages + AI consultation chatbot' },
  { name: 'Law Firms', problem: 'Generic site not targeting practice areas', finds: 'People searching for specific legal help', offer: 'Practice-area landing pages with intake forms' },
  { name: 'Restaurants & Hospitality', problem: 'No event or catering lead capture', finds: 'Event planners and group booking prospects', offer: 'Event/catering pages + inquiry form' },
  { name: 'B2B Service Providers', problem: 'No ICP-targeted outreach system', finds: 'Companies matching your ideal buyer profile', offer: 'Targeted landing pages + AI outreach agent' },
  { name: 'SaaS Companies', problem: 'Generic homepage not converting trials', finds: 'Companies with pain points your product solves', offer: 'Use-case landing pages per buyer segment' },
  { name: 'Distributors & Dealers', problem: 'Missing territory-specific pages', finds: 'Buyers searching by region and product type', offer: 'Territory pages + dealer locator + lead form' },
];

// ─── DELIVERABLES ─────────────────────────────────────────────────────────────
const DELIVERABLES = [
  'Qualified company list',
  'Fit score per lead',
  'Contact path identified',
  'Public website / profile notes',
  'Pain trigger for each lead',
  'Value proposition tailored to their situation',
  'Recommended landing page to send',
  'Suggested outreach message',
  'Objection handling notes',
  'Follow-up recommendation',
  'Priority ranking',
  'CRM / export-ready format',
];

// ─── TRUST POINTS ─────────────────────────────────────────────────────────────
const TRUST_POINTS = [
  'No fake claims',
  'No spam engine',
  'No private-data scraping',
  'No pretending AI is human',
  'Human review before outreach',
  'Confidence scoring on lead data',
  'Clear source notes where possible',
];

// ─── FORM ─────────────────────────────────────────────────────────────────────
const INDUSTRIES_LIST = ['Select your industry...', 'HVAC / Heating & Cooling', 'Plumbing', 'Electrical', 'Roofing', 'Landscaping / Lawn Care', 'Cleaning Services', 'Pest Control', 'Mortgage / Lending', 'Real Estate', 'Healthcare / Medical', 'Med Spa / Aesthetics', 'Dental', 'Chiropractic', 'Law Firm', 'Insurance', 'Financial Services', 'Contractor / Construction', 'Auto Repair', 'Restaurant / Hospitality', 'SaaS / Software', 'B2B Services', 'Retail / E-commerce', 'Other'];

export default function AILeadGenTool() {
  useEffect(() => {
    document.title = 'AI Lead Generation Tool | Better Business Partners LLC';
  }, []);

    // ── Multi-step wizard state ──────────────────────────────────────────────
  const [wizardStep, setWizardStep] = useState(0);
  const [form, setForm] = useState({
    businessName: '', websiteUrl: '', industry: '', city: '', bestCustomer: '',
    whatYouSell: '', avgCustomerValue: '', targetGeo: '', sellScope: '', leadType: '',
    avoidCustomers: '', agentCount: '3', email: '', phone: '',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);
  const [animating, setAnimating] = useState(false);

  const WIZARD_STEPS = [
    { title: 'Your Business', subtitle: 'Tell us about your company', icon: '🏢' },
    { title: 'Your Market', subtitle: 'Define your ideal customers', icon: '🎯' },
    { title: 'Your Goals', subtitle: 'What do you want to achieve?', icon: '🚀' },
    { title: 'Contact Info', subtitle: 'Where should we send results?', icon: '📬' },
  ];

  const validateStep = (step: number): boolean => {
    const newErrors: Record<string, string> = {};
    if (step === 0) {
      if (!form.businessName.trim()) newErrors.businessName = 'Business name is required';
      if (!form.industry || form.industry === 'Select your industry...') newErrors.industry = 'Please select your industry';
      if (!form.city.trim()) newErrors.city = 'City / service area is required';
    }
    if (step === 1) {
      if (!form.bestCustomer.trim()) newErrors.bestCustomer = 'Please describe your best customer';
      if (!form.whatYouSell.trim()) newErrors.whatYouSell = 'Please describe what you sell';
    }
    if (step === 2) {
      if (!form.leadType.trim()) newErrors.leadType = 'Please describe the leads you want';
    }
    if (step === 3) {
      if (!form.email.trim()) newErrors.email = 'Email address is required';
      else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) newErrors.email = 'Please enter a valid email';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const goNext = () => {
    if (!validateStep(wizardStep)) return;
    setAnimating(true);
    setTimeout(() => {
      setWizardStep(s => Math.min(s + 1, WIZARD_STEPS.length - 1));
      setAnimating(false);
    }, 180);
  };

  const goBack = () => {
    setAnimating(true);
    setTimeout(() => {
      setWizardStep(s => Math.max(s - 1, 0));
      setAnimating(false);
    }, 180);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateStep(3)) return;
    setSubmitted(true);
    toast.success('Your free lead scan request has been received!');
  };

  const inputStyle: React.CSSProperties = {
    width: '100%', padding: '13px 16px', borderRadius: '10px',
    border: '1px solid rgba(255,255,255,0.15)', background: 'rgba(255,255,255,0.07)',
    fontFamily: "'Plus Jakarta Sans', sans-serif",
    fontSize: '14px', color: 'white', outline: 'none', boxSizing: 'border-box',
    transition: 'border-color 0.2s, background 0.2s',
  };
  const inputErrorStyle: React.CSSProperties = { ...inputStyle, border: '1px solid #ef4444' };
  const labelStyle: React.CSSProperties = {
    fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '13px', fontWeight: 600,
    color: 'rgba(255,255,255,0.75)', marginBottom: '6px', display: 'block',
  };

  return (
    <div style={{ background: '#ffffff', minHeight: '100vh', fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
      {/* ── HERO ──────────────────────────────────────────────────────────────── */}
      <section style={{
        background: 'linear-gradient(160deg, #0a0a14 0%, #0f1a2e 55%, #1a0a05 100%)',
        padding: '90px 24px 70px',
        position: 'relative',
        overflow: 'hidden',
      }}>
        <div style={{ position: 'absolute', top: '-100px', left: '20%', width: '600px', height: '500px', background: 'radial-gradient(ellipse, rgba(249,115,22,0.1) 0%, transparent 65%)', pointerEvents: 'none' }} />
        <div style={{ position: 'absolute', bottom: '-60px', right: '10%', width: '400px', height: '400px', background: 'radial-gradient(ellipse, rgba(59,130,246,0.07) 0%, transparent 65%)', pointerEvents: 'none' }} />

        <div style={{ maxWidth: '1200px', margin: '0 auto', position: 'relative', zIndex: 1 }}>
          {/* Eyebrow */}
          <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '28px' }}>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', background: 'rgba(249,115,22,0.1)', border: '1px solid rgba(249,115,22,0.3)', borderRadius: '100px', padding: '7px 18px' }}>
              <Zap size={13} color="#F97316" />
              <span style={{ fontWeight: 600, fontSize: '13px', color: '#F97316', letterSpacing: '0.04em' }}>AI Lead Generation Tool</span>
            </div>
          </div>

          {/* Headline */}
          <div style={{ textAlign: 'center', maxWidth: '860px', margin: '0 auto 48px' }}>
            <h1 style={{ fontWeight: 800, fontSize: 'clamp(38px, 5.5vw, 72px)', lineHeight: 1.05, letterSpacing: '-0.03em', color: 'white', margin: '0 0 10px' }}>
              AI Agents That Find Your Next
            </h1>
            <h1 style={{ fontWeight: 800, fontSize: 'clamp(38px, 5.5vw, 72px)', lineHeight: 1.05, letterSpacing: '-0.03em', margin: '0 0 24px' }}>
              <span style={{ fontStyle: 'italic', background: 'linear-gradient(135deg, #F97316, #fb923c)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>Customers While You Work</span>
            </h1>
            <p style={{ fontSize: 'clamp(16px, 2vw, 20px)', color: 'rgba(255,255,255,0.65)', lineHeight: 1.7, maxWidth: '680px', margin: '0 auto 36px' }}>
              Launch up to 5 AI lead generation agents at once. They research your market, identify likely buyers, qualify prospects, find public contact signals, rank opportunities, and prepare personalized outreach angles — so you know exactly who to contact and why.
            </p>

            {/* CTAs */}
            <div style={{ display: 'flex', gap: '14px', justifyContent: 'center', flexWrap: 'wrap', marginBottom: '28px' }}>
              <a href="#lead-scan-form">
                <button style={{ padding: '16px 36px', borderRadius: '12px', background: 'linear-gradient(135deg, #F97316, #ea580c)', border: 'none', cursor: 'pointer', fontWeight: 700, fontSize: '17px', color: 'white', boxShadow: '0 6px 28px rgba(249,115,22,0.5)', display: 'flex', alignItems: 'center', gap: '8px' }}>
                  Start My Free Lead Scan <ArrowRight size={18} />
                </button>
              </a>
              <a href="#how-it-works">
                <button style={{ padding: '16px 36px', borderRadius: '12px', background: 'rgba(255,255,255,0.07)', border: '1px solid rgba(255,255,255,0.2)', cursor: 'pointer', fontWeight: 600, fontSize: '17px', color: 'white', display: 'flex', alignItems: 'center', gap: '8px' }}>
                  See How the AI Agents Work <ChevronRight size={17} />
                </button>
              </a>
            </div>

            {/* Trust chips */}
            <div style={{ display: 'flex', gap: '20px', justifyContent: 'center', flexWrap: 'wrap' }}>
              {['No credit card', 'Free lead scan', 'Up to 5 AI agents', 'Results organized for sales follow-up'].map((chip) => (
                <div key={chip} style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <CheckCircle size={13} color="#22C55E" />
                  <span style={{ fontSize: '13px', color: 'rgba(255,255,255,0.5)', fontWeight: 500 }}>{chip}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Command Center Mockup */}
          <CommandCenter />

          {/* Stats */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1px', background: 'rgba(255,255,255,0.06)', borderRadius: '16px', overflow: 'hidden', maxWidth: '800px', margin: '48px auto 0', border: '1px solid rgba(255,255,255,0.08)' }} className="stat-row-hero">
            {STATS.map((s) => (
              <div key={s.label} style={{ padding: '24px 16px', textAlign: 'center', background: 'rgba(255,255,255,0.03)' }}>
                <div style={{ fontWeight: 900, fontSize: 'clamp(26px, 3vw, 38px)', color: '#F97316', lineHeight: 1, marginBottom: '6px', letterSpacing: '-0.02em' }}>{s.value}</div>
                <div style={{ fontSize: '11px', color: 'rgba(255,255,255,0.4)', fontWeight: 500, letterSpacing: '0.04em', textTransform: 'uppercase' }}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SECTION 1: HOW IT WORKS ───────────────────────────────────────────── */}
      <section id="how-it-works" style={{ background: '#f9fafb', padding: '100px 24px' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '64px' }}>
            <SectionLabel text="How It Works" />
            <h2 style={{ fontWeight: 800, fontSize: 'clamp(30px, 4vw, 52px)', color: '#111827', margin: '0 0 16px', letterSpacing: '-0.025em', lineHeight: 1.1 }}>
              From Website URL to<br />
              <span style={{ fontStyle: 'italic', color: '#F97316' }}>Qualified Lead List</span>
            </h2>
            <p style={{ fontSize: '18px', color: '#6B7280', maxWidth: '520px', margin: '0 auto', lineHeight: 1.7 }}>
              Our AI agents do the boring research work your sales team does not have time to do.
            </p>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', maxWidth: '800px', margin: '0 auto' }}>
            {STEPS.map((step, i) => (
              <div key={i} style={{ background: 'white', border: '1px solid #e5e7eb', borderRadius: '18px', padding: '32px 36px', display: 'flex', gap: '24px', alignItems: 'flex-start', boxShadow: '0 2px 12px rgba(0,0,0,0.04)', position: 'relative', overflow: 'hidden' }}>
                <div style={{ position: 'absolute', top: '12px', right: '20px', fontWeight: 900, fontSize: '72px', color: step.color, opacity: 0.05, lineHeight: 1, fontFamily: 'monospace', userSelect: 'none' }}>{step.num}</div>
                <div style={{ width: '52px', height: '52px', background: step.color, borderRadius: '14px', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, boxShadow: `0 6px 20px ${step.color}50` }}>
                  <span style={{ fontWeight: 900, fontSize: '16px', color: 'white', fontFamily: 'monospace' }}>{step.num}</span>
                </div>
                <div>
                  <h3 style={{ fontWeight: 800, fontSize: '20px', color: '#111827', margin: '0 0 8px', letterSpacing: '-0.01em' }}>{step.title}</h3>
                  <p style={{ fontSize: '15px', color: '#6B7280', lineHeight: 1.7, margin: 0 }}>{step.body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SECTION 2: THE 5 AI AGENTS ────────────────────────────────────────── */}
      <section style={{ background: '#111827', padding: '100px 24px' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '64px' }}>
            <SectionLabel text="The AI Agents" light />
            <h2 style={{ fontWeight: 800, fontSize: 'clamp(30px, 4vw, 52px)', color: 'white', margin: '0 0 16px', letterSpacing: '-0.025em', lineHeight: 1.1 }}>
              Five Specialized Agents.<br />
              <span style={{ fontStyle: 'italic', color: '#F97316' }}>One Unified System.</span>
            </h2>
            <p style={{ fontSize: '18px', color: 'rgba(255,255,255,0.5)', maxWidth: '500px', margin: '0 auto', lineHeight: 1.7 }}>
              Each agent handles a specific part of the lead generation process — running simultaneously for maximum speed.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '20px' }} className="agents-grid-3col">
            {AGENT_CARDS.map((agent, i) => (
              <div key={i} style={{ background: 'rgba(255,255,255,0.04)', border: `1px solid ${agent.color}25`, borderRadius: '18px', padding: '32px 28px', transition: 'all 0.25s ease' }}
                onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = `rgba(${agent.color === '#F97316' ? '249,115,22' : agent.color === '#3B82F6' ? '59,130,246' : agent.color === '#8B5CF6' ? '139,92,246' : agent.color === '#10B981' ? '16,185,129' : '245,158,11'},0.08)`; (e.currentTarget as HTMLElement).style.transform = 'translateY(-4px)'; }}
                onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = 'rgba(255,255,255,0.04)'; (e.currentTarget as HTMLElement).style.transform = 'none'; }}>
                <div style={{ width: '52px', height: '52px', background: `${agent.color}20`, border: `1px solid ${agent.color}40`, borderRadius: '14px', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '20px' }}>
                  {agent.icon}
                </div>
                <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '11px', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: agent.color, marginBottom: '8px' }}>Agent {String(i + 1).padStart(2, '0')}</div>
                <h3 style={{ fontWeight: 700, fontSize: '18px', color: 'white', margin: '0 0 10px' }}>{agent.name}</h3>
                <p style={{ fontSize: '14px', color: 'rgba(255,255,255,0.5)', lineHeight: 1.65, margin: 0 }}>{agent.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SECTION 3: WHAT THE AI SEARCHES FOR ──────────────────────────────── */}
      <section style={{ background: '#ffffff', padding: '100px 24px' }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '64px' }}>
            <SectionLabel text="What the AI Searches For" />
            <h2 style={{ fontWeight: 800, fontSize: 'clamp(30px, 4vw, 52px)', color: '#111827', margin: '0 0 16px', letterSpacing: '-0.025em', lineHeight: 1.1 }}>
              It Does Not Just Find Names.<br />
              <span style={{ fontStyle: 'italic', color: '#F97316' }}>It Finds Reasons to Reach Out.</span>
            </h2>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '16px', marginBottom: '40px' }} className="search-grid-3col">
            {SEARCH_ITEMS.map((item, i) => (
              <div key={i} style={{ background: '#f9fafb', border: '1px solid #e5e7eb', borderRadius: '12px', padding: '18px 20px', display: 'flex', alignItems: 'flex-start', gap: '12px' }}>
                <CheckCircle size={18} color="#F97316" style={{ flexShrink: 0, marginTop: '1px' }} />
                <span style={{ fontSize: '14px', color: '#374151', lineHeight: 1.5, fontWeight: 500 }}>{item}</span>
              </div>
            ))}
          </div>

          <div style={{ background: '#FFF7ED', border: '1px solid #FED7AA', borderRadius: '14px', padding: '20px 24px', display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
            <Shield size={20} color="#F97316" style={{ flexShrink: 0, marginTop: '2px' }} />
            <p style={{ fontSize: '14px', color: '#92400E', lineHeight: 1.65, margin: 0 }}>
              <strong>Compliance note:</strong> We use public, permission-safe, ethical research methods only. We do not scrape private systems, bypass paywalls, use stolen data, generate spam, or present guessed data as verified. Data confidence is clearly labeled where appropriate.
            </p>
          </div>
        </div>
      </section>

      {/* ── SECTION 4: LEAD OUTPUT EXAMPLE ───────────────────────────────────── */}
      <section style={{ background: '#0d0d1a', padding: '100px 24px', overflowX: 'auto' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '64px' }}>
            <SectionLabel text="Lead Output Example" light />
            <h2 style={{ fontWeight: 800, fontSize: 'clamp(30px, 4vw, 52px)', color: 'white', margin: '0 0 16px', letterSpacing: '-0.025em', lineHeight: 1.1 }}>
              Every Lead Comes With a<br />
              <span style={{ fontStyle: 'italic', color: '#F97316' }}>Complete Sales Angle</span>
            </h2>
          </div>

          <div style={{ overflowX: 'auto', borderRadius: '16px', border: '1px solid rgba(255,255,255,0.08)' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontFamily: "'Plus Jakarta Sans', sans-serif", minWidth: '900px' }}>
              <thead>
                <tr style={{ background: 'rgba(249,115,22,0.1)', borderBottom: '1px solid rgba(249,115,22,0.2)' }}>
                  {['Lead', 'Industry', 'Fit Score', 'Pain Trigger', 'Decision-Maker Path', 'Recommended Offer', 'Message Angle', 'Next Action'].map(h => (
                    <th key={h} style={{ padding: '14px 16px', textAlign: 'left', fontSize: '11px', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: '#F97316', whiteSpace: 'nowrap' }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {LEAD_ROWS.map((row, i) => (
                  <tr key={i} style={{ borderBottom: '1px solid rgba(255,255,255,0.05)', background: i % 2 === 0 ? 'rgba(255,255,255,0.02)' : 'transparent' }}>
                    <td style={{ padding: '14px 16px', fontSize: '14px', fontWeight: 700, color: 'white', whiteSpace: 'nowrap' }}>{row.lead}</td>
                    <td style={{ padding: '14px 16px', fontSize: '13px', color: 'rgba(255,255,255,0.5)', whiteSpace: 'nowrap' }}>{row.industry}</td>
                    <td style={{ padding: '14px 16px' }}>
                      <div style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', background: 'rgba(34,197,94,0.15)', border: '1px solid rgba(34,197,94,0.3)', borderRadius: '20px', padding: '3px 10px' }}>
                        <span style={{ fontSize: '13px', fontWeight: 800, color: '#22C55E' }}>{row.fit}</span>
                      </div>
                    </td>
                    <td style={{ padding: '14px 16px', fontSize: '13px', color: 'rgba(255,255,255,0.6)', maxWidth: '160px' }}>{row.pain}</td>
                    <td style={{ padding: '14px 16px', fontSize: '13px', color: 'rgba(255,255,255,0.5)', whiteSpace: 'nowrap' }}>{row.path}</td>
                    <td style={{ padding: '14px 16px', fontSize: '13px', color: 'rgba(255,255,255,0.7)', maxWidth: '180px' }}>{row.offer}</td>
                    <td style={{ padding: '14px 16px', fontSize: '13px', color: '#F97316', fontStyle: 'italic', maxWidth: '200px' }}>{row.angle}</td>
                    <td style={{ padding: '14px 16px' }}>
                      <div style={{ background: 'rgba(249,115,22,0.15)', border: '1px solid rgba(249,115,22,0.3)', borderRadius: '8px', padding: '5px 10px', fontSize: '12px', fontWeight: 600, color: '#F97316', whiteSpace: 'nowrap' }}>{row.action}</div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* ── SECTION 5: BUILT FOR SMALL BUSINESSES ────────────────────────────── */}
      <section style={{ background: '#f9fafb', padding: '100px 24px' }}>
        <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '60px', alignItems: 'center' }} className="two-col-grid">
            <div>
              <SectionLabel text="Built for Small Businesses" />
              <h2 style={{ fontWeight: 800, fontSize: 'clamp(28px, 3.5vw, 46px)', color: '#111827', margin: '0 0 20px', letterSpacing: '-0.025em', lineHeight: 1.1 }}>
                Finally, Lead Generation a Normal Business Owner Can{' '}
                <span style={{ fontStyle: 'italic', color: '#F97316' }}>Understand</span>
              </h2>
              <p style={{ fontSize: '16px', color: '#6B7280', lineHeight: 1.75, margin: '0 0 28px' }}>
                Most small business owners do not need a complicated CRM, a giant agency retainer, or a confusing marketing dashboard. They need a simple system that answers six questions.
              </p>
              <a href="#lead-scan-form">
                <button style={{ padding: '14px 32px', borderRadius: '12px', background: 'linear-gradient(135deg, #F97316, #ea580c)', border: 'none', cursor: 'pointer', fontWeight: 700, fontSize: '16px', color: 'white', boxShadow: '0 6px 20px rgba(249,115,22,0.35)', display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
                  Start My Free Lead Scan <ArrowRight size={16} />
                </button>
              </a>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {['Who should I contact?', 'Why are they a good fit?', 'What pain do they likely have?', 'What should I say?', 'What offer should I send them?', 'What landing page should they see?'].map((q, i) => (
                <div key={i} style={{ background: 'white', border: '1px solid #e5e7eb', borderRadius: '12px', padding: '16px 20px', display: 'flex', alignItems: 'center', gap: '14px', boxShadow: '0 2px 8px rgba(0,0,0,0.04)' }}>
                  <div style={{ width: '32px', height: '32px', background: '#F97316', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                    <span style={{ fontWeight: 900, fontSize: '13px', color: 'white' }}>{i + 1}</span>
                  </div>
                  <span style={{ fontSize: '15px', fontWeight: 600, color: '#111827' }}>{q}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── SECTION 6: FORM ───────────────────────────────────────────────────── */}
      <section id="lead-scan-form" style={{ background: 'linear-gradient(160deg, #0a0a14 0%, #0f1a2e 100%)', padding: '100px 24px', position: 'relative', overflow: 'hidden' }}>
        {/* Background glow */}
        <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', width: '800px', height: '500px', background: 'radial-gradient(ellipse, rgba(249,115,22,0.08) 0%, transparent 70%)', pointerEvents: 'none' }} />
        <div style={{ maxWidth: '680px', margin: '0 auto', position: 'relative', zIndex: 1 }}>
          <div style={{ textAlign: 'center', marginBottom: '52px' }}>
            <SectionLabel text="Free Lead Scan" light />
            <h2 style={{ fontWeight: 800, fontSize: 'clamp(30px, 4vw, 50px)', color: 'white', margin: '0 0 16px', letterSpacing: '-0.025em', lineHeight: 1.1 }}>
              Start Your Free<br />
              <span style={{ fontStyle: 'italic', color: '#F97316' }}>AI Lead Scan</span>
            </h2>
            <p style={{ fontSize: '17px', color: 'rgba(255,255,255,0.5)', lineHeight: 1.7 }}>
              Tell us about your business. Our AI will identify your best customer targets and show you who to contact first.
            </p>
          </div>

          {submitted ? (
            <div style={{ background: 'rgba(34,197,94,0.1)', border: '1px solid rgba(34,197,94,0.3)', borderRadius: '20px', padding: '48px', textAlign: 'center' }}>
              <div style={{ fontSize: '48px', marginBottom: '16px' }}>✅</div>
              <h3 style={{ fontWeight: 800, fontSize: '24px', color: 'white', margin: '0 0 12px' }}>Your Request Has Been Received</h3>
              <p style={{ fontSize: '16px', color: 'rgba(255,255,255,0.6)', lineHeight: 1.7, maxWidth: '480px', margin: '0 auto' }}>
                Our AI will review your business, identify missed customer opportunities, and prepare a lead-generation path you can review. We will be in touch shortly.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '20px', padding: '40px' }}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }} className="form-grid-2col">
                {[
                  { key: 'businessName', label: 'Business Name *', placeholder: 'e.g. Sunrise HVAC Services' },
                  { key: 'websiteUrl', label: 'Website URL', placeholder: 'e.g. https://yourbusiness.com' },
                ].map(f => (
                  <div key={f.key}>
                    <label style={{ ...labelStyle, color: 'rgba(255,255,255,0.7)' }}>{f.label}</label>
                    <input value={(form as Record<string, string>)[f.key]} onChange={e => setForm({ ...form, [f.key]: e.target.value })} placeholder={f.placeholder} style={inputStyle} />
                  </div>
                ))}

                <div>
                  <label style={{ ...labelStyle, color: 'rgba(255,255,255,0.7)' }}>Industry</label>
                  <select value={form.industry} onChange={e => setForm({ ...form, industry: e.target.value })} style={{ ...inputStyle, cursor: 'pointer' }}>
                    {INDUSTRIES_LIST.map(i => <option key={i} value={i}>{i}</option>)}
                  </select>
                </div>

                <div>
                  <label style={{ ...labelStyle, color: 'rgba(255,255,255,0.7)' }}>City / Service Area</label>
                  <input value={form.city} onChange={e => setForm({ ...form, city: e.target.value })} placeholder="e.g. Sacramento, CA" style={inputStyle} />
                </div>

                {[
                  { key: 'bestCustomer', label: 'Best Customer Type', placeholder: 'e.g. Homeowners 35-60 with older HVAC systems' },
                  { key: 'whatYouSell', label: 'What Do You Sell?', placeholder: 'e.g. HVAC installation, repair, and maintenance' },
                  { key: 'avgCustomerValue', label: 'Average Customer Value', placeholder: 'e.g. $3,500 per job' },
                  { key: 'targetGeo', label: 'Target Geography', placeholder: 'e.g. Sacramento metro, 30-mile radius' },
                ].map(f => (
                  <div key={f.key}>
                    <label style={{ ...labelStyle, color: 'rgba(255,255,255,0.7)' }}>{f.label}</label>
                    <input value={(form as Record<string, string>)[f.key]} onChange={e => setForm({ ...form, [f.key]: e.target.value })} placeholder={f.placeholder} style={inputStyle} />
                  </div>
                ))}

                <div>
                  <label style={{ ...labelStyle, color: 'rgba(255,255,255,0.7)' }}>Do You Sell Locally, Nationally, or Both?</label>
                  <select value={form.sellScope} onChange={e => setForm({ ...form, sellScope: e.target.value })} style={{ ...inputStyle, cursor: 'pointer' }}>
                    <option value="">Select...</option>
                    <option value="locally">Locally</option>
                    <option value="nationally">Nationally</option>
                    <option value="both">Both</option>
                  </select>
                </div>

                <div>
                  <label style={{ ...labelStyle, color: 'rgba(255,255,255,0.7)' }}>What Kind of Leads Do You Want?</label>
                  <input value={form.leadType} onChange={e => setForm({ ...form, leadType: e.target.value })} placeholder="e.g. Homeowners needing emergency repair" style={inputStyle} />
                </div>

                <div style={{ gridColumn: '1 / -1' }}>
                  <label style={{ ...labelStyle, color: 'rgba(255,255,255,0.7)' }}>What Kind of Customers Do You Want to Avoid?</label>
                  <input value={form.avoidCustomers} onChange={e => setForm({ ...form, avoidCustomers: e.target.value })} placeholder="e.g. Renters, very low-budget jobs under $500" style={inputStyle} />
                </div>

                <div>
                  <label style={{ ...labelStyle, color: 'rgba(255,255,255,0.7)' }}>How Many AI Agents Should We Run?</label>
                  <select value={form.agentCount} onChange={e => setForm({ ...form, agentCount: e.target.value })} style={{ ...inputStyle, cursor: 'pointer' }}>
                    {['1', '2', '3', '4', '5'].map(n => <option key={n} value={n}>{n} Agent{n !== '1' ? 's' : ''}</option>)}
                  </select>
                </div>

                <div>
                  <label style={{ ...labelStyle, color: 'rgba(255,255,255,0.7)' }}>Email Address *</label>
                  <input type="email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} placeholder="you@yourbusiness.com" style={inputStyle} />
                </div>

                <div>
                  <label style={{ ...labelStyle, color: 'rgba(255,255,255,0.7)' }}>Phone Number</label>
                  <input type="tel" value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} placeholder="(555) 000-0000" style={inputStyle} />
                </div>
              </div>

              <div style={{ marginTop: '28px', textAlign: 'center' }}>
                <button type="submit" style={{ padding: '18px 52px', borderRadius: '14px', background: 'linear-gradient(135deg, #F97316, #ea580c)', border: 'none', cursor: 'pointer', fontWeight: 700, fontSize: '18px', color: 'white', boxShadow: '0 8px 32px rgba(249,115,22,0.5)', display: 'inline-flex', alignItems: 'center', gap: '10px' }}>
                  Launch My Free Lead Scan <ArrowRight size={20} />
                </button>
                <p style={{ fontSize: '13px', color: 'rgba(255,255,255,0.3)', marginTop: '12px' }}>No credit card required · Free scan · Results reviewed by our team</p>
              </div>
            </form>
          )}
        </div>
      </section>

      {/* ── SECTION 7: 5 STAGES OF AI SALES ──────────────────────────────────── */}
      <section style={{ background: '#ffffff', padding: '100px 24px' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '64px' }}>
            <SectionLabel text="The Sales Framework" />
            <h2 style={{ fontWeight: 800, fontSize: 'clamp(30px, 4vw, 52px)', color: '#111827', margin: '0 0 16px', letterSpacing: '-0.025em', lineHeight: 1.1 }}>
              Built Around the 5 Stages of<br />
              <span style={{ fontStyle: 'italic', color: '#F97316' }}>Modern AI Sales</span>
            </h2>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: '16px' }} className="stages-grid-5col">
            {SALES_STAGES.map((stage, i) => (
              <div key={i} style={{ background: '#f9fafb', border: '1px solid #e5e7eb', borderRadius: '18px', padding: '28px 22px', textAlign: 'center', position: 'relative', overflow: 'hidden' }}>
                <div style={{ position: 'absolute', top: '8px', right: '12px', fontWeight: 900, fontSize: '56px', color: stage.color, opacity: 0.06, lineHeight: 1, fontFamily: 'monospace' }}>{stage.num}</div>
                <div style={{ width: '48px', height: '48px', background: `${stage.color}15`, border: `1px solid ${stage.color}30`, borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 16px' }}>
                  {stage.icon}
                </div>
                <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '10px', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: stage.color, marginBottom: '6px' }}>Stage {stage.num}</div>
                <h3 style={{ fontWeight: 800, fontSize: '17px', color: '#111827', margin: '0 0 10px' }}>{stage.title}</h3>
                <p style={{ fontSize: '13px', color: '#6B7280', lineHeight: 1.6, margin: 0 }}>{stage.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SECTION 8: HUMAN IN THE LOOP ─────────────────────────────────────── */}
      <section style={{ background: '#0f1a2e', padding: '100px 24px' }}>
        <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '60px', alignItems: 'center' }} className="two-col-grid">
            <div>
              <SectionLabel text="Human-in-the-Loop" light />
              <h2 style={{ fontWeight: 800, fontSize: 'clamp(28px, 3.5vw, 46px)', color: 'white', margin: '0 0 20px', letterSpacing: '-0.025em', lineHeight: 1.1 }}>
                AI Does the Research.<br />
                <span style={{ fontStyle: 'italic', color: '#F97316' }}>Humans Build the Trust.</span>
              </h2>
              <p style={{ fontSize: '16px', color: 'rgba(255,255,255,0.6)', lineHeight: 1.75, margin: 0 }}>
                The AI agents help find, organize, qualify, and prepare leads. The business owner or sales team still controls the relationship, outreach, final message, offer, pricing, and follow-up. AI does the research. You build the trust.
              </p>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {TRUST_POINTS.map((point, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '12px', background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.07)', borderRadius: '12px', padding: '14px 18px' }}>
                  <CheckCircle size={18} color="#22C55E" style={{ flexShrink: 0 }} />
                  <span style={{ fontSize: '15px', color: 'rgba(255,255,255,0.8)', fontWeight: 500 }}>{point}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── SECTION 9: PERFECT FOR THESE BUSINESSES ──────────────────────────── */}
      <section style={{ background: '#f9fafb', padding: '100px 24px' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '64px' }}>
            <SectionLabel text="Who It's For" />
            <h2 style={{ fontWeight: 800, fontSize: 'clamp(30px, 4vw, 52px)', color: '#111827', margin: '0 0 16px', letterSpacing: '-0.025em', lineHeight: 1.1 }}>
              Perfect For<br />
              <span style={{ fontStyle: 'italic', color: '#F97316' }}>These Businesses</span>
            </h2>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '16px' }} className="industries-grid-4col">
            {INDUSTRIES.map((ind, i) => (
              <div key={i} style={{ background: 'white', border: '1px solid #e5e7eb', borderRadius: '16px', padding: '24px 20px', boxShadow: '0 2px 8px rgba(0,0,0,0.04)', transition: 'all 0.2s' }}
                onMouseEnter={e => { (e.currentTarget as HTMLElement).style.boxShadow = '0 8px 28px rgba(0,0,0,0.1)'; (e.currentTarget as HTMLElement).style.transform = 'translateY(-3px)'; }}
                onMouseLeave={e => { (e.currentTarget as HTMLElement).style.boxShadow = '0 2px 8px rgba(0,0,0,0.04)'; (e.currentTarget as HTMLElement).style.transform = 'none'; }}>
                <h3 style={{ fontWeight: 800, fontSize: '15px', color: '#111827', margin: '0 0 12px' }}>{ind.name}</h3>
                <div style={{ marginBottom: '8px' }}>
                  <div style={{ fontSize: '10px', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: '#EF4444', marginBottom: '3px' }}>Lead Problem</div>
                  <div style={{ fontSize: '13px', color: '#6B7280', lineHeight: 1.5 }}>{ind.problem}</div>
                </div>
                <div style={{ marginBottom: '8px' }}>
                  <div style={{ fontSize: '10px', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: '#3B82F6', marginBottom: '3px' }}>What AI Finds</div>
                  <div style={{ fontSize: '13px', color: '#6B7280', lineHeight: 1.5 }}>{ind.finds}</div>
                </div>
                <div>
                  <div style={{ fontSize: '10px', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: '#F97316', marginBottom: '3px' }}>Best Offer</div>
                  <div style={{ fontSize: '13px', color: '#374151', fontWeight: 600, lineHeight: 1.5 }}>{ind.offer}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SECTION 10: WHAT YOU GET ──────────────────────────────────────────── */}
      <section style={{ background: '#111827', padding: '100px 24px' }}>
        <div style={{ maxWidth: '900px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '64px' }}>
            <SectionLabel text="What You Get" light />
            <h2 style={{ fontWeight: 800, fontSize: 'clamp(30px, 4vw, 52px)', color: 'white', margin: '0 0 16px', letterSpacing: '-0.025em', lineHeight: 1.1 }}>
              Every Lead Comes With a<br />
              <span style={{ fontStyle: 'italic', color: '#F97316' }}>Sales Angle</span>
            </h2>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '14px' }} className="deliverables-grid-3col">
            {DELIVERABLES.map((item, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '12px', background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.07)', borderRadius: '12px', padding: '14px 16px' }}>
                <div style={{ width: '28px', height: '28px', background: 'rgba(249,115,22,0.15)', border: '1px solid rgba(249,115,22,0.3)', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <CheckCircle size={14} color="#F97316" />
                </div>
                <span style={{ fontSize: '14px', color: 'rgba(255,255,255,0.75)', fontWeight: 500 }}>{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SECTION 11: COMPARISON ────────────────────────────────────────────── */}
      <section style={{ background: '#ffffff', padding: '100px 24px' }}>
        <div style={{ maxWidth: '900px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '64px' }}>
            <SectionLabel text="Why AI Agents Win" />
            <h2 style={{ fontWeight: 800, fontSize: 'clamp(30px, 4vw, 52px)', color: '#111827', margin: '0 0 16px', letterSpacing: '-0.025em', lineHeight: 1.1 }}>
              Old Lead Lists vs.<br />
              <span style={{ fontStyle: 'italic', color: '#F97316' }}>AI Lead Agents</span>
            </h2>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0', borderRadius: '20px', overflow: 'hidden', border: '1px solid #e5e7eb' }}>
            <div style={{ background: '#f3f4f6', padding: '20px 32px', borderBottom: '1px solid #e5e7eb', borderRight: '1px solid #e5e7eb' }}>
              <div style={{ fontWeight: 700, fontSize: '14px', color: '#9CA3AF', letterSpacing: '0.06em', textTransform: 'uppercase' }}>Old Lead Lists</div>
            </div>
            <div style={{ background: '#111827', padding: '20px 32px', borderBottom: '1px solid rgba(255,255,255,0.08)' }}>
              <div style={{ fontWeight: 700, fontSize: '14px', color: '#F97316', letterSpacing: '0.06em', textTransform: 'uppercase' }}>AI Lead Agents</div>
            </div>
            {[
              ['Generic', 'Targeted to your exact ICP'],
              ['Unqualified', 'Ranked by fit and urgency'],
              ['No context', 'Includes pain triggers and buying signals'],
              ['Hard to prioritize', 'Shows why each lead matters'],
              ['Same message to everyone', 'Generates personalized message angles'],
              ['Requires hours of manual research', 'Prepares complete sales follow-up automatically'],
            ].map(([bad, good], i) => (
              <React.Fragment key={i}>
                <div key={`b${i}`} style={{ background: 'white', padding: '18px 32px', borderBottom: '1px solid #e5e7eb', borderRight: '1px solid #e5e7eb', display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <span style={{ color: '#EF4444', fontSize: '16px', flexShrink: 0 }}>✗</span>
                  <span style={{ fontSize: '15px', color: '#6B7280' }}>{bad}</span>
                </div>
                <div key={`g${i}`} style={{ background: i % 2 === 0 ? '#0f1a2e' : '#111827', padding: '18px 32px', borderBottom: '1px solid rgba(255,255,255,0.05)', display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <span style={{ color: '#22C55E', fontSize: '16px', flexShrink: 0 }}>✓</span>
                  <span style={{ fontSize: '15px', color: 'rgba(255,255,255,0.8)' }}>{good}</span>
                </div>
              </React.Fragment>
            ))}
          </div>
        </div>
      </section>

      {/* ── SECTION 12: FINAL CTA ─────────────────────────────────────────────── */}
      <section style={{ background: 'linear-gradient(135deg, #0f1a2e 0%, #1a0a05 100%)', padding: '100px 24px', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', width: '700px', height: '400px', background: 'radial-gradient(ellipse, rgba(249,115,22,0.12) 0%, transparent 70%)', pointerEvents: 'none' }} />
        <div style={{ maxWidth: '680px', margin: '0 auto', textAlign: 'center', position: 'relative', zIndex: 1 }}>
          <SectionLabel text="Get Started" light />
          <h2 style={{ fontWeight: 800, fontSize: 'clamp(30px, 4.5vw, 56px)', color: 'white', margin: '0 0 20px', letterSpacing: '-0.025em', lineHeight: 1.1 }}>
            Want the AI to Find Your<br />
            <span style={{ fontStyle: 'italic', color: '#F97316' }}>Next Customers?</span>
          </h2>
          <p style={{ fontSize: '18px', color: 'rgba(255,255,255,0.6)', margin: '0 0 44px', lineHeight: 1.7 }}>
            Start with a free scan. We will review your website, identify your best customer targets, and show you how AI agents could build a better lead-generation path for your business.
          </p>
          <div style={{ display: 'flex', gap: '14px', justifyContent: 'center', flexWrap: 'wrap', marginBottom: '24px' }}>
            <a href="#lead-scan-form">
              <button style={{ padding: '18px 44px', borderRadius: '14px', background: 'linear-gradient(135deg, #F97316, #ea580c)', border: 'none', cursor: 'pointer', fontWeight: 700, fontSize: '18px', color: 'white', boxShadow: '0 8px 32px rgba(249,115,22,0.5)', display: 'flex', alignItems: 'center', gap: '10px' }}>
                Start My Free Lead Scan <ArrowRight size={20} />
              </button>
            </a>
            <Link href="/request">
              <button style={{ padding: '18px 44px', borderRadius: '14px', background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.2)', cursor: 'pointer', fontWeight: 600, fontSize: '18px', color: 'white', display: 'flex', alignItems: 'center', gap: '10px' }}>
                <Phone size={18} /> Talk to Our Team
              </button>
            </Link>
          </div>
          <p style={{ fontSize: '13px', color: 'rgba(255,255,255,0.3)', letterSpacing: '0.04em' }}>No credit card required · Free scan · Results in 60 seconds</p>
        </div>
      </section>
      <ScottAgent />

      <style>{`
        @keyframes pulse {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.4; transform: scale(0.8); }
        }
        @media (max-width: 1000px) {
          .command-center-grid { grid-template-columns: 1fr !important; }
          .agents-grid-3col { grid-template-columns: 1fr 1fr !important; }
          .stages-grid-5col { grid-template-columns: repeat(3, 1fr) !important; }
          .industries-grid-4col { grid-template-columns: repeat(2, 1fr) !important; }
          .deliverables-grid-3col { grid-template-columns: 1fr 1fr !important; }
          .two-col-grid { grid-template-columns: 1fr !important; }
          .form-grid-2col { grid-template-columns: 1fr !important; }
        }
        @media (max-width: 640px) {
          .stat-row-hero { grid-template-columns: repeat(2, 1fr) !important; }
          .agents-grid-3col { grid-template-columns: 1fr !important; }
          .stages-grid-5col { grid-template-columns: 1fr 1fr !important; }
          .industries-grid-4col { grid-template-columns: 1fr !important; }
          .deliverables-grid-3col { grid-template-columns: 1fr !important; }
          .search-grid-3col { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  );
}
