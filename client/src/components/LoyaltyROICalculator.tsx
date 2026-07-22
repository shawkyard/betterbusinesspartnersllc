/**
 * LoyaltyROICalculator — BBP LLC / LoyaltyIQ
 * Mathematically correct 5-step loyalty ROI wizard
 *
 * MATH MODEL:
 * ─────────────────────────────────────────────────────────────────────────────
 * Step 1: Inputs
 *   totalCustomers  = annualRevenue / (aov * purchaseFreq)   [if not provided]
 *   totalOrders     = totalCustomers * purchaseFreq
 *
 * Step 2: Loyalty Assumptions
 *   enrolledMembers = totalCustomers * (enrollRate / 100)
 *   activeMembers   = enrolledMembers * (activeRate / 100)
 *   liftedAOV       = aov * (1 + aovLift / 100)
 *   liftedFreq      = purchaseFreq * (1 + freqLift / 100)
 *   baseRevenue     = activeMembers * aov * purchaseFreq
 *   incrementalRev  = activeMembers * liftedAOV * liftedFreq - baseRevenue
 *
 * Step 3: Costs (TCO)
 *   rewardsCost     = incrementalRev * (rewardsPct / 100) * (rewardsMargin / 100)
 *   marketingCost   = incrementalRev * (marketingPct / 100)
 *   laborCost       = incrementalRev * (laborPct / 100)
 *   variableCosts   = rewardsCost + marketingCost + laborCost
 *   fixedCosts      = saasAnnual + implFees + otherAnnual
 *   totalTCO        = variableCosts + fixedCosts
 *
 * Step 4: ROI Analysis
 *   netValue        = incrementalRev - totalTCO
 *   roiMultiple     = netValue / totalTCO  (expressed as %)
 *   paybackMonths   = totalTCO / (incrementalRev / 12)
 *
 * Step 5: 5-Year Projection
 *   Year N enrolled = min(totalCustomers, enrolledY1 * (1 + growthRate)^(N-1))
 *   Year N active   = enrolledN * activeRate
 *   Year N incRev   = activeN * liftedAOV * liftedFreq - activeN * aov * purchaseFreq
 *   Year N costs    = variableCosts_N + fixedCosts (fixed stays flat)
 *   Year N netProfit= incRevN - costsN
 * ─────────────────────────────────────────────────────────────────────────────
 */

import { useState, useCallback } from 'react';
import { trpc } from '@/lib/trpc';
import { toast } from 'sonner';

// ─── Constants ────────────────────────────────────────────────────────────────
const ORANGE = '#F97316';
const DARK = '#0d0d1a';
const CARD_BG = '#1a1a2e';
const BORDER = 'rgba(255,255,255,0.08)';
const FONT = "'Plus Jakarta Sans', sans-serif";

// ─── Types ────────────────────────────────────────────────────────────────────
type Mode = 'cold' | 'active';
type Channel = 'ecommerce' | 'pos' | 'email' | 'cpg';
type Preset = 'conservative' | 'realistic' | 'aggressive';

interface ChannelMetrics {
  annualRevenue: string;
  aov: string;
  purchaseFreq: string;
  useConversionModel: boolean;
}

interface ContactInfo {
  firstName: string;
  lastName: string;
  title: string;
  companyName: string;
  email: string;
  phone: string;
}

interface Step1Data {
  mode: Mode;
  channels: Channel[];
  contact: ContactInfo;
  metricsSource: 'provided' | 'estimate';
  knowCustomerCount: boolean;
  manualCustomerCount: string;
  channelMetrics: Record<Channel, ChannelMetrics>;
}

interface Step2Data {
  totalCustomers: number;
  enrollRate: number;
  activeRate: number;
  aovLift: number;
  freqLift: number;
  preset: Preset;
}

interface Step3Data {
  rewardsPct: number;
  rewardsMargin: number;
  marketingPct: number;
  laborPct: number;
  saasAnnual: number;
  implFees: number;
  otherAnnual: number;
}

// ─── Math Engine ──────────────────────────────────────────────────────────────
function calcMetrics(s1: Step1Data, s2: Step2Data, s3: Step3Data) {
  // Aggregate across channels
  let totalAnnualRevenue = 0;
  let weightedAOV = 0;
  let weightedFreq = 0;
  let channelCount = 0;

  for (const ch of s1.channels) {
    const m = s1.channelMetrics[ch];
    const rev = parseFloat(m.annualRevenue) || 0;
    const aov = parseFloat(m.aov) || 0;
    const freq = parseFloat(m.purchaseFreq) || 0;
    totalAnnualRevenue += rev;
    if (aov > 0 && freq > 0) {
      weightedAOV += aov;
      weightedFreq += freq;
      channelCount++;
    }
  }

  const avgAOV = channelCount > 0 ? weightedAOV / channelCount : 100;
  const avgFreq = channelCount > 0 ? weightedFreq / channelCount : 2.5;

  // Total customers
  let totalCustomers = s2.totalCustomers;
  if (s1.knowCustomerCount && parseInt(s1.manualCustomerCount) > 0) {
    totalCustomers = parseInt(s1.manualCustomerCount);
  } else if (totalCustomers <= 0 && totalAnnualRevenue > 0 && avgAOV > 0 && avgFreq > 0) {
    totalCustomers = Math.round(totalAnnualRevenue / (avgAOV * avgFreq));
  }

  // Step 2 calculations
  const enrolledMembers = Math.round(totalCustomers * (s2.enrollRate / 100));
  const activeMembers = Math.round(enrolledMembers * (s2.activeRate / 100));
  const liftedAOV = avgAOV * (1 + s2.aovLift / 100);
  const liftedFreq = avgFreq * (1 + s2.freqLift / 100);
  const baseRevenue = activeMembers * avgAOV * avgFreq;
  const incrementalRev = Math.max(0, activeMembers * liftedAOV * liftedFreq - baseRevenue);

  // Step 3 costs
  const rewardsCost = incrementalRev * (s3.rewardsPct / 100) * (s3.rewardsMargin / 100);
  const marketingCost = incrementalRev * (s3.marketingPct / 100);
  const laborCost = incrementalRev * (s3.laborPct / 100);
  const variableCosts = rewardsCost + marketingCost + laborCost;
  const fixedCosts = s3.saasAnnual + s3.implFees + s3.otherAnnual;
  const totalTCO = variableCosts + fixedCosts;

  // ROI
  const netValue = incrementalRev - totalTCO;
  const roiPct = totalTCO > 0 ? (netValue / totalTCO) * 100 : 0;
  const paybackMonths = incrementalRev > 0 ? (totalTCO / (incrementalRev / 12)) : 0;

  // 5-year projection (20% YoY enrollment growth, capped at totalCustomers)
  const growthRate = 0.20;
  const years = [1, 2, 3, 4, 5].map((yr) => {
    const enrolledN = Math.min(totalCustomers, Math.round(enrolledMembers * Math.pow(1 + growthRate, yr - 1)));
    const activeN = Math.round(enrolledN * (s2.activeRate / 100));
    const incRevN = Math.max(0, activeN * liftedAOV * liftedFreq - activeN * avgAOV * avgFreq);
    const rewardsN = incRevN * (s3.rewardsPct / 100) * (s3.rewardsMargin / 100);
    const mktN = incRevN * (s3.marketingPct / 100);
    const laborN = incRevN * (s3.laborPct / 100);
    const varN = rewardsN + mktN + laborN;
    // Implementation fees only in year 1
    const fixedN = s3.saasAnnual + s3.otherAnnual + (yr === 1 ? s3.implFees : 0);
    const costsN = varN + fixedN;
    const netProfitN = incRevN - costsN;
    const roiN = costsN > 0 ? (netProfitN / costsN) * 100 : 0;
    return { yr, enrolledN, activeN, incRevN, costsN, netProfitN, roiN };
  });

  const fiveYearRevenue = years.reduce((s, y) => s + y.incRevN, 0);
  const fiveYearNetProfit = years.reduce((s, y) => s + y.netProfitN, 0);
  const peakEnrolled = years[4].enrolledN;
  const peakActive = years[4].activeN;

  return {
    totalCustomers,
    totalAnnualRevenue,
    avgAOV,
    avgFreq,
    enrolledMembers,
    activeMembers,
    liftedAOV,
    liftedFreq,
    baseRevenue,
    incrementalRev,
    rewardsCost,
    marketingCost,
    laborCost,
    variableCosts,
    fixedCosts,
    totalTCO,
    netValue,
    roiPct,
    paybackMonths,
    years,
    fiveYearRevenue,
    fiveYearNetProfit,
    peakEnrolled,
    peakActive,
  };
}

