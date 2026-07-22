/**
 * PricingSection — Reusable pricing component
 * All pricing data is imported from @shared/pricing (single source of truth).
 * Use the `variant` prop to choose the display style.
 */

import { Link } from 'wouter';
import { ArrowRight, CheckCircle, Zap, Star } from 'lucide-react';
import {
  PRICES,
  PRODUCTS,
  ANNUAL_BONUS,
  fmt,
  getWebsiteProduct,
  getAnnualProduct,
  getAgentProducts,
  type PricingProduct,
} from '@shared/pricing';

// ─── Types ────────────────────────────────────────────────────────────────────
export type PricingSectionVariant =
  | 'full'          // Full pricing page layout (hero + all cards)
  | 'compact'       // Homepage compact strip (3 key numbers)
  | 'agent-grid'    // Agent add-on grid (all agents)
  | 'service-card'  // Single service page card
  | 'annual-banner' // Annual bonus banner
  | 'checkout-cta'  // Bottom CTA block with pricing summary
  | 'hero-strip';   // Inline hero price strip (badge style)

interface PricingSectionProps {
  variant?: PricingSectionVariant;
  /** For 'service-card' variant — which product to show */
  productId?: string;
  /** Override CTA label */
  ctaLabel?: string;
  /** Override CTA destination */
  ctaDestination?: string;
  /** Show annual bonus banner below */
  showAnnualBonus?: boolean;
  /** Dark background mode */
  dark?: boolean;
  /** Callback for checkout button (overrides link navigation) */
  onCheckout?: (productId: string) => void;
}

// ─── Shared Styles ────────────────────────────────────────────────────────────
const FONT = "'Plus Jakarta Sans', sans-serif";
const ORANGE = '#F97316';
const NAVY = '#0d0d1f';

// ─── Annual Bonus Banner ──────────────────────────────────────────────────────
export function AnnualBonusBanner({ dark = false }: { dark?: boolean }) {
  return (
    <div style={{
      background: dark
        ? 'linear-gradient(135deg, rgba(249,115,22,0.15) 0%, rgba(124,58,237,0.15) 100%)'
        : 'linear-gradient(135deg, #fff7ed 0%, #faf5ff 100%)',
      border: `1.5px solid ${ORANGE}`,
      borderRadius: '14px',
      padding: '16px 24px',
      display: 'flex',
      alignItems: 'center',
      gap: '14px',
      flexWrap: 'wrap',
    }}>
      <div style={{
        background: ORANGE,
        borderRadius: '8px',
        padding: '4px 10px',
        fontFamily: FONT,
        fontWeight: 800,
        fontSize: '11px',
        color: 'white',
        letterSpacing: '0.06em',
        textTransform: 'uppercase' as const,
        flexShrink: 0,
      }}>
        Annual Bonus
      </div>
      <div style={{
        fontFamily: FONT,
        fontSize: '14px',
        fontWeight: 600,
        color: dark ? 'rgba(255,255,255,0.9)' : '#1a1a2e',
        flex: 1,
        minWidth: '200px',
      }}>
        {ANNUAL_BONUS.badge}
      </div>
      <Link href="/pricing" style={{ textDecoration: 'none', flexShrink: 0 }}>
        <button style={{
          background: ORANGE,
          border: 'none',
          borderRadius: '8px',
          padding: '8px 16px',
          fontFamily: FONT,
          fontWeight: 700,
          fontSize: '13px',
          color: 'white',
          cursor: 'pointer',
          display: 'flex',
          alignItems: 'center',
          gap: '6px',
        }}>
          Get Annual Bonus <ArrowRight size={13} />
        </button>
      </Link>
    </div>
  );
}

