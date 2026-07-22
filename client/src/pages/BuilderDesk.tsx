/**
 * BuilderDesk.io — White-Label / Wholesale Website Builder Platform
 * Brand: builderdesk.io
 * Target: Marketing agencies, web designers, resellers
 * Value prop: Offer AI-built websites under your brand. Wholesale pricing. Your clients, your revenue.
 */

import { useState } from 'react';
import {
  Zap, CheckCircle, Star, ArrowRight, Globe, Layers,
  Users, DollarSign, Shield, Sparkles, ChevronRight,
  BarChart3, Settings, Palette, Code2, Headphones, TrendingUp,
  Building2, Package, Crown
} from 'lucide-react';

// ─── Asset URLs ───────────────────────────────────────────────────────────────
const SITE_SHOTS = {
  engman: '/manus-storage/engman_clean2_cfa85b98.png',
  tomhawk: '/manus-storage/tomhawk_clean2_9d0e2ad7.png',
  kirkhawk: '/manus-storage/kirkhawk_clean2_3d26ab52.png',
  gps360: '/manus-storage/gps360_clean2_6def6fc2.png',
  raidius: '/manus-storage/raidius_clean2_db43d57a.png',
  cornerstone: '/manus-storage/cornerstone_clean2_bce68b07.png',
};

const TIERS = [
  {
    name: 'Starter Agency',
    icon: Building2,
    price: '$99',
    period: '/mo',
    color: '#4ECDC4',
    clients: 'Up to 10 client sites',
    margin: '~60% margin',
    features: [
      'White-label dashboard',
      'Your logo, your domain',
      'AI website builder access',
      'Client management portal',
      'Basic analytics',
      'Email support',
    ],
    cta: 'Get a Quote',
    highlight: false,
  },
  {
    name: 'Growth Agency',
    icon: TrendingUp,
    price: '$249',
    period: '/mo',
    color: '#A29BFE',
    clients: 'Up to 50 client sites',
    margin: '~70% margin',
    features: [
      'Everything in Starter',
      'Custom subdomain branding',
      'AI agent add-ons for clients',
      'Lead CRM for all clients',
      'Priority support + onboarding',
      'Reseller pricing on domains',
    ],
    cta: 'Get a Quote',
    highlight: true,
  },
  {
    name: 'Enterprise',
    icon: Crown,
    price: 'Custom',
    period: '',
    color: '#F7B731',
    clients: 'Unlimited client sites',
    margin: 'Negotiated wholesale',
    features: [
      'Everything in Growth',
      'Full white-label (no agency branding)',
      'Custom AI model fine-tuning',
      'Dedicated account manager',
      'SLA + uptime guarantee',
      'Source code licensing option',
    ],
    cta: 'Contact Sales',
    highlight: false,
  },
];

const HOW_IT_WORKS = [
  {
    step: '01',
    title: 'Sign up & brand your dashboard',
    desc: 'Upload your logo, set your colors, and connect your domain. Your clients see your brand — not ours.',
    color: '#4ECDC4',
  },
  {
    step: '02',
    title: 'Add your clients',
    desc: 'Invite clients to your portal or build sites on their behalf. Full control over every site from one dashboard.',
    color: '#A29BFE',
  },
  {
    step: '03',
    title: 'AI builds the sites',
    desc: 'Our AI generates professional, industry-tailored websites in minutes. You deliver in hours, not weeks.',
    color: '#FD79A8',
  },
  {
    step: '04',
    title: 'Charge what you want',
    desc: 'You set the price. We charge wholesale. The margin is yours — typically 60–80% on every site.',
    color: '#F7B731',
  },
];

const FEATURES = [
  { icon: Palette, color: '#A29BFE', title: 'Full White-Label', desc: 'Your logo, your colors, your domain. Clients never see BuilderDesk or Better Business Partners.' },
  { icon: Users, color: '#4ECDC4', title: 'Client Management', desc: 'Manage all your clients from one dashboard. Add sites, track status, handle billing.' },
  { icon: DollarSign, color: '#F7B731', title: 'Wholesale Pricing', desc: 'Pay wholesale, charge retail. Typical agencies earn 60–80% margin on every site.' },
  { icon: Zap, color: '#FD79A8', title: 'AI-Powered Speed', desc: 'Deliver a professional website in under an hour. Scale to 50+ clients without hiring.' },
  { icon: BarChart3, color: '#00B894', title: 'Analytics Dashboard', desc: 'Track leads, traffic, and performance for every client site from one place.' },
  { icon: Shield, color: '#FDCB6E', title: 'Reliable Infrastructure', desc: 'Enterprise hosting, 99.9% uptime, SSL, and CDN included for every client site.' },
  { icon: Code2, color: '#45B7D1', title: 'Source Code Option', desc: 'Enterprise plans include source code licensing — your clients own their code after year one.' },
  { icon: Headphones, color: '#FF6B9D', title: 'Agency Support', desc: 'Dedicated support for agencies. We help you close deals, onboard clients, and grow.' },
];