// ─── Helpers ──────────────────────────────────────────────────────────────────
function fmt(n: number, decimals = 0) {
  if (isNaN(n) || !isFinite(n)) return '$0';
  return '$' + Math.abs(n).toLocaleString('en-US', { maximumFractionDigits: decimals });
}
function fmtNum(n: number) {
  if (isNaN(n) || !isFinite(n)) return '0';
  return Math.round(n).toLocaleString('en-US');
}
function fmtPct(n: number) {
  if (isNaN(n) || !isFinite(n)) return '0%';
  return (n >= 0 ? '+' : '') + n.toFixed(0) + '%';
}

// ─── Sub-components ───────────────────────────────────────────────────────────
function SliderRow({
  label, hint, value, min, max, step, unit, onChange
}: {
  label: string; hint?: string; value: number; min: number; max: number; step: number;
  unit?: string; onChange: (v: number) => void;
}) {
  const pct = ((value - min) / (max - min)) * 100;
  return (
    <div style={{ marginBottom: '24px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
        <div>
          <span style={{ fontFamily: FONT, fontWeight: 700, fontSize: '14px', color: 'white' }}>{label}</span>
          {hint && <span style={{ fontFamily: FONT, fontSize: '12px', color: 'rgba(255,255,255,0.4)', marginLeft: '8px' }}>{hint}</span>}
        </div>
        <span style={{ fontFamily: FONT, fontWeight: 800, fontSize: '18px', color: ORANGE }}>
          {value >= 0 && unit !== '$' ? '+' : ''}{unit === '$' ? fmt(value) : `${value}%`}
        </span>
      </div>
      <div style={{ position: 'relative', height: '6px', background: 'rgba(255,255,255,0.1)', borderRadius: '3px' }}>
        <div style={{ position: 'absolute', left: 0, top: 0, height: '100%', width: `${pct}%`, background: `linear-gradient(90deg, ${ORANGE}, #fb923c)`, borderRadius: '3px' }} />
        <input
          type="range" min={min} max={max} step={step} value={value}
          onChange={e => onChange(parseFloat(e.target.value))}
          style={{ position: 'absolute', inset: 0, width: '100%', opacity: 0, cursor: 'pointer', height: '100%' }}
        />
        <div style={{
          position: 'absolute', top: '50%', left: `${pct}%`, transform: 'translate(-50%, -50%)',
          width: '18px', height: '18px', background: 'white', borderRadius: '50%',
          border: `3px solid ${ORANGE}`, boxShadow: `0 0 8px rgba(249,115,22,0.5)`,
          pointerEvents: 'none',
        }} />
      </div>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '4px' }}>
        <span style={{ fontFamily: FONT, fontSize: '11px', color: 'rgba(255,255,255,0.3)' }}>{unit === '$' ? fmt(min) : `${min}%`}</span>
        <span style={{ fontFamily: FONT, fontSize: '11px', color: 'rgba(255,255,255,0.3)' }}>{unit === '$' ? fmt(max) : `${max}%`}</span>
      </div>
    </div>
  );
}

function MetricCard({ label, value, sub, color = 'white', tag }: {
  label: string; value: string; sub?: string; color?: string; tag?: string;
}) {
  return (
    <div style={{ background: 'rgba(255,255,255,0.04)', border: `1px solid ${BORDER}`, borderRadius: '14px', padding: '20px', flex: 1, minWidth: '140px' }}>
      {tag && <div style={{ display: 'inline-block', background: ORANGE, borderRadius: '4px', padding: '2px 7px', fontFamily: FONT, fontWeight: 700, fontSize: '10px', color: 'white', marginBottom: '8px', letterSpacing: '0.05em', textTransform: 'uppercase' }}>{tag}</div>}
      <div style={{ fontFamily: FONT, fontSize: '12px', color: 'rgba(255,255,255,0.5)', marginBottom: '4px', textTransform: 'uppercase', letterSpacing: '0.06em' }}>{label}</div>
      <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: '26px', color, lineHeight: 1 }}>{value}</div>
      {sub && <div style={{ fontFamily: FONT, fontSize: '12px', color: 'rgba(255,255,255,0.4)', marginTop: '4px' }}>{sub}</div>}
    </div>
  );
}

function StepBadge({ step, total }: { step: number; total: number }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '24px' }}>
      {Array.from({ length: total }).map((_, i) => (
        <div key={i} style={{
          width: i === step - 1 ? '32px' : '8px', height: '8px',
          borderRadius: '4px',
          background: i < step ? ORANGE : 'rgba(255,255,255,0.15)',
          transition: 'all 0.3s ease',
        }} />
      ))}
      <span style={{ fontFamily: FONT, fontSize: '12px', color: 'rgba(255,255,255,0.4)', marginLeft: '4px' }}>
        STEP {step} OF {total}
      </span>
    </div>
  );
}

// ─── Default State ────────────────────────────────────────────────────────────
const defaultChannelMetrics: ChannelMetrics = {
  annualRevenue: '', aov: '', purchaseFreq: '', useConversionModel: false,
};

const defaultStep1: Step1Data = {
  mode: 'cold',
  channels: ['ecommerce'],
  contact: { firstName: '', lastName: '', title: '', companyName: '', email: '', phone: '' },
  metricsSource: 'estimate',
  knowCustomerCount: false,
  manualCustomerCount: '',
  channelMetrics: {
    ecommerce: { ...defaultChannelMetrics },
    pos: { ...defaultChannelMetrics },
    email: { ...defaultChannelMetrics },
    cpg: { ...defaultChannelMetrics },
  },
};

const defaultStep2: Step2Data = {
  totalCustomers: 0,
  enrollRate: 20,
  activeRate: 40,
  aovLift: 5,
  freqLift: 5,
  preset: 'conservative',
};

const defaultStep3: Step3Data = {
  rewardsPct: 5,
  rewardsMargin: 50,
  marketingPct: 2,
  laborPct: 2,
  saasAnnual: 0,
  implFees: 0,
  otherAnnual: 0,
};

const PRESETS: Record<Preset, Partial<Step2Data>> = {
  conservative: { enrollRate: 20, activeRate: 40 },
  realistic: { enrollRate: 30, activeRate: 50 },
  aggressive: { enrollRate: 45, activeRate: 65 },
};

const CHANNEL_LABELS: Record<Channel, string> = {
  ecommerce: 'E-commerce',
  pos: 'In-Store POS',
  email: 'Email/Mobile',
  cpg: 'CPG',
};

