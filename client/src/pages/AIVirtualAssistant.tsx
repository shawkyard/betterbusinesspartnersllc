import { useState, useEffect } from 'react';
import { Link } from 'wouter';
import { ArrowRight, CheckCircle, ChevronDown, ChevronUp, Phone } from 'lucide-react';
// ─── Brand Tokens ─────────────────────────────────────────────────────────────
const B = {
  font: "'Plus Jakarta Sans', sans-serif",
  orange: '#F97316',
  orangeDark: '#ea580c',
  gold: '#D4A017',
  navy: '#111827',
  dark: '#1f2937',
  darkest: '#0f172a',
  light: '#f9fafb',
  white: '#ffffff',
  textDark: '#111827',
  textMuted: '#6b7280',
};

const sectionPad = (bg: string): React.CSSProperties => ({
  background: bg,
  padding: '80px 24px',
});

const inner: React.CSSProperties = {
  maxWidth: '1200px',
  margin: '0 auto',
};

function SectionLabel({ text }: { text: string }) {
  return (
    <div style={{
      display: 'inline-flex', alignItems: 'center', gap: '8px',
      background: 'rgba(249,115,22,0.08)', border: '1px solid rgba(249,115,22,0.2)',
      borderRadius: '100px', padding: '6px 16px', marginBottom: '20px',
    }}>
      <span style={{ width: '6px', height: '6px', background: B.orange, borderRadius: '50%' }} />
      <span style={{ fontFamily: B.font, fontWeight: 700, fontSize: '12px', color: B.orange, letterSpacing: '0.08em', textTransform: 'uppercase' }}>{text}</span>
    </div>
  );
}

function SectionH2({ children, light = false }: { children: React.ReactNode; light?: boolean }) {
  return (
    <h2 style={{ fontFamily: B.font, fontWeight: 800, fontSize: 'clamp(28px,4vw,44px)', color: light ? 'white' : B.textDark, lineHeight: 1.1, letterSpacing: '-0.025em', margin: '0 0 16px' }}>
      {children}
    </h2>
  );
}

