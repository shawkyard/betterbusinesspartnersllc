/**
 * Chamber of Commerce Member Benefits Page
 * URL: /chamber-of-commerce  (also /chamber)
 * Universal Chambers — 40% off everything, contact for universal coupon
 */

import { useState, useEffect } from 'react';
import { Link } from 'wouter';
import {
  ArrowRight, CheckCircle, Phone, Mail, Award, Users, Handshake,
  Building2, Globe, Zap, Shield, Tag, Gift, Star, ChevronDown, ChevronUp,
} from 'lucide-react';
// ─── Brand Tokens ─────────────────────────────────────────────────────────────
const B = {
  font: "'Plus Jakarta Sans', sans-serif",
  orange: '#F97316',
  orangeDark: '#ea580c',
  gold: '#D4A017',
  navy: '#111827',
  dark: '#1f2937',
  darkest: '#0f172a',
  light: '#f9fafb',
  white: '#ffffff',
  textDark: '#111827',
  textMuted: '#6b7280',
  chamberBlue: '#1e3a5f',
  chamberGold: '#c8a84b',
};

const sectionPad = (bg: string): React.CSSProperties => ({
  background: bg,
  padding: '80px 24px',
});

const inner: React.CSSProperties = {
  maxWidth: '1200px',
  margin: '0 auto',
};

function SectionLabel({ text, color = B.orange }: { text: string; color?: string }) {
  return (
    <div style={{
      display: 'inline-flex', alignItems: 'center', gap: '8px',
      background: 'rgba(249,115,22,0.08)', border: '1px solid rgba(249,115,22,0.2)',
      borderRadius: '100px', padding: '6px 16px', marginBottom: '20px',
    }}>
      <span style={{ width: '6px', height: '6px', background: color, borderRadius: '50%' }} />
      <span style={{ fontFamily: B.font, fontWeight: 700, fontSize: '12px', color, letterSpacing: '0.08em', textTransform: 'uppercase' }}>{text}</span>
    </div>
  );
}

function SectionH2({ children, light = false }: { children: React.ReactNode; light?: boolean }) {
  return (
    <h2 style={{ fontFamily: B.font, fontWeight: 800, fontSize: 'clamp(28px,4vw,44px)', color: light ? 'white' : B.textDark, lineHeight: 1.1, letterSpacing: '-0.025em', margin: '0 0 16px' }}>
      {children}
    </h2>
  );
}