// ─── Hero Strip Variant ───────────────────────────────────────────────────────
export function HeroPriceStrip() {
  const product = getWebsiteProduct();
  return (
    <div style={{
      display: 'inline-flex',
      alignItems: 'center',
      gap: '8px',
      background: 'rgba(249,115,22,0.12)',
      border: '1px solid rgba(249,115,22,0.35)',
      borderRadius: '100px',
      padding: '7px 18px',
      fontFamily: FONT,
      fontWeight: 700,
      fontSize: '13px',
      color: ORANGE,
      letterSpacing: '0.04em',
    }}>
      <Zap size={13} fill={ORANGE} />
      AI WEBSITE SALES SYSTEM — {fmt(product.setupPrice!)} SETUP + {fmt(product.monthlyPrice!)}/MO
    </div>
  );
}

// ─── Compact Stats Strip (Homepage) ──────────────────────────────────────────
export function CompactPriceStrip({ dark = false }: { dark?: boolean }) {
  const product = getWebsiteProduct();
  const annual = getAnnualProduct();
  const stats = [
    { val: fmt(product.setupPrice!), label: `Setup Fee (was $2,500+)` },
    { val: `${fmt(product.monthlyPrice!)}/mo`, label: `Per Month (was $997+)` },
    { val: fmt(annual.annualPrice!), label: `Pay 1 Year Upfront — Setup Waived` },
    { val: '24 hrs', label: 'First Draft Delivered' },
  ];
  const textColor = dark ? 'white' : '#1a1a2e';
  const subColor = dark ? 'rgba(255,255,255,0.5)' : '#6B7280';
  const borderColor = dark ? 'rgba(255,255,255,0.08)' : '#e5e7eb';
  return (
    <div style={{
      display: 'grid',
      gridTemplateColumns: 'repeat(4, 1fr)',
      gap: '1px',
      background: borderColor,
      borderRadius: '16px',
      overflow: 'hidden',
      border: `1px solid ${borderColor}`,
    }}>
      {stats.map((s, i) => (
        <div key={i} style={{
          background: dark ? 'rgba(255,255,255,0.04)' : 'white',
          padding: '18px 16px',
          textAlign: 'center',
        }}>
          <div style={{
            fontFamily: FONT,
            fontWeight: 800,
            fontSize: 'clamp(20px, 2.5vw, 28px)',
            color: ORANGE,
            lineHeight: 1,
            marginBottom: '4px',
          }}>{s.val}</div>
          <div style={{
            fontFamily: FONT,
            fontSize: '11px',
            color: subColor,
            fontWeight: 500,
            lineHeight: 1.3,
          }}>{s.label}</div>
        </div>
      ))}
    </div>
  );
}

