/**
 * /order-graphics — Order PPT Decks & Infographics
 * Self-contained sales + order page for Better Business Partners LLC
 * Pricing: $495 per deck | $495 for 5 infographics
 */
import { useState } from 'react';
import { Link } from 'wouter';
import { CheckCircle, ArrowRight, FileText, Image, Star, ChevronDown, ChevronUp, Send, Phone, Mail } from 'lucide-react';
import { trpc } from '@/lib/trpc';
import { useAuth } from '@/_core/hooks/useAuth';

const FONT = "'Plus Jakarta Sans', sans-serif";
const ORANGE = '#F97316';
const DARK = '#0f0f1a';

// ─── Sample thumbnails ────────────────────────────────────────────────────────
const DECK_SAMPLES = [
  { title: 'Alma AI Intelligence Blueprint', subtitle: '20 slides · AI Strategy', thumb: '/manus-storage/alma-blueprint-cover-01_3589181d.png' },
  { title: 'Loyalty Intelligence Platform', subtitle: 'Customer Loyalty · Data-Driven', thumb: '/manus-storage/loyalty-cover-01_c8d645d5.png' },
  { title: 'Building World-Class Loyalty', subtitle: 'Enterprise Strategy Deck', thumb: '/manus-storage/infographic-3-cover-01_93e72c9f.png' },
  { title: 'Triple-Layer AI Architecture', subtitle: 'BBP LLC · Enterprise Blueprint', thumb: '/manus-storage/bbpllc-cover-1_ca74fd98.png' },
];

const INFOGRAPHIC_SAMPLES = [
  { title: 'AI Sales System Architecture', img: '/manus-storage/infographic-01_5409e070.webp' },
  { title: 'Automation Workflow Blueprint', img: '/manus-storage/infographic-02_c0332135.webp' },
  { title: 'AI Agent Ecosystem Map', img: '/manus-storage/infographic-03_95644b8b.webp' },
  { title: 'Intelligence Layer Architecture', img: '/manus-storage/infographic-04_f0e1f295.webp' },
  { title: 'Data-to-Decision Framework', img: '/manus-storage/infographic-05_92ac339f.webp' },
];

// ─── FAQ ──────────────────────────────────────────────────────────────────────
const FAQS = [
  { q: 'How long does it take to receive my order?', a: 'Most orders are delivered within 3–5 business days. Rush delivery (1–2 business days) is available — just mention it in the notes field.' },
  { q: 'What information do I need to provide?', a: 'For decks: your company name, topic/purpose, key talking points, brand colors, and any existing logos or images. For infographics: the data or concept you want visualized, your brand colors, and any reference examples you like.' },
  { q: 'Can I request revisions?', a: 'Yes — every order includes up to 2 rounds of revisions at no extra charge. Additional revisions are $75 each.' },
  { q: 'What formats will I receive?', a: 'Decks are delivered as editable PowerPoint (.pptx) + PDF. Infographics are delivered as high-resolution PNG + PDF (print-ready).' },
  { q: 'Do you offer custom pricing for larger orders?', a: 'Yes. If you need 3+ decks or 10+ infographics, contact us for a bundle quote. Text 801-624-8688 or email sales@wastachgroiai.com.' },
];

// ─── Order form ───────────────────────────────────────────────────────────────
type ProductType = 'deck' | 'infographic_pack' | 'both';

interface OrderForm {
  name: string;
  email: string;
  phone: string;
  company: string;
  product: ProductType;
  quantity: number;
  topic: string;
  notes: string;
}

const DEFAULT_FORM: OrderForm = {
  name: '',
  email: '',
  phone: '',
  company: '',
  product: 'infographic_pack',
  quantity: 1,
  notes: '',
  topic: '',
};

function calcTotal(form: OrderForm): number {
  const unitPrice = 495;
  return unitPrice * form.quantity;
}