// ─── Main Component ───────────────────────────────────────────────────────────
export default function LoyaltyROICalculator() {
  const [step, setStep] = useState(0); // 0 = welcome
  const [s1, setS1] = useState<Step1Data>(defaultStep1);
  const [s2, setS2] = useState<Step2Data>(defaultStep2);
  const [s3, setS3] = useState<Step3Data>(defaultStep3);
  const [leadEmail, setLeadEmail] = useState('');
  const [leadName, setLeadName] = useState('');
  const [leadSubmitted, setLeadSubmitted] = useState(false);
  const [showResults, setShowResults] = useState(false);

  const subscribe = trpc.newsletter.subscribe.useMutation({
    onSuccess: () => {
      setLeadSubmitted(true);
      setShowResults(true);
    },
    onError: () => {
      setLeadSubmitted(true);
      setShowResults(true);
    },
  });

  const metrics = calcMetrics(s1, s2, s3);

  // ── Derived totals for Step 1 display ──
  const totalRevDisplay = s1.channels.reduce((sum, ch) => sum + (parseFloat(s1.channelMetrics[ch].annualRevenue) || 0), 0);
  const totalOrdersDisplay = s1.channels.reduce((sum, ch) => {
    const m = s1.channelMetrics[ch];
    const rev = parseFloat(m.annualRevenue) || 0;
    const aov = parseFloat(m.aov) || 0;
    return sum + (aov > 0 ? rev / aov : 0);
  }, 0);
  const totalCustomersDisplay = s1.knowCustomerCount && parseInt(s1.manualCustomerCount) > 0
    ? parseInt(s1.manualCustomerCount)
    : (totalOrdersDisplay > 0 && s1.channels.some(ch => parseFloat(s1.channelMetrics[ch].purchaseFreq) > 0)
      ? Math.round(totalOrdersDisplay / (s1.channels.reduce((sum, ch) => {
        const f = parseFloat(s1.channelMetrics[ch].purchaseFreq) || 0;
        return sum + f;
      }, 0) / s1.channels.length))
      : 0);

  const updateS1Channel = (ch: Channel, field: keyof ChannelMetrics, value: string | boolean) => {
    setS1(prev => ({
      ...prev,
      channelMetrics: {
        ...prev.channelMetrics,
        [ch]: { ...prev.channelMetrics[ch], [field]: value },
      },
    }));
  };

  const applyPreset = (preset: Preset) => {
    setS2(prev => ({ ...prev, ...PRESETS[preset], preset }));
  };

  const handleLeadSubmit = () => {
    if (!leadEmail || !leadEmail.includes('@')) {
      toast.error('Please enter a valid email address');
      return;
    }
    subscribe.mutate({ name: leadName, email: leadEmail, source: 'popup' });
  };

  // ── Styles ──
  const inputStyle: React.CSSProperties = {
    width: '100%', padding: '12px 14px', borderRadius: '10px',
    background: 'rgba(255,255,255,0.06)', border: `1px solid ${BORDER}`,
    color: 'white', fontFamily: FONT, fontSize: '14px', outline: 'none',
    boxSizing: 'border-box',
  };
  const labelStyle: React.CSSProperties = {
    fontFamily: FONT, fontSize: '12px', color: 'rgba(255,255,255,0.5)',
    textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '6px', display: 'block',
  };
  const btnPrimary: React.CSSProperties = {
    padding: '14px 32px', borderRadius: '12px',
    background: `linear-gradient(135deg, ${ORANGE}, #ea580c)`,
    border: 'none', cursor: 'pointer', fontFamily: FONT, fontWeight: 700,
    fontSize: '15px', color: 'white', boxShadow: `0 6px 20px rgba(249,115,22,0.4)`,
  };
  const btnSecondary: React.CSSProperties = {
    padding: '14px 24px', borderRadius: '12px',
    background: 'rgba(255,255,255,0.06)', border: `1px solid ${BORDER}`,
    cursor: 'pointer', fontFamily: FONT, fontWeight: 600, fontSize: '15px', color: 'white',
  };

  // ─────────────────────────────────────────────────────────────────────────────
  // STEP 0: Welcome / Mode + Channel Selection
  // ─────────────────────────────────────────────────────────────────────────────
  if (step === 0) {
    return (
      <div style={{ background: DARK, borderRadius: '24px', padding: '48px', maxWidth: '900px', margin: '0 auto', border: `1px solid ${BORDER}` }}>
        <div style={{ display: 'flex', gap: '20px', alignItems: 'flex-start', marginBottom: '40px' }}>
          <div style={{ width: '64px', height: '64px', background: `linear-gradient(135deg, ${ORANGE}, #ea580c)`, borderRadius: '16px', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, fontSize: '28px' }}>🧮</div>
          <div>
            <h2 style={{ fontFamily: FONT, fontWeight: 900, fontSize: 'clamp(28px, 4vw, 42px)', color: ORANGE, margin: '0 0 8px', lineHeight: 1.1 }}>Loyalty ROI Calculator</h2>
            <p style={{ fontFamily: FONT, fontSize: '16px', color: 'rgba(255,255,255,0.6)', margin: 0, lineHeight: 1.6 }}>Stop guessing. Start projecting.<br />Use our advanced model to calculate the true incremental value of your loyalty program.</p>
          </div>
        </div>

        {/* Mode Selection */}
        <div style={{ marginBottom: '32px' }}>
          <label style={labelStyle}>Select Analysis Mode</label>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
            {(['cold', 'active'] as Mode[]).map(m => (
              <button key={m} onClick={() => setS1(prev => ({ ...prev, mode: m }))}
                style={{
                  padding: '20px', borderRadius: '14px', cursor: 'pointer', textAlign: 'left',
                  background: s1.mode === m ? 'rgba(249,115,22,0.15)' : 'rgba(255,255,255,0.04)',
                  border: `2px solid ${s1.mode === m ? ORANGE : BORDER}`,
                  transition: 'all 0.2s',
                }}>
                <div style={{ fontSize: '24px', marginBottom: '8px' }}>{m === 'cold' ? '🎯' : '👥'}</div>
                <div style={{ fontFamily: FONT, fontWeight: 700, fontSize: '16px', color: 'white' }}>{m === 'cold' ? 'Cold Outreach' : 'Active Deal'}</div>
                <div style={{ fontFamily: FONT, fontSize: '12px', color: 'rgba(255,255,255,0.4)', marginTop: '4px' }}>
                  {m === 'cold' ? 'Prospect has no existing program' : 'Prospect has an active loyalty program'}
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Revenue Channels */}
        <div style={{ marginBottom: '32px' }}>
          <label style={labelStyle}>Revenue Channels</label>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {(Object.entries(CHANNEL_LABELS) as [Channel, string][]).map(([ch, label]) => {
              const checked = s1.channels.includes(ch);
              return (
                <button key={ch} onClick={() => {
                  setS1(prev => ({
                    ...prev,
                    channels: checked
                      ? prev.channels.filter(c => c !== ch)
                      : [...prev.channels, ch],
                  }));
                }}
                  style={{
                    display: 'flex', alignItems: 'center', gap: '14px', padding: '16px 18px',
                    borderRadius: '12px', cursor: 'pointer', textAlign: 'left',
                    background: checked ? 'rgba(249,115,22,0.08)' : 'rgba(255,255,255,0.04)',
                    border: `1px solid ${checked ? ORANGE : BORDER}`,
                    transition: 'all 0.2s',
                  }}>
                  <div style={{
                    width: '22px', height: '22px', borderRadius: '6px',
                    background: checked ? ORANGE : 'transparent',
                    border: `2px solid ${checked ? ORANGE : 'rgba(255,255,255,0.3)'}`,
                    display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
                  }}>
                    {checked && <span style={{ color: 'white', fontSize: '13px', fontWeight: 700 }}>✓</span>}
                  </div>
                  <span style={{ fontFamily: FONT, fontWeight: 600, fontSize: '15px', color: 'white' }}>{label}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div style={{ display: 'flex', gap: '12px', justifyContent: 'flex-end' }}>
          <button
            onClick={() => { if (s1.channels.length > 0) setStep(1); else toast.error('Select at least one channel'); }}
            style={btnPrimary}>
            Start Calculator →
          </button>
          <button onClick={() => {
            setS1(defaultStep1);
            setS2(defaultStep2);
            setS3(defaultStep3);
            setLeadEmail('');
            setLeadName('');
            setLeadSubmitted(false);
            setShowResults(false);
          }} style={{ ...btnSecondary, padding: '14px', borderRadius: '12px', fontSize: '18px' }} title="Reset">
            ↺
          </button>
        </div>
      </div>
    );
  }

  // ─────────────────────────────────────────────────────────────────────────────
  // STEP 1: Contact + Business Inputs
  // ─────────────────────────────────────────────────────────────────────────────
  if (step === 1) {
    return (
      <div style={{ background: DARK, borderRadius: '24px', padding: '48px', maxWidth: '900px', margin: '0 auto', border: `1px solid ${BORDER}` }}>
        <button onClick={() => setStep(0)} style={{ background: 'none', border: 'none', color: 'rgba(255,255,255,0.5)', cursor: 'pointer', fontFamily: FONT, fontSize: '13px', marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '6px' }}>
          ‹ Back to Welcome
        </button>
        <StepBadge step={1} total={5} />
        <h2 style={{ fontFamily: FONT, fontWeight: 800, fontSize: '32px', color: 'white', margin: '0 0 6px' }}>Contact + Business Inputs</h2>
        <p style={{ fontFamily: FONT, fontSize: '14px', color: 'rgba(255,255,255,0.5)', margin: '0 0 32px' }}>Enter details for each selected channel (Optional)</p>

        {/* Contact Info */}
        <div style={{ background: CARD_BG, borderRadius: '16px', padding: '24px', marginBottom: '24px', border: `1px solid ${BORDER}` }}>
          <h3 style={{ fontFamily: FONT, fontWeight: 700, fontSize: '16px', color: 'white', margin: '0 0 20px' }}>Contact Information</h3>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
            {[
              { field: 'firstName', label: 'First Name', placeholder: 'Alma' },
              { field: 'lastName', label: 'Last Name', placeholder: 'Hawkyard' },
              { field: 'title', label: 'Title', placeholder: 'Sales' },
              { field: 'companyName', label: 'Company Name', placeholder: 'Aldo Group' },
              { field: 'email', label: 'Email', placeholder: 'scott@company.com' },
              { field: 'phone', label: 'Phone', placeholder: '(555) 000-0000' },
            ].map(({ field, label, placeholder }) => (
              <div key={field}>
                <label style={labelStyle}>{label}</label>
                <input
                  type={field === 'email' ? 'email' : 'text'}
                  placeholder={placeholder}
                  value={(s1.contact as any)[field]}
                  onChange={e => setS1(prev => ({ ...prev, contact: { ...prev.contact, [field]: e.target.value } }))}
                  style={inputStyle}
                />
              </div>
            ))}
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginTop: '16px' }}>
            <div>
              <label style={labelStyle}>Email Type</label>
              <select value={s1.mode === 'cold' ? 'Cold Outreach' : 'Active Deal'}
                onChange={() => { }}
                style={{ ...inputStyle, appearance: 'none' }}>
                <option>Cold Outreach</option>
                <option>Active Deal</option>
              </select>
            </div>
            <div>
              <label style={labelStyle}>Metrics Source</label>
              <select value={s1.metricsSource}
                onChange={e => setS1(prev => ({ ...prev, metricsSource: e.target.value as any }))}
                style={{ ...inputStyle, appearance: 'none' }}>
                <option value="estimate">Not Provided (Estimate-Based)</option>
                <option value="provided">Client Provided</option>
              </select>
            </div>
          </div>
        </div>

        {/* Channel Metrics */}
        <div style={{ background: CARD_BG, borderRadius: '16px', padding: '24px', marginBottom: '24px', border: `1px solid ${BORDER}` }}>
          <h3 style={{ fontFamily: FONT, fontWeight: 700, fontSize: '16px', color: 'white', margin: '0 0 20px' }}>Channel Metrics</h3>
          {s1.channels.map(ch => (
            <div key={ch} style={{ marginBottom: '24px', paddingBottom: '24px', borderBottom: `1px solid ${BORDER}` }}>
              <h4 style={{ fontFamily: FONT, fontWeight: 700, fontSize: '14px', color: ORANGE, margin: '0 0 16px' }}>{CHANNEL_LABELS[ch]}</h4>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '14px' }}>
                <div>
                  <label style={labelStyle}>Annual Revenue ($)</label>
                  <input type="number" placeholder="e.g., 1000000"
                    value={s1.channelMetrics[ch].annualRevenue}
                    onChange={e => updateS1Channel(ch, 'annualRevenue', e.target.value)}
                    style={inputStyle} />
                </div>
                <div>
                  <label style={labelStyle}>AOV ($)</label>
                  <input type="number" placeholder="e.g., 100"
                    value={s1.channelMetrics[ch].aov}
                    onChange={e => updateS1Channel(ch, 'aov', e.target.value)}
                    style={inputStyle} />
                </div>
                <div>
                  <label style={labelStyle}>Purchase Frequency</label>
                  <input type="number" placeholder="e.g., 2.5"
                    value={s1.channelMetrics[ch].purchaseFreq}
                    onChange={e => updateS1Channel(ch, 'purchaseFreq', e.target.value)}
                    style={inputStyle} />
                </div>
              </div>
              <div style={{ marginTop: '12px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                <input type="checkbox" id={`conv-${ch}`}
                  checked={s1.channelMetrics[ch].useConversionModel}
                  onChange={e => updateS1Channel(ch, 'useConversionModel', e.target.checked)}
                  style={{ width: '18px', height: '18px', accentColor: ORANGE }} />
                <label htmlFor={`conv-${ch}`} style={{ ...labelStyle, margin: 0, textTransform: 'none', fontSize: '13px', cursor: 'pointer' }}>
                  Use Conversion Model?
                </label>
              </div>
            </div>
          ))}

          {/* Know customer count */}
          <div style={{ marginTop: '8px', display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '16px' }}>
            <input type="checkbox" id="know-count"
              checked={s1.knowCustomerCount}
              onChange={e => setS1(prev => ({ ...prev, knowCustomerCount: e.target.checked }))}
              style={{ width: '18px', height: '18px', accentColor: ORANGE }} />
            <label htmlFor="know-count" style={{ ...labelStyle, margin: 0, textTransform: 'none', fontSize: '13px', cursor: 'pointer' }}>
              I know my customer count
            </label>
          </div>
          {s1.knowCustomerCount && (
            <input type="number" placeholder="e.g., 250000"
              value={s1.manualCustomerCount}
              onChange={e => setS1(prev => ({ ...prev, manualCustomerCount: e.target.value }))}
              style={{ ...inputStyle, marginBottom: '16px' }} />
          )}
        </div>

        {/* Summary cards */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '14px', marginBottom: '32px' }}>
          <MetricCard label="Total Revenue" value={fmt(totalRevDisplay)} tag="Sum" />
          <MetricCard label="Total Orders" value={fmtNum(totalOrdersDisplay)} tag="Calculated" />
          <MetricCard label="Total Customers" value={fmtNum(totalCustomersDisplay)} tag="Est" />
        </div>

        <div style={{ display: 'flex', gap: '12px', justifyContent: 'space-between' }}>
          <button onClick={() => setStep(0)} style={btnSecondary}>‹ Back</button>
          <button onClick={() => {
            // Sync totalCustomers to step2 for slider display
            setS2(prev => ({ ...prev, totalCustomers: totalCustomersDisplay }));
            setStep(2);
          }} style={btnPrimary}>Next: Loyalty Assumptions ›</button>
        </div>
      </div>
    );
  }

  // ─────────────────────────────────────────────────────────────────────────────
  // STEP 2: Loyalty Assumptions
  // ─────────────────────────────────────────────────────────────────────────────
  if (step === 2) {
    const enrolled = Math.round(s2.totalCustomers * (s2.enrollRate / 100));
    const active = Math.round(enrolled * (s2.activeRate / 100));
    const avgAOV = metrics.avgAOV;
    const avgFreq = metrics.avgFreq;
    const liftedAOV = avgAOV * (1 + s2.aovLift / 100);
    const liftedFreq = avgFreq * (1 + s2.freqLift / 100);
    const incRev = Math.max(0, active * liftedAOV * liftedFreq - active * avgAOV * avgFreq);

    return (
      <div style={{ background: DARK, borderRadius: '24px', padding: '48px', maxWidth: '900px', margin: '0 auto', border: `1px solid ${BORDER}` }}>
        <button onClick={() => setStep(1)} style={{ background: 'none', border: 'none', color: 'rgba(255,255,255,0.5)', cursor: 'pointer', fontFamily: FONT, fontSize: '13px', marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '6px' }}>
          ‹ Back to Assumptions
        </button>
        <StepBadge step={2} total={5} />
        <h2 style={{ fontFamily: FONT, fontWeight: 800, fontSize: '32px', color: 'white', margin: '0 0 32px' }}>Loyalty Assumptions</h2>

        {/* Total Customers input */}
        <div style={{ background: CARD_BG, borderRadius: '16px', padding: '24px', marginBottom: '24px', border: `1px solid ${BORDER}` }}>
          <label style={{ ...labelStyle, fontSize: '14px', fontWeight: 700, color: 'white', textTransform: 'none' }}>
            Total Customers
          </label>
          <input type="number" placeholder="e.g., 250000"
            value={s2.totalCustomers || ''}
            onChange={e => setS2(prev => ({ ...prev, totalCustomers: parseInt(e.target.value) || 0 }))}
            style={{ ...inputStyle, fontSize: '18px', fontWeight: 700, border: `2px solid ${ORANGE}` }} />
          <p style={{ fontFamily: FONT, fontSize: '12px', color: 'rgba(255,255,255,0.4)', margin: '8px 0 0' }}>
            This is your starting point for all loyalty program calculations.
          </p>
        </div>

        {/* Quick Presets */}
        <div style={{ marginBottom: '28px' }}>
          <h3 style={{ fontFamily: FONT, fontWeight: 700, fontSize: '16px', color: 'white', margin: '0 0 14px' }}>Quick Presets</h3>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '10px' }}>
            {(Object.entries(PRESETS) as [Preset, Partial<Step2Data>][]).map(([key, vals]) => (
              <button key={key} onClick={() => applyPreset(key)}
                style={{
                  padding: '16px', borderRadius: '12px', cursor: 'pointer', textAlign: 'left',
                  background: s2.preset === key ? 'rgba(59,130,246,0.2)' : 'rgba(255,255,255,0.04)',
                  border: `2px solid ${s2.preset === key ? '#3B82F6' : BORDER}`,
                  transition: 'all 0.2s',
                }}>
                <div style={{ fontFamily: FONT, fontWeight: 700, fontSize: '14px', color: 'white', textTransform: 'capitalize' }}>{key}</div>
                <div style={{ fontFamily: FONT, fontSize: '12px', color: 'rgba(255,255,255,0.4)', marginTop: '4px' }}>
                  {vals.enrollRate}% Enroll / {vals.activeRate}% Active
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Sliders */}
        <div style={{ background: CARD_BG, borderRadius: '16px', padding: '24px', marginBottom: '24px', border: `1px solid ${BORDER}` }}>
          <SliderRow label="Enrollment Rate" hint="% of customers who join" value={s2.enrollRate} min={0} max={100} step={1}
            onChange={v => setS2(prev => ({ ...prev, enrollRate: v, preset: 'conservative' }))} />
          <SliderRow label="Active Rate" hint="% of enrolled who transact" value={s2.activeRate} min={0} max={100} step={1}
            onChange={v => setS2(prev => ({ ...prev, activeRate: v, preset: 'conservative' }))} />
          <div style={{ borderTop: `1px solid ${BORDER}`, margin: '8px 0 24px' }} />
          <SliderRow label="AOV Lift" hint="Avg order value increase" value={s2.aovLift} min={-50} max={200} step={1}
            onChange={v => setS2(prev => ({ ...prev, aovLift: v }))} />
          <SliderRow label="Frequency Lift" hint="Purchase frequency increase" value={s2.freqLift} min={-50} max={200} step={1}
            onChange={v => setS2(prev => ({ ...prev, freqLift: v }))} />
        </div>

        {/* Program Impact Funnel */}
        <div style={{ background: CARD_BG, borderRadius: '16px', padding: '24px', marginBottom: '32px', border: `1px solid ${BORDER}` }}>
          <h3 style={{ fontFamily: FONT, fontWeight: 700, fontSize: '16px', color: 'white', margin: '0 0 20px' }}>Program Impact Funnel</h3>
          {s2.totalCustomers > 0 ? (
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '14px' }}>
              <MetricCard label="Total Customers" value={fmtNum(s2.totalCustomers)} sub="Starting base" />
              <MetricCard label="Enrolled Members" value={fmtNum(enrolled)} sub={`${s2.enrollRate}% enrollment`} color={ORANGE} />
              <MetricCard label="Active Members" value={fmtNum(active)} sub={`${s2.activeRate}% active rate`} color="#22C55E" />
              <MetricCard label="Lifted AOV" value={fmt(liftedAOV, 2)} sub={`was ${fmt(avgAOV, 2)}`} />
              <MetricCard label="Lifted Frequency" value={`${liftedFreq.toFixed(2)}x`} sub={`was ${avgFreq.toFixed(2)}x`} />
              <MetricCard label="Incremental Revenue" value={fmt(incRev)} sub="Year 1 estimate" color={ORANGE} />
            </div>
          ) : (
            <div style={{ textAlign: 'center', padding: '32px', color: 'rgba(255,255,255,0.4)', fontFamily: FONT }}>
              <div style={{ fontSize: '32px', marginBottom: '12px' }}>ℹ️</div>
              <div style={{ fontWeight: 700, color: '#3B82F6', marginBottom: '8px' }}>Enter Total Customers above to see funnel calculations</div>
              <div style={{ fontSize: '13px' }}>All enrollment, activity, and revenue metrics will appear here once you provide your customer base size.</div>
            </div>
          )}
        </div>

        <div style={{ display: 'flex', gap: '12px', justifyContent: 'space-between' }}>
          <button onClick={() => setStep(1)} style={btnSecondary}>‹ Back</button>
          <button onClick={() => setStep(3)} style={btnPrimary}>Next: Program Cost Structure ›</button>
        </div>
      </div>
    );
  }

  // ─────────────────────────────────────────────────────────────────────────────
  // STEP 3: Program Cost Structure
  // ─────────────────────────────────────────────────────────────────────────────
  if (step === 3) {
    const rewardsCostDisplay = metrics.incrementalRev * (s3.rewardsPct / 100) * (s3.rewardsMargin / 100);
    const mktCostDisplay = metrics.incrementalRev * (s3.marketingPct / 100);
    const laborCostDisplay = metrics.incrementalRev * (s3.laborPct / 100);
    const varCostDisplay = rewardsCostDisplay + mktCostDisplay + laborCostDisplay;
    const fixedCostDisplay = s3.saasAnnual + s3.implFees + s3.otherAnnual;
    const totalTCODisplay = varCostDisplay + fixedCostDisplay;

    const costSliders = [
      { label: 'Rewards as % of Incremental Revenue', hint: 'Program Generosity (Gross Liability)', key: 'rewardsPct', icon: '🎁', min: 0, max: 30, step: 0.5, dollarVal: rewardsCostDisplay, subLabel: 'Low Generosity', subLabelRight: 'High Generosity' },
      { label: 'Rewards Margin %', hint: 'Net cost after margins/breakage', key: 'rewardsMargin', icon: '💰', min: 0, max: 100, step: 1, dollarVal: rewardsCostDisplay, subLabel: 'High Margin (Points)', subLabelRight: 'Cash Equivalent' },
      { label: 'Marketing Reinvestment', hint: 'Ad spend as % of Incremental Revenue', key: 'marketingPct', icon: '📈', min: 0, max: 20, step: 0.5, dollarVal: mktCostDisplay, subLabel: '', subLabelRight: '' },
      { label: 'Operational Labor', hint: 'Staffing cost as % of Incremental Revenue', key: 'laborPct', icon: '👥', min: 0, max: 20, step: 0.5, dollarVal: laborCostDisplay, subLabel: '', subLabelRight: '' },
    ];

    return (
      <div style={{ background: DARK, borderRadius: '24px', padding: '48px', maxWidth: '900px', margin: '0 auto', border: `1px solid ${BORDER}` }}>
        <button onClick={() => setStep(2)} style={{ background: 'none', border: 'none', color: 'rgba(255,255,255,0.5)', cursor: 'pointer', fontFamily: FONT, fontSize: '13px', marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '6px' }}>
          ‹ Back to Assumptions
        </button>
        <StepBadge step={3} total={5} />
        <h2 style={{ fontFamily: FONT, fontWeight: 800, fontSize: '32px', color: 'white', margin: '0 0 6px' }}>Program Cost Structure</h2>
        <p style={{ fontFamily: FONT, fontSize: '14px', color: 'rgba(255,255,255,0.5)', margin: '0 0 32px' }}>Define cost drivers to calculate Total Cost of Ownership (TCO)</p>

        {/* Variable Cost Drivers */}
        <div style={{ background: CARD_BG, borderRadius: '16px', padding: '24px', marginBottom: '24px', border: `1px solid ${BORDER}` }}>
          <h3 style={{ fontFamily: FONT, fontWeight: 700, fontSize: '16px', color: 'white', margin: '0 0 20px', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span>📈</span> Variable Cost Drivers
          </h3>
          {costSliders.map(({ label, hint, key, icon, min, max, step: sliderStep, dollarVal, subLabel, subLabelRight }) => {
            const val = (s3 as any)[key] as number;
            const pct = ((val - min) / (max - min)) * 100;
            return (
              <div key={key} style={{ background: 'rgba(255,255,255,0.03)', borderRadius: '12px', padding: '18px', marginBottom: '12px', border: `1px solid ${BORDER}` }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '12px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <span style={{ fontSize: '20px' }}>{icon}</span>
                    <div>
                      <div style={{ fontFamily: FONT, fontWeight: 700, fontSize: '14px', color: 'white' }}>{label}</div>
                      <div style={{ fontFamily: FONT, fontSize: '12px', color: 'rgba(255,255,255,0.4)' }}>{hint}</div>
                    </div>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: '20px', color: 'white' }}>{val}%</div>
                    <div style={{ fontFamily: FONT, fontSize: '12px', color: ORANGE }}>{fmt(dollarVal)}</div>
                  </div>
                </div>
                <div style={{ position: 'relative', height: '6px', background: 'rgba(255,255,255,0.1)', borderRadius: '3px' }}>
                  <div style={{ position: 'absolute', left: 0, top: 0, height: '100%', width: `${pct}%`, background: `linear-gradient(90deg, ${ORANGE}, #fb923c)`, borderRadius: '3px' }} />
                  <input type="range" min={min} max={max} step={sliderStep} value={val}
                    onChange={e => setS3(prev => ({ ...prev, [key]: parseFloat(e.target.value) }))}
                    style={{ position: 'absolute', inset: 0, width: '100%', opacity: 0, cursor: 'pointer', height: '100%' }} />
                  <div style={{ position: 'absolute', top: '50%', left: `${pct}%`, transform: 'translate(-50%, -50%)', width: '18px', height: '18px', background: 'white', borderRadius: '50%', border: `3px solid ${ORANGE}`, pointerEvents: 'none' }} />
                </div>
                {(subLabel || subLabelRight) && (
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '4px' }}>
                    <span style={{ fontFamily: FONT, fontSize: '11px', color: 'rgba(255,255,255,0.3)' }}>{subLabel}</span>
                    <span style={{ fontFamily: FONT, fontSize: '11px', color: 'rgba(255,255,255,0.3)' }}>{subLabelRight}</span>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Fixed Costs */}
        <div style={{ background: CARD_BG, borderRadius: '16px', padding: '24px', marginBottom: '24px', border: `1px solid ${BORDER}` }}>
          <h3 style={{ fontFamily: FONT, fontWeight: 700, fontSize: '16px', color: 'white', margin: '0 0 20px', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span>%</span> Fixed Costs
          </h3>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
            {[
              { key: 'saasAnnual', label: 'Annual SaaS Platform', hint: 'Platform annual recurring revenue' },
              { key: 'implFees', label: 'Implementation Fees', hint: 'Initial configuration' },
              { key: 'otherAnnual', label: 'Other Annual Costs', hint: 'Contingency & other ops' },
            ].map(({ key, label, hint }) => (
              <div key={key}>
                <label style={labelStyle}>{label}</label>
                <div style={{ position: 'relative' }}>
                  <span style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'rgba(255,255,255,0.4)', fontFamily: FONT }}>$</span>
                  <input type="number" placeholder="0"
                    value={(s3 as any)[key] || ''}
                    onChange={e => setS3(prev => ({ ...prev, [key]: parseFloat(e.target.value) || 0 }))}
                    style={{ ...inputStyle, paddingLeft: '28px' }} />
                </div>
                <div style={{ fontFamily: FONT, fontSize: '11px', color: 'rgba(255,255,255,0.3)', marginTop: '4px' }}>{hint}</div>
              </div>
            ))}
          </div>
        </div>

        {/* TCO Summary */}
        <div style={{ background: 'rgba(30,40,70,0.8)', borderRadius: '14px', padding: '20px', marginBottom: '32px', border: `1px solid rgba(59,130,246,0.2)` }}>
          <div style={{ fontFamily: FONT, fontWeight: 700, fontSize: '12px', color: 'rgba(255,255,255,0.5)', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '14px' }}>
            Estimated Year 1 Investment
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr 1fr', gap: '12px' }}>
            <div>
              <div style={{ fontFamily: FONT, fontSize: '11px', color: 'rgba(255,255,255,0.4)' }}>Total Fixed Costs</div>
              <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: '18px', color: 'white' }}>{fmt(fixedCostDisplay)}</div>
            </div>
            <div>
              <div style={{ fontFamily: FONT, fontSize: '11px', color: 'rgba(255,255,255,0.4)' }}>Variable Ops (Mkt/Labor)</div>
              <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: '18px', color: 'white' }}>{fmt(mktCostDisplay + laborCostDisplay)}</div>
            </div>
            <div>
              <div style={{ fontFamily: FONT, fontSize: '11px', color: 'rgba(255,255,255,0.4)' }}>Rewards Liability</div>
              <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: '18px', color: ORANGE }}>{fmt(rewardsCostDisplay)}</div>
            </div>
            <div>
              <div style={{ fontFamily: FONT, fontSize: '11px', color: 'rgba(255,255,255,0.4)' }}>Total TCO</div>
              <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: '22px', color: 'white' }}>{fmt(totalTCODisplay)}</div>
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', gap: '12px', justifyContent: 'space-between' }}>
          <button onClick={() => setStep(2)} style={btnSecondary}>‹ Back</button>
          <button onClick={() => setStep(4)} style={btnPrimary}>Next: 5-Year Projection ›</button>
        </div>
      </div>
    );
  }

  // ─────────────────────────────────────────────────────────────────────────────
  // STEP 4: Executive ROI Analysis
  // ─────────────────────────────────────────────────────────────────────────────
  if (step === 4) {
    const m = metrics;
    const roiColor = m.roiPct >= 0 ? '#22C55E' : '#EF4444';

    return (
      <div style={{ background: DARK, borderRadius: '24px', padding: '48px', maxWidth: '900px', margin: '0 auto', border: `1px solid ${BORDER}` }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '8px' }}>
          <button onClick={() => setStep(3)} style={{ background: 'none', border: 'none', color: 'rgba(255,255,255,0.5)', cursor: 'pointer', fontFamily: FONT, fontSize: '13px', display: 'flex', alignItems: 'center', gap: '6px' }}>
            ‹ Back to Costs
          </button>
          <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
            <span style={{ background: ORANGE, borderRadius: '6px', padding: '3px 10px', fontFamily: FONT, fontWeight: 700, fontSize: '11px', color: 'white' }}>STEP 4 OF 5</span>
            <span style={{ fontFamily: FONT, fontSize: '11px', color: '#22C55E', fontWeight: 700 }}>✓ ANALYSIS COMPLETE</span>
          </div>
        </div>

        <h2 style={{ fontFamily: FONT, fontWeight: 800, fontSize: '36px', color: 'white', margin: '16px 0 32px' }}>
          Executive <span style={{ color: ORANGE }}>ROI Analysis</span>
        </h2>

        {/* KPI Cards */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr 1fr', gap: '14px', marginBottom: '32px' }}>
          <div style={{ background: CARD_BG, borderRadius: '14px', padding: '20px', border: `1px solid ${BORDER}` }}>
            <div style={{ fontFamily: FONT, fontSize: '11px', color: ORANGE, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '8px' }}>Net Value Created</div>
            <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: '28px', color: m.netValue >= 0 ? '#22C55E' : '#EF4444' }}>{m.netValue < 0 ? '-' : ''}{fmt(Math.abs(m.netValue))}</div>
            <div style={{ fontFamily: FONT, fontSize: '12px', color: 'rgba(255,255,255,0.4)', marginTop: '4px' }}>5-Year Net Profit Impact</div>
          </div>
          <div style={{ background: CARD_BG, borderRadius: '14px', padding: '20px', border: `1px solid ${BORDER}` }}>
            <div style={{ fontFamily: FONT, fontSize: '11px', color: 'rgba(255,255,255,0.5)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '8px' }}>ROI Multiple</div>
            <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: '28px', color: roiColor }}>{fmtPct(m.roiPct)}</div>
            <div style={{ fontFamily: FONT, fontSize: '12px', color: 'rgba(255,255,255,0.4)', marginTop: '4px' }}>Return on capital invested</div>
          </div>
          <div style={{ background: CARD_BG, borderRadius: '14px', padding: '20px', border: `1px solid ${BORDER}` }}>
            <div style={{ fontFamily: FONT, fontSize: '11px', color: 'rgba(255,255,255,0.5)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '8px' }}>Payback Period</div>
            <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: '28px', color: 'white' }}>
              {m.paybackMonths > 0 && isFinite(m.paybackMonths) ? m.paybackMonths.toFixed(1) : '0.0'}
              <span style={{ fontSize: '16px', fontWeight: 600, color: 'rgba(255,255,255,0.5)', marginLeft: '4px' }}>Mo</span>
            </div>
            <div style={{ fontFamily: FONT, fontSize: '12px', color: 'rgba(255,255,255,0.4)', marginTop: '4px' }}>Time to break even</div>
          </div>
          <div style={{ background: CARD_BG, borderRadius: '14px', padding: '20px', border: `1px solid ${BORDER}` }}>
            <div style={{ fontFamily: FONT, fontSize: '11px', color: 'rgba(255,255,255,0.5)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '8px' }}>Annual Profit Impact</div>
            <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: '28px', color: m.netValue >= 0 ? '#22C55E' : '#EF4444' }}>{m.netValue < 0 ? '-' : ''}{fmt(Math.abs(m.netValue))}</div>
            <div style={{ fontFamily: FONT, fontSize: '12px', color: 'rgba(255,255,255,0.4)', marginTop: '4px' }}>Year 1 Net Contribution</div>
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginBottom: '32px' }}>
          {/* Investment Breakdown */}
          <div style={{ background: CARD_BG, borderRadius: '16px', padding: '24px', border: `1px solid ${BORDER}` }}>
            <h3 style={{ fontFamily: FONT, fontWeight: 700, fontSize: '15px', color: 'white', margin: '0 0 20px', display: 'flex', alignItems: 'center', gap: '8px' }}>
              📈 Year 1 Investment Breakdown
            </h3>
            {[
              { label: 'Software Costs', sub: 'Platform Annual Recurring Revenue', val: s3.saasAnnual },
              { label: 'Setup Fees', sub: 'Initial Configuration', val: s3.implFees },
              { label: 'Implementation Costs', sub: 'Professional Services', val: 0 },
              { label: 'Marketing & Ads', sub: 'Launch & Promotion', val: m.marketingCost },
              { label: 'Labor Costs', sub: 'Experts, Managers, etc.', val: m.laborCost },
              { label: 'Miscellaneous', sub: 'Contingency & Other Ops', val: s3.otherAnnual },
              { label: 'Net Rewards Cost', sub: 'Liability Adjusted for Margin', val: m.rewardsCost, orange: true },
            ].map(({ label, sub, val, orange }) => (
              <div key={label} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', padding: '10px 0', borderBottom: `1px solid ${BORDER}` }}>
                <div>
                  <div style={{ fontFamily: FONT, fontWeight: 600, fontSize: '13px', color: orange ? ORANGE : 'white' }}>{label}</div>
                  <div style={{ fontFamily: FONT, fontSize: '11px', color: 'rgba(255,255,255,0.3)' }}>{sub}</div>
                </div>
                <div style={{ fontFamily: FONT, fontWeight: 700, fontSize: '14px', color: orange ? ORANGE : 'white' }}>{fmt(val)}</div>
              </div>
            ))}
            <div style={{ display: 'flex', justifyContent: 'space-between', paddingTop: '14px' }}>
              <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: '13px', color: 'rgba(255,255,255,0.6)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>Total Investment</div>
              <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: '18px', color: 'white' }}>{fmt(m.totalTCO)}</div>
            </div>
          </div>

          {/* Projected Performance */}
          <div>
            <div style={{ background: CARD_BG, borderRadius: '16px', padding: '24px', border: `1px solid ${BORDER}`, marginBottom: '16px' }}>
              <h3 style={{ fontFamily: FONT, fontWeight: 700, fontSize: '15px', color: 'white', margin: '0 0 16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                🎯 Projected Performance
              </h3>
              {[
                { label: 'Total Revenue Impact', val: fmt(m.incrementalRev), color: ORANGE },
                { label: 'Total Customers', val: fmtNum(m.totalCustomers), color: 'white' },
                { label: 'Projected AOV / Freq', val: `${fmt(m.liftedAOV, 2)} / ${m.liftedFreq.toFixed(1)}x`, color: 'white' },
              ].map(({ label, val, color }) => (
                <div key={label} style={{ display: 'flex', justifyContent: 'space-between', padding: '10px 0', borderBottom: `1px solid ${BORDER}` }}>
                  <span style={{ fontFamily: FONT, fontSize: '13px', color: 'rgba(255,255,255,0.6)' }}>{label}</span>
                  <span style={{ fontFamily: FONT, fontWeight: 700, fontSize: '14px', color }}>{val}</span>
                </div>
              ))}
            </div>

            {/* Calculation Methodology */}
            <div style={{ background: CARD_BG, borderRadius: '16px', padding: '20px', border: `1px solid ${BORDER}` }}>
              <h3 style={{ fontFamily: FONT, fontWeight: 700, fontSize: '14px', color: 'white', margin: '0 0 14px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                📊 Calculation Methodology
              </h3>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '8px' }}>
                {[
                  { sign: '+', label: 'Total Revenue Impact', val: fmt(m.incrementalRev) },
                  { sign: '−', label: 'Total Investment', val: fmt(m.totalTCO) },
                  { sign: '=', label: 'Net Value & ROI', val: fmtPct(m.roiPct) },
                ].map(({ sign, label, val }) => (
                  <div key={label} style={{ background: 'rgba(255,255,255,0.04)', borderRadius: '10px', padding: '14px', textAlign: 'center' }}>
                    <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: '20px', color: ORANGE, marginBottom: '4px' }}>{sign}</div>
                    <div style={{ fontFamily: FONT, fontSize: '10px', color: 'rgba(255,255,255,0.4)', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '6px' }}>{label}</div>
                    <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: '16px', color: 'white' }}>{val}</div>
                  </div>
                ))}
              </div>
              <div style={{ fontFamily: FONT, fontSize: '11px', color: 'rgba(255,255,255,0.3)', textAlign: 'center', marginTop: '10px' }}>
                Inputs → Growth Formula → Cost Deduction → <span style={{ color: ORANGE, fontWeight: 700 }}>Final ROI</span>
              </div>
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', gap: '12px', justifyContent: 'space-between' }}>
          <button onClick={() => setStep(3)} style={btnSecondary}>‹ Adjust Costs</button>
          <button onClick={() => setStep(5)} style={btnPrimary}>Next: 5-Year Forecast ›</button>
        </div>
      </div>
    );
  }

  // ─────────────────────────────────────────────────────────────────────────────
  // STEP 5: 5-Year Strategic Outlook + Lead Gate
  // ─────────────────────────────────────────────────────────────────────────────
  if (step === 5) {
    const m = metrics;
    const maxIncRev = Math.max(...m.years.map(y => y.incRevN), 1);
    const maxActive = Math.max(...m.years.map(y => y.activeN), 1);

    return (
      <div style={{ background: DARK, borderRadius: '24px', padding: '48px', maxWidth: '900px', margin: '0 auto', border: `1px solid ${BORDER}` }}>
        <button onClick={() => setStep(4)} style={{ background: 'none', border: 'none', color: 'rgba(255,255,255,0.5)', cursor: 'pointer', fontFamily: FONT, fontSize: '13px', marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '6px' }}>
          ‹ Back to Costs
        </button>
        <StepBadge step={5} total={5} />
        <h2 style={{ fontFamily: FONT, fontWeight: 800, fontSize: '36px', color: 'white', margin: '0 0 8px', textAlign: 'center' }}>5-Year Strategic Outlook</h2>
        <p style={{ fontFamily: FONT, fontSize: '14px', color: 'rgba(255,255,255,0.5)', margin: '0 0 32px', textAlign: 'center' }}>
          Project the long-term impact of loyalty. Review growth trajectory from Year 1 to maturity.
        </p>

        {/* Summary KPIs */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr 1fr', gap: '14px', marginBottom: '32px' }}>
          <div style={{ background: 'rgba(59,130,246,0.15)', borderRadius: '14px', padding: '20px', border: '1px solid rgba(59,130,246,0.3)' }}>
            <div style={{ fontFamily: FONT, fontSize: '11px', color: 'rgba(255,255,255,0.5)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '6px' }}>Peak Enrolled</div>
            <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: '28px', color: 'white' }}>{fmtNum(m.peakEnrolled)}</div>
          </div>
          <div style={{ background: 'rgba(16,185,129,0.15)', borderRadius: '14px', padding: '20px', border: '1px solid rgba(16,185,129,0.3)' }}>
            <div style={{ fontFamily: FONT, fontSize: '11px', color: 'rgba(255,255,255,0.5)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '6px' }}>Peak Active</div>
            <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: '28px', color: 'white' }}>{fmtNum(m.peakActive)}</div>
          </div>
          <div style={{ background: 'rgba(139,92,246,0.15)', borderRadius: '14px', padding: '20px', border: '1px solid rgba(139,92,246,0.3)' }}>
            <div style={{ fontFamily: FONT, fontSize: '11px', color: 'rgba(255,255,255,0.5)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '6px' }}>5-Year Revenue</div>
            <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: '28px', color: 'white' }}>{fmt(m.fiveYearRevenue)}</div>
          </div>
          <div style={{ background: 'rgba(249,115,22,0.15)', borderRadius: '14px', padding: '20px', border: `1px solid rgba(249,115,22,0.3)` }}>
            <div style={{ fontFamily: FONT, fontSize: '11px', color: ORANGE, textTransform: 'uppercase', letterSpacing: '0.08em', fontWeight: 700, marginBottom: '6px' }}>5-Year Net Profit</div>
            <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: '28px', color: m.fiveYearNetProfit >= 0 ? '#22C55E' : '#EF4444' }}>
              {m.fiveYearNetProfit < 0 ? '-' : ''}{fmt(Math.abs(m.fiveYearNetProfit))}
            </div>
          </div>
        </div>

        {/* Chart */}
        <div style={{ background: CARD_BG, borderRadius: '16px', padding: '24px', marginBottom: '24px', border: `1px solid ${BORDER}` }}>
          <h3 style={{ fontFamily: FONT, fontWeight: 700, fontSize: '15px', color: 'white', margin: '0 0 20px' }}>Program Trajectory</h3>
          <div style={{ height: '200px', display: 'flex', alignItems: 'flex-end', gap: '12px', padding: '0 8px' }}>
            {m.years.map((yr) => {
              const revH = maxIncRev > 0 ? (yr.incRevN / maxIncRev) * 160 : 0;
              const actH = maxActive > 0 ? (yr.activeN / maxActive) * 160 : 0;
              const profitColor = yr.netProfitN >= 0 ? '#22C55E' : '#EF4444';
              return (
                <div key={yr.yr} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px' }}>
                  <div style={{ width: '100%', display: 'flex', gap: '4px', alignItems: 'flex-end', height: '160px' }}>
                    <div style={{ flex: 1, height: `${revH}px`, background: `linear-gradient(180deg, ${ORANGE}, #ea580c)`, borderRadius: '4px 4px 0 0', minHeight: '4px', transition: 'height 0.5s ease' }} title={`Revenue: ${fmt(yr.incRevN)}`} />
                    <div style={{ flex: 1, height: `${actH}px`, background: 'rgba(59,130,246,0.6)', borderRadius: '4px 4px 0 0', minHeight: '4px', transition: 'height 0.5s ease' }} title={`Active: ${fmtNum(yr.activeN)}`} />
                  </div>
                  <div style={{ fontFamily: FONT, fontSize: '11px', color: 'rgba(255,255,255,0.4)' }}>Year {yr.yr}</div>
                  <div style={{ fontFamily: FONT, fontSize: '10px', color: profitColor, fontWeight: 700 }}>
                    {yr.netProfitN < 0 ? '-' : ''}{fmt(Math.abs(yr.netProfitN))}
                  </div>
                </div>
              );
            })}
          </div>
          <div style={{ display: 'flex', gap: '16px', marginTop: '12px', justifyContent: 'center' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <div style={{ width: '12px', height: '12px', background: ORANGE, borderRadius: '2px' }} />
              <span style={{ fontFamily: FONT, fontSize: '11px', color: 'rgba(255,255,255,0.5)' }}>Incremental Revenue</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <div style={{ width: '12px', height: '12px', background: 'rgba(59,130,246,0.6)', borderRadius: '2px' }} />
              <span style={{ fontFamily: FONT, fontSize: '11px', color: 'rgba(255,255,255,0.5)' }}>Active Members</span>
            </div>
          </div>
        </div>

        {/* 5-Year Table */}
        <div style={{ background: CARD_BG, borderRadius: '16px', overflow: 'hidden', marginBottom: '32px', border: `1px solid ${BORDER}` }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontFamily: FONT }}>
            <thead>
              <tr style={{ background: 'rgba(255,255,255,0.05)' }}>
                {['Period', 'Enrolled Members', 'Active Members', 'Incremental Revenue', 'Annual Costs', 'Net Profit', 'ROI'].map(h => (
                  <th key={h} style={{ padding: '14px 12px', textAlign: h === 'Period' ? 'left' : 'right', fontSize: '11px', color: 'rgba(255,255,255,0.5)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em', borderBottom: `1px solid ${BORDER}` }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {m.years.map((yr, i) => (
                <tr key={yr.yr} style={{ background: i % 2 === 0 ? 'transparent' : 'rgba(255,255,255,0.02)' }}>
                  <td style={{ padding: '14px 12px', fontWeight: 700, color: 'white', fontSize: '13px' }}>Year {yr.yr}</td>
                  <td style={{ padding: '14px 12px', textAlign: 'right', color: 'rgba(255,255,255,0.7)', fontSize: '13px' }}>{fmtNum(yr.enrolledN)}</td>
                  <td style={{ padding: '14px 12px', textAlign: 'right', color: 'rgba(255,255,255,0.7)', fontSize: '13px' }}>{fmtNum(yr.activeN)}</td>
                  <td style={{ padding: '14px 12px', textAlign: 'right', color: ORANGE, fontSize: '13px', fontWeight: 700 }}>{fmt(yr.incRevN)}</td>
                  <td style={{ padding: '14px 12px', textAlign: 'right', color: 'rgba(255,255,255,0.7)', fontSize: '13px' }}>{fmt(yr.costsN)}</td>
                  <td style={{ padding: '14px 12px', textAlign: 'right', color: yr.netProfitN >= 0 ? '#22C55E' : '#EF4444', fontSize: '13px', fontWeight: 700 }}>
                    {yr.netProfitN < 0 ? '-' : ''}{fmt(Math.abs(yr.netProfitN))}
                  </td>
                  <td style={{ padding: '14px 12px', textAlign: 'right', color: yr.roiN >= 0 ? '#22C55E' : '#EF4444', fontSize: '13px', fontWeight: 700 }}>{fmtPct(yr.roiN)}</td>
                </tr>
              ))}
              <tr style={{ background: 'rgba(249,115,22,0.08)', borderTop: `2px solid ${ORANGE}` }}>
                <td style={{ padding: '14px 12px', fontWeight: 900, color: 'white', fontSize: '13px', textTransform: 'uppercase', letterSpacing: '0.06em' }}>5-Year Total</td>
                <td style={{ padding: '14px 12px', textAlign: 'right', color: 'white', fontWeight: 700, fontSize: '13px' }}>{fmtNum(m.years.reduce((s, y) => s + y.enrolledN, 0))}</td>
                <td style={{ padding: '14px 12px', textAlign: 'right', color: 'white', fontWeight: 700, fontSize: '13px' }}>{fmtNum(m.years.reduce((s, y) => s + y.activeN, 0))}</td>
                <td style={{ padding: '14px 12px', textAlign: 'right', color: ORANGE, fontWeight: 900, fontSize: '13px' }}>{fmt(m.fiveYearRevenue)}</td>
                <td style={{ padding: '14px 12px', textAlign: 'right', color: 'white', fontWeight: 700, fontSize: '13px' }}>{fmt(m.years.reduce((s, y) => s + y.costsN, 0))}</td>
                <td style={{ padding: '14px 12px', textAlign: 'right', color: m.fiveYearNetProfit >= 0 ? '#22C55E' : '#EF4444', fontWeight: 900, fontSize: '13px' }}>
                  {m.fiveYearNetProfit < 0 ? '-' : ''}{fmt(Math.abs(m.fiveYearNetProfit))}
                </td>
                <td style={{ padding: '14px 12px', textAlign: 'right', color: 'rgba(255,255,255,0.5)', fontSize: '13px' }}>—</td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* Lead Capture Gate */}
        {!showResults ? (
          <div style={{ background: 'linear-gradient(135deg, rgba(249,115,22,0.15), rgba(234,88,12,0.1))', borderRadius: '20px', padding: '32px', border: `1px solid rgba(249,115,22,0.3)`, textAlign: 'center' }}>
            <div style={{ fontSize: '36px', marginBottom: '12px' }}>📊</div>
            <h3 style={{ fontFamily: FONT, fontWeight: 800, fontSize: '22px', color: 'white', margin: '0 0 8px' }}>Get Your Full Report Emailed to You</h3>
            <p style={{ fontFamily: FONT, fontSize: '14px', color: 'rgba(255,255,255,0.6)', margin: '0 0 24px', lineHeight: 1.6 }}>
              Enter your name and email to receive a complete PDF of your Loyalty ROI analysis — including all 5-year projections, methodology notes, and BBP's recommended next steps.
            </p>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', maxWidth: '500px', margin: '0 auto 16px' }}>
              <input type="text" placeholder="Your Name" value={leadName}
                onChange={e => setLeadName(e.target.value)}
                style={{ ...inputStyle, textAlign: 'center' }} />
              <input type="email" placeholder="Your Email" value={leadEmail}
                onChange={e => setLeadEmail(e.target.value)}
                style={{ ...inputStyle, textAlign: 'center' }} />
            </div>
            <button onClick={handleLeadSubmit} disabled={subscribe.isPending}
              style={{ ...btnPrimary, fontSize: '16px', padding: '16px 40px', opacity: subscribe.isPending ? 0.7 : 1 }}>
              {subscribe.isPending ? 'Sending...' : 'Send My Report →'}
            </button>
            <p style={{ fontFamily: FONT, fontSize: '11px', color: 'rgba(255,255,255,0.3)', marginTop: '12px' }}>
              No spam. One email with your report. Unsubscribe anytime.
            </p>
          </div>
        ) : (
          <div style={{ background: 'rgba(34,197,94,0.1)', borderRadius: '20px', padding: '32px', border: '1px solid rgba(34,197,94,0.3)', textAlign: 'center' }}>
            <div style={{ fontSize: '36px', marginBottom: '12px' }}>✅</div>
            <h3 style={{ fontFamily: FONT, fontWeight: 800, fontSize: '22px', color: '#22C55E', margin: '0 0 8px' }}>Report Sent!</h3>
            <p style={{ fontFamily: FONT, fontSize: '14px', color: 'rgba(255,255,255,0.6)', margin: '0 0 20px' }}>
              Check your inbox for your full Loyalty ROI analysis. Our team will follow up within 24 hours.
            </p>
            <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap' }}>
              <a href="tel:+18016248688" style={{ textDecoration: 'none' }}>
                <button style={btnPrimary}>📞 Call 801-624-8688</button>
              </a>
              <button onClick={() => { setStep(0); setS1(defaultStep1); setS2(defaultStep2); setS3(defaultStep3); setLeadEmail(''); setLeadName(''); setLeadSubmitted(false); setShowResults(false); }}
                style={btnSecondary}>
                Run Another Analysis
              </button>
            </div>
          </div>
        )}

        <div style={{ display: 'flex', gap: '12px', justifyContent: 'space-between', marginTop: '24px' }}>
          <button onClick={() => setStep(4)} style={btnSecondary}>‹ Back</button>
        </div>
      </div>
    );
  }

  return null;
}