// ─── Single Product Card ──────────────────────────────────────────────────────
function ProductCard({
  product,
  dark = false,
  onCheckout,
}: {
  product: PricingProduct;
  dark?: boolean;
  onCheckout?: (id: string) => void;
}) {
  const bg = dark ? 'rgba(255,255,255,0.05)' : 'white';
  const border = dark ? 'rgba(255,255,255,0.1)' : '#e5e7eb';
  const textColor = dark ? 'white' : '#1a1a2e';
  const subColor = dark ? 'rgba(255,255,255,0.55)' : '#6B7280';

  const handleCta = () => {
    if (onCheckout) {
      onCheckout(product.id);
    }
  };

  return (
    <div style={{
      background: bg,
      border: `1px solid ${border}`,
      borderRadius: '20px',
      padding: '28px 24px',
      display: 'flex',
      flexDirection: 'column',
      position: 'relative',
      overflow: 'hidden',
    }}>
      {/* Sales tag */}
      {product.salesTag && (
        <div style={{
          position: 'absolute',
          top: '16px',
          right: '16px',
          background: ORANGE,
          borderRadius: '6px',
          padding: '3px 9px',
          fontFamily: FONT,
          fontWeight: 700,
          fontSize: '10px',
          color: 'white',
          letterSpacing: '0.05em',
          textTransform: 'uppercase' as const,
        }}>{product.salesTag}</div>
      )}

      {/* Badge */}
      {product.badge && (
        <div style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '5px',
          background: 'rgba(249,115,22,0.12)',
          border: '1px solid rgba(249,115,22,0.3)',
          borderRadius: '100px',
          padding: '4px 10px',
          fontFamily: FONT,
          fontWeight: 700,
          fontSize: '10px',
          color: ORANGE,
          letterSpacing: '0.06em',
          marginBottom: '12px',
          width: 'fit-content',
        }}>
          <Star size={9} fill={ORANGE} /> {product.badge}
        </div>
      )}

      {/* Name */}
      <div style={{
        fontFamily: FONT,
        fontWeight: 800,
        fontSize: '18px',
        color: textColor,
        marginBottom: '6px',
        paddingRight: product.salesTag ? '90px' : '0',
      }}>{product.name}</div>

      {/* Description */}
      <div style={{
        fontFamily: FONT,
        fontSize: '13.5px',
        color: subColor,
        lineHeight: 1.6,
        marginBottom: '18px',
      }}>{product.shortDescription}</div>

      {/* Price */}
      <div style={{ marginBottom: '20px' }}>
        {product.setupPrice !== null && (
          <div style={{ display: 'flex', alignItems: 'baseline', gap: '4px', marginBottom: '4px' }}>
            <span style={{ fontFamily: FONT, fontWeight: 900, fontSize: '32px', color: ORANGE }}>
              {fmt(product.setupPrice)}
            </span>
            <span style={{ fontFamily: FONT, fontSize: '13px', color: subColor }}>setup</span>
          </div>
        )}
        {product.monthlyPrice !== null && (
          <div style={{ display: 'flex', alignItems: 'baseline', gap: '4px' }}>
            <span style={{ fontFamily: FONT, fontWeight: 800, fontSize: '22px', color: textColor }}>
              {fmt(product.monthlyPrice)}
            </span>
            <span style={{ fontFamily: FONT, fontSize: '13px', color: subColor }}>/month</span>
          </div>
        )}
        {product.annualPrice !== null && product.setupPrice === null && (
          <div style={{ display: 'flex', alignItems: 'baseline', gap: '4px' }}>
            <span style={{ fontFamily: FONT, fontWeight: 900, fontSize: '32px', color: ORANGE }}>
              {fmt(product.annualPrice)}
            </span>
            <span style={{ fontFamily: FONT, fontSize: '13px', color: subColor }}>flat / year</span>
          </div>
        )}
      </div>

      {/* Features */}
      {product.features.length > 0 && (
        <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 20px', flex: 1 }}>
          {product.features.map((f, i) => (
            <li key={i} style={{
              display: 'flex',
              alignItems: 'flex-start',
              gap: '8px',
              fontFamily: FONT,
              fontSize: '13px',
              color: subColor,
              marginBottom: '7px',
              lineHeight: 1.4,
            }}>
              <CheckCircle size={13} color='#22C55E' style={{ flexShrink: 0, marginTop: '1px' }} />
              {f}
            </li>
          ))}
        </ul>
      )}

      {/* CTA */}
      {onCheckout ? (
        <button
          onClick={handleCta}
          style={{
            padding: '13px 20px',
            borderRadius: '12px',
            background: `linear-gradient(135deg, ${ORANGE}, #ea580c)`,
            border: 'none',
            cursor: 'pointer',
            fontFamily: FONT,
            fontWeight: 700,
            fontSize: '14px',
            color: 'white',
            boxShadow: '0 4px 16px rgba(249,115,22,0.35)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '7px',
            width: '100%',
          }}
        >
          {product.ctaLabel} <ArrowRight size={14} />
        </button>
      ) : (
        <Link href={product.ctaDestination} style={{ textDecoration: 'none' }}>
          <button style={{
            padding: '13px 20px',
            borderRadius: '12px',
            background: `linear-gradient(135deg, ${ORANGE}, #ea580c)`,
            border: 'none',
            cursor: 'pointer',
            fontFamily: FONT,
            fontWeight: 700,
            fontSize: '14px',
            color: 'white',
            boxShadow: '0 4px 16px rgba(249,115,22,0.35)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '7px',
            width: '100%',
          }}>
            {product.ctaLabel} <ArrowRight size={14} />
          </button>
        </Link>
      )}
    </div>
  );
}

