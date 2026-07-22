/**
 * Sales Email Intelligence Generator — AI Growth Lab Tool
 */
import { useState } from 'react';
import { Link } from 'wouter';
import { ArrowRight, ArrowLeft, Mail, CheckCircle, Copy } from 'lucide-react';

const INDUSTRIES = ['Local Services', 'Contractor / Construction', 'Mortgage / Real Estate', 'Financial Services', 'Professional Services', 'Healthcare / Wellness', 'SaaS / Technology', 'Restaurant / Food & Beverage', 'E-Commerce / Retail', 'Other'];
const GOALS = ['Book a discovery call', 'Get a reply / response', 'Drive to a landing page', 'Offer a free resource', 'Re-engage cold leads', 'Follow up after a meeting'];
const TONES = ['Professional & authoritative', 'Friendly & conversational', 'Direct & concise', 'Story-driven & personal', 'Urgency-focused'];

function generateEmails(form: { businessName: string; industry: string; goal: string; tone: string; pain: string; offer: string }) {
  const { businessName: biz, industry, goal, pain, offer } = form;
  const b = biz || 'Better Business Partners';
  const p = pain || 'growing their business';
  const o = offer || 'a free strategy session';

  return [
    {
      subject: `Quick question about ${p.split(' ').slice(0, 4).join(' ')}...`,
      preview: 'Most businesses in your industry are leaving money on the table.',
      body: `Hi [First Name],

I work with ${industry.split(' ')[0]} businesses like yours, and I keep seeing the same problem: ${p}.

Most owners I talk to have tried [common solution] — but it rarely works because [reason].

At ${b}, we take a different approach. Instead of [generic tactic], we [specific differentiator].

The result? Our clients typically see [specific result] within [timeframe].

Would it make sense to spend 15 minutes to see if we could do the same for you?

I have a few spots open this week — just reply "yes" and I'll send over a link.

Best,
[Your Name]
${b}`,
    },
    {
      subject: `[${industry.split(' ')[0]} owners] Are you making this mistake?`,
      preview: 'This one thing is costing businesses like yours thousands per month.',
      body: `Hi [First Name],

Quick question: are you currently [doing common mistake related to pain]?

If so, you're not alone — 73% of ${industry.split(' ')[0]} businesses do this. And it's costing them [specific cost/consequence].

Here's what the top 10% do differently: [specific strategy or approach].

At ${b}, we help businesses like yours [achieve specific outcome] — without [common objection].

We're offering ${o} this month for qualified businesses. No pitch. No pressure. Just a real conversation about what's possible.

Interested? Just reply "tell me more" and I'll send over the details.

[Your Name]`,
    },
    {
      subject: `${biz || 'We'} helped [similar company] get [result] — here's how`,
      preview: 'A real case study from a business just like yours.',
      body: `Hi [First Name],

I wanted to share a quick story.

[Similar Company Name] was struggling with ${p}. They'd tried [previous solution] but weren't seeing results.

We worked with them to [specific action taken]. Within [timeframe], they saw:
• [Result 1]
• [Result 2]  
• [Result 3]

I think we could do something similar for [their company].

${o.charAt(0).toUpperCase() + o.slice(1)} — no cost, no obligation. Just 20 minutes to see if there's a fit.

Want to grab a time this week?

[Your Name]
${b}`,
    },
  ];
}

