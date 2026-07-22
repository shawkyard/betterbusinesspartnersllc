/**
 * StudioForm — Better Business Partners LLC
 * Premium multi-step website intake form
 * Brand: Plus Jakarta Sans · #F97316 orange · #111827 dark · #F8F7F4 cream
 */
import { useState } from 'react';
import { Link } from 'wouter';
import { trpc } from '@/lib/trpc';
import { toast } from 'sonner';
import {
  ArrowRight, ArrowLeft, CheckCircle, Sparkles, Globe, Target,
  Megaphone, Smartphone, Users, Briefcase, Wand2, Star,
  Clock, Shield, Phone, Mail, MessageCircle, Bot, Send, X,
} from 'lucide-react';

// ─── Brand Tokens ─────────────────────────────────────────────────────────────
const B = {
  orange: '#F97316',
  orangeDark: '#EA580C',
  orangeLight: '#FFF7ED',
  orangeBorder: '#FED7AA',
  dark: '#111827',
  dark2: '#1F2937',
  dark3: '#374151',
  muted: '#6B7280',
  light: '#9CA3AF',
  border: '#E5E7EB',
  bg: '#F8F7F4',
  white: '#FFFFFF',
  green: '#22C55E',
  navy: '#0F1A2E',
  font: "'Plus Jakarta Sans', -apple-system, sans-serif",
};

// ─── Form State ───────────────────────────────────────────────────────────────
interface FormData {
  // Step 1 — Who are you
  workMode: 'personal' | 'work' | '';
  jobTitle: string;
  companyName: string;
  // Step 2 — What you need
  pageType: string;
  pageCount: number;
  urgency: string;
  // Step 3 — Your brand
  brandName: string;
  tagline: string;
  website: string;
  primaryColor: string;
  logoUrl: string;
  // Step 4 — Your customer
  targetCustomer: string;
  painPoint: string;
  dreamOutcome: string;
  // Step 5 — Contact
  name: string;
  email: string;
  phone: string;
  message: string;
}

const PAGE_TYPES = [
  { id: 'new-website', icon: '🌐', label: 'New Website', desc: 'Full brand presence' },
  { id: 'landing-page', icon: '🎯', label: 'Landing Page', desc: 'Single conversion goal' },
  { id: 'sales-funnel', icon: '🔻', label: 'Sales Funnel', desc: 'Lead to customer flow' },
  { id: 'lead-magnet', icon: '🧲', label: 'Lead Magnet', desc: 'Capture emails with value' },
  { id: 'saas-landing', icon: '💻', label: 'SaaS / App', desc: 'Software product page' },
  { id: 'personal-brand', icon: '👤', label: 'Personal Brand', desc: 'Your story & authority' },
  { id: 'email-sequence', icon: '📧', label: 'Email Sequence', desc: 'Nurture campaign' },
  { id: 'ad-copy', icon: '📣', label: 'Ad Copy', desc: 'Facebook / Google / LinkedIn' },
  { id: 'flash-sale', icon: '⚡', label: 'Flash Sale', desc: 'Urgency-driven offer' },
  { id: 'other', icon: '✨', label: 'Something Else', desc: "I'll describe it" },
];

const URGENCY_OPTIONS = [
  { id: 'asap', label: 'ASAP', desc: 'I need this yesterday', color: '#EF4444' },
  { id: '1week', label: '1 Week', desc: 'Quick turnaround', color: B.orange },
  { id: '2weeks', label: '2 Weeks', desc: 'Standard timeline', color: '#F59E0B' },
  { id: '1month', label: '1 Month', desc: "I'm planning ahead", color: B.green },
];

const JOB_TITLES = [
  'CEO / Founder', 'VP Marketing', 'VP Sales', 'Marketing Manager',
  'Sales Representative', 'Agency Owner', 'Consultant / Advisor',
  'Freelancer', 'Product Manager', 'Other',
];

// ─── Shared Styles ────────────────────────────────────────────────────────────
const inputStyle: React.CSSProperties = {
  width: '100%', padding: '13px 16px', borderRadius: '10px',
  border: `1.5px solid ${B.border}`, background: B.white,
  fontFamily: B.font, fontSize: '14px', color: B.dark,
  outline: 'none', boxSizing: 'border-box', transition: 'border-color 0.15s',
};
const textareaStyle: React.CSSProperties = { ...inputStyle, resize: 'vertical' as const, lineHeight: 1.6 };
const selectStyle: React.CSSProperties = {
  ...inputStyle, cursor: 'pointer', appearance: 'none' as const,
  backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 12 12'%3E%3Cpath fill='%236B7280' d='M6 8L1 3h10z'/%3E%3C/svg%3E")`,
  backgroundRepeat: 'no-repeat', backgroundPosition: 'right 14px center',
};

