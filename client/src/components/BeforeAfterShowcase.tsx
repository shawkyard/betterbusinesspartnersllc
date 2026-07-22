import { useState, useRef, useEffect, useCallback } from 'react';
import { CASE_STUDIES } from '@/data/caseStudies';
import type { CaseStudy, PagePair, WhatChangedItem, WhyItem } from '@/data/caseStudies';
import {
  X, ArrowRight, ArrowLeft, ChevronLeft, ChevronRight,
  RefreshCw, Maximize2, Users, Target, Star, BarChart3,
  MessageSquare, TrendingUp, Zap, ShieldCheck, Heart, AlertCircle
} from 'lucide-react';

// ─── Animated Click Cursor ───────────────────────────────────────────────────
function AnimatedClickCursor({ color = '#F97316', delay = 0 }: { color?: string; delay?: number }) {
  const [pos, setPos] = useState({ x: 30, y: 40 });
  const [clicking, setClicking] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Waypoints: [x%, y%] positions to visit across the thumbnail grid
  const waypoints = [
    { x: 20, y: 35 }, { x: 50, y: 35 }, { x: 80, y: 35 },
    { x: 20, y: 70 }, { x: 50, y: 70 }, { x: 80, y: 70 },
  ];
  const wpRef = useRef(0);

  const doStep = useCallback(() => {
    const next = waypoints[wpRef.current % waypoints.length];
    setPos(next);
    // Click after arriving
    timerRef.current = setTimeout(() => {
      setClicking(true);
      timerRef.current = setTimeout(() => {
        setClicking(false);
        wpRef.current += 1;
        timerRef.current = setTimeout(doStep, 900);
      }, 400);
    }, 700);
  }, []);

  useEffect(() => {
    timerRef.current = setTimeout(doStep, delay);
    return () => { if (timerRef.current) clearTimeout(timerRef.current); };
  }, [doStep, delay]);

  return (
    <div style={{
      position: 'absolute',
      left: `${pos.x}%`,
      top: `${pos.y}%`,
      transform: 'translate(-4px, -4px)',
      transition: 'left 0.65s cubic-bezier(0.25, 0.46, 0.45, 0.94), top 0.65s cubic-bezier(0.25, 0.46, 0.45, 0.94)',
      pointerEvents: 'none',
      zIndex: 20,
    }}>
      {/* Arrow cursor SVG */}
      <svg
        width="20" height="24" viewBox="0 0 18 22" fill="none"
        style={{
          filter: 'drop-shadow(0 2px 6px rgba(0,0,0,0.9))',
          transform: clicking ? 'scale(0.82)' : 'scale(1)',
          transition: 'transform 0.12s ease',
        }}
      >
        <path d="M1 1l6 16 3-5 5 5 2-2-5-5 5-3L1 1z" fill="white" stroke="rgba(0,0,0,0.7)" strokeWidth="1.5" strokeLinejoin="round"/>
      </svg>
      {/* Click ripple */}
      {clicking && (
        <div style={{
          position: 'absolute',
          top: '4px', left: '4px',
          width: '24px', height: '24px',
          borderRadius: '50%',
          border: `2px solid ${color}`,
          animation: 'basCursorRipple 0.5s ease-out forwards',
          pointerEvents: 'none',
        }} />
      )}
    </div>
  );
}

// ─── Design tokens ────────────────────────────────────────────────────────────
const FONT = "'Plus Jakarta Sans', sans-serif";
const DARK = '#080810';
const CARD_BG = '#0d0d1a';
const BORDER = 'rgba(255,255,255,0.08)';
const ORANGE = '#F97316';
const GREEN = '#22C55E';
const BLUE = '#3B82F6';
const RED = '#ef4444';

/// ─── Data & types imported from @/data/caseStudies.ts ───────────────────────
// To add a new client: edit that file — no need to touch this component.


// ─── Icon renderer ────────────────────────────────────────────────────────────
function WhyIcon({ type, size = 18, color = ORANGE }: { type: string; size?: number; color?: string }) {
  const p = { size, color };
  switch (type) {
    case 'target': return <Target {...p} />;
    case 'pain': return <Zap {...p} />;
    case 'diamond': return <ShieldCheck {...p} />;
    case 'star': return <Star {...p} />;
    case 'chart': return <BarChart3 {...p} />;
    case 'cta': return <ArrowRight {...p} />;
    case 'bot': return <MessageSquare {...p} />;
    case 'acq': return <TrendingUp {...p} />;
    case 'conv': return <Users {...p} />;
    case 'ret': return <Heart {...p} />;
    case 'missed': return <AlertCircle {...p} />;
    default: return <Star {...p} />;
  }
}

