/**
 * WhyAudiencePages — The core concept page.
 * Provocative question → pain → value props → ROI → CTA.
 */
import { Link } from 'wouter';
import { useScan } from '@/contexts/ScanContext';
import ROICalculator from '@/components/ROICalculator';

const FONT = "'Plus Jakarta Sans', sans-serif";
const ORANGE = '#F97316';
const ORANGE_DARK = '#ea580c';
const WHITE = '#ffffff';
const DARK = '#080810';

const PAIN_POINTS = [
  'A first-time homebuyer and a real-estate investor land on the SAME page — neither converts.',
  'Your generic "Contact Us" form gets ignored because nothing on the page felt personal.',
  'You spend on ads to drive traffic, then watch 98% of that traffic bounce.',
  'You have 6 customer types but exactly one homepage trying to cover all of them.',
];

const VALUE_PROPS = [
  { t: 'Audience-specific sales pages', d: 'Each ICP gets a dedicated page with their own headline, pain framing, value props, social proof, and CTA.' },
  { t: 'Customer journey orchestration', d: 'Every visitor is routed to the page that speaks their language. No more one-page-fits-nobody.' },
  { t: 'Conversion lift, measured', d: 'Customers routinely see 2% → 4–8% conversion on the same traffic. We track it monthly.' },
  { t: 'Higher engagement', d: 'When a page feels written for them, visitors stay longer, scroll further, and actually fill out the form.' },
  { t: 'Better ad ROI', d: 'Audience-matched landing pages turn paid traffic into customers instead of bounces. Same ad spend, more revenue.' },
  { t: 'Personalization at scale', d: 'Add a new ICP whenever you launch a new service, location, or buyer segment. The system grows with you.' },
];

