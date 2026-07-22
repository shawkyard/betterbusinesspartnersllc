/**
 * AI Chatbot Planner — AI Growth Lab Tool
 * Maps out a complete AI chatbot system for a business
 */

import { useState } from 'react';
import { Link } from 'wouter';
import { ArrowRight, ArrowLeft, Bot, CheckCircle, MessageSquare, Zap, Target, Clock, Users, ChevronRight } from 'lucide-react';

const STEPS = ['Your Business', 'Chatbot Goals', 'Conversation Design', 'Your Blueprint'];

const CHATBOT_GOALS = [
  { id: 'capture', label: 'Capture leads 24/7', icon: '🎯' },
  { id: 'qualify', label: 'Qualify leads before sales', icon: '✅' },
  { id: 'book', label: 'Book appointments automatically', icon: '📅' },
  { id: 'support', label: 'Answer FAQs & support', icon: '💬' },
  { id: 'nurture', label: 'Nurture leads over time', icon: '🌱' },
  { id: 'upsell', label: 'Upsell / cross-sell customers', icon: '📈' },
  { id: 'onboard', label: 'Onboard new customers', icon: '🚀' },
  { id: 'survey', label: 'Collect feedback & surveys', icon: '📊' },
];

const TRIGGER_POINTS = [
  { id: 'homepage', label: 'Homepage visit', icon: '🏠' },
  { id: 'pricing', label: 'Pricing page visit', icon: '💰' },
  { id: 'exit', label: 'Exit intent', icon: '🚪' },
  { id: 'scroll', label: 'After 50% scroll', icon: '📜' },
  { id: 'idle', label: 'After 30 seconds idle', icon: '⏱' },
  { id: 'cta', label: 'After clicking a CTA', icon: '👆' },
  { id: 'return', label: 'Return visitor', icon: '🔄' },
  { id: 'form', label: 'After form submission', icon: '📝' },
];

const INDUSTRIES_SHORT = [
  'Local Services', 'Contractor', 'Mortgage / Real Estate', 'Financial Services',
  'Retail / E-commerce', 'Professional Services', 'Healthcare / Wellness',
  'SaaS / Technology', 'Restaurant', 'Other',
];