// ─── Agent Grid Variant ───────────────────────────────────────────────────────
export function AgentPricingGrid({
  dark = false,
  onCheckout,
  showAnnualBonus = true,
}: {
  dark?: boolean;
  onCheckout?: (id: string) => void;
  showAnnualBonus?: boolean;
}) {
  const agents = getAgentProducts();
  const textColor = dark ? 'white' : '#1a1a2e';
  const subColor = dark ? 'rgba(255,255,255,0.55)' : '#6B7280';

  return (
    <div>
      {/* Header */}
      <div style={{ textAlign: 'center', marginBottom: '32px' }}>
        <p style={{
          fontFamily: FONT,
          fontSize: '12px',
          fontWeight: 700,
          color: ORANGE,
          letterSpacing: '0.08em',
          textTransform: 'uppercase' as const,
          marginBottom: '8px',
        }}>AI Agent Add-Ons</p>
        <h2 style={{
          fontFamily: FONT,
          fontWeight: 800,
          fontSize: 'clamp(24px, 3vw, 36px)',
          color: textColor,
          margin: '0 0 10px',
          letterSpacing: '-0.02em',
        }}>
          Standard AI Agents — {fmt(PRICES.AGENT_SETUP)} Down + {fmt(PRICES.AGENT_MONTHLY)}/mo Each
        </h2>
        <p style={{ fontFamily: FONT, fontSize: '15px', color: subColor, maxWidth: '520px', margin: '0 auto' }}>
          Add any agent to your website plan. Each agent handles a specific part of your sales process automatically.
        </p>
      </div>

      {/* Annual bonus banner */}
      {showAnnualBonus && (
        <div style={{ marginBottom: '28px' }}>
          <AnnualBonusBanner dark={dark} />
        </div>
      )}

      {/* Grid */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
        gap: '20px',
      }}>
        {agents.map((agent) => (
          <ProductCard key={agent.id} product={agent} dark={dark} onCheckout={onCheckout} />
        ))}
      </div>

      {/* Fine print */}
      <p style={{
        fontFamily: FONT,
        fontSize: '12px',
        color: subColor,
        textAlign: 'center',
        marginTop: '24px',
        lineHeight: 1.6,
        maxWidth: '600px',
        margin: '24px auto 0',
      }}>
        {ANNUAL_BONUS.finePrint}
      </p>
    </div>
  );
}

