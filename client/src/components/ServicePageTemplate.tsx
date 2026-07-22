import { useState } from 'react';
import { Link } from 'wouter';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { ArrowRight, CheckCircle, ChevronDown, ChevronUp, Phone, Mail, Calculator, Star, Users, TrendingUp, Zap, Shield } from 'lucide-react';

// ─── Types ────────────────────────────────────────────────────────────────────

export interface ServicePackage {
  name: string;
  badge?: string;
  description: string;
  features: string[];
  cta: string;
  highlight?: boolean;
}

export interface FAQ {
  question: string;
  answer: string;
}

export interface UseCase {
  title: string;
  description: string;
  icon?: string;
}

export interface ROIConfig {
  inputs: {
    id: string;
    label: string;
    defaultValue: number;
    min: number;
    max: number;
    step: number;
    prefix?: string;
    suffix?: string;
  }[];
  calculate: (inputs: Record<string, number>) => {
    label: string;
    value: string;
    highlight?: boolean;
  }[];
}

export interface RelatedService {
  title: string;
  href: string;
  description: string;
}

export interface ServicePageProps {
  // Meta
  slug: string;
  serviceName: string;
  tagline: string;

  // Section 1: Hero
  heroHeadline: string;
  heroSubheadline: string;
  heroBullets: string[];
  heroCtaText?: string;

  // Section 2: Audience Pain
  audiencePainTitle: string;
  audiencePainIntro: string;
  painPoints: { title: string; description: string }[];

  // Section 3: What We Build
  whatWeBuildTitle: string;
  whatWeBuildItems: { title: string; description: string; icon?: string }[];

  // Section 4: Why It Matters
  whyItMattersTitle: string;
  whyItMattersBody: string;
  whyItMattersStats: { value: string; label: string }[];

  // Section 5: Use Cases
  useCasesTitle: string;
  useCases: UseCase[];

  // Section 6: Business Outcomes
  businessOutcomesTitle: string;
  businessOutcomes: { outcome: string; detail: string }[];

  // Section 7: KPIs
  kpisTitle: string;
  kpis: { metric: string; improvement: string; timeframe: string }[];

  // Section 8: How It Works (10 steps)
  howItWorksSteps: { step: number; title: string; description: string }[];

  // Section 9: ROI Calculator
  roiConfig: ROIConfig;

  // Section 10: Examples / Proof
  examples: {
    name: string;
    industry: string;
    result: string;
    quote: string;
    isPlaceholder?: boolean;
  }[];

  // Section 11: Packages
  packages: ServicePackage[];

  // Section 12: FAQs
  faqs: FAQ[];

  // Section 13: Related Services
  relatedServices: RelatedService[];
}

// ─── Sub-components ───────────────────────────────────────────────────────────

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <div style={{
      display: 'inline-flex', alignItems: 'center', gap: '8px',
      background: 'rgba(249,115,22,0.1)',
      border: '1px solid rgba(249,115,22,0.25)',
      borderRadius: '100px',
      padding: '5px 14px',
      marginBottom: '16px',
    }}>
      <span style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 600, fontSize: '12px', color: '#F97316', letterSpacing: '0.06em', textTransform: 'uppercase' }}>
        {children}
      </span>
    </div>
  );
}

function SectionTitle({ children, light }: { children: React.ReactNode; light?: boolean }) {
  return (
    <h2 style={{
      fontFamily: "'Plus Jakarta Sans', sans-serif",
      fontWeight: 800,
      fontSize: 'clamp(28px, 4vw, 44px)',
      lineHeight: 1.15,
      letterSpacing: '-0.02em',
      color: light ? 'white' : 'white',
      margin: '0 0 16px',
    }}>
      {children}
    </h2>
  );
}

