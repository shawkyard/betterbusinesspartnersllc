/**
 * LoyaltyIQ — Loyalty ROI Calculator
 * Standalone page at /loyalty-iq
 * Full-page experience: hero header + LoyaltyROICalculator component
 */
import LoyaltyROICalculator from '@/components/LoyaltyROICalculator';
import GoldRopeDivider from '@/components/GoldRopeDivider';
import { useEffect } from 'react';
import { Link } from 'wouter';
import { ArrowLeft, BarChart3, TrendingUp, DollarSign } from 'lucide-react';

const FONT = "'Plus Jakarta Sans', sans-serif";
const ORANGE = '#F97316';

export default function LoyaltyIQ() {
  useEffect(() => {
    document.title = 'LoyaltyIQ ROI Calculator | Better Business Partners LLC';
  }, []);

  return (
    <div style={{ background: '#080810', minHeight: '100vh' }}>
      {/* ── HERO HEADER ─────────────────────────────────────────────────── */}
      <section style={{
        position: 'relative',
        overflow: 'hidden',
        padding: '72px 24px 60px',
        background: 'linear-gradient(180deg, #0d0d1f 0%, #080810 100%)',
        textAlign: 'center',
      }}>
        {/* Background glow */}
        <div style={{
          position: 'absolute', top: '-80px', left: '50%', transform: 'translateX(-50%)',
          width: '700px', height: '400px',
          background: 'radial-gradient(ellipse, rgba(249,115,22,0.1) 0%, transparent 70%)',
          pointerEvents: 'none',
        }} />

        <div style={{ maxWidth: '860px', margin: '0 auto', position: 'relative' }}>
          {/* Back link */}
          <Link href="/">
            <div style={{
              display: 'inline-flex', alignItems: 'center', gap: '6px',
              marginBottom: '28px',
              fontFamily: FONT, fontSize: '13px', fontWeight: 600,
              color: 'rgba(255,255,255,0.5)',
              cursor: 'pointer',
              textDecoration: 'none',
              transition: 'color 0.2s',
            }}
              onMouseEnter={e => (e.currentTarget as HTMLElement).style.color = ORANGE}
              onMouseLeave={e => (e.currentTarget as HTMLElement).style.color = 'rgba(255,255,255,0.5)'}
            >
              <ArrowLeft size={14} />
              Back to Home
            </div>
          </Link>

          {/* Badge */}
          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: '8px',
            background: 'rgba(249,115,22,0.1)',
            border: '1px solid rgba(249,115,22,0.25)',
            borderRadius: '100px',
            padding: '6px 16px',
            marginBottom: '20px',
          }}>
            <BarChart3 size={14} color={ORANGE} />
            <span style={{ fontFamily: FONT, fontWeight: 700, fontSize: '12px', color: ORANGE, letterSpacing: '0.06em', textTransform: 'uppercase' }}>
              LoyaltyIQ™ — Powered by BBP
            </span>
          </div>

          <h1 style={{
            fontFamily: FONT, fontWeight: 800,
            fontSize: 'clamp(32px, 5vw, 56px)',
            lineHeight: 1.1, letterSpacing: '-0.03em',
            color: 'white', margin: '0 0 18px',
          }}>
            Loyalty Program{' '}
            <span style={{
              background: 'linear-gradient(135deg, #F97316, #fb923c)',
              WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text',
            }}>ROI Calculator</span>
          </h1>

          <p style={{
            fontFamily: FONT, fontSize: '18px',
            color: 'rgba(255,255,255,0.65)', lineHeight: 1.7,
            margin: '0 0 36px', maxWidth: '600px', marginLeft: 'auto', marginRight: 'auto',
          }}>
            Model the exact revenue impact of a loyalty program for your business — or your prospect's.
            Get incremental revenue, ROI%, payback period, and a 5-year projection in minutes.
          </p>

          {/* Stat chips */}
          <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap', marginBottom: '8px' }}>
            {[
              { icon: <TrendingUp size={14} />, text: 'Incremental Revenue Modeled' },
              { icon: <DollarSign size={14} />, text: 'TCO & Payback Period' },
              { icon: <BarChart3 size={14} />, text: '5-Year Strategic Outlook' },
            ].map((chip, i) => (
              <div key={i} style={{
                display: 'flex', alignItems: 'center', gap: '7px',
                background: 'rgba(255,255,255,0.05)',
                border: '1px solid rgba(255,255,255,0.1)',
                borderRadius: '100px',
                padding: '7px 16px',
                fontFamily: FONT, fontSize: '13px', fontWeight: 600,
                color: 'rgba(255,255,255,0.75)',
              }}>
                <span style={{ color: ORANGE }}>{chip.icon}</span>
                {chip.text}
              </div>
            ))}
          </div>
        </div>
      </section>

      <GoldRopeDivider />

      {/* ── CALCULATOR ──────────────────────────────────────────────────── */}
      <section style={{ padding: '60px 24px 100px', background: '#080810' }}>
        <div style={{ maxWidth: '980px', margin: '0 auto' }}>
          <LoyaltyROICalculator />
        </div>
      </section>

      <GoldRopeDivider />

      {/* ── FOOTER CTA ──────────────────────────────────────────────────── */}
      <section style={{
        padding: '60px 24px',
        background: 'linear-gradient(135deg, #0d0d1f 0%, #1a1a3e 50%, #0f1a2e 100%)',
        textAlign: 'center',
      }}>
        <div style={{ maxWidth: '640px', margin: '0 auto' }}>
          <h2 style={{
            fontFamily: FONT, fontWeight: 800,
            fontSize: 'clamp(24px, 3.5vw, 38px)',
            color: 'white', margin: '0 0 14px', letterSpacing: '-0.02em',
          }}>
            Ready to Build a Loyalty Program That Actually Pays?
          </h2>
          <p style={{ fontFamily: FONT, fontSize: '16px', color: 'rgba(255,255,255,0.6)', lineHeight: 1.7, margin: '0 0 28px' }}>
            Our team builds custom loyalty systems for businesses ready to scale. Let's talk about your numbers.
          </p>
          <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link href="/contact">
              <button style={{
                padding: '14px 32px', borderRadius: '12px',
                background: 'linear-gradient(135deg, #F97316, #ea580c)',
                border: 'none', cursor: 'pointer',
                fontFamily: FONT, fontWeight: 800, fontSize: '15px', color: 'white',
                boxShadow: '0 6px 25px rgba(249,115,22,0.45)',
              }}>
                Talk to Our Team
              </button>
            </Link>
            <Link href="/pricing">
              <button style={{
                padding: '14px 32px', borderRadius: '12px',
                background: 'transparent',
                border: '1.5px solid rgba(255,255,255,0.2)',
                cursor: 'pointer',
                fontFamily: FONT, fontWeight: 700, fontSize: '15px', color: 'rgba(255,255,255,0.8)',
              }}>
                View Pricing
              </button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