// ─── Main Component ───────────────────────────────────────────────────────────
export default function StudioForm() {
  const [currentStep, setCurrentStep] = useState(1);
  const [submitted, setSubmitted] = useState(false);
  const [chatOpen, setChatOpen] = useState(false);
  const [chatMessages, setChatMessages] = useState<{ role: 'user' | 'assistant'; content: string }[]>([
    { role: 'assistant', content: "Hi! I'm here to help you fill out this form. Not sure what page type you need? Just tell me about your business and I'll recommend the right one!" }
  ]);
  const [chatInput, setChatInput] = useState('');

  const [form, setForm] = useState<FormData>({
    workMode: '', jobTitle: '', companyName: '',
    pageType: '', pageCount: 5, urgency: '',
    brandName: '', tagline: '', website: '', primaryColor: '#F97316', logoUrl: '',
    targetCustomer: '', painPoint: '', dreamOutcome: '',
    name: '', email: '', phone: '', message: '',
  });

  const chatMutation = trpc.alma.chat.useMutation({
    onSuccess: (data) => {
      setChatMessages(prev => [...prev, { role: 'assistant', content: String(data.reply || "Let me help you with that!") }]);
    },
    onError: () => {
      setChatMessages(prev => [...prev, { role: 'assistant', content: "I'm here to help! What would you like to know?" }]);
    },
  });

  const notifyMutation = trpc.system.notifyOwner.useMutation();

  const TOTAL_STEPS = 5;

  const handleNext = () => {
    if (currentStep < TOTAL_STEPS) setCurrentStep(s => s + 1);
  };
  const handleBack = () => {
    if (currentStep > 1) setCurrentStep(s => s - 1);
  };

  const handleSubmit = async () => {
    // Notify owner
    notifyMutation.mutate({
      title: `New Studio Form Submission — ${form.brandName || form.name}`,
      content: `**Name:** ${form.name}\n**Email:** ${form.email}\n**Phone:** ${form.phone}\n**Company:** ${form.companyName || form.brandName}\n**Page Type:** ${form.pageType}\n**Page Count:** ${form.pageCount}\n**Urgency:** ${form.urgency}\n**Target Customer:** ${form.targetCustomer}\n**Pain Point:** ${form.painPoint}\n**Message:** ${form.message}`,
    });
    setSubmitted(true);
    toast.success('Form submitted!', { description: "We'll be in touch within 24 hours." });
  };

  const handleSendChat = () => {
    if (!chatInput.trim()) return;
    const msg = chatInput.trim();
    setChatMessages(prev => [...prev, { role: 'user', content: msg }]);
    setChatInput('');
    chatMutation.mutate({ messages: [...chatMessages.filter(m => m.role !== 'assistant' || chatMessages.indexOf(m) > 0).map(m => ({ role: m.role, content: m.content })), { role: 'user', content: msg }] });
  };

  const pricing = form.pageCount <= 10
    ? { setup: 495, monthly: 197, tier: 'Starter', label: '1–10 pages' }
    : form.pageCount <= 20
    ? { setup: 795, monthly: 267, tier: 'Pro', label: '11–20 pages' }
    : { setup: 795, monthly: form.pageCount * 25, tier: 'Unlimited', label: `${form.pageCount} pages @ $25/page/mo` };

  if (submitted) {
    return (
      <div style={{ background: B.bg, minHeight: '100vh', fontFamily: B.font }}>
        <div style={{ maxWidth: '600px', margin: '0 auto', padding: '120px 32px', textAlign: 'center' }}>
          <div style={{ width: '80px', height: '80px', background: '#DCFCE7', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 24px' }}>
            <CheckCircle size={40} color={B.green} />
          </div>
          <h1 style={{ fontFamily: B.font, fontWeight: 900, fontSize: '2.25rem', color: B.dark, margin: '0 0 16px', letterSpacing: '-0.02em' }}>
            You're All Set!
          </h1>
          <p style={{ fontFamily: B.font, fontSize: '17px', color: B.muted, lineHeight: 1.7, margin: '0 0 32px' }}>
            We've received your request for a <strong style={{ color: B.dark }}>{form.pageType || 'custom page'}</strong>. Our team will review your brief and reach out within <strong style={{ color: B.orange }}>24 hours</strong>.
          </p>
          <div style={{ background: B.white, borderRadius: '16px', padding: '24px', border: `1.5px solid ${B.border}`, marginBottom: '32px', textAlign: 'left' }}>
            <div style={{ fontFamily: B.font, fontWeight: 800, fontSize: '13px', color: B.orange, letterSpacing: '0.06em', textTransform: 'uppercase', marginBottom: '16px' }}>What Happens Next</div>
            {[
              { step: '1', text: 'Our team reviews your brief and prepares a custom proposal' },
              { step: '2', text: 'You receive a detailed scope, timeline, and pricing within 24 hours' },
              { step: '3', text: 'We schedule a 30-minute strategy call to align on your vision' },
              { step: '4', text: 'We build, you review, we launch — usually within 2 weeks' },
            ].map((item, i) => (
              <div key={i} style={{ display: 'flex', gap: '12px', alignItems: 'flex-start', marginBottom: i < 3 ? '12px' : 0 }}>
                <div style={{ width: '24px', height: '24px', background: B.orange, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, fontFamily: B.font, fontWeight: 900, fontSize: '12px', color: B.white }}>{item.step}</div>
                <span style={{ fontFamily: B.font, fontSize: '14px', color: B.dark3, lineHeight: 1.5 }}>{item.text}</span>
              </div>
            ))}
          </div>
          <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link href="/website-studio">
              <button style={{ background: B.orange, color: B.white, border: 'none', borderRadius: '50px', padding: '14px 28px', fontFamily: B.font, fontWeight: 800, fontSize: '15px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Wand2 size={15} /> Try the Studio Builder
              </button>
            </Link>
            <Link href="/">
              <button style={{ background: B.white, color: B.dark3, border: `1.5px solid ${B.border}`, borderRadius: '50px', padding: '14px 28px', fontFamily: B.font, fontWeight: 700, fontSize: '15px', cursor: 'pointer' }}>
                Back to Home
              </button>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div style={{ background: B.bg, minHeight: '100vh', fontFamily: B.font }}>
      {/* ── HERO HEADER ──────────────────────────────────────────────────────── */}
      <section style={{ background: B.white, borderBottom: `1px solid ${B.border}`, padding: '60px 32px 48px' }}>
        <div style={{ maxWidth: '800px', margin: '0 auto', textAlign: 'center' }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', background: B.orangeLight, border: `1px solid ${B.orangeBorder}`, borderRadius: '100px', padding: '6px 16px', marginBottom: '20px' }}>
            <Wand2 size={13} color={B.orange} />
            <span style={{ fontFamily: B.font, fontWeight: 700, fontSize: '12.5px', color: B.orange }}>Website Builder Studio — Request Form</span>
          </div>
          <h1 style={{ fontFamily: B.font, fontWeight: 900, fontSize: 'clamp(2rem, 4vw, 3rem)', color: B.dark, margin: '0 0 16px', letterSpacing: '-0.03em', lineHeight: 1.1 }}>
            Tell Us About Your<br />
            <span style={{ color: B.orange }}>Dream Page</span>
          </h1>
          <p style={{ fontFamily: B.font, fontSize: '16px', color: B.muted, margin: '0 0 32px', lineHeight: 1.7 }}>
            5 quick steps. We'll build you a custom, conversion-ready page that matches your brand and speaks directly to your ideal customer.
          </p>
          {/* Trust signals */}
          <div style={{ display: 'flex', gap: '24px', justifyContent: 'center', flexWrap: 'wrap' }}>
            {[
              { icon: <Clock size={14} color={B.orange} />, text: 'Response within 24 hours' },
              { icon: <Shield size={14} color={B.green} />, text: 'No commitment required' },
              { icon: <Star size={14} color='#F59E0B' />, text: '500+ pages delivered' },
            ].map((item, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                {item.icon}
                <span style={{ fontFamily: B.font, fontSize: '13px', color: B.dark3, fontWeight: 600 }}>{item.text}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── MAIN FORM ────────────────────────────────────────────────────────── */}
      <div style={{ maxWidth: '800px', margin: '0 auto', padding: '48px 32px 100px' }}>

        {/* Progress bar */}
        <div style={{ marginBottom: '40px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
            <span style={{ fontFamily: B.font, fontWeight: 700, fontSize: '13px', color: B.dark3 }}>Step {currentStep} of {TOTAL_STEPS}</span>
            <span style={{ fontFamily: B.font, fontWeight: 700, fontSize: '13px', color: B.orange }}>{Math.round((currentStep / TOTAL_STEPS) * 100)}% complete</span>
          </div>
          <div style={{ background: B.border, borderRadius: '100px', height: '6px', overflow: 'hidden' }}>
            <div style={{ width: `${(currentStep / TOTAL_STEPS) * 100}%`, height: '100%', background: `linear-gradient(90deg, ${B.orange}, #FB923C)`, borderRadius: '100px', transition: 'width 0.4s ease' }} />
          </div>
          {/* Step dots */}
          <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '12px' }}>
            {[
              { n: 1, label: 'About You' },
              { n: 2, label: 'What You Need' },
              { n: 3, label: 'Your Brand' },
              { n: 4, label: 'Your Customer' },
              { n: 5, label: 'Contact' },
            ].map(step => (
              <div key={step.n} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px' }}>
                <div style={{
                  width: '28px', height: '28px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center',
                  background: currentStep > step.n ? B.orange : currentStep === step.n ? B.orange : B.white,
                  border: `2px solid ${currentStep >= step.n ? B.orange : B.border}`,
                  fontFamily: B.font, fontWeight: 900, fontSize: '12px',
                  color: currentStep >= step.n ? B.white : B.light,
                  transition: 'all 0.2s ease',
                }}>
                  {currentStep > step.n ? <CheckCircle size={14} color="white" /> : step.n}
                </div>
                <span style={{ fontFamily: B.font, fontSize: '10.5px', color: currentStep === step.n ? B.orange : B.light, fontWeight: currentStep === step.n ? 700 : 500, whiteSpace: 'nowrap' }}>{step.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Form card */}
        <div style={{ background: B.white, borderRadius: '20px', padding: '40px', border: `1.5px solid ${B.border}`, boxShadow: '0 4px 24px rgba(0,0,0,0.06)', marginBottom: '20px' }}>

          {/* ── STEP 1: About You ─────────────────────────────────────────── */}
          {currentStep === 1 && (
            <div>
              <StepHeader icon="👋" title="About You" subtitle="Help us understand who we're building for" />

              <FormLabel>Are you building this for yourself or for work?</FormLabel>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px', marginBottom: '28px' }}>
                {([
                  ['personal', '🙋', 'Personal Project', 'My own business or side project'],
                  ['work', '💼', 'For Work / Client', 'My company, employer, or a client'],
                ] as const).map(([val, icon, label, desc]) => (
                  <ToggleCard key={val} selected={form.workMode === val} onClick={() => setForm({ ...form, workMode: val })}>
                    <div style={{ fontSize: '28px', marginBottom: '8px' }}>{icon}</div>
                    <div style={{ fontFamily: B.font, fontWeight: 800, fontSize: '14px', color: form.workMode === val ? B.orange : B.dark, marginBottom: '4px' }}>{label}</div>
                    <div style={{ fontFamily: B.font, fontSize: '12px', color: B.muted }}>{desc}</div>
                  </ToggleCard>
                ))}
              </div>

              {form.workMode === 'work' && (
                <div style={{ background: B.orangeLight, borderRadius: '14px', padding: '20px', border: `1px solid ${B.orangeBorder}`, marginBottom: '28px' }}>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                    <div>
                      <FormLabel>Your Job Title</FormLabel>
                      <select value={form.jobTitle} onChange={e => setForm({ ...form, jobTitle: e.target.value })} style={selectStyle}>
                        <option value="">Select your role...</option>
                        {JOB_TITLES.map(t => <option key={t} value={t}>{t}</option>)}
                      </select>
                    </div>
                    <div>
                      <FormLabel>Company Name</FormLabel>
                      <input value={form.companyName} onChange={e => setForm({ ...form, companyName: e.target.value })} placeholder="Your company name" style={inputStyle} />
                    </div>
                  </div>
                </div>
              )}

              <div style={{ background: B.bg, borderRadius: '14px', padding: '20px', border: `1px solid ${B.border}` }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '12px' }}>
                  <Sparkles size={16} color={B.orange} />
                  <span style={{ fontFamily: B.font, fontWeight: 700, fontSize: '13px', color: B.dark }}>Not sure what you need? Ask our AI assistant!</span>
                </div>
                <p style={{ fontFamily: B.font, fontSize: '13px', color: B.muted, margin: '0 0 12px' }}>
                  Describe your business and we'll recommend the perfect page type and structure.
                </p>
                <button onClick={() => setChatOpen(true)} style={{ background: B.orange, color: B.white, border: 'none', borderRadius: '50px', padding: '10px 20px', fontFamily: B.font, fontWeight: 700, fontSize: '13px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <MessageCircle size={14} /> Chat with AI Assistant
                </button>
              </div>
            </div>
          )}

          {/* ── STEP 2: What You Need ─────────────────────────────────────── */}
          {currentStep === 2 && (
            <div>
              <StepHeader icon="🎯" title="What Do You Need?" subtitle="Choose the type of page you want us to build" />

              <FormLabel>Page Type</FormLabel>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '10px', marginBottom: '28px' }}>
                {PAGE_TYPES.map(type => (
                  <div
                    key={type.id}
                    onClick={() => setForm({ ...form, pageType: type.id })}
                    style={{
                      borderRadius: '12px', padding: '14px 16px', cursor: 'pointer',
                      border: `2px solid ${form.pageType === type.id ? B.orange : B.border}`,
                      background: form.pageType === type.id ? B.orangeLight : B.white,
                      display: 'flex', alignItems: 'center', gap: '12px',
                      transition: 'all 0.12s ease',
                    }}
                    onMouseEnter={e => { if (form.pageType !== type.id) (e.currentTarget as HTMLDivElement).style.borderColor = B.orange; }}
                    onMouseLeave={e => { if (form.pageType !== type.id) (e.currentTarget as HTMLDivElement).style.borderColor = B.border; }}
                  >
                    <span style={{ fontSize: '22px', flexShrink: 0 }}>{type.icon}</span>
                    <div>
                      <div style={{ fontFamily: B.font, fontWeight: 700, fontSize: '13.5px', color: form.pageType === type.id ? B.orange : B.dark }}>{type.label}</div>
                      <div style={{ fontFamily: B.font, fontSize: '11.5px', color: B.muted }}>{type.desc}</div>
                    </div>
                    {form.pageType === type.id && <CheckCircle size={16} color={B.orange} style={{ marginLeft: 'auto', flexShrink: 0 }} />}
                  </div>
                ))}
              </div>

              {/* Page count */}
              <FormLabel>How many pages?</FormLabel>
              <div style={{ background: B.bg, borderRadius: '14px', padding: '20px', border: `1px solid ${B.border}`, marginBottom: '28px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                  <span style={{ fontFamily: B.font, fontSize: '13px', color: B.muted }}>Drag to set page count</span>
                  <span style={{ fontFamily: B.font, fontWeight: 900, fontSize: '24px', color: B.orange }}>{form.pageCount > 50 ? '50+' : form.pageCount}</span>
                </div>
                <input
                  type="range" min={1} max={55} value={form.pageCount}
                  onChange={e => setForm({ ...form, pageCount: Number(e.target.value) })}
                  style={{ width: '100%', accentColor: B.orange, cursor: 'pointer' }}
                />
                <div style={{ display: 'flex', justifyContent: 'space-between', fontFamily: B.font, fontSize: '11px', color: B.light, marginTop: '4px' }}>
                  <span>1</span><span>10</span><span>20</span><span>50+</span>
                </div>
                {/* Live pricing */}
                <div style={{ marginTop: '16px', background: B.navy, borderRadius: '10px', padding: '14px 16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div>
                    <div style={{ fontFamily: B.font, fontWeight: 700, fontSize: '11px', color: B.orange, letterSpacing: '0.06em', textTransform: 'uppercase', marginBottom: '4px' }}>{pricing.tier} — {pricing.label}</div>
                    <div style={{ fontFamily: B.font, fontWeight: 900, fontSize: '18px', color: B.white }}>${pricing.setup} setup + ${pricing.monthly}/mo</div>
                  </div>
                  <div style={{ fontFamily: B.font, fontSize: '11px', color: 'rgba(255,255,255,0.4)', textAlign: 'right' }}>
                    Pricing updates<br />as you drag
                  </div>
                </div>
              </div>

              {/* Urgency */}
              <FormLabel>How soon do you need this?</FormLabel>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '10px' }}>
                {URGENCY_OPTIONS.map(opt => (
                  <div
                    key={opt.id}
                    onClick={() => setForm({ ...form, urgency: opt.id })}
                    style={{
                      borderRadius: '12px', padding: '14px 10px', cursor: 'pointer', textAlign: 'center',
                      border: `2px solid ${form.urgency === opt.id ? opt.color : B.border}`,
                      background: form.urgency === opt.id ? `${opt.color}10` : B.white,
                      transition: 'all 0.12s',
                    }}
                  >
                    <div style={{ fontFamily: B.font, fontWeight: 800, fontSize: '14px', color: form.urgency === opt.id ? opt.color : B.dark, marginBottom: '4px' }}>{opt.label}</div>
                    <div style={{ fontFamily: B.font, fontSize: '11px', color: B.muted }}>{opt.desc}</div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ── STEP 3: Your Brand ────────────────────────────────────────── */}
          {currentStep === 3 && (
            <div>
              <StepHeader icon="🎨" title="Your Brand" subtitle="We'll match your exact visual identity" />

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '16px' }}>
                <div>
                  <FormLabel>Brand / Business Name</FormLabel>
                  <input value={form.brandName} onChange={e => setForm({ ...form, brandName: e.target.value })} placeholder="Your company name" style={inputStyle} />
                </div>
                <div>
                  <FormLabel>Tagline <span style={{ color: B.light, fontWeight: 400 }}>(optional)</span></FormLabel>
                  <input value={form.tagline} onChange={e => setForm({ ...form, tagline: e.target.value })} placeholder="Your brand tagline" style={inputStyle} />
                </div>
                <div>
                  <FormLabel>Current Website <span style={{ color: B.light, fontWeight: 400 }}>(optional)</span></FormLabel>
                  <input value={form.website} onChange={e => setForm({ ...form, website: e.target.value })} placeholder="https://yoursite.com" style={inputStyle} />
                </div>
                <div>
                  <FormLabel>Logo URL <span style={{ color: B.light, fontWeight: 400 }}>(optional)</span></FormLabel>
                  <input value={form.logoUrl} onChange={e => setForm({ ...form, logoUrl: e.target.value })} placeholder="https://yoursite.com/logo.png" style={inputStyle} />
                </div>
              </div>

              <div style={{ marginBottom: '24px' }}>
                <FormLabel>Primary Brand Color</FormLabel>
                <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                  <input type="color" value={form.primaryColor} onChange={e => setForm({ ...form, primaryColor: e.target.value })} style={{ width: '52px', height: '44px', borderRadius: '10px', border: `1.5px solid ${B.border}`, cursor: 'pointer', padding: '2px' }} />
                  <input value={form.primaryColor} onChange={e => setForm({ ...form, primaryColor: e.target.value })} placeholder="#F97316" style={{ ...inputStyle, flex: 1 }} />
                  <div style={{ width: '44px', height: '44px', background: form.primaryColor, borderRadius: '10px', border: `1.5px solid ${B.border}`, flexShrink: 0 }} />
                </div>
              </div>

              {/* Color presets */}
              <FormLabel>Quick Color Presets</FormLabel>
              <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '24px' }}>
                {[
                  ['#F97316', 'Orange'],
                  ['#3B82F6', 'Blue'],
                  ['#22C55E', 'Green'],
                  ['#8B5CF6', 'Purple'],
                  ['#EF4444', 'Red'],
                  ['#EC4899', 'Pink'],
                  ['#F59E0B', 'Amber'],
                  ['#111827', 'Black'],
                ].map(([color, name]) => (
                  <button
                    key={color}
                    onClick={() => setForm({ ...form, primaryColor: color })}
                    title={name}
                    style={{
                      width: '36px', height: '36px', background: color, borderRadius: '8px', border: `3px solid ${form.primaryColor === color ? B.dark : 'transparent'}`, cursor: 'pointer', transition: 'border-color 0.12s',
                    }}
                  />
                ))}
              </div>

              <div style={{ background: B.orangeLight, borderRadius: '14px', padding: '16px 20px', border: `1px solid ${B.orangeBorder}`, display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
                <Sparkles size={16} color={B.orange} style={{ flexShrink: 0, marginTop: '2px' }} />
                <div>
                  <div style={{ fontFamily: B.font, fontWeight: 700, fontSize: '13px', color: B.dark, marginBottom: '4px' }}>Pro Tip: Emulate a Site</div>
                  <div style={{ fontFamily: B.font, fontSize: '12.5px', color: B.muted, lineHeight: 1.6 }}>
                    In the full Studio Builder, you can paste any URL and we'll extract the exact colors, fonts, and design language automatically.
                    <Link href="/website-studio" style={{ color: B.orange, fontWeight: 700, marginLeft: '4px', textDecoration: 'none' }}>Try it →</Link>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ── STEP 4: Your Customer ─────────────────────────────────────── */}
          {currentStep === 4 && (
            <div>
              <StepHeader icon="🎯" title="Your Ideal Customer" subtitle="The more specific you are, the better the output" />

              <div style={{ marginBottom: '20px' }}>
                <FormLabel>Who is your target customer?</FormLabel>
                <textarea
                  value={form.targetCustomer}
                  onChange={e => setForm({ ...form, targetCustomer: e.target.value })}
                  placeholder="e.g. 45-year-old plumbing contractor in the Southeast US who owns 2-3 trucks and struggles to get consistent leads online..."
                  rows={3}
                  style={textareaStyle}
                />
              </div>

              <div style={{ marginBottom: '20px' }}>
                <FormLabel>What is their biggest pain point?</FormLabel>
                <textarea
                  value={form.painPoint}
                  onChange={e => setForm({ ...form, painPoint: e.target.value })}
                  placeholder="e.g. They waste money on ads that don't convert, their website looks outdated, and they're losing jobs to competitors with better online presence..."
                  rows={3}
                  style={textareaStyle}
                />
              </div>

              <div style={{ marginBottom: '28px' }}>
                <FormLabel>What is their dream outcome?</FormLabel>
                <textarea
                  value={form.dreamOutcome}
                  onChange={e => setForm({ ...form, dreamOutcome: e.target.value })}
                  placeholder="e.g. A steady stream of 5-10 qualified leads per week without spending hours on marketing, so they can focus on doing the work they love..."
                  rows={3}
                  style={textareaStyle}
                />
              </div>

              {/* ICP preview card */}
              {(form.targetCustomer || form.painPoint || form.dreamOutcome) && (
                <div style={{ background: B.navy, borderRadius: '14px', padding: '20px', border: `1px solid rgba(249,115,22,0.2)` }}>
                  <div style={{ fontFamily: B.font, fontWeight: 800, fontSize: '11px', color: B.orange, letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: '12px' }}>Your ICP Summary</div>
                  {form.targetCustomer && <div style={{ fontFamily: B.font, fontSize: '13px', color: 'rgba(255,255,255,0.8)', marginBottom: '8px', lineHeight: 1.5 }}><strong style={{ color: B.orange }}>Who:</strong> {form.targetCustomer.slice(0, 120)}{form.targetCustomer.length > 120 ? '...' : ''}</div>}
                  {form.painPoint && <div style={{ fontFamily: B.font, fontSize: '13px', color: 'rgba(255,255,255,0.8)', marginBottom: '8px', lineHeight: 1.5 }}><strong style={{ color: '#EF4444' }}>Pain:</strong> {form.painPoint.slice(0, 120)}{form.painPoint.length > 120 ? '...' : ''}</div>}
                  {form.dreamOutcome && <div style={{ fontFamily: B.font, fontSize: '13px', color: 'rgba(255,255,255,0.8)', lineHeight: 1.5 }}><strong style={{ color: B.green }}>Dream:</strong> {form.dreamOutcome.slice(0, 120)}{form.dreamOutcome.length > 120 ? '...' : ''}</div>}
                </div>
              )}
            </div>
          )}

          {/* ── STEP 5: Contact ───────────────────────────────────────────── */}
          {currentStep === 5 && (
            <div>
              <StepHeader icon="📬" title="How to Reach You" subtitle="We'll send your custom proposal here" />

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '16px' }}>
                <div>
                  <FormLabel>Your Name *</FormLabel>
                  <input value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} placeholder="First and last name" style={inputStyle} />
                </div>
                <div>
                  <FormLabel>Email Address *</FormLabel>
                  <input type="email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} placeholder="you@company.com" style={inputStyle} />
                </div>
                <div>
                  <FormLabel>Phone Number</FormLabel>
                  <input type="tel" value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} placeholder="(555) 000-0000" style={inputStyle} />
                </div>
              </div>

              <div style={{ marginBottom: '28px' }}>
                <FormLabel>Anything else we should know? <span style={{ color: B.light, fontWeight: 400 }}>(optional)</span></FormLabel>
                <textarea value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} placeholder="Special requirements, examples you love, things to avoid, deadline details..." rows={4} style={textareaStyle} />
              </div>

              {/* Summary card */}
              <div style={{ background: B.bg, borderRadius: '14px', padding: '20px', border: `1.5px solid ${B.border}`, marginBottom: '24px' }}>
                <div style={{ fontFamily: B.font, fontWeight: 800, fontSize: '13px', color: B.dark, marginBottom: '14px' }}>Order Summary</div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  {[
                    { label: 'Page Type', value: PAGE_TYPES.find(p => p.id === form.pageType)?.label || 'Not selected' },
                    { label: 'Page Count', value: `${form.pageCount} pages` },
                    { label: 'Timeline', value: URGENCY_OPTIONS.find(u => u.id === form.urgency)?.label || 'Not selected' },
                    { label: 'Brand', value: form.brandName || 'Not provided' },
                  ].map((row, i) => (
                    <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <span style={{ fontFamily: B.font, fontSize: '13px', color: B.muted }}>{row.label}</span>
                      <span style={{ fontFamily: B.font, fontWeight: 700, fontSize: '13px', color: B.dark }}>{row.value}</span>
                    </div>
                  ))}
                  <div style={{ borderTop: `1px solid ${B.border}`, paddingTop: '10px', marginTop: '4px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ fontFamily: B.font, fontWeight: 800, fontSize: '14px', color: B.dark }}>Estimated Investment</span>
                    <span style={{ fontFamily: B.font, fontWeight: 900, fontSize: '16px', color: B.orange }}>${pricing.setup} setup + ${pricing.monthly}/mo</span>
                  </div>
                </div>
              </div>

              <div style={{ background: B.orangeLight, borderRadius: '12px', padding: '14px 16px', border: `1px solid ${B.orangeBorder}`, marginBottom: '24px', display: 'flex', gap: '10px', alignItems: 'flex-start' }}>
                <Shield size={15} color={B.orange} style={{ flexShrink: 0, marginTop: '2px' }} />
                <span style={{ fontFamily: B.font, fontSize: '12.5px', color: B.dark3, lineHeight: 1.6 }}>
                  By submitting, you agree to be contacted about your project. No commitment required — this is just a request for a custom proposal.
                </span>
              </div>
            </div>
          )}

          {/* Navigation buttons */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '32px', paddingTop: '24px', borderTop: `1px solid ${B.border}` }}>
            <button
              onClick={handleBack}
              disabled={currentStep === 1}
              style={{ background: 'transparent', color: currentStep === 1 ? B.light : B.dark3, border: `1.5px solid ${currentStep === 1 ? B.border : B.dark3}`, borderRadius: '50px', padding: '12px 24px', fontFamily: B.font, fontWeight: 700, fontSize: '14px', cursor: currentStep === 1 ? 'not-allowed' : 'pointer', display: 'flex', alignItems: 'center', gap: '8px', opacity: currentStep === 1 ? 0.5 : 1 }}
            >
              <ArrowLeft size={14} /> Back
            </button>

            {currentStep < TOTAL_STEPS ? (
              <button
                onClick={handleNext}
                style={{ background: B.orange, color: B.white, border: 'none', borderRadius: '50px', padding: '13px 28px', fontFamily: B.font, fontWeight: 800, fontSize: '15px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px', boxShadow: `0 6px 24px rgba(249,115,22,0.35)` }}
              >
                Continue <ArrowRight size={15} />
              </button>
            ) : (
              <button
                onClick={handleSubmit}
                disabled={!form.name || !form.email}
                style={{ background: form.name && form.email ? B.orange : B.light, color: B.white, border: 'none', borderRadius: '50px', padding: '13px 28px', fontFamily: B.font, fontWeight: 800, fontSize: '15px', cursor: form.name && form.email ? 'pointer' : 'not-allowed', display: 'flex', alignItems: 'center', gap: '8px', boxShadow: form.name && form.email ? `0 6px 24px rgba(249,115,22,0.35)` : 'none' }}
              >
                <Send size={15} /> Submit My Request
              </button>
            )}
          </div>
        </div>

        {/* Side info */}
        <div style={{ background: B.white, borderRadius: '16px', padding: '28px', border: `1.5px solid ${B.border}`, boxShadow: '0 2px 12px rgba(0,0,0,0.04)' }}>
          <div style={{ fontFamily: B.font, fontWeight: 800, fontSize: '15px', color: B.dark, marginBottom: '16px' }}>Why Work With Us?</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {[
              { icon: <Wand2 size={15} color={B.orange} />, text: 'AI-powered generation — pages built in days, not months' },
              { icon: <Target size={15} color={B.green} />, text: 'ICP-calibrated copy that speaks directly to your ideal customer' },
              { icon: <Star size={15} color='#F59E0B' />, text: '500+ pages delivered across 20+ industries' },
              { icon: <Shield size={15} color='#8B5CF6' />, text: 'You own all source code after your first year' },
              { icon: <Phone size={15} color={"#3B82F6"} />, text: 'Dedicated support team available 7 days a week' },
            ].map((item, i) => (
              <div key={i} style={{ display: 'flex', gap: '10px', alignItems: 'flex-start' }}>
                <div style={{ flexShrink: 0, marginTop: '1px' }}>{item.icon}</div>
                <span style={{ fontFamily: B.font, fontSize: '13.5px', color: B.dark3, lineHeight: 1.5 }}>{item.text}</span>
              </div>
            ))}
          </div>
          <div style={{ marginTop: '20px', paddingTop: '16px', borderTop: `1px solid ${B.border}`, display: 'flex', gap: '12px' }}>
            <a href="tel:+18016248688" style={{ display: 'flex', alignItems: 'center', gap: '6px', textDecoration: 'none', color: B.dark3, fontFamily: B.font, fontSize: '13px', fontWeight: 600 }}>
              <Phone size={13} color={B.orange} /> 801-624-8688
            </a>
            <a href="mailto:sales@wastachgroiai.com" style={{ display: 'flex', alignItems: 'center', gap: '6px', textDecoration: 'none', color: B.dark3, fontFamily: B.font, fontSize: '13px', fontWeight: 600 }}>
              <Mail size={13} color={B.orange} /> Email Us
            </a>
          </div>
        </div>
      </div>
      {/* ── AI CHATBOT ───────────────────────────────────────────────────────── */}
      <div style={{ position: 'fixed', bottom: '24px', right: '24px', zIndex: 1000 }}>
        {chatOpen && (
          <div style={{ position: 'absolute', bottom: '72px', right: 0, width: '340px', background: B.white, borderRadius: '20px', boxShadow: '0 24px 80px rgba(0,0,0,0.18)', border: `1.5px solid ${B.border}`, overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
            <div style={{ background: B.navy, padding: '16px 20px', display: 'flex', alignItems: 'center', gap: '12px' }}>
              <div style={{ width: '36px', height: '36px', background: B.orange, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                <Bot size={18} color="white" />
              </div>
              <div>
                <div style={{ fontFamily: B.font, fontWeight: 800, fontSize: '14px', color: B.white }}>Studio AI Assistant</div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
                  <span style={{ width: '6px', height: '6px', background: B.green, borderRadius: '50%' }} />
                  <span style={{ fontFamily: B.font, fontSize: '11px', color: 'rgba(255,255,255,0.5)' }}>Online · Instant replies</span>
                </div>
              </div>
              <button onClick={() => setChatOpen(false)} style={{ marginLeft: 'auto', background: 'rgba(255,255,255,0.1)', border: 'none', borderRadius: '8px', color: 'rgba(255,255,255,0.6)', cursor: 'pointer', padding: '6px', display: 'flex' }}>
                <X size={14} />
              </button>
            </div>
            <div style={{ flex: 1, overflowY: 'auto', padding: '16px', display: 'flex', flexDirection: 'column', gap: '10px', maxHeight: '280px' }}>
              {chatMessages.map((msg, i) => (
                <div key={i} style={{ display: 'flex', justifyContent: msg.role === 'user' ? 'flex-end' : 'flex-start' }}>
                  <div style={{ maxWidth: '85%', padding: '10px 14px', borderRadius: msg.role === 'user' ? '14px 14px 4px 14px' : '14px 14px 14px 4px', background: msg.role === 'user' ? B.orange : B.bg, color: msg.role === 'user' ? B.white : B.dark, fontFamily: B.font, fontSize: '13px', lineHeight: 1.5 }}>
                    {msg.content}
                  </div>
                </div>
              ))}
              {chatMutation.isPending && (
                <div style={{ display: 'flex', justifyContent: 'flex-start' }}>
                  <div style={{ padding: '10px 14px', borderRadius: '14px 14px 14px 4px', background: B.bg, display: 'flex', gap: '4px', alignItems: 'center' }}>
                    {[0, 1, 2].map(j => <span key={j} style={{ width: '6px', height: '6px', background: B.light, borderRadius: '50%' }} />)}
                  </div>
                </div>
              )}
            </div>
            <div style={{ padding: '12px 16px', borderTop: `1px solid ${B.border}`, display: 'flex', gap: '8px' }}>
              <input value={chatInput} onChange={e => setChatInput(e.target.value)} onKeyDown={e => e.key === 'Enter' && handleSendChat()} placeholder="Ask anything..." style={{ ...inputStyle, flex: 1, padding: '10px 14px', fontSize: '13px' }} />
              <button onClick={handleSendChat} disabled={!chatInput.trim()} style={{ background: B.orange, border: 'none', borderRadius: '10px', padding: '10px 14px', cursor: 'pointer', display: 'flex', alignItems: 'center' }}>
                <Send size={14} color="white" />
              </button>
            </div>
          </div>
        )}
        <button onClick={() => setChatOpen(!chatOpen)} style={{ width: '56px', height: '56px', background: chatOpen ? B.dark : B.orange, border: 'none', borderRadius: '50%', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: `0 8px 32px rgba(249,115,22,0.45)`, transition: 'all 0.2s ease' }}>
          {chatOpen ? <X size={22} color="white" /> : <MessageCircle size={22} color="white" />}
        </button>
      </div>
    </div>
  );
}

// ─── Sub-Components ───────────────────────────────────────────────────────────
function StepHeader({ icon, title, subtitle }: { icon: string; title: string; subtitle: string }) {
  return (
    <div style={{ marginBottom: '28px' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '6px' }}>
        <span style={{ fontSize: '28px' }}>{icon}</span>
        <h2 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 900, fontSize: '22px', color: '#111827', margin: 0, letterSpacing: '-0.02em' }}>{title}</h2>
      </div>
      <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '14px', color: '#6B7280', margin: 0, lineHeight: 1.6 }}>{subtitle}</p>
    </div>
  );
}

function FormLabel({ children }: { children: React.ReactNode }) {
  return (
    <label style={{ display: 'block', fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: '13px', color: '#1F2937', marginBottom: '8px' }}>
      {children}
    </label>
  );
}

function ToggleCard({ selected, onClick, children }: { selected: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <div
      onClick={onClick}
      style={{
        borderRadius: '14px', padding: '20px', cursor: 'pointer', textAlign: 'center',
        border: `2px solid ${selected ? '#F97316' : '#E5E7EB'}`,
        background: selected ? '#FFF7ED' : '#FFFFFF',
        transition: 'all 0.15s ease',
        boxShadow: selected ? '0 0 0 4px rgba(249,115,22,0.1)' : '0 1px 4px rgba(0,0,0,0.04)',
        position: 'relative',
      }}
      onMouseEnter={e => { if (!selected) (e.currentTarget as HTMLDivElement).style.borderColor = '#F97316'; }}
      onMouseLeave={e => { if (!selected) (e.currentTarget as HTMLDivElement).style.borderColor = '#E5E7EB'; }}
    >
      {selected && (
        <div style={{ position: 'absolute', top: '10px', right: '10px', width: '20px', height: '20px', background: '#F97316', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <CheckCircle size={12} color="white" />
        </div>
      )}
      {children}
    </div>
  );
}
