/**
 * GenericAITool — Reusable wrapper for AI Growth Lab tools
 * Used for tools that follow the same 3-step pattern: Info → Details → Results
 */
import { useState } from 'react';
import { Link } from 'wouter';
import { ArrowRight, ArrowLeft, CheckCircle } from 'lucide-react';

export interface ToolField {
  key: string;
  label: string;
  type: 'text' | 'textarea' | 'select' | 'chips';
  placeholder?: string;
  options?: string[];
}

export interface ToolStep {
  title: string;
  subtitle: string;
  fields: ToolField[];
}

export interface ToolResult {
  sections: { title: string; items: string[] }[];
  ctaTitle: string;
  ctaDesc: string;
  ctaHref: string;
  ctaLabel: string;
}

interface Props {
  icon: React.ReactNode;
  badge: string;
  title: string;
  titleHighlight: string;
  description: string;
  steps: ToolStep[];
  generateResult: (form: Record<string, string>) => ToolResult;
}

export default function GenericAITool({ icon, badge, title, titleHighlight, description, steps, generateResult }: Props) {
  const [step, setStep] = useState(0);
  const [form, setForm] = useState<Record<string, string>>({});
  const [result, setResult] = useState<ToolResult | null>(null);

  const set = (k: string, v: string) => setForm(f => ({ ...f, [k]: v }));
  const allSteps = [...steps, { title: 'Your Results', subtitle: '', fields: [] }];

  const handleNext = () => {
    if (step === steps.length - 1) {
      setResult(generateResult(form));
    }
    if (step < allSteps.length - 1) setStep(s => s + 1);
  };

  const inputStyle: React.CSSProperties = { width: '100%', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.12)', borderRadius: '10px', padding: '12px 16px', color: 'white', fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '15px', outline: 'none', boxSizing: 'border-box' };
  const labelStyle: React.CSSProperties = { fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 600, fontSize: '13px', color: 'rgba(255,255,255,0.7)', display: 'block', marginBottom: '8px' };
  const chipStyle = (active: boolean): React.CSSProperties => ({ background: active ? 'rgba(249,115,22,0.15)' : 'rgba(255,255,255,0.03)', border: `1px solid ${active ? 'rgba(249,115,22,0.5)' : 'rgba(255,255,255,0.08)'}`, borderRadius: '10px', padding: '10px 14px', color: active ? '#F97316' : 'rgba(255,255,255,0.6)', fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '13px', cursor: 'pointer', textAlign: 'left' as const, transition: 'all 0.2s' });

  const isResultStep = step === allSteps.length - 1;

  return (
    <div style={{ background: '#080810', minHeight: '100vh' }}>
      <div style={{ paddingTop: '80px' }}>
        <div style={{ background: 'linear-gradient(180deg, #0d0d1f 0%, #080810 100%)', padding: '60px 24px 40px', textAlign: 'center' }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', background: 'rgba(249,115,22,0.1)', border: '1px solid rgba(249,115,22,0.25)', borderRadius: '100px', padding: '6px 14px', marginBottom: '20px' }}>
            {icon}
            <span style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 600, fontSize: '13px', color: '#F97316' }}>{badge}</span>
          </div>
          <h1 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 800, fontSize: 'clamp(28px, 5vw, 48px)', color: 'white', margin: '0 0 16px', lineHeight: 1.1 }}>
            {title} <span style={{ background: 'linear-gradient(135deg, #F97316, #fb923c)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>{titleHighlight}</span>
          </h1>
          <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '18px', color: 'rgba(255,255,255,0.6)', maxWidth: '560px', margin: '0 auto 32px', lineHeight: 1.6 }}>{description}</p>
          <div style={{ display: 'flex', justifyContent: 'center', gap: '8px' }}>
            {allSteps.map((s, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <div style={{ width: '28px', height: '28px', borderRadius: '50%', background: i <= step ? '#F97316' : 'rgba(255,255,255,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: '12px', color: i <= step ? 'white' : 'rgba(255,255,255,0.4)' }}>
                  {i < step ? <CheckCircle size={14} /> : i + 1}
                </div>
                <span style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '12px', color: i <= step ? 'rgba(255,255,255,0.8)' : 'rgba(255,255,255,0.3)' }}>{s.title}</span>
                {i < allSteps.length - 1 && <div style={{ width: '24px', height: '1px', background: i < step ? '#F97316' : 'rgba(255,255,255,0.15)' }} />}
              </div>
            ))}
          </div>
        </div>

        <div style={{ maxWidth: '720px', margin: '0 auto', padding: '0 24px 80px' }}>
          <div style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '20px', padding: '40px' }}>

            {!isResultStep && (
              <div>
                <h2 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: '22px', color: 'white', marginBottom: '8px' }}>{allSteps[step].title}</h2>
                <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '14px', color: 'rgba(255,255,255,0.5)', marginBottom: '28px' }}>{allSteps[step].subtitle}</p>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                  {allSteps[step].fields.map(field => (
                    <div key={field.key}>
                      <label style={labelStyle}>{field.label}</label>
                      {field.type === 'text' && (
                        <input value={form[field.key] || ''} onChange={e => set(field.key, e.target.value)} placeholder={field.placeholder} style={inputStyle} />
                      )}
                      {field.type === 'textarea' && (
                        <textarea value={form[field.key] || ''} onChange={e => set(field.key, e.target.value)} placeholder={field.placeholder} rows={4} style={{ ...inputStyle, resize: 'vertical' }} />
                      )}
                      {field.type === 'select' && (
                        <select value={form[field.key] || ''} onChange={e => set(field.key, e.target.value)} style={{ ...inputStyle, color: form[field.key] ? 'white' : 'rgba(255,255,255,0.4)' }}>
                          <option value="">Select an option...</option>
                          {field.options?.map(o => <option key={o} value={o} style={{ background: '#1a1a2e' }}>{o}</option>)}
                        </select>
                      )}
                      {field.type === 'chips' && (
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                          {field.options?.map(o => (
                            <button key={o} onClick={() => set(field.key, o)} style={chipStyle(form[field.key] === o)}>{o}</button>
                          ))}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {isResultStep && result && (
              <div>
                <h2 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: '22px', color: 'white', marginBottom: '24px' }}>Your Personalized Plan</h2>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                  {result.sections.map((section, idx) => (
                    <div key={idx} style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '14px', padding: '20px' }}>
                      <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: '11px', color: '#F97316', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: '12px' }}>{section.title}</div>
                      {section.items.map((item, li) => (
                        <div key={li} style={{ display: 'flex', alignItems: 'flex-start', gap: '8px', marginBottom: '8px' }}>
                          <div style={{ width: '5px', height: '5px', borderRadius: '50%', background: '#F97316', marginTop: '7px', flexShrink: 0 }} />
                          <span style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '13px', color: 'rgba(255,255,255,0.75)', lineHeight: 1.5 }}>{item}</span>
                        </div>
                      ))}
                    </div>
                  ))}
                </div>
                <div style={{ marginTop: '32px', background: 'linear-gradient(135deg, rgba(249,115,22,0.12), rgba(249,115,22,0.05))', border: '1px solid rgba(249,115,22,0.25)', borderRadius: '16px', padding: '28px', textAlign: 'center' }}>
                  <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 800, fontSize: '20px', color: 'white', marginBottom: '8px' }}>{result.ctaTitle}</div>
                  <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '14px', color: 'rgba(255,255,255,0.6)', marginBottom: '20px' }}>{result.ctaDesc}</p>
                  <Link href={result.ctaHref}><button style={{ background: 'linear-gradient(135deg, #F97316, #ea580c)', border: 'none', borderRadius: '12px', padding: '14px 32px', color: 'white', fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: '16px', cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: '8px' }}>{result.ctaLabel} <ArrowRight size={16} /></button></Link>
                </div>
              </div>
            )}

            {!isResultStep && (
              <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '32px' }}>
                {step > 0 ? <button onClick={() => setStep(s => s - 1)} style={{ display: 'flex', alignItems: 'center', gap: '8px', background: 'transparent', border: '1px solid rgba(255,255,255,0.15)', borderRadius: '10px', padding: '12px 20px', color: 'rgba(255,255,255,0.6)', fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 600, fontSize: '14px', cursor: 'pointer' }}><ArrowLeft size={16} /> Back</button> : <div />}
                <button onClick={handleNext} style={{ display: 'flex', alignItems: 'center', gap: '8px', background: 'linear-gradient(135deg, #F97316, #ea580c)', border: 'none', borderRadius: '10px', padding: '12px 24px', color: 'white', fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: '14px', cursor: 'pointer' }}>
                  {step === steps.length - 1 ? 'Generate My Plan' : 'Next'} <ArrowRight size={16} />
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
