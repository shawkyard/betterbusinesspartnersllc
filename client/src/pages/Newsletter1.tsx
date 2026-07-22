/**
 * Newsletter Issue #1 — Better Business Partners
 * Chamber of Commerce Special Edition
 * White background, black text, orange accents — premium email newsletter style
 * URL: /newsletter/issue-1
 */

import { useState } from 'react';
import { Link } from 'wouter';
import { ArrowRight, CheckCircle, Phone, Mail, MapPin, Star, TrendingUp, Globe, Zap, Users, Award, ChevronRight } from 'lucide-react';
const WWE_LOGO = 'https://d2xsxph8kpxj0f.cloudfront.net/310519663573907938/doJSz6onn7XNh5Ld5TMCTT/pasted_file_zAlD4B_ChatGPTImageMay3,2026,09_06_48PM_a5e0a5f5.webp';

// Newsletter pricing: 30% off our standard prices ($1,500/$900, $2,100/$1,500, $3,000/$2,100, $6,000+/$3,000+)
const PACKAGES = [
  {
    name: 'Starter Site',
    originalPrice: '$1,500',
    discountedPrice: '$1,050',
    monthly: '$900/mo',
    monthlyDiscounted: '$630/mo',
    color: '#111827',
    features: [
      'Up to 15 pages',
      'Mobile-responsive design',
      'Lead capture form',
      'ROI calculator (custom to your industry)',
      'Google Analytics setup',
      'Basic SEO optimization',
      'AI chatbot (basic)',
      '1 revision round',
      '30-day support',
    ],
  },
  {
    name: 'Standard Site',
    originalPrice: '$2,100',
    discountedPrice: '$1,470',
    monthly: '$1,500/mo',
    monthlyDiscounted: '$1,050/mo',
    color: '#F97316',
    featured: true,
    features: [
      'Everything in Starter Site',
      'Up to 50 pages',
      'AI chat assistant (Alma AI)',
      'CRM integration',
      'Email automation sequences',
      'Custom ROI calculator',
      'Google Business Profile setup',
      'Monthly performance reports',
      '3 revision rounds',
      '90-day priority support',
    ],
  },
  {
    name: 'Premium Platform',
    originalPrice: '$3,000',
    discountedPrice: '$2,100',
    monthly: '$2,100/mo',
    monthlyDiscounted: '$1,470/mo',
    color: '#111827',
    features: [
      'Everything in Standard Site',
      '200 pages',
      'AI phone agent (24/7 call handling)',
      'Full marketing automation',
      'Custom web application',
      'E-commerce capability',
      'Advanced ROI dashboards',
      'LinkedIn prospecting agent',
      'Dedicated account manager',
      '1-year priority support',
    ],
  },
  {
    name: 'Custom / Enterprise',
    originalPrice: '$6,000+',
    discountedPrice: '$4,200+',
    monthly: '$3,000+/mo',
    monthlyDiscounted: '$2,100+/mo',
    color: '#059669',
    features: [
      'Everything in Premium Platform',
      'Multi-location / franchise support',
      'Custom integrations & API connections',
      'Dedicated development team',
      'White-glove onboarding & strategy',
      'Custom AI agent workflows',
      'SLA-backed uptime guarantee',
      'Custom contract & payment terms',
    ],
    isCustom: true,
  },
];

const FEATURED_SITES = [
  {
    name: 'Cornerstone Regenerative',
    industry: 'Medical / Regenerative Medicine',
    result: 'Booked 40% more consultations in 60 days',
    url: 'cornerstone.hawktech.agency',
    screenshot: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663573907938/doJSz6onn7XNh5Ld5TMCTT/screenshot-cornerstone_a1b2c3d4.webp',
  },
  {
    name: 'Spartan Funding (Engman)',
    industry: 'Financial Services / Lending',
    result: 'Lead form submissions up 3x in first month',
    url: 'spartan.hawktech.agency',
    screenshot: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663573907938/doJSz6onn7XNh5Ld5TMCTT/screenshot-spartan_a1b2c3d4.webp',
  },
  {
    name: 'Raidius IT Solutions',
    industry: 'Technology / Managed Services',
    result: 'Professional credibility that closes enterprise deals',
    url: 'raidius-it.hawktech.agency',
    screenshot: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663573907938/doJSz6onn7XNh5Ld5TMCTT/screenshot-raidius_a1b2c3d4.webp',
  },
];