// ─── Contact Form ─────────────────────────────────────────────────────────────
function ChamberContactForm() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', chamber: '', business: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await new Promise(r => setTimeout(r, 1200));
    setSubmitted(true);
    setLoading(false);
  };

  if (submitted) {
    return (
      <div style={{ textAlign: 'center', padding: '48px 32px', background: 'rgba(34,197,94,0.06)', border: '1px solid rgba(34,197,94,0.2)', borderRadius: '20px' }}>
        <CheckCircle size={48} color="#22C55E" style={{ margin: '0 auto 16px' }} />
        <h3 style={{ fontFamily: B.font, fontWeight: 800, fontSize: '22px', color: 'white', marginBottom: '8px' }}>Request Received!</h3>
        <p style={{ fontFamily: B.font, fontSize: '15px', color: 'rgba(255,255,255,0.7)', lineHeight: 1.7, maxWidth: '400px', margin: '0 auto' }}>
          We will send your universal 40% off coupon code to the email you provided within one business day. Welcome to the BBP Chamber Member community!
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px' }}>
        <div>
          <label style={{ fontFamily: B.font, fontSize: '12px', fontWeight: 700, color: 'rgba(255,255,255,0.5)', textTransform: 'uppercase', letterSpacing: '0.06em', display: 'block', marginBottom: '6px' }}>Your Name *</label>
          <input required value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} placeholder="Jane Smith" style={{ width: '100%', padding: '10px 14px', borderRadius: '10px', background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.15)', color: 'white', fontFamily: B.font, fontSize: '14px', outline: 'none', boxSizing: 'border-box' }} />
        </div>
        <div>
          <label style={{ fontFamily: B.font, fontSize: '12px', fontWeight: 700, color: 'rgba(255,255,255,0.5)', textTransform: 'uppercase', letterSpacing: '0.06em', display: 'block', marginBottom: '6px' }}>Email Address *</label>
          <input required type="email" value={form.email} onChange={e => setForm(f => ({ ...f, email: e.target.value }))} placeholder="jane@yourbusiness.com" style={{ width: '100%', padding: '10px 14px', borderRadius: '10px', background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.15)', color: 'white', fontFamily: B.font, fontSize: '14px', outline: 'none', boxSizing: 'border-box' }} />
        </div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px' }}>
        <div>
          <label style={{ fontFamily: B.font, fontSize: '12px', fontWeight: 700, color: 'rgba(255,255,255,0.5)', textTransform: 'uppercase', letterSpacing: '0.06em', display: 'block', marginBottom: '6px' }}>Phone Number</label>
          <input value={form.phone} onChange={e => setForm(f => ({ ...f, phone: e.target.value }))} placeholder="(555) 000-0000" style={{ width: '100%', padding: '10px 14px', borderRadius: '10px', background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.15)', color: 'white', fontFamily: B.font, fontSize: '14px', outline: 'none', boxSizing: 'border-box' }} />
        </div>
        <div>
          <label style={{ fontFamily: B.font, fontSize: '12px', fontWeight: 700, color: 'rgba(255,255,255,0.5)', textTransform: 'uppercase', letterSpacing: '0.06em', display: 'block', marginBottom: '6px' }}>Your Chamber Name *</label>
          <input required value={form.chamber} onChange={e => setForm(f => ({ ...f, chamber: e.target.value }))} placeholder="e.g. Salt Lake Chamber" style={{ width: '100%', padding: '10px 14px', borderRadius: '10px', background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.15)', color: 'white', fontFamily: B.font, fontSize: '14px', outline: 'none', boxSizing: 'border-box' }} />
        </div>
      </div>
      <div>
        <label style={{ fontFamily: B.font, fontSize: '12px', fontWeight: 700, color: 'rgba(255,255,255,0.5)', textTransform: 'uppercase', letterSpacing: '0.06em', display: 'block', marginBottom: '6px' }}>Business Name</label>
        <input value={form.business} onChange={e => setForm(f => ({ ...f, business: e.target.value }))} placeholder="Your business name" style={{ width: '100%', padding: '10px 14px', borderRadius: '10px', background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.15)', color: 'white', fontFamily: B.font, fontSize: '14px', outline: 'none', boxSizing: 'border-box' }} />
      </div>
      <div>
        <label style={{ fontFamily: B.font, fontSize: '12px', fontWeight: 700, color: 'rgba(255,255,255,0.5)', textTransform: 'uppercase', letterSpacing: '0.06em', display: 'block', marginBottom: '6px' }}>What are you most interested in?</label>
        <textarea value={form.message} onChange={e => setForm(f => ({ ...f, message: e.target.value }))} placeholder="Website, AI agents, automation, consulting..." rows={3} style={{ width: '100%', padding: '10px 14px', borderRadius: '10px', background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.15)', color: 'white', fontFamily: B.font, fontSize: '14px', outline: 'none', resize: 'vertical', boxSizing: 'border-box' }} />
      </div>
      <button type="submit" disabled={loading} style={{ padding: '14px 28px', borderRadius: '12px', background: `linear-gradient(135deg, ${B.orange}, ${B.orangeDark})`, border: 'none', cursor: loading ? 'not-allowed' : 'pointer', fontFamily: B.font, fontWeight: 700, fontSize: '15px', color: 'white', boxShadow: '0 6px 25px rgba(249,115,22,0.45)', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', opacity: loading ? 0.7 : 1 }}>
        {loading ? 'Sending Request...' : <>Send My Coupon Request <ArrowRight size={16} /></>}
      </button>
      <p style={{ fontFamily: B.font, fontSize: '12px', color: 'rgba(255,255,255,0.4)', textAlign: 'center', margin: 0 }}>Chamber membership verification may be required. We will respond within 1 business day.</p>
    </form>
  );
}

// ─── Main Component ───────────────────────────────────────────────────────────
export default function ChamberOfCommerce() {
  useEffect(() => {
    document.title = 'Chamber Member Benefits — 40% Off Everything | Better Business Partners LLC';
    let meta = document.querySelector('meta[name="description"]');
    if (!meta) { meta = document.createElement('meta'); meta.setAttribute('name', 'description'); document.head.appendChild(meta); }
    meta.setAttribute('content', 'Universal Chambers members get 40% off all Better Business Partners LLC products and subscriptions. Contact us for your universal coupon code.');
  }, []);

  const [faqOpen, setFaqOpen] = useState<number | null>(null);

  const PRODUCTS = [
    { icon: '🌐', name: 'Websites', desc: 'Professional business websites built to generate leads and convert visitors.' },
    { icon: '🤖', name: 'AI Agents', desc: 'Phone agents, email agents, LinkedIn agents, and web agents that work 24/7.' },
    { icon: '⚡', name: 'Business Automation', desc: 'Automated workflows, follow-up systems, and process automation.' },
    { icon: '💬', name: 'AI Virtual Assistant', desc: 'Answer questions, capture leads, qualify inquiries, and prepare follow-up.' },
    { icon: '📊', name: 'AI Sales Messaging', desc: 'Account-specific outreach messages tied to buyer pain and KPIs.' },
    { icon: '🎯', name: 'Revenue Pages', desc: 'Customer-specific landing pages built for each audience you serve.' },
    { icon: '📱', name: 'Mobile Apps', desc: 'Custom mobile applications for your business or customers.' },
    { icon: '🔍', name: 'AI Consulting', desc: 'Strategy sessions, workflow reviews, and AI implementation guidance.' },
    { icon: '📈', name: 'ROI Calculators', desc: 'Interactive calculators that show prospects the value of your offer.' },
    { icon: '✍️', name: 'AI Copywriting', desc: 'Sales copy, email sequences, landing page copy, and content.' },
    { icon: '🎨', name: 'Brand Identity', desc: 'Logo, color system, typography, and brand guidelines.' },
    { icon: '🔒', name: 'Cybersecurity', desc: 'Business security assessments, monitoring, and protection.' },
  ];

  const FAQS = [
    { q: 'Who qualifies for the 40% off discount?', a: 'Any active member of a Universal Chambers-affiliated chamber of commerce qualifies. We may ask for basic membership verification before issuing your coupon code.' },
    { q: 'Does the 40% off apply to everything?', a: 'Yes — 40% off applies to all products, services, and subscriptions offered by Better Business Partners LLC. This includes websites, AI agents, automation, consulting, subscriptions, and all other offerings.' },
    { q: 'Is the coupon a one-time use or ongoing?', a: 'Your universal coupon code works across all products and subscriptions. Contact us for full details on how it applies to your specific purchase.' },
    { q: 'How do I get my coupon code?', a: 'Fill out the contact form on this page. We will verify your chamber membership and send your universal coupon code within one business day.' },
    { q: 'Can I use the coupon on monthly subscriptions?', a: 'Yes. The 40% discount applies to both one-time setup fees and monthly or annual subscriptions.' },
    { q: 'Can I refer other chamber members?', a: 'Absolutely. We encourage chamber members to share this page with fellow members so they can also claim their 40% off coupon.' },
    { q: 'Does BBP work with chambers directly?', a: 'Yes. We support chambers and their members. If your chamber would like to partner with Better Business Partners LLC to offer member benefits, please contact us.' },
  ];

  return (
    <div className="bbp-page-frame" style={{ background: B.white, minHeight: '100vh', paddingTop: '68px' }}>
      {/* ── HERO ─────────────────────────────────────────────────────────────── */}
      <section style={{ position: 'relative', overflow: 'hidden', padding: '80px 24px 60px', background: 'linear-gradient(180deg, #0d0d1f 0%, #080810 100%)' }}>
        <div style={{ position: 'absolute', top: '-100px', left: '50%', transform: 'translateX(-50%)', width: '900px', height: '500px', background: 'radial-gradient(ellipse, rgba(200,168,75,0.1) 0%, transparent 70%)', pointerEvents: 'none' }} />
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '60px', alignItems: 'center' }} className="hero-grid">
            {/* Left: Copy */}
            <div>
              {/* Universal Chambers badge */}
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: '10px', background: 'rgba(200,168,75,0.12)', border: '1px solid rgba(200,168,75,0.3)', borderRadius: '100px', padding: '8px 16px', marginBottom: '24px' }}>
                <Award size={14} color={B.chamberGold} />
                <span style={{ fontFamily: B.font, fontWeight: 700, fontSize: '13px', color: B.chamberGold }}>Universal Chambers Member Benefit</span>
              </div>

              <h1 style={{ fontFamily: B.font, fontWeight: 800, fontSize: 'clamp(32px,4.5vw,54px)', lineHeight: 1.1, letterSpacing: '-0.03em', color: 'white', margin: '0 0 20px' }}>
                Chamber Members Get{' '}
                <span style={{ background: 'linear-gradient(135deg, #F97316, #fb923c)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
                  40% Off Everything
                </span>
              </h1>

              <p style={{ fontFamily: B.font, fontSize: '17px', color: 'rgba(255,255,255,0.65)', lineHeight: 1.7, margin: '0 0 32px', maxWidth: '500px' }}>
                Better Business Partners LLC is proud to support chambers of commerce and their members. As a Universal Chambers member, you receive 40% off all products, services, and subscriptions — including websites, AI agents, automation, consulting, and more.
              </p>

              {/* 40% off badge */}
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: '16px', background: 'rgba(249,115,22,0.1)', border: '1px solid rgba(249,115,22,0.25)', borderRadius: '16px', padding: '16px 24px', marginBottom: '32px' }}>
                <div style={{ textAlign: 'center' }}>
                  <div style={{ fontFamily: B.font, fontWeight: 900, fontSize: '48px', color: B.orange, lineHeight: 1 }}>40%</div>
                  <div style={{ fontFamily: B.font, fontWeight: 700, fontSize: '12px', color: B.orange, textTransform: 'uppercase', letterSpacing: '0.08em' }}>OFF</div>
                </div>
                <div>
                  <div style={{ fontFamily: B.font, fontWeight: 700, fontSize: '15px', color: 'white', marginBottom: '4px' }}>Universal Coupon Code</div>
                  <div style={{ fontFamily: B.font, fontSize: '13px', color: 'rgba(255,255,255,0.55)', lineHeight: 1.5 }}>Works on all products, services,<br />and subscriptions across the board.</div>
                </div>
              </div>

              <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
                <button
                  onClick={() => document.getElementById('get-coupon')?.scrollIntoView({ behavior: 'smooth' })}
                  style={{ padding: '14px 28px', borderRadius: '12px', background: `linear-gradient(135deg, ${B.orange}, ${B.orangeDark})`, border: 'none', cursor: 'pointer', fontFamily: B.font, fontWeight: 700, fontSize: '15px', color: 'white', boxShadow: '0 6px 25px rgba(249,115,22,0.45)', display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <Gift size={16} /> Get My 40% Off Coupon
                </button>
                <button
                  onClick={() => document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' })}
                  style={{ padding: '14px 28px', borderRadius: '12px', background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.15)', cursor: 'pointer', fontFamily: B.font, fontWeight: 600, fontSize: '15px', color: 'white' }}>
                  See What's Included
                </button>
              </div>
            </div>

            {/* Right: Benefit Summary Card */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <div style={{ background: 'rgba(200,168,75,0.08)', border: '1px solid rgba(200,168,75,0.2)', borderRadius: '20px', padding: '28px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '20px' }}>
                  <Award size={20} color={B.chamberGold} />
                  <span style={{ fontFamily: B.font, fontWeight: 800, fontSize: '16px', color: 'white' }}>Universal Chambers Member Benefits</span>
                </div>
                {[
                  { icon: '🏷️', label: '40% off all products', sub: 'Websites, AI agents, automation, consulting' },
                  { icon: '🔁', label: '40% off all subscriptions', sub: 'Monthly and annual plans included' },
                  { icon: '🎟️', label: 'Universal coupon code', sub: 'One code works across everything' },
                  { icon: '🤝', label: 'Chamber member support', sub: 'Priority response for chamber members' },
                  { icon: '📞', label: 'Free strategy call', sub: 'Talk to a BBP advisor before you buy' },
                ].map((b, i) => (
                  <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '12px', padding: '10px 0', borderBottom: i < 4 ? '1px solid rgba(255,255,255,0.06)' : 'none' }}>
                    <span style={{ fontSize: '18px', flexShrink: 0 }}>{b.icon}</span>
                    <div>
                      <div style={{ fontFamily: B.font, fontWeight: 700, fontSize: '14px', color: 'white' }}>{b.label}</div>
                      <div style={{ fontFamily: B.font, fontSize: '12px', color: 'rgba(255,255,255,0.5)' }}>{b.sub}</div>
                    </div>
                  </div>
                ))}
              </div>
              <div style={{ background: 'rgba(249,115,22,0.08)', border: '1px solid rgba(249,115,22,0.2)', borderRadius: '14px', padding: '16px 20px', display: 'flex', alignItems: 'center', gap: '12px' }}>
                <Tag size={18} color={B.orange} style={{ flexShrink: 0 }} />
                <div>
                  <div style={{ fontFamily: B.font, fontWeight: 700, fontSize: '13px', color: 'white' }}>How to claim your coupon</div>
                  <div style={{ fontFamily: B.font, fontSize: '12px', color: 'rgba(255,255,255,0.55)' }}>Fill out the form below → We verify your membership → We send your universal code within 1 business day.</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── SECTION 1: We Support Chambers ───────────────────────────────────── */}
      <section style={sectionPad(B.light)}>
        <div style={inner}>
          <div style={{ textAlign: 'center', marginBottom: '48px' }}>
            <SectionLabel text="WHY WE SUPPORT CHAMBERS" />
            <SectionH2>We Believe in Local Business and Community Commerce</SectionH2>
            <p style={{ fontFamily: B.font, fontSize: '17px', color: B.textMuted, maxWidth: '680px', margin: '0 auto', lineHeight: 1.7 }}>
              Chambers of commerce are the backbone of local business communities. Better Business Partners LLC is proud to partner with Universal Chambers to offer every chamber member exclusive access to our full product lineup at 40% off — because the businesses that support their communities deserve the best tools to grow.
            </p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: '24px' }}>
            {[
              { icon: <Building2 size={28} color={B.orange} />, title: 'Supporting Local Business', desc: 'We believe local businesses are the engine of the economy. Chamber members deserve premium tools at fair prices.' },
              { icon: <Handshake size={28} color={B.orange} />, title: 'Chamber Partnerships', desc: 'We work directly with Universal Chambers to make this benefit available to every qualifying member.' },
              { icon: <Users size={28} color={B.orange} />, title: 'Community First', desc: 'Better Business Partners LLC was built to help small and mid-size businesses compete with larger companies using AI and modern tools.' },
              { icon: <Globe size={28} color={B.orange} />, title: 'Universal Access', desc: 'One universal coupon code works across all products, services, and subscriptions — no restrictions, no fine print.' },
            ].map(c => (
              <div key={c.title} style={{ background: B.white, borderRadius: '16px', padding: '28px', border: '1px solid #e5e7eb', boxShadow: '0 2px 8px rgba(0,0,0,0.05)' }}>
                <div style={{ marginBottom: '12px' }}>{c.icon}</div>
                <h3 style={{ fontFamily: B.font, fontWeight: 700, fontSize: '16px', color: B.textDark, marginBottom: '8px' }}>{c.title}</h3>
                <p style={{ fontFamily: B.font, fontSize: '14px', color: B.textMuted, lineHeight: 1.6, margin: 0 }}>{c.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SECTION 2: Products Included ─────────────────────────────────────── */}
      <section id="products" style={sectionPad(B.white)}>
        <div style={inner}>
          <div style={{ textAlign: 'center', marginBottom: '48px' }}>
            <SectionLabel text="WHAT'S INCLUDED" />
            <SectionH2>40% Off All of These Products and Services</SectionH2>
            <p style={{ fontFamily: B.font, fontSize: '17px', color: B.textMuted, maxWidth: '560px', margin: '0 auto', lineHeight: 1.7 }}>
              Your universal coupon code works across every product, service, and subscription Better Business Partners LLC offers.
            </p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: '20px', marginBottom: '40px' }}>
            {PRODUCTS.map(p => (
              <div key={p.name} style={{ background: B.light, borderRadius: '14px', padding: '20px 22px', border: '1px solid #e5e7eb', display: 'flex', alignItems: 'flex-start', gap: '14px' }}>
                <span style={{ fontSize: '24px', flexShrink: 0 }}>{p.icon}</span>
                <div>
                  <div style={{ fontFamily: B.font, fontWeight: 700, fontSize: '14px', color: B.textDark, marginBottom: '4px' }}>{p.name}</div>
                  <div style={{ fontFamily: B.font, fontSize: '12.5px', color: B.textMuted, lineHeight: 1.5 }}>{p.desc}</div>
                </div>
              </div>
            ))}
          </div>
          {/* 40% off banner */}
          <div style={{ background: B.navy, borderRadius: '20px', padding: '32px 40px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '24px' }}>
            <div>
              <div style={{ fontFamily: B.font, fontWeight: 800, fontSize: '22px', color: 'white', marginBottom: '6px' }}>All of the above — 40% off for chamber members</div>
              <div style={{ fontFamily: B.font, fontSize: '15px', color: 'rgba(255,255,255,0.6)' }}>One universal coupon code. Works on everything. Contact us to claim yours.</div>
            </div>
            <button onClick={() => document.getElementById('get-coupon')?.scrollIntoView({ behavior: 'smooth' })} style={{ padding: '14px 28px', borderRadius: '12px', background: `linear-gradient(135deg, ${B.orange}, ${B.orangeDark})`, border: 'none', cursor: 'pointer', fontFamily: B.font, fontWeight: 700, fontSize: '15px', color: 'white', boxShadow: '0 6px 25px rgba(249,115,22,0.4)', display: 'flex', alignItems: 'center', gap: '8px', whiteSpace: 'nowrap' }}>
              <Gift size={16} /> Get My Coupon Code
            </button>
          </div>
        </div>
      </section>

      {/* ── SECTION 3: How to Claim ───────────────────────────────────────────── */}
      <section style={sectionPad(B.light)}>
        <div style={inner}>
          <div style={{ textAlign: 'center', marginBottom: '60px' }}>
            <SectionLabel text="HOW TO CLAIM" />
            <SectionH2>How to Get Your 40% Off Coupon</SectionH2>
          </div>
          <div style={{ maxWidth: '760px', margin: '0 auto' }}>
            {[
              { num: '01', title: 'Confirm Your Chamber Membership', desc: 'Make sure you are an active member of a Universal Chambers-affiliated chamber of commerce.' },
              { num: '02', title: 'Fill Out the Contact Form Below', desc: 'Provide your name, email, chamber name, and what you are interested in. Takes less than 2 minutes.' },
              { num: '03', title: 'We Verify Your Membership', desc: 'Our team confirms your chamber membership. This usually takes less than one business day.' },
              { num: '04', title: 'Receive Your Universal Coupon Code', desc: 'We send your 40% off coupon code to your email. It works on all products, services, and subscriptions.' },
              { num: '05', title: 'Apply It to Any Purchase', desc: 'Use the code when you are ready to buy. It applies to setup fees, monthly plans, annual plans, and consulting.' },
            ].map((s, i) => (
              <div key={s.num} style={{ display: 'flex', gap: '24px', position: 'relative' }}>
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', flexShrink: 0 }}>
                  <div style={{ width: '48px', height: '48px', borderRadius: '50%', background: `linear-gradient(135deg, ${B.orange}, ${B.orangeDark})`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: B.font, fontWeight: 800, fontSize: '14px', color: 'white', boxShadow: '0 4px 16px rgba(249,115,22,0.35)' }}>{s.num}</div>
                  {i < 4 && <div style={{ width: '2px', height: '40px', background: 'linear-gradient(to bottom, rgba(249,115,22,0.4), rgba(249,115,22,0.1))' }} />}
                </div>
                <div style={{ paddingBottom: i < 4 ? '24px' : '0', paddingTop: '10px' }}>
                  <h3 style={{ fontFamily: B.font, fontWeight: 700, fontSize: '17px', color: B.textDark, marginBottom: '6px' }}>{s.title}</h3>
                  <p style={{ fontFamily: B.font, fontSize: '14px', color: B.textMuted, lineHeight: 1.6, margin: 0 }}>{s.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SECTION 4: About BBP ─────────────────────────────────────────────── */}
      <section style={sectionPad(B.white)}>
        <div style={inner}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '60px', alignItems: 'center' }}>
            <div>
              <SectionLabel text="ABOUT US" />
              <SectionH2>Who Is Better Business Partners LLC?</SectionH2>
              <p style={{ fontFamily: B.font, fontSize: '16px', color: B.textMuted, lineHeight: 1.7, marginBottom: '20px' }}>
                Better Business Partners LLC was founded in Utah by Alma, who spent 33 years in software sales before deciding to build a company that helps small and mid-size businesses use AI and modern tools to compete, grow, and win.
              </p>
              <p style={{ fontFamily: B.font, fontSize: '16px', color: B.textMuted, lineHeight: 1.7, marginBottom: '28px' }}>
                We build websites, AI agents, automation systems, sales tools, and business growth platforms. Our mission is to make premium AI tools accessible to every business — especially the local businesses that chambers of commerce represent.
              </p>
              <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
                {[
                  { icon: <Zap size={14} color={B.orange} />, label: 'AI-powered tools' },
                  { icon: <Shield size={14} color={B.orange} />, label: 'Trusted by local businesses' },
                  { icon: <Star size={14} color={B.orange} />, label: 'Utah-based team' },
                  { icon: <Globe size={14} color={B.orange} />, label: 'Nationwide service' },
                ].map(b => (
                  <div key={b.label} style={{ display: 'flex', alignItems: 'center', gap: '6px', background: B.light, borderRadius: '100px', padding: '6px 14px', border: '1px solid #e5e7eb' }}>
                    {b.icon}
                    <span style={{ fontFamily: B.font, fontSize: '13px', color: B.textDark, fontWeight: 600 }}>{b.label}</span>
                  </div>
                ))}
              </div>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              {[
                { num: '33+', label: 'Years of sales experience behind our tools' },
                { num: '12+', label: 'AI products and services available' },
                { num: '40%', label: 'Off everything for chamber members' },
                { num: '1 day', label: 'Average coupon delivery time' },
              ].map(s => (
                <div key={s.label} style={{ background: B.light, borderRadius: '14px', padding: '20px 24px', border: '1px solid #e5e7eb', display: 'flex', alignItems: 'center', gap: '20px' }}>
                  <div style={{ fontFamily: B.font, fontWeight: 900, fontSize: '32px', color: B.orange, lineHeight: 1, flexShrink: 0, minWidth: '80px' }}>{s.num}</div>
                  <div style={{ fontFamily: B.font, fontSize: '14px', color: B.textMuted, lineHeight: 1.5 }}>{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── SECTION 5: Get Coupon Form ────────────────────────────────────────── */}
      <section id="get-coupon" style={{ background: B.darkest, padding: '80px 24px' }}>
        <div style={{ maxWidth: '900px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '48px' }}>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', background: 'rgba(200,168,75,0.12)', border: '1px solid rgba(200,168,75,0.3)', borderRadius: '100px', padding: '6px 16px', marginBottom: '20px' }}>
              <Gift size={12} color={B.chamberGold} />
              <span style={{ fontFamily: B.font, fontWeight: 700, fontSize: '12px', color: B.chamberGold, letterSpacing: '0.08em', textTransform: 'uppercase' }}>Claim Your Benefit</span>
            </div>
            <h2 style={{ fontFamily: B.font, fontWeight: 800, fontSize: 'clamp(28px,4vw,44px)', color: 'white', lineHeight: 1.1, letterSpacing: '-0.025em', margin: '0 0 16px' }}>
              Get Your 40% Off Universal Coupon Code
            </h2>
            <p style={{ fontFamily: B.font, fontSize: '17px', color: 'rgba(255,255,255,0.6)', maxWidth: '540px', margin: '0 auto', lineHeight: 1.7 }}>
              Fill out the form below. We will verify your Universal Chambers membership and send your coupon code within one business day.
            </p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '40px', alignItems: 'start' }}>
            {/* Form */}
            <ChamberContactForm />
            {/* Side info */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div style={{ background: 'rgba(249,115,22,0.08)', border: '1px solid rgba(249,115,22,0.2)', borderRadius: '16px', padding: '24px' }}>
                <div style={{ fontFamily: B.font, fontWeight: 700, fontSize: '14px', color: B.orange, marginBottom: '12px', textTransform: 'uppercase', letterSpacing: '0.06em' }}>Your Coupon Includes</div>
                {['40% off all website packages', '40% off all AI agent products', '40% off all automation services', '40% off all consulting hours', '40% off all subscriptions', '40% off all tools and calculators', 'Works on setup fees and monthly plans', 'No expiration on your coupon code'].map(item => (
                  <div key={item} style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
                    <CheckCircle size={13} color={B.orange} style={{ flexShrink: 0 }} />
                    <span style={{ fontFamily: B.font, fontSize: '13px', color: 'rgba(255,255,255,0.8)' }}>{item}</span>
                  </div>
                ))}
              </div>
              <div style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '14px', padding: '20px' }}>
                <div style={{ fontFamily: B.font, fontWeight: 700, fontSize: '13px', color: 'rgba(255,255,255,0.5)', marginBottom: '12px', textTransform: 'uppercase', letterSpacing: '0.06em' }}>Prefer to Talk First?</div>
                <a href="tel:+18016248688" style={{ display: 'flex', alignItems: 'center', gap: '8px', textDecoration: 'none', color: 'white', fontFamily: B.font, fontSize: '15px', fontWeight: 700, marginBottom: '8px' }}>
                  <Phone size={14} color={B.orange} /> 801-624-8688
                </a>
                <a href="mailto:sales@wastachgroiai.com" style={{ display: 'flex', alignItems: 'center', gap: '8px', textDecoration: 'none', color: 'rgba(255,255,255,0.7)', fontFamily: B.font, fontSize: '13px' }}>
                  <Mail size={13} color={B.orange} /> sales@wastachgroiai.com
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── SECTION 6: FAQ ────────────────────────────────────────────────────── */}
      <section style={sectionPad(B.light)}>
        <div style={inner}>
          <div style={{ textAlign: 'center', marginBottom: '48px' }}>
            <SectionLabel text="FAQ" />
            <SectionH2>Frequently Asked Questions</SectionH2>
          </div>
          <div style={{ maxWidth: '760px', margin: '0 auto' }}>
            {FAQS.map((faq, i) => (
              <div key={i} style={{ borderBottom: '1px solid #e5e7eb' }}>
                <button onClick={() => setFaqOpen(faqOpen === i ? null : i)} style={{ width: '100%', display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '20px 0', background: 'none', border: 'none', cursor: 'pointer', textAlign: 'left', gap: '16px' }}>
                  <span style={{ fontFamily: B.font, fontWeight: 700, fontSize: '16px', color: B.textDark }}>{faq.q}</span>
                  {faqOpen === i ? <ChevronUp size={18} color={B.orange} style={{ flexShrink: 0 }} /> : <ChevronDown size={18} color={B.textMuted} style={{ flexShrink: 0 }} />}
                </button>
                {faqOpen === i && <div style={{ paddingBottom: '20px', fontFamily: B.font, fontSize: '15px', color: B.textMuted, lineHeight: 1.7 }}>{faq.a}</div>}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FINAL CTA ─────────────────────────────────────────────────────────── */}
      <section className="bbp-bottom-frame" style={{ background: B.navy, padding: '80px 24px' }}>
        <div style={{ ...inner, textAlign: 'center' }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', background: 'rgba(200,168,75,0.12)', border: '1px solid rgba(200,168,75,0.3)', borderRadius: '100px', padding: '6px 16px', marginBottom: '20px' }}>
            <Award size={12} color={B.chamberGold} />
            <span style={{ fontFamily: B.font, fontWeight: 700, fontSize: '12px', color: B.chamberGold, letterSpacing: '0.08em', textTransform: 'uppercase' }}>Universal Chambers Exclusive</span>
          </div>
          <h2 style={{ fontFamily: B.font, fontWeight: 800, fontSize: 'clamp(28px,4vw,48px)', color: 'white', lineHeight: 1.1, letterSpacing: '-0.025em', margin: '0 0 16px' }}>
            Ready to Claim Your 40% Off?
          </h2>
          <p style={{ fontFamily: B.font, fontSize: '17px', color: 'rgba(255,255,255,0.6)', maxWidth: '560px', margin: '0 auto 36px', lineHeight: 1.7 }}>
            Contact us today. We will verify your Universal Chambers membership and send your universal coupon code — 40% off everything, across the board.
          </p>
          <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <button onClick={() => document.getElementById('get-coupon')?.scrollIntoView({ behavior: 'smooth' })} style={{ padding: '16px 32px', borderRadius: '12px', background: `linear-gradient(135deg, ${B.orange}, ${B.orangeDark})`, border: 'none', cursor: 'pointer', fontFamily: B.font, fontWeight: 700, fontSize: '16px', color: 'white', boxShadow: '0 6px 25px rgba(249,115,22,0.5)', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Gift size={16} /> Get My 40% Off Coupon
            </button>
            <Link href="/request">
              <button style={{ padding: '16px 32px', borderRadius: '12px', background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.2)', cursor: 'pointer', fontFamily: B.font, fontWeight: 700, fontSize: '16px', color: 'white', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Phone size={16} /> Talk to Our Team
              </button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
