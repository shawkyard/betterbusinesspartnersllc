/**
 * GrowthPathWizard — "Find Your Best Growth Path"
 * Smart consultant-style qualification wizard
 * Routes to: Self-Serve / Hybrid / Full-Service (ICP Intelligence Sprint™)
 */

import { useState } from 'react';
import { Link } from 'wouter';
import { ArrowRight, ArrowLeft, CheckCircle, Zap, Users, Star, ChevronRight } from 'lucide-react';
// ─── Question Data ────────────────────────────────────────────────────────────

const STEPS = [
  {
    id: 'businessType',
    question: 'What type of business are you?',
    hint: 'This helps us understand your sales model and growth levers.',
    options: [
      { value: 'saas', label: 'SaaS / Software', icon: '💻', weight: { complexity: 2, scale: 2 } },
      { value: 'agency', label: 'Agency / Services', icon: '🏢', weight: { complexity: 1, scale: 1 } },
      { value: 'contractor', label: 'Contractor / Local Business', icon: '🔧', weight: { complexity: 0, scale: 0 } },
      { value: 'ecommerce', label: 'Ecommerce', icon: '🛒', weight: { complexity: 1, scale: 2 } },
      { value: 'other', label: 'Other', icon: '✨', weight: { complexity: 1, scale: 1 } },
    ],
  },
  {
    id: 'revenue',
    question: 'What is your annual revenue?',
    hint: 'We use this to recommend the right investment level.',
    options: [
      { value: 'under1m', label: 'Under $1M', icon: '🌱', weight: { complexity: 0, scale: 0 } },
      { value: '1to10m', label: '$1M – $10M', icon: '📈', weight: { complexity: 1, scale: 1 } },
      { value: '10to50m', label: '$10M – $50M', icon: '🚀', weight: { complexity: 2, scale: 2 } },
      { value: '50mplus', label: '$50M+', icon: '🏆', weight: { complexity: 3, scale: 3 } },
    ],
  },
  {
    id: 'teamSize',
    question: 'How many people are involved in sales or marketing?',
    hint: 'Larger teams benefit from more structured systems.',
    options: [
      { value: 'solo', label: 'Just me', icon: '👤', weight: { complexity: 0, scale: 0 } },
      { value: '2to5', label: '2–5 people', icon: '👥', weight: { complexity: 1, scale: 1 } },
      { value: '5to20', label: '5–20 people', icon: '👨‍👩‍👧‍👦', weight: { complexity: 2, scale: 2 } },
      { value: '20plus', label: '20+ people', icon: '🏗️', weight: { complexity: 3, scale: 3 } },
    ],
  },
  {
    id: 'dataSize',
    question: 'How many prospects or customers do you have?',
    hint: 'Larger datasets unlock more powerful AI analysis.',
    options: [
      { value: 'under1k', label: 'Under 1,000', icon: '🌿', weight: { complexity: 0, scale: 0 } },
      { value: '1kto10k', label: '1,000 – 10,000', icon: '📊', weight: { complexity: 1, scale: 1 } },
      { value: '10kto50k', label: '10,000 – 50,000', icon: '📦', weight: { complexity: 2, scale: 2 } },
      { value: '50kplus', label: '50,000+', icon: '🌐', weight: { complexity: 3, scale: 3 } },
    ],
  },
  {
    id: 'goal',
    question: 'What is your primary goal right now?',
    hint: 'We\'ll tailor the recommendation to what matters most to you.',
    options: [
      { value: 'leads', label: 'Get more leads', icon: '🎯', weight: { complexity: 0, scale: 1 } },
      { value: 'conversion', label: 'Improve conversion rates', icon: '⚡', weight: { complexity: 1, scale: 1 } },
      { value: 'icp', label: 'Identify best customers (ICP)', icon: '🔍', weight: { complexity: 2, scale: 2 } },
      { value: 'automate', label: 'Automate outreach', icon: '🤖', weight: { complexity: 1, scale: 2 } },
      { value: 'scale', label: 'Scale revenue', icon: '📈', weight: { complexity: 2, scale: 3 } },
    ],
  },
  {
    id: 'complexity',
    question: 'How complex is your sales process?',
    hint: 'More complex sales cycles require deeper intelligence.',
    options: [
      { value: 'simple', label: 'Simple — quick decisions', icon: '⚡', weight: { complexity: 0, scale: 0 } },
      { value: 'moderate', label: 'Moderate — multiple steps', icon: '🔄', weight: { complexity: 2, scale: 1 } },
      { value: 'complex', label: 'Complex — long cycles, multiple stakeholders', icon: '🏛️', weight: { complexity: 4, scale: 2 } },
    ],
  },
];

