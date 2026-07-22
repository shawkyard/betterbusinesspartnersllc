/**
 * RoiCalculatorPage — Dedicated, focused page for the conversion-lift ROI calculator.
 *
 * One screen, one job: show prospects exactly how many dollars they are leaving on
 * the table at their current conversion rate, and what audience-specific
 * personalization gets them.
 */
import { Link } from 'wouter';
import ROICalculator from '@/components/ROICalculator';
import { useScan } from '@/contexts/ScanContext';

const FONT = "'Plus Jakarta Sans', sans-serif";
const ORANGE = '#F97316';
const WHITE = '#ffffff';
const DARK = '#080810';

export default function RoiCalculatorPage() {
  const { openScan } = useScan();

  return (
    <div style={{ background: DARK, minHeight: '100vh', paddingTop: 88, paddingBottom: 80, fontFamily: FONT }}>
      <section style={{ padding: '24px 24px 16px' }}>
        <div style={{ maxWidth: 880, margin: '0 auto', textAlign: 'center' }}>
          <div
            style={{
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
            }}
          >
            ROI Calculator
          </div>
          <h1
            style={{
              fontFamily: FONT,
              fontWeight: 900,
              fontSize: 'clamp(28px, 4vw, 44px)',
              lineHeight: 1.1,
              letterSpacing: '-0.025em',
              color: WHITE,
              margin: '0 0 14px',
            }}
          >
            From <span style={{ color: ORANGE }}>2% → 6%</span> conversion.
            <br />Same traffic. Triple the revenue.
          </h1>
          <p
            style={{
              fontFamily: FONT,
              fontSize: 17,
              color: 'rgba(255,255,255,0.7)',
              lineHeight: 1.6,
              maxWidth: 640,
              margin: '0 auto 24px',
            }}
          >
            Audience-specific landing pages — one for each ICP you serve — turn the same visitors into
            3–4× more customers. Plug your real numbers in and see the lift.
          </p>
        </div>
      </section>

      <section style={{ padding: '8px 24px 32px' }}>
        <ROICalculator variant="dark" showCTA />
      </section>

      {/* How it works, condensed */}
      <section style={{ padding: '32px 24px' }}>
        <div
          style={{
            maxWidth: 880,
            margin: '0 auto',
            background: '#0d0d1f',
            border: '1px solid rgba(255,255,255,0.08)',
            borderRadius: 20,
            padding: 28,
          }}
        >
          <h2
            style={{
              fontFamily: FONT,
              fontWeight: 900,
              fontSize: 22,
              color: WHITE,
              margin: '0 0 12px',
            }}
          >
            Why does this work?
          </h2>
          <p
            style={{
              fontFamily: FONT,
              fontSize: 15,
              color: 'rgba(255,255,255,0.7)',
              lineHeight: 1.65,
              margin: 0,
            }}
          >
            Generic homepages talk to everyone the same way and convert 1–2%. Audience-specific
            sales pages — built for each customer segment, with their pain, their value props, and their
            call to action — routinely lift conversion to 4–8% on the same traffic. That’s customer
            journey orchestration: the right page for the right ICP at the right moment.
          </p>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 12, marginTop: 18 }} className="roi-pillars">
            {[
              { t: 'ICP-matched pages', d: 'A separate page for each customer segment — headline, pain, value, CTA.' },
              { t: 'Journey orchestration', d: 'Every visitor is routed to the page that speaks their language.' },
              { t: 'Free executive audit', d: 'We hand-review your site and ship a written plan in 24 hours.' },
            ].map((p) => (
              <div
                key={p.t}
                style={{
                  background: 'rgba(255,255,255,0.04)',
                  border: '1px solid rgba(255,255,255,0.06)',
                  borderRadius: 12,
                  padding: 14,
                }}
              >
                <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 14, color: WHITE }}>{p.t}</div>
                <div style={{ fontFamily: FONT, fontSize: 13, color: 'rgba(255,255,255,0.6)', marginTop: 6, lineHeight: 1.5 }}>{p.d}</div>
              </div>
            ))}
          </div>

          <div style={{ display: 'flex', gap: 12, marginTop: 22, flexWrap: 'wrap' }}>
            <button
              onClick={() => openScan()}
              style={{
                flex: '1 1 220px',
                padding: '14px 22px',
                borderRadius: 12,
                background: `linear-gradient(135deg, ${ORANGE}, #ea580c)`,
                border: 'none',
                cursor: 'pointer',
                fontFamily: FONT,
                fontWeight: 800,
                fontSize: 15,
                color: WHITE,
                boxShadow: '0 8px 22px rgba(249,115,22,0.45)',
              }}
            >
              Get my free audit →
            </button>
            <Link
              href="/start"
              style={{
                flex: '1 1 200px',
                textAlign: 'center' as const,
                padding: '14px 22px',
                borderRadius: 12,
                background: WHITE,
                textDecoration: 'none',
                fontFamily: FONT,
                fontWeight: 800,
                fontSize: 15,
                color: DARK,
              }}
            >
              Start now — $495 down
            </Link>
          </div>
        </div>
      </section>

      <style>{`
        @media (max-width: 720px) {
          .roi-pillars { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  );
}