export default function WhyAudiencePages() {
  const { openScan } = useScan();

  return (
    <div style={{ background: DARK, minHeight: '100vh', paddingTop: 88, paddingBottom: 80, fontFamily: FONT }}>
      {/* HERO — provocative */}
      <section style={{ padding: '24px 24px 32px' }}>
        <div style={{ maxWidth: 880, margin: '0 auto', textAlign: 'center' }}>
          <div style={pill}>The Core Idea</div>
          <h1 style={h1}>
            Why is your website talking to <span style={{ color: ORANGE }}>everyone the same way?</span>
          </h1>
          <p style={sub}>
            Your customers buy for different reasons. The page that converts a homebuyer
            is not the page that converts an investor. Most websites pretend they are.
          </p>
          <div style={{ display: 'flex', gap: 10, justifyContent: 'center', flexWrap: 'wrap', marginTop: 20 }}>
            <button onClick={() => openScan()} style={ctaOrange}>Get my free audit →</button>
            <Link href="/start" style={ctaWhite}>Start now — $495 down</Link>
          </div>
        </div>
      </section>

      {/* PAIN */}
      <section style={{ padding: '24px 24px' }}>
        <div style={{ maxWidth: 880, margin: '0 auto' }}>
          <h2 style={h2}>Recognize any of these?</h2>
          <div style={{ display: 'grid', gap: 10 }}>
            {PAIN_POINTS.map((p) => (
              <div
                key={p}
                style={{
                  background: 'rgba(220,38,38,0.06)',
                  border: '1px solid rgba(220,38,38,0.18)',
                  borderRadius: 12,
                  padding: '14px 18px',
                  fontFamily: FONT,
                  fontSize: 15,
                  color: 'rgba(255,255,255,0.85)',
                  lineHeight: 1.55,
                  display: 'flex',
                  gap: 10,
                  alignItems: 'flex-start',
                }}
              >
                <span style={{ color: '#ef4444', fontWeight: 900, marginTop: 1 }}>✕</span>
                <span>{p}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* VALUE PROPS */}
      <section style={{ padding: '32px 24px' }}>
        <div style={{ maxWidth: 980, margin: '0 auto' }}>
          <h2 style={h2}>What audience-specific pages do for you</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 14 }} className="why-grid">
            {VALUE_PROPS.map((v) => (
              <div
                key={v.t}
                style={{
                  background: '#0d0d1f',
                  border: '1px solid rgba(255,255,255,0.08)',
                  borderRadius: 14,
                  padding: 18,
                }}
              >
                <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 16, color: WHITE, marginBottom: 6 }}>{v.t}</div>
                <div style={{ fontFamily: FONT, fontSize: 13.5, color: 'rgba(255,255,255,0.65)', lineHeight: 1.6 }}>{v.d}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ROI block */}
      <section style={{ padding: '32px 24px' }}>
        <div style={{ maxWidth: 980, margin: '0 auto', textAlign: 'center' as const }}>
          <h2 style={h2}>The math is brutal — in your favor</h2>
          <p style={sub}>
            Generic homepage: 2% conversion. Audience pages: 6% conversion. Same traffic.
            That’s the difference between a website that costs you money and a website that pays for itself.
          </p>
        </div>
        <div style={{ marginTop: 18 }}>
          <ROICalculator variant="dark" showCTA={false} />
        </div>
      </section>

      {/* CTA */}
      <section style={{ padding: '32px 24px 48px' }}>
        <div
          style={{
            maxWidth: 980,
            margin: '0 auto',
            background: `linear-gradient(135deg, ${ORANGE}, ${ORANGE_DARK})`,
            borderRadius: 20,
            padding: 30,
            textAlign: 'center',
            color: WHITE,
          }}
        >
          <h2 style={{ fontFamily: FONT, fontSize: 28, fontWeight: 900, margin: '0 0 8px', lineHeight: 1.15 }}>
            Ready to stop talking to everyone the same way?
          </h2>
          <p style={{ fontFamily: FONT, fontSize: 16, opacity: 0.95, margin: '0 0 18px' }}>
            Free executive audit + written plan in 24 hours. Alma replies personally.
          </p>
          <div style={{ display: 'flex', gap: 10, justifyContent: 'center', flexWrap: 'wrap' }}>
            <button onClick={() => openScan()} style={ctaWhiteOnOrange}>Get my free audit →</button>
            <Link href="/start" style={ctaDarkOnOrange}>Start now — $495 down</Link>
          </div>
        </div>
      </section>

      <style>{`
        @media (max-width: 900px) {
          .why-grid { grid-template-columns: repeat(2, 1fr) !important; }
        }
        @media (max-width: 600px) {
          .why-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  );
}

const pill: React.CSSProperties = {
  display: 'inline-block',
  background: 'rgba(249,115,22,0.12)',
  border: '1px solid rgba(249,115,22,0.3)',
  borderRadius: 100,
  padding: '5px 14px',
  fontFamily: FONT,
  fontWeight: 800,
  fontSize: 12,
  letterSpacing: '0.1em',
  color: ORANGE,
  textTransform: 'uppercase',
  marginBottom: 18,
};
const h1: React.CSSProperties = {
  fontFamily: FONT,
  fontWeight: 900,
  fontSize: 'clamp(28px, 4.5vw, 50px)',
  lineHeight: 1.05,
  letterSpacing: '-0.03em',
  color: WHITE,
  margin: '0 0 16px',
};
const h2: React.CSSProperties = {
  fontFamily: FONT,
  fontWeight: 900,
  fontSize: 'clamp(22px, 3vw, 30px)',
  letterSpacing: '-0.02em',
  color: WHITE,
  margin: '0 0 18px',
  textAlign: 'center',
};
const sub: React.CSSProperties = {
  fontFamily: FONT,
  fontSize: 17,
  color: 'rgba(255,255,255,0.7)',
  lineHeight: 1.6,
  maxWidth: 720,
  margin: '0 auto',
};
const ctaOrange: React.CSSProperties = {
  padding: '14px 22px',
  borderRadius: 12,
  background: `linear-gradient(135deg, ${ORANGE}, ${ORANGE_DARK})`,
  border: 'none',
  cursor: 'pointer',
  fontFamily: FONT,
  fontWeight: 800,
  fontSize: 15,
  color: WHITE,
  boxShadow: '0 8px 22px rgba(249,115,22,0.45)',
};
const ctaWhite: React.CSSProperties = {
  padding: '14px 22px',
  borderRadius: 12,
  background: WHITE,
  textDecoration: 'none',
  fontFamily: FONT,
  fontWeight: 800,
  fontSize: 15,
  color: DARK,
  display: 'inline-block',
};
const ctaWhiteOnOrange: React.CSSProperties = {
  padding: '14px 22px',
  borderRadius: 12,
  background: WHITE,
  border: 'none',
  cursor: 'pointer',
  fontFamily: FONT,
  fontWeight: 800,
  fontSize: 15,
  color: ORANGE_DARK,
};
const ctaDarkOnOrange: React.CSSProperties = {
  padding: '14px 22px',
  borderRadius: 12,
  background: DARK,
  textDecoration: 'none',
  fontFamily: FONT,
  fontWeight: 800,
  fontSize: 15,
  color: WHITE,
  display: 'inline-block',
};
