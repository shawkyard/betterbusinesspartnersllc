/**
 * SiteUp.ai — Consumer Self-Serve Website Builder
 * Brand: siteup.ai
 * Target: Small businesses (pet groomers, auto lots, plumbers, restaurants, etc.)
 * Value prop: Your website, live in 5 minutes. Free to start.
 */

import { useState } from 'react';
import { Link } from 'wouter';
import {
  Zap, CheckCircle, Star, ArrowRight, Play, Globe, Clock,
  Smartphone, Search, MessageSquare, ChevronRight, Sparkles,
  Building2, Scissors, Car, Wrench, Utensils, Heart, ShoppingBag, Dumbbell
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

const INDUSTRIES = [
  { icon: Scissors, label: 'Pet Groomer', color: '#FF6B9D' },
  { icon: Car, label: 'Auto Dealer', color: '#4ECDC4' },
  { icon: Wrench, label: 'Plumber', color: '#45B7D1' },
  { icon: Utensils, label: 'Restaurant', color: '#F7B731' },
  { icon: Heart, label: 'Medical Spa', color: '#A29BFE' },
  { icon: ShoppingBag, label: 'Boutique', color: '#FD79A8' },
  { icon: Dumbbell, label: 'Gym / Fitness', color: '#00B894' },
  { icon: Building2, label: 'Real Estate', color: '#FDCB6E' },
];

const STEPS = [
  { num: '01', title: 'Tell us about your business', desc: 'Answer 10 simple questions — your name, services, location, and vibe. No tech skills needed.' },
  { num: '02', title: 'AI writes your website', desc: 'Our AI generates your headline, services section, about page, and lead form — all tailored to your industry.' },
  { num: '03', title: 'Pick your subdomain', desc: 'Choose yourname.siteup.ai or bring your own domain. You\'re live in under 5 minutes.' },
  { num: '04', title: 'Leads start coming in', desc: 'Your site includes a contact form, click-to-call, and Google-ready SEO from day one.' },
];

const TESTIMONIALS = [
  { name: 'Maria G.', biz: 'Paws & Clippers Pet Grooming', quote: 'I had zero website. Now I have a beautiful one and I got 3 new clients the first week. Took me 4 minutes to build.', stars: 5 },
  { name: 'Dave R.', biz: 'Riverside Auto Sales', quote: 'My old website cost me $3,000 and looked worse than this. SiteUp built mine for free and it actually gets me calls.', stars: 5 },
  { name: 'Tanya M.', biz: 'Bloom Floral Studio', quote: 'I was embarrassed to send people to my old Facebook page. Now I send them to my real website. Night and day difference.', stars: 5 },
];

const PRICING = [
  {
    name: 'Free',
    price: '$0',
    period: 'forever',
    color: '#4ECDC4',
    features: [
      'AI-generated website',
      'yourname.siteup.ai subdomain',
      'Mobile-ready design',
      'Contact form + click-to-call',
      'Basic SEO',
      '30-day free trial of Pro',
    ],
    cta: 'Get Started',
    highlight: false,
  },
  {
    name: 'Pro',
    price: '$5',
    period: '/mo billed annually',
    color: '#A29BFE',
    features: [
      'Everything in Free',
      'Custom domain (yourname.com)',
      'Remove SiteUp branding',
      'AI chat agent on your site',
      'Google Analytics built in',
      'Priority support',
    ],
    cta: 'Get a Quote',
    highlight: true,
  },
  {
    name: 'Business',
    price: '$15',
    period: '/mo billed annually',
    color: '#F7B731',
    features: [
      'Everything in Pro',
      'Multiple pages',
      'Online booking / scheduling',
      'AI phone agent add-on',
      'Lead CRM dashboard',
      'White-glove setup call',
    ],
    cta: 'Get Started',
    highlight: false,
  },
];

// ─── Components ───────────────────────────────────────────────────────────────

function SiteCard({ src, label, url }: { src: string; label: string; url: string }) {
  const [hov, setHov] = useState(false);
  return (
    <div
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
        borderRadius: '16px',
        overflow: 'hidden',
        border: hov ? '2px solid rgba(162,155,254,0.7)' : '2px solid rgba(255,255,255,0.08)',
        transition: 'all 0.25s ease',
        transform: hov ? 'translateY(-6px) scale(1.01)' : 'none',
        boxShadow: hov ? '0 24px 60px rgba(0,0,0,0.5)' : '0 4px 20px rgba(0,0,0,0.3)',
        background: '#0d0d1a',
        cursor: 'pointer',
      }}
    >
      <div style={{ position: 'relative', aspectRatio: '16/10', overflow: 'hidden' }}>
        <img src={src} alt={label} style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'top', transition: 'transform 0.4s ease', transform: hov ? 'scale(1.04)' : 'scale(1)' }} />
        <div style={{ position: 'absolute', inset: 0, background: hov ? 'rgba(0,0,0,0.15)' : 'rgba(0,0,0,0.05)' }} />
        {hov && (
          <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <div style={{ background: 'rgba(162,155,254,0.9)', borderRadius: '100px', padding: '8px 20px', display: 'flex', alignItems: 'center', gap: '6px', fontFamily: "'Nunito', sans-serif", fontWeight: 700, fontSize: '13px', color: '#0d0d1a' }}>
              <Globe size={14} /> View Live Site
            </div>
          </div>
        )}
      </div>
      <div style={{ padding: '12px 16px', fontFamily: "'Nunito', sans-serif", fontSize: '13px', color: 'rgba(255,255,255,0.6)', fontWeight: 600 }}>
        {label} · <span style={{ color: 'rgba(162,155,254,0.8)' }}>{url}</span>
      </div>
    </div>
  );
}