function FAQItem({ faq }: { faq: FAQ }) {
  const [open, setOpen] = useState(false);
  return (
    <div style={{
      border: '1px solid rgba(255,255,255,0.08)',
      borderRadius: '12px',
      overflow: 'hidden',
      marginBottom: '10px',
      background: open ? 'rgba(249,115,22,0.05)' : 'rgba(255,255,255,0.02)',
      transition: 'background 0.2s ease',
    }}>
      <button
        onClick={() => setOpen(!open)}
        style={{
          width: '100%', textAlign: 'left', padding: '18px 20px',
          background: 'none', border: 'none', cursor: 'pointer',
          display: 'flex', justifyContent: 'space-between', alignItems: 'center',
          gap: '16px',
        }}
      >
        <span style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 600, fontSize: '15px', color: 'white', lineHeight: 1.4 }}>
          {faq.question}
        </span>
        <span style={{ color: '#F97316', flexShrink: 0 }}>
          {open ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
        </span>
      </button>
      {open && (
        <div style={{ padding: '0 20px 18px', fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '14px', color: 'rgba(255,255,255,0.65)', lineHeight: 1.7 }}>
          {faq.answer}
        </div>
      )}
    </div>
  );
}

function ROICalculator({ config }: { config: ROIConfig }) {
  const initialValues: Record<string, number> = {};
  config.inputs.forEach(inp => { initialValues[inp.id] = inp.defaultValue; });
  const [values, setValues] = useState<Record<string, number>>(initialValues);
  const results = config.calculate(values);

  return (
    <div style={{
      background: 'rgba(255,255,255,0.03)',
      border: '1px solid rgba(249,115,22,0.2)',
      borderRadius: '20px',
      padding: '32px',
    }}>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '32px' }} className="roi-grid">
        {/* Inputs */}
        <div>
          <h3 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: '18px', color: 'white', marginBottom: '20px', marginTop: 0 }}>
            Your Numbers
          </h3>
          {config.inputs.map(inp => (
            <div key={inp.id} style={{ marginBottom: '20px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                <label style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '13px', color: 'rgba(255,255,255,0.7)', fontWeight: 500 }}>
                  {inp.label}
                </label>
                <span style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '13px', color: '#F97316', fontWeight: 700 }}>
                  {inp.prefix}{values[inp.id].toLocaleString()}{inp.suffix}
                </span>
              </div>
              <input
                type="range"
                min={inp.min}
                max={inp.max}
                step={inp.step}
                value={values[inp.id]}
                onChange={e => setValues(prev => ({ ...prev, [inp.id]: Number(e.target.value) }))}
                style={{ width: '100%', accentColor: '#F97316' }}
              />
              <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '4px' }}>
                <span style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '11px', color: 'rgba(255,255,255,0.3)' }}>
                  {inp.prefix}{inp.min.toLocaleString()}{inp.suffix}
                </span>
                <span style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '11px', color: 'rgba(255,255,255,0.3)' }}>
                  {inp.prefix}{inp.max.toLocaleString()}{inp.suffix}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Results */}
        <div>
          <h3 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: '18px', color: 'white', marginBottom: '20px', marginTop: 0 }}>
            Estimated Impact
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {results.map((r, i) => (
              <div key={i} style={{
                background: r.highlight ? 'rgba(249,115,22,0.12)' : 'rgba(255,255,255,0.04)',
                border: r.highlight ? '1px solid rgba(249,115,22,0.3)' : '1px solid rgba(255,255,255,0.06)',
                borderRadius: '12px',
                padding: '14px 16px',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
              }}>
                <span style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '13px', color: 'rgba(255,255,255,0.65)', fontWeight: 500 }}>
                  {r.label}
                </span>
                <span style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: r.highlight ? '22px' : '16px', fontWeight: 800, color: r.highlight ? '#F97316' : 'white' }}>
                  {r.value}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Disclaimer */}
      <div style={{
        marginTop: '24px',
        padding: '12px 16px',
        background: 'rgba(255,255,255,0.03)',
        border: '1px solid rgba(255,255,255,0.06)',
        borderRadius: '8px',
        fontFamily: "'Plus Jakarta Sans', sans-serif",
        fontSize: '12px',
        color: 'rgba(255,255,255,0.35)',
        lineHeight: 1.6,
      }}>
        <strong style={{ color: 'rgba(255,255,255,0.5)' }}>Disclaimer:</strong> These are estimates based on industry averages and are not guarantees of performance. Actual results will vary based on your industry, audience, implementation quality, and market conditions. This calculator is provided for planning purposes only.
      </div>
    </div>
  );
}