// ─── Thumbnail card ───────────────────────────────────────────────────────────
function PageThumb({
  page,
  index,
  active,
  onClick,
}: {
  page: PagePair;
  index: number;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      style={{
        display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '6px',
        background: active ? 'rgba(249,115,22,0.12)' : 'transparent',
        border: active ? `2px solid ${ORANGE}` : '2px solid rgba(255,255,255,0.1)',
        borderRadius: '10px', padding: '8px',
        cursor: 'pointer', transition: 'all 0.2s ease',
        minWidth: '90px', flexShrink: 0,
      }}
    >
      <div style={{
        width: '70px', height: '46px', borderRadius: '5px', overflow: 'hidden',
        background: '#1a1a2e', position: 'relative',
      }}>
        {page.beforeUrl ? (
          <img
            src={page.beforeUrl}
            alt={page.label}
            style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'top' }}
          />
        ) : (
          <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'rgba(239,68,68,0.08)' }}>
            <span style={{ fontSize: '10px', color: 'rgba(239,68,68,0.5)' }}>New</span>
          </div>
        )}
        <div style={{
          position: 'absolute', top: '2px', left: '2px',
          background: 'rgba(0,0,0,0.7)', borderRadius: '3px',
          padding: '1px 4px',
          fontFamily: FONT, fontSize: '8px', fontWeight: 700, color: 'white',
        }}>{index + 1}</div>
      </div>
      <span style={{
        fontFamily: FONT, fontSize: '10px', fontWeight: active ? 700 : 500,
        color: active ? ORANGE : 'rgba(255,255,255,0.6)',
        textAlign: 'center', lineHeight: 1.2,
      }}>{page.label}</span>
    </button>
  );
}

