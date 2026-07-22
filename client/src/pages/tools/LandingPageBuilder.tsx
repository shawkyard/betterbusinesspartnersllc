/**
 * Landing Page Builder — AI Growth Lab Tool
 * Generates a complete landing page outline for the user's highest-value audience
 */
import { useState } from 'react';
import { Link } from 'wouter';
import { ArrowRight, ArrowLeft, FileText, CheckCircle, Copy, Download, Zap, Target, Users } from 'lucide-react';

const INDUSTRIES = [
  'Local Services (plumbing, HVAC, cleaning, etc.)',
  'Contractor / Construction',
  'Mortgage / Real Estate',
  'Financial Services',
  'Professional Services (legal, accounting, consulting)',
  'Healthcare / Wellness',
  'SaaS / Technology',
  'Restaurant / Food & Beverage',
  'E-Commerce / Retail',
  'Other',
];

const AUDIENCES = [
  'Homeowners needing repairs',
  'Small business owners',
  'First-time buyers',
  'High-income professionals',
  'Seniors / retirees',
  'Young families',
  'Entrepreneurs / startups',
  'Corporate / enterprise buyers',
  'Local community members',
  'Other',
];

const GOALS = [
  'Generate phone call leads',
  'Capture email leads',
  'Book consultations / appointments',
  'Sell a product or service directly',
  'Build an email list',
  'Drive foot traffic to a location',
];

function generateLandingPage(form: {
  businessName: string;
  industry: string;
  audience: string;
  mainGoal: string;
  topPain: string;
  mainBenefit: string;
  offer: string;
  email: string;
}) {
  const { businessName, industry, audience, mainGoal, topPain, mainBenefit, offer } = form;
  const biz = businessName || 'Your Business';
  const aud = audience || 'your ideal customers';
  const pain = topPain || 'their biggest challenge';
  const benefit = mainBenefit || 'real, measurable results';
  const offerText = offer || 'a free consultation';

  return {
    headline: `Stop Losing ${aud.split(' ')[0] || 'Customers'} to ${pain.split(' ').slice(0, 3).join(' ')} — ${biz} Has the Answer`,
    subheadline: `${biz} helps ${aud} achieve ${benefit} — without the hassle, guesswork, or wasted time.`,
    heroSection: {
      title: 'Hero Section',
      content: [
        `Headline: "Stop Losing ${aud} to ${pain}"`,
        `Subheadline: "${biz} helps ${aud} get ${benefit} — fast, proven, and guaranteed."`,
        `Primary CTA Button: "${mainGoal.includes('call') ? 'Call Now — Free Consultation' : mainGoal.includes('email') ? 'Get Your Free Report' : 'Book Your Free Strategy Call'}"`,
        `Trust indicators: "50+ clients served | 4.9★ rating | No contracts"`,
        `Hero image: Show a happy customer or your team in action`,
      ],
    },
    painSection: {
      title: 'Pain / Problem Section',
      content: [
        `Section headline: "Sound Familiar?"`,
        `Pain point 1: "${pain}"`,
        `Pain point 2: "Wasting money on solutions that don't work"`,
        `Pain point 3: "Not knowing who to trust or where to start"`,
        `Transition: "You're not alone — and there's a better way."`,
      ],
    },
    solutionSection: {
      title: 'Solution / How It Works',
      content: [
        `Section headline: "Here's How ${biz} Fixes This"`,
        `Step 1: "Tell us about your situation — free, no obligation"`,
        `Step 2: "We build a custom plan for your specific needs"`,
        `Step 3: "You get ${benefit} — backed by our guarantee"`,
        `CTA: "${offerText.charAt(0).toUpperCase() + offerText.slice(1)}"`,
      ],
    },
    benefitsSection: {
      title: 'Benefits / Features',
      content: [
        `Benefit 1: "${benefit}"`,
        `Benefit 2: "No long-term contracts — cancel anytime"`,
        `Benefit 3: "Dedicated support from a real person"`,
        `Benefit 4: "Results in 30 days or we make it right"`,
        `Benefit 5: "Trusted by ${industry.split(' ')[0]} businesses across Utah"`,
      ],
    },
    socialProof: {
      title: 'Social Proof / Testimonials',
      content: [
        `Testimonial 1: "[Customer name] — '[biz] helped us get [result] in just [timeframe]. Best investment we made.'`,
        `Testimonial 2: "★★★★★ — 'I was skeptical at first, but the results speak for themselves. Highly recommend.'`,
        `Stats bar: "50+ clients | $2M+ in client revenue generated | 4.9★ average rating"`,
      ],
    },
    offerSection: {
      title: 'Offer / CTA Section',
      content: [
        `Headline: "Ready to Get ${benefit}?"`,
        `Offer: "${offerText.charAt(0).toUpperCase() + offerText.slice(1)} — No Cost, No Obligation"`,
        `What they get: "A 30-minute strategy session | Custom growth plan | Clear next steps"`,
        `Urgency: "We only take on 5 new clients per month — spots are limited"`,
        `CTA Button: "${mainGoal.includes('call') ? 'Call 801-624-8688 Now' : 'Claim Your Free Session →'}"`,
      ],
    },
    faqSection: {
      title: 'FAQ Section',
      content: [
        `Q: "How quickly will I see results?"`,
        `A: "Most clients see measurable improvement within the first 30 days."`,
        `Q: "What does it cost?"`,
        `A: "We offer flexible pricing starting at $X/mo — far less than hiring in-house."`,
        `Q: "What if it doesn't work for my business?"`,
        `A: "We offer a satisfaction guarantee. If you're not happy, we make it right."`,
      ],
    },
    footer: {
      title: 'Footer CTA',
      content: [
        `Final headline: "Don't Wait — Your Competitors Are Already Using This"`,
        `CTA: "Get Started Today →"`,
        `Contact: "Questions? Call 801-624-8688 or email sales@wastachgroiai.com"`,
      ],
    },
  };
}