export default function AIChatbotPlanner() {
  const [step, setStep] = useState(0);
  const [form, setForm] = useState({
    businessName: '',
    industry: '',
    avgLeadsPerMonth: 20,
    goals: [] as string[],
    triggers: [] as string[],
    wantsAppointmentBooking: false,
    wantsEmailCapture: false,
    wantsQualification: false,
    wantsHandoff: false,
    email: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const toggle = (key: 'goals' | 'triggers', val: string) => {
    setForm(f => ({
      ...f,
      [key]: f[key].includes(val) ? f[key].filter(x => x !== val) : [...f[key], val],
    }));
  };

  const set = (key: string, value: unknown) => setForm(f => ({ ...f, [key]: value }));

  const canNext = () => {
    if (step === 0) return form.industry !== '';
    if (step === 1) return form.goals.length > 0;
    if (step === 2) return form.triggers.length > 0;
    return true;
  };

  // Generate blueprint
  const blueprint = {
    flows: form.goals.map(g => {
      const goalMap: Record<string, { name: string; steps: string[] }> = {
        capture: { name: 'Lead Capture Flow', steps: ['Greeting + value prop', 'Ask name + email', 'Ask about their need', 'Qualify budget/timeline', 'Offer consultation or resource'] },
        qualify: { name: 'Lead Qualification Flow', steps: ['Greeting', 'Ask about their problem', 'Ask about budget', 'Ask about timeline', 'Score lead + route to sales or nurture'] },
        book: { name: 'Appointment Booking Flow', steps: ['Greeting', 'Ask what they need help with', 'Show available times', 'Collect contact info', 'Send confirmation + reminder'] },
        support: { name: 'FAQ & Support Flow', steps: ['Greeting', 'Ask what they need help with', 'Answer from knowledge base', 'Offer to connect with human if needed', 'Capture contact if unresolved'] },
        nurture: { name: 'Lead Nurture Flow', steps: ['Greeting returning visitor', 'Reference previous interaction', 'Offer relevant content or offer', 'Invite to book call or demo', 'Add to email sequence'] },
        upsell: { name: 'Upsell / Cross-Sell Flow', steps: ['Recognize existing customer', 'Highlight relevant upgrade', 'Show ROI or benefit', 'Offer to connect with account manager', 'Capture interest for follow-up'] },
        onboard: { name: 'Customer Onboarding Flow', steps: ['Welcome new customer', 'Confirm their purchase/service', 'Walk through next steps', 'Answer common onboarding questions', 'Connect to support if needed'] },
        survey: { name: 'Feedback & Survey Flow', steps: ['Thank customer for interaction', 'Ask 2–3 key questions', 'Capture NPS or satisfaction score', 'Offer to address concerns', 'Route negative feedback to team'] },
      };
      return goalMap[g] || { name: g, steps: [] };
    }),
    triggers: form.triggers,
    features: [
      form.wantsAppointmentBooking && 'Calendar integration (Calendly, Google Calendar)',
      form.wantsEmailCapture && 'Email capture + CRM sync (HubSpot, Mailchimp)',
      form.wantsQualification && 'Lead scoring + qualification routing',
      form.wantsHandoff && 'Live agent handoff with context transfer',
    ].filter(Boolean) as string[],
    estimatedLeadIncrease: Math.round(form.avgLeadsPerMonth * 0.35),
    estimatedResponseTime: '< 5 seconds',
    availability: '24/7/365',
  };

  return (
    <div style={{ background: '#080810', minHeight: '100vh', paddingTop: '80px' }}>
      {/* Header */}
      <section style={{ padding: '60px 24px 40px', background: 'linear-gradient(180deg, #0d0d1f 0%, #080810 100%)' }}>
        <div style={{ maxWidth: '800px', margin: '0 auto' }}>
          <Link href="/ai-growth-lab" style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '13px', color: 'rgba(255,255,255,0.4)', textDecoration: 'none', marginBottom: '24px' }}>
            <ArrowLeft size={14} /> Back to AI Growth Lab
          </Link>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', background: 'rgba(236,72,153,0.1)', border: '1px solid rgba(236,72,153,0.25)', borderRadius: '100px', padding: '5px 14px', marginBottom: '20px' }}>
            <Bot size={13} color="#EC4899" />
            <span style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 600, fontSize: '12px', color: '#EC4899' }}>AI Chatbot Planner</span>
          </div>
          <h1 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 800, fontSize: 'clamp(32px, 5vw, 52px)', lineHeight: 1.1, letterSpacing: '-0.03em', color: 'white', margin: '0 0 16px' }}>
            Design Your <span style={{ background: 'linear-gradient(135deg, #EC4899, #f472b6)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>AI Chatbot System</span>
          </h1>
          <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '17px', color: 'rgba(255,255,255,0.55)', lineHeight: 1.7, margin: 0 }}>
            Map out a complete AI chatbot for your business — goals, triggers, conversation flows, and integration points. Get a full blueprint in 4 steps.
          </p>
        </div>
      </section>

      {/* Progress */}
      <section style={{ padding: '0 24px 40px' }}>
        <div style={{ maxWidth: '800px', margin: '0 auto' }}>
          <div style={{ display: 'flex', gap: '8px', marginBottom: '8px' }}>
            {STEPS.map((s, i) => (
              <div key={s} style={{ flex: 1, height: '4px', borderRadius: '2px', background: i <= step ? '#EC4899' : 'rgba(255,255,255,0.1)', transition: 'background 0.3s' }} />
            ))}
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            {STEPS.map((s, i) => (
              <span key={s} style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '11px', color: i === step ? '#EC4899' : 'rgba(255,255,255,0.3)', fontWeight: i === step ? 700 : 400 }}>{s}</span>
            ))}
          </div>
        </div>
      </section>

      {/* Form */}
      <section style={{ padding: '0 24px 80px' }}>
        <div style={{ maxWidth: '800px', margin: '0 auto' }}>
          <div style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '20px', padding: '40px' }}>

            {/* Step 0 */}
            {step === 0 && (
              <div>
                <h2 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: '22px', color: 'white', margin: '0 0 8px' }}>Tell us about your business</h2>
                <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '14px', color: 'rgba(255,255,255,0.45)', margin: '0 0 32px' }}>We'll customize your chatbot blueprint to your industry and goals.</p>

                <div style={{ marginBottom: '24px' }}>
                  <label style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '13px', fontWeight: 600, color: 'rgba(255,255,255,0.6)', display: 'block', marginBottom: '8px' }}>Business Name (optional)</label>
                  <input type="text" placeholder="e.g. Smith Plumbing LLC" value={form.businessName} onChange={e => set('businessName', e.target.value)} style={{ width: '100%', padding: '12px 16px', borderRadius: '10px', background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)', color: 'white', fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '14px', outline: 'none', boxSizing: 'border-box' }} />
                </div>

                <div style={{ marginBottom: '24px' }}>
                  <label style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '13px', fontWeight: 600, color: 'rgba(255,255,255,0.6)', display: 'block', marginBottom: '8px' }}>Industry *</label>
                  <select value={form.industry} onChange={e => set('industry', e.target.value)} style={{ width: '100%', padding: '12px 16px', borderRadius: '10px', background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)', color: form.industry ? 'white' : 'rgba(255,255,255,0.35)', fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '14px', outline: 'none', boxSizing: 'border-box' }}>
                    <option value="" disabled>Select your industry...</option>
                    {INDUSTRIES_SHORT.map(i => <option key={i} value={i} style={{ background: '#1a1a2e' }}>{i}</option>)}
                  </select>
                </div>

                <div>
                  <label style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '13px', fontWeight: 600, color: 'rgba(255,255,255,0.6)', display: 'block', marginBottom: '8px' }}>
                    Current Monthly Leads: <span style={{ color: '#EC4899' }}>{form.avgLeadsPerMonth}</span>
                  </label>
                  <input type="range" min={1} max={500} step={1} value={form.avgLeadsPerMonth} onChange={e => set('avgLeadsPerMonth', +e.target.value)} style={{ width: '100%', accentColor: '#EC4899' }} />
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '11px', color: 'rgba(255,255,255,0.3)', marginTop: '4px' }}>
                    <span>1</span><span>50</span><span>150</span><span>300</span><span>500+</span>
                  </div>
                </div>
              </div>
            )}

            {/* Step 1 */}
            {step === 1 && (
              <div>
                <h2 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: '22px', color: 'white', margin: '0 0 8px' }}>What should your chatbot do?</h2>
                <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '14px', color: 'rgba(255,255,255,0.45)', margin: '0 0 24px' }}>Select all that apply. Each goal becomes a separate conversation flow.</p>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                  {CHATBOT_GOALS.map(g => (
                    <button key={g.id} onClick={() => toggle('goals', g.id)} style={{ padding: '14px 16px', borderRadius: '10px', cursor: 'pointer', textAlign: 'left', fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '13.5px', fontWeight: 600, background: form.goals.includes(g.id) ? 'rgba(236,72,153,0.12)' : 'rgba(255,255,255,0.04)', border: form.goals.includes(g.id) ? '1px solid rgba(236,72,153,0.4)' : '1px solid rgba(255,255,255,0.08)', color: form.goals.includes(g.id) ? '#EC4899' : 'rgba(255,255,255,0.6)', transition: 'all 0.15s', display: 'flex', alignItems: 'center', gap: '10px' }}>
                      <span style={{ fontSize: '18px' }}>{g.icon}</span> {g.label}
                    </button>
                  ))}
                </div>
                {form.goals.length > 0 && (
                  <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '13px', color: '#EC4899', marginTop: '16px' }}>
                    ✓ {form.goals.length} flow{form.goals.length > 1 ? 's' : ''} selected — your chatbot will handle all of these automatically.
                  </p>
                )}
              </div>
            )}

            {/* Step 2 */}
            {step === 2 && (
              <div>
                <h2 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: '22px', color: 'white', margin: '0 0 8px' }}>When should the chatbot trigger?</h2>
                <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '14px', color: 'rgba(255,255,255,0.45)', margin: '0 0 24px' }}>Select the moments when your chatbot should start a conversation.</p>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px', marginBottom: '28px' }}>
                  {TRIGGER_POINTS.map(t => (
                    <button key={t.id} onClick={() => toggle('triggers', t.id)} style={{ padding: '14px 16px', borderRadius: '10px', cursor: 'pointer', textAlign: 'left', fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '13.5px', fontWeight: 600, background: form.triggers.includes(t.id) ? 'rgba(236,72,153,0.12)' : 'rgba(255,255,255,0.04)', border: form.triggers.includes(t.id) ? '1px solid rgba(236,72,153,0.4)' : '1px solid rgba(255,255,255,0.08)', color: form.triggers.includes(t.id) ? '#EC4899' : 'rgba(255,255,255,0.6)', transition: 'all 0.15s', display: 'flex', alignItems: 'center', gap: '10px' }}>
                      <span style={{ fontSize: '18px' }}>{t.icon}</span> {t.label}
                    </button>
                  ))}
                </div>

                <div>
                  <label style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '13px', fontWeight: 600, color: 'rgba(255,255,255,0.6)', display: 'block', marginBottom: '12px' }}>Advanced Features (optional)</label>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    {[
                      { key: 'wantsAppointmentBooking', label: 'Calendar / appointment booking integration', icon: '📅' },
                      { key: 'wantsEmailCapture', label: 'Email capture + CRM sync', icon: '📧' },
                      { key: 'wantsQualification', label: 'Lead scoring & qualification routing', icon: '⭐' },
                      { key: 'wantsHandoff', label: 'Live agent handoff with context', icon: '🤝' },
                    ].map(item => (
                      <button key={item.key} onClick={() => set(item.key, !(form as Record<string, unknown>)[item.key])} style={{ padding: '12px 16px', borderRadius: '10px', cursor: 'pointer', textAlign: 'left', fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '13.5px', fontWeight: 600, background: (form as Record<string, unknown>)[item.key] ? 'rgba(16,185,129,0.1)' : 'rgba(255,255,255,0.04)', border: (form as Record<string, unknown>)[item.key] ? '1px solid rgba(16,185,129,0.3)' : '1px solid rgba(255,255,255,0.08)', color: (form as Record<string, unknown>)[item.key] ? '#10B981' : 'rgba(255,255,255,0.55)', transition: 'all 0.15s', display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <span style={{ fontSize: '16px' }}>{item.icon}</span>
                        {(form as Record<string, unknown>)[item.key] ? <CheckCircle size={14} /> : <div style={{ width: '14px', height: '14px', borderRadius: '50%', border: '1.5px solid rgba(255,255,255,0.2)' }} />}
                        {item.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Step 3: Blueprint */}
            {step === 3 && (
              <div>
                <div style={{ textAlign: 'center', marginBottom: '36px' }}>
                  <h2 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 800, fontSize: '24px', color: 'white', margin: '0 0 8px' }}>
                    {form.businessName ? `${form.businessName}'s` : 'Your'} AI Chatbot Blueprint
                  </h2>
                  <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '14px', color: 'rgba(255,255,255,0.45)', margin: 0 }}>Here's your complete chatbot system design — ready to hand off to a developer or build with Better Business Partners.</p>
                </div>

                {/* Stats */}
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '12px', marginBottom: '28px' }}>
                  {[
                    { label: 'Conversation Flows', value: `${blueprint.flows.length}`, icon: <MessageSquare size={16} />, color: '#EC4899' },
                    { label: 'Trigger Points', value: `${blueprint.triggers.length}`, icon: <Zap size={16} />, color: '#F97316' },
                    { label: 'Est. Lead Increase', value: `+${blueprint.estimatedLeadIncrease}/mo`, icon: <Target size={16} />, color: '#10B981' },
                  ].map(m => (
                    <div key={m.label} style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.07)', borderRadius: '14px', padding: '20px', textAlign: 'center' }}>
                      <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '8px', color: m.color }}>{m.icon}</div>
                      <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 800, fontSize: '24px', color: m.color, lineHeight: 1 }}>{m.value}</div>
                      <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '12px', color: 'rgba(255,255,255,0.4)', marginTop: '4px' }}>{m.label}</div>
                    </div>
                  ))}
                </div>

                {/* Flows */}
                <div style={{ marginBottom: '28px' }}>
                  <h3 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: '16px', color: 'white', margin: '0 0 14px' }}>Conversation Flows</h3>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                    {blueprint.flows.map((flow, i) => (
                      <div key={i} style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.07)', borderRadius: '12px', padding: '18px 20px' }}>
                        <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: '14px', color: '#EC4899', marginBottom: '10px' }}>Flow {i + 1}: {flow.name}</div>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                          {flow.steps.map((s, j) => (
                            <div key={j} style={{ display: 'flex', gap: '10px', alignItems: 'flex-start' }}>
                              <div style={{ width: '20px', height: '20px', borderRadius: '50%', background: 'rgba(236,72,153,0.15)', border: '1px solid rgba(236,72,153,0.3)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, marginTop: '1px' }}>
                                <span style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: '10px', color: '#EC4899' }}>{j + 1}</span>
                              </div>
                              <span style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '13px', color: 'rgba(255,255,255,0.65)', lineHeight: 1.5 }}>{s}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Features */}
                {blueprint.features.length > 0 && (
                  <div style={{ marginBottom: '28px' }}>
                    <h3 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: '16px', color: 'white', margin: '0 0 14px' }}>Advanced Integrations</h3>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                      {blueprint.features.map((f, i) => (
                        <div key={i} style={{ display: 'flex', gap: '10px', alignItems: 'center', padding: '12px 16px', background: 'rgba(16,185,129,0.06)', border: '1px solid rgba(16,185,129,0.15)', borderRadius: '10px' }}>
                          <CheckCircle size={14} color="#10B981" />
                          <span style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '13.5px', color: 'rgba(255,255,255,0.7)' }}>{f}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* CTA */}
                {!submitted ? (
                  <div style={{ background: 'rgba(236,72,153,0.08)', border: '1px solid rgba(236,72,153,0.2)', borderRadius: '16px', padding: '28px' }}>
                    <h3 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: '18px', color: 'white', margin: '0 0 8px' }}>Want Better Business Partners to Build This Chatbot?</h3>
                    <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '13.5px', color: 'rgba(255,255,255,0.5)', margin: '0 0 20px' }}>Enter your email and we'll send you this blueprint plus a custom proposal.</p>
                    <div style={{ display: 'flex', gap: '10px' }}>
                      <input type="email" placeholder="your@email.com" value={form.email} onChange={e => set('email', e.target.value)} style={{ flex: 1, padding: '12px 16px', borderRadius: '10px', background: 'rgba(255,255,255,0.07)', border: '1px solid rgba(255,255,255,0.12)', color: 'white', fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '14px', outline: 'none' }} />
                      <button onClick={() => form.email && setSubmitted(true)} style={{ padding: '12px 24px', borderRadius: '10px', background: 'linear-gradient(135deg, #EC4899, #db2777)', border: 'none', cursor: 'pointer', fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: '14px', color: 'white', whiteSpace: 'nowrap' }}>
                        Build My Chatbot
                      </button>
                    </div>
                  </div>
                ) : (
                  <div style={{ background: 'rgba(16,185,129,0.08)', border: '1px solid rgba(16,185,129,0.2)', borderRadius: '16px', padding: '28px', textAlign: 'center' }}>
                    <CheckCircle size={36} color="#10B981" style={{ marginBottom: '12px' }} />
                    <h3 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: '18px', color: 'white', margin: '0 0 8px' }}>Blueprint Sent!</h3>
                    <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '14px', color: 'rgba(255,255,255,0.5)', margin: '0 0 20px' }}>Check your inbox. Our team will follow up with a custom chatbot proposal for your business.</p>
                    <Link href="/request" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '12px 24px', borderRadius: '10px', background: 'linear-gradient(135deg, #EC4899, #db2777)', fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: '14px', color: 'white', textDecoration: 'none' }}>
                      Book a Strategy Call <ArrowRight size={14} />
                    </Link>
                  </div>
                )}
              </div>
            )}

            {/* Navigation */}
            {step < 3 && (
              <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '36px', paddingTop: '24px', borderTop: '1px solid rgba(255,255,255,0.07)' }}>
                {step > 0 ? (
                  <button onClick={() => setStep(s => s - 1)} style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '12px 20px', borderRadius: '10px', background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)', cursor: 'pointer', fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 600, fontSize: '14px', color: 'rgba(255,255,255,0.7)' }}>
                    <ArrowLeft size={14} /> Back
                  </button>
                ) : <div />}
                <button onClick={() => canNext() && setStep(s => s + 1)} disabled={!canNext()} style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '12px 28px', borderRadius: '10px', background: canNext() ? 'linear-gradient(135deg, #EC4899, #db2777)' : 'rgba(255,255,255,0.08)', border: 'none', cursor: canNext() ? 'pointer' : 'not-allowed', fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: '14px', color: canNext() ? 'white' : 'rgba(255,255,255,0.3)', transition: 'all 0.15s' }}>
                  {step === 2 ? 'Generate My Blueprint' : 'Continue'} <ArrowRight size={14} />
                </button>
              </div>
            )}
          </div>

          {/* Next Tool */}
          {step === 3 && (
            <div style={{ marginTop: '24px', background: 'rgba(249,115,22,0.06)', border: '1px solid rgba(249,115,22,0.15)', borderRadius: '16px', padding: '24px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '20px' }}>
              <div>
                <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '12px', fontWeight: 600, color: '#F97316', letterSpacing: '0.06em', textTransform: 'uppercase', marginBottom: '4px' }}>Recommended Next Tool</div>
                <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: '16px', color: 'white' }}>AI Phone Agent Planner</div>
                <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '13px', color: 'rgba(255,255,255,0.45)', marginTop: '2px' }}>Add a 24/7 AI phone agent that handles inbound calls and books appointments.</div>
              </div>
              <Link href="/tools/ai-phone-agent-planner" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '12px 20px', borderRadius: '10px', background: 'rgba(249,115,22,0.15)', border: '1px solid rgba(249,115,22,0.3)', fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: '13.5px', color: '#F97316', textDecoration: 'none', whiteSpace: 'nowrap' }}>
                Try This Tool <ArrowRight size={13} />
              </Link>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
