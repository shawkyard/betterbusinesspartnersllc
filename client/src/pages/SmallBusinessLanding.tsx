/**
 * Small Business Landing Page
 * Buyer Path 1: Small Business Website Buyer
 * Simple, direct, revenue-focused language
 */

import { Link } from 'wouter';
import { CheckCircle, ArrowRight, Phone } from 'lucide-react';

const PAIN_BULLETS = [
  'It speaks too generally — it does not talk to specific customers',
  'It misses important customer audiences who are ready to buy',
  'It does not have enough landing pages for each service or location',
  'It does not capture leads well — visitors leave without contacting you',
  'It does not explain your value clearly enough to close the sale',
  'It does not answer customer questions fast enough',
  'It does not keep improving after launch',
];

const OFFER_ITEMS = [
  { icon: '🔍', label: 'Free Website Scan', desc: 'We find what your website is missing and show you exactly where you are losing customers.' },
  { icon: '👥', label: 'Audience Discovery', desc: 'We identify the specific customer groups your website is not reaching right now.' },
  { icon: '📄', label: 'Revenue Pages', desc: 'We build dedicated pages for each customer type, service, or location — pages built to convert.' },
  { icon: '🤖', label: 'AI Chatbot', desc: 'An AI assistant that answers customer questions 24/7 and captures leads while you sleep.' },
  { icon: '📬', label: 'Lead Capture', desc: 'Forms, calls-to-action, and follow-up systems that turn visitors into inquiries.' },
  { icon: '✍️', label: 'Sales Copy', desc: 'Clear, persuasive writing that explains what you do and why customers should choose you.' },
  { icon: '🏷️', label: 'Service Pages', desc: 'A dedicated page for every service you offer — optimized for search and conversion.' },
  { icon: '📍', label: 'Local and Industry Pages', desc: 'Pages built for your city, region, or specific industry to attract the right buyers.' },
  { icon: '📈', label: 'Monthly Improvement Support', desc: 'We keep improving your website every month based on what is working and what is not.' },
];

const STATS = [
  { value: '3.4×', label: 'Average conversion lift after revenue pages are added' },
  { value: '286', label: 'Average leads missed per month by a typical small business website' },
  { value: '10+', label: 'Missed customer audiences found in the average free website scan' },
  { value: '20+', label: 'Hours per week saved when AI chatbot handles common questions' },
];

