/**
 * Website ROI Calculator — Conversion Rate Improvement Scenarios
 * Inputs: monthly traffic, AOV, current conversion rate, monthly orders, monthly customers
 * Output: Minimal / Medium / High improvement scenarios with revenue projections + PDF report
 */
import React, { useState, useMemo, useRef } from 'react';
import { Link } from 'wouter';
import { ArrowLeft, Download, TrendingUp, DollarSign, Users, ShoppingCart, Globe, CheckCircle, BarChart3 } from 'lucide-react';

const FONT = "'Plus Jakarta Sans', sans-serif";
const DARK = '#080810';
const ORANGE = '#F97316';
const NAVY = '#0d1b2a';

function fmt$(n: number) {
  if (n >= 1_000_000) return `$${(n / 1_000_000).toFixed(2)}M`;
  if (n >= 1_000) return `$${(n / 1_000).toFixed(1)}K`;
  return `$${n.toFixed(0)}`;
}
function fmtN(n: number) {
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1)}M`;
  if (n >= 1_000) return `${(n / 1_000).toFixed(1)}K`;
  return `${Math.round(n)}`;
}
function fmtPct(n: number) { return `${n.toFixed(2)}%`; }

interface Inputs {
  name: string;
  email: string;
  business: string;
  monthlyTraffic: number;
  currentConvRate: number;
  aov: number;
  monthlyOrders: number;
  monthlyCustomers: number;
}

interface Scenario {
  label: 'Minimal' | 'Medium' | 'High';
  color: string;
  bg: string;
  border: string;
  convRateIncrease: number;
  newConvRate: number;
  newOrders: number;
  newCustomers: number;
  addedOrders: number;
  addedCustomers: number;
  addedRevenue: number;
  annualAddedRevenue: number;
  roiMultiple: number;
  description: string;
  tactics: string[];
}

function calcScenarios(inputs: Inputs): Scenario[] {
  const { monthlyTraffic, currentConvRate, aov, monthlyOrders, monthlyCustomers } = inputs;
  const basePF = monthlyOrders > 0 ? monthlyOrders : monthlyTraffic * (currentConvRate / 100);
  const baseCust = monthlyCustomers > 0 ? monthlyCustomers : basePF * 0.7;
  const bbpCost = 695;

  const tiers = [
    {
      label: 'Minimal' as const,
      color: '#10B981',
      bg: 'rgba(16,185,129,0.06)',
      border: 'rgba(16,185,129,0.25)',
      increase: 0.5,
      description: 'Conservative improvement from a cleaner, faster, audience-specific website.',
      tactics: [
        'Faster page load (under 2s) reduces bounce rate',
        'Clear headline targeting your primary audience',
        'Single strong CTA above the fold',
        'Mobile-optimized layout',
      ],
    },
    {
      label: 'Medium' as const,
      color: '#F97316',
      bg: 'rgba(249,115,22,0.06)',
      border: 'rgba(249,115,22,0.3)',
      increase: 1.5,
      description: 'Realistic gain from audience-specific landing pages + AI chatbot + trust signals.',
      tactics: [
        'Dedicated landing pages per audience segment',
        'AI chatbot capturing after-hours leads',
        'Social proof (reviews, case studies, before/after)',
        'Lead magnet + email capture sequence',
        'Retargeting pixel integration',
      ],
    },
    {
      label: 'High' as const,
      color: '#8B5CF6',
      bg: 'rgba(139,92,246,0.06)',
      border: 'rgba(139,92,246,0.3)',
      increase: 3.5,
      description: 'Full transformation: 10+ audience pages, AI agents, SEO content engine, CRM integration.',
      tactics: [
        '10+ audience-specific pages (each targeting a unique ICP)',
        'AI phone agent for instant lead follow-up',
        'SEO content engine (blog, FAQs, location pages)',
        'CRM integration with automated follow-up sequences',
        'ROI calculator + interactive tools on site',
        'Video testimonials + case study library',
        'Google Ads / Meta Ads landing page alignment',
      ],
    },
  ];

  return tiers.map(t => {
    const newConvRate = currentConvRate + t.increase;
    const newOrders = monthlyTraffic * (newConvRate / 100);
    const addedOrders = newOrders - basePF;
    const custRatio = baseCust > 0 && basePF > 0 ? baseCust / basePF : 0.7;
    const newCustomers = newOrders * custRatio;
    const addedCustomers = newCustomers - baseCust;
    const addedRevenue = addedOrders * aov;
    const annualAddedRevenue = addedRevenue * 12;
    const roiMultiple = bbpCost > 0 ? annualAddedRevenue / bbpCost : 0;
    return {
      label: t.label,
      color: t.color,
      bg: t.bg,
      border: t.border,
      convRateIncrease: t.increase,
      newConvRate,
      newOrders,
      newCustomers,
      addedOrders,
      addedCustomers,
      addedRevenue,
      annualAddedRevenue,
      roiMultiple,
      description: t.description,
      tactics: t.tactics,
    };
  });
}

async function generatePDF(inputs: Inputs, scenarios: Scenario[]) {
  const { jsPDF } = await import('jspdf');
  const doc = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });
  const W = 210, M = 18;
  let y = 0;

  doc.setFillColor(8, 8, 16);
  doc.rect(0, 0, W, 42, 'F');
  doc.setFillColor(249, 115, 22);
  doc.rect(0, 0, 4, 42, 'F');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(20);
  doc.setTextColor(255, 255, 255);
  doc.text('Website ROI Report', M + 4, 18);
  doc.setFontSize(10);
  doc.setFont('helvetica', 'normal');
  doc.setTextColor(180, 180, 180);
  doc.text(`Prepared for: ${inputs.business || inputs.name || 'Your Business'}`, M + 4, 28);
  doc.text(`Generated: ${new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}`, M + 4, 35);
  doc.setTextColor(249, 115, 22);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9);
  doc.text('betterbusinesspartnersllc.com', W - M, 35, { align: 'right' });

  y = 52;

  doc.setFillColor(245, 247, 250);
  doc.roundedRect(M, y, W - M * 2, 38, 3, 3, 'F');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.setTextColor(8, 8, 16);
  doc.text('YOUR CURRENT BASELINE', M + 6, y + 9);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  doc.setTextColor(60, 60, 80);
  const basePFpdf = inputs.monthlyOrders > 0 ? inputs.monthlyOrders : inputs.monthlyTraffic * inputs.currentConvRate / 100;
  const baseCustPdf = inputs.monthlyCustomers > 0 ? inputs.monthlyCustomers : basePFpdf * 0.7;
  const cols = [
    ['Monthly Traffic', fmtN(inputs.monthlyTraffic)],
    ['Conversion Rate', fmtPct(inputs.currentConvRate)],
    ['Avg Order Value', fmt$(inputs.aov)],
    ['Monthly Orders', fmtN(basePFpdf)],
    ['Monthly Customers', fmtN(baseCustPdf)],
  ];
  cols.forEach((c, i) => {
    const cx = M + 6 + (i % 3) * 58;
    const cy = y + 18 + Math.floor(i / 3) * 12;
    doc.setFont('helvetica', 'normal');
    doc.setTextColor(100, 100, 120);
    doc.text(c[0], cx, cy);
    doc.setFont('helvetica', 'bold');
    doc.setTextColor(8, 8, 16);
    doc.text(c[1], cx, cy + 6);
  });
  y += 46;

  const scenarioColors: [number, number, number][] = [
    [16, 185, 129],
    [249, 115, 22],
    [139, 92, 246],
  ];

  scenarios.forEach((s, idx) => {
    if (y > 240) { doc.addPage(); y = 20; }
    const [r, g, b] = scenarioColors[idx];
    doc.setFillColor(r, g, b);
    doc.rect(M, y, 3, 60, 'F');
    doc.setFillColor(250, 250, 252);
    doc.roundedRect(M + 3, y, W - M * 2 - 3, 60, 2, 2, 'F');

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(12);
    doc.setTextColor(r, g, b);
    doc.text(`${s.label.toUpperCase()} IMPROVEMENT (+${s.convRateIncrease}% Conv. Rate)`, M + 9, y + 9);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.5);
    doc.setTextColor(80, 80, 100);
    doc.text(s.description, M + 9, y + 16, { maxWidth: W - M * 2 - 15 });

    const metrics = [
      ['New Conv. Rate', fmtPct(s.newConvRate)],
      ['Added Orders/Mo', `+${fmtN(s.addedOrders)}`],
      ['Added Revenue/Mo', fmt$(s.addedRevenue)],
      ['Annual Revenue Gain', fmt$(s.annualAddedRevenue)],
      ['ROI on $495 Setup', `${s.roiMultiple.toFixed(0)}x`],
    ];
    metrics.forEach((m, mi) => {
      const cx = M + 9 + mi * 36;
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(7.5);
      doc.setTextColor(120, 120, 140);
      doc.text(m[0], cx, y + 32);
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(10);
      doc.setTextColor(r, g, b);
      doc.text(m[1], cx, y + 40);
    });

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.5);
    doc.setTextColor(80, 80, 100);
    s.tactics.slice(0, 3).forEach((t, ti) => {
      doc.text(`• ${t}`, M + 9, y + 50 + ti * 4);
    });

    y += 66;
  });

  if (y > 260) { doc.addPage(); y = 20; }
  y += 8;
  doc.setFillColor(8, 8, 16);
  doc.rect(0, y, W, 30, 'F');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.setTextColor(249, 115, 22);
  doc.text('Ready to capture this revenue?', M, y + 10);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  doc.setTextColor(200, 200, 200);
  doc.text('Better Business Partners LLC  |  801-624-8688  |  betterbusinesspartnersllc.com', M, y + 20);
  doc.text('Your upgraded full-service website — $495 to start, $495/mo only after we mark you live.', M, y + 26);

  doc.save(`ROI-Report-${(inputs.business || inputs.name || 'Website').replace(/\s+/g, '-')}.pdf`);
}

// ─── Premium Slider Component ────────────────────────────────────────────────
interface PremiumSliderProps {
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  displayValue: string;
  onChange: (v: number) => void;
  ticks?: string[];
  hint?: React.ReactNode;
  color?: string;
}

function PremiumSlider({ label, value, min, max, step, displayValue, onChange, ticks, hint, color = '#F97316' }: PremiumSliderProps) {
  const pct = ((value - min) / (max - min)) * 100;
  const id = label.replace(/\s+/g, '-').toLowerCase();
  return (
    <div style={{ marginBottom: '24px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: '10px' }}>
        <label htmlFor={id} style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '13px', fontWeight: 600, color: 'rgba(255,255,255,0.65)' }}>
          {label}
        </label>
        <span style={{
          fontFamily: "'Plus Jakarta Sans', sans-serif",
          fontSize: '18px',
          fontWeight: 800,
          color,
          background: `${color}18`,
          border: `1px solid ${color}40`,
          borderRadius: '8px',
          padding: '2px 10px',
          letterSpacing: '-0.02em',
          transition: 'all 0.15s ease',
        }}>
          {displayValue}
        </span>
      </div>
      {/* Track container */}
      <div style={{ position: 'relative', height: '36px', display: 'flex', alignItems: 'center' }}>
        {/* Background track */}
        <div style={{
          position: 'absolute', left: 0, right: 0,
          height: '6px',
          background: 'rgba(255,255,255,0.08)',
          borderRadius: '100px',
          overflow: 'hidden',
        }}>
          {/* Filled portion */}
          <div style={{
            height: '100%',
            width: `${pct}%`,
            background: `linear-gradient(90deg, ${color}cc, ${color})`,
            borderRadius: '100px',
            transition: 'width 0.08s ease',
            boxShadow: `0 0 8px ${color}60`,
          }} />
        </div>
        {/* Native range input (transparent, on top) */}
        <input
          id={id}
          type="range"
          min={min}
          max={max}
          step={step}
          value={value}
          onChange={e => onChange(+e.target.value)}
          className="premium-range"
          style={{ position: 'relative', zIndex: 2, width: '100%', cursor: 'pointer', background: 'transparent', appearance: 'none', WebkitAppearance: 'none', height: '36px', margin: 0, padding: 0 }}
        />
      </div>
      {/* Tick marks */}
      {ticks && (
        <div style={{ display: 'flex', justifyContent: 'space-between', fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '10px', color: 'rgba(255,255,255,0.22)', marginTop: '2px' }}>
          {ticks.map((t, i) => <span key={i}>{t}</span>)}
        </div>
      )}
      {/* Hint */}
      {hint && <div style={{ marginTop: '6px' }}>{hint}</div>}
    </div>
  );
}

export default function WebsiteROICalculator() {
  const resultsRef = useRef<HTMLDivElement>(null);
  const [inputs, setInputs] = useState<Inputs>({
    name: '',
    email: '',
    business: '',
    monthlyTraffic: 1000,
    currentConvRate: 1.5,
    aov: 500,
    monthlyOrders: 0,
    monthlyCustomers: 0,
  });
  const [downloading, setDownloading] = useState(false);
  const [pdfProgress, setPdfProgress] = useState(0);
  const [pdfStep, setPdfStep] = useState('');

  const set = (k: keyof Inputs, v: string | number) => setInputs(p => ({ ...p, [k]: v }));

  const scenarios = useMemo(() => calcScenarios(inputs), [inputs]);

  const currentOrders = inputs.monthlyOrders > 0
    ? inputs.monthlyOrders
    : Math.round(inputs.monthlyTraffic * (inputs.currentConvRate / 100));
  const currentCustomers = inputs.monthlyCustomers > 0
    ? inputs.monthlyCustomers
    : Math.round(currentOrders * 0.7);
  const currentRevenue = currentOrders * inputs.aov;

  const PDF_STEPS = [
    { label: 'Preparing your data...', pct: 12 },
    { label: 'Building scenario models...', pct: 28 },
    { label: 'Calculating revenue projections...', pct: 44 },
    { label: 'Rendering charts & tables...', pct: 62 },
    { label: 'Applying branding & layout...', pct: 78 },
    { label: 'Finalizing your report...', pct: 92 },
    { label: 'Complete! Downloading...', pct: 100 },
  ];

  const handleDownload = async () => {
    setDownloading(true);
    setPdfProgress(0);
    setPdfStep(PDF_STEPS[0].label);

    // Animate through steps while PDF generates
    let stepIdx = 0;
    const advance = () => {
      stepIdx++;
      if (stepIdx < PDF_STEPS.length - 1) {
        setPdfProgress(PDF_STEPS[stepIdx].pct);
        setPdfStep(PDF_STEPS[stepIdx].label);
        setTimeout(advance, 320 + Math.random() * 220);
      }
    };
    setTimeout(advance, 200);

    try {
      await generatePDF(inputs, scenarios);
      // Final step
      setPdfProgress(100);
      setPdfStep(PDF_STEPS[PDF_STEPS.length - 1].label);
      await new Promise(r => setTimeout(r, 700));
    } finally {
      setDownloading(false);
      setPdfProgress(0);
      setPdfStep('');
    }
  };

  const sliderStyle = { width: '100%', accentColor: ORANGE, cursor: 'pointer' };
  const labelStyle = { fontFamily: FONT, fontSize: '13px', fontWeight: 600 as const, color: 'rgba(255,255,255,0.65)', display: 'block', marginBottom: '6px' };
  const valueStyle = { color: ORANGE };
  const inputStyle = {
    width: '100%', padding: '10px 14px', borderRadius: '10px',
    background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.12)',
    color: 'white', fontFamily: FONT, fontSize: '14px', outline: 'none',
    boxSizing: 'border-box' as const,
  };

  return (
    <div style={{ background: DARK, minHeight: '100vh', paddingTop: '80px' }}>
      {/* PDF Generation Overlay */}
      {downloading && (
        <div style={{
          position: 'fixed', inset: 0, zIndex: 9999,
          background: 'rgba(8,8,16,0.92)',
          backdropFilter: 'blur(12px)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          animation: 'fadeInOverlay 0.25s ease',
        }}>
          <div style={{
            background: 'linear-gradient(135deg, #0d1b2a, #0d0d1f)',
            border: '1px solid rgba(249,115,22,0.3)',
            borderRadius: '20px',
            padding: '44px 48px',
            maxWidth: '420px',
            width: '90%',
            textAlign: 'center',
            boxShadow: '0 30px 80px rgba(0,0,0,0.6), 0 0 0 1px rgba(249,115,22,0.1)',
          }}>
            {/* Animated icon */}
            <div style={{
              width: '64px', height: '64px',
              background: 'linear-gradient(135deg, rgba(249,115,22,0.2), rgba(249,115,22,0.05))',
              border: '2px solid rgba(249,115,22,0.4)',
              borderRadius: '16px',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              margin: '0 auto 20px',
              animation: 'pulsePdf 1.5s ease-in-out infinite',
            }}>
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#F97316" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
                <polyline points="14 2 14 8 20 8"/>
                <line x1="16" y1="13" x2="8" y2="13"/>
                <line x1="16" y1="17" x2="8" y2="17"/>
                <polyline points="10 9 9 9 8 9"/>
              </svg>
            </div>

            {/* Title */}
            <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: '20px', color: 'white', marginBottom: '6px' }}>
              Generating Your Report
            </div>
            <div style={{ fontFamily: FONT, fontSize: '13px', color: 'rgba(255,255,255,0.45)', marginBottom: '28px' }}>
              Building a personalized ROI analysis...
            </div>

            {/* Progress bar */}
            <div style={{
              background: 'rgba(255,255,255,0.07)',
              borderRadius: '100px',
              height: '8px',
              overflow: 'hidden',
              marginBottom: '12px',
            }}>
              <div style={{
                height: '100%',
                width: `${pdfProgress}%`,
                background: 'linear-gradient(90deg, #F97316, #fb923c)',
                borderRadius: '100px',
                transition: 'width 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
                boxShadow: '0 0 12px rgba(249,115,22,0.5)',
              }} />
            </div>

            {/* Step label */}
            <div style={{
              fontFamily: FONT, fontSize: '12px',
              color: 'rgba(255,255,255,0.5)',
              display: 'flex', alignItems: 'center', justifyContent: 'space-between',
            }}>
              <span style={{ color: pdfProgress === 100 ? '#22c55e' : 'rgba(255,255,255,0.5)' }}>
                {pdfStep}
              </span>
              <span style={{ color: ORANGE, fontWeight: 700 }}>{pdfProgress}%</span>
            </div>

            {/* Step dots */}
            <div style={{ display: 'flex', gap: '6px', justifyContent: 'center', marginTop: '20px' }}>
              {[12, 28, 44, 62, 78, 92, 100].map((p, i) => (
                <div key={i} style={{
                  width: pdfProgress >= p ? '20px' : '6px',
                  height: '6px',
                  borderRadius: '100px',
                  background: pdfProgress >= p ? ORANGE : 'rgba(255,255,255,0.12)',
                  transition: 'all 0.3s ease',
                }} />
              ))}
            </div>
          </div>
          <style>{`
            @keyframes fadeInOverlay { from { opacity: 0 } to { opacity: 1 } }
            @keyframes pulsePdf { 0%,100%{transform:scale(1);box-shadow:0 0 0 0 rgba(249,115,22,0.3)} 50%{transform:scale(1.05);box-shadow:0 0 0 8px rgba(249,115,22,0)} }
          `}</style>
        </div>
      )}
      <section style={{ padding: '56px 24px 32px', background: 'linear-gradient(180deg, #0d0d1f 0%, #080810 100%)' }}>
        <div style={{ maxWidth: '900px', margin: '0 auto' }}>
          <Link href="/services/roi-calculators" style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', fontFamily: FONT, fontSize: '13px', color: 'rgba(255,255,255,0.4)', textDecoration: 'none', marginBottom: '24px' }}>
            <ArrowLeft size={14} /> Back to ROI Calculators
          </Link>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', background: 'rgba(249,115,22,0.1)', border: '1px solid rgba(249,115,22,0.25)', borderRadius: '100px', padding: '5px 14px', marginBottom: '20px' }}>
            <BarChart3 size={13} color={ORANGE} />
            <span style={{ fontFamily: FONT, fontWeight: 600, fontSize: '12px', color: ORANGE }}>Website ROI Calculator</span>
          </div>
          <h1 style={{ fontFamily: FONT, fontWeight: 800, fontSize: 'clamp(28px, 4vw, 48px)', lineHeight: 1.1, letterSpacing: '-0.03em', color: 'white', margin: '0 0 14px' }}>
            How Much Revenue Is Your Website{' '}
            <span style={{ background: 'linear-gradient(135deg, #F97316, #fb923c)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
              Leaving on the Table?
            </span>
          </h1>
          <p style={{ fontFamily: FONT, fontSize: '16px', color: 'rgba(255,255,255,0.5)', margin: 0, maxWidth: '600px' }}>
            Enter your current numbers. See exactly how much revenue a Minimal, Medium, or High conversion improvement adds — monthly and annually. Download your personalized PDF report.
          </p>
        </div>
      </section>

      <section style={{ padding: '0 24px 80px' }}>
        <div style={{ maxWidth: '900px', margin: '0 auto', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '28px' }} className="roi-grid">

          {/* LEFT: INPUTS */}
          <div style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '20px', padding: '28px' }}>
            <h2 style={{ fontFamily: FONT, fontWeight: 700, fontSize: '18px', color: 'white', margin: '0 0 24px', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Globe size={18} color={ORANGE} /> Your Current Numbers
            </h2>

            <div style={{ marginBottom: '16px' }}>
              <label style={labelStyle}>Business Name</label>
              <input style={inputStyle} placeholder="e.g. Acme Plumbing" value={inputs.business} onChange={e => set('business', e.target.value)} />
            </div>
            <div style={{ marginBottom: '20px' }}>
              <label style={labelStyle}>Your Email (for PDF report)</label>
              <input style={inputStyle} type="email" placeholder="you@yourbusiness.com" value={inputs.email} onChange={e => set('email', e.target.value)} />
            </div>

            <div style={{ height: '1px', background: 'rgba(255,255,255,0.07)', marginBottom: '20px' }} />

            <PremiumSlider
              label="Monthly Website Visitors"
              value={inputs.monthlyTraffic}
              min={100} max={100000} step={100}
              displayValue={fmtN(inputs.monthlyTraffic)}
              onChange={v => set('monthlyTraffic', v)}
              ticks={['100', '10K', '50K', '100K']}
            />

            <PremiumSlider
              label="Current Conversion Rate"
              value={inputs.currentConvRate}
              min={0.1} max={10} step={0.1}
              displayValue={fmtPct(inputs.currentConvRate)}
              onChange={v => set('currentConvRate', v)}
              ticks={['0.1%', '2.5%', '5%', '10%']}
              color={inputs.currentConvRate < 2 ? '#EF4444' : inputs.currentConvRate < 3.5 ? '#F59E0B' : '#10B981'}
              hint={
                <div style={{ fontFamily: FONT, fontSize: '11px', color: inputs.currentConvRate < 2 ? '#EF4444' : inputs.currentConvRate < 3.5 ? '#F59E0B' : '#10B981' }}>
                  {inputs.currentConvRate < 2 ? '⚠️ Below average — industry benchmark is 2–4%' : inputs.currentConvRate < 3.5 ? '📊 Average — room to improve to 4–6%' : '✅ Strong — focus on traffic & AOV growth'}
                </div>
              }
            />

            <PremiumSlider
              label="Average Order / Deal Value (AOV)"
              value={inputs.aov}
              min={10} max={50000} step={10}
              displayValue={fmt$(inputs.aov)}
              onChange={v => set('aov', v)}
              ticks={['$10', '$500', '$5K', '$50K']}
            />

            <PremiumSlider
              label="Monthly Orders / Purchases"
              value={inputs.monthlyOrders}
              min={0} max={5000} step={1}
              displayValue={inputs.monthlyOrders > 0 ? fmtN(inputs.monthlyOrders) : `~${fmtN(currentOrders)} (auto)`}
              onChange={v => set('monthlyOrders', v)}
              ticks={['0 (auto)', '1K', '2.5K', '5K']}
              hint={<div style={{ fontFamily: FONT, fontSize: '10px', color: 'rgba(255,255,255,0.25)' }}>Set to 0 to auto-calculate from traffic × conversion rate</div>}
            />

            <PremiumSlider
              label="Monthly New Customers"
              value={inputs.monthlyCustomers}
              min={0} max={5000} step={1}
              displayValue={inputs.monthlyCustomers > 0 ? fmtN(inputs.monthlyCustomers) : `~${fmtN(currentCustomers)} (auto)`}
              onChange={v => set('monthlyCustomers', v)}
              ticks={['0 (auto)', '1K', '2.5K', '5K']}
              hint={<div style={{ fontFamily: FONT, fontSize: '10px', color: 'rgba(255,255,255,0.25)' }}>Set to 0 to auto-calculate</div>}
            />
          </div>

          {/* RIGHT: BASELINE + DOWNLOAD */}
          <div>
            <div style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '20px', padding: '28px', marginBottom: '20px' }}>
              <h2 style={{ fontFamily: FONT, fontWeight: 700, fontSize: '18px', color: 'white', margin: '0 0 20px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <TrendingUp size={18} color={ORANGE} /> Current Baseline
              </h2>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px' }}>
                {[
                  { icon: <Globe size={16} />, label: 'Monthly Visitors', value: fmtN(inputs.monthlyTraffic) },
                  { icon: <BarChart3 size={16} />, label: 'Conversion Rate', value: fmtPct(inputs.currentConvRate) },
                  { icon: <ShoppingCart size={16} />, label: 'Monthly Orders', value: fmtN(currentOrders) },
                  { icon: <Users size={16} />, label: 'Monthly Customers', value: fmtN(currentCustomers) },
                  { icon: <DollarSign size={16} />, label: 'Avg Order Value', value: fmt$(inputs.aov) },
                  { icon: <DollarSign size={16} />, label: 'Monthly Revenue', value: fmt$(currentRevenue) },
                ].map((m, i) => (
                  <div key={i} style={{ background: 'rgba(255,255,255,0.04)', borderRadius: '12px', padding: '14px 16px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'rgba(255,255,255,0.4)', marginBottom: '6px' }}>{m.icon}<span style={{ fontFamily: FONT, fontSize: '11px' }}>{m.label}</span></div>
                    <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: '20px', color: 'white' }}>{m.value}</div>
                  </div>
                ))}
              </div>
              <div style={{ marginTop: '16px', background: 'rgba(249,115,22,0.08)', border: '1px solid rgba(249,115,22,0.2)', borderRadius: '12px', padding: '14px 16px' }}>
                <div style={{ fontFamily: FONT, fontSize: '11px', color: 'rgba(255,255,255,0.4)', marginBottom: '4px' }}>Annual Revenue (current)</div>
                <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: '28px', color: ORANGE }}>{fmt$(currentRevenue * 12)}</div>
              </div>
            </div>

            <div style={{ background: `linear-gradient(135deg, ${NAVY}, #1a0a2e)`, border: '1px solid rgba(139,92,246,0.25)', borderRadius: '16px', padding: '20px 24px' }}>
              <div style={{ fontFamily: FONT, fontWeight: 700, fontSize: '15px', color: 'white', marginBottom: '6px' }}>Download Your PDF Report</div>
              <div style={{ fontFamily: FONT, fontSize: '12.5px', color: 'rgba(255,255,255,0.5)', marginBottom: '14px' }}>All 3 scenarios, your baseline, and action plan in a branded PDF you can share with your team.</div>
              <button
                onClick={handleDownload}
                disabled={downloading}
                style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '11px 22px', borderRadius: '10px', background: downloading ? 'rgba(255,255,255,0.1)' : 'linear-gradient(135deg, #8B5CF6, #7C3AED)', border: 'none', cursor: downloading ? 'wait' : 'pointer', fontFamily: FONT, fontWeight: 700, fontSize: '13.5px', color: 'white', width: '100%', justifyContent: 'center' }}
              >
                <Download size={15} />
                {downloading ? 'Generating PDF...' : 'Download PDF Report'}
              </button>
            </div>
          </div>
        </div>

        {/* SCENARIOS */}
        <div ref={resultsRef} style={{ maxWidth: '900px', margin: '32px auto 0' }}>
          <h2 style={{ fontFamily: FONT, fontWeight: 800, fontSize: '24px', color: 'white', margin: '0 0 8px', textAlign: 'center' }}>
            Your 3 Conversion Improvement Scenarios
          </h2>
          <p style={{ fontFamily: FONT, fontSize: '14px', color: 'rgba(255,255,255,0.4)', textAlign: 'center', margin: '0 0 28px' }}>
            Based on your current {fmtPct(inputs.currentConvRate)} conversion rate and {fmt$(inputs.aov)} AOV
          </p>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '20px' }} className="scenario-grid">
            {scenarios.map((s) => (
              <div key={s.label} style={{ background: s.bg, border: `1px solid ${s.border}`, borderRadius: '20px', padding: '24px', position: 'relative', overflow: 'hidden' }}>
                <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '3px', background: s.color }} />

                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px' }}>
                  <div>
                    <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: '16px', color: s.color }}>{s.label}</div>
                    <div style={{ fontFamily: FONT, fontSize: '11px', color: 'rgba(255,255,255,0.4)', marginTop: '2px' }}>+{s.convRateIncrease}% conversion rate</div>
                  </div>
                  <div style={{ background: `${s.color}20`, borderRadius: '10px', padding: '6px 10px', fontFamily: FONT, fontWeight: 800, fontSize: '13px', color: s.color }}>
                    {fmtPct(s.newConvRate)}
                  </div>
                </div>

                <p style={{ fontFamily: FONT, fontSize: '12px', color: 'rgba(255,255,255,0.5)', lineHeight: 1.5, margin: '0 0 18px' }}>{s.description}</p>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '18px' }}>
                  {[
                    { label: 'Added Orders/Mo', value: `+${fmtN(s.addedOrders)}`, highlight: false },
                    { label: 'Added Customers/Mo', value: `+${fmtN(s.addedCustomers)}`, highlight: false },
                    { label: 'Added Revenue/Mo', value: fmt$(s.addedRevenue), highlight: false },
                    { label: 'Annual Revenue Gain', value: fmt$(s.annualAddedRevenue), highlight: true },
                    { label: 'ROI on $495 Setup', value: `${s.roiMultiple.toFixed(0)}x`, highlight: true },
                  ].map((m, i) => (
                    <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '8px 12px', background: m.highlight ? `${s.color}15` : 'rgba(255,255,255,0.04)', borderRadius: '8px', border: m.highlight ? `1px solid ${s.color}30` : '1px solid rgba(255,255,255,0.06)' }}>
                      <span style={{ fontFamily: FONT, fontSize: '12px', color: 'rgba(255,255,255,0.5)' }}>{m.label}</span>
                      <span style={{ fontFamily: FONT, fontWeight: 800, fontSize: m.highlight ? '16px' : '14px', color: m.highlight ? s.color : 'white' }}>{m.value}</span>
                    </div>
                  ))}
                </div>

                <div>
                  <div style={{ fontFamily: FONT, fontSize: '10px', fontWeight: 700, color: 'rgba(255,255,255,0.3)', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: '8px' }}>What drives this</div>
                  {s.tactics.map((t, i) => (
                    <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '6px', marginBottom: '5px' }}>
                      <CheckCircle size={11} color={s.color} style={{ marginTop: '2px', flexShrink: 0 }} />
                      <span style={{ fontFamily: FONT, fontSize: '11.5px', color: 'rgba(255,255,255,0.55)', lineHeight: 1.4 }}>{t}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Annual comparison bar */}
          <div style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '20px', padding: '28px', marginTop: '24px' }}>
            <h3 style={{ fontFamily: FONT, fontWeight: 700, fontSize: '16px', color: 'white', margin: '0 0 20px' }}>Annual Revenue Gain Comparison</h3>
            {scenarios.map((s) => {
              const maxGain = scenarios[2].annualAddedRevenue;
              const pct = maxGain > 0 ? (s.annualAddedRevenue / maxGain) * 100 : 0;
              return (
                <div key={s.label} style={{ marginBottom: '14px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '5px' }}>
                    <span style={{ fontFamily: FONT, fontSize: '13px', fontWeight: 600, color: s.color }}>{s.label} (+{s.convRateIncrease}%)</span>
                    <span style={{ fontFamily: FONT, fontSize: '13px', fontWeight: 800, color: 'white' }}>{fmt$(s.annualAddedRevenue)}/yr</span>
                  </div>
                  <div style={{ height: '10px', background: 'rgba(255,255,255,0.06)', borderRadius: '100px', overflow: 'hidden' }}>
                    <div style={{ height: '100%', width: `${pct}%`, background: s.color, borderRadius: '100px', transition: 'width 0.6s ease' }} />
                  </div>
                </div>
              );
            })}
          </div>

          {/* CTA */}
          <div style={{ background: `linear-gradient(135deg, ${DARK}, ${NAVY})`, border: '1px solid rgba(249,115,22,0.2)', borderRadius: '20px', padding: '32px', marginTop: '24px', textAlign: 'center' }}>
            <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: '22px', color: 'white', marginBottom: '10px' }}>
              Ready to capture <span style={{ color: ORANGE }}>{fmt$(scenarios[1].annualAddedRevenue)}/yr</span> or more?
            </div>
            <p style={{ fontFamily: FONT, fontSize: '14px', color: 'rgba(255,255,255,0.55)', margin: '0 0 24px' }}>
              We build your upgraded, audience-specific website. $495 to start, $495/mo only after we mark you live.
            </p>
            <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap' }}>
              <button
                onClick={handleDownload}
                disabled={downloading}
                style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '13px 26px', borderRadius: '12px', background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.15)', cursor: 'pointer', fontFamily: FONT, fontWeight: 700, fontSize: '14px', color: 'white' }}
              >
                <Download size={15} /> {downloading ? 'Generating...' : 'Download PDF Report'}
              </button>
              <Link href="/request" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '13px 26px', borderRadius: '12px', background: 'linear-gradient(135deg, #F97316, #ea580c)', fontFamily: FONT, fontWeight: 700, fontSize: '14px', color: 'white', textDecoration: 'none' }}>
                Start My Website — $495
              </Link>
            </div>
          </div>
        </div>
      </section>

      <style>{`
        @media (max-width: 768px) {
          .roi-grid { grid-template-columns: 1fr !important; }
          .scenario-grid { grid-template-columns: 1fr !important; }
        }
        /* Premium range slider — hide native track/thumb, show custom overlay */
        .premium-range { -webkit-appearance: none; appearance: none; background: transparent; }
        .premium-range::-webkit-slider-thumb {
          -webkit-appearance: none;
          width: 22px; height: 22px;
          border-radius: 50%;
          background: #F97316;
          border: 3px solid #fff;
          box-shadow: 0 2px 8px rgba(249,115,22,0.55), 0 0 0 4px rgba(249,115,22,0.15);
          cursor: pointer;
          transition: transform 0.15s ease, box-shadow 0.15s ease;
          margin-top: -8px;
        }
        .premium-range::-webkit-slider-thumb:hover {
          transform: scale(1.2);
          box-shadow: 0 4px 16px rgba(249,115,22,0.7), 0 0 0 6px rgba(249,115,22,0.2);
        }
        .premium-range::-moz-range-thumb {
          width: 22px; height: 22px;
          border-radius: 50%;
          background: #F97316;
          border: 3px solid #fff;
          box-shadow: 0 2px 8px rgba(249,115,22,0.55);
          cursor: pointer;
        }
        .premium-range::-webkit-slider-runnable-track { background: transparent; height: 6px; }
        .premium-range::-moz-range-track { background: transparent; height: 6px; }
        .premium-range:focus { outline: none; }
      `}</style>
    </div>
  );
}
