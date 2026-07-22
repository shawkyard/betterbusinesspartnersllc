import { useState, useEffect, useRef } from 'react';
import { Link } from 'wouter';
import { ArrowRight, Zap, Target, BarChart3, Bot, Globe, DollarSign, MessageSquare, Video, Search, TrendingUp, Users, CheckCircle, AlertCircle } from 'lucide-react';

const FONT = "'Plus Jakarta Sans', sans-serif";
const DARK = '#0a0a14';
const ORANGE = '#F97316';
const GOLD = '#D4AF37';

// ─── SCAN SIMULATOR ──────────────────────────────────────────────────────────
const SCAN_STEPS = [
  { label: 'Scanning homepage...', duration: 600 },
  { label: 'Reading your offers...', duration: 700 },
  { label: 'Finding missed customer audiences...', duration: 900 },
  { label: 'Identifying revenue opportunities...', duration: 800 },
  { label: 'Creating landing page ideas...', duration: 700 },
  { label: 'Building sales copy...', duration: 600 },
  { label: 'Adding AI assistant layer...', duration: 500 },
  { label: 'Preparing lead-generation strategy...', duration: 700 },
];

const SCAN_RESULTS = [
  { icon: '👥', value: '8 missed audiences found', color: '#22C55E' },
  { icon: '📄', value: '12 landing page opportunities', color: '#3B82F6' },
  { icon: '🎯', value: '3 high-value lead campaigns', color: '#F97316' },
  { icon: '🤖', value: '1 AI assistant recommended', color: '#8B5CF6' },
  { icon: '📊', value: 'ROI page recommended', color: '#D4AF37' },
];