// ─── Full Pricing Page Layout ─────────────────────────────────────────────────
export function FullPricingLayout({
  dark = false,
  onWebsiteCheckout,
  onAnnualCheckout,
  onAgentCheckout,
}: {
  dark?: boolean;
  onWebsiteCheckout?: () => void;
  onAnnualCheckout?: () => void;
  onAgentCheckout?: (id: string) => void;
}) {
  const website = getWebsiteProduct();
  const annual = getAnnualProduct();
  const textColor = dark ? 'white' : '#1a1a2e';
  const subColor = dark ? 'rgba(255,255,255,0.55)' : '#6B7280';

  return (
    <div>
      {/* Website Package */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gap: '20px',
        marginBottom: '20px',
      }} className="pricing-main-grid">
        {/* Monthly card */}
        <div style={{
          background: dark ? 'rgba(255,255,255,0.05)' : 'white',
          border: `1px solid ${dark ? 'rgba(255,255,255,0.1)' : '#e5e7eb'}`,
          borderRadius: '20px',
          padding: '32px 28px',
        }}>
          <p style={{ fontFamily: FONT, fontSize: '12px', fontWeight: 700, color: ORANGE, letterSpacing: '0.08em', textTransform: 'uppercase' as const, marginBottom: '8px' }}>
            Monthly Plan
          </p>
          <h3 style={{ fontFamily: FONT, fontWeight: 800, fontSize: '22px', color: textColor, margin: '0 0 8px' }}>
            {website.name}
          </h3>
          <p style={{ fontFamily: FONT, fontSize: '14px', color: subColor, margin: '0 0 20px', lineHeight: 1.6 }}>
            {website.shortDescription}
          </p>
          <div style={{ marginBottom: '24px' }}>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: '6px', marginBottom: '6px' }}>
              <span style={{ fontFamily: FONT, fontWeight: 900, fontSize: '42px', color: ORANGE }}>{fmt(PRICES.WEBSITE_SETUP)}</span>
              <span style={{ fontFamily: FONT, fontSize: '14px', color: subColor }}>setup</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: '6px' }}>
              <span style={{ fontFamily: FONT, fontWeight: 800, fontSize: '28px', color: textColor }}>{fmt(PRICES.WEBSITE_MONTHLY)}</span>
              <span style={{ fontFamily: FONT, fontSize: '14px', color: subColor }}>/month</span>
            </div>
          </div>
          <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 24px' }}>
            {website.features.map((f, i) => (
              <li key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '8px', fontFamily: FONT, fontSize: '13.5px', color: subColor, marginBottom: '8px', lineHeight: 1.4 }}>
                <CheckCircle size={14} color='#22C55E' style={{ flexShrink: 0, marginTop: '1px' }} />
                {f}
              </li>
            ))}
          </ul>
          {onWebsiteCheckout ? (
            <button onClick={onWebsiteCheckout} style={{ width: '100%', padding: '14px', borderRadius: '12px', background: `linear-gradient(135deg, ${ORANGE}, #ea580c)`, border: 'none', cursor: 'pointer', fontFamily: FONT, fontWeight: 700, fontSize: '15px', color: 'white', boxShadow: '0 4px 16px rgba(249,115,22,0.35)', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
              {website.ctaLabel} <ArrowRight size={15} />
            </button>
          ) : (
            <Link href={website.ctaDestination} style={{ textDecoration: 'none' }}>
              <button style={{ width: '100%', padding: '14px', borderRadius: '12px', background: `linear-gradient(135deg, ${ORANGE}, #ea580c)`, border: 'none', cursor: 'pointer', fontFamily: FONT, fontWeight: 700, fontSize: '15px', color: 'white', boxShadow: '0 4px 16px rgba(249,115,22,0.35)', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
                {website.ctaLabel} <ArrowRight size={15} />
              </button>
            </Link>
          )}
        </div>

        {/* Annual card */}
        <div style={{
          background: dark ? 'linear-gradient(135deg, #1a1a2e 0%, #16213e 100%)' : 'linear-gradient(135deg, #1a1a2e 0%, #16213e 100%)',
          border: `2px solid ${ORANGE}`,
          borderRadius: '20px',
          padding: '32px 28px',
          position: 'relative',
          overflow: 'hidden',
        }}>
          <div style={{ position: 'absolute', top: '16px', right: '16px', background: '#22C55E', borderRadius: '8px', padding: '4px 10px', fontFamily: FONT, fontWeight: 800, fontSize: '11px', color: 'white', letterSpacing: '0.06em' }}>
            BEST VALUE
          </div>
          <p style={{ fontFamily: FONT, fontSize: '12px', fontWeight: 700, color: ORANGE, letterSpacing: '0.08em', textTransform: 'uppercase' as const, marginBottom: '8px' }}>
            Pay Upfront &amp; Save
          </p>
          <h3 style={{ fontFamily: FONT, fontWeight: 800, fontSize: '22px', color: 'white', margin: '0 0 8px' }}>
            Annual Website Plan
          </h3>
          <div style={{ marginBottom: '8px' }}>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: '6px' }}>
              <span style={{ fontFamily: FONT, fontWeight: 900, fontSize: '42px', color: ORANGE }}>{fmt(PRICES.WEBSITE_ANNUAL)}</span>
              <span style={{ fontFamily: FONT, fontSize: '14px', color: 'rgba(255,255,255,0.5)' }}>flat</span>
            </div>
            <div style={{ fontFamily: FONT, fontSize: '12px', color: 'rgba(255,255,255,0.4)', textDecoration: 'line-through', marginBottom: '4px' }}>
              Was: {fmt(PRICES.WEBSITE_SETUP)} setup + {fmt(PRICES.WEBSITE_MONTHLY)} × 12 = {fmt(PRICES.WEBSITE_SETUP + PRICES.WEBSITE_MONTHLY * 12)}
            </div>
            <div style={{ fontFamily: FONT, fontSize: '14px', color: '#22C55E', fontWeight: 700 }}>
              Save over $1,000 — setup fee waived + 2 months free
            </div>
          </div>
          <ul style={{ listStyle: 'none', padding: 0, margin: '16px 0 24px' }}>
            {annual.features.map((f, i) => (
              <li key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '8px', fontFamily: FONT, fontSize: '13.5px', color: 'rgba(255,255,255,0.7)', marginBottom: '8px', lineHeight: 1.4 }}>
                <CheckCircle size={14} color='#22C55E' style={{ flexShrink: 0, marginTop: '1px' }} />
                {f}
              </li>
            ))}
          </ul>
          {onAnnualCheckout ? (
            <button onClick={onAnnualCheckout} style={{ width: '100%', padding: '14px', borderRadius: '12px', background: `linear-gradient(135deg, ${ORANGE}, #ea580c)`, border: 'none', cursor: 'pointer', fontFamily: FONT, fontWeight: 700, fontSize: '15px', color: 'white', boxShadow: '0 6px 24px rgba(249,115,22,0.45)', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
              {annual.ctaLabel} <ArrowRight size={15} />
            </button>
          ) : (
            <Link href={annual.ctaDestination} style={{ textDecoration: 'none' }}>
              <button style={{ width: '100%', padding: '14px', borderRadius: '12px', background: `linear-gradient(135deg, ${ORANGE}, #ea580c)`, border: 'none', cursor: 'pointer', fontFamily: FONT, fontWeight: 700, fontSize: '15px', color: 'white', boxShadow: '0 6px 24px rgba(249,115,22,0.45)', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
                {annual.ctaLabel} <ArrowRight size={15} />
              </button>
            </Link>
          )}
        </div>
      </div>

      {/* Agent grid */}
      <AgentPricingGrid dark={dark} onCheckout={onAgentCheckout} showAnnualBonus />

      <style>{`
        @media (max-width: 768px) {
          .pricing-main-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  );
}

// ─── Checkout CTA Block ───────────────────────────────────────────────────────
export function CheckoutCtaBlock({
  dark = false,
  onCheckout,
}: {
  dark?: boolean;
  onCheckout?: () => void;
}) {
  const product = getWebsiteProduct();
  const textColor = dark ? 'white' : '#1a1a2e';
  const subColor = dark ? 'rgba(255,255,255,0.55)' : '#6B7280';

  return (
    <div style={{
      background: dark
        ? 'linear-gradient(135deg, rgba(249,115,22,0.1) 0%, rgba(124,58,237,0.1) 100%)'
        : '#fff7ed',
      border: `1px solid ${dark ? 'rgba(249,115,22,0.25)' : '#fed7aa'}`,
      borderRadius: '20px',
      padding: '36px 32px',
      textAlign: 'center',
    }}>
      <p style={{ fontFamily: FONT, fontSize: '12px', fontWeight: 700, color: ORANGE, letterSpacing: '0.08em', textTransform: 'uppercase' as const, marginBottom: '8px' }}>
        Ready to Start?
      </p>
      <h3 style={{ fontFamily: FONT, fontWeight: 800, fontSize: 'clamp(22px, 3vw, 32px)', color: textColor, margin: '0 0 10px', letterSpacing: '-0.02em' }}>
        {fmt(product.setupPrice!)} Setup + {fmt(product.monthlyPrice!)}/mo
      </h3>
      <p style={{ fontFamily: FONT, fontSize: '15px', color: subColor, margin: '0 0 24px', maxWidth: '480px', marginLeft: 'auto', marginRight: 'auto' }}>
12-month initial agreement · $0 setup fee · First draft in 24 hours
      </p>
      <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap' }}>
        {onCheckout ? (
          <button onClick={onCheckout} style={{ padding: '14px 28px', borderRadius: '12px', background: `linear-gradient(135deg, ${ORANGE}, #ea580c)`, border: 'none', cursor: 'pointer', fontFamily: FONT, fontWeight: 700, fontSize: '15px', color: 'white', boxShadow: '0 4px 16px rgba(249,115,22,0.35)', display: 'flex', alignItems: 'center', gap: '8px' }}>
            {product.ctaLabel} <ArrowRight size={15} />
          </button>
        ) : (
          <Link href={product.ctaDestination} style={{ textDecoration: 'none' }}>
            <button style={{ padding: '14px 28px', borderRadius: '12px', background: `linear-gradient(135deg, ${ORANGE}, #ea580c)`, border: 'none', cursor: 'pointer', fontFamily: FONT, fontWeight: 700, fontSize: '15px', color: 'white', boxShadow: '0 4px 16px rgba(249,115,22,0.35)', display: 'flex', alignItems: 'center', gap: '8px' }}>
              {product.ctaLabel} <ArrowRight size={15} />
            </button>
          </Link>
        )}
        <Link href={product.secondaryCtaDestination!} style={{ textDecoration: 'none' }}>
          <button style={{ padding: '14px 28px', borderRadius: '12px', background: 'transparent', border: `1.5px solid ${dark ? 'rgba(255,255,255,0.25)' : '#d1d5db'}`, cursor: 'pointer', fontFamily: FONT, fontWeight: 600, fontSize: '15px', color: textColor, display: 'flex', alignItems: 'center', gap: '8px' }}>
            {product.secondaryCtaLabel}
          </button>
        </Link>
      </div>
    </div>
  );
}

// ─── Main Export ──────────────────────────────────────────────────────────────
export default function PricingSection({
  variant = 'full',
  productId,
  dark = false,
  showAnnualBonus = true,
  onCheckout,
}: PricingSectionProps) {
  switch (variant) {
    case 'hero-strip':
      return <HeroPriceStrip />;
    case 'compact':
      return <CompactPriceStrip dark={dark} />;
    case 'annual-banner':
      return <AnnualBonusBanner dark={dark} />;
    case 'agent-grid':
      return <AgentPricingGrid dark={dark} onCheckout={onCheckout} showAnnualBonus={showAnnualBonus} />;
    case 'checkout-cta':
      return <CheckoutCtaBlock dark={dark} onCheckout={onCheckout ? () => onCheckout('ai-website') : undefined} />;
    case 'service-card': {
      const product = productId ? PRODUCTS.find((p) => p.id === productId) : getWebsiteProduct();
      if (!product) return null;
      return <ProductCard product={product} dark={dark} onCheckout={onCheckout} />;
    }
    case 'full':
    default:
      return (
        <FullPricingLayout
          dark={dark}
          onWebsiteCheckout={onCheckout ? () => onCheckout('ai-website') : undefined}
          onAnnualCheckout={onCheckout ? () => onCheckout('ai-website-annual') : undefined}
          onAgentCheckout={onCheckout}
        />
      );
  }
}
