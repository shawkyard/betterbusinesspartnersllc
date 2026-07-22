/**
 * StickyCTABar — appears after user scrolls past the first viewport.
 *
 * Always-on conversion floor. Two CTAs:
 *   1. Get My Free Audit (opens the Scan drawer)
 *   2. Talk First → /contact
 *
 * Hidden on mobile screens narrower than 480px to avoid stomping on the
 * AI chat bubble; on tablet/desktop it pins to bottom-center with a soft
 * shadow and animated entrance.
 */
import { useEffect, useState } from 'react';
import { Link, useLocation } from 'wouter';
import { FileText, X } from 'lucide-react';
import { useScan } from '@/contexts/ScanContext';

const FONT = "'Plus Jakarta Sans', sans-serif";
const ORANGE = '#F97316';

export default function StickyCTABar() {
  const [show, setShow] = useState(false);
  const [dismissed, setDismissed] = useState(false);
  const { openScan } = useScan();
  const [location] = useLocation();

  // Persist dismissal for the session
  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (sessionStorage.getItem('bbp-sticky-cta-dismissed') === '1') {
      setDismissed(true);
    }
  }, []);

  // Show after scrolling 600px
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const onScroll = () => {
      setShow(window.scrollY > 600);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Hide on /contact (CTA points to /contact), /checkout/success, /admin,
  // and customer-facing demo sites (each customer site has its own sticky CTA).
  const hiddenRoutes = ['/start', '/checkout/success', '/admin', '/demo'];
  const onHiddenRoute = hiddenRoutes.some(r => location.startsWith(r));

  if (dismissed || !show || onHiddenRoute) return null;

  return (
    <div
      role="region"
      aria-label="Get a free audit"
      style={{
        position: 'fixed',
        bottom: '16px',
        left: '50%',
        transform: 'translateX(-50%)',
        zIndex: 100,
        background: '#0d1b2a',
        color: '#fff',
        borderRadius: '14px',
        boxShadow: '0 12px 40px rgba(0,0,0,0.35), 0 0 0 1px rgba(249,115,22,0.4)',
        padding: '12px 16px',
        display: 'flex',
        alignItems: 'center',
        gap: '14px',
        flexWrap: 'wrap',
        maxWidth: 'calc(100vw - 32px)',
        animation: 'bbpSlideUp 0.32s cubic-bezier(0.22,1,0.36,1)',
      }}
      className="bbp-sticky-cta"
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px', minWidth: 0 }}>
        <div
          style={{
            width: '32px',
            height: '32px',
            borderRadius: '8px',
            background: 'rgba(249,115,22,0.18)',
            border: '1px solid rgba(249,115,22,0.45)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexShrink: 0,
          }}
        >
          <FileText size={16} color={ORANGE} />
        </div>
        <div style={{ minWidth: 0 }}>
          <div
            style={{
              fontFamily: FONT,
              fontWeight: 800,
              fontSize: '13px',
              lineHeight: 1.25,
            }}
          >
            20-Page Audience Sales Website
          </div>
          <div
            style={{
              fontFamily: FONT,
              fontSize: '11.5px',
              color: 'rgba(255,255,255,0.65)',
              lineHeight: 1.3,
            }}
          >
20 pages included · $395/month · $0 setup fee · 12-month initial agreement
          </div>
        </div>
      </div>

      <div style={{ display: 'flex', gap: '8px', alignItems: 'center', flexShrink: 0 }}>
        <Link
          href="/start"
          style={{
            background: `linear-gradient(135deg, ${ORANGE}, #ea580c)`,
            border: 'none',
            color: '#fff',
            fontFamily: FONT,
            fontWeight: 900,
            fontSize: '14px',
            padding: '11px 18px',
            borderRadius: '10px',
            cursor: 'pointer',
            boxShadow: '0 6px 18px rgba(249,115,22,0.45)',
            whiteSpace: 'nowrap',
            textDecoration: 'none',
          }}
        >
          Start My Site — $395/mo
        </Link>
        <button
          onClick={() => openScan()}
          style={{
            background: 'rgba(255,255,255,0.06)',
            border: '1px solid rgba(255,255,255,0.16)',
            color: '#fff',
            fontFamily: FONT,
            fontWeight: 700,
            fontSize: '12.5px',
            padding: '9px 14px',
            borderRadius: '10px',
            cursor: 'pointer',
            display: 'inline-flex',
            alignItems: 'center',
            gap: '6px',
            whiteSpace: 'nowrap',
          }}
        >
          <FileText size={13} /> Run Free AI Scan
        </button>
        <button
          onClick={() => {
            setDismissed(true);
            try {
              sessionStorage.setItem('bbp-sticky-cta-dismissed', '1');
            } catch {
              /* ignore */
            }
          }}
          aria-label="Dismiss"
          style={{
            background: 'transparent',
            border: 'none',
            color: 'rgba(255,255,255,0.55)',
            cursor: 'pointer',
            padding: '4px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <X size={16} />
        </button>
      </div>

      <style>{`
        @keyframes bbpSlideUp {
          from { transform: translate(-50%, 28px); opacity: 0; }
          to   { transform: translate(-50%, 0);    opacity: 1; }
        }
        @media (max-width: 480px) {
          .bbp-sticky-cta {
            bottom: 12px !important;
            padding: 10px 12px !important;
            gap: 8px !important;
          }
          .bbp-sticky-cta > div:first-child > div:last-child {
            display: none;
          }
        }
      `}</style>
    </div>
  );
}
