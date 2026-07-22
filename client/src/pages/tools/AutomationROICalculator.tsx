/**
 * Automation ROI Calculator — AI Growth Lab Tool
 */
import { useState } from 'react';
import { Link } from 'wouter';
import { ArrowRight, ArrowLeft, Zap, CheckCircle, DollarSign, TrendingUp, Clock } from 'lucide-react';

function formatCurrency(n: number) {
  if (n >= 1_000_000) return `$${(n / 1_000_000).toFixed(1)}M`;
  if (n >= 1_000) return `$${(n / 1_000).toFixed(0)}K`;
  return `$${n.toFixed(0)}`;
}

function formatHours(n: number) {
  if (n >= 1000) return `${(n / 1000).toFixed(1)}K hrs`;
  return `${n.toFixed(0)} hrs`;
}

export default function AutomationROICalculator() {
  const [step, setStep] = useState(0);
  const [form, setForm] = useState({
    businessName: '',
    hourlyRate: 50,
    hoursOnAdmin: 20,
    hoursOnFollowUp: 10,
    hoursOnReporting: 5,
    hoursOnScheduling: 8,
    monthlyLeads: 50,
    currentConversion: 20,
    avgDealValue: 2500,
    teamSize: 3,
  });
  const [showResults, setShowResults] = useState(false);

  const set = (k: string, v: number | string) => setForm(f => ({ ...f, [k]: v }));

  const totalManualHours = form.hoursOnAdmin + form.hoursOnFollowUp + form.hoursOnReporting + form.hoursOnScheduling;
  const automationSavings = totalManualHours * 0.75;
  const annualTimeSaved = automationSavings * 52;
  const annualCostSaved = annualTimeSaved * form.hourlyRate;
  const improvedConversion = Math.min(form.currentConversion * 1.35, 60);
  const additionalLeadsConverted = form.monthlyLeads * ((improvedConversion - form.currentConversion) / 100);
  const additionalMonthlyRevenue = additionalLeadsConverted * form.avgDealValue;
  const annualRevenueGain = additionalMonthlyRevenue * 12;
  const totalAnnualROI = annualCostSaved + annualRevenueGain;
  const estimatedInvestment = 3000 + (form.teamSize * 200);
  const roiMultiple = totalAnnualROI / estimatedInvestment;
  const paybackMonths = Math.ceil(estimatedInvestment / (totalAnnualROI / 12));

  const steps = ['Your Business', 'Time & Tasks', 'Revenue Impact', 'Your ROI'];

  const inputStyle: React.CSSProperties = { width: '100%', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.12)', borderRadius: '10px', padding: '12px 16px', color: 'white', fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '15px', outline: 'none', boxSizing: 'border-box' };
  const labelStyle: React.CSSProperties = { fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 600, fontSize: '13px', color: 'rgba(255,255,255,0.7)', display: 'block', marginBottom: '8px' };

  return (
    <div style={{ background: '#080810', minHeight: '100vh' }}>
      <div style={{ paddingTop: '80px' }}>
        <div style={{ background: 'linear-gradient(180deg, #0d0d1f 0%, #080810 100%)', padding: '60px 24px 40px', textAlign: 'center' }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', background: 'rgba(249,115,22,0.1)', border: '1px solid rgba(249,115,22,0.25)', borderRadius: '100px', padding: '6px 14px', marginBottom: '20px' }}>
            <Zap size={14} color="#F97316" />
            <span style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 600, fontSize: '13px', color: '#F97316' }}>AI-Powered · ROI Calculator</span>
          </div>
          <h1 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 800, fontSize: 'clamp(28px, 5vw, 48px)', color: 'white', margin: '0 0 16px', lineHeight: 1.1 }}>
            Automation <span style={{ background: 'linear-gradient(135deg, #F97316, #fb923c)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>ROI Calculator</span>
          </h1>
          <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '18px', color: 'rgba(255,255,255,0.6)', maxWidth: '560px', margin: '0 auto 32px', lineHeight: 1.6 }}>
            See exactly how much time and money AI automation will save your business — with a real ROI projection.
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
                  <div><label style={labelStyle}>Business Name</label><input value={form.businessName} onChange={e => set('businessName', e.target.value)} placeholder="e.g. Apex Consulting Group" style={inputStyle} /></div>
                  <div>
                    <label style={labelStyle}>Team Size (people doing manual tasks)</label>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                      <input type="range" min={1} max={50} value={form.teamSize} onChange={e => set('teamSize', parseInt(e.target.value))} style={{ flex: 1, accentColor: '#F97316' }} />
                      <span style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: '20px', color: '#F97316', minWidth: '40px' }}>{form.teamSize}</span>
                    </div>
                  </div>
                  <div>
                    <label style={labelStyle}>Average Hourly Cost (salary + benefits ÷ hours)</label>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                      <input type="range" min={15} max={200} step={5} value={form.hourlyRate} onChange={e => set('hourlyRate', parseInt(e.target.value))} style={{ flex: 1, accentColor: '#F97316' }} />
                      <span style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: '20px', color: '#F97316', minWidth: '60px' }}>${form.hourlyRate}/hr</span>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {step === 1 && (
              <div>
                <h2 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: '22px', color: 'white', marginBottom: '8px' }}>Weekly manual task hours</h2>
                <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '14px', color: 'rgba(255,255,255,0.5)', marginBottom: '28px' }}>How many hours per week does your team spend on each task?</p>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                  {[
                    { key: 'hoursOnAdmin', label: 'Admin / data entry / paperwork', val: form.hoursOnAdmin },
                    { key: 'hoursOnFollowUp', label: 'Lead follow-up / sales outreach', val: form.hoursOnFollowUp },
                    { key: 'hoursOnReporting', label: 'Reporting / analytics / spreadsheets', val: form.hoursOnReporting },
                    { key: 'hoursOnScheduling', label: 'Scheduling / booking / coordination', val: form.hoursOnScheduling },
                  ].map(item => (
                    <div key={item.key}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                        <label style={{ ...labelStyle, margin: 0 }}>{item.label}</label>
                        <span style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: '16px', color: '#F97316' }}>{item.val} hrs/wk</span>
                      </div>
                      <input type="range" min={0} max={40} value={item.val} onChange={e => set(item.key, parseInt(e.target.value))} style={{ width: '100%', accentColor: '#F97316' }} />
                    </div>
                  ))}
                  <div style={{ background: 'rgba(249,115,22,0.08)', border: '1px solid rgba(249,115,22,0.2)', borderRadius: '12px', padding: '16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 600, fontSize: '14px', color: 'rgba(255,255,255,0.7)' }}>Total weekly manual hours:</span>
                    <span style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 800, fontSize: '24px', color: '#F97316' }}>{totalManualHours} hrs</span>
                  </div>
                </div>
              </div>
            )}

            {step === 2 && (
              <div>
                <h2 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: '22px', color: 'white', marginBottom: '8px' }}>Revenue impact</h2>
                <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '14px', color: 'rgba(255,255,255,0.5)', marginBottom: '28px' }}>Help us calculate the revenue upside from faster lead response and better conversion.</p>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                  {[
                    { key: 'monthlyLeads', label: 'Monthly leads / inquiries', val: form.monthlyLeads, min: 1, max: 500, suffix: 'leads/mo' },
                    { key: 'currentConversion', label: 'Current lead-to-client conversion rate', val: form.currentConversion, min: 1, max: 80, suffix: '%' },
                    { key: 'avgDealValue', label: 'Average deal / project value', val: form.avgDealValue, min: 100, max: 100000, step: 100, suffix: '' },
                  ].map(item => (
                    <div key={item.key}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                        <label style={{ ...labelStyle, margin: 0 }}>{item.label}</label>
                        <span style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: '16px', color: '#F97316' }}>
                          {item.key === 'avgDealValue' ? formatCurrency(item.val) : `${item.val}${item.suffix}`}
                        </span>
                      </div>
                      <input type="range" min={item.min} max={item.max} step={item.step || 1} value={item.val} onChange={e => set(item.key, parseInt(e.target.value))} style={{ width: '100%', accentColor: '#F97316' }} />
                    </div>
                  ))}
                </div>
              </div>
            )}

            {step === 3 && (
              <div>
                <h2 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: '22px', color: 'white', marginBottom: '24px' }}>Your Automation ROI</h2>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '24px' }}>
                  {[
                    { icon: <Clock size={20} color="#F97316" />, label: 'Annual Hours Saved', value: formatHours(annualTimeSaved), sub: `${automationSavings.toFixed(0)} hrs/week freed up` },
                    { icon: <DollarSign size={20} color="#22C55E" />, label: 'Annual Cost Savings', value: formatCurrency(annualCostSaved), sub: 'From automated manual tasks' },
                    { icon: <TrendingUp size={20} color="#3B82F6" />, label: 'Additional Annual Revenue', value: formatCurrency(annualRevenueGain), sub: `${additionalLeadsConverted.toFixed(0)} more clients/mo` },
                    { icon: <Zap size={20} color="#A855F7" />, label: 'Total Annual ROI', value: formatCurrency(totalAnnualROI), sub: `${roiMultiple.toFixed(1)}x return on investment` },
                  ].map((card, i) => (
                    <div key={i} style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '16px', padding: '20px' }}>
                      <div style={{ marginBottom: '8px' }}>{card.icon}</div>
                      <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 800, fontSize: '28px', color: 'white', marginBottom: '4px' }}>{card.value}</div>
                      <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 600, fontSize: '12px', color: 'rgba(255,255,255,0.5)', marginBottom: '4px' }}>{card.label}</div>
                      <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '11px', color: 'rgba(255,255,255,0.35)' }}>{card.sub}</div>
                    </div>
                  ))}
                </div>
                <div style={{ background: 'rgba(34,197,94,0.08)', border: '1px solid rgba(34,197,94,0.2)', borderRadius: '14px', padding: '20px', marginBottom: '24px' }}>
                  <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: '14px', color: '#22C55E', marginBottom: '8px' }}>Payback Period</div>
                  <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 800, fontSize: '32px', color: 'white', marginBottom: '4px' }}>{paybackMonths} months</div>
                  <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '13px', color: 'rgba(255,255,255,0.5)' }}>Estimated investment: {formatCurrency(estimatedInvestment)} · Annual return: {formatCurrency(totalAnnualROI)}</div>
                </div>
                <div style={{ background: 'linear-gradient(135deg, rgba(249,115,22,0.12), rgba(249,115,22,0.05))', border: '1px solid rgba(249,115,22,0.25)', borderRadius: '16px', padding: '28px', textAlign: 'center' }}>
                  <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 800, fontSize: '20px', color: 'white', marginBottom: '8px' }}>Ready to Capture Your {formatCurrency(totalAnnualROI)} ROI?</div>
                  <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '14px', color: 'rgba(255,255,255,0.6)', marginBottom: '20px' }}>Better Business Partners will build and implement your complete automation system — done-for-you in 30 days.</p>
                  <Link href="/request"><button style={{ background: 'linear-gradient(135deg, #F97316, #ea580c)', border: 'none', borderRadius: '12px', padding: '14px 32px', color: 'white', fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: '16px', cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: '8px' }}>Get My Automation Built <ArrowRight size={16} /></button></Link>
                </div>
              </div>
            )}

            {step < 3 && (
              <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '32px' }}>
                {step > 0 ? <button onClick={() => setStep(s => s - 1)} style={{ display: 'flex', alignItems: 'center', gap: '8px', background: 'transparent', border: '1px solid rgba(255,255,255,0.15)', borderRadius: '10px', padding: '12px 20px', color: 'rgba(255,255,255,0.6)', fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 600, fontSize: '14px', cursor: 'pointer' }}><ArrowLeft size={16} /> Back</button> : <div />}
                <button onClick={() => setStep(s => s + 1)} style={{ display: 'flex', alignItems: 'center', gap: '8px', background: 'linear-gradient(135deg, #F97316, #ea580c)', border: 'none', borderRadius: '10px', padding: '12px 24px', color: 'white', fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: '14px', cursor: 'pointer' }}>
                  {step === 2 ? 'Calculate My ROI' : 'Next'} <ArrowRight size={16} />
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