export default function SalesEmailGenerator() {
  const [step, setStep] = useState(0);
  const [form, setForm] = useState({ businessName: '', industry: '', goal: '', tone: '', pain: '', offer: '' });
  const [results, setResults] = useState<ReturnType<typeof generateEmails> | null>(null);
  const [copied, setCopied] = useState<number | null>(null);
  const set = (k: string, v: string) => setForm(f => ({ ...f, [k]: v }));
  const steps = ['Your Business', 'Your Message', 'Your Emails'];

  const handleNext = () => {
    if (step === 1) setResults(generateEmails(form));
    if (step < steps.length - 1) setStep(s => s + 1);
  };

  const copyEmail = (idx: number, text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(idx);
    setTimeout(() => setCopied(null), 2000);
  };

  const inputStyle: React.CSSProperties = { width: '100%', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.12)', borderRadius: '10px', padding: '12px 16px', color: 'white', fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '15px', outline: 'none', boxSizing: 'border-box' };
  const labelStyle: React.CSSProperties = { fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 600, fontSize: '13px', color: 'rgba(255,255,255,0.7)', display: 'block', marginBottom: '8px' };
  const chipStyle = (active: boolean): React.CSSProperties => ({ background: active ? 'rgba(249,115,22,0.15)' : 'rgba(255,255,255,0.03)', border: `1px solid ${active ? 'rgba(249,115,22,0.5)' : 'rgba(255,255,255,0.08)'}`, borderRadius: '10px', padding: '10px 14px', color: active ? '#F97316' : 'rgba(255,255,255,0.6)', fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '13px', cursor: 'pointer', textAlign: 'left' as const, transition: 'all 0.2s' });

  return (
    <div style={{ background: '#080810', minHeight: '100vh' }}>
      <div style={{ paddingTop: '80px' }}>
        <div style={{ background: 'linear-gradient(180deg, #0d0d1f 0%, #080810 100%)', padding: '60px 24px 40px', textAlign: 'center' }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', background: 'rgba(249,115,22,0.1)', border: '1px solid rgba(249,115,22,0.25)', borderRadius: '100px', padding: '6px 14px', marginBottom: '20px' }}>
            <Mail size={14} color="#F97316" />
            <span style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 600, fontSize: '13px', color: '#F97316' }}>AI-Powered · Sales Intelligence</span>
          </div>
          <h1 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 800, fontSize: 'clamp(28px, 5vw, 48px)', color: 'white', margin: '0 0 16px', lineHeight: 1.1 }}>
            Sales Email <span style={{ background: 'linear-gradient(135deg, #F97316, #fb923c)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>Intelligence Generator</span>
          </h1>
          <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '18px', color: 'rgba(255,255,255,0.6)', maxWidth: '560px', margin: '0 auto 32px', lineHeight: 1.6 }}>
            Generate 3 high-converting sales emails tailored to your industry, audience, and goal — ready to send in minutes.
          </p>
          <div style={{ display: 'flex', justifyContent: 'center', gap: '8px' }}>
            {steps.map((s, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <div style={{ width: '28px', height: '28px', borderRadius: '50%', background: i <= step ? '#F97316' : 'rgba(255,255,255,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: '12px', color: i <= step ? 'white' : 'rgba(255,255,255,0.4)' }}>
                  {i < step ? <CheckCircle size={14} /> : i + 1}
                </div>
                <span style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '12px', color: i <= step ? 'rgba(255,255,255,0.8)' : 'rgba(255,255,255,0.3)' }}>{s}</span>
                {i < steps.length - 1 && <div style={{ width: '24px', height: '1px', background: i < step ? '#F97316' : 'rgba(255,255,255,0.15)' }} />}
              </div>
            ))}
          </div>
        </div>

        <div style={{ maxWidth: '720px', margin: '0 auto', padding: '0 24px 80px' }}>
          <div style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '20px', padding: '40px' }}>

            {step === 0 && (
              <div>
                <h2 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: '22px', color: 'white', marginBottom: '24px' }}>About your business</h2>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                  <div><label style={labelStyle}>Business Name</label><input value={form.businessName} onChange={e => set('businessName', e.target.value)} placeholder="e.g. Smith Financial Group" style={inputStyle} /></div>
                  <div><label style={labelStyle}>Industry</label>
                    <select value={form.industry} onChange={e => set('industry', e.target.value)} style={{ ...inputStyle, color: form.industry ? 'white' : 'rgba(255,255,255,0.4)' }}>
                      <option value="">Select your industry...</option>
                      {INDUSTRIES.map(i => <option key={i} value={i} style={{ background: '#1a1a2e' }}>{i}</option>)}
                    </select>
                  </div>
                  <div><label style={labelStyle}>Email Goal</label>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                      {GOALS.map(g => <button key={g} onClick={() => set('goal', g)} style={chipStyle(form.goal === g)}>{g}</button>)}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {step === 1 && (
              <div>
                <h2 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: '22px', color: 'white', marginBottom: '24px' }}>Your message details</h2>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                  <div><label style={labelStyle}>Prospect's #1 Pain Point</label><input value={form.pain} onChange={e => set('pain', e.target.value)} placeholder="e.g. Not enough qualified leads coming in each month" style={inputStyle} /></div>
                  <div><label style={labelStyle}>Your Offer / CTA</label><input value={form.offer} onChange={e => set('offer', e.target.value)} placeholder="e.g. a free 20-minute strategy call" style={inputStyle} /></div>
                  <div><label style={labelStyle}>Email Tone</label>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                      {TONES.map(t => <button key={t} onClick={() => set('tone', t)} style={chipStyle(form.tone === t)}>{t}</button>)}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {step === 2 && results && (
              <div>
                <h2 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: '22px', color: 'white', marginBottom: '8px' }}>Your 3 Sales Emails</h2>
                <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '14px', color: 'rgba(255,255,255,0.5)', marginBottom: '24px' }}>Personalized for {form.businessName || 'your business'}. Edit and send.</p>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                  {results.map((email, idx) => (
                    <div key={idx} style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '14px', padding: '20px' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '12px' }}>
                        <div>
                          <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: '11px', color: '#F97316', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: '4px' }}>Email {idx + 1}</div>
                          <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: '15px', color: 'white' }}>Subject: {email.subject}</div>
                          <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '12px', color: 'rgba(255,255,255,0.4)', marginTop: '2px' }}>Preview: {email.preview}</div>
                        </div>
                        <button onClick={() => copyEmail(idx, `Subject: ${email.subject}\n\n${email.body}`)} style={{ display: 'flex', alignItems: 'center', gap: '6px', background: copied === idx ? 'rgba(34,197,94,0.15)' : 'rgba(255,255,255,0.05)', border: `1px solid ${copied === idx ? 'rgba(34,197,94,0.4)' : 'rgba(255,255,255,0.12)'}`, borderRadius: '8px', padding: '6px 12px', color: copied === idx ? '#22C55E' : 'rgba(255,255,255,0.6)', fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '12px', cursor: 'pointer', flexShrink: 0 }}>
                          {copied === idx ? <CheckCircle size={12} /> : <Copy size={12} />} {copied === idx ? 'Copied' : 'Copy'}
                        </button>
                      </div>
                      <pre style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '13px', color: 'rgba(255,255,255,0.7)', lineHeight: 1.7, whiteSpace: 'pre-wrap', margin: 0, background: 'rgba(0,0,0,0.2)', borderRadius: '8px', padding: '16px' }}>{email.body}</pre>
                    </div>
                  ))}
                </div>
                <div style={{ marginTop: '32px', background: 'linear-gradient(135deg, rgba(249,115,22,0.12), rgba(249,115,22,0.05))', border: '1px solid rgba(249,115,22,0.25)', borderRadius: '16px', padding: '28px', textAlign: 'center' }}>
                  <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 800, fontSize: '20px', color: 'white', marginBottom: '8px' }}>Want a Full Email Sequence Built?</div>
                  <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '14px', color: 'rgba(255,255,255,0.6)', marginBottom: '20px' }}>We build complete 7–10 email sequences with automation, A/B testing, and CRM integration.</p>
                  <Link href="/request"><button style={{ background: 'linear-gradient(135deg, #F97316, #ea580c)', border: 'none', borderRadius: '12px', padding: '14px 32px', color: 'white', fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: '16px', cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: '8px' }}>Build My Email System <ArrowRight size={16} /></button></Link>
                </div>
              </div>
            )}

            {step < 2 && (
              <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '32px' }}>
                {step > 0 ? <button onClick={() => setStep(s => s - 1)} style={{ display: 'flex', alignItems: 'center', gap: '8px', background: 'transparent', border: '1px solid rgba(255,255,255,0.15)', borderRadius: '10px', padding: '12px 20px', color: 'rgba(255,255,255,0.6)', fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 600, fontSize: '14px', cursor: 'pointer' }}><ArrowLeft size={16} /> Back</button> : <div />}
                <button onClick={handleNext} style={{ display: 'flex', alignItems: 'center', gap: '8px', background: 'linear-gradient(135deg, #F97316, #ea580c)', border: 'none', borderRadius: '10px', padding: '12px 24px', color: 'white', fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: '14px', cursor: 'pointer' }}>
                  {step === 1 ? 'Generate My Emails' : 'Next'} <ArrowRight size={16} />
                </button>
              </div>
            )}
          </div>
          <div style={{ textAlign: 'center', marginTop: '24px' }}>
            <Link href="/ai-growth-lab" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '14px', color: 'rgba(255,255,255,0.4)', textDecoration: 'none' }}>← Back to AI Growth Lab</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