// ─── Main page ────────────────────────────────────────────────────────────────
export default function OrderGraphics() {
  const [form, setForm] = useState<OrderForm>(DEFAULT_FORM);
  const [submitted, setSubmitted] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const { user } = useAuth();

  // Pre-fill from auth if available
  const handleChange = (field: keyof OrderForm, value: string | number) => {
    setForm(f => ({ ...f, [field]: value }));
  };

  const checkoutMutation = trpc.stripe.createGraphicsCheckout.useMutation({
    onSuccess: (data: { url: string | null }) => {
      if (data.url) window.open(data.url, '_blank');
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    checkoutMutation.mutate({
      product: form.product,
      quantity: form.quantity,
      name: form.name,
      email: form.email,
      phone: form.phone,
      company: form.company,
      topic: form.topic,
      notes: form.notes,
    });
  };

  const total = calcTotal(form);
  const productLabel = form.product === 'deck' ? 'Presentation Deck' : form.product === 'infographic_pack' ? '5-Infographic Pack' : 'Deck + Infographic Pack';

  return (
    <div style={{ background: '#f8f7f4', minHeight: '100vh', fontFamily: FONT }}>
      {/* ── HERO ── */}
      <section style={{
        background: `linear-gradient(135deg, ${DARK} 0%, #1a1a2e 100%)`,
        padding: '100px 24px 60px',
        textAlign: 'center',
        position: 'relative',
        overflow: 'hidden',
      }}>
        <div style={{ position: 'absolute', top: '-80px', left: '50%', transform: 'translateX(-50%)', width: '600px', height: '400px', background: 'radial-gradient(ellipse, rgba(249,115,22,0.15) 0%, transparent 70%)', pointerEvents: 'none' }} />
        <div style={{ maxWidth: '720px', margin: '0 auto', position: 'relative' }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', background: 'rgba(249,115,22,0.12)', border: '1px solid rgba(249,115,22,0.3)', borderRadius: '100px', padding: '6px 16px', marginBottom: '20px' }}>
            <Star size={13} color={ORANGE} fill={ORANGE} />
            <span style={{ fontSize: '12px', fontWeight: 700, color: ORANGE, letterSpacing: '0.06em' }}>PROFESSIONAL DESIGN STUDIO</span>
          </div>
          <h1 style={{ fontSize: 'clamp(32px, 5vw, 56px)', fontWeight: 800, color: 'white', lineHeight: 1.1, letterSpacing: '-0.02em', margin: '0 0 16px' }}>
            Decks & Infographics<br />
            <span style={{ background: 'linear-gradient(135deg, #F97316, #fb923c)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
              That Actually Sell
            </span>
          </h1>
          <p style={{ fontSize: '18px', color: 'rgba(255,255,255,0.65)', lineHeight: 1.7, margin: '0 0 32px', maxWidth: '540px', marginLeft: 'auto', marginRight: 'auto' }}>
            AI-powered, professionally designed presentation decks and infographics built around your business. Delivered in 3–5 days.
          </p>
          <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <a href="#order-form" style={{ padding: '14px 28px', borderRadius: '12px', background: 'linear-gradient(135deg, #F97316, #ea580c)', border: 'none', cursor: 'pointer', fontWeight: 700, fontSize: '16px', color: 'white', textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: '8px', boxShadow: '0 6px 25px rgba(249,115,22,0.4)' }}>
              Order Now — $495 <ArrowRight size={16} />
            </a>
            <a href="#samples" style={{ padding: '14px 28px', borderRadius: '12px', background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.15)', cursor: 'pointer', fontWeight: 600, fontSize: '16px', color: 'white', textDecoration: 'none' }}>
              See Samples
            </a>
          </div>
        </div>
      </section>

      {/* ── PACKAGES ── */}
      <section style={{ padding: '64px 24px', background: 'white' }}>
        <div style={{ maxWidth: '900px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '40px' }}>
            <p style={{ fontSize: '12px', fontWeight: 700, color: ORANGE, letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '8px' }}>What You Get</p>
            <h2 style={{ fontSize: 'clamp(24px, 4vw, 36px)', fontWeight: 800, color: DARK, margin: '0 0 12px' }}>Two Products. One Price.</h2>
            <p style={{ fontSize: '16px', color: '#6B7280', maxWidth: '480px', margin: '0 auto' }}>Both are $495 flat — no subscriptions, no hidden fees, no surprises.</p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px' }} className="packages-grid">
            {/* Deck card */}
            <div style={{ borderRadius: '20px', border: '2px solid rgba(249,115,22,0.2)', background: 'linear-gradient(135deg, #fff8f5 0%, #fff 100%)', padding: '32px', position: 'relative', overflow: 'hidden' }}>
              <div style={{ position: 'absolute', top: 0, right: 0, background: ORANGE, color: 'white', fontSize: '11px', fontWeight: 700, padding: '6px 14px', borderBottomLeftRadius: '12px', letterSpacing: '0.05em' }}>$495 FLAT</div>
              <div style={{ width: '48px', height: '48px', borderRadius: '14px', background: 'rgba(249,115,22,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '16px' }}>
                <FileText size={24} color={ORANGE} />
              </div>
              <h3 style={{ fontSize: '22px', fontWeight: 800, color: DARK, margin: '0 0 8px' }}>Presentation Deck</h3>
              <p style={{ fontSize: '14px', color: '#6B7280', lineHeight: 1.6, margin: '0 0 20px' }}>A fully designed, branded PowerPoint deck built around your topic — pitch deck, sales deck, investor deck, training deck, or anything else.</p>
              <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 24px' }}>
                {['15–25 professionally designed slides', 'Custom branded to your colors & logo', 'Editable .pptx + PDF delivered', 'Up to 2 rounds of revisions', 'Delivered in 3–5 business days'].map(f => (
                  <li key={f} style={{ display: 'flex', alignItems: 'flex-start', gap: '8px', marginBottom: '8px', fontSize: '14px', color: '#374151' }}>
                    <CheckCircle size={15} color="#22C55E" style={{ flexShrink: 0, marginTop: '1px' }} />
                    {f}
                  </li>
                ))}
              </ul>
              <a href="#order-form" onClick={() => handleChange('product', 'deck')} style={{ display: 'block', textAlign: 'center', padding: '13px', borderRadius: '10px', background: 'linear-gradient(135deg, #F97316, #ea580c)', color: 'white', fontWeight: 700, fontSize: '15px', textDecoration: 'none', boxShadow: '0 4px 15px rgba(249,115,22,0.3)' }}>
                Order My Deck — $495
              </a>
            </div>

            {/* Infographic card */}
            <div style={{ borderRadius: '20px', border: '2px solid rgba(99,102,241,0.2)', background: 'linear-gradient(135deg, #f5f5ff 0%, #fff 100%)', padding: '32px', position: 'relative', overflow: 'hidden' }}>
              <div style={{ position: 'absolute', top: 0, right: 0, background: '#6366F1', color: 'white', fontSize: '11px', fontWeight: 700, padding: '6px 14px', borderBottomLeftRadius: '12px', letterSpacing: '0.05em' }}>$495 FLAT</div>
              <div style={{ width: '48px', height: '48px', borderRadius: '14px', background: 'rgba(99,102,241,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '16px' }}>
                <Image size={24} color="#6366F1" />
              </div>
              <h3 style={{ fontSize: '22px', fontWeight: 800, color: DARK, margin: '0 0 8px' }}>5-Infographic Pack</h3>
              <p style={{ fontSize: '14px', color: '#6B7280', lineHeight: 1.6, margin: '0 0 20px' }}>Five custom infographics designed for your brand — perfect for social media, sales decks, websites, email campaigns, or print materials.</p>
              <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 24px' }}>
                {['5 custom-designed infographics', 'Your branding, colors & data', 'High-res PNG + PDF (print-ready)', 'Up to 2 rounds of revisions', 'Delivered in 3–5 business days'].map(f => (
                  <li key={f} style={{ display: 'flex', alignItems: 'flex-start', gap: '8px', marginBottom: '8px', fontSize: '14px', color: '#374151' }}>
                    <CheckCircle size={15} color="#22C55E" style={{ flexShrink: 0, marginTop: '1px' }} />
                    {f}
                  </li>
                ))}
              </ul>
              <a href="#order-form" onClick={() => handleChange('product', 'infographic_pack')} style={{ display: 'block', textAlign: 'center', padding: '13px', borderRadius: '10px', background: 'linear-gradient(135deg, #6366F1, #4f46e5)', color: 'white', fontWeight: 700, fontSize: '15px', textDecoration: 'none', boxShadow: '0 4px 15px rgba(99,102,241,0.3)' }}>
                Order My Infographics — $495
              </a>
            </div>
          </div>

          {/* Bundle note */}
          <div style={{ textAlign: 'center', marginTop: '20px', padding: '16px', background: '#f9fafb', borderRadius: '12px', border: '1px solid #e5e7eb' }}>
            <span style={{ fontSize: '14px', color: '#6B7280' }}>Want both? Order the <strong style={{ color: DARK }}>Deck + Infographic Pack bundle</strong> below — or text us at </span>
            <a href="sms:+18016248688" style={{ color: ORANGE, fontWeight: 700, textDecoration: 'none' }}>801-624-8688</a>
            <span style={{ fontSize: '14px', color: '#6B7280' }}> for custom pricing.</span>
          </div>
        </div>
      </section>

      {/* ── SAMPLES ── */}
      <section id="samples" style={{ padding: '64px 24px', background: '#f8f7f4' }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '40px' }}>
            <p style={{ fontSize: '12px', fontWeight: 700, color: ORANGE, letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '8px' }}>Real Work</p>
            <h2 style={{ fontSize: 'clamp(22px, 3.5vw, 32px)', fontWeight: 800, color: DARK, margin: 0 }}>Sample Decks & Infographics</h2>
          </div>

          {/* Deck samples */}
          <h3 style={{ fontSize: '16px', fontWeight: 700, color: DARK, marginBottom: '16px' }}>📊 Presentation Decks</h3>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '16px', marginBottom: '40px' }} className="samples-grid-4">
            {DECK_SAMPLES.map(d => (
              <div key={d.title} style={{ borderRadius: '12px', overflow: 'hidden', border: '1px solid #e5e7eb', background: 'white', boxShadow: '0 2px 8px rgba(0,0,0,0.06)' }}>
                <div style={{ aspectRatio: '16/9', overflow: 'hidden', background: '#1a1a2e' }}>
                  <img src={d.thumb} alt={d.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                </div>
                <div style={{ padding: '12px' }}>
                  <div style={{ fontSize: '12px', fontWeight: 700, color: DARK, marginBottom: '3px' }}>{d.title}</div>
                  <div style={{ fontSize: '11px', color: '#9CA3AF' }}>{d.subtitle}</div>
                </div>
              </div>
            ))}
          </div>

          {/* Infographic samples */}
          <h3 style={{ fontSize: '16px', fontWeight: 700, color: DARK, marginBottom: '16px' }}>🎨 Infographics</h3>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: '12px' }} className="samples-grid-5">
            {INFOGRAPHIC_SAMPLES.map(i => (
              <div key={i.title} style={{ borderRadius: '12px', overflow: 'hidden', border: '1px solid #e5e7eb', background: 'white', boxShadow: '0 2px 8px rgba(0,0,0,0.06)' }}>
                <div style={{ aspectRatio: '3/4', overflow: 'hidden', background: '#f3f4f6' }}>
                  <img src={i.img} alt={i.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                </div>
                <div style={{ padding: '10px' }}>
                  <div style={{ fontSize: '11px', fontWeight: 600, color: DARK }}>{i.title}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── ORDER FORM ── */}
      <section id="order-form" style={{ padding: '64px 24px', background: 'white' }}>
        <div style={{ maxWidth: '680px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '40px' }}>
            <p style={{ fontSize: '12px', fontWeight: 700, color: ORANGE, letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '8px' }}>Place Your Order</p>
            <h2 style={{ fontSize: 'clamp(24px, 4vw, 36px)', fontWeight: 800, color: DARK, margin: '0 0 12px' }}>Ready to Get Started?</h2>
            <p style={{ fontSize: '15px', color: '#6B7280' }}>Fill out the form below and we'll send you a payment link + confirmation within 1 business hour.</p>
          </div>

          {submitted ? (
            <div style={{ textAlign: 'center', padding: '48px 32px', background: '#f0fdf4', borderRadius: '20px', border: '1px solid #bbf7d0' }}>
              <CheckCircle size={48} color="#22C55E" style={{ marginBottom: '16px' }} />
              <h3 style={{ fontSize: '24px', fontWeight: 800, color: DARK, margin: '0 0 8px' }}>Order Received!</h3>
              <p style={{ fontSize: '15px', color: '#6B7280', margin: '0 0 24px' }}>We'll send you a payment link and confirmation within 1 business hour. Check your email at <strong>{form.email}</strong>.</p>
              <p style={{ fontSize: '14px', color: '#9CA3AF' }}>Questions? Text us at <a href="sms:+18016248688" style={{ color: ORANGE, fontWeight: 700 }}>801-624-8688</a></p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} style={{ background: '#f9fafb', borderRadius: '20px', padding: '36px', border: '1px solid #e5e7eb' }}>
              {/* Product selector */}
              <div style={{ marginBottom: '24px' }}>
                <label style={{ display: 'block', fontSize: '13px', fontWeight: 700, color: DARK, marginBottom: '10px' }}>What would you like to order? *</label>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '10px' }} className="product-selector-grid">
                  {([
                    { value: 'infographic_pack', label: '5 Infographics', price: '$495', icon: '🎨' },
                    { value: 'deck', label: 'Presentation Deck', price: '$495', icon: '📊' },
                    { value: 'both', label: 'Both', price: '$990', icon: '🚀' },
                  ] as const).map(opt => (
                    <button
                      key={opt.value}
                      type="button"
                      onClick={() => handleChange('product', opt.value)}
                      style={{
                        padding: '14px 10px',
                        borderRadius: '12px',
                        border: `2px solid ${form.product === opt.value ? ORANGE : '#e5e7eb'}`,
                        background: form.product === opt.value ? 'rgba(249,115,22,0.06)' : 'white',
                        cursor: 'pointer',
                        textAlign: 'center',
                        transition: 'all 0.15s ease',
                      }}
                    >
                      <div style={{ fontSize: '20px', marginBottom: '4px' }}>{opt.icon}</div>
                      <div style={{ fontSize: '12px', fontWeight: 700, color: DARK }}>{opt.label}</div>
                      <div style={{ fontSize: '13px', fontWeight: 800, color: ORANGE }}>{opt.price}</div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Quantity */}
              <div style={{ marginBottom: '20px' }}>
                <label style={{ display: 'block', fontSize: '13px', fontWeight: 700, color: DARK, marginBottom: '8px' }}>
                  Quantity <span style={{ color: '#9CA3AF', fontWeight: 400 }}>(how many {form.product === 'deck' ? 'decks' : form.product === 'infographic_pack' ? 'packs' : 'bundles'}?)</span>
                </label>
                <select
                  value={form.quantity}
                  onChange={e => handleChange('quantity', parseInt(e.target.value))}
                  style={{ width: '100%', padding: '11px 14px', borderRadius: '10px', border: '1px solid #d1d5db', fontSize: '14px', background: 'white', color: DARK }}
                >
                  {[1, 2, 3, 4, 5].map(n => (
                    <option key={n} value={n}>{n} × {productLabel} = ${(495 * (form.product === 'both' ? 2 : 1) * n).toLocaleString()}</option>
                  ))}
                </select>
              </div>

              {/* Contact fields */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px', marginBottom: '14px' }} className="form-grid-2">
                {([
                  { field: 'name', label: 'Your Name *', placeholder: 'Jane Smith', type: 'text' },
                  { field: 'company', label: 'Company Name', placeholder: 'Acme Corp', type: 'text' },
                  { field: 'email', label: 'Email Address *', placeholder: 'jane@company.com', type: 'email' },
                  { field: 'phone', label: 'Phone / Text', placeholder: '(555) 000-0000', type: 'tel' },
                ] as const).map(({ field, label, placeholder, type }) => (
                  <div key={field}>
                    <label style={{ display: 'block', fontSize: '12px', fontWeight: 700, color: DARK, marginBottom: '6px' }}>{label}</label>
                    <input
                      type={type}
                      value={form[field]}
                      onChange={e => handleChange(field, e.target.value)}
                      placeholder={placeholder}
                      required={label.includes('*')}
                      style={{ width: '100%', padding: '10px 13px', borderRadius: '9px', border: '1px solid #d1d5db', fontSize: '14px', boxSizing: 'border-box', background: 'white', color: DARK }}
                    />
                  </div>
                ))}
              </div>

              {/* Topic */}
              <div style={{ marginBottom: '14px' }}>
                <label style={{ display: 'block', fontSize: '12px', fontWeight: 700, color: DARK, marginBottom: '6px' }}>Topic / Purpose *</label>
                <input
                  type="text"
                  value={form.topic}
                  onChange={e => handleChange('topic', e.target.value)}
                  placeholder={form.product === 'deck' ? 'e.g. Sales pitch for enterprise SaaS prospects' : 'e.g. 5 infographics about our AI lead generation process'}
                  required
                  style={{ width: '100%', padding: '10px 13px', borderRadius: '9px', border: '1px solid #d1d5db', fontSize: '14px', boxSizing: 'border-box', background: 'white', color: DARK }}
                />
              </div>

              {/* Notes */}
              <div style={{ marginBottom: '24px' }}>
                <label style={{ display: 'block', fontSize: '12px', fontWeight: 700, color: DARK, marginBottom: '6px' }}>Additional Notes</label>
                <textarea
                  value={form.notes}
                  onChange={e => handleChange('notes', e.target.value)}
                  placeholder="Brand colors, reference examples, key messages, rush delivery request, etc."
                  rows={3}
                  style={{ width: '100%', padding: '10px 13px', borderRadius: '9px', border: '1px solid #d1d5db', fontSize: '14px', resize: 'vertical', boxSizing: 'border-box', background: 'white', color: DARK }}
                />
              </div>

              {/* Total + submit */}
              <div style={{ background: 'white', borderRadius: '12px', padding: '16px 20px', marginBottom: '16px', border: '1px solid #e5e7eb', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <div style={{ fontSize: '12px', color: '#9CA3AF', marginBottom: '2px' }}>Order Total</div>
                  <div style={{ fontSize: '24px', fontWeight: 800, color: DARK }}>${total.toLocaleString()}</div>
                </div>
                <div style={{ fontSize: '12px', color: '#6B7280', textAlign: 'right' }}>
                  {form.quantity} × {productLabel}<br />
                  <span style={{ color: '#22C55E', fontWeight: 600 }}>✓ Delivered in 3–5 business days</span>
                </div>
              </div>

              <button
                type="submit"
                disabled={checkoutMutation.isPending}
                style={{
                  width: '100%',
                  padding: '15px',
                  borderRadius: '12px',
                  background: checkoutMutation.isPending ? '#9CA3AF' : 'linear-gradient(135deg, #F97316, #ea580c)',
                  border: 'none',
                  cursor: checkoutMutation.isPending ? 'not-allowed' : 'pointer',
                  fontFamily: FONT,
                  fontWeight: 800,
                  fontSize: '16px',
                  color: 'white',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '8px',
                  boxShadow: '0 6px 20px rgba(249,115,22,0.35)',
                }}
              >
                {checkoutMutation.isPending ? 'Redirecting to Checkout...' : <>Proceed to Secure Checkout <ArrowRight size={16} /></>}
              </button>
              {checkoutMutation.isError && (
                <p style={{ color: '#EF4444', fontSize: '13px', textAlign: 'center', marginTop: '10px' }}>
                  Something went wrong. Please try again or text us at 801-624-8688.
                </p>
              )}
              <p style={{ fontSize: '12px', color: '#9CA3AF', textAlign: 'center', marginTop: '12px' }}>
                🔒 Secure payment via Stripe · No subscription · One-time payment
              </p>
            </form>
          )}
        </div>
      </section>

      {/* ── FAQ ── */}
      <section style={{ padding: '64px 24px', background: '#f8f7f4' }}>
        <div style={{ maxWidth: '680px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '36px' }}>
            <h2 style={{ fontSize: 'clamp(22px, 3.5vw, 30px)', fontWeight: 800, color: DARK, margin: 0 }}>Frequently Asked Questions</h2>
          </div>
          {FAQS.map((faq, i) => (
            <div key={i} style={{ borderBottom: '1px solid #e5e7eb', paddingBottom: '0' }}>
              <button
                onClick={() => setOpenFaq(openFaq === i ? null : i)}
                style={{ width: '100%', display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '18px 0', background: 'none', border: 'none', cursor: 'pointer', textAlign: 'left' }}
              >
                <span style={{ fontSize: '15px', fontWeight: 700, color: DARK }}>{faq.q}</span>
                {openFaq === i ? <ChevronUp size={18} color="#9CA3AF" /> : <ChevronDown size={18} color="#9CA3AF" />}
              </button>
              {openFaq === i && (
                <p style={{ fontSize: '14px', color: '#6B7280', lineHeight: 1.7, margin: '0 0 18px', paddingRight: '24px' }}>{faq.a}</p>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* ── CONTACT STRIP ── */}
      <section style={{ padding: '40px 24px', background: DARK, textAlign: 'center' }}>
        <p style={{ fontSize: '15px', color: 'rgba(255,255,255,0.7)', margin: '0 0 16px' }}>Have questions before ordering? Reach out directly.</p>
        <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap' }}>
          <a href="sms:+18016248688" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '11px 20px', borderRadius: '10px', background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.15)', color: 'white', textDecoration: 'none', fontSize: '14px', fontWeight: 600 }}>
            <Phone size={15} /> Text 801-624-8688
          </a>
          <a href="mailto:sales@wastachgroiai.com" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '11px 20px', borderRadius: '10px', background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.15)', color: 'white', textDecoration: 'none', fontSize: '14px', fontWeight: 600 }}>
            <Mail size={15} /> sales@wastachgroiai.com
          </a>
        </div>
      </section>
      <style>{`
        @media (max-width: 700px) {
          .packages-grid { grid-template-columns: 1fr !important; }
          .samples-grid-4 { grid-template-columns: repeat(2, 1fr) !important; }
          .samples-grid-5 { grid-template-columns: repeat(2, 1fr) !important; }
          .form-grid-2 { grid-template-columns: 1fr !important; }
          .product-selector-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  );
}