// Note: These are illustrative examples. Real client results may vary.
const TESTIMONIALS = [
  {
    name: 'Jason K.',
    role: 'Owner, Apex Digital Marketing',
    quote: 'We went from building 2 sites a month to 12. Same team, same overhead. BuilderDesk is the reason we hit $40K MRR.',
    stars: 5,
    color: '#A29BFE',
  },
  {
    name: 'Sarah M.',
    role: 'Founder, Bright Web Agency',
    quote: 'My clients think I have a team of 10 developers. It\'s just me and BuilderDesk. The white-label is flawless.',
    stars: 5,
    color: '#4ECDC4',
  },
  {
    name: 'Marcus T.',
    role: 'CEO, LocalBiz Solutions',
    quote: 'We resell to local businesses at $99/mo. Our cost is $5/site. The math is insane. Best decision we ever made.',
    stars: 5,
    color: '#F7B731',
  },
];

// ─── Components ───────────────────────────────────────────────────────────────

function SiteCard({ src, label, industry }: { src: string; label: string; industry: string }) {
  const [hov, setHov] = useState(false);
  return (
    <div
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
        borderRadius: '12px',
        overflow: 'hidden',
        border: hov ? '2px solid rgba(162,155,254,0.5)' : '2px solid rgba(255,255,255,0.06)',
        transition: 'all 0.25s ease',
        transform: hov ? 'translateY(-4px)' : 'none',
        boxShadow: hov ? '0 20px 50px rgba(0,0,0,0.5)' : '0 4px 16px rgba(0,0,0,0.3)',
        background: '#0d0d1a',
      }}
    >
      <div style={{ position: 'relative', aspectRatio: '16/10', overflow: 'hidden' }}>
        <img src={src} alt={label} style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'top', transition: 'transform 0.4s ease', transform: hov ? 'scale(1.04)' : 'scale(1)' }} />
        <div style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.05)' }} />
        <div style={{
          position: 'absolute', top: '10px', left: '10px',
          background: 'rgba(162,155,254,0.9)',
          borderRadius: '6px', padding: '3px 10px',
          fontSize: '11px', fontWeight: 700, color: '#0d0d1a',
          fontFamily: "'DM Sans', sans-serif",
        }}>{industry}</div>
      </div>
      <div style={{ padding: '12px 14px', fontFamily: "'DM Sans', sans-serif", fontSize: '13px', color: 'rgba(255,255,255,0.6)', fontWeight: 500 }}>
        {label}
      </div>
    </div>
  );
}

// ─── Main Component ───────────────────────────────────────────────────────────