export default function SmallBusinessLanding() {
  return (
    <div style={{ background: '#080810', minHeight: '100vh' }}>
      <div style={{ paddingTop: '68px' }}>

        {/* ── HERO ─────────────────────────────────────────────────────────────── */}
        <section style={{ padding: '80px 24px 60px', background: 'linear-gradient(180deg, #0d0d1f 0%, #080810 100%)', position: 'relative', overflow: 'hidden' }}>
          <div style={{ position: 'absolute', top: '-80px', left: '50%', transform: 'translateX(-50%)', width: '700px', height: '400px', background: 'radial-gradient(ellipse, rgba(249,115,22,0.1) 0%, transparent 70%)', pointerEvents: 'none' }} />
          <div style={{ maxWidth: '1100px', margin: '0 auto', position: 'relative' }}>
            {/* Label pill */}
            <div style={{ marginBottom: '20px' }}>
              <span style={{ display: 'inline-block', background: 'rgba(249,115,22,0.12)', border: '1px solid rgba(249,115,22,0.3)', borderRadius: '100px', padding: '5px 16px', fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: '11px', color: '#F97316', letterSpacing: '0.1em', textTransform: 'uppercase' }}>
                For Small and Mid-Sized Businesses
              </span>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '60px', alignItems: 'center' }}>
              {/* Left */}
              <div>
                <h1 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 800, fontSize: 'clamp(32px, 4.5vw, 56px)', lineHeight: 1.1, letterSpacing: '-0.03em', color: 'white', margin: '0 0 20px' }}>
                  Your Website Should Be{' '}
                  <span style={{ background: 'linear-gradient(135deg, #F97316, #fb923c)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
                    Making You Money Every Day
                  </span>
                </h1>
                <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '17px', color: 'rgba(255,255,255,0.7)', lineHeight: 1.75, margin: '0 0 32px', maxWidth: '480px' }}>
                  We build AI-powered websites, revenue pages, chatbots, and lead systems that help small and mid-sized businesses attract better customers, explain their value, and turn more visitors into leads.
                </p>
                <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
                  <Link href="/scan">
                    <button style={{ padding: '14px 28px', borderRadius: '10px', background: 'linear-gradient(135deg, #F97316, #ea580c)', border: 'none', cursor: 'pointer', fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: '15px', color: 'white', boxShadow: '0 6px 20px rgba(249,115,22,0.4)', display: 'flex', alignItems: 'center', gap: '8px' }}>
                      Scan My Website Free <ArrowRight size={16} />
                    </button>
                  </Link>
                  <a href="tel:+18016248688" style={{ padding: '14px 24px', borderRadius: '10px', background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.15)', cursor: 'pointer', fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 600, fontSize: '15px', color: 'white', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <Phone size={15} /> 801-624-8688
                  </a>
                </div>
                {/* Trust chips */}
                <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap', marginTop: '24px' }}>
                  {['Free scan, no obligation', 'No tech knowledge needed', 'Results in 48 hours'].map(t => (
                    <span key={t} style={{ display: 'flex', alignItems: 'center', gap: '6px', fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '12px', color: 'rgba(255,255,255,0.55)' }}>
                      <CheckCircle size={13} color="#22C55E" /> {t}
                    </span>
                  ))}
                </div>
              </div>
              {/* Right: stat tiles */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px' }}>
                {STATS.map(s => (
                  <div key={s.label} style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '14px', padding: '22px 18px', textAlign: 'center' }}>
                    <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 800, fontSize: '36px', color: '#F97316', lineHeight: 1, marginBottom: '8px' }}>{s.value}</div>
                    <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '12px', color: 'rgba(255,255,255,0.55)', lineHeight: 1.5 }}>{s.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ── PAIN SECTION ─────────────────────────────────────────────────────── */}
        <section style={{ padding: '72px 24px', background: '#0d0d1f' }}>
          <div style={{ maxWidth: '900px', margin: '0 auto' }}>
            <div style={{ textAlign: 'center', marginBottom: '48px' }}>
              <h2 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 800, fontSize: 'clamp(24px, 3vw, 38px)', color: 'white', margin: '0 0 16px', letterSpacing: '-0.02em' }}>
                Your Website May Look Fine and Still Be{' '}
                <span style={{ color: '#F97316' }}>Losing Customers</span>
              </h2>
              <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '16px', color: 'rgba(255,255,255,0.6)', lineHeight: 1.7, maxWidth: '600px', margin: '0 auto' }}>
                Most small business websites have the same problem. They exist, but they do not work hard enough. Here is what we find in almost every free scan we run.
              </p>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '14px' }}>
              {PAIN_BULLETS.map((bullet, i) => (
                <div key={i} style={{ background: 'rgba(239,68,68,0.06)', border: '1px solid rgba(239,68,68,0.15)', borderRadius: '12px', padding: '18px 20px', display: 'flex', alignItems: 'flex-start', gap: '12px' }}>
                  <span style={{ color: '#EF4444', fontSize: '16px', marginTop: '1px', flexShrink: 0 }}>✕</span>
                  <span style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '14px', color: 'rgba(255,255,255,0.75)', lineHeight: 1.6 }}>{bullet}</span>
                </div>
              ))}
            </div>
            <div style={{ textAlign: 'center', marginTop: '40px' }}>
              <Link href="/scan">
                <button style={{ padding: '14px 32px', borderRadius: '10px', background: 'linear-gradient(135deg, #F97316, #ea580c)', border: 'none', cursor: 'pointer', fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: '15px', color: 'white', boxShadow: '0 6px 20px rgba(249,115,22,0.35)' }}>
                  Find Out What Your Website Is Missing — Free
                </button>
              </Link>
            </div>
          </div>
        </section>

        {/* ── OFFER SECTION ────────────────────────────────────────────────────── */}
        <section style={{ padding: '72px 24px', background: '#080810' }}>
          <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
            <div style={{ textAlign: 'center', marginBottom: '52px' }}>
              <h2 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 800, fontSize: 'clamp(24px, 3vw, 38px)', color: 'white', margin: '0 0 16px', letterSpacing: '-0.02em' }}>
                We Build the Website and the{' '}
                <span style={{ color: '#F97316' }}>Revenue System Around It</span>
              </h2>
              <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '16px', color: 'rgba(255,255,255,0.6)', lineHeight: 1.7, maxWidth: '600px', margin: '0 auto' }}>
                Every piece we build is designed to bring in more leads, explain your value more clearly, and turn more visitors into customers.
              </p>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '18px' }}>
              {OFFER_ITEMS.map((item) => (
                <div key={item.label} style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '14px', padding: '24px', transition: 'border-color 0.2s' }}>
                  <div style={{ fontSize: '28px', marginBottom: '12px' }}>{item.icon}</div>
                  <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: '15px', color: 'white', marginBottom: '8px' }}>{item.label}</div>
                  <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '13px', color: 'rgba(255,255,255,0.55)', lineHeight: 1.65 }}>{item.desc}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── FINAL CTA ────────────────────────────────────────────────────────── */}
        <section style={{ padding: '80px 24px', background: 'linear-gradient(135deg, #0d0d1f 0%, #111827 100%)', textAlign: 'center' }}>
          <div style={{ maxWidth: '700px', margin: '0 auto' }}>
            <h2 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 800, fontSize: 'clamp(26px, 3.5vw, 42px)', color: 'white', margin: '0 0 16px', letterSpacing: '-0.02em' }}>
              Start With a Free Website Scan
            </h2>
            <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '16px', color: 'rgba(255,255,255,0.65)', lineHeight: 1.75, margin: '0 0 36px' }}>
              We will show you exactly what your website is missing, which customers it is not reaching, and what we would build to fix it. No obligation. No tech knowledge required.
            </p>
            <div style={{ display: 'flex', gap: '14px', justifyContent: 'center', flexWrap: 'wrap' }}>
              <Link href="/scan">
                <button style={{ padding: '15px 34px', borderRadius: '10px', background: 'linear-gradient(135deg, #F97316, #ea580c)', border: 'none', cursor: 'pointer', fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: '16px', color: 'white', boxShadow: '0 6px 24px rgba(249,115,22,0.45)', display: 'flex', alignItems: 'center', gap: '8px' }}>
                  Scan My Website Free <ArrowRight size={16} />
                </button>
              </Link>
              <Link href="/ai-consulting">
                <button style={{ padding: '15px 28px', borderRadius: '10px', background: 'rgba(255,255,255,0.07)', border: '1px solid rgba(255,255,255,0.2)', cursor: 'pointer', fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 600, fontSize: '16px', color: 'white' }}>
                  Book a Free Consultation
                </button>
              </Link>
            </div>
            <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '13px', color: 'rgba(255,255,255,0.4)', marginTop: '20px' }}>
              No tech knowledge needed. No long contracts. Results in 48 hours.
            </p>
          </div>
        </section>

      </div>
    </div>
  );
}