function ScanSimulator() {
  const [url, setUrl] = useState('');
  const [scanning, setScanning] = useState(false);
  const [stepIndex, setStepIndex] = useState(-1);
  const [done, setDone] = useState(false);
  const [progress, setProgress] = useState(0);

  const startScan = () => {
    if (!url.trim()) return;
    setScanning(true);
    setDone(false);
    setStepIndex(0);
    setProgress(0);
  };

  useEffect(() => {
    if (!scanning || stepIndex < 0) return;
    if (stepIndex >= SCAN_STEPS.length) {
      setDone(true);
      setScanning(false);
      return;
    }
    const step = SCAN_STEPS[stepIndex];
    setProgress(Math.round(((stepIndex + 1) / SCAN_STEPS.length) * 100));
    const t = setTimeout(() => setStepIndex(i => i + 1), step.duration);
    return () => clearTimeout(t);
  }, [scanning, stepIndex]);

  const reset = () => {
    setUrl('');
    setScanning(false);
    setStepIndex(-1);
    setDone(false);
    setProgress(0);
  };

  return (
    <div style={{
      background: 'linear-gradient(135deg, #0d0d1f 0%, #111128 100%)',
      border: '1px solid rgba(249,115,22,0.25)',
      borderRadius: '24px',
      padding: '36px',
      maxWidth: '680px',
      margin: '0 auto',
      boxShadow: '0 20px 60px rgba(0,0,0,0.4), 0 0 0 1px rgba(249,115,22,0.1)',
    }}>
      {/* Terminal header */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '24px' }}>
        <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: '#FF5F57' }} />
        <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: '#FEBC2E' }} />
        <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: '#28C840' }} />
        <span style={{ fontFamily: FONT, fontSize: '12px', color: 'rgba(255,255,255,0.4)', marginLeft: '8px' }}>Alma AI — Website Scanner</span>
      </div>

      {!scanning && !done && (
        <>
          <div style={{ fontFamily: FONT, fontSize: '13px', color: '#22C55E', marginBottom: '12px' }}>
            $ alma-scan --url
          </div>
          <div style={{ display: 'flex', gap: '10px' }}>
            <input
              value={url}
              onChange={e => setUrl(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && startScan()}
              placeholder="yourbusiness.com"
              style={{
                flex: 1,
                padding: '12px 16px',
                borderRadius: '10px',
                background: 'rgba(255,255,255,0.07)',
                border: '1px solid rgba(255,255,255,0.15)',
                color: 'white',
                fontFamily: FONT,
                fontSize: '15px',
                outline: 'none',
              }}
            />
            <button
              onClick={startScan}
              style={{
                padding: '12px 22px',
                borderRadius: '10px',
                background: 'linear-gradient(135deg, #F97316, #ea580c)',
                border: 'none',
                cursor: 'pointer',
                fontFamily: FONT,
                fontWeight: 700,
                fontSize: '14px',
                color: 'white',
                whiteSpace: 'nowrap',
              }}
            >
              Scan Site →
            </button>
          </div>
          <div style={{ fontFamily: FONT, fontSize: '12px', color: 'rgba(255,255,255,0.35)', marginTop: '10px' }}>
            Try: yourbusiness.com, myshop.com, or any URL
          </div>
        </>
      )}

      {scanning && (
        <div>
          <div style={{ fontFamily: FONT, fontSize: '13px', color: '#22C55E', marginBottom: '16px' }}>
            $ alma-scan --url {url} --deep
          </div>
          {/* Progress bar */}
          <div style={{ background: 'rgba(255,255,255,0.08)', borderRadius: '100px', height: '6px', marginBottom: '20px', overflow: 'hidden' }}>
            <div style={{
              height: '100%',
              background: 'linear-gradient(90deg, #F97316, #fb923c)',
              borderRadius: '100px',
              width: `${progress}%`,
              transition: 'width 0.4s ease',
              boxShadow: '0 0 10px rgba(249,115,22,0.6)',
            }} />
          </div>
          {/* Steps */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {SCAN_STEPS.map((step, i) => (
              <div key={i} style={{
                display: 'flex', alignItems: 'center', gap: '10px',
                opacity: i <= stepIndex ? 1 : 0.25,
                transition: 'opacity 0.3s ease',
              }}>
                <div style={{
                  width: '18px', height: '18px', borderRadius: '50%',
                  background: i < stepIndex ? '#22C55E' : i === stepIndex ? '#F97316' : 'rgba(255,255,255,0.1)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  flexShrink: 0,
                  transition: 'background 0.3s ease',
                }}>
                  {i < stepIndex && <CheckCircle size={12} color="white" />}
                  {i === stepIndex && (
                    <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: 'white', animation: 'pulse 1s infinite' }} />
                  )}
                </div>
                <span style={{ fontFamily: FONT, fontSize: '13px', color: i < stepIndex ? '#22C55E' : i === stepIndex ? 'white' : 'rgba(255,255,255,0.4)' }}>
                  {step.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {done && (
        <div>
          <div style={{ fontFamily: FONT, fontSize: '13px', color: '#22C55E', marginBottom: '16px' }}>
            ✓ Scan complete for <span style={{ color: '#F97316' }}>{url}</span>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '24px' }}>
            {SCAN_RESULTS.map((r, i) => (
              <div key={i} style={{
                display: 'flex', alignItems: 'center', gap: '12px',
                background: 'rgba(255,255,255,0.05)',
                border: `1px solid ${r.color}30`,
                borderRadius: '10px',
                padding: '10px 14px',
                animation: `fadeInUp 0.3s ease ${i * 0.1}s both`,
              }}>
                <span style={{ fontSize: '18px' }}>{r.icon}</span>
                <span style={{ fontFamily: FONT, fontWeight: 700, fontSize: '14px', color: r.color }}>{r.value}</span>
              </div>
            ))}
          </div>
          <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
            <Link href="/start">
              <button style={{
                padding: '11px 22px', borderRadius: '10px',
                background: 'linear-gradient(135deg, #F97316, #ea580c)',
                border: 'none', cursor: 'pointer',
                fontFamily: FONT, fontWeight: 700, fontSize: '14px', color: 'white',
              }}>
                Start My Site — $395/mo →
              </button>
            </Link>
            <button onClick={reset} style={{
              padding: '11px 22px', borderRadius: '10px',
              background: 'rgba(255,255,255,0.07)',
              border: '1px solid rgba(255,255,255,0.15)',
              cursor: 'pointer',
              fontFamily: FONT, fontWeight: 600, fontSize: '14px', color: 'rgba(255,255,255,0.7)',
            }}>
              Scan Another Site
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

// ─── AUDIENCE EXPLOSION MAP ───────────────────────────────────────────────────
const AUDIENCES = [
  { label: 'Contractors', icon: '🔧', angle: 0 },
  { label: 'Fleet Managers', icon: '🚛', angle: 45 },
  { label: 'Real Estate Agents', icon: '🏠', angle: 90 },
  { label: 'Delivery Companies', icon: '📦', angle: 135 },
  { label: 'Limo Companies', icon: '🚗', angle: 180 },
  { label: 'Construction Teams', icon: '🏗️', angle: 225 },
  { label: 'Equipment Rental', icon: '⚙️', angle: 270 },
  { label: 'Field Service Teams', icon: '📡', angle: 315 },
];

function AudienceExplosionMap() {
  const [active, setActive] = useState<number | null>(null);
  const [tick, setTick] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setTick(n => n + 1), 50);
    return () => clearInterval(t);
  }, []);

  const radius = 160;
  const cx = 200;
  const cy = 200;

  return (
    <div style={{ position: 'relative', width: '400px', height: '400px', margin: '0 auto' }}>
      <svg width="400" height="400" style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}>
        {/* Orbit ring */}
        <circle cx={cx} cy={cy} r={radius} fill="none" stroke="rgba(249,115,22,0.15)" strokeWidth="1" strokeDasharray="4 6" />
        {/* Connector lines */}
        {AUDIENCES.map((a, i) => {
          const rad = (a.angle * Math.PI) / 180;
          const x2 = cx + radius * Math.cos(rad);
          const y2 = cy + radius * Math.sin(rad);
          return (
            <line key={i} x1={cx} y1={cy} x2={x2} y2={y2}
              stroke={active === i ? '#F97316' : 'rgba(249,115,22,0.2)'}
              strokeWidth={active === i ? 2 : 1}
              style={{ transition: 'stroke 0.2s' }}
            />
          );
        })}
        {/* Pulsing center glow */}
        <circle cx={cx} cy={cy} r={40 + Math.sin(tick * 0.08) * 4} fill="rgba(249,115,22,0.06)" />
      </svg>

      {/* Center business */}
      <div style={{
        position: 'absolute',
        left: cx - 52, top: cy - 52,
        width: '104px', height: '104px',
        borderRadius: '50%',
        background: 'linear-gradient(135deg, #F97316, #ea580c)',
        display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
        boxShadow: '0 0 30px rgba(249,115,22,0.5)',
        zIndex: 2,
      }}>
        <span style={{ fontSize: '24px' }}>📍</span>
        <span style={{ fontFamily: FONT, fontWeight: 800, fontSize: '10px', color: 'white', textAlign: 'center', lineHeight: 1.2, marginTop: '4px' }}>GPS Tracking Co.</span>
      </div>

      {/* Audience cards */}
      {AUDIENCES.map((a, i) => {
        const rad = (a.angle * Math.PI) / 180;
        const x = cx + radius * Math.cos(rad);
        const y = cy + radius * Math.sin(rad);
        const floatOffset = Math.sin(tick * 0.04 + i * 0.8) * 4;
        return (
          <div
            key={i}
            onMouseEnter={() => setActive(i)}
            onMouseLeave={() => setActive(null)}
            style={{
              position: 'absolute',
              left: x - 52,
              top: y - 22 + floatOffset,
              width: '104px',
              background: active === i ? '#F97316' : 'rgba(17,17,40,0.95)',
              border: `1px solid ${active === i ? '#F97316' : 'rgba(249,115,22,0.3)'}`,
              borderRadius: '10px',
              padding: '6px 8px',
              display: 'flex', alignItems: 'center', gap: '6px',
              cursor: 'pointer',
              transition: 'all 0.2s ease',
              zIndex: 3,
              boxShadow: active === i ? '0 6px 20px rgba(249,115,22,0.4)' : 'none',
            }}
          >
            <span style={{ fontSize: '14px' }}>{a.icon}</span>
            <span style={{ fontFamily: FONT, fontWeight: 700, fontSize: '10px', color: 'white', lineHeight: 1.2 }}>{a.label}</span>
          </div>
        );
      })}
    </div>
  );
}

// ─── PRODUCT CARDS ────────────────────────────────────────────────────────────
const PRODUCTS = [
  { icon: <Globe size={22} color={ORANGE} />, name: 'AI Website', pain: 'Your site sits there and does nothing.', value: 'A fully built AI sales website that works 24/7.', cta: 'Start My Site — $395/mo', href: '/start' },
  { icon: <Target size={22} color="#3B82F6" />, name: 'AI Landing Pages', pain: 'One site can\'t speak to every customer.', value: 'Audience-specific pages for each buyer type.', cta: 'See Examples', href: '/sites' },
  { icon: <Zap size={22} color="#22C55E" />, name: 'AI Lead Engine', pain: 'You\'re missing leads every single day.', value: 'Automated lead capture and follow-up system.', cta: 'Get Lead Engine', href: '/start' },
  { icon: <MessageSquare size={22} color="#8B5CF6" />, name: 'AI Sales Messaging', pain: 'Your copy doesn\'t convert visitors to buyers.', value: 'AI-written sales copy for every audience.', cta: 'Build My Copy', href: '/start' },
  { icon: <Bot size={22} color={ORANGE} />, name: 'AI Chatbot', pain: 'Visitors leave without ever asking a question.', value: 'Alma AI answers, qualifies, and captures leads.', cta: 'Add Chatbot', href: '/start' },
  { icon: <BarChart3 size={22} color="#EF4444" />, name: 'AI ROI Calculator', pain: 'Prospects don\'t see the value of your offer.', value: 'Show them exactly what they\'re leaving on the table.', cta: 'Build ROI Page', href: '/start' },
  { icon: <DollarSign size={22} color={GOLD} />, name: 'AI Business Studio', pain: 'You need more than a website.', value: 'Full growth system: site + agents + automation.', cta: 'See Studio', href: '/start' },
  { icon: <Video size={22} color="#EC4899" />, name: 'AI Video Pages', pain: 'Text alone doesn\'t sell like video.', value: 'Video sales pages built for your business.', cta: 'Get Video Pages', href: '/start' },
  { icon: <Search size={22} color="#06B6D4" />, name: 'AI Local Pages', pain: 'You\'re invisible in local search.', value: 'City and neighborhood pages that rank and convert.', cta: 'Build Local Pages', href: '/start' },
  { icon: <TrendingUp size={22} color="#22C55E" />, name: 'AI Consulting', pain: 'You don\'t know what to fix first.', value: 'Alma AI audits your business and builds a roadmap.', cta: 'Book Consult', href: '/start' },
];

// ─── REVENUE METER ────────────────────────────────────────────────────────────
const GAPS = [
  { label: 'Missed Audiences', pct: 82, color: '#EF4444' },
  { label: 'Weak Messaging', pct: 74, color: '#F97316' },
  { label: 'Poor Call-to-Action', pct: 68, color: '#EAB308' },
  { label: 'No Sales Follow-Up', pct: 91, color: '#EF4444' },
  { label: 'No AI Assistant', pct: 88, color: '#F97316' },
  { label: 'No ROI Proof', pct: 79, color: '#EAB308' },
  { label: 'No Lead Capture Strategy', pct: 85, color: '#EF4444' },
];

function RevenueMeter() {
  const [animated, setAnimated] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setAnimated(true); }, { threshold: 0.3 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  return (
    <div ref={ref} style={{ maxWidth: '700px', margin: '0 auto' }}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        {GAPS.map((g, i) => (
          <div key={i}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px' }}>
              <span style={{ fontFamily: FONT, fontWeight: 600, fontSize: '14px', color: '#374151' }}>{g.label}</span>
              <span style={{ fontFamily: FONT, fontWeight: 800, fontSize: '14px', color: g.color }}>{g.pct}% of sites fail here</span>
            </div>
            <div style={{ background: '#e5e7eb', borderRadius: '100px', height: '10px', overflow: 'hidden' }}>
              <div style={{
                height: '100%',
                background: `linear-gradient(90deg, ${g.color}, ${g.color}99)`,
                borderRadius: '100px',
                width: animated ? `${g.pct}%` : '0%',
                transition: `width 1s ease ${i * 0.1}s`,
                boxShadow: `0 0 8px ${g.color}60`,
              }} />
            </div>
          </div>
        ))}
      </div>
      <div style={{
        marginTop: '32px',
        background: 'linear-gradient(135deg, #0d0d1f, #111128)',
        border: '1px solid rgba(249,115,22,0.3)',
        borderRadius: '16px',
        padding: '24px',
        textAlign: 'center',
      }}>
        <AlertCircle size={28} color={ORANGE} style={{ marginBottom: '10px' }} />
        <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: '18px', color: 'white', marginBottom: '8px' }}>
          Better Business Partners turns these gaps into sales assets.
        </div>
        <div style={{ fontFamily: FONT, fontSize: '14px', color: 'rgba(255,255,255,0.6)', marginBottom: '20px' }}>
          Every gap above is a product we build. Every product is designed to close that gap and turn it into revenue.
        </div>
        <Link href="/request">
          <button style={{
            padding: '12px 28px', borderRadius: '12px',
            background: 'linear-gradient(135deg, #F97316, #ea580c)',
            border: 'none', cursor: 'pointer',
            fontFamily: FONT, fontWeight: 700, fontSize: '15px', color: 'white',
            boxShadow: '0 6px 20px rgba(249,115,22,0.4)',
            display: 'inline-flex', alignItems: 'center', gap: '8px',
          }}>
            Fix My Revenue Gaps <ArrowRight size={16} />
          </button>
        </Link>
      </div>
    </div>
  );
}