// ─── Before grid thumbnail (same size as After for unbiased comparison) ─────────
function BeforeThumb({
  page,
  index,
  onClick,
}: {
  page: PagePair;
  index: number;
  onClick: () => void;
}) {
  const [hover, setHover] = useState(false);
  const [showPrompt, setShowPrompt] = useState(false);
  const hoverTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const enterDebounce = useRef<ReturnType<typeof setTimeout> | null>(null);
  const handleMouseEnter = () => {
    enterDebounce.current = setTimeout(() => {
      setHover(true);
      hoverTimer.current = setTimeout(() => { setShowPrompt(true); }, 2000);
    }, 300);
  };
  const handleMouseLeave = () => {
    if (enterDebounce.current) { clearTimeout(enterDebounce.current); enterDebounce.current = null; }
    setHover(false);
    setShowPrompt(false);
    if (hoverTimer.current) { clearTimeout(hoverTimer.current); hoverTimer.current = null; }
  };

  if (page.isNetNew) {
    return (
      <div
        onClick={onClick}
        style={{
          borderRadius: '10px', overflow: 'hidden',
          border: '2px dashed rgba(239,68,68,0.2)',
          background: 'rgba(239,68,68,0.03)',
          cursor: 'pointer', transition: 'all 0.2s ease',
          minHeight: '80px',
          display: 'flex', flexDirection: 'column',
        }}
      >
        <div style={{ position: 'relative', paddingTop: '62%', overflow: 'hidden' }}>
          <div style={{
            position: 'absolute', top: 0, left: 0, width: '100%', height: '100%',
            display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
            gap: '4px', padding: '8px',
          }}>
            <Zap size={14} color="rgba(239,68,68,0.4)" />
            <span style={{ fontFamily: FONT, fontSize: '8px', color: 'rgba(239,68,68,0.5)', fontWeight: 600, textAlign: 'center', lineHeight: 1.3 }}>
              Net-New AI Page
            </span>
          </div>
        </div>
        <div style={{ padding: '6px 8px 8px' }}>
          <div style={{ fontFamily: FONT, fontSize: '10px', fontWeight: 600, color: 'rgba(239,68,68,0.4)' }}>
            {page.label}
          </div>
        </div>
      </div>
    );
  }
  return (
    <div
      onClick={onClick}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      style={{
        borderRadius: '10px', overflow: 'hidden',
        border: hover ? `2px solid rgba(239,68,68,0.6)` : `2px solid rgba(239,68,68,0.15)`,
        cursor: 'pointer', transition: 'all 0.2s ease',
        transform: hover ? 'scale(1.03)' : 'scale(1)',
        background: CARD_BG, position: 'relative',
      }}
    >
      {showPrompt && (
        <div
          onClick={e => { e.stopPropagation(); onClick(); setShowPrompt(false); }}
          style={{
            position: 'absolute', top: '50%', left: '50%',
            zIndex: 30,
            background: 'rgba(10,10,20,0.95)',
            border: '1px solid rgba(239,68,68,0.5)',
            borderRadius: '10px',
            padding: '8px 12px',
            textAlign: 'center',
            boxShadow: '0 4px 20px rgba(0,0,0,0.6)',
            whiteSpace: 'nowrap',
            animation: 'tooltipReveal 0.25s cubic-bezier(0.22, 1, 0.36, 1) forwards',
          }}
        >
          <div style={{ fontFamily: FONT, fontSize: '10px', color: 'rgba(255,255,255,0.6)', marginBottom: '6px' }}>Open comparison?</div>
          <div style={{
            background: 'rgba(239,68,68,0.85)', borderRadius: '6px',
            padding: '4px 12px',
            fontFamily: FONT, fontSize: '11px', fontWeight: 700, color: 'white',
            cursor: 'pointer',
          }}>Yes, show me →</div>
        </div>
      )}
      <div style={{ position: 'relative', paddingTop: '62%', overflow: 'hidden' }}>
        <img
          src={page.beforeUrl!}
          alt={page.label}
          style={{
            position: 'absolute', top: 0, left: 0, width: '100%', height: '100%',
            objectFit: 'cover', objectPosition: 'top',
            transition: 'transform 0.3s ease',
            transform: hover ? 'scale(1.05)' : 'scale(1)',
            filter: 'grayscale(20%)',
          }}
        />
        <div style={{
          position: 'absolute', top: '5px', left: '5px',
          background: 'rgba(239,68,68,0.85)', borderRadius: '4px', padding: '2px 6px',
          fontFamily: FONT, fontSize: '9px', fontWeight: 700, color: 'white',
        }}>{index + 1}</div>
        {hover && (
          <div style={{
            position: 'absolute', inset: 0,
            background: 'rgba(239,68,68,0.12)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <Maximize2 size={18} color="white" />
          </div>
        )}
      </div>
      <div style={{ padding: '6px 8px 8px' }}>
        <div style={{ fontFamily: FONT, fontSize: '10px', fontWeight: 600, color: 'rgba(255,255,255,0.6)' }}>
          {page.label}
        </div>
      </div>
    </div>
  );
}

// ─── After grid thumbnail ─────────────────────────────────────────────────────
function AfterThumb({
  page,
  index,
  onClick,
}: {
  page: PagePair;
  index: number;
  onClick: () => void;
}) {
  const [hover, setHover] = useState(false);
  const [showPrompt, setShowPrompt] = useState(false);
  const hoverTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const enterDebounce = useRef<ReturnType<typeof setTimeout> | null>(null);
  const handleMouseEnter = () => {
    enterDebounce.current = setTimeout(() => {
      setHover(true);
      hoverTimer.current = setTimeout(() => { setShowPrompt(true); }, 2000);
    }, 300);
  };
  const handleMouseLeave = () => {
    if (enterDebounce.current) { clearTimeout(enterDebounce.current); enterDebounce.current = null; }
    setHover(false);
    setShowPrompt(false);
    if (hoverTimer.current) { clearTimeout(hoverTimer.current); hoverTimer.current = null; }
  };
  const hasAfter = !!page.afterUrl;

  return (
    <div
      onClick={onClick}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      style={{
        borderRadius: '10px', overflow: 'hidden',
        border: hover ? `2px solid ${ORANGE}` : `2px solid rgba(255,255,255,0.1)`,
        cursor: 'pointer', transition: 'all 0.2s ease',
        transform: hover ? 'scale(1.03)' : 'scale(1)',
        background: CARD_BG, position: 'relative',
      }}
    >
      {showPrompt && (
        <div
          onClick={e => { e.stopPropagation(); onClick(); setShowPrompt(false); }}
          style={{
            position: 'absolute', top: '50%', left: '50%',
            zIndex: 30,
            background: 'rgba(10,10,20,0.95)',
            border: `1px solid ${ORANGE}`,
            borderRadius: '10px',
            padding: '8px 12px',
            textAlign: 'center',
            boxShadow: '0 4px 20px rgba(0,0,0,0.6)',
            whiteSpace: 'nowrap',
            animation: 'tooltipReveal 0.25s cubic-bezier(0.22, 1, 0.36, 1) forwards',
          }}
        >
          <div style={{ fontFamily: FONT, fontSize: '10px', color: 'rgba(255,255,255,0.6)', marginBottom: '6px' }}>Open comparison?</div>
          <div style={{
            background: ORANGE, borderRadius: '6px',
            padding: '4px 12px',
            fontFamily: FONT, fontSize: '11px', fontWeight: 700, color: 'white',
            cursor: 'pointer',
          }}>Yes, show me →</div>
        </div>
      )}
      <div style={{ position: 'relative', paddingTop: '62%', overflow: 'hidden' }}>
        {hasAfter ? (
          <img
            src={page.afterUrl!}
            alt={page.label}
            style={{
              position: 'absolute', top: 0, left: 0, width: '100%', height: '100%',
              objectFit: 'cover', objectPosition: 'top',
              transition: 'transform 0.3s ease',
              transform: hover ? 'scale(1.05)' : 'scale(1)',
            }}
          />
        ) : (
          <div style={{
            position: 'absolute', top: 0, left: 0, width: '100%', height: '100%',
            background: 'rgba(249,115,22,0.05)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            flexDirection: 'column', gap: '6px',
          }}>
            <Zap size={16} color={ORANGE} />
            <span style={{ fontFamily: FONT, fontSize: '9px', color: 'rgba(249,115,22,0.6)', fontWeight: 600 }}>Coming Soon</span>
          </div>
        )}
        <div style={{
          position: 'absolute', top: '5px', left: '5px',
          background: 'rgba(0,0,0,0.75)', borderRadius: '4px', padding: '2px 6px',
          fontFamily: FONT, fontSize: '9px', fontWeight: 700, color: 'white',
        }}>{index + 1}</div>
        {hover && hasAfter && (
          <div style={{
            position: 'absolute', inset: 0,
            background: 'rgba(249,115,22,0.15)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <Maximize2 size={18} color="white" />
          </div>
        )}
      </div>
      <div style={{ padding: '6px 8px 8px' }}>
        <div style={{ fontFamily: FONT, fontSize: '10px', fontWeight: 600, color: 'rgba(255,255,255,0.8)' }}>
          {page.label}
        </div>
      </div>
    </div>
  );
}

// ─── Sync-scroll comparison modal ────────────────────────────────────────────
function ComparisonModal({
  study,
  initialPageIndex,
  onClose,
}: {
  study: CaseStudy;
  initialPageIndex: number;
  onClose: () => void;
}) {
  const [pageIdx, setPageIdx] = useState(initialPageIndex);

  const page = study.pages[pageIdx];
  const total = study.pages.length;

  // Close on Escape
  useEffect(() => {
    const handler = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [onClose]);

  return (
    <div style={{
      position: 'fixed', inset: 0, zIndex: 10000,
      background: 'white',
      display: 'flex', flexDirection: 'column',
      fontFamily: FONT,
    }}>
      {/* Top bar — simple, clean */}
      <div style={{
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        padding: '16px 28px',
        borderBottom: '2px solid #f1f5f9',
        background: 'white',
        flexShrink: 0,
      }}>
        {/* Left: page name */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <button
            onClick={onClose}
            style={{
              display: 'flex', alignItems: 'center', gap: '6px',
              background: 'none', border: '1px solid #e2e8f0',
              borderRadius: '8px', padding: '8px 16px', cursor: 'pointer',
              fontSize: '14px', fontWeight: 600, color: '#64748b',
            }}
          >
            <ArrowLeft size={15} /> Back
          </button>
          <div>
            <div style={{ fontSize: '20px', fontWeight: 800, color: '#0f172a' }}>
              {page.label}
            </div>
            <div style={{ fontSize: '13px', color: '#94a3b8', marginTop: '2px' }}>
              Page {pageIdx + 1} of {total}
            </div>
          </div>
        </div>

        {/* Right: prev / next */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <button
            onClick={() => setPageIdx(i => Math.max(0, i - 1))}
            disabled={pageIdx === 0}
            style={{
              display: 'flex', alignItems: 'center', gap: '6px',
              background: pageIdx === 0 ? '#f8fafc' : 'white',
              border: '1px solid #e2e8f0',
              borderRadius: '8px', padding: '8px 20px', cursor: pageIdx === 0 ? 'default' : 'pointer',
              fontSize: '14px', fontWeight: 600,
              color: pageIdx === 0 ? '#cbd5e1' : '#0f172a',
            }}
          >
            <ChevronLeft size={16} /> Previous
          </button>
          <button
            onClick={() => setPageIdx(i => Math.min(total - 1, i + 1))}
            disabled={pageIdx === total - 1}
            style={{
              display: 'flex', alignItems: 'center', gap: '6px',
              background: pageIdx === total - 1 ? '#f8fafc' : ORANGE,
              border: 'none',
              borderRadius: '8px', padding: '8px 20px', cursor: pageIdx === total - 1 ? 'default' : 'pointer',
              fontSize: '14px', fontWeight: 700,
              color: pageIdx === total - 1 ? '#cbd5e1' : 'white',
            }}
          >
            Next <ChevronRight size={16} />
          </button>
          <button
            onClick={onClose}
            style={{
              background: 'none', border: '1px solid #e2e8f0',
              borderRadius: '8px', padding: '8px 10px', cursor: 'pointer',
              color: '#94a3b8', display: 'flex', alignItems: 'center',
            }}
          >
            <X size={18} />
          </button>
        </div>
      </div>

      {/* Two panels */}
      <div style={{ display: 'flex', flex: 1, overflow: 'hidden', minHeight: 0, gap: '2px', background: '#f1f5f9' }}>

        {/* LEFT — Before */}
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', background: 'white', minWidth: 0 }}>
          {/* Label */}
          <div style={{
            padding: '14px 20px',
            borderBottom: '2px solid #f1f5f9',
            display: 'flex', alignItems: 'center', gap: '10px',
            flexShrink: 0,
          }}>
            <div style={{
              background: '#475569', borderRadius: '6px', padding: '4px 12px',
              fontSize: '12px', fontWeight: 800, color: 'white', letterSpacing: '0.06em',
            }}>BEFORE</div>
            <span style={{ fontSize: '14px', color: '#64748b', fontWeight: 500 }}>Their old website</span>
          </div>
          {/* Content */}
          <div style={{ flex: 1, overflow: 'auto' }}>
            {page.isNetNew ? (
              <div style={{
                display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
                minHeight: '100%', padding: '60px 40px', gap: '20px', textAlign: 'center',
                background: '#f8fafc',
              }}>
                <div style={{
                  width: '80px', height: '80px', borderRadius: '50%',
                  background: '#f1f5f9', border: '2px dashed #cbd5e1',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}>
                  <span style={{ fontSize: '32px' }}>📄</span>
                </div>
                <div style={{ fontWeight: 800, fontSize: '22px', color: '#0f172a', marginBottom: '8px' }}>
                  This page didn't exist.
                </div>
                <div style={{ fontSize: '16px', color: '#64748b', lineHeight: 1.7, maxWidth: '360px' }}>
                  Their old website had only <strong style={{ color: '#0f172a' }}>5 pages total</strong>. This is a brand new page we created to speak directly to a specific type of customer.
                </div>
              </div>
            ) : (
              <img
                src={page.beforeUrl!}
                alt={`Before: ${page.label}`}
                style={{ width: '100%', display: 'block' }}
              />
            )}
          </div>
        </div>

        {/* RIGHT — After */}
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', background: 'white', minWidth: 0 }}>
          {/* Label */}
          <div style={{
            padding: '14px 20px',
            borderBottom: `2px solid #fff7ed`,
            display: 'flex', alignItems: 'center', gap: '10px',
            flexShrink: 0,
          }}>
            <div style={{
              background: ORANGE, borderRadius: '6px', padding: '4px 12px',
              fontSize: '12px', fontWeight: 800, color: 'white', letterSpacing: '0.06em',
            }}>AFTER</div>
            <span style={{ fontSize: '14px', color: '#64748b', fontWeight: 500 }}>What we built instead</span>
          </div>
          {/* Content */}
          <div style={{ flex: 1, overflow: 'auto' }}>
            {page.afterUrl ? (
              <img
                src={page.afterUrl}
                alt={`After: ${page.label}`}
                style={{ width: '100%', display: 'block' }}
              />
            ) : (
              <div style={{
                display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
                minHeight: '100%', padding: '60px 40px', gap: '16px', textAlign: 'center',
                background: '#fff7ed',
              }}>
                <span style={{ fontSize: '40px' }}>🔨</span>
                <div style={{ fontWeight: 800, fontSize: '20px', color: '#0f172a' }}>Being rebuilt now.</div>
                <div style={{ fontSize: '15px', color: '#64748b', maxWidth: '300px', lineHeight: 1.6 }}>
                  This page is in progress. Check back soon.
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Bottom bar — simple page counter */}
      <div style={{
        borderTop: '2px solid #f1f5f9',
        background: 'white',
        padding: '14px 28px',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        flexShrink: 0,
      }}>
        <div style={{ fontSize: '14px', color: '#94a3b8' }}>
          Showing page <strong style={{ color: '#0f172a' }}>{pageIdx + 1}</strong> of <strong style={{ color: '#0f172a' }}>{total}</strong>
        </div>
        <div style={{ display: 'flex', gap: '6px' }}>
          {study.pages.map((_, i) => (
            <button
              key={i}
              onClick={() => setPageIdx(i)}
              style={{
                width: i === pageIdx ? '24px' : '8px',
                height: '8px',
                borderRadius: '4px',
                background: i === pageIdx ? ORANGE : '#e2e8f0',
                border: 'none', cursor: 'pointer',
                transition: 'all 0.2s ease',
                padding: 0,
              }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── Overview section ─────────────────────────────────────────────────────────
// ── Side-by-Side Comparison: Screenshot BEFORE + Live iframe AFTER ────────────────────────────────────────
// ─── Side-by-Side Comparison: Screenshot BEFORE + Live iframe AFTER ──────────
function DragSlider({ beforeUrl, onExplore }: { beforeUrl: string; afterUrl: string; onExplore: () => void }) {
  const LIVE_URL = 'https://gps360pro.hawktech.agency';
  const PANEL_HEIGHT = 680;
  const [imgLoaded, setImgLoaded] = useState(false);
  const [imgError, setImgError] = useState(false);
  const [hintVisible, setHintVisible] = useState(true);

  useEffect(() => {
    if (!imgLoaded) return;
    const t = setTimeout(() => setHintVisible(false), 4000);
    return () => clearTimeout(t);
  }, [imgLoaded]);

  return (
    <div style={{ marginBottom: '48px' }}>
      {/* Labels */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '14px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <div style={{ background: '#475569', borderRadius: '8px', padding: '6px 16px', fontFamily: FONT, fontWeight: 800, fontSize: '14px', color: 'white', letterSpacing: '0.05em' }}>BEFORE</div>
          <span style={{ fontFamily: FONT, fontSize: '14px', color: '#475569', fontWeight: 500 }}>Their old website — gps365.us</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <div style={{ background: ORANGE, borderRadius: '8px', padding: '6px 16px', fontFamily: FONT, fontWeight: 800, fontSize: '14px', color: 'white', letterSpacing: '0.05em' }}>✓ AFTER</div>
          <span style={{ fontFamily: FONT, fontSize: '14px', color: '#475569', fontWeight: 500 }}>Their new website — live, with video</span>
        </div>
      </div>

      {/* Two panels */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>

        {/* LEFT — Screenshot of old site */}
        <div style={{
          borderRadius: '16px', overflow: 'hidden',
          border: '2px solid #cbd5e1',
          boxShadow: '0 20px 60px rgba(0,0,0,0.12)',
          height: `${PANEL_HEIGHT}px`,
          position: 'relative',
          background: '#f0f0f0',
        }}>
          {/* Browser chrome bar */}
          <div style={{ background: '#e8e8e8', padding: '10px 16px', display: 'flex', alignItems: 'center', gap: '8px', borderBottom: '1px solid #ddd' }}>
            <div style={{ display: 'flex', gap: '6px' }}>
              <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: '#ff5f57' }} />
              <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: '#febc2e' }} />
              <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: '#28c840' }} />
            </div>
            <div style={{ flex: 1, background: 'white', borderRadius: '6px', padding: '4px 12px', fontFamily: 'monospace', fontSize: '12px', color: '#888' }}>gps365.us/en</div>
          </div>
          {/* Scrollable full-page image */}
          <div style={{ width: '100%', height: `${PANEL_HEIGHT - 44}px`, overflowY: 'auto', overflowX: 'hidden', position: 'relative' }}>
            {!imgLoaded && !imgError && (
              <div style={{
                position: 'absolute', inset: 0,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                background: '#f0f0f0',
              }}>
                <div style={{ fontFamily: FONT, fontSize: '13px', color: '#94a3b8' }}>Loading screenshot…</div>
              </div>
            )}
            {imgError && (
              <div style={{
                position: 'absolute', inset: 0,
                display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
                gap: '10px', background: '#f8fafc', padding: '20px', textAlign: 'center',
              }}>
                <div style={{ fontSize: '36px' }}>🌐</div>
                <div style={{ fontFamily: FONT, fontSize: '14px', fontWeight: 700, color: '#0f172a' }}>GPS365 Old Website</div>
                <div style={{ fontFamily: FONT, fontSize: '12px', color: '#64748b' }}>gps365.us/en</div>
              </div>
            )}
            <img
              src={beforeUrl}
              alt="GPS365 old website — before"
              onLoad={() => setImgLoaded(true)}
              onError={() => { setImgError(true); setImgLoaded(false); }}
              style={{ width: '100%', display: imgLoaded ? 'block' : 'none' }}
            />
          </div>
          {/* Scroll hint — fades out after 4s */}
          {imgLoaded && hintVisible && (
            <div style={{
              position: 'absolute', bottom: '14px', left: '50%', transform: 'translateX(-50%)',
              background: 'rgba(0,0,0,0.6)', borderRadius: '100px',
              padding: '5px 16px',
              fontFamily: FONT, fontSize: '11px', color: 'rgba(255,255,255,0.9)', fontWeight: 600,
              pointerEvents: 'none',
              whiteSpace: 'nowrap',
            }}>↕ Scroll to see full page</div>
          )}
        </div>

        {/* RIGHT — Live iframe of new site */}
        <div style={{
          borderRadius: '16px', overflow: 'hidden',
          border: `3px solid ${ORANGE}`,
          boxShadow: `0 20px 60px rgba(249,115,22,0.25)`,
          height: `${PANEL_HEIGHT}px`,
          position: 'relative',
        }}>
          {/* Browser chrome bar */}
          <div style={{ background: '#1a1a2e', padding: '10px 16px', display: 'flex', alignItems: 'center', gap: '8px', borderBottom: `1px solid ${ORANGE}` }}>
            <div style={{ display: 'flex', gap: '6px' }}>
              <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: '#ff5f57' }} />
              <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: '#febc2e' }} />
              <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: '#28c840' }} />
            </div>
            <div style={{ flex: 1, background: 'rgba(255,255,255,0.1)', borderRadius: '6px', padding: '4px 12px', fontFamily: 'monospace', fontSize: '12px', color: '#aaa' }}>gps360pro.hawktech.agency</div>
            <div style={{ background: GREEN, borderRadius: '100px', padding: '2px 10px', fontFamily: FONT, fontWeight: 700, fontSize: '10px', color: 'white', letterSpacing: '0.05em' }}>● LIVE</div>
          </div>
          <iframe
            src={LIVE_URL}
            title="GPS360 Pro — New Site"
            style={{ width: '100%', height: `${PANEL_HEIGHT - 44}px`, border: 'none', display: 'block' }}
            loading="lazy"
            allow="autoplay; fullscreen"
          />
        </div>
      </div>

      {/* CRAWL step: gentle context-setting */}
      <div style={{ textAlign: 'center', marginTop: '44px' }}>
        <p style={{
          fontFamily: FONT, fontSize: '16px', color: '#475569',
          maxWidth: '520px', margin: '0 auto 20px', lineHeight: 1.7,
        }}>
          They went from <strong style={{ color: '#0f172a' }}>5 generic pages</strong> to{' '}
          <strong style={{ color: ORANGE }}>27 pages</strong>, each one written for a specific type of customer.
        </p>
        <button
          onClick={onExplore}
          style={{
            background: 'white',
            border: `2px solid ${ORANGE}`,
            borderRadius: '100px',
            padding: '14px 36px',
            fontFamily: FONT, fontWeight: 700, fontSize: '15px', color: ORANGE,
            cursor: 'pointer',
            transition: 'all 0.2s ease',
          }}
          onMouseEnter={e => {
            (e.currentTarget as HTMLElement).style.background = ORANGE;
            (e.currentTarget as HTMLElement).style.color = 'white';
          }}
          onMouseLeave={e => {
            (e.currentTarget as HTMLElement).style.background = 'white';
            (e.currentTarget as HTMLElement).style.color = ORANGE;
          }}
        >
          See how we did it →
        </button>
        <div style={{ fontFamily: FONT, fontSize: '12px', color: '#94a3b8', marginTop: '10px' }}>
          3 examples first — then explore all 27 if you want
        </div>
      </div>
    </div>
  );
}


export default function BeforeAfterShowcase() {
  const [activeStudy] = useState(0);
  const [comparisonOpen, setComparisonOpen] = useState(false);
  const [comparisonPage, setComparisonPage] = useState(0);
  // crawl-walk-run: 0=hidden, 1=3 sample cards, 2=full library
  const [exploreStep, setExploreStep] = useState(0);

  const study = CASE_STUDIES[activeStudy];

  const openComparison = (pageIndex: number) => {
    setComparisonPage(pageIndex);
    setComparisonOpen(true);
  };

  // WALK step: 3 featured audience cards
  const featuredCards = [
    { label: 'For HVAC Companies', url: '/manus-storage/gps365-industry-hvac_48323997.webp', tagline: "A plumber and an HVAC tech used to land on the same page. Now they don't.", id: 'ind-hvac' },
    { label: 'For Construction Firms', url: '/manus-storage/gps365-industry-construction_d8797d0a.webp', tagline: 'Construction managers want to see job-site tracking, not generic GPS features.', id: 'ind-construction' },
    { label: 'For Outside Sales Teams', url: '/manus-storage/gps365-industry-outside-sales_e6260802.webp', tagline: "Sales reps care about route efficiency. This page speaks their language.", id: 'ind-outside-sales' },
  ];

  const beforePages = study.pages.filter(p => !p.isNetNew && p.beforeUrl);

  return (
    <>
      <section
        id="before-after"
        style={{
          background: '#ffffff',
          padding: '80px 24px 0',
          borderTop: '1px solid #e5e7eb',
          position: 'relative',
        }}
      >
        {/* Background glow */}
        <div style={{
          position: 'absolute', top: 0, left: '50%', transform: 'translateX(-50%)',
          width: '1200px', height: '600px',
          background: 'radial-gradient(ellipse, rgba(249,115,22,0.08) 0%, transparent 70%)',
          pointerEvents: 'none',
        }} />

        <div style={{ maxWidth: '1100px', margin: '0 auto', position: 'relative' }}>

          {/* ── HEADER ── */}
          <div style={{ textAlign: 'center', marginBottom: '60px' }}>
            <div style={{
              display: 'inline-flex', alignItems: 'center', gap: '8px',
              background: 'rgba(249,115,22,0.1)',
              border: '1px solid rgba(249,115,22,0.25)',
              borderRadius: '100px', padding: '6px 16px', marginBottom: '24px',
            }}>
              <div style={{ width: '7px', height: '7px', borderRadius: '50%', background: GREEN, animation: 'pulse 2s infinite' }} />
              <span style={{ fontFamily: FONT, fontWeight: 600, fontSize: '13px', color: ORANGE }}>Real Client Example — GPS365</span>
            </div>

            <h2 style={{
              fontFamily: FONT, fontWeight: 900,
              fontSize: 'clamp(30px, 4.5vw, 54px)',
              color: '#0f172a', margin: '0 0 20px', lineHeight: 1.1, letterSpacing: '-0.02em',
            }}>
              This is their website{' '}
              <span style={{ color: '#475569' }}>before.</span>
              <br />
              This is what they got{' '}
              <span style={{ background: `linear-gradient(135deg, ${ORANGE}, #fb923c)`, WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>after.</span>
            </h2>

            <p style={{
              fontFamily: FONT, fontSize: '18px', color: '#64748b',
              maxWidth: '560px', margin: '0 auto', lineHeight: 1.7,
            }}>
              GPS365 had a website. It looked fine. But it wasn't making them money.
              <br />
              <strong style={{ color: '#0f172a' }}>Here's exactly what we changed — and why it worked.</strong>
            </p>
          </div>

          {/* ── STEP 1 (CRAWL): Side-by-side viewer ── */}
          <DragSlider
            beforeUrl="/manus-storage/gps365-fullpage-user_c204d880.webp"
            afterUrl="/manus-storage/gps360pro-homepage-live_82fc7d20.webp"
            onExplore={() => setExploreStep(s => Math.max(s, 1))}
          />

        </div>
      </section>

      {/* ── STEP 2 (WALK): 3 sample audience cards — dark section ── */}
      {exploreStep >= 1 && (
        <section style={{
          background: '#0d0d1a',
          padding: '72px 24px',
          animation: 'basReveal 0.5s ease forwards',
        }}>
          <div style={{ maxWidth: '1100px', margin: '0 auto' }}>

            {/* Section intro */}
            <div style={{ textAlign: 'center', marginBottom: '48px' }}>
              <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 'clamp(22px, 3vw, 36px)', color: 'white', marginBottom: '14px', lineHeight: 1.2 }}>
                One website. 27 different conversations.
              </div>
              <p style={{ fontFamily: FONT, fontSize: '16px', color: 'rgba(255,255,255,0.55)', maxWidth: '520px', margin: '0 auto', lineHeight: 1.7 }}>
                Every type of customer they serve now has a page written just for them.
                Here are three examples.
              </p>
            </div>

            {/* 3 featured cards */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '24px', marginBottom: '48px' }}>
              {featuredCards.map(card => {
                const idx = study.pages.findIndex(p => p.id === card.id);
                return (
                  <div
                    key={card.id}
                    onClick={() => idx >= 0 && openComparison(idx)}
                    style={{
                      borderRadius: '16px', overflow: 'hidden',
                      border: '1px solid rgba(249,115,22,0.2)',
                      background: '#13131f',
                      cursor: 'pointer',
                      transition: 'transform 0.25s ease, box-shadow 0.25s ease',
                    }}
                    onMouseEnter={e => {
                      (e.currentTarget as HTMLElement).style.transform = 'translateY(-5px)';
                      (e.currentTarget as HTMLElement).style.boxShadow = '0 24px 60px rgba(249,115,22,0.18)';
                    }}
                    onMouseLeave={e => {
                      (e.currentTarget as HTMLElement).style.transform = 'none';
                      (e.currentTarget as HTMLElement).style.boxShadow = 'none';
                    }}
                  >
                    <div style={{ position: 'relative', height: '200px', overflow: 'hidden' }}>
                      <img
                        src={card.url}
                        alt={card.label}
                        style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'top' }}
                      />
                      <div style={{
                        position: 'absolute', top: '10px', left: '10px',
                        background: ORANGE, borderRadius: '8px', padding: '4px 10px',
                        fontFamily: FONT, fontWeight: 700, fontSize: '11px', color: 'white',
                        letterSpacing: '0.04em',
                      }}>⚡ NEW PAGE</div>
                    </div>
                    <div style={{ padding: '20px 20px 22px' }}>
                      <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: '15px', color: 'white', marginBottom: '10px' }}>{card.label}</div>
                      <div style={{ fontFamily: FONT, fontSize: '13px', color: 'rgba(255,255,255,0.5)', lineHeight: 1.6, marginBottom: '14px' }}>{card.tagline}</div>
                      <div style={{ fontFamily: FONT, fontSize: '12px', color: ORANGE, fontWeight: 600 }}>Click to see before & after →</div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* WALK → RUN bridge */}
            {exploreStep === 1 && (
              <div style={{ textAlign: 'center' }}>
                <p style={{ fontFamily: FONT, fontSize: '15px', color: 'rgba(255,255,255,0.5)', marginBottom: '16px' }}>
                  Those are just 3. There are 24 more — one for every other type of customer they serve.
                </p>
                <button
                  onClick={() => setExploreStep(2)}
                  style={{
                    background: 'rgba(249,115,22,0.1)',
                    border: `1px solid rgba(249,115,22,0.35)`,
                    borderRadius: '100px', padding: '12px 28px',
                    fontFamily: FONT, fontWeight: 700, fontSize: '14px', color: ORANGE,
                    cursor: 'pointer', transition: 'all 0.2s',
                  }}
                  onMouseEnter={e => {
                    (e.currentTarget as HTMLElement).style.background = 'rgba(249,115,22,0.2)';
                  }}
                  onMouseLeave={e => {
                    (e.currentTarget as HTMLElement).style.background = 'rgba(249,115,22,0.1)';
                  }}
                >
                  Show me all 27 pages →
                </button>
              </div>
            )}

            {/* ── STEP 3 (RUN): Full page library ── */}
            {exploreStep >= 2 && (
              <div style={{ animation: 'basReveal 0.45s ease forwards' }}>
                <div style={{
                  background: 'rgba(255,255,255,0.03)',
                  border: '1px solid rgba(255,255,255,0.08)',
                  borderRadius: '16px',
                  padding: '28px',
                }}>
                  <div style={{ marginBottom: '20px' }}>
                    <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: '16px', color: 'white', marginBottom: '6px' }}>
                      All 27 pages — click any to see the side-by-side comparison
                    </div>
                    <div style={{ fontFamily: FONT, fontSize: '13px', color: 'rgba(255,255,255,0.4)' }}>
                      <span style={{ color: 'rgba(255,255,255,0.6)', fontWeight: 600 }}>{beforePages.length} original pages</span>
                      {' · '}
                      <span style={{ color: ORANGE, fontWeight: 600 }}>{study.pages.filter(p => p.isNetNew).length} new pages we built</span>
                    </div>
                  </div>
                  <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                    {study.pages.map((page, i) => (
                      <button
                        key={page.id}
                        onClick={() => openComparison(i)}
                        style={{
                          display: 'flex', alignItems: 'center', gap: '6px',
                          background: page.isNetNew ? 'rgba(249,115,22,0.1)' : 'rgba(255,255,255,0.06)',
                          border: page.isNetNew ? `1px solid rgba(249,115,22,0.35)` : '1px solid rgba(255,255,255,0.12)',
                          borderRadius: '100px', padding: '8px 16px',
                          cursor: 'pointer', transition: 'all 0.2s',
                          fontFamily: FONT, fontSize: '13px', fontWeight: 600,
                          color: page.isNetNew ? ORANGE : 'rgba(255,255,255,0.7)',
                        }}
                        onMouseEnter={e => {
                          (e.currentTarget as HTMLElement).style.background = page.isNetNew ? 'rgba(249,115,22,0.2)' : 'rgba(255,255,255,0.12)';
                          (e.currentTarget as HTMLElement).style.color = 'white';
                        }}
                        onMouseLeave={e => {
                          (e.currentTarget as HTMLElement).style.background = page.isNetNew ? 'rgba(249,115,22,0.1)' : 'rgba(255,255,255,0.06)';
                          (e.currentTarget as HTMLElement).style.color = page.isNetNew ? ORANGE : 'rgba(255,255,255,0.7)';
                        }}
                      >
                        {page.isNetNew && <span style={{ fontSize: '10px' }}>⚡</span>}
                        {page.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}

          </div>
        </section>
      )}

      {/* ── Comparison modal — fades in smoothly ── */}
      {comparisonOpen && (
        <div style={{ animation: 'basModalIn 0.25s ease forwards' }}>
          <ComparisonModal
            study={study}
            initialPageIndex={comparisonPage}
            onClose={() => setComparisonOpen(false)}
          />
        </div>
      )}

      <style>{`
        @keyframes basCursorRipple {
          0%   { transform: translate(-50%, -50%) scale(0.4); opacity: 0.9; }
          100% { transform: translate(-50%, -50%) scale(3.2); opacity: 0; }
        }
        @keyframes basReveal {
          from { opacity: 0; transform: translateY(18px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes basModalIn {
          from { opacity: 0; }
          to   { opacity: 1; }
        }
      `}</style>
    </>
  );
}