// ─── Main Component ───────────────────────────────────────────────────────────
export default function AIVirtualAssistant() {
  useEffect(() => {
    document.title = 'AI Virtual Assistant for Small Businesses | Better Business Partners LLC';
    let meta = document.querySelector('meta[name="description"]');
    if (!meta) {
      meta = document.createElement('meta');
      meta.setAttribute('name', 'description');
      document.head.appendChild(meta);
    }
    meta.setAttribute('content', 'Build an AI Virtual Assistant that answers customer questions, captures leads, qualifies inquiries, prepares follow-up, and saves time for your business.');
  }, []);

  const [faqOpen, setFaqOpen] = useState<number | null>(null);

  const FUNCTIONS = [
    { icon: '💬', title: 'Answer Common Questions', desc: 'Respond to approved questions about your services, hours, locations, process, FAQs, and next steps.' },
    { icon: '📋', title: 'Capture Leads', desc: 'Collect name, email, phone, location, service need, timeline, urgency, and other details your business needs.' },
    { icon: '🎯', title: 'Qualify Inquiries', desc: 'Ask smart questions to understand whether the visitor fits your service area, offer, budget, timeline, or project type.' },
    { icon: '🔀', title: 'Route Requests', desc: 'Separate sales leads, support questions, appointment requests, vendor messages, and general inquiries.' },
    { icon: '📝', title: 'Prepare Follow-Up', desc: 'Create owner-ready summaries, suggested replies, call notes, and next-step recommendations.' },
    { icon: '💼', title: 'Support Sales Conversations', desc: "Identify the visitor's pain, likely need, value driver, and best offer or Revenue Page to send." },
    { icon: '🌙', title: 'Assist After Hours', desc: 'Help collect information and answer basic questions when your team is not available.' },
    { icon: '⏱️', title: 'Save Owner Time', desc: 'Reduce repeated manual work so owners and staff can focus on higher-value conversations.' },
  ];

  const STEPS = [
    { num: '01', title: 'Visitor Asks a Question', desc: 'A visitor lands on your website, Revenue Page, or landing page and starts a conversation.' },
    { num: '02', title: 'Assistant Answers Approved Questions', desc: 'The assistant uses approved business information to respond clearly and safely.' },
    { num: '03', title: 'Assistant Collects Lead Details', desc: 'It asks for the information your business needs to follow up properly.' },
    { num: '04', title: 'Assistant Qualifies the Inquiry', desc: 'It determines service fit, location fit, urgency, timeline, and next-step priority.' },
    { num: '05', title: 'Assistant Summarizes the Conversation', desc: 'You receive a clean summary of what the customer needs and what should happen next.' },
    { num: '06', title: 'You or Your Team Follow Up', desc: 'Human judgment stays in control while the assistant handles the repetitive front-end work.' },
  ];

  const BUSINESS_TYPES = [
    { icon: '🔨', type: 'Contractors', problem: 'Too many incomplete quote requests.', helps: 'Collects project type, location, urgency, photos if available, timeline, and contact information.', value: 'Better information before the owner calls back.' },
    { icon: '🏠', type: 'Home Service Businesses', problem: 'Calls and messages come in at all hours.', helps: 'Captures service type, location, urgency, and contact info after hours.', value: 'No more missed leads when the team is unavailable.' },
    { icon: '🏥', type: 'Healthcare Clinics', problem: 'Repeated questions about services, insurance, and availability.', helps: 'Answers approved FAQs and routes appointment requests.', value: 'Less phone traffic for staff, faster patient responses.' },
    { icon: '💆', type: 'Med Spas', problem: 'Visitors ask about treatments, pricing, and availability.', helps: 'Qualifies treatment interest, captures contact info, and routes to booking.', value: 'More qualified consultations with less manual effort.' },
    { icon: '🏡', type: 'Mortgage Brokers', problem: 'Leads often do not include enough qualifying information.', helps: 'Asks about loan type, credit range, timeline, and purchase price.', value: 'Better-qualified leads before the first call.' },
    { icon: '🏘️', type: 'Real Estate Agents', problem: 'Buyers and sellers have many questions before they commit.', helps: 'Qualifies buyer readiness, seller timeline, and location preference.', value: 'More focused conversations with serious prospects.' },
    { icon: '🔧', type: 'Local Service Companies', problem: 'High volume of repetitive questions about service areas and pricing.', helps: 'Answers common questions and captures service requests.', value: 'Fewer interruptions for the owner and team.' },
    { icon: '🍽️', type: 'Restaurants & Hospitality', problem: 'Guests ask about reservations, menus, events, and availability.', helps: 'Answers approved questions and routes reservation requests.', value: 'Better guest experience without extra staff time.' },
    { icon: '📊', type: 'B2B Service Providers', problem: 'Prospects need to understand fit before they will schedule a call.', helps: 'Qualifies company size, need, timeline, and decision-making process.', value: 'More qualified sales conversations.' },
    { icon: '🎯', type: 'Agencies & Consultants', problem: 'Prospects ask many questions before committing to a discovery call.', helps: 'Answers service questions, qualifies budget and timeline, and captures contact info.', value: 'Better pre-qualified leads for the sales team.' },
    { icon: '💻', type: 'SaaS Companies', problem: 'Trial users and prospects need quick answers about features and pricing.', helps: 'Answers product questions, qualifies use case, and routes to the right resource.', value: 'Faster time-to-value for prospects and users.' },
    { icon: '🚚', type: 'Distributors & Dealers', problem: 'Buyers ask about inventory, pricing, lead times, and availability.', helps: 'Answers approved product questions and captures inquiry details.', value: 'Faster response to buyer inquiries without extra staff.' },
  ];

  const ASSISTANT_TYPES = [
    { icon: '🌐', title: 'Website Lead Assistant', desc: 'Answers visitor questions, captures leads, qualifies inquiries, and helps people take the next step.' },
    { icon: '💰', title: 'Sales Assistant', desc: 'Prepares follow-up messages, summarizes prospect needs, identifies value drivers, and recommends next actions.' },
    { icon: '🎧', title: 'Customer Support Assistant', desc: 'Answers approved FAQs, routes support questions, and reduces repeated customer-service work.' },
    { icon: '📅', title: 'Appointment / Intake Assistant', desc: 'Collects details before calls, appointments, quotes, consultations, or service requests.' },
    { icon: '📄', title: 'Revenue Page Assistant', desc: 'Supports specific customer audiences on Revenue Pages and helps qualify those visitors.' },
    { icon: '⚡', title: 'Owner Productivity Assistant', desc: 'Helps organize ideas, draft responses, summarize notes, and support day-to-day business tasks.' },
  ];

  const DELIVERABLES = [
    'AI Virtual Assistant strategy',
    'Approved business knowledge structure',
    'FAQ setup',
    'Lead capture flow',
    'Qualification questions',
    'Conversation paths',
    'Escalation rules',
    'Owner summary format',
    'Follow-up message templates',
    'Testing and refinement',
    'Website-ready assistant plan',
    'Improvement roadmap',
  ];

  const TRUST_POINTS = [
    'The assistant does not pretend to be human',
    'It uses approved business information',
    'It escalates when unsure',
    'It does not make unsupported guarantees',
    'It does not provide legal, medical, or financial advice unless properly reviewed and authorized',
    'It does not access private systems without permission',
    'Important outputs should be reviewed by a human',
    'The business owner stays in control',
  ];

  const FAQS = [
    { q: 'Is this just a chatbot?', a: 'No. A basic chatbot usually answers simple questions. An AI Virtual Assistant can be designed to capture leads, qualify inquiries, summarize customer needs, prepare follow-up, and support real business workflows.' },
    { q: 'Can it replace a real assistant?', a: 'It can reduce repetitive work, but it should not replace human judgment. The best use is to support the owner or team by handling repeatable tasks and escalating important issues.' },
    { q: 'Can it answer customer questions?', a: 'Yes, when those answers are based on approved business information.' },
    { q: 'Can it help me get more leads?', a: 'Yes. It can improve website conversion by engaging visitors, asking qualifying questions, capturing contact details, and recommending next steps.' },
    { q: 'Can it connect to my CRM or tools?', a: 'In many cases, yes. Integrations depend on the tools, permissions, APIs, and setup requirements. Specialized integrations may require a separate quote.' },
    { q: 'Can I review what it says?', a: 'Yes. We recommend testing, review, and clear guardrails before relying on any customer-facing AI workflow.' },
    { q: 'Can it work with Revenue Pages?', a: 'Yes. The assistant can be added to Revenue Pages so visitors from specific audiences get more relevant questions and next steps.' },
    { q: 'Is this for non-technical business owners?', a: 'Yes. Better Business Partners makes AI assistants practical and understandable for normal business owners — no technical background required.' },
  ];

  return (
    <div className="bbp-page-frame" style={{ background: B.white, minHeight: '100vh', paddingTop: '68px' }}>
      {/* ── HERO ─────────────────────────────────────────────────────────────── */}
      <section style={{ position: 'relative', overflow: 'hidden', padding: '80px 24px 60px', background: 'linear-gradient(180deg, #0d0d1f 0%, #080810 100%)' }}>
        <div style={{ position: 'absolute', top: '-100px', left: '50%', transform: 'translateX(-50%)', width: '800px', height: '500px', background: 'radial-gradient(ellipse, rgba(249,115,22,0.12) 0%, transparent 70%)', pointerEvents: 'none' }} />
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '60px', alignItems: 'center' }} className="hero-grid">
            {/* Left: Copy */}
            <div>
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', background: 'rgba(249,115,22,0.1)', border: '1px solid rgba(249,115,22,0.25)', borderRadius: '100px', padding: '6px 14px', marginBottom: '24px' }}>
                <span style={{ width: '7px', height: '7px', background: '#22C55E', borderRadius: '50%' }} />
                <span style={{ fontFamily: B.font, fontWeight: 600, fontSize: '13px', color: B.orange }}>AI Virtual Assistant</span>
              </div>
              <h1 style={{ fontFamily: B.font, fontWeight: 800, fontSize: 'clamp(32px,4.5vw,54px)', lineHeight: 1.1, letterSpacing: '-0.03em', color: 'white', margin: '0 0 20px' }}>
                Give Your Business an AI Assistant That{' '}
                <span style={{ background: 'linear-gradient(135deg, #F97316, #fb923c)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
                  Answers, Captures, and Follows Up
                </span>
              </h1>
              <p style={{ fontFamily: B.font, fontSize: '17px', color: 'rgba(255,255,255,0.65)', lineHeight: 1.7, margin: '0 0 32px', maxWidth: '500px' }}>
                Your AI Virtual Assistant can help answer customer questions, capture leads, qualify inquiries, prepare follow-up notes, and route requests — so your business can respond faster and save time without hiring another full-time person.
              </p>
              <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', marginBottom: '20px' }}>
                <Link href="/request">
                  <button style={{ padding: '14px 28px', borderRadius: '12px', background: `linear-gradient(135deg, ${B.orange}, ${B.orangeDark})`, border: 'none', cursor: 'pointer', fontFamily: B.font, fontWeight: 700, fontSize: '15px', color: 'white', boxShadow: '0 6px 25px rgba(249,115,22,0.45)', display: 'flex', alignItems: 'center', gap: '8px' }}>
                    Build My AI Assistant <ArrowRight size={16} />
                  </button>
                </Link>
                <button
                  onClick={() => document.getElementById('how-it-works')?.scrollIntoView({ behavior: 'smooth' })}
                  style={{ padding: '14px 28px', borderRadius: '12px', background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.15)', cursor: 'pointer', fontFamily: B.font, fontWeight: 600, fontSize: '15px', color: 'white' }}>
                  See How It Works
                </button>
              </div>
              <p style={{ fontFamily: B.font, fontSize: '13px', color: 'rgba(255,255,255,0.45)', margin: 0 }}>Answer faster. Capture more leads. Save time. Stay in control.</p>
            </div>

            {/* Right: 3-Panel Dashboard Mockup */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                <div style={{ background: 'rgba(34,197,94,0.15)', border: '1px solid rgba(34,197,94,0.3)', borderRadius: '100px', padding: '6px 14px', fontFamily: B.font, fontSize: '12px', fontWeight: 700, color: '#22C55E' }}>
                  ✓ Website-ready assistant
                </div>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '10px' }}>
                {/* Visitor panel */}
                <div style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '14px', padding: '16px' }}>
                  <div style={{ fontFamily: B.font, fontWeight: 700, fontSize: '11px', color: B.orange, letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: '12px' }}>Visitor</div>
                  {[
                    { label: 'Question', val: '"Do you do emergency repairs?"' },
                    { label: 'Service', val: 'HVAC Repair' },
                    { label: 'Location', val: 'Ogden, UT' },
                    { label: 'Urgency', val: 'Same day' },
                    { label: 'Contact', val: 'Provided' },
                  ].map(r => (
                    <div key={r.label} style={{ marginBottom: '8px' }}>
                      <div style={{ fontFamily: B.font, fontSize: '9px', color: 'rgba(255,255,255,0.35)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>{r.label}</div>
                      <div style={{ fontFamily: B.font, fontSize: '11px', color: 'rgba(255,255,255,0.8)', fontWeight: 600 }}>{r.val}</div>
                    </div>
                  ))}
                </div>
                {/* Assistant panel */}
                <div style={{ background: 'rgba(249,115,22,0.08)', border: '1px solid rgba(249,115,22,0.2)', borderRadius: '14px', padding: '16px' }}>
                  <div style={{ fontFamily: B.font, fontWeight: 700, fontSize: '11px', color: B.orange, letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: '12px' }}>Assistant</div>
                  {['Answers approved questions', 'Captures lead details', 'Qualifies inquiry', 'Routes request', 'Prepares follow-up'].map(a => (
                    <div key={a} style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '8px' }}>
                      <CheckCircle size={10} color={B.orange} />
                      <span style={{ fontFamily: B.font, fontSize: '10px', color: 'rgba(255,255,255,0.75)', fontWeight: 500 }}>{a}</span>
                    </div>
                  ))}
                </div>
                {/* Owner Summary panel */}
                <div style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '14px', padding: '16px' }}>
                  <div style={{ fontFamily: B.font, fontWeight: 700, fontSize: '11px', color: '#22C55E', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: '12px' }}>Owner Summary</div>
                  {[
                    { label: 'Lead Fit', val: '⭐ High' },
                    { label: 'Need', val: 'Furnace repair' },
                    { label: 'Next Step', val: 'Call now' },
                    { label: 'Priority', val: 'Urgent' },
                  ].map(r => (
                    <div key={r.label} style={{ marginBottom: '8px' }}>
                      <div style={{ fontFamily: B.font, fontSize: '9px', color: 'rgba(255,255,255,0.35)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>{r.label}</div>
                      <div style={{ fontFamily: B.font, fontSize: '11px', color: 'rgba(255,255,255,0.85)', fontWeight: 700 }}>{r.val}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── SECTION 1: Problem ───────────────────────────────────────────────── */}
      <section style={sectionPad(B.light)}>
        <div style={inner}>
          <div style={{ textAlign: 'center', marginBottom: '48px' }}>
            <SectionLabel text="THE PROBLEM" />
            <SectionH2>Your Website Should Help While You Work</SectionH2>
            <p style={{ fontFamily: B.font, fontSize: '17px', color: B.textMuted, maxWidth: '640px', margin: '0 auto', lineHeight: 1.7 }}>
              Most business owners cannot answer every question the moment it comes in. Visitors may ask about services, pricing, availability, location, process, booking, next steps, or whether your business is the right fit. If they do not get an answer quickly, they may leave.
            </p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '24px' }}>
            {[
              { icon: '🚪', title: 'Missed Website Leads', desc: 'Visitors may leave if they cannot quickly get answers or understand what to do next.' },
              { icon: '🔁', title: 'Too Many Repetitive Questions', desc: 'Owners and teams often answer the same basic questions over and over again.' },
              { icon: '📭', title: 'Incomplete Inquiries', desc: 'Many forms and messages do not include enough information for a useful follow-up.' },
            ].map(c => (
              <div key={c.title} style={{ background: B.white, borderRadius: '16px', padding: '28px', border: '1px solid #e5e7eb', boxShadow: '0 2px 8px rgba(0,0,0,0.06)' }}>
                <div style={{ fontSize: '32px', marginBottom: '12px' }}>{c.icon}</div>
                <h3 style={{ fontFamily: B.font, fontWeight: 700, fontSize: '17px', color: B.textDark, marginBottom: '8px' }}>{c.title}</h3>
                <p style={{ fontFamily: B.font, fontSize: '14px', color: B.textMuted, lineHeight: 1.6, margin: 0 }}>{c.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SECTION 2: Functions ─────────────────────────────────────────────── */}
      <section style={sectionPad(B.white)}>
        <div style={inner}>
          <div style={{ textAlign: 'center', marginBottom: '48px' }}>
            <SectionLabel text="CAPABILITIES" />
            <SectionH2>What the AI Virtual Assistant Can Do</SectionH2>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: '20px' }}>
            {FUNCTIONS.map(f => (
              <div key={f.title} style={{ background: B.light, borderRadius: '16px', padding: '24px', border: '1px solid #e5e7eb' }}>
                <div style={{ fontSize: '28px', marginBottom: '10px' }}>{f.icon}</div>
                <h3 style={{ fontFamily: B.font, fontWeight: 700, fontSize: '15px', color: B.textDark, marginBottom: '6px' }}>{f.title}</h3>
                <p style={{ fontFamily: B.font, fontSize: '13px', color: B.textMuted, lineHeight: 1.6, margin: 0 }}>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SECTION 3: Process ───────────────────────────────────────────────── */}
      <section id="how-it-works" style={sectionPad(B.light)}>
        <div style={inner}>
          <div style={{ textAlign: 'center', marginBottom: '60px' }}>
            <SectionLabel text="HOW IT WORKS" />
            <SectionH2>How the AI Virtual Assistant Works</SectionH2>
            <p style={{ fontFamily: B.font, fontSize: '17px', color: B.textMuted, maxWidth: '540px', margin: '0 auto', lineHeight: 1.7 }}>
              A simple path from customer question to qualified inquiry.
            </p>
          </div>
          <div style={{ maxWidth: '760px', margin: '0 auto' }}>
            {STEPS.map((s, i) => (
              <div key={s.num} style={{ display: 'flex', gap: '24px', position: 'relative' }}>
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', flexShrink: 0 }}>
                  <div style={{ width: '48px', height: '48px', borderRadius: '50%', background: `linear-gradient(135deg, ${B.orange}, ${B.orangeDark})`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: B.font, fontWeight: 800, fontSize: '14px', color: 'white', boxShadow: '0 4px 16px rgba(249,115,22,0.35)' }}>{s.num}</div>
                  {i < STEPS.length - 1 && <div style={{ width: '2px', height: '40px', background: 'linear-gradient(to bottom, rgba(249,115,22,0.4), rgba(249,115,22,0.1))' }} />}
                </div>
                <div style={{ paddingBottom: i < STEPS.length - 1 ? '24px' : '0', paddingTop: '10px' }}>
                  <h3 style={{ fontFamily: B.font, fontWeight: 700, fontSize: '17px', color: B.textDark, marginBottom: '6px' }}>{s.title}</h3>
                  <p style={{ fontFamily: B.font, fontSize: '14px', color: B.textMuted, lineHeight: 1.6, margin: 0 }}>{s.desc}</p>
                </div>
              </div>
            ))}
          </div>
          <div style={{ textAlign: 'center', marginTop: '48px' }}>
            <Link href="/request">
              <button style={{ padding: '14px 32px', borderRadius: '12px', background: `linear-gradient(135deg, ${B.orange}, ${B.orangeDark})`, border: 'none', cursor: 'pointer', fontFamily: B.font, fontWeight: 700, fontSize: '15px', color: 'white', boxShadow: '0 6px 25px rgba(249,115,22,0.4)', display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
                Build My AI Assistant <ArrowRight size={16} />
              </button>
            </Link>
          </div>
        </div>
      </section>

      {/* ── SECTION 4: Example Conversation ─────────────────────────────────── */}
      <section style={sectionPad(B.darkest)}>
        <div style={inner}>
          <div style={{ textAlign: 'center', marginBottom: '48px' }}>
            <SectionLabel text="LIVE EXAMPLE" />
            <SectionH2 light>Example: How It Handles a New Lead</SectionH2>
            <p style={{ fontFamily: B.font, fontSize: '17px', color: 'rgba(255,255,255,0.55)', maxWidth: '540px', margin: '0 auto', lineHeight: 1.7 }}>
              The assistant turns a vague website question into a useful lead summary.
            </p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '40px', alignItems: 'start' }}>
            {/* Conversation */}
            <div style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '20px', padding: '28px' }}>
              <div style={{ fontFamily: B.font, fontWeight: 700, fontSize: '12px', color: B.orange, letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: '20px' }}>Conversation</div>
              {[
                { role: 'visitor', msg: 'Do you help with emergency HVAC repairs near me?' },
                { role: 'assistant', msg: 'Yes, I can help check whether this is a fit. What city are you in, and what issue are you having?' },
                { role: 'visitor', msg: "I'm in Ogden. My furnace stopped working." },
                { role: 'assistant', msg: 'Thanks. Is this for a home or business, and do you need help today?' },
                { role: 'visitor', msg: 'Home. Today if possible.' },
              ].map((m, i) => (
                <div key={i} style={{ display: 'flex', justifyContent: m.role === 'visitor' ? 'flex-end' : 'flex-start', marginBottom: '12px' }}>
                  <div style={{ maxWidth: '80%', background: m.role === 'visitor' ? 'rgba(249,115,22,0.15)' : 'rgba(255,255,255,0.07)', border: `1px solid ${m.role === 'visitor' ? 'rgba(249,115,22,0.25)' : 'rgba(255,255,255,0.1)'}`, borderRadius: m.role === 'visitor' ? '16px 16px 4px 16px' : '16px 16px 16px 4px', padding: '10px 14px' }}>
                    <div style={{ fontFamily: B.font, fontSize: '10px', color: m.role === 'visitor' ? B.orange : 'rgba(255,255,255,0.4)', fontWeight: 700, marginBottom: '4px', textTransform: 'uppercase', letterSpacing: '0.06em' }}>{m.role === 'visitor' ? 'Visitor' : 'AI Assistant'}</div>
                    <div style={{ fontFamily: B.font, fontSize: '13px', color: 'rgba(255,255,255,0.85)', lineHeight: 1.5 }}>{m.msg}</div>
                  </div>
                </div>
              ))}
            </div>
            {/* Lead Summary */}
            <div style={{ background: 'rgba(34,197,94,0.06)', border: '1px solid rgba(34,197,94,0.2)', borderRadius: '20px', padding: '28px' }}>
              <div style={{ fontFamily: B.font, fontWeight: 700, fontSize: '12px', color: '#22C55E', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: '20px' }}>✓ Lead Summary</div>
              {[
                { label: 'Service need', val: 'Furnace repair' },
                { label: 'Location', val: 'Ogden' },
                { label: 'Urgency', val: 'Same day' },
                { label: 'Customer type', val: 'Homeowner' },
                { label: 'Fit', val: '⭐ High' },
                { label: 'Recommended action', val: 'Call immediately' },
              ].map(r => (
                <div key={r.label} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px 0', borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
                  <span style={{ fontFamily: B.font, fontSize: '13px', color: 'rgba(255,255,255,0.5)' }}>{r.label}</span>
                  <span style={{ fontFamily: B.font, fontSize: '13px', fontWeight: 700, color: 'rgba(255,255,255,0.9)' }}>{r.val}</span>
                </div>
              ))}
              <div style={{ marginTop: '16px', background: 'rgba(255,255,255,0.05)', borderRadius: '10px', padding: '12px 14px' }}>
                <div style={{ fontFamily: B.font, fontSize: '11px', color: 'rgba(255,255,255,0.4)', marginBottom: '4px' }}>Suggested reply</div>
                <div style={{ fontFamily: B.font, fontSize: '13px', color: 'rgba(255,255,255,0.8)', lineHeight: 1.5, fontStyle: 'italic' }}>"Thanks for reaching out. We may be able to help today. What is the best phone number for a quick call?"</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── SECTION 5: Built Around Your Business ───────────────────────────── */}
      <section style={sectionPad(B.white)}>
        <div style={inner}>
          <div style={{ textAlign: 'center', marginBottom: '48px' }}>
            <SectionLabel text="CUSTOM SETUP" />
            <SectionH2>Built Around Your Business, Not Generic Answers</SectionH2>
            <p style={{ fontFamily: B.font, fontSize: '17px', color: B.textMuted, maxWidth: '640px', margin: '0 auto', lineHeight: 1.7 }}>
              A useful assistant should not make random promises or answer questions it does not understand. Better Business Partners helps organize your approved business information so the assistant knows what it can say, what it should avoid, and when it should escalate to a human.
            </p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: '20px' }}>
            {[
              { icon: '📚', title: 'Approved Business Information', desc: 'Services, locations, FAQs, process, contact details, offers, and basic business rules.' },
              { icon: '🗺️', title: 'Conversation Paths', desc: 'Guided flows for leads, support questions, appointments, service fit, pricing questions, and follow-up.' },
              { icon: '🚨', title: 'Escalation Rules', desc: 'Clear instructions for when the assistant should stop and send the visitor to a human.' },
              { icon: '📊', title: 'Lead Summary Format', desc: 'Structured summaries that help you quickly understand what the visitor needs.' },
            ].map(c => (
              <div key={c.title} style={{ background: B.light, borderRadius: '16px', padding: '28px', border: '1px solid #e5e7eb' }}>
                <div style={{ fontSize: '28px', marginBottom: '12px' }}>{c.icon}</div>
                <h3 style={{ fontFamily: B.font, fontWeight: 700, fontSize: '16px', color: B.textDark, marginBottom: '8px' }}>{c.title}</h3>
                <p style={{ fontFamily: B.font, fontSize: '14px', color: B.textMuted, lineHeight: 1.6, margin: 0 }}>{c.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SECTION 6: Use Cases ─────────────────────────────────────────────── */}
      <section style={sectionPad(B.light)}>
        <div style={inner}>
          <div style={{ textAlign: 'center', marginBottom: '48px' }}>
            <SectionLabel text="USE CASES" />
            <SectionH2>Where You Can Use Your AI Virtual Assistant</SectionH2>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '20px' }}>
            {[
              { icon: '🌐', title: 'Website Assistant', desc: 'Add the assistant to your main website to answer questions and capture leads.' },
              { icon: '📄', title: 'Revenue Page Assistant', desc: 'Use the assistant on customer-specific Revenue Pages to qualify that exact audience.' },
              { icon: '🎯', title: 'Lead Qualification Assistant', desc: 'Ask the right questions before the owner or sales team follows up.' },
              { icon: '🎧', title: 'Customer Support Assistant', desc: 'Answer approved FAQs and route support requests.' },
              { icon: '📩', title: 'Sales Follow-Up Assistant', desc: 'Draft replies, summarize needs, and suggest next steps.' },
              { icon: '🗂️', title: 'Internal Admin Assistant', desc: 'Help organize notes, tasks, checklists, and repeated business information.' },
            ].map(c => (
              <div key={c.title} style={{ background: B.white, borderRadius: '16px', padding: '24px', border: '1px solid #e5e7eb', boxShadow: '0 2px 8px rgba(0,0,0,0.04)' }}>
                <div style={{ fontSize: '28px', marginBottom: '10px' }}>{c.icon}</div>
                <h3 style={{ fontFamily: B.font, fontWeight: 700, fontSize: '15px', color: B.textDark, marginBottom: '6px' }}>{c.title}</h3>
                <p style={{ fontFamily: B.font, fontSize: '13px', color: B.textMuted, lineHeight: 1.6, margin: 0 }}>{c.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SECTION 7: Comparison Table ──────────────────────────────────────── */}
      <section style={sectionPad(B.white)}>
        <div style={inner}>
          <div style={{ textAlign: 'center', marginBottom: '48px' }}>
            <SectionLabel text="COMPARISON" />
            <SectionH2>AI Virtual Assistant vs. Basic Chatbot</SectionH2>
          </div>
          <div style={{ maxWidth: '860px', margin: '0 auto', borderRadius: '20px', overflow: 'hidden', border: '1px solid #e5e7eb', boxShadow: '0 4px 24px rgba(0,0,0,0.08)' }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', background: B.navy }}>
              <div style={{ padding: '16px 20px', fontFamily: B.font, fontWeight: 700, fontSize: '13px', color: 'rgba(255,255,255,0.5)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>Feature</div>
              <div style={{ padding: '16px 20px', fontFamily: B.font, fontWeight: 700, fontSize: '13px', color: 'rgba(255,255,255,0.5)', textTransform: 'uppercase', letterSpacing: '0.06em', borderLeft: '1px solid rgba(255,255,255,0.1)' }}>Basic Chatbot</div>
              <div style={{ padding: '16px 20px', fontFamily: B.font, fontWeight: 700, fontSize: '13px', color: B.orange, textTransform: 'uppercase', letterSpacing: '0.06em', borderLeft: '1px solid rgba(255,255,255,0.1)' }}>BBP AI Assistant</div>
            </div>
            {[
              ['Business knowledge', 'Generic answers', 'Trained on your business'],
              ['Lead capture', 'Limited', 'Full lead capture flow'],
              ['Inquiry qualification', 'Rarely', 'Yes — fit, urgency, timeline'],
              ['Request routing', 'Basic', 'Sales, support, appointments'],
              ['Owner summaries', 'No', 'Yes — owner-ready format'],
              ['Revenue Page support', 'No', 'Yes — audience-specific'],
              ['Follow-up preparation', 'No', 'Yes — suggested replies'],
              ['Business outcomes', 'Disconnected', 'Designed for leads & time savings'],
            ].map(([feat, basic, bbp], i) => (
              <div key={feat} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', background: i % 2 === 0 ? B.white : B.light }}>
                <div style={{ padding: '14px 20px', fontFamily: B.font, fontSize: '14px', color: B.textDark, fontWeight: 600 }}>{feat}</div>
                <div style={{ padding: '14px 20px', fontFamily: B.font, fontSize: '14px', color: '#ef4444', borderLeft: '1px solid #e5e7eb', display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <span style={{ fontSize: '12px' }}>✗</span> {basic}
                </div>
                <div style={{ padding: '14px 20px', fontFamily: B.font, fontSize: '14px', color: '#16a34a', fontWeight: 600, borderLeft: '1px solid #e5e7eb', display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <CheckCircle size={13} color="#16a34a" /> {bbp}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SECTION 8: Assistant Types ───────────────────────────────────────── */}
      <section style={sectionPad(B.light)}>
        <div style={inner}>
          <div style={{ textAlign: 'center', marginBottom: '48px' }}>
            <SectionLabel text="ASSISTANT TYPES" />
            <SectionH2>Types of AI Assistants We Can Build</SectionH2>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '20px' }}>
            {ASSISTANT_TYPES.map(a => (
              <div key={a.title} style={{ background: B.white, borderRadius: '16px', padding: '24px', border: '1px solid #e5e7eb', boxShadow: '0 2px 8px rgba(0,0,0,0.04)' }}>
                <div style={{ fontSize: '28px', marginBottom: '10px' }}>{a.icon}</div>
                <h3 style={{ fontFamily: B.font, fontWeight: 700, fontSize: '15px', color: B.textDark, marginBottom: '6px' }}>{a.title}</h3>
                <p style={{ fontFamily: B.font, fontSize: '13px', color: B.textMuted, lineHeight: 1.6, margin: 0 }}>{a.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SECTION 9: Business Types ────────────────────────────────────────── */}
      <section style={sectionPad(B.white)}>
        <div style={inner}>
          <div style={{ textAlign: 'center', marginBottom: '48px' }}>
            <SectionLabel text="WHO IT'S FOR" />
            <SectionH2>Perfect For These Businesses</SectionH2>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '20px' }}>
            {BUSINESS_TYPES.map(b => (
              <div key={b.type} style={{ background: B.light, borderRadius: '16px', padding: '24px', border: '1px solid #e5e7eb' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '12px' }}>
                  <span style={{ fontSize: '24px' }}>{b.icon}</span>
                  <h3 style={{ fontFamily: B.font, fontWeight: 700, fontSize: '15px', color: B.textDark, margin: 0 }}>{b.type}</h3>
                </div>
                <div style={{ marginBottom: '8px' }}>
                  <div style={{ fontFamily: B.font, fontSize: '11px', color: B.orange, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '3px' }}>Problem</div>
                  <div style={{ fontFamily: B.font, fontSize: '13px', color: B.textMuted }}>{b.problem}</div>
                </div>
                <div style={{ marginBottom: '8px' }}>
                  <div style={{ fontFamily: B.font, fontSize: '11px', color: '#6366f1', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '3px' }}>Assistant Helps</div>
                  <div style={{ fontFamily: B.font, fontSize: '13px', color: B.textMuted }}>{b.helps}</div>
                </div>
                <div>
                  <div style={{ fontFamily: B.font, fontSize: '11px', color: '#16a34a', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '3px' }}>Business Value</div>
                  <div style={{ fontFamily: B.font, fontSize: '13px', color: B.textDark, fontWeight: 600 }}>{b.value}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SECTION 10: Deliverables ─────────────────────────────────────────── */}
      <section style={sectionPad(B.light)}>
        <div style={inner}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '60px', alignItems: 'center' }}>
            <div>
              <SectionLabel text="DELIVERABLES" />
              <SectionH2>What You Get</SectionH2>
              <p style={{ fontFamily: B.font, fontSize: '16px', color: B.textMuted, lineHeight: 1.7, margin: '0 0 32px' }}>
                Everything you need to launch a practical, business-ready AI Virtual Assistant.
              </p>
              <Link href="/request">
                <button style={{ padding: '14px 28px', borderRadius: '12px', background: `linear-gradient(135deg, ${B.orange}, ${B.orangeDark})`, border: 'none', cursor: 'pointer', fontFamily: B.font, fontWeight: 700, fontSize: '15px', color: 'white', boxShadow: '0 6px 25px rgba(249,115,22,0.4)', display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
                  Build My AI Assistant <ArrowRight size={16} />
                </button>
              </Link>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
              {DELIVERABLES.map(d => (
                <div key={d} style={{ display: 'flex', alignItems: 'center', gap: '10px', background: B.white, borderRadius: '10px', padding: '12px 14px', border: '1px solid #e5e7eb' }}>
                  <CheckCircle size={14} color={B.orange} style={{ flexShrink: 0 }} />
                  <span style={{ fontFamily: B.font, fontSize: '13px', color: B.textDark, fontWeight: 600 }}>{d}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── SECTION 11: Why This Makes Business Sense ───────────────────────── */}
      <section style={sectionPad(B.darkest)}>
        <div style={inner}>
          <div style={{ textAlign: 'center', marginBottom: '48px' }}>
            <SectionLabel text="BUSINESS VALUE" />
            <SectionH2 light>Why This Makes Business Sense</SectionH2>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: '20px' }}>
            {[
              { icon: '⚡', title: 'Respond Faster', desc: 'Give visitors a way to get answers and take the next step without waiting.' },
              { icon: '🎯', title: 'Capture Better Leads', desc: 'Collect useful information instead of receiving vague form fills or incomplete messages.' },
              { icon: '⏱️', title: 'Save Time', desc: 'Reduce repeated manual work so your team can focus on higher-value conversations.' },
              { icon: '🌐', title: 'Support More Customers', desc: 'Help more visitors understand your business, even when your team is busy or unavailable.' },
            ].map(c => (
              <div key={c.title} style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '16px', padding: '28px' }}>
                <div style={{ fontSize: '32px', marginBottom: '12px' }}>{c.icon}</div>
                <h3 style={{ fontFamily: B.font, fontWeight: 700, fontSize: '17px', color: 'white', marginBottom: '8px' }}>{c.title}</h3>
                <p style={{ fontFamily: B.font, fontSize: '14px', color: 'rgba(255,255,255,0.55)', lineHeight: 1.6, margin: 0 }}>{c.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SECTION 12: Pricing ──────────────────────────────────────────────── */}
      <section style={sectionPad(B.light)}>
        <div style={inner}>
          <div style={{ textAlign: 'center', marginBottom: '48px' }}>
            <SectionLabel text="PRICING" />
            <SectionH2>Simple Pricing</SectionH2>
            <p style={{ fontFamily: B.font, fontSize: '16px', color: B.textMuted, maxWidth: '520px', margin: '0 auto', lineHeight: 1.7 }}>
              Start with a simple assistant, then expand into sales, support, follow-up, and custom workflows.
            </p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: '24px', alignItems: 'start' }}>
            {[
              {
                name: 'AI Assistant Starter',
                price: 'Starting at $750 setup',
                cta: 'Start My Assistant',
                featured: false,
                items: ['Basic assistant strategy', 'Approved FAQ structure', 'Lead capture flow', 'Simple qualification questions', 'Escalation rules', 'Website-ready assistant plan'],
              },
              {
                name: 'AI Sales Assistant',
                price: 'Starting at $1,500 setup',
                cta: 'Build My Sales Assistant',
                featured: true,
                items: ['Everything in Starter', 'Lead qualification logic', 'Fit and urgency scoring', 'Owner-ready lead summaries', 'Follow-up message drafts', 'Recommended next actions', 'Revenue Page alignment'],
              },
              {
                name: 'AI Business Assistant',
                price: 'Starting at $2,500 setup',
                cta: 'Build My Business Assistant',
                featured: false,
                items: ['Everything in Sales Assistant', 'Multiple conversation paths', 'Customer support workflow', 'Admin support workflow', 'Content draft support', 'Business process mapping', 'Expanded assistant roadmap'],
              },
              {
                name: 'Monthly Tool / Platform Usage',
                price: 'Starting at $195/month',
                cta: 'Ask About Monthly Usage',
                featured: false,
                items: ['AI model/tool usage', 'Assistant hosting or workflow support', 'Prompt/workflow maintenance', 'Testing and updates', 'System resources'],
              },
            ].map(p => (
              <div key={p.name} style={{ background: p.featured ? B.navy : B.white, border: p.featured ? `2px solid ${B.orange}` : '1px solid #e5e7eb', borderRadius: '20px', padding: '28px', boxShadow: p.featured ? '0 8px 32px rgba(249,115,22,0.2)' : '0 2px 8px rgba(0,0,0,0.04)', position: 'relative' }}>
                {p.featured && (
                  <div style={{ position: 'absolute', top: '-12px', left: '50%', transform: 'translateX(-50%)', background: `linear-gradient(135deg, ${B.orange}, ${B.orangeDark})`, borderRadius: '100px', padding: '4px 14px', fontFamily: B.font, fontWeight: 700, fontSize: '11px', color: 'white', whiteSpace: 'nowrap' }}>Recommended</div>
                )}
                <h3 style={{ fontFamily: B.font, fontWeight: 800, fontSize: '17px', color: p.featured ? 'white' : B.textDark, marginBottom: '8px' }}>{p.name}</h3>
                <div style={{ fontFamily: B.font, fontWeight: 800, fontSize: '22px', color: B.orange, marginBottom: '20px' }}>{p.price}</div>
                <div style={{ marginBottom: '24px' }}>
                  {p.items.map(item => (
                    <div key={item} style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
                      <CheckCircle size={13} color={B.orange} style={{ flexShrink: 0 }} />
                      <span style={{ fontFamily: B.font, fontSize: '13px', color: p.featured ? 'rgba(255,255,255,0.8)' : B.textMuted }}>{item}</span>
                    </div>
                  ))}
                </div>
                <Link href="/request">
                  <button style={{ width: '100%', padding: '12px', borderRadius: '10px', background: p.featured ? `linear-gradient(135deg, ${B.orange}, ${B.orangeDark})` : 'transparent', border: p.featured ? 'none' : `2px solid ${B.orange}`, cursor: 'pointer', fontFamily: B.font, fontWeight: 700, fontSize: '14px', color: p.featured ? 'white' : B.orange, boxShadow: p.featured ? '0 4px 16px rgba(249,115,22,0.4)' : 'none' }}>
                    {p.cta}
                  </button>
                </Link>
              </div>
            ))}
          </div>
          <p style={{ textAlign: 'center', fontFamily: B.font, fontSize: '13px', color: B.textMuted, marginTop: '24px', maxWidth: '680px', margin: '24px auto 0', lineHeight: 1.6 }}>
            Third-party tools, paid APIs, CRM integrations, databases, website platforms, hosting, advanced development, or specialized implementation work may be quoted separately.
          </p>
        </div>
      </section>

      {/* ── SECTION 13: AI Consulting Add-On ────────────────────────────────── */}
      <section style={sectionPad(B.white)}>
        <div style={inner}>
          <div style={{ textAlign: 'center', marginBottom: '48px' }}>
            <SectionLabel text="AI CONSULTING ADD-ON" />
            <SectionH2>AI Consulting Add-On</SectionH2>
            <p style={{ fontFamily: B.font, fontSize: '16px', color: B.textMuted, maxWidth: '480px', margin: '0 auto', lineHeight: 1.7 }}>
              Need help deciding what your assistant should do first?
            </p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px', maxWidth: '800px', margin: '0 auto' }}>
            <div style={{ background: B.navy, border: `2px solid ${B.orange}`, borderRadius: '20px', padding: '32px', boxShadow: '0 8px 32px rgba(249,115,22,0.2)' }}>
              <div style={{ fontFamily: B.font, fontWeight: 800, fontSize: '18px', color: 'white', marginBottom: '4px' }}>4-Hour AI Assistant Strategy Sprint</div>
              <div style={{ fontFamily: B.font, fontWeight: 800, fontSize: '28px', color: B.orange, marginBottom: '20px' }}>$1,200</div>
              {['Business workflow review', 'Website/customer journey review', 'Assistant opportunity map', 'Recommended assistant type', 'First conversation flow', 'Tool recommendations', 'Implementation roadmap'].map(item => (
                <div key={item} style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
                  <CheckCircle size={13} color={B.orange} style={{ flexShrink: 0 }} />
                  <span style={{ fontFamily: B.font, fontSize: '13px', color: 'rgba(255,255,255,0.8)' }}>{item}</span>
                </div>
              ))}
              <Link href="/ai-consulting">
                <button style={{ width: '100%', marginTop: '20px', padding: '12px', borderRadius: '10px', background: `linear-gradient(135deg, ${B.orange}, ${B.orangeDark})`, border: 'none', cursor: 'pointer', fontFamily: B.font, fontWeight: 700, fontSize: '14px', color: 'white', boxShadow: '0 4px 16px rgba(249,115,22,0.4)' }}>
                  Book 4-Hour Sprint
                </button>
              </Link>
            </div>
            <div style={{ background: B.light, border: '1px solid #e5e7eb', borderRadius: '20px', padding: '32px', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
              <div style={{ fontFamily: B.font, fontWeight: 800, fontSize: '18px', color: B.textDark, marginBottom: '4px' }}>Hourly AI Consulting</div>
              <div style={{ fontFamily: B.font, fontWeight: 800, fontSize: '28px', color: B.orange, marginBottom: '16px' }}>$350/hour</div>
              <p style={{ fontFamily: B.font, fontSize: '14px', color: B.textMuted, lineHeight: 1.6, marginBottom: '24px' }}>
                Work with a BBP AI consultant to review your business, identify assistant opportunities, and plan your implementation.
              </p>
              <Link href="/ai-consulting">
                <button style={{ width: '100%', padding: '12px', borderRadius: '10px', background: 'transparent', border: `2px solid ${B.orange}`, cursor: 'pointer', fontFamily: B.font, fontWeight: 700, fontSize: '14px', color: B.orange }}>
                  Book AI Consulting
                </button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── SECTION 14: Human-in-the-Loop Safety ────────────────────────────── */}
      <section style={sectionPad(B.light)}>
        <div style={inner}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '60px', alignItems: 'center' }}>
            <div>
              <SectionLabel text="SAFETY FIRST" />
              <SectionH2>Human-in-the-Loop Safety</SectionH2>
              <p style={{ fontFamily: B.font, fontSize: '16px', color: B.textMuted, lineHeight: 1.7, margin: 0 }}>
                The assistant is designed to support your business, not replace your judgment. We recommend clear guardrails, approved business information, and human review for important customer-facing communication.
              </p>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {TRUST_POINTS.map((tp, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '12px', background: B.white, borderRadius: '10px', padding: '14px 16px', border: '1px solid #e5e7eb' }}>
                  <CheckCircle size={15} color={B.orange} style={{ flexShrink: 0, marginTop: '1px' }} />
                  <span style={{ fontFamily: B.font, fontSize: '14px', color: B.textDark, lineHeight: 1.5 }}>{tp}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── SECTION 15: FAQ ──────────────────────────────────────────────────── */}
      <section style={sectionPad(B.white)}>
        <div style={inner}>
          <div style={{ textAlign: 'center', marginBottom: '48px' }}>
            <SectionLabel text="FAQ" />
            <SectionH2>Frequently Asked Questions</SectionH2>
          </div>
          <div style={{ maxWidth: '760px', margin: '0 auto' }}>
            {FAQS.map((faq, i) => (
              <div key={i} style={{ borderBottom: '1px solid #e5e7eb' }}>
                <button
                  onClick={() => setFaqOpen(faqOpen === i ? null : i)}
                  style={{ width: '100%', display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '20px 0', background: 'none', border: 'none', cursor: 'pointer', textAlign: 'left', gap: '16px' }}
                >
                  <span style={{ fontFamily: B.font, fontWeight: 700, fontSize: '16px', color: B.textDark }}>{faq.q}</span>
                  {faqOpen === i ? <ChevronUp size={18} color={B.orange} style={{ flexShrink: 0 }} /> : <ChevronDown size={18} color={B.textMuted} style={{ flexShrink: 0 }} />}
                </button>
                {faqOpen === i && (
                  <div style={{ paddingBottom: '20px', fontFamily: B.font, fontSize: '15px', color: B.textMuted, lineHeight: 1.7 }}>{faq.a}</div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SECTION 16: Final CTA ────────────────────────────────────────────── */}
      <section className="bbp-bottom-frame" style={{ background: B.navy, padding: '80px 24px' }}>
        <div style={{ ...inner, textAlign: 'center' }}>
          <SectionLabel text="GET STARTED" />
          <h2 style={{ fontFamily: B.font, fontWeight: 800, fontSize: 'clamp(28px,4vw,48px)', color: 'white', lineHeight: 1.1, letterSpacing: '-0.025em', margin: '0 0 16px' }}>
            Ready to Give Your Business an AI Assistant?
          </h2>
          <p style={{ fontFamily: B.font, fontSize: '17px', color: 'rgba(255,255,255,0.6)', maxWidth: '560px', margin: '0 auto 36px', lineHeight: 1.7 }}>
            Build an assistant that answers questions, captures leads, qualifies inquiries, and helps your business respond faster while saving time.
          </p>
          <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link href="/request">
              <button style={{ padding: '16px 32px', borderRadius: '12px', background: `linear-gradient(135deg, ${B.orange}, ${B.orangeDark})`, border: 'none', cursor: 'pointer', fontFamily: B.font, fontWeight: 700, fontSize: '16px', color: 'white', boxShadow: '0 6px 25px rgba(249,115,22,0.5)', display: 'flex', alignItems: 'center', gap: '8px' }}>
                Build My AI Assistant <ArrowRight size={16} />
              </button>
            </Link>
            <Link href="/ai-consulting">
              <button style={{ padding: '16px 32px', borderRadius: '12px', background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.2)', cursor: 'pointer', fontFamily: B.font, fontWeight: 700, fontSize: '16px', color: 'white', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Phone size={16} /> Book AI Strategy Sprint
              </button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