export default function LandingPageBuilder() {
  const [step, setStep] = useState(0);
  const [form, setForm] = useState({
    businessName: '',
    industry: '',
    audience: '',
    mainGoal: '',
    topPain: '',
    mainBenefit: '',
    offer: '',
    email: '',
  });
  const [result, setResult] = useState<ReturnType<typeof generateLandingPage> | null>(null);
  const [copied, setCopied] = useState(false);

  const set = (key: string, value: string) => setForm(f => ({ ...f, [key]: value }));

  const steps = ['Your Business', 'Your Audience', 'Your Offer', 'Your Results'];

  const handleNext = () => {
    if (step < steps.length - 1) {
      if (step === 2) {
        setResult(generateLandingPage(form));
      }
      setStep(s => s + 1);
    }
  };

  const handleCopy = () => {
    if (!result) return;
    const text = Object.values(result).map(section => {
      if (typeof section === 'string') return section;
      return `\n## ${section.title}\n${section.content.join('\n')}`;
    }).join('\n');
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const isLastStep = step === steps.length - 1;

  return (
    <div style={{ background: '#080810', minHeight: '100vh' }}>
      <div style={{ paddingTop: '80px' }}>
        {/* Header */}
        <div style={{ background: 'linear-gradient(180deg, #0d0d1f 0%, #080810 100%)', padding: '60px 24px 40px', textAlign: 'center' }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', background: 'rgba(249,115,22,0.1)', border: '1px solid rgba(249,115,22,0.25)', borderRadius: '100px', padding: '6px 14px', marginBottom: '20px' }}>
            <FileText size={14} color="#F97316" />
            <span style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 600, fontSize: '13px', color: '#F97316' }}>AI-Powered · AI Growth Lab Tool</span>
          </div>
          <h1 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 800, fontSize: 'clamp(28px, 5vw, 48px)', color: 'white', margin: '0 0 16px', lineHeight: 1.1 }}>
            Landing Page <span style={{ background: 'linear-gradient(135deg, #F97316, #fb923c)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>Builder</span>
          </h1>
          <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '18px', color: 'rgba(255,255,255,0.6)', maxWidth: '560px', margin: '0 auto 32px', lineHeight: 1.6 }}>
            Generate a complete landing page outline for your highest-value audience — headline, sections, CTAs, and copy — in 2 minutes.
          </p>

          {/* Progress */}
          <div style={{ display: 'flex', justifyContent: 'center', gap: '8px', marginBottom: '8px' }}>
            {steps.map((s, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <div style={{ width: '28px', height: '28px', borderRadius: '50%', background: i <= step ? '#F97316' : 'rgba(255,255,255,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: '12px', color: i <= step ? 'white' : 'rgba(255,255,255,0.4)', transition: 'all 0.3s' }}>
                  {i < step ? <CheckCircle size={14} /> : i + 1}
                </div>
                <span style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '12px', color: i <= step ? 'rgba(255,255,255,0.8)' : 'rgba(255,255,255,0.3)' }}>{s}</span>
                {i < steps.length - 1 && <div style={{ width: '24px', height: '1px', background: i < step ? '#F97316' : 'rgba(255,255,255,0.15)' }} />}
              </div>
            ))}
          </div>
        </div>

        {/* Form */}
        <div style={{ maxWidth: '720px', margin: '0 auto', padding: '0 24px 80px' }}>
          <div style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '20px', padding: '40px' }}>

            {/* Step 0: Business Info */}
            {step === 0 && (
              <div>
                <h2 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: '22px', color: 'white', marginBottom: '8px' }}>Tell us about your business</h2>
                <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '14px', color: 'rgba(255,255,255,0.5)', marginBottom: '32px' }}>We'll use this to personalize your landing page outline.</p>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                  <div>
                    <label style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 600, fontSize: '13px', color: 'rgba(255,255,255,0.7)', display: 'block', marginBottom: '8px' }}>Business Name</label>
                    <input value={form.businessName} onChange={e => set('businessName', e.target.value)} placeholder="e.g. Smith Plumbing Co." style={{ width: '100%', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.12)', borderRadius: '10px', padding: '12px 16px', color: 'white', fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '15px', outline: 'none', boxSizing: 'border-box' }} />
                  </div>
                  <div>
                    <label style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 600, fontSize: '13px', color: 'rgba(255,255,255,0.7)', display: 'block', marginBottom: '8px' }}>Industry</label>
                    <select value={form.industry} onChange={e => set('industry', e.target.value)} style={{ width: '100%', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.12)', borderRadius: '10px', padding: '12px 16px', color: form.industry ? 'white' : 'rgba(255,255,255,0.4)', fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '15px', outline: 'none', boxSizing: 'border-box' }}>
                      <option value="">Select your industry...</option>
                      {INDUSTRIES.map(i => <option key={i} value={i} style={{ background: '#1a1a2e' }}>{i}</option>)}
                    </select>
                  </div>
                  <div>
                    <label style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 600, fontSize: '13px', color: 'rgba(255,255,255,0.7)', display: 'block', marginBottom: '8px' }}>Primary Goal of This Landing Page</label>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                      {GOALS.map(g => (
                        <button key={g} onClick={() => set('mainGoal', g)} style={{ background: form.mainGoal === g ? 'rgba(249,115,22,0.15)' : 'rgba(255,255,255,0.03)', border: `1px solid ${form.mainGoal === g ? 'rgba(249,115,22,0.5)' : 'rgba(255,255,255,0.08)'}`, borderRadius: '10px', padding: '10px 14px', color: form.mainGoal === g ? '#F97316' : 'rgba(255,255,255,0.6)', fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '13px', cursor: 'pointer', textAlign: 'left', transition: 'all 0.2s' }}>
                          {g}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Step 1: Audience */}
            {step === 1 && (
              <div>
                <h2 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: '22px', color: 'white', marginBottom: '8px' }}>Who is this page for?</h2>
                <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '14px', color: 'rgba(255,255,255,0.5)', marginBottom: '32px' }}>The more specific you are, the better your landing page will convert.</p>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                  <div>
                    <label style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 600, fontSize: '13px', color: 'rgba(255,255,255,0.7)', display: 'block', marginBottom: '8px' }}>Target Audience</label>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                      {AUDIENCES.map(a => (
                        <button key={a} onClick={() => set('audience', a)} style={{ background: form.audience === a ? 'rgba(249,115,22,0.15)' : 'rgba(255,255,255,0.03)', border: `1px solid ${form.audience === a ? 'rgba(249,115,22,0.5)' : 'rgba(255,255,255,0.08)'}`, borderRadius: '10px', padding: '10px 14px', color: form.audience === a ? '#F97316' : 'rgba(255,255,255,0.6)', fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '13px', cursor: 'pointer', textAlign: 'left', transition: 'all 0.2s' }}>
                          {a}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div>
                    <label style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 600, fontSize: '13px', color: 'rgba(255,255,255,0.7)', display: 'block', marginBottom: '8px' }}>Their #1 Pain Point</label>
                    <input value={form.topPain} onChange={e => set('topPain', e.target.value)} placeholder="e.g. Can't find a reliable contractor they can trust" style={{ width: '100%', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.12)', borderRadius: '10px', padding: '12px 16px', color: 'white', fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '15px', outline: 'none', boxSizing: 'border-box' }} />
                  </div>
                  <div>
                    <label style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 600, fontSize: '13px', color: 'rgba(255,255,255,0.7)', display: 'block', marginBottom: '8px' }}>Main Benefit You Deliver</label>
                    <input value={form.mainBenefit} onChange={e => set('mainBenefit', e.target.value)} placeholder="e.g. A fixed, leak-free home in 24 hours or less" style={{ width: '100%', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.12)', borderRadius: '10px', padding: '12px 16px', color: 'white', fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '15px', outline: 'none', boxSizing: 'border-box' }} />
                  </div>
                </div>
              </div>
            )}

            {/* Step 2: Offer */}
            {step === 2 && (
              <div>
                <h2 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: '22px', color: 'white', marginBottom: '8px' }}>What's your offer?</h2>
                <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '14px', color: 'rgba(255,255,255,0.5)', marginBottom: '32px' }}>A strong offer is the difference between a visitor and a lead.</p>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                  <div>
                    <label style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 600, fontSize: '13px', color: 'rgba(255,255,255,0.7)', display: 'block', marginBottom: '8px' }}>Your Lead Magnet / Offer</label>
                    <input value={form.offer} onChange={e => set('offer', e.target.value)} placeholder="e.g. Free 30-minute strategy call, Free site audit, Free estimate" style={{ width: '100%', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.12)', borderRadius: '10px', padding: '12px 16px', color: 'white', fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '15px', outline: 'none', boxSizing: 'border-box' }} />
                  </div>
                  <div>
                    <label style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 600, fontSize: '13px', color: 'rgba(255,255,255,0.7)', display: 'block', marginBottom: '8px' }}>Your Email (to receive the full outline)</label>
                    <input type="email" value={form.email} onChange={e => set('email', e.target.value)} placeholder="you@yourbusiness.com" style={{ width: '100%', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.12)', borderRadius: '10px', padding: '12px 16px', color: 'white', fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '15px', outline: 'none', boxSizing: 'border-box' }} />
                  </div>
                  <div style={{ background: 'rgba(249,115,22,0.08)', border: '1px solid rgba(249,115,22,0.2)', borderRadius: '12px', padding: '16px' }}>
                    <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: '13px', color: '#F97316', marginBottom: '8px' }}>What you'll get:</div>
                    {['Complete 8-section landing page outline', 'AI-written headline and subheadline', 'Pain, solution, and benefit sections', 'CTA and offer copy', 'FAQ section template', 'Footer CTA'].map(item => (
                      <div key={item} style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px' }}>
                        <CheckCircle size={13} color="#22C55E" />
                        <span style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '13px', color: 'rgba(255,255,255,0.7)' }}>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Step 3: Results */}
            {step === 3 && result && (
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
                  <div>
                    <h2 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: '22px', color: 'white', margin: '0 0 4px' }}>Your Landing Page Outline</h2>
                    <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '14px', color: 'rgba(255,255,255,0.5)', margin: 0 }}>Personalized for {form.businessName || 'your business'}</p>
                  </div>
                  <button onClick={handleCopy} style={{ display: 'flex', alignItems: 'center', gap: '6px', background: copied ? 'rgba(34,197,94,0.15)' : 'rgba(249,115,22,0.15)', border: `1px solid ${copied ? 'rgba(34,197,94,0.4)' : 'rgba(249,115,22,0.4)'}`, borderRadius: '10px', padding: '8px 16px', color: copied ? '#22C55E' : '#F97316', fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 600, fontSize: '13px', cursor: 'pointer' }}>
                    {copied ? <CheckCircle size={14} /> : <Copy size={14} />}
                    {copied ? 'Copied!' : 'Copy All'}
                  </button>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                  {/* Headline preview */}
                  <div style={{ background: 'rgba(249,115,22,0.08)', border: '1px solid rgba(249,115,22,0.25)', borderRadius: '14px', padding: '20px' }}>
                    <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: '11px', color: '#F97316', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: '8px' }}>Suggested Headline</div>
                    <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: '18px', color: 'white', lineHeight: 1.3 }}>{result.headline}</div>
                    <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '14px', color: 'rgba(255,255,255,0.6)', marginTop: '8px', lineHeight: 1.5 }}>{result.subheadline}</div>
                  </div>

                  {/* Sections */}
                  {[result.heroSection, result.painSection, result.solutionSection, result.benefitsSection, result.socialProof, result.offerSection, result.faqSection, result.footer].map((section, idx) => (
                    <div key={idx} style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '14px', padding: '20px' }}>
                      <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: '11px', color: 'rgba(255,255,255,0.4)', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: '12px' }}>Section {idx + 1} — {section.title}</div>
                      {section.content.map((line, li) => (
                        <div key={li} style={{ display: 'flex', alignItems: 'flex-start', gap: '8px', marginBottom: '8px' }}>
                          <div style={{ width: '5px', height: '5px', borderRadius: '50%', background: '#F97316', marginTop: '7px', flexShrink: 0 }} />
                          <span style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '13px', color: 'rgba(255,255,255,0.75)', lineHeight: 1.5 }}>{line}</span>
                        </div>
                      ))}
                    </div>
                  ))}
                </div>

                {/* CTA */}
                <div style={{ marginTop: '32px', background: 'linear-gradient(135deg, rgba(249,115,22,0.12), rgba(249,115,22,0.05))', border: '1px solid rgba(249,115,22,0.25)', borderRadius: '16px', padding: '28px', textAlign: 'center' }}>
                  <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 800, fontSize: '20px', color: 'white', marginBottom: '8px' }}>Want This Built for Your Business?</div>
                  <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '14px', color: 'rgba(255,255,255,0.6)', marginBottom: '20px' }}>Better Business Partners can turn this outline into a live, converting landing page — with AI chatbot, lead capture, and analytics built in.</p>
                  <Link href="/request">
                    <button style={{ background: 'linear-gradient(135deg, #F97316, #ea580c)', border: 'none', borderRadius: '12px', padding: '14px 32px', color: 'white', fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: '16px', cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
                      Build My Landing Page <ArrowRight size={16} />
                    </button>
                  </Link>
                </div>
              </div>
            )}

            {/* Navigation */}
            {!isLastStep && (
              <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '32px' }}>
                {step > 0 ? (
                  <button onClick={() => setStep(s => s - 1)} style={{ display: 'flex', alignItems: 'center', gap: '8px', background: 'transparent', border: '1px solid rgba(255,255,255,0.15)', borderRadius: '10px', padding: '12px 20px', color: 'rgba(255,255,255,0.6)', fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 600, fontSize: '14px', cursor: 'pointer' }}>
                    <ArrowLeft size={16} /> Back
                  </button>
                ) : <div />}
                <button onClick={handleNext} style={{ display: 'flex', alignItems: 'center', gap: '8px', background: 'linear-gradient(135deg, #F97316, #ea580c)', border: 'none', borderRadius: '10px', padding: '12px 24px', color: 'white', fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: '14px', cursor: 'pointer' }}>
                  {step === 2 ? 'Generate My Landing Page' : 'Next'} <ArrowRight size={16} />
                </button>
              </div>
            )}
          </div>

          <div style={{ textAlign: 'center', marginTop: '24px' }}>
            <Link href="/ai-growth-lab" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '14px', color: 'rgba(255,255,255,0.4)', textDecoration: 'none' }}>
              ← Back to AI Growth Lab
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
