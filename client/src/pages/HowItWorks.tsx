/**
 * HowItWorks — Dedicated process page.
 * The 4-step audience-personalization workflow:
 *   1. Free executive audit
 *   2. We map your ICPs and customer journey
 *   3. We build audience-specific sales pages
 *   4. You measure the conversion lift
 *
 * Adobe Experience Cloud-flavored language: ICP, personalization, journey orchestration.
 */
import { useScan } from '@/contexts/ScanContext';
import { Link } from 'wouter';

const FONT = "'Plus Jakarta Sans', sans-serif";
const ORANGE = '#F97316';
const ORANGE_DARK = '#ea580c';
const WHITE = '#ffffff';
const DARK = '#080810';

const STEPS = [
  {
    n: '01',
    t: 'Free Executive Audit',
    d: 'Send your URL. Within 24 hours you get a written, founder-reviewed report identifying every audience your current site is failing to convert and a personalization plan for each one.',
    bullets: ['No card required', '24-hour turnaround', 'Hand-reviewed by Alma — no bot output'],
  },
  {
    n: '02',
    t: 'ICP & Customer Journey Map',
    d: 'We define each Ideal Customer Profile (ICP) you serve, the questions they ask, the objections they raise, and the path they need to take from first click to closed sale.',
    bullets: ['One ICP, one page', 'Pain → proof → value → CTA framework', 'Journey orchestration across the site'],
  },
  {
    n: '03',
    t: 'Audience-Specific Sales Pages',
    d: 'We build separate, beautifully written sales pages for each ICP — each with its own headline, pain framing, value props, social proof, and conversion-focused call to action. Routed automatically so every visitor lands on the page that speaks their language.',
    bullets: ['Premium copy + design', 'AI chatbot trained on your business', 'SEO-aligned page structure'],
  },
  {
    n: '04',
    t: 'Measure the Lift',
    d: 'Most generic homepages convert 1–2%. Audience-specific pages routinely move that to 4–8%. We track it, you see it, and we keep refining month over month inside your subscription.',
    bullets: ['Monthly conversion reports', '2 strategy hours / month included', 'Add new ICP pages anytime'],
  },
];

export default function HowItWorks() {
  const { openScan } = useScan();

  return (
    <div style={{ background: DARK, minHeight: '100vh', paddingTop: 88, paddingBottom: 80, fontFamily: FONT }}>
      <section style={{ padding: '24px 24px 32px' }}>
        <div style={{ maxWidth: 980, margin: '0 auto', textAlign: 'center' }}>
          <div style={pill}>How It Works</div>
          <h1 style={h1Style}>
            Audience personalization, <span style={{ color: ORANGE }}>in 4 steps.</span>
          </h1>
          <p style={subStyle}>
            We don’t guess. We map your ICPs, build a dedicated sales page for each one, and orchestrate
            the customer journey so every visitor sees the version of your business that matters to them.
          </p>
        </div>
      </section>

      <section style={{ padding: '0 24px 24px' }}>
        <div style={{ maxWidth: 980, margin: '0 auto', display: 'grid', gap: 16 }}>
          {STEPS.map((s) => (
            <div
              key={s.n}
              style={{
                background: '#0d0d1f',
                border: '1px solid rgba(255,255,255,0.08)',
                borderRadius: 18,
                padding: 26,
                display: 'grid',
                gridTemplateColumns: '80px 1fr',
                gap: 20,
                alignItems: 'flex-start',
              }}
              className="hiw-step"
            >
              <div
                style={{
                  fontFamily: FONT,
                  fontWeight: 900,
                  fontSize: 36,
                  color: ORANGE,
                  letterSpacing: '-0.04em',
                  lineHeight: 1,
                }}
              >
                {s.n}
              </div>
              <div>
                <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 22, color: WHITE, marginBottom: 8 }}>{s.t}</div>
                <p style={{ fontFamily: FONT, fontSize: 15, color: 'rgba(255,255,255,0.7)', lineHeight: 1.65, margin: '0 0 12px' }}>
                  {s.d}
                </p>
                <ul style={{ margin: 0, padding: 0, listStyle: 'none', display: 'flex', gap: 14, flexWrap: 'wrap' }}>
                  {s.bullets.map((b) => (
                    <li
                      key={b}
                      style={{
                        fontFamily: FONT,
                        fontSize: 13,
                        color: 'rgba(255,255,255,0.85)',
                        background: 'rgba(249,115,22,0.1)',
                        border: '1px solid rgba(249,115,22,0.25)',
                        borderRadius: 100,
                        padding: '5px 12px',
                      }}
                    >
                      {b}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section style={{ padding: '24px 24px 48px' }}>
        <div
          style={{
            maxWidth: 980,
            margin: '0 auto',
            background: `linear-gradient(135deg, ${ORANGE}, ${ORANGE_DARK})`,
            borderRadius: 20,
            padding: 28,
            textAlign: 'center',
            color: WHITE,
          }}
        >
          <h2 style={{ fontFamily: FONT, fontSize: 28, fontWeight: 900, margin: '0 0 8px', lineHeight: 1.15 }}>
            Want this applied to your site?
          </h2>
          <p style={{ fontFamily: FONT, fontSize: 16, opacity: 0.95, margin: '0 0 18px' }}>
            Free executive audit + written plan in 24 hours. Alma replies personally.
          </p>
          <div style={{ display: 'flex', gap: 10, justifyContent: 'center', flexWrap: 'wrap' }}>
            <button onClick={() => openScan()} style={ctaWhite}>Get my free audit →</button>
            <Link href="/start" style={ctaDark}>Start now — $495 down</Link>
          </div>
        </div>
      </section>

      <style>{`
        @media (max-width: 720px) {
          .hiw-step { grid-template-columns: 1fr !important; }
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
const h1Style: React.CSSProperties = {
  fontFamily: FONT,
  fontWeight: 900,
  fontSize: 'clamp(28px, 4vw, 44px)',
  lineHeight: 1.1,
  letterSpacing: '-0.025em',
  color: WHITE,
  margin: '0 0 14px',
};
const subStyle: React.CSSProperties = {
  fontFamily: FONT,
  fontSize: 17,
  color: 'rgba(255,255,255,0.7)',
  lineHeight: 1.6,
  maxWidth: 720,
  margin: '0 auto',
};
const ctaWhite: React.CSSProperties = {
  padding: '14px 22px',
  borderRadius: 12,
  background: WHITE,
  border: 'none',
  cursor: 'pointer',
  fontFamily: FONT,
  fontWeight: 800,
  fontSize: 15,
  color: ORANGE_DARK,
  boxShadow: '0 6px 18px rgba(0,0,0,0.18)',
};
const ctaDark: React.CSSProperties = {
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