// ─── Main Template ─────────────────────────────────────────────────────────────

export default function ServicePageTemplate(props: ServicePageProps) {
  const {
    serviceName, tagline, heroHeadline, heroSubheadline, heroBullets, heroCtaText,
    audiencePainTitle, audiencePainIntro, painPoints,
    whatWeBuildTitle, whatWeBuildItems,
    whyItMattersTitle, whyItMattersBody, whyItMattersStats,
    useCasesTitle, useCases,
    businessOutcomesTitle, businessOutcomes,
    kpisTitle, kpis,
    howItWorksSteps,
    roiConfig,
    examples,
    packages,
    faqs,
    relatedServices,
  } = props;

  const CONTACT_PHONE = '801-624-8688';
  const CONTACT_EMAIL = 'sales@wastachgroiai.com';

  const sectionStyle = (bg: string): React.CSSProperties => ({
    padding: '80px 24px',
    background: bg,
  });

  const containerStyle: React.CSSProperties = {
    maxWidth: '1200px',
    margin: '0 auto',
  };

  return (
    <div style={{ background: '#080810', minHeight: '100vh', paddingTop: '68px' }}>
      <Navbar />

      {/* ── SECTION 1: HERO ─────────────────────────────────────────────────── */}
      <section style={{
        position: 'relative',
        overflow: 'hidden',
        padding: '90px 24px 80px',
        background: 'linear-gradient(180deg, #0d0d1f 0%, #080810 100%)',
      }}>
        <div style={{
          position: 'absolute', top: '-80px', left: '50%', transform: 'translateX(-50%)',
          width: '900px', height: '500px',
          background: 'radial-gradient(ellipse, rgba(249,115,22,0.1) 0%, transparent 70%)',
          pointerEvents: 'none',
        }} />
        <div style={containerStyle}>
          <div style={{ maxWidth: '760px' }}>
            <SectionLabel>{serviceName}</SectionLabel>
            <h1 style={{
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              fontWeight: 800,
              fontSize: 'clamp(36px, 5.5vw, 64px)',
              lineHeight: 1.08,
              letterSpacing: '-0.03em',
              color: 'white',
              margin: '0 0 20px',
            }}>
              {heroHeadline}
            </h1>
            <p style={{
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              fontSize: 'clamp(16px, 2vw, 20px)',
              color: 'rgba(255,255,255,0.65)',
              lineHeight: 1.7,
              margin: '0 0 32px',
              maxWidth: '600px',
            }}>
              {heroSubheadline}
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '36px' }}>
              {heroBullets.map((b, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <CheckCircle size={16} color="#22C55E" style={{ flexShrink: 0 }} />
                  <span style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '15px', color: 'rgba(255,255,255,0.75)', fontWeight: 500 }}>{b}</span>
                </div>
              ))}
            </div>
            <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
              <Link href="/contact">
                <button style={{
                  padding: '14px 28px',
                  borderRadius: '12px',
                  background: 'linear-gradient(135deg, #F97316, #ea580c)',
                  border: 'none',
                  cursor: 'pointer',
                  fontFamily: "'Plus Jakarta Sans', sans-serif",
                  fontWeight: 700,
                  fontSize: '16px',
                  color: 'white',
                  boxShadow: '0 6px 25px rgba(249,115,22,0.4)',
                  display: 'flex', alignItems: 'center', gap: '8px',
                }}>
                  {heroCtaText || 'Get a Free Consultation'} <ArrowRight size={16} />
                </button>
              </Link>
              <a href={`tel:${CONTACT_PHONE}`} style={{ textDecoration: 'none' }}>
                <button style={{
                  padding: '14px 24px',
                  borderRadius: '12px',
                  background: 'transparent',
                  border: '1px solid rgba(255,255,255,0.15)',
                  cursor: 'pointer',
                  fontFamily: "'Plus Jakarta Sans', sans-serif",
                  fontWeight: 600,
                  fontSize: '15px',
                  color: 'rgba(255,255,255,0.8)',
                  display: 'flex', alignItems: 'center', gap: '8px',
                }}>
                  <Phone size={15} /> Text {CONTACT_PHONE}
                </button>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ── SECTION 2: AUDIENCE PAIN ─────────────────────────────────────────── */}
      <section style={sectionStyle('#0a0a16')}>
        <div style={containerStyle}>
          <div style={{ textAlign: 'center', maxWidth: '680px', margin: '0 auto 48px' }}>
            <SectionLabel>Who This Is For</SectionLabel>
            <SectionTitle>{audiencePainTitle}</SectionTitle>
            <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '16px', color: 'rgba(255,255,255,0.6)', lineHeight: 1.7, margin: 0 }}>
              {audiencePainIntro}
            </p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '20px' }}>
            {painPoints.map((p, i) => (
              <div key={i} style={{
                background: 'rgba(255,255,255,0.03)',
                border: '1px solid rgba(255,255,255,0.07)',
                borderRadius: '16px',
                padding: '24px',
                borderLeft: '3px solid #F97316',
              }}>
                <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: '15px', color: 'white', marginBottom: '8px' }}>{p.title}</div>
                <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '13.5px', color: 'rgba(255,255,255,0.55)', lineHeight: 1.6 }}>{p.description}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SECTION 3: WHAT WE BUILD ─────────────────────────────────────────── */}
      <section style={sectionStyle('#080810')}>
        <div style={containerStyle}>
          <div style={{ textAlign: 'center', maxWidth: '680px', margin: '0 auto 48px' }}>
            <SectionLabel>What We Build</SectionLabel>
            <SectionTitle>{whatWeBuildTitle}</SectionTitle>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '20px' }}>
            {whatWeBuildItems.map((item, i) => (
              <div key={i} style={{
                background: 'rgba(255,255,255,0.03)',
                border: '1px solid rgba(255,255,255,0.07)',
                borderRadius: '16px',
                padding: '24px',
                transition: 'border-color 0.2s ease',
              }}>
                {item.icon && <div style={{ fontSize: '28px', marginBottom: '12px' }}>{item.icon}</div>}
                <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: '15px', color: 'white', marginBottom: '8px' }}>{item.title}</div>
                <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '13.5px', color: 'rgba(255,255,255,0.55)', lineHeight: 1.6 }}>{item.description}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SECTION 4: WHY IT MATTERS ────────────────────────────────────────── */}
      <section style={sectionStyle('#0d0d1f')}>
        <div style={containerStyle}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '60px', alignItems: 'center' }} className="split-grid">
            <div>
              <SectionLabel>Why It Matters</SectionLabel>
              <SectionTitle>{whyItMattersTitle}</SectionTitle>
              <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '15px', color: 'rgba(255,255,255,0.6)', lineHeight: 1.75, margin: '0 0 32px' }}>
                {whyItMattersBody}
              </p>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
              {whyItMattersStats.map((s, i) => (
                <div key={i} style={{
                  background: 'rgba(249,115,22,0.08)',
                  border: '1px solid rgba(249,115,22,0.2)',
                  borderRadius: '16px',
                  padding: '24px',
                  textAlign: 'center',
                }}>
                  <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 800, fontSize: '32px', color: '#F97316', lineHeight: 1, marginBottom: '6px' }}>{s.value}</div>
                  <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '12px', color: 'rgba(255,255,255,0.5)', fontWeight: 500, lineHeight: 1.4 }}>{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── SECTION 5: USE CASES ─────────────────────────────────────────────── */}
      <section style={sectionStyle('#080810')}>
        <div style={containerStyle}>
          <div style={{ textAlign: 'center', maxWidth: '680px', margin: '0 auto 48px' }}>
            <SectionLabel>Use Cases</SectionLabel>
            <SectionTitle>{useCasesTitle}</SectionTitle>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '20px' }}>
            {useCases.map((uc, i) => (
              <div key={i} style={{
                background: 'rgba(255,255,255,0.03)',
                border: '1px solid rgba(255,255,255,0.07)',
                borderRadius: '16px',
                padding: '24px',
              }}>
                {uc.icon && <div style={{ fontSize: '26px', marginBottom: '12px' }}>{uc.icon}</div>}
                <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: '15px', color: 'white', marginBottom: '8px' }}>{uc.title}</div>
                <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '13.5px', color: 'rgba(255,255,255,0.55)', lineHeight: 1.6 }}>{uc.description}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SECTION 6: BUSINESS OUTCOMES ────────────────────────────────────── */}
      <section style={sectionStyle('#0a0a16')}>
        <div style={containerStyle}>
          <div style={{ textAlign: 'center', maxWidth: '680px', margin: '0 auto 48px' }}>
            <SectionLabel>Business Outcomes</SectionLabel>
            <SectionTitle>{businessOutcomesTitle}</SectionTitle>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '16px' }}>
            {businessOutcomes.map((o, i) => (
              <div key={i} style={{
                display: 'flex', gap: '14px', alignItems: 'flex-start',
                background: 'rgba(255,255,255,0.03)',
                border: '1px solid rgba(255,255,255,0.07)',
                borderRadius: '14px',
                padding: '20px',
              }}>
                <CheckCircle size={18} color="#22C55E" style={{ flexShrink: 0, marginTop: '2px' }} />
                <div>
                  <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: '14px', color: 'white', marginBottom: '4px' }}>{o.outcome}</div>
                  <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '13px', color: 'rgba(255,255,255,0.5)', lineHeight: 1.5 }}>{o.detail}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SECTION 7: KPIs IMPROVED ─────────────────────────────────────────── */}
      <section style={sectionStyle('#080810')}>
        <div style={containerStyle}>
          <div style={{ textAlign: 'center', maxWidth: '680px', margin: '0 auto 48px' }}>
            <SectionLabel>KPIs Improved</SectionLabel>
            <SectionTitle>{kpisTitle}</SectionTitle>
          </div>
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
              <thead>
                <tr style={{ borderBottom: '1px solid rgba(249,115,22,0.3)' }}>
                  <th style={{ textAlign: 'left', padding: '12px 16px', fontSize: '12px', color: '#F97316', fontWeight: 700, letterSpacing: '0.06em', textTransform: 'uppercase' }}>Metric</th>
                  <th style={{ textAlign: 'left', padding: '12px 16px', fontSize: '12px', color: '#F97316', fontWeight: 700, letterSpacing: '0.06em', textTransform: 'uppercase' }}>Typical Improvement</th>
                  <th style={{ textAlign: 'left', padding: '12px 16px', fontSize: '12px', color: '#F97316', fontWeight: 700, letterSpacing: '0.06em', textTransform: 'uppercase' }}>Timeframe</th>
                </tr>
              </thead>
              <tbody>
                {kpis.map((k, i) => (
                  <tr key={i} style={{ borderBottom: '1px solid rgba(255,255,255,0.05)', background: i % 2 === 0 ? 'rgba(255,255,255,0.02)' : 'transparent' }}>
                    <td style={{ padding: '14px 16px', fontSize: '14px', color: 'white', fontWeight: 600 }}>{k.metric}</td>
                    <td style={{ padding: '14px 16px', fontSize: '14px', color: '#22C55E', fontWeight: 700 }}>{k.improvement}</td>
                    <td style={{ padding: '14px 16px', fontSize: '13px', color: 'rgba(255,255,255,0.5)' }}>{k.timeframe}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* ── SECTION 8: HOW IT WORKS ──────────────────────────────────────────── */}
      <section style={sectionStyle('#0d0d1f')}>
        <div style={containerStyle}>
          <div style={{ textAlign: 'center', maxWidth: '680px', margin: '0 auto 56px' }}>
            <SectionLabel>Our Process</SectionLabel>
            <SectionTitle>How It Works</SectionTitle>
            <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '15px', color: 'rgba(255,255,255,0.55)', margin: 0 }}>
              A proven 10-step process from discovery to continuous improvement.
            </p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '16px' }}>
            {howItWorksSteps.map((s) => (
              <div key={s.step} style={{
                background: 'rgba(255,255,255,0.03)',
                border: '1px solid rgba(255,255,255,0.07)',
                borderRadius: '16px',
                padding: '20px',
                position: 'relative',
              }}>
                <div style={{
                  width: '32px', height: '32px',
                  background: 'linear-gradient(135deg, #F97316, #ea580c)',
                  borderRadius: '8px',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontFamily: "'Plus Jakarta Sans', sans-serif",
                  fontWeight: 800, fontSize: '14px', color: 'white',
                  marginBottom: '12px',
                }}>{s.step}</div>
                <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: '14px', color: 'white', marginBottom: '6px' }}>{s.title}</div>
                <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '12.5px', color: 'rgba(255,255,255,0.5)', lineHeight: 1.55 }}>{s.description}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SECTION 9: ROI CALCULATOR ────────────────────────────────────────── */}
      <section style={sectionStyle('#080810')}>
        <div style={containerStyle}>
          <div style={{ textAlign: 'center', maxWidth: '680px', margin: '0 auto 48px' }}>
            <SectionLabel>ROI Calculator</SectionLabel>
            <SectionTitle>Estimate Your Return</SectionTitle>
            <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '15px', color: 'rgba(255,255,255,0.55)', margin: 0 }}>
              Adjust the sliders to match your business and see estimated impact.
            </p>
          </div>
          <ROICalculator config={roiConfig} />
        </div>
      </section>

      {/* ── SECTION 10: EXAMPLES / PROOF ─────────────────────────────────────── */}
      <section style={sectionStyle('#0a0a16')}>
        <div style={containerStyle}>
          <div style={{ textAlign: 'center', maxWidth: '680px', margin: '0 auto 48px' }}>
            <SectionLabel>Examples &amp; Proof</SectionLabel>
            <SectionTitle>Real Results, Real Businesses</SectionTitle>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '20px' }}>
            {examples.map((ex, i) => (
              <div key={i} style={{
                background: 'rgba(255,255,255,0.03)',
                border: '1px solid rgba(255,255,255,0.08)',
                borderRadius: '16px',
                padding: '28px',
              }}>
                {ex.isPlaceholder && (
                  <div style={{
                    display: 'inline-block',
                    background: 'rgba(255,255,255,0.06)',
                    border: '1px solid rgba(255,255,255,0.12)',
                    borderRadius: '6px',
                    padding: '3px 8px',
                    fontFamily: "'Plus Jakarta Sans', sans-serif",
                    fontSize: '10px',
                    color: 'rgba(255,255,255,0.4)',
                    letterSpacing: '0.05em',
                    textTransform: 'uppercase',
                    marginBottom: '12px',
                  }}>Placeholder — Real testimonial coming soon</div>
                )}
                <div style={{ display: 'flex', gap: '4px', marginBottom: '12px' }}>
                  {[1,2,3,4,5].map(s => <Star key={s} size={14} color="#F97316" fill="#F97316" />)}
                </div>
                <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '14px', color: 'rgba(255,255,255,0.75)', lineHeight: 1.65, fontStyle: 'italic', margin: '0 0 16px' }}>
                  "{ex.quote}"
                </p>
                <div style={{ borderTop: '1px solid rgba(255,255,255,0.07)', paddingTop: '14px' }}>
                  <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: '14px', color: 'white' }}>{ex.name}</div>
                  <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '12px', color: 'rgba(255,255,255,0.4)', marginTop: '2px' }}>{ex.industry}</div>
                  <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '13px', color: '#22C55E', fontWeight: 600, marginTop: '6px' }}>{ex.result}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SECTION 11: PACKAGES ─────────────────────────────────────────────── */}
      <section style={sectionStyle('#080810')}>
        <div style={containerStyle}>
          <div style={{ textAlign: 'center', maxWidth: '680px', margin: '0 auto 48px' }}>
            <SectionLabel>Packages</SectionLabel>
            <SectionTitle>Choose Your Starting Point</SectionTitle>
            <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '15px', color: 'rgba(255,255,255,0.55)', margin: 0 }}>
              Every engagement is custom-scoped. These tiers give you a sense of what's included at each level.
            </p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '20px' }}>
            {packages.map((pkg, i) => (
              <div key={i} style={{
                background: pkg.highlight ? 'rgba(249,115,22,0.08)' : 'rgba(255,255,255,0.03)',
                border: pkg.highlight ? '1px solid rgba(249,115,22,0.35)' : '1px solid rgba(255,255,255,0.08)',
                borderRadius: '20px',
                padding: '28px',
                position: 'relative',
              }}>
                {pkg.badge && (
                  <div style={{
                    position: 'absolute', top: '-12px', left: '50%', transform: 'translateX(-50%)',
                    background: 'linear-gradient(135deg, #F97316, #ea580c)',
                    borderRadius: '100px',
                    padding: '4px 14px',
                    fontFamily: "'Plus Jakarta Sans', sans-serif",
                    fontWeight: 700, fontSize: '11px', color: 'white',
                    whiteSpace: 'nowrap',
                  }}>{pkg.badge}</div>
                )}
                <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 800, fontSize: '20px', color: 'white', marginBottom: '6px' }}>{pkg.name}</div>
                <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '13px', color: 'rgba(255,255,255,0.5)', lineHeight: 1.5, marginBottom: '20px' }}>{pkg.description}</div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginBottom: '24px' }}>
                  {pkg.features.map((f, fi) => (
                    <div key={fi} style={{ display: 'flex', gap: '8px', alignItems: 'flex-start' }}>
                      <CheckCircle size={14} color="#22C55E" style={{ flexShrink: 0, marginTop: '2px' }} />
                      <span style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '13px', color: 'rgba(255,255,255,0.7)' }}>{f}</span>
                    </div>
                  ))}
                </div>
                <Link href="/contact">
                  <button style={{
                    width: '100%',
                    padding: '12px',
                    borderRadius: '10px',
                    background: pkg.highlight ? 'linear-gradient(135deg, #F97316, #ea580c)' : 'transparent',
                    border: pkg.highlight ? 'none' : '1px solid rgba(255,255,255,0.15)',
                    cursor: 'pointer',
                    fontFamily: "'Plus Jakarta Sans', sans-serif",
                    fontWeight: 700, fontSize: '14px',
                    color: 'white',
                    boxShadow: pkg.highlight ? '0 4px 20px rgba(249,115,22,0.35)' : 'none',
                  }}>{pkg.cta}</button>
                </Link>
              </div>
            ))}
          </div>
          <p style={{ textAlign: 'center', fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '13px', color: 'rgba(255,255,255,0.35)', marginTop: '24px' }}>
            No prices listed — every project is scoped to your specific needs. Contact us for a custom quote.
          </p>
        </div>
      </section>

      {/* ── SECTION 12: FAQs ─────────────────────────────────────────────────── */}
      <section style={sectionStyle('#0d0d1f')}>
        <div style={containerStyle}>
          <div style={{ textAlign: 'center', maxWidth: '680px', margin: '0 auto 48px' }}>
            <SectionLabel>FAQs</SectionLabel>
            <SectionTitle>Common Questions</SectionTitle>
          </div>
          <div style={{ maxWidth: '760px', margin: '0 auto' }}>
            {faqs.map((faq, i) => <FAQItem key={i} faq={faq} />)}
          </div>
        </div>
      </section>

      {/* ── SECTION 13: RELATED SERVICES ─────────────────────────────────────── */}
      <section style={sectionStyle('#080810')}>
        <div style={containerStyle}>
          <div style={{ textAlign: 'center', maxWidth: '680px', margin: '0 auto 48px' }}>
            <SectionLabel>Related Services</SectionLabel>
            <SectionTitle>Explore What Else We Build</SectionTitle>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '16px' }}>
            {relatedServices.map((rs, i) => (
              <Link key={i} href={rs.href} style={{ textDecoration: 'none' }}>
                <div style={{
                  background: 'rgba(255,255,255,0.03)',
                  border: '1px solid rgba(255,255,255,0.07)',
                  borderRadius: '14px',
                  padding: '20px',
                  cursor: 'pointer',
                  transition: 'border-color 0.2s ease',
                  display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                }}>
                  <div>
                    <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: '14px', color: 'white', marginBottom: '4px' }}>{rs.title}</div>
                    <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '12.5px', color: 'rgba(255,255,255,0.45)', lineHeight: 1.5 }}>{rs.description}</div>
                  </div>
                  <ArrowRight size={16} color="#F97316" style={{ flexShrink: 0, marginLeft: '12px' }} />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── SECTION 14: FINAL CTA ─────────────────────────────────────────────── */}
      <section style={{
        padding: '80px 24px',
        background: 'linear-gradient(135deg, #0d0d1f 0%, #1a0a00 100%)',
        borderTop: '1px solid rgba(249,115,22,0.15)',
      }}>
        <div style={{ ...containerStyle, textAlign: 'center' }}>
          <SectionLabel>Get Started</SectionLabel>
          <h2 style={{
            fontFamily: "'Plus Jakarta Sans', sans-serif",
            fontWeight: 800,
            fontSize: 'clamp(28px, 4vw, 48px)',
            lineHeight: 1.15,
            letterSpacing: '-0.02em',
            color: 'white',
            margin: '0 0 16px',
          }}>
            Ready to see what AI could do<br />for your business?
          </h2>
          <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '17px', color: 'rgba(255,255,255,0.55)', margin: '0 0 12px', lineHeight: 1.6 }}>
            Every website is <strong style={{ color: '#F97316' }}>$395/month · $0 setup fee · 12-month initial agreement</strong>. One simple price. We build everything for you. First draft in days.
          </p>
          <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '14px', color: 'rgba(255,255,255,0.4)', margin: '0 0 32px' }}>
            No pressure, no pitch — just a real conversation about what's possible.
          </p>
          <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link href="/pricing">
              <button style={{
                padding: '16px 36px',
                borderRadius: '12px',
                background: 'linear-gradient(135deg, #F97316, #ea580c)',
                border: 'none',
                cursor: 'pointer',
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontWeight: 700, fontSize: '17px', color: 'white',
                boxShadow: '0 8px 30px rgba(249,115,22,0.45)',
                display: 'flex', alignItems: 'center', gap: '8px',
              }}>
                Start My Site — $395/mo Today <ArrowRight size={18} />
              </button>
            </Link>
            <a href={`mailto:${CONTACT_EMAIL}`} style={{ textDecoration: 'none' }}>
              <button style={{
                padding: '16px 28px',
                borderRadius: '12px',
                background: 'transparent',
                border: '1px solid rgba(255,255,255,0.15)',
                cursor: 'pointer',
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontWeight: 600, fontSize: '16px', color: 'rgba(255,255,255,0.8)',
                display: 'flex', alignItems: 'center', gap: '8px',
              }}>
                <Mail size={16} /> {CONTACT_EMAIL}
              </button>
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