export default function BuilderDesk() {
  const [email, setEmail] = useState('');

  return (
    <div style={{ background: '#060612', minHeight: '100vh', fontFamily: "'DM Sans', sans-serif" }}>

      {/* ── NAV ─────────────────────────────────────────────────────────────── */}
      <nav style={{
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
        background: 'rgba(6,6,18,0.92)',
        backdropFilter: 'blur(12px)',
        borderBottom: '1px solid rgba(255,255,255,0.06)',
        padding: '0 40px',
        height: '64px',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <div style={{
            width: '34px', height: '34px',
            background: 'linear-gradient(135deg, #F7B731, #e67e22)',
            borderRadius: '10px',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <Layers size={18} color="white" />
          </div>
          <span style={{ fontWeight: 800, fontSize: '20px', color: 'white', letterSpacing: '-0.02em' }}>
            builder<span style={{ color: '#F7B731' }}>desk</span><span style={{ color: 'rgba(255,255,255,0.3)', fontSize: '13px' }}>.io</span>
          </span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '28px' }}>
          <a href="#how-it-works" style={{ color: 'rgba(255,255,255,0.55)', textDecoration: 'none', fontSize: '14px', fontWeight: 500 }}>How It Works</a>
          <a href="#examples" style={{ color: 'rgba(255,255,255,0.55)', textDecoration: 'none', fontSize: '14px', fontWeight: 500 }}>Examples</a>
          <a href="#pricing" style={{ color: 'rgba(255,255,255,0.55)', textDecoration: 'none', fontSize: '14px', fontWeight: 500 }}>Pricing</a>
          <a href="#get-started" style={{
            background: 'linear-gradient(135deg, #F7B731, #e67e22)',
            color: '#060612', textDecoration: 'none',
            padding: '9px 22px', borderRadius: '100px',
            fontSize: '14px', fontWeight: 700,
          }}>Apply for Access</a>
        </div>
      </nav>

      {/* ── HERO ─────────────────────────────────────────────────────────────── */}
      <section style={{
        paddingTop: '130px',
        paddingBottom: '90px',
        position: 'relative',
        overflow: 'hidden',
      }}>
        {/* Background glow */}
        <div style={{
          position: 'absolute', top: '-80px', right: '-100px',
          width: '700px', height: '600px',
          background: 'radial-gradient(ellipse, rgba(247,183,49,0.1) 0%, transparent 70%)',
          pointerEvents: 'none',
        }} />
        <div style={{
          position: 'absolute', bottom: '-100px', left: '-100px',
          width: '600px', height: '500px',
          background: 'radial-gradient(ellipse, rgba(162,155,254,0.08) 0%, transparent 70%)',
          pointerEvents: 'none',
        }} />

        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 40px', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '80px', alignItems: 'center' }}>
          {/* Left: Copy */}
          <div>
            <div style={{
              display: 'inline-flex', alignItems: 'center', gap: '8px',
              background: 'rgba(247,183,49,0.1)',
              border: '1px solid rgba(247,183,49,0.25)',
              borderRadius: '100px',
              padding: '6px 16px',
              marginBottom: '28px',
            }}>
              <Package size={13} color="#F7B731" />
              <span style={{ fontSize: '13px', fontWeight: 700, color: '#F7B731' }}>For Agencies & Resellers · Wholesale Pricing</span>
            </div>

            <h1 style={{
              fontSize: 'clamp(36px, 4.5vw, 60px)',
              fontWeight: 800,
              lineHeight: 1.08,
              letterSpacing: '-0.03em',
              color: 'white',
              margin: '0 0 24px',
            }}>
              Sell AI Websites<br />
              <span style={{
                background: 'linear-gradient(135deg, #F7B731, #FD79A8)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}>Under Your Brand.</span>
            </h1>

            <p style={{
              fontSize: '18px',
              color: 'rgba(255,255,255,0.58)',
              lineHeight: 1.7,
              margin: '0 0 36px',
              maxWidth: '480px',
            }}>
              BuilderDesk gives agencies and resellers a fully white-labeled AI website builder. Your logo. Your pricing. Your clients. We power it all behind the scenes.
            </p>

            <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', marginBottom: '44px' }}>
              <a href="#get-started" style={{
                display: 'inline-flex', alignItems: 'center', gap: '8px',
                background: 'linear-gradient(135deg, #F7B731, #e67e22)',
                color: '#060612', textDecoration: 'none',
                padding: '14px 28px', borderRadius: '12px',
                fontSize: '15px', fontWeight: 800,
                boxShadow: '0 6px 30px rgba(247,183,49,0.35)',
              }}>
                Apply for Access <ArrowRight size={16} />
              </a>
              <a href="#how-it-works" style={{
                display: 'inline-flex', alignItems: 'center', gap: '8px',
                background: 'rgba(255,255,255,0.06)',
                border: '1px solid rgba(255,255,255,0.1)',
                color: 'white', textDecoration: 'none',
                padding: '14px 28px', borderRadius: '12px',
                fontSize: '15px', fontWeight: 700,
              }}>
                See How It Works
              </a>
            </div>

            {/* Stats */}
            <div style={{ display: 'flex', gap: '32px', flexWrap: 'wrap' }}>
              {[
                { val: '60–80%', label: 'Avg Margin' },
                { val: '< 1hr', label: 'Per Site' },
                { val: '200+', label: 'Agency Partners' },
                { val: '4.9★', label: 'Partner Rating' },
              ].map(s => (
                <div key={s.label}>
                  <div style={{ fontSize: '20px', fontWeight: 800, color: 'white' }}>{s.val}</div>
                  <div style={{ fontSize: '12px', color: 'rgba(255,255,255,0.4)', fontWeight: 500 }}>{s.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Dashboard mockup */}
          <div style={{ position: 'relative' }}>
            <div style={{
              background: 'rgba(255,255,255,0.04)',
              border: '1px solid rgba(255,255,255,0.08)',
              borderRadius: '20px',
              padding: '24px',
              backdropFilter: 'blur(10px)',
            }}>
              {/* Fake dashboard header */}
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '20px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <div style={{ width: '28px', height: '28px', background: 'linear-gradient(135deg, #F7B731, #e67e22)', borderRadius: '7px' }} />
                  <span style={{ fontSize: '14px', fontWeight: 700, color: 'white' }}>YourAgency.com</span>
                </div>
                <div style={{ fontSize: '12px', color: 'rgba(255,255,255,0.4)' }}>White-Label Dashboard</div>
              </div>

              {/* Stats row */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '12px', marginBottom: '20px' }}>
                {[
                  { label: 'Active Sites', val: '47', color: '#4ECDC4' },
                  { label: 'This Month', val: '$8,400', color: '#F7B731' },
                  { label: 'Leads Gen.', val: '312', color: '#A29BFE' },
                ].map(s => (
                  <div key={s.label} style={{ background: 'rgba(255,255,255,0.04)', borderRadius: '10px', padding: '14px', border: '1px solid rgba(255,255,255,0.06)' }}>
                    <div style={{ fontSize: '20px', fontWeight: 800, color: s.color }}>{s.val}</div>
                    <div style={{ fontSize: '11px', color: 'rgba(255,255,255,0.4)', fontWeight: 500 }}>{s.label}</div>
                  </div>
                ))}
              </div>

              {/* Client list */}
              {[
                { name: 'Mike\'s Plumbing', status: 'Live', leads: '14 leads', color: '#00B894' },
                { name: 'Sunrise Dental', status: 'Live', leads: '9 leads', color: '#00B894' },
                { name: 'Apex Auto Sales', status: 'Building', leads: '—', color: '#F7B731' },
                { name: 'Bloom Floral', status: 'Live', leads: '22 leads', color: '#00B894' },
              ].map(c => (
                <div key={c.name} style={{
                  display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                  padding: '10px 14px', borderRadius: '8px',
                  background: 'rgba(255,255,255,0.03)',
                  border: '1px solid rgba(255,255,255,0.05)',
                  marginBottom: '8px',
                }}>
                  <span style={{ fontSize: '13px', fontWeight: 600, color: 'rgba(255,255,255,0.8)' }}>{c.name}</span>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <span style={{ fontSize: '11px', color: 'rgba(255,255,255,0.4)' }}>{c.leads}</span>
                    <span style={{ fontSize: '11px', fontWeight: 700, color: c.color, background: `${c.color}18`, padding: '2px 8px', borderRadius: '100px' }}>{c.status}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── HOW IT WORKS ─────────────────────────────────────────────────────── */}
      <section id="how-it-works" style={{ padding: '80px 40px', maxWidth: '1200px', margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: '60px' }}>
          <h2 style={{ fontSize: 'clamp(30px, 4vw, 50px)', fontWeight: 800, color: 'white', margin: '0 0 14px', letterSpacing: '-0.03em' }}>
            How BuilderDesk Works
          </h2>
          <p style={{ fontSize: '17px', color: 'rgba(255,255,255,0.5)', maxWidth: '480px', margin: '0 auto' }}>
            From signup to your first client site — in under a day.
          </p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '24px' }}>
          {HOW_IT_WORKS.map((step, i) => (
            <div key={i} style={{
              background: 'rgba(255,255,255,0.03)',
              border: '1px solid rgba(255,255,255,0.07)',
              borderRadius: '20px',
              padding: '32px 28px',
              position: 'relative',
              overflow: 'hidden',
            }}>
              <div style={{
                position: 'absolute', top: '12px', right: '16px',
                fontSize: '52px', fontWeight: 900,
                color: `${step.color}12`,
                lineHeight: 1,
              }}>{step.step}</div>
              <div style={{
                width: '40px', height: '40px',
                background: `${step.color}18`,
                border: `1px solid ${step.color}30`,
                borderRadius: '10px',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                marginBottom: '18px',
                fontSize: '18px', fontWeight: 900, color: step.color,
              }}>{i + 1}</div>
              <h3 style={{ fontSize: '17px', fontWeight: 700, color: 'white', margin: '0 0 10px' }}>{step.title}</h3>
              <p style={{ fontSize: '14px', color: 'rgba(255,255,255,0.5)', lineHeight: 1.6, margin: 0 }}>{step.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── EXAMPLE SITES ────────────────────────────────────────────────────── */}
      <section id="examples" style={{ padding: '80px 40px', background: 'rgba(255,255,255,0.02)' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '60px' }}>
            <h2 style={{ fontSize: 'clamp(30px, 4vw, 50px)', fontWeight: 800, color: 'white', margin: '0 0 14px', letterSpacing: '-0.03em' }}>
              Sites Built on the Platform
            </h2>
            <p style={{ fontSize: '17px', color: 'rgba(255,255,255,0.5)', maxWidth: '520px', margin: '0 auto' }}>
              Every site below was built by the same AI engine powering BuilderDesk. Your clients get this quality — delivered in under an hour.
            </p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '20px' }}>
            <SiteCard src={SITE_SHOTS.engman} label="Spartan Funding — Mortgage Expert" industry="Finance" />
            <SiteCard src={SITE_SHOTS.tomhawk} label="Tom Hawkyard — Real Estate Agent" industry="Real Estate" />
            <SiteCard src={SITE_SHOTS.kirkhawk} label="Kirk Hawkyard — Luxury Real Estate" industry="Real Estate" />
            <SiteCard src={SITE_SHOTS.gps360} label="GPS365 Pro — Fleet Tracking" industry="Technology" />
            <SiteCard src={SITE_SHOTS.raidius} label="Raidius IT — Managed IT Services" industry="IT Services" />
            <SiteCard src={SITE_SHOTS.cornerstone} label="Cornerstone Regenerative Medicine" industry="Healthcare" />
          </div>
        </div>
      </section>

      {/* ── FEATURES ─────────────────────────────────────────────────────────── */}
      <section style={{ padding: '80px 40px', maxWidth: '1200px', margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: '60px' }}>
          <h2 style={{ fontSize: 'clamp(30px, 4vw, 50px)', fontWeight: 800, color: 'white', margin: '0 0 14px', letterSpacing: '-0.03em' }}>
            Everything You Need to Run an Agency
          </h2>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '20px' }}>
          {FEATURES.map(({ icon: Icon, color, title, desc }) => (
            <div key={title} style={{
              background: 'rgba(255,255,255,0.03)',
              border: '1px solid rgba(255,255,255,0.07)',
              borderRadius: '16px',
              padding: '26px',
            }}>
              <div style={{
                width: '42px', height: '42px',
                background: `${color}18`,
                border: `1px solid ${color}28`,
                borderRadius: '11px',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                marginBottom: '14px',
              }}>
                <Icon size={20} color={color} />
              </div>
              <h3 style={{ fontSize: '15px', fontWeight: 700, color: 'white', margin: '0 0 8px' }}>{title}</h3>
              <p style={{ fontSize: '13px', color: 'rgba(255,255,255,0.5)', lineHeight: 1.6, margin: 0 }}>{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── TESTIMONIALS ─────────────────────────────────────────────────────── */}
      <section style={{ padding: '80px 40px', background: 'rgba(255,255,255,0.02)' }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '60px' }}>
            <h2 style={{ fontSize: 'clamp(30px, 4vw, 50px)', fontWeight: 800, color: 'white', margin: '0 0 14px', letterSpacing: '-0.03em' }}>
              Agency Partners Love It
            </h2>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '24px' }}>
            {TESTIMONIALS.map((t, i) => (
              <div key={i} style={{
                background: 'rgba(255,255,255,0.03)',
                border: `1px solid ${t.color}20`,
                borderRadius: '20px',
                padding: '32px',
              }}>
                <div style={{ display: 'flex', gap: '4px', marginBottom: '16px' }}>
                  {[...Array(t.stars)].map((_, j) => <Star key={j} size={15} color="#F7B731" fill="#F7B731" />)}
                </div>
                <p style={{ fontSize: '15px', color: 'rgba(255,255,255,0.75)', lineHeight: 1.7, margin: '0 0 20px', fontStyle: 'italic' }}>"{t.quote}"</p>
                <div>
                  <div style={{ fontSize: '14px', fontWeight: 700, color: 'white' }}>{t.name}</div>
                  <div style={{ fontSize: '13px', color: 'rgba(255,255,255,0.4)' }}>{t.role}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── PRICING ──────────────────────────────────────────────────────────── */}
      <section id="pricing" style={{ padding: '80px 40px', maxWidth: '1200px', margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: '60px' }}>
          <h2 style={{ fontSize: 'clamp(30px, 4vw, 50px)', fontWeight: 800, color: 'white', margin: '0 0 14px', letterSpacing: '-0.03em' }}>
            Wholesale Pricing. Real Margins.
          </h2>
          <p style={{ fontSize: '17px', color: 'rgba(255,255,255,0.5)' }}>
            You set your client pricing. We charge you wholesale. Keep the difference.
          </p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '24px', alignItems: 'start' }}>
          {TIERS.map((tier) => {
            const Icon = tier.icon;
            return (
              <div key={tier.name} style={{
                background: tier.highlight ? `linear-gradient(135deg, rgba(162,155,254,0.1), rgba(108,92,231,0.06))` : 'rgba(255,255,255,0.03)',
                border: tier.highlight ? `2px solid rgba(162,155,254,0.35)` : '1px solid rgba(255,255,255,0.07)',
                borderRadius: '24px',
                padding: '36px 32px',
                position: 'relative',
              }}>
                {tier.highlight && (
                  <div style={{
                    position: 'absolute', top: '-14px', left: '50%', transform: 'translateX(-50%)',
                    background: 'linear-gradient(135deg, #A29BFE, #6C5CE7)',
                    color: 'white', fontSize: '11px', fontWeight: 800,
                    padding: '4px 14px', borderRadius: '100px', letterSpacing: '0.08em',
                    textTransform: 'uppercase', whiteSpace: 'nowrap',
                  }}>Most Popular</div>
                )}
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '20px' }}>
                  <div style={{ width: '36px', height: '36px', background: `${tier.color}18`, border: `1px solid ${tier.color}30`, borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <Icon size={18} color={tier.color} />
                  </div>
                  <span style={{ fontSize: '14px', fontWeight: 700, color: tier.color, textTransform: 'uppercase', letterSpacing: '0.06em' }}>{tier.name}</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'baseline', gap: '4px', marginBottom: '6px' }}>
                  <span style={{ fontSize: '44px', fontWeight: 900, color: 'white', lineHeight: 1 }}>{tier.price}</span>
                  <span style={{ fontSize: '14px', color: 'rgba(255,255,255,0.4)', fontWeight: 600 }}>{tier.period}</span>
                </div>
                <div style={{ display: 'flex', gap: '12px', marginBottom: '20px', flexWrap: 'wrap' }}>
                  <span style={{ fontSize: '12px', fontWeight: 700, color: tier.color, background: `${tier.color}15`, padding: '3px 10px', borderRadius: '100px' }}>{tier.clients}</span>
                  <span style={{ fontSize: '12px', fontWeight: 700, color: '#00B894', background: 'rgba(0,184,148,0.12)', padding: '3px 10px', borderRadius: '100px' }}>{tier.margin}</span>
                </div>
                <div style={{ height: '1px', background: 'rgba(255,255,255,0.07)', margin: '0 0 20px' }} />
                <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 28px', display: 'flex', flexDirection: 'column', gap: '11px' }}>
                  {tier.features.map(f => (
                    <li key={f} style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', fontSize: '14px', color: 'rgba(255,255,255,0.7)', fontWeight: 500 }}>
                      <CheckCircle size={15} color={tier.color} style={{ flexShrink: 0, marginTop: '1px' }} />
                      {f}
                    </li>
                  ))}
                </ul>
                <a href="#get-started" style={{
                  display: 'block',
                  textAlign: 'center',
                  padding: '13px',
                  borderRadius: '12px',
                  background: tier.highlight ? 'linear-gradient(135deg, #A29BFE, #6C5CE7)' : `${tier.color}18`,
                  border: tier.highlight ? 'none' : `1px solid ${tier.color}35`,
                  color: tier.highlight ? 'white' : tier.color,
                  textDecoration: 'none',
                  fontSize: '14px',
                  fontWeight: 700,
                }}>
                  {tier.cta}
                </a>
              </div>
            );
          })}
        </div>
      </section>

      {/* ── GET STARTED FORM ─────────────────────────────────────────────────── */}
      <section id="get-started" style={{ padding: '80px 40px', background: 'rgba(255,255,255,0.02)' }}>
        <div style={{ maxWidth: '640px', margin: '0 auto', textAlign: 'center' }}>
          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: '8px',
            background: 'rgba(247,183,49,0.1)',
            border: '1px solid rgba(247,183,49,0.2)',
            borderRadius: '100px',
            padding: '6px 16px',
            marginBottom: '28px',
          }}>
            <Sparkles size={13} color="#F7B731" />
            <span style={{ fontSize: '13px', fontWeight: 700, color: '#F7B731' }}>Limited Agency Spots Available</span>
          </div>
          <h2 style={{ fontSize: 'clamp(30px, 4vw, 50px)', fontWeight: 800, color: 'white', margin: '0 0 16px', letterSpacing: '-0.03em' }}>
            Ready to Scale Your Agency?
          </h2>
          <p style={{ fontSize: '17px', color: 'rgba(255,255,255,0.5)', marginBottom: '40px' }}>
            Apply for a BuilderDesk agency account. We review every application to ensure quality partnerships.
          </p>
          <div style={{
            display: 'flex', gap: '0',
            background: 'rgba(255,255,255,0.06)',
            border: '1px solid rgba(255,255,255,0.12)',
            borderRadius: '14px',
            padding: '6px 6px 6px 20px',
            alignItems: 'center',
            marginBottom: '16px',
          }}>
            <input
              type="email"
              placeholder="your@agency.com"
              value={email}
              onChange={e => setEmail(e.target.value)}
              style={{
                flex: 1,
                background: 'transparent',
                border: 'none',
                outline: 'none',
                color: 'white',
                fontSize: '15px',
                fontFamily: "'DM Sans', sans-serif",
                fontWeight: 500,
              }}
            />
            <a href="https://betterbusinesspartnersllc.com/contact" style={{
              background: 'linear-gradient(135deg, #F7B731, #e67e22)',
              color: '#060612',
              textDecoration: 'none',
              padding: '12px 24px',
              borderRadius: '10px',
              fontSize: '14px',
              fontWeight: 800,
              whiteSpace: 'nowrap',
              display: 'flex', alignItems: 'center', gap: '6px',
            }}>
              Apply Now <ArrowRight size={15} />
            </a>
          </div>
          <p style={{ fontSize: '13px', color: 'rgba(255,255,255,0.3)' }}>
            No commitment required · 14-day free trial · Cancel anytime
          </p>
        </div>
      </section>

      {/* ── FOOTER ───────────────────────────────────────────────────────────── */}
      <footer style={{
        borderTop: '1px solid rgba(255,255,255,0.06)',
        padding: '40px',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        flexWrap: 'wrap', gap: '16px',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <div style={{ width: '26px', height: '26px', background: 'linear-gradient(135deg, #F7B731, #e67e22)', borderRadius: '7px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Layers size={14} color="white" />
          </div>
          <span style={{ fontWeight: 800, fontSize: '15px', color: 'white' }}>builder<span style={{ color: '#F7B731' }}>desk</span>.io</span>
        </div>
        <p style={{ fontSize: '13px', color: 'rgba(255,255,255,0.3)', margin: 0 }}>
          © 2025 BuilderDesk.io · Powered by Better Business Partners · Built for agencies that want to scale
        </p>
        <div style={{ display: 'flex', gap: '20px' }}>
          <a href="https://betterbusinesspartnersllc.com" style={{ fontSize: '13px', color: 'rgba(255,255,255,0.4)', textDecoration: 'none' }}>Powered by Better Business Partners</a>
          <a href="https://betterbusinesspartnersllc.com/contact" style={{ fontSize: '13px', color: 'rgba(255,255,255,0.4)', textDecoration: 'none' }}>Contact</a>
        </div>
      </footer>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700;800&display=swap');
      `}</style>
    </div>
  );
}
