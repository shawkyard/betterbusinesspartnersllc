/**
 * AudienceShowcase
 *
 * One reusable section that renders a single industry "before/after" funnel:
 *   - Eyebrow with the industry label
 *   - Headline + sub-headline + the pain line
 *   - Left:  a faux generic homepage mockup ("their one page")
 *   - Right: a 12-page deck listing the dedicated audience pages we'd build
 *   - CTA strip: Free Audit (primary) / Order Now (Stripe) / Talk First
 *
 * Colors and content are driven entirely by the AudienceShowcaseExample data
 * file so each instance feels distinct without duplicating layout code.
 */
import { useState } from 'react';
import { Link } from 'wouter';
import { ArrowRight, CheckCircle2, FileText, Phone } from 'lucide-react';
import { useScan } from '@/contexts/ScanContext';
import type { AudienceShowcaseExample } from '@/data/audienceShowcaseExamples';

const FONT = "'Plus Jakarta Sans', sans-serif";
const ORANGE = '#F97316';

interface Props {
  example: AudienceShowcaseExample;
  /** index for alternating background color */
  index: number;
  /** click handler for "Order Now" priority Stripe checkout */
  onOrderNow?: () => void;
  /** Are we currently waiting for a Stripe checkout url? Controls the button label. */
  orderLoading?: boolean;
}