// ─── MAIN EXPORT ──────────────────────────────────────────────────────────────
export default function ProductDemoSection() {
  const [activeProduct, setActiveProduct] = useState<number | null>(null);

  return (
    <div style={{ background: '#f8f7f4' }}>

      {/* ── SECTION HEADER ── */}
      <section style={{ padding: '80px 24px 40px', textAlign: 'center' }}>
        <div style={{ maxWidth: '800px', margin: '0 auto' }}>
          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: '8px',
            background: 'rgba(249,115,22,0.1)', border: '1px solid rgba(249,115,22,0.25)',
            borderRadius: '100px', padding: '6px 16px', marginBottom: '20px',
          }}>
            <span style={{ width: '7px', height: '7px', background: '#22C55E', borderRadius: '50%', animation: 'pulse 2s infinite', display: 'inline-block' }} />
            <span style={{ fontFamily: FONT, fontWeight: 700, fontSize: '12px', color: ORANGE, letterSpacing: '0.08em', textTransform: 'uppercase' }}>
              New Products — Now Available
            </span>
          </div>
          <h2 style={{ fontFamily: FONT, fontWeight: 900, fontSize: 'clamp(2rem, 4vw, 3rem)', letterSpacing: '-0.03em', color: DARK, margin: '0 0 16px' }}>
            Your Website Should Not Just Sit There.{' '}
            <span style={{ color: ORANGE }}>It Should Sell.</span>
          </h2>
          <p style={{ fontFamily: FONT, fontSize: '18px', color: '#6B7280', lineHeight: 1.7, margin: '0 auto', maxWidth: '620px' }}>
            Better Business Partners uses Alma AI to scan your business, find missed audiences, build sales pages, create messaging, and turn your website into a growth system.
          </p>
        </div>
      </section>

      {/* ── LIVE SCAN SIMULATOR ── */}
      <section style={{ padding: '40px 24px 80px' }}>
        <div style={{ maxWidth: '800px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '32px' }}>
            <h3 style={{ fontFamily: FONT, fontWeight: 800, fontSize: '26px', color: DARK, margin: '0 0 8px' }}>
              See What Your Website Is Missing
            </h3>
            <p style={{ fontFamily: FONT, fontSize: '15px', color: '#6B7280', margin: 0 }}>
              Enter any URL and watch Alma AI find the gaps in seconds.
            </p>
          </div>
          <ScanSimulator />
        </div>
      </section>

      {/* ── AUDIENCE EXPLOSION MAP ── */}
      <section style={{ padding: '60px 24px', background: 'white', borderTop: '1px solid #e5e7eb', borderBottom: '1px solid #e5e7eb' }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '60px', alignItems: 'center' }} className="audience-map-grid">
          <div>
            <div style={{
              display: 'inline-flex', alignItems: 'center', gap: '8px',
              background: 'rgba(249,115,22,0.08)', border: '1px solid rgba(249,115,22,0.2)',
              borderRadius: '100px', padding: '5px 14px', marginBottom: '20px',
            }}>
              <Users size={14} color={ORANGE} />
              <span style={{ fontFamily: FONT, fontWeight: 700, fontSize: '12px', color: ORANGE, textTransform: 'uppercase', letterSpacing: '0.08em' }}>Audience Intelligence</span>
            </div>
            <h3 style={{ fontFamily: FONT, fontWeight: 900, fontSize: 'clamp(1.6rem, 3vw, 2.4rem)', letterSpacing: '-0.03em', color: DARK, margin: '0 0 16px', lineHeight: 1.15 }}>
              One Business.{' '}
              <span style={{ color: ORANGE }}>Many Hidden Markets.</span>
            </h3>
            <p style={{ fontFamily: FONT, fontSize: '16px', color: '#6B7280', lineHeight: 1.7, margin: '0 0 28px' }}>
              Most websites speak to one audience. Alma AI identifies the different customer groups that may buy from you, then creates targeted sales pages for each one.
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '28px' }}>
              {['Contractors', 'Fleet Managers', 'Real Estate Agents', 'Delivery Companies'].map((a, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <CheckCircle size={16} color="#22C55E" />
                  <span style={{ fontFamily: FONT, fontSize: '14px', color: '#374151', fontWeight: 600 }}>{a} — dedicated landing page built</span>
                </div>
              ))}
              <div style={{ fontFamily: FONT, fontSize: '13px', color: ORANGE, fontWeight: 700, marginTop: '4px' }}>
                + 4 more audiences identified →
              </div>
            </div>
            <Link href="/request">
              <button style={{
                padding: '12px 24px', borderRadius: '12px',
                background: 'linear-gradient(135deg, #F97316, #ea580c)',
                border: 'none', cursor: 'pointer',
                fontFamily: FONT, fontWeight: 700, fontSize: '15px', color: 'white',
                boxShadow: '0 6px 20px rgba(249,115,22,0.35)',
                display: 'inline-flex', alignItems: 'center', gap: '8px',
              }}>
                Find My Hidden Audiences <ArrowRight size={15} />
              </button>
            </Link>
          </div>
          <AudienceExplosionMap />
        </div>
      </section>

      {/* ── PRODUCT FEATURE WALL ── */}
      <section style={{ padding: '80px 24px' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '48px' }}>
            <h3 style={{ fontFamily: FONT, fontWeight: 900, fontSize: 'clamp(1.8rem, 3.5vw, 2.6rem)', letterSpacing: '-0.03em', color: DARK, margin: '0 0 12px' }}>
              AI Products Built for{' '}
              <span style={{ color: ORANGE }}>Business Growth</span>
            </h3>
            <p style={{ fontFamily: FONT, fontSize: '16px', color: '#6B7280', maxWidth: '560px', margin: '0 auto' }}>
              Every product solves a specific revenue problem. Pick what you need, or let us build the whole system.
            </p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '20px' }}>
            {PRODUCTS.map((p, i) => (
              <div
                key={i}
                onMouseEnter={() => setActiveProduct(i)}
                onMouseLeave={() => setActiveProduct(null)}
                style={{
                  background: activeProduct === i ? DARK : 'white',
                  border: `1px solid ${activeProduct === i ? 'rgba(249,115,22,0.4)' : '#e5e7eb'}`,
                  borderRadius: '16px',
                  padding: '24px',
                  cursor: 'pointer',
                  transition: 'all 0.25s ease',
                  transform: activeProduct === i ? 'translateY(-4px)' : 'none',
                  boxShadow: activeProduct === i ? '0 16px 40px rgba(0,0,0,0.2)' : '0 2px 8px rgba(0,0,0,0.06)',
                }}
              >
                <div style={{ marginBottom: '14px' }}>{p.icon}</div>
                <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: '16px', color: activeProduct === i ? 'white' : DARK, marginBottom: '8px' }}>
                  {p.name}
                </div>
                <div style={{ fontFamily: FONT, fontSize: '13px', color: activeProduct === i ? 'rgba(255,255,255,0.5)' : '#9CA3AF', marginBottom: '8px', lineHeight: 1.5 }}>
                  {p.pain}
                </div>
                <div style={{ fontFamily: FONT, fontSize: '13px', color: activeProduct === i ? 'rgba(255,255,255,0.85)' : '#374151', marginBottom: '16px', lineHeight: 1.5, fontWeight: 500 }}>
                  {p.value}
                </div>
                <Link href={p.href}>
                  <button style={{
                    padding: '8px 16px', borderRadius: '8px',
                    background: activeProduct === i ? 'rgba(249,115,22,0.9)' : 'rgba(249,115,22,0.1)',
                    border: `1px solid ${activeProduct === i ? 'transparent' : 'rgba(249,115,22,0.3)'}`,
                    cursor: 'pointer',
                    fontFamily: FONT, fontWeight: 700, fontSize: '13px',
                    color: activeProduct === i ? 'white' : ORANGE,
                    display: 'inline-flex', alignItems: 'center', gap: '6px',
                    transition: 'all 0.2s ease',
                  }}>
                    {p.cta} <ArrowRight size={12} />
                  </button>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── REVENUE OPPORTUNITY METER ── */}
      <section style={{ padding: '80px 24px', background: 'white', borderTop: '1px solid #e5e7eb' }}>
        <div style={{ maxWidth: '800px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '48px' }}>
            <h3 style={{ fontFamily: FONT, fontWeight: 900, fontSize: 'clamp(1.8rem, 3.5vw, 2.6rem)', letterSpacing: '-0.03em', color: DARK, margin: '0 0 12px' }}>
              How Much Revenue Is Your{' '}
              <span style={{ color: ORANGE }}>Website Missing?</span>
            </h3>
            <p style={{ fontFamily: FONT, fontSize: '16px', color: '#6B7280', maxWidth: '500px', margin: '0 auto' }}>
              Most business websites fail at the same things. Here is how often we see each gap.
            </p>
          </div>
          <RevenueMeter />
        </div>
      </section>

      {/* ── FINAL CTA ── */}
      <section style={{
        padding: '80px 24px',
        background: 'linear-gradient(135deg, #0d0d1f 0%, #111128 100%)',
        textAlign: 'center',
      }}>
        <div style={{ maxWidth: '700px', margin: '0 auto' }}>
          <h3 style={{ fontFamily: FONT, fontWeight: 900, fontSize: 'clamp(1.8rem, 3.5vw, 2.6rem)', letterSpacing: '-0.03em', color: 'white', margin: '0 0 16px' }}>
            Ready to Turn Your Website Into a{' '}
            <span style={{ color: ORANGE }}>Sales Machine?</span>
          </h3>
          <p style={{ fontFamily: FONT, fontSize: '17px', color: 'rgba(255,255,255,0.65)', lineHeight: 1.7, margin: '0 0 36px' }}>
            Start with a website scan. We will find missed audiences, show you what your current site is not doing, and build your first AI-powered sales page.
          </p>
          <div style={{ display: 'flex', gap: '14px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link href="/tools/icp-scanner">
              <button style={{
                padding: '15px 32px', borderRadius: '14px',
                background: 'linear-gradient(135deg, #F97316, #ea580c)',
                border: 'none', cursor: 'pointer',
                fontFamily: FONT, fontWeight: 800, fontSize: '16px', color: 'white',
                boxShadow: '0 8px 28px rgba(249,115,22,0.5)',
                display: 'inline-flex', alignItems: 'center', gap: '8px',
              }}>
                Scan My Website <Zap size={16} />
              </button>
            </Link>
            <Link href="/pricing">
              <button style={{
                padding: '15px 32px', borderRadius: '14px',
                background: 'rgba(255,255,255,0.08)',
                border: '1.5px solid rgba(255,255,255,0.2)',
                cursor: 'pointer',
                fontFamily: FONT, fontWeight: 700, fontSize: '16px', color: 'white',
                display: 'inline-flex', alignItems: 'center', gap: '8px',
              }}>
                Start My AI Website <ArrowRight size={16} />
              </button>
            </Link>
          </div>
        </div>
      </section>

      <style>{`
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @media (max-width: 768px) {
          .audience-map-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  );
}