// ─── Results Engine ───────────────────────────────────────────────────────────

type Answers = Record<string, string>;

function computeResult(answers: Answers): 'self-serve' | 'hybrid' | 'full-service' {
  let totalComplexity = 0;
  let totalScale = 0;

  STEPS.forEach(step => {
    const answer = answers[step.id];
    const option = step.options.find(o => o.value === answer);
    if (option) {
      totalComplexity += option.weight.complexity;
      totalScale += option.weight.scale;
    }
  });

  const total = totalComplexity + totalScale;

  if (total >= 18) return 'full-service';
  if (total >= 9) return 'hybrid';
  return 'self-serve';
}

// ─── Result Cards ─────────────────────────────────────────────────────────────

const RESULTS = {
  'self-serve': {
    emoji: '🟢',
    label: 'Self-Serve Platform',
    headline: 'Best Fit: Self-Serve Platform',
    color: '#22C55E',
    bgColor: 'rgba(34,197,94,0.08)',
    borderColor: 'rgba(34,197,94,0.25)',
    explain: 'You have a smaller dataset and a simpler structure. You can move quickly using our AI tools without needing a dedicated team. Start building today and see results within 48 hours.',
    price: '$50 – $200 / month',
    priceNote: '30-day free trial on every product',
    cta: 'Start Building Free',
    ctaLink: '/build',
    features: [
      'AI-generated website in minutes',
      'Lead capture forms included',
      'Subdomain at yourname.hawktech.agency',
      'Add AI agents for $5/yr each',
      'No setup fee — start immediately',
    ],
  },
  hybrid: {
    emoji: '🟡',
    label: 'Hybrid Solution',
    headline: 'Best Fit: Hybrid Solution',
    color: '#F97316',
    bgColor: 'rgba(249,115,22,0.08)',
    borderColor: 'rgba(249,115,22,0.25)',
    explain: 'You have enough complexity that expert guidance will significantly improve your results. Our team will set up the system and train it on your data — then hand you the keys.',
    price: '$2,500 – $7,500',
    priceNote: 'One-time setup + monthly automation',
    cta: 'Schedule Strategy Call',
    ctaLink: '/contact',
    features: [
      'Custom AI agent configuration',
      'Expert onboarding & data setup',
      'Personalized outreach sequences',
      'Monthly performance reviews',
      'Source code ownership after 1 year',
    ],
  },
  'full-service': {
    emoji: '🔴',
    label: 'ICP Intelligence Sprint™',
    headline: 'Best Fit: ICP Intelligence Sprint™',
    color: '#3B82F6',
    bgColor: 'rgba(59,130,246,0.08)',
    borderColor: 'rgba(59,130,246,0.25)',
    explain: 'You have a complex business with significant revenue opportunity. A full ICP analysis will identify your top 5% of accounts, build your ideal customer profile, and create a precision outreach system that produces the highest ROI.',
    price: '$20,000',
    priceNote: 'Full analysis + 90-day sprint',
    cta: 'Book ICP Review',
    ctaLink: '/icp-intelligence-sprint',
    features: [
      'Full ICP fingerprint analysis',
      '10,000-account scoring model',
      'Precision outreach playbook',
      '90-day execution sprint',
      'Dedicated analyst team',
    ],
  },
};

// ─── Step Card ────────────────────────────────────────────────────────────────

function OptionCard({
  option, selected, onSelect,
}: {
  option: { value: string; label: string; icon: string };
  selected: boolean;
  onSelect: () => void;
}) {
  return (
    <button
      onClick={onSelect}
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: '14px',
        padding: '16px 20px',
        borderRadius: '14px',
        border: selected ? '2px solid #F97316' : '2px solid rgba(255,255,255,0.1)',
        background: selected ? 'rgba(249,115,22,0.1)' : 'rgba(255,255,255,0.03)',
        cursor: 'pointer',
        width: '100%',
        textAlign: 'left',
        transition: 'all 0.18s ease',
        transform: selected ? 'scale(1.01)' : 'scale(1)',
        boxShadow: selected ? '0 0 0 1px rgba(249,115,22,0.3), 0 4px 20px rgba(249,115,22,0.15)' : 'none',
      }}
    >
      <span style={{ fontSize: '22px', lineHeight: 1, flexShrink: 0 }}>{option.icon}</span>
      <span style={{
        fontFamily: "'Plus Jakarta Sans', sans-serif",
        fontWeight: selected ? 700 : 500,
        fontSize: '15px',
        color: selected ? 'white' : 'rgba(255,255,255,0.75)',
        flex: 1,
      }}>
        {option.label}
      </span>
      {selected && (
        <CheckCircle size={18} color="#F97316" style={{ flexShrink: 0 }} />
      )}
    </button>
  );
}