export default function Newsletter1() {
  const [formData, setFormData] = useState({ name: '', business: '', email: '', phone: '', industry: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div style={{ background: '#ffffff', minHeight: '100vh', fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
      {/* ── ISSUE HEADER BAR ─────────────────────────────────────────────────── */}
      <div style={{ background: '#111827', padding: '10px 24px', textAlign: 'center' }}>
        <p style={{ margin: 0, color: 'rgba(255,255,255,0.8)', fontSize: '13px', fontWeight: 600, letterSpacing: '0.04em' }}>
          WASATCH WEB EXPERTS — NEWSLETTER ISSUE #1 &nbsp;·&nbsp; MAY 2026 &nbsp;·&nbsp;{' '}
          <span style={{ color: '#F97316' }}>CHAMBER OF COMMERCE SPECIAL EDITION</span>
        </p>
      </div>

      {/* ── NEWSLETTER WRAPPER ───────────────────────────────────────────────── */}
      <div style={{ maxWidth: 760, margin: '0 auto', padding: '0 24px 80px' }}>

        {/* ── MASTHEAD ─────────────────────────────────────────────────────────── */}
        <div style={{ borderBottom: '3px solid #F97316', paddingBottom: '32px', marginBottom: '40px', paddingTop: '48px', textAlign: 'center' }}>
          <img src={WWE_LOGO} alt="Better Business Partners" style={{ height: '64px', marginBottom: '16px' }} />
          <p style={{ color: '#6B7280', fontSize: '14px', fontWeight: 600, letterSpacing: '0.06em', textTransform: 'uppercase', margin: 0 }}>
            Websites · Web Apps · AI Agents · Sales Machines
          </p>
        </div>

        {/* ── HERO OFFER BANNER ────────────────────────────────────────────────── */}
        <div style={{
          background: 'linear-gradient(135deg, #111827 0%, #0f1f35 100%)',
          borderRadius: '20px',
          padding: '48px 40px',
          textAlign: 'center',
          marginBottom: '48px',
          position: 'relative',
          overflow: 'hidden',
        }}>
          {/* Decorative orange glow */}
          <div style={{ position: 'absolute', top: '-60px', right: '-60px', width: '200px', height: '200px', background: 'radial-gradient(circle, rgba(249,115,22,0.25) 0%, transparent 70%)', pointerEvents: 'none' }} />
          <div style={{ position: 'absolute', bottom: '-40px', left: '-40px', width: '160px', height: '160px', background: 'radial-gradient(circle, rgba(249,115,22,0.15) 0%, transparent 70%)', pointerEvents: 'none' }} />

          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', background: 'rgba(249,115,22,0.15)', border: '1px solid rgba(249,115,22,0.4)', borderRadius: '100px', padding: '6px 16px', marginBottom: '20px' }}>
            <Star size={13} color="#F97316" fill="#F97316" />
            <span style={{ color: '#F97316', fontSize: '12px', fontWeight: 700, letterSpacing: '0.06em', textTransform: 'uppercase' }}>Limited Time — Respond to This Newsletter</span>
          </div>

          <h1 style={{ color: 'white', fontSize: 'clamp(2.25rem, 5vw, 3.5rem)', fontWeight: 900, lineHeight: 1.05, letterSpacing: '-0.03em', margin: '0 0 16px' }}>
            EVERYBODY GETS<br />
            <span style={{ color: '#F97316' }}>30% OFF.</span><br />
            <span style={{ fontSize: '0.6em', color: 'rgba(255,255,255,0.8)', fontWeight: 700 }}>No Catch. No Gimmicks.</span>
          </h1>

          <p style={{ color: 'rgba(255,255,255,0.75)', fontSize: '17px', lineHeight: 1.7, maxWidth: 520, margin: '0 auto 28px' }}>
            Whether you're a Chamber member, a nonprofit, a government office, or just someone who clicked this link —
            <strong style={{ color: 'white' }}> you get 30% off setup fees AND 30% off monthly</strong> when you mention this newsletter.
          </p>

          <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <a href="#claim" style={{ textDecoration: 'none' }}>
              <button style={{ background: '#F97316', color: 'white', border: 'none', borderRadius: '50px', padding: '15px 32px', fontWeight: 800, fontSize: '16px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px', boxShadow: '0 6px 24px rgba(249,115,22,0.5)' }}>
                Claim My 30% Off <ArrowRight size={16} />
              </button>
            </a>
            <a href="sms:+18016248688" style={{ textDecoration: 'none' }}>
              <button style={{ background: 'rgba(255,255,255,0.1)', color: 'white', border: '1.5px solid rgba(255,255,255,0.3)', borderRadius: '50px', padding: '15px 28px', fontWeight: 700, fontSize: '15px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Phone size={15} /> Text Us Now
              </button>
            </a>
          </div>

          {/* Chamber callout */}
          <div style={{ marginTop: '28px', padding: '16px 24px', background: 'rgba(249,115,22,0.12)', border: '1px solid rgba(249,115,22,0.3)', borderRadius: '12px', display: 'inline-block' }}>
            <p style={{ margin: 0, color: 'rgba(255,255,255,0.9)', fontSize: '14px', fontWeight: 600 }}>
              🏛️ <strong style={{ color: '#F97316' }}>Chamber of Commerce Members:</strong> We love you. You're our people. 30% off everything, always.
            </p>
          </div>
        </div>

        {/* ── DIVIDER ──────────────────────────────────────────────────────────── */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '48px' }}>
          <div style={{ flex: 1, height: '1px', background: '#E5E7EB' }} />
          <span style={{ color: '#F97316', fontWeight: 800, fontSize: '12px', letterSpacing: '0.1em', textTransform: 'uppercase', whiteSpace: 'nowrap' }}>FROM THE DESK OF WASATCH WEB EXPERTS</span>
          <div style={{ flex: 1, height: '1px', background: '#E5E7EB' }} />
        </div>

        {/* ── WE'RE BACK LETTER ────────────────────────────────────────────────── */}
        <div style={{ marginBottom: '56px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '24px' }}>
            <div style={{ width: '4px', height: '48px', background: '#F97316', borderRadius: '2px', flexShrink: 0 }} />
            <h2 style={{ color: '#111827', fontSize: '28px', fontWeight: 900, letterSpacing: '-0.02em', margin: 0 }}>
              We're Back — And We Mean Business.
            </h2>
          </div>

          <div style={{ color: '#374151', fontSize: '16px', lineHeight: 1.85 }}>
            <p>To our friends in the Utah business community — and beyond:</p>

            <p>
              We've been building software for <strong>33 years</strong>. We've seen the internet go from dial-up to AI. We've built systems for startups, for enterprises, for government agencies, and for the small business owner who just wants more customers walking through the door.
            </p>

            <p>
              After a period of restructuring and rebranding, <strong>Better Business Partners LLC</strong> is officially back online and ready to build. We've assembled a world-class team of designers, developers, and AI specialists. We've secured new partnerships. And we've built something we're genuinely proud of.
            </p>

            <p>
              Our headquarters are right here in <strong style={{ color: '#111827' }}>Ogden, Utah</strong>. We also have offices in <strong style={{ color: '#111827' }}>Georgia</strong> and <strong style={{ color: '#111827' }}>California</strong>. We are a Utah company, through and through — and we believe in supporting the local business ecosystem that makes this state great.
            </p>

            <p>
              That's why we're starting with the Chamber. If you're a Chamber member, a nonprofit, a government office, or just a business owner who got this link — <strong>you get 30% off everything</strong>. Setup. Monthly. All of it. Because we want to earn your trust, and we believe the best way to do that is to make it ridiculously easy to say yes.
            </p>

            <p style={{ fontStyle: 'italic', color: '#6B7280', borderLeft: '3px solid #F97316', paddingLeft: '16px', margin: '24px 0' }}>
              "We don't build websites. We build sales machines. Every site we deliver has one job: make your business more money."
            </p>

            <p>
              We're currently accepting new clients. Spots are limited because we do this right — no templates, no cookie-cutter layouts, no offshore shortcuts. Every site is custom-built by our team, and every package includes an ROI calculator custom-built for your industry.
            </p>

            <p>
              Read on to see what we build, what it costs (with your 30% off), and how to get started tonight.
            </p>

            <p style={{ marginTop: '24px' }}>
              Warmly,<br />
              <strong style={{ fontSize: '18px', color: '#111827' }}>The Better Business Partners Team</strong><br />
              <span style={{ color: '#6B7280', fontSize: '14px' }}>Ogden, Utah · Georgia · California</span>
            </p>
          </div>
        </div>

        {/* ── WHAT WE BUILD ────────────────────────────────────────────────────── */}
        <div style={{ background: '#F9FAFB', borderRadius: '20px', padding: '40px', marginBottom: '56px', border: '1px solid #E5E7EB' }}>
          <h2 style={{ color: '#111827', fontSize: '24px', fontWeight: 900, letterSpacing: '-0.02em', marginBottom: '8px', textAlign: 'center' }}>
            What We Build
          </h2>
          <p style={{ color: '#6B7280', textAlign: 'center', marginBottom: '32px', fontSize: '15px' }}>
            Every package includes an ROI calculator custom-built for your industry. No extra charge.
          </p>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '16px' }}>
            {[
              { icon: <Globe size={20} color="#F97316" />, title: 'Custom Websites', desc: 'Professionally designed, mobile-first, SEO-optimized. Built to convert visitors into customers — not just look pretty.' },
              { icon: <Zap size={20} color="#F97316" />, title: 'Web Applications', desc: 'Booking systems, client portals, calculators, dashboards. If your business needs a tool, we build it.' },
              { icon: <TrendingUp size={20} color="#F97316" />, title: 'ROI Calculators', desc: 'Custom-built for your industry. Show prospects exactly what they gain by working with you. Included in every package.' },
              { icon: <Users size={20} color="#F97316" />, title: 'AI Agents & Chatbots', desc: 'Alma AI answers questions, books appointments, and captures leads 24/7 — even when you\'re asleep.' },
              { icon: <Award size={20} color="#F97316" />, title: 'Lead Generation Systems', desc: 'Forms, funnels, follow-up sequences, and CRM integrations that turn website visitors into paying clients.' },
              { icon: <Star size={20} color="#F97316" />, title: 'Marketing Automation', desc: 'Email sequences, Google review requests, social posting, and more — all automated and running in the background.' },
            ].map((item, i) => (
              <div key={i} style={{ background: 'white', borderRadius: '12px', padding: '20px', border: '1px solid #E5E7EB', display: 'flex', gap: '14px', alignItems: 'flex-start' }}>
                <div style={{ width: '36px', height: '36px', background: '#FFF7ED', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  {item.icon}
                </div>
                <div>
                  <h3 style={{ color: '#111827', fontWeight: 800, fontSize: '15px', margin: '0 0 4px' }}>{item.title}</h3>
                  <p style={{ color: '#6B7280', fontSize: '13px', lineHeight: 1.6, margin: 0 }}>{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ── PRICING WITH 30% OFF ─────────────────────────────────────────────── */}
        <div style={{ marginBottom: '56px' }}>
          <div style={{ textAlign: 'center', marginBottom: '32px' }}>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', background: '#FFF7ED', border: '1px solid #FED7AA', borderRadius: '100px', padding: '6px 16px', marginBottom: '12px' }}>
              <span style={{ color: '#F97316', fontSize: '12px', fontWeight: 700, letterSpacing: '0.06em', textTransform: 'uppercase' }}>Your 30% Off Applied</span>
            </div>
            <h2 style={{ color: '#111827', fontSize: '28px', fontWeight: 900, letterSpacing: '-0.02em', margin: '0 0 8px' }}>
              Transparent Pricing. No Surprises.
            </h2>
            <p style={{ color: '#6B7280', fontSize: '15px', maxWidth: 480, margin: '0 auto' }}>
              Prices shown below already reflect your 30% newsletter discount. Just mention this newsletter when you reach out.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '16px' }}>
            {PACKAGES.map((pkg) => (
              <div key={pkg.name} style={{
                background: pkg.featured ? '#111827' : 'white',
                borderRadius: '16px',
                padding: '28px 24px',
                border: pkg.featured ? 'none' : '1.5px solid #E5E7EB',
                position: 'relative',
                boxShadow: pkg.featured ? '0 20px 60px rgba(27,43,75,0.25)' : '0 2px 12px rgba(0,0,0,0.06)',
              }}>
                {pkg.featured && (
                  <div style={{ position: 'absolute', top: '-12px', left: '50%', transform: 'translateX(-50%)', background: '#F97316', color: 'white', borderRadius: '100px', padding: '4px 16px', fontSize: '11px', fontWeight: 800, letterSpacing: '0.06em', textTransform: 'uppercase', whiteSpace: 'nowrap' }}>
                    Most Popular
                  </div>
                )}
                <h3 style={{ color: pkg.featured ? 'white' : '#111827', fontWeight: 900, fontSize: '20px', margin: '0 0 8px' }}>{pkg.name}</h3>

                {/* Pricing */}
                <div style={{ marginBottom: '20px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
                    <span style={{ color: pkg.featured ? 'rgba(255,255,255,0.4)' : '#9CA3AF', fontSize: '14px', textDecoration: 'line-through' }}>{pkg.originalPrice} setup</span>
                    <span style={{ background: '#F97316', color: 'white', borderRadius: '4px', padding: '1px 6px', fontSize: '10px', fontWeight: 800 }}>-30%</span>
                  </div>
                  <p style={{ color: '#F97316', fontWeight: 900, fontSize: '28px', margin: '0 0 2px', letterSpacing: '-0.02em' }}>{pkg.discountedPrice} <span style={{ fontSize: '14px', fontWeight: 600, color: pkg.featured ? 'rgba(255,255,255,0.6)' : '#9CA3AF' }}>setup</span></p>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <span style={{ color: pkg.featured ? 'rgba(255,255,255,0.4)' : '#9CA3AF', fontSize: '13px', textDecoration: 'line-through' }}>{pkg.monthly}</span>
                    <span style={{ color: pkg.featured ? 'rgba(255,255,255,0.8)' : '#374151', fontSize: '15px', fontWeight: 700 }}>{pkg.monthlyDiscounted}</span>
                  </div>
                </div>

                {/* Features */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginBottom: '24px' }}>
                  {pkg.features.map((f, i) => (
                    <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '8px' }}>
                      <CheckCircle size={14} color="#F97316" style={{ flexShrink: 0, marginTop: '2px' }} />
                      <span style={{ color: pkg.featured ? 'rgba(255,255,255,0.8)' : '#374151', fontSize: '13px', lineHeight: 1.5 }}>{f}</span>
                    </div>
                  ))}
                </div>

                <a href="#claim" style={{ textDecoration: 'none' }}>
                  <button style={{
                    width: '100%',
                    background: pkg.featured ? '#F97316' : '#111827',
                    color: 'white',
                    border: 'none',
                    borderRadius: '50px',
                    padding: '13px 20px',
                    fontWeight: 800,
                    fontSize: '14px',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '6px',
                  }}>
                    Get {pkg.name} — 30% Off <ArrowRight size={14} />
                  </button>
                </a>
              </div>
            ))}
          </div>

          <p style={{ textAlign: 'center', color: '#9CA3AF', fontSize: '13px', marginTop: '16px' }}>
            All packages include custom ROI calculator, lead capture forms, mobile-responsive design, and 30-day support. No lock-in contracts.
          </p>
        </div>

        {/* ── FEATURED SITES ───────────────────────────────────────────────────── */}
        <div style={{ marginBottom: '56px' }}>
          <div style={{ textAlign: 'center', marginBottom: '32px' }}>
            <h2 style={{ color: '#111827', fontSize: '26px', fontWeight: 900, letterSpacing: '-0.02em', margin: '0 0 8px' }}>
              Real Sites. Real Results.
            </h2>
            <p style={{ color: '#6B7280', fontSize: '15px' }}>
              A few of the 96+ businesses we've built for across Utah and beyond.
            </p>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            {FEATURED_SITES.map((site, i) => (
              <div key={i} style={{ background: '#F9FAFB', borderRadius: '16px', padding: '24px', border: '1px solid #E5E7EB', display: 'flex', gap: '24px', alignItems: 'center' }}>
                <div style={{ width: '80px', height: '60px', background: '#E5E7EB', borderRadius: '8px', flexShrink: 0, overflow: 'hidden' }}>
                  <div style={{ width: '100%', height: '100%', background: 'linear-gradient(135deg, #111827, #F97316)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <Globe size={24} color="white" opacity={0.7} />
                  </div>
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
                    <h3 style={{ color: '#111827', fontWeight: 800, fontSize: '16px', margin: 0 }}>{site.name}</h3>
                    <span style={{ background: '#FFF7ED', color: '#F97316', border: '1px solid #FED7AA', borderRadius: '100px', padding: '2px 10px', fontSize: '11px', fontWeight: 700 }}>{site.industry}</span>
                  </div>
                  <p style={{ color: '#16A34A', fontWeight: 700, fontSize: '14px', margin: '0 0 4px', display: 'flex', alignItems: 'center', gap: '4px' }}>
                    <TrendingUp size={13} /> {site.result}
                  </p>
                  <a href={`https://${site.url}`} target="_blank" rel="noopener noreferrer" style={{ color: '#6B7280', fontSize: '12px', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '4px' }}>
                    <ChevronRight size={12} /> {site.url}
                  </a>
                </div>
              </div>
            ))}
          </div>

          <div style={{ textAlign: 'center', marginTop: '24px' }}>
            <Link href="/clients">
              <button style={{ background: 'transparent', color: '#111827', border: '2px solid #111827', borderRadius: '50px', padding: '12px 28px', fontWeight: 700, fontSize: '14px', cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                See All 96+ Client Sites <ArrowRight size={14} />
              </button>
            </Link>
          </div>
        </div>

        {/* ── CHAMBER LOVE SECTION ─────────────────────────────────────────────── */}
        <div style={{ background: 'linear-gradient(135deg, #FFF7ED 0%, #FFFBF5 100%)', borderRadius: '20px', padding: '40px', marginBottom: '56px', border: '1.5px solid #FED7AA' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '20px' }}>
            <div style={{ fontSize: '32px' }}>🏛️</div>
            <div>
              <h2 style={{ color: '#111827', fontSize: '22px', fontWeight: 900, margin: 0 }}>A Note to Our Chamber Community</h2>
              <p style={{ color: '#F97316', fontWeight: 700, fontSize: '14px', margin: 0 }}>Utah Chambers of Commerce — We See You.</p>
            </div>
          </div>

          <div style={{ color: '#374151', fontSize: '15px', lineHeight: 1.8 }}>
            <p>
              The Chamber of Commerce is one of the most powerful networks in any community. It's where real business owners connect, refer, and grow together. We've always believed in that mission — and we want to be part of it.
            </p>
            <p>
              As a Utah-headquartered company (Ogden, to be exact), we're proud to serve the businesses that make this state run. Whether you're a contractor in Weber County, a restaurant in Salt Lake, a law firm in Utah County, or a startup anywhere in between — we want to build your sales machine.
            </p>
            <p>
              <strong>Chamber members get 30% off everything.</strong> Just mention this newsletter or say "Chamber" when you reach out. That's it. No membership verification. No hoops. We trust you.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '16px', marginTop: '24px' }}>
            {[
              { label: '30% Off Setup', sub: 'All packages' },
              { label: '30% Off Monthly', sub: 'Every month, forever' },
              { label: 'Priority Onboarding', sub: 'Skip the waitlist' },
            ].map((item, i) => (
              <div key={i} style={{ background: 'white', borderRadius: '12px', padding: '16px', textAlign: 'center', border: '1px solid #FED7AA' }}>
                <p style={{ color: '#F97316', fontWeight: 900, fontSize: '16px', margin: '0 0 4px' }}>{item.label}</p>
                <p style={{ color: '#9CA3AF', fontSize: '12px', margin: 0 }}>{item.sub}</p>
              </div>
            ))}
          </div>
        </div>

        {/* ── CLAIM YOUR DISCOUNT FORM ─────────────────────────────────────────── */}
        <div id="claim" style={{ marginBottom: '56px', scrollMarginTop: '80px' }}>
          <div style={{ textAlign: 'center', marginBottom: '32px' }}>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', background: '#FFF7ED', border: '1px solid #FED7AA', borderRadius: '100px', padding: '6px 16px', marginBottom: '12px' }}>
              <span style={{ color: '#F97316', fontSize: '12px', fontWeight: 700, letterSpacing: '0.06em', textTransform: 'uppercase' }}>Claim Your Discount</span>
            </div>
            <h2 style={{ color: '#111827', fontSize: '28px', fontWeight: 900, letterSpacing: '-0.02em', margin: '0 0 8px' }}>
              Ready to Get Started?
            </h2>
            <p style={{ color: '#6B7280', fontSize: '15px', maxWidth: 480, margin: '0 auto' }}>
              Fill this out and we'll reach out within a few hours to talk through your project and lock in your 30% discount.
            </p>
          </div>

          {submitted ? (
            <div style={{ background: '#F0FDF4', border: '1.5px solid #BBF7D0', borderRadius: '16px', padding: '40px', textAlign: 'center' }}>
              <CheckCircle size={48} color="#16A34A" style={{ margin: '0 auto 16px' }} />
              <h3 style={{ color: '#111827', fontWeight: 800, fontSize: '22px', marginBottom: '8px' }}>You're locked in!</h3>
              <p style={{ color: '#6B7280', fontSize: '15px' }}>We'll reach out within a few hours. Your 30% discount is saved. Welcome to the family.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} style={{ background: '#F9FAFB', borderRadius: '16px', padding: '32px', border: '1.5px solid #E5E7EB' }}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '16px' }}>
                <div>
                  <label style={{ display: 'block', fontWeight: 700, fontSize: '13px', color: '#374151', marginBottom: '6px' }}>Your Name *</label>
                  <input className="ht-input" required placeholder="Jane Smith" value={formData.name} onChange={e => setFormData(f => ({ ...f, name: e.target.value }))} />
                </div>
                <div>
                  <label style={{ display: 'block', fontWeight: 700, fontSize: '13px', color: '#374151', marginBottom: '6px' }}>Business Name *</label>
                  <input className="ht-input" required placeholder="Smith Roofing Co." value={formData.business} onChange={e => setFormData(f => ({ ...f, business: e.target.value }))} />
                </div>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '16px' }}>
                <div>
                  <label style={{ display: 'block', fontWeight: 700, fontSize: '13px', color: '#374151', marginBottom: '6px' }}>Phone *</label>
                  <input className="ht-input" required placeholder="(801) 555-0000" value={formData.phone} onChange={e => setFormData(f => ({ ...f, phone: e.target.value }))} />
                </div>
                <div>
                  <label style={{ display: 'block', fontWeight: 700, fontSize: '13px', color: '#374151', marginBottom: '6px' }}>Email *</label>
                  <input className="ht-input" type="email" required placeholder="you@yourbusiness.com" value={formData.email} onChange={e => setFormData(f => ({ ...f, email: e.target.value }))} />
                </div>
              </div>
              <div style={{ marginBottom: '20px' }}>
                <label style={{ display: 'block', fontWeight: 700, fontSize: '13px', color: '#374151', marginBottom: '6px' }}>Your Industry</label>
                <select className="ht-input" value={formData.industry} onChange={e => setFormData(f => ({ ...f, industry: e.target.value }))} style={{ width: '100%' }}>
                  <option value="">Select your industry...</option>
                  <option>Roofing / Exterior</option>
                  <option>HVAC / Plumbing / Electrical</option>
                  <option>General Contracting / Construction</option>
                  <option>Real Estate / Mortgage</option>
                  <option>Legal / Law Firm</option>
                  <option>Medical / Dental / Med Spa</option>
                  <option>Financial Services / Insurance</option>
                  <option>Restaurant / Food Service</option>
                  <option>Auto Dealership / Auto Repair</option>
                  <option>Retail / E-Commerce</option>
                  <option>Technology / IT Services</option>
                  <option>Nonprofit / Government</option>
                  <option>Other</option>
                </select>
              </div>
              <button type="submit" style={{ width: '100%', background: '#F97316', color: 'white', border: 'none', borderRadius: '50px', padding: '16px', fontWeight: 800, fontSize: '16px', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', boxShadow: '0 6px 24px rgba(249,115,22,0.35)' }}>
                Claim My 30% Off — Get a Quote <ArrowRight size={16} />
              </button>
              <div style={{ display: 'flex', gap: '24px', justifyContent: 'center', marginTop: '16px', flexWrap: 'wrap' }}>
                <a href="sms:+18016248688" style={{ display: 'flex', alignItems: 'center', gap: '6px', color: '#6B7280', fontSize: '13px', textDecoration: 'none', fontWeight: 600 }}>
                  <Phone size={13} color="#F97316" /> Text: 801-624-8688
                </a>
                <a href="mailto:sales@wastachgroiai.com" style={{ display: 'flex', alignItems: 'center', gap: '6px', color: '#6B7280', fontSize: '13px', textDecoration: 'none', fontWeight: 600 }}>
                  <Mail size={13} color="#F97316" /> sales@wastachgroiai.com
                </a>
              </div>
            </form>
          )}
        </div>

        {/* ── INVESTOR / CREDIBILITY SECTION ───────────────────────────────────── */}
        <div style={{ background: '#111827', borderRadius: '20px', padding: '48px 40px', marginBottom: '48px', position: 'relative', overflow: 'hidden' }}>
          <div style={{ position: 'absolute', top: 0, right: 0, width: '300px', height: '300px', background: 'radial-gradient(circle, rgba(249,115,22,0.1) 0%, transparent 70%)', pointerEvents: 'none' }} />

          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', background: 'rgba(249,115,22,0.15)', border: '1px solid rgba(249,115,22,0.3)', borderRadius: '100px', padding: '6px 14px', marginBottom: '20px' }}>
            <TrendingUp size={12} color="#F97316" />
            <span style={{ color: '#F97316', fontSize: '11px', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase' }}>For Investors & Strategic Partners</span>
          </div>

          <h2 style={{ color: 'white', fontSize: '26px', fontWeight: 900, letterSpacing: '-0.02em', margin: '0 0 16px' }}>
            The Bigger Picture: Better Business Partners LLC
          </h2>

          <div style={{ color: 'rgba(255,255,255,0.75)', fontSize: '15px', lineHeight: 1.85, marginBottom: '28px' }}>
            <p>
              Better Business Partners LLC is a Utah-based technology company currently in active growth mode. We are building a portfolio of digital products and services designed to serve small and medium-sized businesses across the United States.
            </p>
            <p>
              Our team brings <strong style={{ color: 'white' }}>33+ years of combined software development experience</strong>, with backgrounds in enterprise systems, SaaS platforms, AI integration, and digital marketing. We've built tools used by thousands of businesses and have a deep understanding of what it takes to deliver measurable ROI.
            </p>
            <p>
              We are currently <strong style={{ color: 'white' }}>seeking strategic investment and partnership opportunities</strong> to accelerate our growth, expand our team, and scale our proprietary technology platform. Our pipeline includes a self-service website builder (JustPrompts.com), AI-powered sales automation tools, and a white-label agency platform for resellers.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '16px', marginBottom: '28px' }}>
            {[
              { value: '96+', label: 'Sites Delivered' },
              { value: '33 yrs', label: 'Software Experience' },
              { value: '3 States', label: 'UT · GA · CA' },
            ].map((stat, i) => (
              <div key={i} style={{ background: 'rgba(255,255,255,0.06)', borderRadius: '12px', padding: '20px', textAlign: 'center', border: '1px solid rgba(255,255,255,0.1)' }}>
                <p style={{ color: '#F97316', fontWeight: 900, fontSize: '28px', letterSpacing: '-0.03em', margin: '0 0 4px' }}>{stat.value}</p>
                <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: '12px', fontWeight: 600, margin: 0 }}>{stat.label}</p>
              </div>
            ))}
          </div>

          <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
            <Link href="/investor">
              <button style={{ background: '#F97316', color: 'white', border: 'none', borderRadius: '50px', padding: '13px 24px', fontWeight: 800, fontSize: '14px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '6px' }}>
                View Investor Deck <ArrowRight size={14} />
              </button>
            </Link>
            <a href="mailto:sales@wastachgroiai.com?subject=Investment Inquiry" style={{ textDecoration: 'none' }}>
              <button style={{ background: 'rgba(255,255,255,0.1)', color: 'white', border: '1.5px solid rgba(255,255,255,0.25)', borderRadius: '50px', padding: '13px 24px', fontWeight: 700, fontSize: '14px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '6px' }}>
                <Mail size={14} /> Contact for Investment Info
              </button>
            </a>
          </div>
        </div>

        {/* ── FOOTER CTA ───────────────────────────────────────────────────────── */}
        <div style={{ textAlign: 'center', padding: '40px 0 0', borderTop: '1px solid #E5E7EB' }}>
          <img src={WWE_LOGO} alt="Better Business Partners" style={{ height: '48px', marginBottom: '16px' }} />
          <p style={{ color: '#374151', fontWeight: 700, fontSize: '16px', marginBottom: '4px' }}>Better Business Partners</p>
          <p style={{ color: '#9CA3AF', fontSize: '13px', marginBottom: '16px' }}></p>

          <div style={{ display: 'flex', gap: '24px', justifyContent: 'center', flexWrap: 'wrap', marginBottom: '20px' }}>
            {[
              { icon: <MapPin size={13} />, text: 'Ogden, Utah (HQ)' },
              { icon: <MapPin size={13} />, text: 'Georgia Office' },
              { icon: <MapPin size={13} />, text: 'California Office' },
            ].map((loc, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '5px', color: '#6B7280', fontSize: '13px', fontWeight: 600 }}>
                <span style={{ color: '#F97316' }}>{loc.icon}</span> {loc.text}
              </div>
            ))}
          </div>

          <div style={{ display: 'flex', gap: '20px', justifyContent: 'center', flexWrap: 'wrap', marginBottom: '24px' }}>
            <a href="sms:+18016248688" style={{ display: 'flex', alignItems: 'center', gap: '5px', color: '#6B7280', fontSize: '13px', textDecoration: 'none', fontWeight: 600 }}>
              <Phone size={13} color="#F97316" /> 801-624-8688
            </a>
            <a href="mailto:sales@wastachgroiai.com" style={{ display: 'flex', alignItems: 'center', gap: '5px', color: '#6B7280', fontSize: '13px', textDecoration: 'none', fontWeight: 600 }}>
              <Mail size={13} color="#F97316" /> sales@wastachgroiai.com
            </a>
            <a href="https://betterbusinesspartnersllc.com" style={{ display: 'flex', alignItems: 'center', gap: '5px', color: '#6B7280', fontSize: '13px', textDecoration: 'none', fontWeight: 600 }}>
              <Globe size={13} color="#F97316" /> betterbusinesspartnersllc.com
            </a>
          </div>

          <p style={{ color: '#D1D5DB', fontSize: '12px' }}>
            © 2026 Better Business Partners LLC · All rights reserved.<br />
            You received this because you're awesome. <span style={{ color: '#9CA3AF' }}>|</span> <span style={{ color: '#9CA3AF' }}>Unsubscribe</span>
          </p>
        </div>

      </div>
    </div>
  );
}