export default function AudienceShowcase({ example, index, onOrderNow, orderLoading }: Props) {
  const { openScan } = useScan();
  const [hoverCard, setHoverCard] = useState<number | null>(null);

  const isAlt = index % 2 === 1;
  const bg = isAlt ? '#0a0a14' : '#ffffff';
  const surface = isAlt ? 'rgba(255,255,255,0.04)' : '#ffffff';
  const surfaceBorder = isAlt ? 'rgba(255,255,255,0.08)' : '#e5e7eb';
  const fg = isAlt ? '#ffffff' : '#111827';
  const muted = isAlt ? 'rgba(255,255,255,0.62)' : '#4b5563';
  const subtle = isAlt ? 'rgba(255,255,255,0.45)' : '#6b7280';

  return (
    <section
      id={example.id}
      style={{
        background: bg,
        borderTop: `1px solid ${isAlt ? 'rgba(255,255,255,0.06)' : '#e5e7eb'}`,
        padding: '88px 24px 96px',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Soft accent glow */}
      <div
        aria-hidden
        style={{
          position: 'absolute',
          top: '-160px',
          right: '-160px',
          width: '560px',
          height: '560px',
          background: `radial-gradient(circle, ${example.accent}26 0%, transparent 65%)`,
          pointerEvents: 'none',
        }}
      />
      <div
        aria-hidden
        style={{
          position: 'absolute',
          bottom: '-200px',
          left: '-160px',
          width: '480px',
          height: '480px',
          background: `radial-gradient(circle, ${example.accentLight}1f 0%, transparent 65%)`,
          pointerEvents: 'none',
        }}
      />

      <div style={{ maxWidth: '1240px', margin: '0 auto', position: 'relative', zIndex: 1 }}>
        {/* Eyebrow + Headline */}
        <div style={{ textAlign: 'center', marginBottom: '40px' }}>
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              background: `${example.accent}1a`,
              border: `1px solid ${example.accent}55`,
              borderRadius: '100px',
              padding: '6px 16px',
              marginBottom: '18px',
            }}
          >
            <span
              style={{
                width: '7px',
                height: '7px',
                background: example.accent,
                borderRadius: '50%',
                display: 'inline-block',
              }}
            />
            <span
              style={{
                fontFamily: FONT,
                fontWeight: 800,
                fontSize: '12px',
                color: example.accent,
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
              }}
            >
              {example.industryLabel}
            </span>
          </div>
          <h2
            style={{
              fontFamily: FONT,
              fontWeight: 900,
              fontSize: 'clamp(1.8rem, 3.2vw, 2.6rem)',
              lineHeight: 1.12,
              letterSpacing: '-0.025em',
              color: fg,
              margin: '0 0 16px',
              maxWidth: '880px',
              marginInline: 'auto',
            }}
          >
            {example.headline}
          </h2>
          <p
            style={{
              fontFamily: FONT,
              fontSize: '17px',
              color: muted,
              lineHeight: 1.65,
              margin: '0 auto',
              maxWidth: '720px',
            }}
          >
            {example.subheadline}
          </p>
        </div>

        {/* Two-column showcase */}
        <div
          className="audience-showcase-grid"
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1.4fr',
            gap: '40px',
            alignItems: 'start',
          }}
        >
          {/* ───── LEFT: their generic homepage ───── */}
          <div>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
                marginBottom: '14px',
              }}
            >
              <div
                style={{
                  width: '24px',
                  height: '24px',
                  borderRadius: '50%',
                  background: '#dc2626',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#fff',
                  fontWeight: 900,
                  fontSize: '11px',
                }}
              >
                ✕
              </div>
              <span
                style={{
                  fontFamily: FONT,
                  fontWeight: 800,
                  fontSize: '12px',
                  color: '#dc2626',
                  letterSpacing: '0.12em',
                  textTransform: 'uppercase',
                }}
              >
                Today: One generic page
              </span>
            </div>

            {/* Browser mockup */}
            <div
              style={{
                borderRadius: '14px',
                overflow: 'hidden',
                boxShadow: isAlt
                  ? '0 12px 40px rgba(0,0,0,0.6)'
                  : '0 12px 40px rgba(0,0,0,0.12)',
                border: isAlt
                  ? '1px solid rgba(255,255,255,0.1)'
                  : '1px solid #e5e7eb',
                background: '#ffffff',
              }}
            >
              {/* Chrome */}
              <div
                style={{
                  background: '#e8e8e8',
                  padding: '8px 12px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                }}
              >
                <span style={{ width: '10px', height: '10px', background: '#ff5f57', borderRadius: '50%' }} />
                <span style={{ width: '10px', height: '10px', background: '#febc2e', borderRadius: '50%' }} />
                <span style={{ width: '10px', height: '10px', background: '#28c840', borderRadius: '50%' }} />
                <div
                  style={{
                    flex: 1,
                    background: '#fff',
                    borderRadius: '4px',
                    padding: '3px 10px',
                    marginLeft: '8px',
                    border: '1px solid #d1d5db',
                  }}
                >
                  <span style={{ fontFamily: 'monospace', fontSize: '10px', color: '#6b7280' }}>
                    {example.exampleUrl}
                  </span>
                </div>
              </div>
              {/* Nav */}
              <div
                style={{
                  background: '#1f2937',
                  padding: '10px 16px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                }}
              >
                <span
                  style={{
                    fontFamily: FONT,
                    fontWeight: 800,
                    fontSize: '13px',
                    color: '#fff',
                  }}
                >
                  {example.exampleBusinessName}
                </span>
                <div style={{ display: 'flex', gap: '14px' }}>
                  {['Home', 'About', 'Services', 'Contact'].map(n => (
                    <span
                      key={n}
                      style={{
                        fontFamily: FONT,
                        fontSize: '10px',
                        color: 'rgba(255,255,255,0.7)',
                      }}
                    >
                      {n}
                    </span>
                  ))}
                </div>
              </div>
              {/* Hero copy block */}
              <div style={{ background: '#f3f4f6', padding: '24px 18px' }}>
                <div
                  style={{
                    fontFamily: FONT,
                    fontWeight: 800,
                    fontSize: '17px',
                    color: '#111827',
                    lineHeight: 1.3,
                    marginBottom: '10px',
                  }}
                >
                  Welcome to {example.exampleBusinessName}
                </div>
                <div
                  style={{
                    fontFamily: FONT,
                    fontSize: '11px',
                    color: '#6b7280',
                    lineHeight: 1.6,
                    marginBottom: '16px',
                  }}
                >
                  {example.genericPagePain}
                </div>
                <div style={{ display: 'flex', gap: '8px' }}>
                  <div
                    style={{
                      background: '#1f2937',
                      borderRadius: '5px',
                      padding: '7px 14px',
                      fontFamily: FONT,
                      fontSize: '10px',
                      color: '#fff',
                      fontWeight: 700,
                    }}
                  >
                    Contact Us
                  </div>
                  <div
                    style={{
                      background: '#fff',
                      borderRadius: '5px',
                      padding: '7px 14px',
                      border: '1px solid #d1d5db',
                      fontFamily: FONT,
                      fontSize: '10px',
                      color: '#374151',
                      fontWeight: 600,
                    }}
                  >
                    Learn More
                  </div>
                </div>
              </div>
              {/* Generic feature row */}
              <div
                style={{
                  background: '#fff',
                  padding: '14px 16px',
                  borderTop: '1px solid #f3f4f6',
                  display: 'grid',
                  gridTemplateColumns: 'repeat(3, 1fr)',
                  gap: '8px',
                }}
              >
                {['Quality', 'Service', 'Trust'].map(s => (
                  <div
                    key={s}
                    style={{
                      background: '#f9fafb',
                      borderRadius: '6px',
                      padding: '10px 6px',
                      textAlign: 'center',
                      border: '1px solid #e5e7eb',
                      fontFamily: FONT,
                      fontSize: '9px',
                      color: '#6b7280',
                      fontWeight: 600,
                    }}
                  >
                    {s}
                  </div>
                ))}
              </div>
            </div>

            <div
              style={{
                marginTop: '14px',
                background: isAlt ? 'rgba(220,38,38,0.08)' : 'rgba(220,38,38,0.05)',
                border: '1px solid rgba(220,38,38,0.25)',
                borderRadius: '10px',
                padding: '12px 14px',
                fontFamily: FONT,
                fontSize: '13px',
                color: isAlt ? 'rgba(255,255,255,0.78)' : '#374151',
                lineHeight: 1.55,
              }}
            >
              <strong style={{ color: '#dc2626' }}>The problem:</strong> One page tries to sell every audience. Nobody feels spoken to. Conversion stays flat.
            </div>
          </div>

          {/* ───── RIGHT: deck of audience pages ───── */}
          <div>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                marginBottom: '14px',
                gap: '12px',
                flexWrap: 'wrap',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <div
                  style={{
                    width: '24px',
                    height: '24px',
                    borderRadius: '50%',
                    background: '#16a34a',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: '#fff',
                    fontWeight: 900,
                    fontSize: '11px',
                  }}
                >
                  ✓
                </div>
                <span
                  style={{
                    fontFamily: FONT,
                    fontWeight: 800,
                    fontSize: '12px',
                    color: '#16a34a',
                    letterSpacing: '0.12em',
                    textTransform: 'uppercase',
                  }}
                >
                  After: {example.audiencePages.length} dedicated audience pages
                </span>
              </div>
              <span
                style={{
                  fontFamily: FONT,
                  fontSize: '12px',
                  color: subtle,
                  fontWeight: 600,
                }}
              >
                Each one has its own hook, its own proof, its own CTA.
              </span>
            </div>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))',
                gap: '12px',
              }}
            >
              {example.audiencePages.map((page, i) => {
                const hover = hoverCard === i;
                return (
                  <div
                    key={page.title}
                    onMouseEnter={() => setHoverCard(i)}
                    onMouseLeave={() => setHoverCard(null)}
                    style={{
                      background: surface,
                      border: `1px solid ${hover ? example.accent : surfaceBorder}`,
                      borderRadius: '12px',
                      padding: '14px 14px 16px',
                      transition: 'all 0.2s ease',
                      transform: hover ? 'translateY(-3px)' : 'none',
                      boxShadow: hover
                        ? `0 14px 30px ${example.accent}26`
                        : isAlt
                          ? '0 2px 8px rgba(0,0,0,0.3)'
                          : '0 2px 8px rgba(0,0,0,0.04)',
                      cursor: 'default',
                      position: 'relative',
                    }}
                  >
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        marginBottom: '8px',
                      }}
                    >
                      <span
                        style={{
                          fontFamily: FONT,
                          fontSize: '10px',
                          fontWeight: 800,
                          color: example.accent,
                          letterSpacing: '0.1em',
                          textTransform: 'uppercase',
                        }}
                      >
                        Page {String(i + 1).padStart(2, '0')}
                      </span>
                      <span style={{ fontSize: '15px' }}>{page.emoji ?? '•'}</span>
                    </div>
                    <div
                      style={{
                        fontFamily: FONT,
                        fontWeight: 800,
                        fontSize: '14px',
                        color: fg,
                        lineHeight: 1.3,
                        marginBottom: '6px',
                      }}
                    >
                      {page.title}
                    </div>
                    <div
                      style={{
                        fontFamily: FONT,
                        fontSize: '12px',
                        color: muted,
                        lineHeight: 1.5,
                      }}
                    >
                      {page.hook}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* CTA strip */}
        <div
          style={{
            marginTop: '40px',
            padding: '24px 28px',
            borderRadius: '18px',
            background: isAlt
              ? `linear-gradient(135deg, ${example.accent}33, ${example.accentLight}1f)`
              : `linear-gradient(135deg, ${example.accent}14, ${example.accentLight}0f)`,
            border: `1px solid ${example.accent}55`,
            display: 'flex',
            alignItems: 'center',
            gap: '20px',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
          }}
        >
          <div style={{ flex: '1 1 360px', minWidth: '260px' }}>
            <div
              style={{
                fontFamily: FONT,
                fontWeight: 800,
                fontSize: '15px',
                color: fg,
                marginBottom: '4px',
                letterSpacing: '-0.01em',
              }}
            >
              {example.closeLine}
            </div>
            <div
              style={{
                fontFamily: FONT,
                fontSize: '13px',
                color: muted,
              }}
            >
              Free executive audit + 1–2 sample audience pages, hand-reviewed by Alma. 24-hour turnaround.
            </div>
          </div>

          <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
            <button
              onClick={() => openScan()}
              style={{
                padding: '12px 20px',
                borderRadius: '10px',
                background: `linear-gradient(135deg, ${ORANGE}, #ea580c)`,
                border: 'none',
                cursor: 'pointer',
                fontFamily: FONT,
                fontWeight: 800,
                fontSize: '14px',
                color: '#fff',
                boxShadow: `0 6px 20px rgba(249,115,22,0.4)`,
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
              }}
            >
              <FileText size={15} /> Get My Free Audit
            </button>
            {onOrderNow && (
              <button
                onClick={onOrderNow}
                disabled={orderLoading}
                style={{
                  padding: '12px 20px',
                  borderRadius: '10px',
                  background: isAlt ? 'rgba(255,255,255,0.08)' : '#0d1b2a',
                  border: isAlt ? '1px solid rgba(255,255,255,0.18)' : '1px solid #0d1b2a',
                  cursor: orderLoading ? 'wait' : 'pointer',
                  fontFamily: FONT,
                  fontWeight: 800,
                  fontSize: '14px',
                  color: '#fff',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                  opacity: orderLoading ? 0.7 : 1,
                }}
              >
                <CheckCircle2 size={15} /> {orderLoading ? 'Opening checkout…' : 'Order Now — Priority'}
              </button>
            )}
            <Link
              href="/contact"
              style={{
                padding: '12px 18px',
                borderRadius: '10px',
                background: 'transparent',
                border: `1px solid ${isAlt ? 'rgba(255,255,255,0.25)' : '#d1d5db'}`,
                fontFamily: FONT,
                fontWeight: 700,
                fontSize: '14px',
                color: fg,
                textDecoration: 'none',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
              }}
            >
              <Phone size={14} /> Talk First <ArrowRight size={13} />
            </Link>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .audience-showcase-grid {
            grid-template-columns: 1fr !important;
            gap: 28px !important;
          }
        }
      `}</style>
    </section>
  );
}