// ─── Main Component ───────────────────────────────────────────────────────────

export default function GrowthPathWizard() {
  const [started, setStarted] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState<Answers>({});
  const [result, setResult] = useState<'self-serve' | 'hybrid' | 'full-service' | null>(null);
  const [transitioning, setTransitioning] = useState(false);

  const step = STEPS[currentStep];
  const progress = ((currentStep) / STEPS.length) * 100;
  const selectedValue = answers[step?.id];

  const handleSelect = (value: string) => {
    setAnswers(prev => ({ ...prev, [step.id]: value }));
  };

  const handleNext = () => {
    if (!selectedValue) return;
    setTransitioning(true);
    setTimeout(() => {
      if (currentStep < STEPS.length - 1) {
        setCurrentStep(s => s + 1);
      } else {
        setResult(computeResult({ ...answers, [step.id]: selectedValue }));
      }
      setTransitioning(false);
    }, 200);
  };

  const handleBack = () => {
    if (currentStep === 0) {
      setStarted(false);
    } else {
      setCurrentStep(s => s - 1);
    }
  };

  const handleRestart = () => {
    setStarted(false);
    setCurrentStep(0);
    setAnswers({});
    setResult(null);
  };

  // ── Hero / Landing ──────────────────────────────────────────────────────────
  if (!started) {
    return (
      <div style={{ background: '#080810', minHeight: '100vh', paddingTop: '68px' }}>
        <section style={{
          minHeight: 'calc(100vh - 68px)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '60px 24px',
          position: 'relative',
          overflow: 'hidden',
        }}>
          {/* Background glow */}
          <div style={{
            position: 'absolute', top: '20%', left: '50%', transform: 'translateX(-50%)',
            width: '700px', height: '400px',
            background: 'radial-gradient(ellipse, rgba(249,115,22,0.1) 0%, transparent 70%)',
            pointerEvents: 'none',
          }} />

          <div style={{ maxWidth: '680px', textAlign: 'center', position: 'relative' }}>
            {/* Badge */}
            <div style={{
              display: 'inline-flex', alignItems: 'center', gap: '8px',
              background: 'rgba(249,115,22,0.1)', border: '1px solid rgba(249,115,22,0.25)',
              borderRadius: '100px', padding: '7px 18px', marginBottom: '32px',
            }}>
              <span style={{ width: '7px', height: '7px', background: '#22C55E', borderRadius: '50%', animation: 'pulse 2s infinite' }} />
              <span style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 600, fontSize: '13px', color: '#F97316' }}>
                Smart Growth Advisor — 2 minutes
              </span>
            </div>

            <h1 style={{
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              fontWeight: 800,
              fontSize: 'clamp(32px, 5vw, 58px)',
              lineHeight: 1.1,
              letterSpacing: '-0.03em',
              color: 'white',
              margin: '0 0 20px',
            }}>
              Let's Find the Right<br />
              <span style={{
                background: 'linear-gradient(135deg, #F97316, #fb923c)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}>Growth Strategy for You</span>
            </h1>

            <p style={{
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              fontSize: '18px',
              color: 'rgba(255,255,255,0.6)',
              lineHeight: 1.7,
              margin: '0 0 40px',
              maxWidth: '520px',
              marginLeft: 'auto',
              marginRight: 'auto',
            }}>
              Answer 6 quick questions. We'll recommend the exact solution that fits your business — no sales pitch, just an honest recommendation.
            </p>

            <button
              onClick={() => setStarted(true)}
              style={{
                padding: '16px 40px',
                borderRadius: '14px',
                background: 'linear-gradient(135deg, #F97316, #ea580c)',
                border: 'none',
                cursor: 'pointer',
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontWeight: 800,
                fontSize: '18px',
                color: 'white',
                boxShadow: '0 8px 30px rgba(249,115,22,0.45)',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '10px',
                marginBottom: '32px',
              }}
            >
              Start <ArrowRight size={18} />
            </button>

            {/* Trust signals */}
            <div style={{ display: 'flex', gap: '24px', justifyContent: 'center', flexWrap: 'wrap' }}>
              {['Takes 2 minutes', 'No email required', 'Honest recommendation'].map(t => (
                <div key={t} style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <CheckCircle size={14} color="#22C55E" />
                  <span style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '13px', color: 'rgba(255,255,255,0.5)', fontWeight: 500 }}>{t}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Path preview cards */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: '16px',
            maxWidth: '860px',
            width: '100%',
            marginTop: '64px',
          }} className="path-cards">
            {[
              { emoji: '🟢', label: 'Self-Serve', desc: 'Move fast with AI tools', price: 'From $50/mo', color: '#22C55E' },
              { emoji: '🟡', label: 'Hybrid', desc: 'Expert setup + your control', price: '$2,500–$7,500', color: '#F97316' },
              { emoji: '🔴', label: 'Full-Service', desc: 'ICP Intelligence Sprint™', price: '$20,000', color: '#3B82F6' },
            ].map(card => (
              <div key={card.label} style={{
                background: 'rgba(255,255,255,0.03)',
                border: '1px solid rgba(255,255,255,0.08)',
                borderRadius: '16px',
                padding: '20px',
                textAlign: 'center',
              }}>
                <div style={{ fontSize: '28px', marginBottom: '10px' }}>{card.emoji}</div>
                <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: '15px', color: 'white', marginBottom: '4px' }}>{card.label}</div>
                <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '12px', color: 'rgba(255,255,255,0.45)', marginBottom: '10px' }}>{card.desc}</div>
                <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: '13px', color: card.color }}>{card.price}</div>
              </div>
            ))}
          </div>
        </section>
        <style>{`
          @keyframes pulse { 0%, 100% { opacity: 1; } 50% { opacity: 0.5; } }
          @media (max-width: 700px) { .path-cards { grid-template-columns: 1fr !important; } }
        `}</style>
      </div>
    );
  }

  // ── Result Screen ───────────────────────────────────────────────────────────
  if (result) {
    const res = RESULTS[result];
    return (
      <div style={{ background: '#080810', minHeight: '100vh', paddingTop: '68px' }}>
        <section style={{ padding: '60px 24px 80px', maxWidth: '760px', margin: '0 auto' }}>
          {/* Header */}
          <div style={{ textAlign: 'center', marginBottom: '40px' }}>
            <div style={{ fontSize: '48px', marginBottom: '16px' }}>{res.emoji}</div>
            <div style={{
              display: 'inline-flex', alignItems: 'center', gap: '8px',
              background: res.bgColor, border: `1px solid ${res.borderColor}`,
              borderRadius: '100px', padding: '6px 16px', marginBottom: '20px',
            }}>
              <span style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: '12px', color: res.color, textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                Your Recommendation
              </span>
            </div>
            <h1 style={{
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              fontWeight: 800,
              fontSize: 'clamp(28px, 4vw, 44px)',
              color: 'white',
              margin: '0 0 16px',
              letterSpacing: '-0.02em',
              lineHeight: 1.2,
            }}>
              {res.headline}
            </h1>
            <p style={{
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              fontSize: '17px',
              color: 'rgba(255,255,255,0.65)',
              lineHeight: 1.75,
              maxWidth: '560px',
              margin: '0 auto',
            }}>
              {res.explain}
            </p>
          </div>

          {/* Result card */}
          <div style={{
            background: res.bgColor,
            border: `1px solid ${res.borderColor}`,
            borderRadius: '20px',
            padding: '32px',
            marginBottom: '24px',
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '24px', flexWrap: 'wrap', gap: '12px' }}>
              <div>
                <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 800, fontSize: '32px', color: res.color, lineHeight: 1 }}>{res.price}</div>
                <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '13px', color: 'rgba(255,255,255,0.45)', marginTop: '4px' }}>{res.priceNote}</div>
              </div>
              <Link href={res.ctaLink} style={{ textDecoration: 'none' }}>
                <button style={{
                  padding: '13px 24px',
                  borderRadius: '12px',
                  background: `linear-gradient(135deg, ${res.color}, ${res.color}cc)`,
                  border: 'none',
                  cursor: 'pointer',
                  fontFamily: "'Plus Jakarta Sans', sans-serif",
                  fontWeight: 700,
                  fontSize: '15px',
                  color: 'white',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  boxShadow: `0 6px 20px ${res.color}40`,
                }}>
                  {res.cta} <ArrowRight size={15} />
                </button>
              </Link>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {res.features.map(f => (
                <div key={f} style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <CheckCircle size={16} color={res.color} style={{ flexShrink: 0 }} />
                  <span style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '14px', color: 'rgba(255,255,255,0.75)', fontWeight: 500 }}>{f}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Other options */}
          <div style={{ marginBottom: '40px' }}>
            <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: '12px', color: 'rgba(255,255,255,0.35)', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: '14px', textAlign: 'center' }}>
              Other options available
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }} className="other-opts">
              {(Object.entries(RESULTS) as [string, typeof RESULTS['self-serve']][])
                .filter(([key]) => key !== result)
                .map(([key, r]) => (
                  <Link key={key} href={r.ctaLink} style={{ textDecoration: 'none' }}>
                    <div style={{
                      background: 'rgba(255,255,255,0.03)',
                      border: '1px solid rgba(255,255,255,0.08)',
                      borderRadius: '14px',
                      padding: '16px',
                      cursor: 'pointer',
                      transition: 'border-color 0.2s',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '10px',
                    }}>
                      <span style={{ fontSize: '20px' }}>{r.emoji}</span>
                      <div style={{ flex: 1 }}>
                        <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: '13px', color: 'white' }}>{r.label}</div>
                        <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '12px', color: r.color, fontWeight: 600 }}>{r.price}</div>
                      </div>
                      <ChevronRight size={14} color="rgba(255,255,255,0.3)" />
                    </div>
                  </Link>
                ))}
            </div>
          </div>

          {/* Restart */}
          <div style={{ textAlign: 'center' }}>
            <button
              onClick={handleRestart}
              style={{
                background: 'none',
                border: '1px solid rgba(255,255,255,0.12)',
                borderRadius: '10px',
                padding: '10px 20px',
                cursor: 'pointer',
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontSize: '13px',
                color: 'rgba(255,255,255,0.45)',
                fontWeight: 500,
              }}
            >
              ← Start Over
            </button>
          </div>
        </section>

        {/* Trust section */}
        <section style={{
          padding: '60px 24px',
          background: 'linear-gradient(135deg, #0d0d1f 0%, #1a1a2e 100%)',
          borderTop: '1px solid rgba(249,115,22,0.1)',
        }}>
          <div style={{ maxWidth: '680px', margin: '0 auto', textAlign: 'center' }}>
            <div style={{ fontSize: '32px', marginBottom: '20px' }}>🤝</div>
            <h2 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 800, fontSize: 'clamp(22px, 3vw, 32px)', color: 'white', margin: '0 0 24px', letterSpacing: '-0.02em' }}>
              We're not here to oversell you.
            </h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', marginBottom: '32px' }}>
              {[
                { icon: '✅', text: 'We recommend the solution that gives you the best outcome.' },
                { icon: '🎯', text: 'Our goal is your long-term success, not a short-term sale.' },
                { icon: '🔓', text: 'You own all source code after a 1-year subscription.' },
              ].map(item => (
                <div key={item.text} style={{ display: 'flex', alignItems: 'flex-start', gap: '12px', textAlign: 'left' }}>
                  <span style={{ fontSize: '18px', flexShrink: 0, marginTop: '1px' }}>{item.icon}</span>
                  <span style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '16px', color: 'rgba(255,255,255,0.7)', lineHeight: 1.6 }}>{item.text}</span>
                </div>
              ))}
            </div>
            <a href="sms:+18016248688" style={{ textDecoration: 'none' }}>
              <button style={{
                padding: '13px 28px',
                borderRadius: '12px',
                background: 'rgba(249,115,22,0.1)',
                border: '1px solid rgba(249,115,22,0.3)',
                cursor: 'pointer',
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontWeight: 700,
                fontSize: '15px',
                color: '#F97316',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
              }}>
                Questions? Contact our team <ArrowRight size={14} />
              </button>
            </a>
          </div>
        </section>
        <style>{`
          @media (max-width: 600px) { .other-opts { grid-template-columns: 1fr !important; } }
        `}</style>
      </div>
    );
  }

  // ── Question Steps ──────────────────────────────────────────────────────────
  return (
    <div style={{ background: '#080810', minHeight: '100vh', paddingTop: '68px' }}>
      {/* Progress bar */}
      <div style={{
        position: 'fixed',
        top: '68px',
        left: 0,
        right: 0,
        height: '3px',
        background: 'rgba(255,255,255,0.06)',
        zIndex: 100,
      }}>
        <div style={{
          height: '100%',
          width: `${progress}%`,
          background: 'linear-gradient(90deg, #F97316, #fb923c)',
          transition: 'width 0.4s ease',
          borderRadius: '0 2px 2px 0',
        }} />
      </div>

      <section style={{
        minHeight: 'calc(100vh - 68px)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '60px 24px',
      }}>
        <div style={{
          maxWidth: '600px',
          width: '100%',
          opacity: transitioning ? 0 : 1,
          transform: transitioning ? 'translateY(8px)' : 'translateY(0)',
          transition: 'opacity 0.2s ease, transform 0.2s ease',
        }}>
          {/* Step counter */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: '32px',
          }}>
            <button
              onClick={handleBack}
              style={{
                background: 'none',
                border: '1px solid rgba(255,255,255,0.12)',
                borderRadius: '9px',
                padding: '8px 14px',
                cursor: 'pointer',
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontSize: '13px',
                color: 'rgba(255,255,255,0.45)',
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
              }}
            >
              <ArrowLeft size={13} /> Back
            </button>
            <div style={{
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              fontSize: '13px',
              color: 'rgba(255,255,255,0.35)',
              fontWeight: 600,
            }}>
              Step {currentStep + 1} of {STEPS.length}
            </div>
            <div style={{ width: '70px' }} />
          </div>

          {/* Question */}
          <h2 style={{
            fontFamily: "'Plus Jakarta Sans', sans-serif",
            fontWeight: 800,
            fontSize: 'clamp(22px, 3.5vw, 32px)',
            color: 'white',
            margin: '0 0 10px',
            letterSpacing: '-0.02em',
            lineHeight: 1.25,
          }}>
            {step.question}
          </h2>
          <p style={{
            fontFamily: "'Plus Jakarta Sans', sans-serif",
            fontSize: '14px',
            color: 'rgba(255,255,255,0.4)',
            margin: '0 0 28px',
            lineHeight: 1.6,
          }}>
            {step.hint}
          </p>

          {/* Options */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '32px' }}>
            {step.options.map(option => (
              <OptionCard
                key={option.value}
                option={option}
                selected={selectedValue === option.value}
                onSelect={() => handleSelect(option.value)}
              />
            ))}
          </div>

          {/* Next button */}
          <button
            onClick={handleNext}
            disabled={!selectedValue}
            style={{
              width: '100%',
              padding: '15px',
              borderRadius: '13px',
              background: selectedValue
                ? 'linear-gradient(135deg, #F97316, #ea580c)'
                : 'rgba(255,255,255,0.06)',
              border: 'none',
              cursor: selectedValue ? 'pointer' : 'not-allowed',
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              fontWeight: 700,
              fontSize: '16px',
              color: selectedValue ? 'white' : 'rgba(255,255,255,0.25)',
              boxShadow: selectedValue ? '0 6px 25px rgba(249,115,22,0.4)' : 'none',
              transition: 'all 0.2s ease',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '8px',
            }}
          >
            {currentStep < STEPS.length - 1 ? 'Next' : 'See My Recommendation'}
            <ArrowRight size={16} />
          </button>

          {/* Step dots */}
          <div style={{ display: 'flex', gap: '6px', justifyContent: 'center', marginTop: '24px' }}>
            {STEPS.map((_, i) => (
              <div key={i} style={{
                width: i === currentStep ? '20px' : '7px',
                height: '7px',
                borderRadius: '4px',
                background: i < currentStep ? '#F97316' : i === currentStep ? '#F97316' : 'rgba(255,255,255,0.15)',
                transition: 'all 0.3s ease',
              }} />
            ))}
          </div>
        </div>
      </section>

      <style>{`
        @keyframes pulse { 0%, 100% { opacity: 1; } 50% { opacity: 0.5; } }
      `}</style>
    </div>
  );
}