// ─── Main Component ───────────────────────────────────────────────────────────

export default function SiteUp() {
  const [bizName, setBizName] = useState('');

  return (
    <div style={{ background: '#07070f', minHeight: '100vh', fontFamily: "'Nunito', sans-serif" }}>

      {/* ── NAV ─────────────────────────────────────────────────────────────── */}
      <nav style={{
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
        background: 'rgba(7,7,15,0.92)',
        backdropFilter: 'blur(12px)',
        borderBottom: '1px solid rgba(255,255,255,0.06)',
        padding: '0 32px',
        height: '64px',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <div style={{
            width: '32px', height: '32px',
            background: 'linear-gradient(135deg, #A29BFE, #6C5CE7)',
            borderRadius: '8px',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <Zap size={18} color="white" fill="white" />
          </div>
          <span style={{ fontWeight: 900, fontSize: '22px', color: 'white', letterSpacing: '-0.03em' }}>
            site<span style={{ color: '#A29BFE' }}>up</span><span style={{ color: 'rgba(255,255,255,0.3)', fontSize: '14px' }}>.ai</span>
          </span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '24px' }}>
          <a href="#how-it-works" style={{ color: 'rgba(255,255,255,0.6)', textDecoration: 'none', fontSize: '14px', fontWeight: 600 }}>How It Works</a>
          <a href="#examples" style={{ color: 'rgba(255,255,255,0.6)', textDecoration: 'none', fontSize: '14px', fontWeight: 600 }}>Examples</a>
          <a href="#pricing" style={{ color: 'rgba(255,255,255,0.6)', textDecoration: 'none', fontSize: '14px', fontWeight: 600 }}>Pricing</a>
          <a href="#build" style={{
            background: 'linear-gradient(135deg, #A29BFE, #6C5CE7)',
            color: 'white', textDecoration: 'none',
            padding: '8px 20px', borderRadius: '100px',
            fontSize: '14px', fontWeight: 700,
          }}>Get Started →</a>
        </div>
      </nav>

      {/* ── HERO ─────────────────────────────────────────────────────────────── */}
      <section style={{
        paddingTop: '120px',
        paddingBottom: '80px',
        textAlign: 'center',
        position: 'relative',
        overflow: 'hidden',
      }}>
        {/* Background glow */}
        <div style={{
          position: 'absolute', top: '-60px', left: '50%', transform: 'translateX(-50%)',
          width: '900px', height: '500px',
          background: 'radial-gradient(ellipse, rgba(162,155,254,0.15) 0%, transparent 70%)',
          pointerEvents: 'none',
        }} />

        <div style={{ maxWidth: '860px', margin: '0 auto', padding: '0 24px', position: 'relative' }}>
          {/* Badge */}
          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: '8px',
            background: 'rgba(162,155,254,0.1)',
            border: '1px solid rgba(162,155,254,0.25)',
            borderRadius: '100px',
            padding: '6px 16px',
            marginBottom: '28px',
          }}>
            <span style={{ width: '7px', height: '7px', background: '#00B894', borderRadius: '50%', animation: 'pulse 2s infinite' }} />
            <span style={{ fontSize: '13px', fontWeight: 700, color: '#A29BFE' }}>Free to start · No credit card · Live in 5 minutes</span>
          </div>

          <h1 style={{
            fontSize: 'clamp(40px, 7vw, 76px)',
            fontWeight: 900,
            lineHeight: 1.05,
            letterSpacing: '-0.04em',
            color: 'white',
            margin: '0 0 24px',
          }}>
            Your Business Website.<br />
            <span style={{
              background: 'linear-gradient(135deg, #A29BFE, #FD79A8, #FDCB6E)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}>Live in 5 Minutes.</span>
          </h1>

          <p style={{
            fontSize: '20px',
            color: 'rgba(255,255,255,0.6)',
            lineHeight: 1.7,
            margin: '0 auto 40px',
            maxWidth: '560px',
          }}>
            Answer 10 questions. AI builds your site. You get a real, professional website on your own subdomain — completely free.
          </p>

          {/* Build input */}
          <div id="build" style={{
            display: 'flex',
            gap: '0',
            maxWidth: '520px',
            margin: '0 auto 20px',
            background: 'rgba(255,255,255,0.06)',
            border: '1px solid rgba(255,255,255,0.12)',
            borderRadius: '16px',
            padding: '6px 6px 6px 20px',
            alignItems: 'center',
          }}>
            <input
              type="text"
              placeholder="Mike's Plumbing"
              value={bizName}
              onChange={e => setBizName(e.target.value)}
              style={{
                flex: 1,
                background: 'transparent',
                border: 'none',
                outline: 'none',
                color: 'white',
                fontSize: '16px',
                fontFamily: "'Nunito', sans-serif",
                fontWeight: 600,
              }}
            />
            <a href="https://betterbusinesspartnersllc.com/build" style={{
              background: 'linear-gradient(135deg, #A29BFE, #6C5CE7)',
              color: 'white',
              textDecoration: 'none',
              padding: '12px 24px',
              borderRadius: '12px',
              fontSize: '15px',
              fontWeight: 800,
              whiteSpace: 'nowrap',
              display: 'flex', alignItems: 'center', gap: '6px',
            }}>
              Build My Site <ArrowRight size={16} />
            </a>
          </div>
          <p style={{ fontSize: '13px', color: 'rgba(255,255,255,0.35)', margin: 0 }}>
            No credit card · No setup fees · yourname.siteup.ai subdomain included
          </p>

          {/* Social proof */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '24px', marginTop: '48px', flexWrap: 'wrap' }}>
            {[
              { val: '2,400+', label: 'Sites Built' },
              { val: '4.9★', label: 'Average Rating' },
              { val: '< 5 min', label: 'Avg Build Time' },
              { val: 'Free', label: 'To Start' },
            ].map(s => (
              <div key={s.label} style={{ textAlign: 'center' }}>
                <div style={{ fontSize: '22px', fontWeight: 900, color: 'white' }}>{s.val}</div>
                <div style={{ fontSize: '12px', color: 'rgba(255,255,255,0.4)', fontWeight: 600 }}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── INDUSTRY TICKER ──────────────────────────────────────────────────── */}
      <section style={{ padding: '0 0 60px', overflow: 'hidden' }}>
        <p style={{ textAlign: 'center', fontSize: '13px', fontWeight: 700, color: 'rgba(255,255,255,0.35)', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '20px' }}>
          Works for every type of local business
        </p>
        <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', justifyContent: 'center', padding: '0 24px' }}>
          {INDUSTRIES.map(({ icon: Icon, label, color }) => (
            <div key={label} style={{
              display: 'flex', alignItems: 'center', gap: '8px',
              background: 'rgba(255,255,255,0.04)',
              border: `1px solid ${color}30`,
              borderRadius: '100px',
              padding: '8px 16px',
            }}>
              <Icon size={16} color={color} />
              <span style={{ fontSize: '14px', fontWeight: 700, color: 'rgba(255,255,255,0.7)' }}>{label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* ── HOW IT WORKS ─────────────────────────────────────────────────────── */}
      <section id="how-it-works" style={{ padding: '80px 24px', maxWidth: '1100px', margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: '60px' }}>
          <h2 style={{ fontSize: 'clamp(32px, 5vw, 52px)', fontWeight: 900, color: 'white', margin: '0 0 16px', letterSpacing: '-0.03em' }}>
            From Zero to Live in <span style={{ color: '#A29BFE' }}>4 Steps</span>
          </h2>
          <p style={{ fontSize: '18px', color: 'rgba(255,255,255,0.5)', maxWidth: '480px', margin: '0 auto' }}>
            No designers. No developers. No waiting. Just answers and a live website.
          </p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '24px' }}>
          {STEPS.map((step, i) => (
            <div key={i} style={{
              background: 'rgba(255,255,255,0.03)',
              border: '1px solid rgba(255,255,255,0.07)',
              borderRadius: '20px',
              padding: '32px 28px',
              position: 'relative',
              overflow: 'hidden',
            }}>
              <div style={{
                position: 'absolute', top: '16px', right: '20px',
                fontSize: '48px', fontWeight: 900, color: 'rgba(162,155,254,0.08)',
                lineHeight: 1,
              }}>{step.num}</div>
              <div style={{
                width: '44px', height: '44px',
                background: 'linear-gradient(135deg, rgba(162,155,254,0.2), rgba(108,92,231,0.2))',
                border: '1px solid rgba(162,155,254,0.3)',
                borderRadius: '12px',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                marginBottom: '20px',
              }}>
                <span style={{ fontSize: '20px', fontWeight: 900, color: '#A29BFE' }}>{i + 1}</span>
              </div>
              <h3 style={{ fontSize: '18px', fontWeight: 800, color: 'white', margin: '0 0 10px' }}>{step.title}</h3>
              <p style={{ fontSize: '14px', color: 'rgba(255,255,255,0.5)', lineHeight: 1.6, margin: 0 }}>{step.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── EXAMPLE SITES ────────────────────────────────────────────────────── */}
      <section id="examples" style={{ padding: '80px 24px', maxWidth: '1200px', margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: '60px' }}>
          <h2 style={{ fontSize: 'clamp(32px, 5vw, 52px)', fontWeight: 900, color: 'white', margin: '0 0 16px', letterSpacing: '-0.03em' }}>
            Real Sites. Real Businesses.
          </h2>
          <p style={{ fontSize: '18px', color: 'rgba(255,255,255,0.5)', maxWidth: '520px', margin: '0 auto' }}>
            These aren't templates. Every site is AI-generated, tailored, and live. Built by SiteUp in minutes.
          </p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))', gap: '24px' }}>
          <SiteCard src={SITE_SHOTS.engman} label="Mortgage Expert · Spartan Funding" url="engman.siteup.ai" />
          <SiteCard src={SITE_SHOTS.tomhawk} label="Real Estate Agent · Tom Hawkyard" url="tomhawkyard.siteup.ai" />
          <SiteCard src={SITE_SHOTS.kirkhawk} label="Luxury Real Estate · Kirk Hawkyard" url="kirkhawkyard.siteup.ai" />
          <SiteCard src={SITE_SHOTS.gps360} label="Fleet Tracking · GPS365 Pro" url="gps365pro.siteup.ai" />
          <SiteCard src={SITE_SHOTS.raidius} label="IT Services · Raidius IT" url="raidius-it.siteup.ai" />
          <SiteCard src={SITE_SHOTS.cornerstone} label="Regenerative Medicine · Cornerstone" url="cornerstone.siteup.ai" />
        </div>
      </section>

      {/* ── FEATURES ─────────────────────────────────────────────────────────── */}
      <section style={{ padding: '80px 24px', background: 'rgba(255,255,255,0.02)' }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '60px' }}>
            <h2 style={{ fontSize: 'clamp(32px, 5vw, 52px)', fontWeight: 900, color: 'white', margin: '0 0 16px', letterSpacing: '-0.03em' }}>
              Everything Your Business Needs
            </h2>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '20px' }}>
            {[
              { icon: Zap, color: '#A29BFE', title: 'AI-Written Content', desc: 'Headlines, service descriptions, about sections — all written by AI, tailored to your business.' },
              { icon: Smartphone, color: '#4ECDC4', title: 'Mobile-First Design', desc: 'Looks perfect on every phone, tablet, and desktop. No extra work required.' },
              { icon: Search, color: '#F7B731', title: 'SEO Ready', desc: 'Meta tags, structured data, and Google-friendly URLs built in from day one.' },
              { icon: MessageSquare, color: '#FD79A8', title: 'Lead Capture Forms', desc: 'Contact forms, click-to-call buttons, and email capture on every page.' },
              { icon: Globe, color: '#00B894', title: 'Free Subdomain', desc: 'yourname.siteup.ai included free. Upgrade to your own .com anytime for $5/mo.' },
              { icon: Clock, color: '#FDCB6E', title: 'Live in Minutes', desc: 'No waiting for a developer. Your site is published and indexable within 5 minutes.' },
            ].map(({ icon: Icon, color, title, desc }) => (
              <div key={title} style={{
                background: 'rgba(255,255,255,0.03)',
                border: '1px solid rgba(255,255,255,0.07)',
                borderRadius: '16px',
                padding: '28px',
              }}>
                <div style={{
                  width: '44px', height: '44px',
                  background: `${color}18`,
                  border: `1px solid ${color}30`,
                  borderRadius: '12px',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  marginBottom: '16px',
                }}>
                  <Icon size={20} color={color} />
                </div>
                <h3 style={{ fontSize: '16px', fontWeight: 800, color: 'white', margin: '0 0 8px' }}>{title}</h3>
                <p style={{ fontSize: '14px', color: 'rgba(255,255,255,0.5)', lineHeight: 1.6, margin: 0 }}>{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS ─────────────────────────────────────────────────────── */}
      <section style={{ padding: '80px 24px', maxWidth: '1100px', margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: '60px' }}>
          <h2 style={{ fontSize: 'clamp(32px, 5vw, 52px)', fontWeight: 900, color: 'white', margin: '0 0 16px', letterSpacing: '-0.03em' }}>
            Business Owners Love It
          </h2>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '24px' }}>
          {TESTIMONIALS.map((t, i) => (
            <div key={i} style={{
              background: 'rgba(255,255,255,0.03)',
              border: '1px solid rgba(255,255,255,0.07)',
              borderRadius: '20px',
              padding: '32px',
            }}>
              <div style={{ display: 'flex', gap: '4px', marginBottom: '16px' }}>
                {[...Array(t.stars)].map((_, j) => <Star key={j} size={16} color="#F7B731" fill="#F7B731" />)}
              </div>
              <p style={{ fontSize: '15px', color: 'rgba(255,255,255,0.75)', lineHeight: 1.7, margin: '0 0 20px', fontStyle: 'italic' }}>"{t.quote}"</p>
              <div>
                <div style={{ fontSize: '14px', fontWeight: 800, color: 'white' }}>{t.name}</div>
                <div style={{ fontSize: '13px', color: 'rgba(255,255,255,0.4)' }}>{t.biz}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── PRICING ──────────────────────────────────────────────────────────── */}
      <section id="pricing" style={{ padding: '80px 24px', background: 'rgba(255,255,255,0.02)' }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '60px' }}>
            <h2 style={{ fontSize: 'clamp(32px, 5vw, 52px)', fontWeight: 900, color: 'white', margin: '0 0 16px', letterSpacing: '-0.03em' }}>
              Simple, Honest Pricing
            </h2>
            <p style={{ fontSize: '18px', color: 'rgba(255,255,255,0.5)' }}>Professional sites built in 72 hours. Cancel anytime.</p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '24px', alignItems: 'start' }}>
            {PRICING.map((plan) => (
              <div key={plan.name} style={{
                background: plan.highlight ? `linear-gradient(135deg, rgba(162,155,254,0.12), rgba(108,92,231,0.08))` : 'rgba(255,255,255,0.03)',
                border: plan.highlight ? `2px solid rgba(162,155,254,0.4)` : '1px solid rgba(255,255,255,0.07)',
                borderRadius: '24px',
                padding: '36px 32px',
                position: 'relative',
              }}>
                {plan.highlight && (
                  <div style={{
                    position: 'absolute', top: '-14px', left: '50%', transform: 'translateX(-50%)',
                    background: 'linear-gradient(135deg, #A29BFE, #6C5CE7)',
                    color: 'white', fontSize: '11px', fontWeight: 800,
                    padding: '4px 14px', borderRadius: '100px', letterSpacing: '0.08em',
                    textTransform: 'uppercase',
                  }}>Most Popular</div>
                )}
                <div style={{ fontSize: '14px', fontWeight: 700, color: plan.color, marginBottom: '8px', textTransform: 'uppercase', letterSpacing: '0.08em' }}>{plan.name}</div>
                <div style={{ display: 'flex', alignItems: 'baseline', gap: '4px', marginBottom: '4px' }}>
                  <span style={{ fontSize: '48px', fontWeight: 900, color: 'white', lineHeight: 1 }}>{plan.price}</span>
                  <span style={{ fontSize: '14px', color: 'rgba(255,255,255,0.4)', fontWeight: 600 }}>{plan.period}</span>
                </div>
                <div style={{ height: '1px', background: 'rgba(255,255,255,0.08)', margin: '24px 0' }} />
                <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 28px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  {plan.features.map(f => (
                    <li key={f} style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', fontSize: '14px', color: 'rgba(255,255,255,0.7)', fontWeight: 600 }}>
                      <CheckCircle size={16} color={plan.color} style={{ flexShrink: 0, marginTop: '1px' }} />
                      {f}
                    </li>
                  ))}
                </ul>
                <a href="https://betterbusinesspartnersllc.com/build" style={{
                  display: 'block',
                  textAlign: 'center',
                  padding: '14px',
                  borderRadius: '12px',
                  background: plan.highlight ? 'linear-gradient(135deg, #A29BFE, #6C5CE7)' : `${plan.color}18`,
                  border: plan.highlight ? 'none' : `1px solid ${plan.color}40`,
                  color: plan.highlight ? 'white' : plan.color,
                  textDecoration: 'none',
                  fontSize: '15px',
                  fontWeight: 800,
                }}>
                  {plan.cta}
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FINAL CTA ────────────────────────────────────────────────────────── */}
      <section style={{ padding: '100px 24px', textAlign: 'center' }}>
        <div style={{ maxWidth: '700px', margin: '0 auto' }}>
          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: '8px',
            background: 'rgba(162,155,254,0.1)',
            border: '1px solid rgba(162,155,254,0.2)',
            borderRadius: '100px',
            padding: '6px 16px',
            marginBottom: '28px',
          }}>
            <Sparkles size={14} color="#A29BFE" />
            <span style={{ fontSize: '13px', fontWeight: 700, color: '#A29BFE' }}>Powered by Better Business Partners</span>
          </div>
          <h2 style={{ fontSize: 'clamp(36px, 6vw, 64px)', fontWeight: 900, color: 'white', margin: '0 0 20px', letterSpacing: '-0.04em' }}>
            Your Business Deserves<br />a Real Website.
          </h2>
          <p style={{ fontSize: '18px', color: 'rgba(255,255,255,0.5)', marginBottom: '40px' }}>
            Stop sending people to your Facebook page. Build a real site in 5 minutes — free.
          </p>
          <a href="https://betterbusinesspartnersllc.com/build" style={{
            display: 'inline-flex', alignItems: 'center', gap: '10px',
            background: 'linear-gradient(135deg, #A29BFE, #6C5CE7)',
            color: 'white', textDecoration: 'none',
            padding: '18px 40px', borderRadius: '16px',
            fontSize: '18px', fontWeight: 800,
            boxShadow: '0 8px 40px rgba(162,155,254,0.35)',
          }}>
            Get a Quote <ArrowRight size={20} />
          </a>
          <p style={{ fontSize: '13px', color: 'rgba(255,255,255,0.3)', marginTop: '16px' }}>
            No credit card · No setup fee · Live in under 5 minutes
          </p>
        </div>
      </section>

      {/* ── FOOTER ───────────────────────────────────────────────────────────── */}
      <footer style={{
        borderTop: '1px solid rgba(255,255,255,0.06)',
        padding: '40px 24px',
        textAlign: 'center',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', marginBottom: '16px' }}>
          <div style={{ width: '24px', height: '24px', background: 'linear-gradient(135deg, #A29BFE, #6C5CE7)', borderRadius: '6px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Zap size={14} color="white" fill="white" />
          </div>
          <span style={{ fontWeight: 900, fontSize: '16px', color: 'white' }}>site<span style={{ color: '#A29BFE' }}>up</span>.ai</span>
        </div>
        <p style={{ fontSize: '13px', color: 'rgba(255,255,255,0.3)', margin: 0 }}>
          © 2025 SiteUp.ai · Powered by Better Business Partners · Built for local businesses everywhere
        </p>
      </footer>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Nunito:wght@400;600;700;800;900&display=swap');
        @keyframes pulse { 0%,100%{opacity:1} 50%{opacity:0.4} }
      `}</style>
    </div>
  );
}
