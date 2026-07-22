/**
 * Alma AI — Sales Concierge Widget for betterbusinesspartnersllc.com
 * Design: Realistic tech founder portrait, polished, professional
 * Smooth idle animation, bottom-right fixed placement, mobile-safe
 */

import { useState, useEffect, useRef } from 'react';
import AlmaChat from './ScottChat';

/**
 * Detect if the viewport is phone-width (<= 640px). Returns false during SSR.
 * Used to keep Alma from overlapping the navbar / sticky-CTA tap targets on mobile.
 */
function useIsMobile() {
  const [isMobile, setIsMobile] = useState(false);
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const mql = window.matchMedia('(max-width: 640px)');
    const update = () => setIsMobile(mql.matches);
    update();
    mql.addEventListener('change', update);
    return () => mql.removeEventListener('change', update);
  }, []);
  return isMobile;
}

export default function ScottAgent() {
  const [chatOpen, setChatOpen] = useState(false);
  const [minimized, setMinimized] = useState(false);
  const [pulse, setPulse] = useState(true);
  const [showBubble, setShowBubble] = useState(false);
  const bubbleTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const isMobile = useIsMobile();

  // Mobile: tuck the launcher LEFT so it doesn't sit on top of the navbar audit
  // CTA / sticky CTA bar tap target on the right. Also bump it up off the
  // bottom edge to clear iPhone home indicator + sticky CTA.
  const launcherPos = isMobile
    ? { bottom: '88px', left: '12px', right: 'auto' as const }
    : { bottom: '20px', right: '20px', left: 'auto' as const };
  const avatarSize = isMobile ? 56 : 80;
  const minimizedSize = isMobile ? 44 : 52;

  // Show greeting bubble after 3 seconds, hide after 8 — desktop only.
  // On phones the bubble overlaps the navbar CTA; we suppress it.
  useEffect(() => {
    if (isMobile) return;
    bubbleTimer.current = setTimeout(() => {
      setShowBubble(true);
      setTimeout(() => setShowBubble(false), 8000);
    }, 3000);
    return () => { if (bubbleTimer.current) clearTimeout(bubbleTimer.current); };
  }, [isMobile]);

  // Stop pulse after first open
  useEffect(() => {
    if (chatOpen) setPulse(false);
  }, [chatOpen]);

  if (minimized) {
    return (
      <button
        onClick={() => setMinimized(false)}
        style={{
          position: 'fixed',
          ...launcherPos,
          zIndex: 9999,
          width: `${minimizedSize}px`,
          height: `${minimizedSize}px`,
          borderRadius: '50%',
          background: 'linear-gradient(135deg, #1a1a2e 0%, #6366f1 100%)',
          border: 'none',
          cursor: 'pointer',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          boxShadow: '0 4px 20px rgba(99,102,241,0.5)',
          color: 'white',
          fontSize: isMobile ? '18px' : '22px',
        }}
        title="Open Alma AI"
      >
        💬
      </button>
    );
  }

  return (
    <div
      style={{
        position: 'fixed',
        ...launcherPos,
        zIndex: 9999,
        display: 'flex',
        flexDirection: 'column',
        alignItems: isMobile ? 'flex-start' : 'flex-end',
        gap: '8px',
        pointerEvents: 'none',
      }}
    >
      {/* Chat Panel */}
      {chatOpen && (
        <div style={{ pointerEvents: 'all' }}>
          <AlmaChat onClose={() => setChatOpen(false)} />
        </div>
      )}

      {/* Greeting bubble — shows before first open */}
      {!chatOpen && showBubble && (
        <div
          style={{
            pointerEvents: 'none',
          background: 'rgba(10,10,26,0.96)',
          border: '1px solid rgba(99,102,241,0.3)',
          borderRadius: '16px 16px 4px 16px',
          padding: '12px 16px',
          fontSize: '13px',
          fontFamily: "'Plus Jakarta Sans', sans-serif",
          fontWeight: 600,
          color: '#fff',
          maxWidth: '230px',
          lineHeight: 1.5,
          boxShadow: '0 8px 32px rgba(0,0,0,0.5), 0 0 0 1px rgba(99,102,241,0.15)',
            animation: 'scottFadeIn 0.4s ease',
          }}
        >
          Hi! I'm Alma AI 👋 I'm here 24/7 to help you explore websites, AI tools, and automation.
          <div style={{
            position: 'absolute',
            bottom: '-8px',
            right: '22px',
            width: 0, height: 0,
            borderLeft: '8px solid transparent',
            borderRight: '8px solid transparent',
            borderTop: '9px solid rgba(99,102,241,0.3)',
          }} />
        </div>
      )}

      {/* Avatar Button */}
      <div
        style={{
          pointerEvents: 'all',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '4px',
        }}
      >
        {/* Minimize button */}
        <button
          onClick={() => setMinimized(true)}
          style={{
          background: 'rgba(20,20,40,0.9)',
          border: '1px solid rgba(99,102,241,0.3)',
          borderRadius: '50%',
          width: '22px',
          height: '22px',
          cursor: 'pointer',
          fontSize: '11px',
          color: 'rgba(255,255,255,0.7)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            alignSelf: 'flex-end',
            marginRight: '6px',
            boxShadow: '0 1px 4px rgba(0,0,0,0.1)',
          }}
          title="Minimize"
        >
          −
        </button>

        {/* Main avatar */}
        <button
          onClick={() => setChatOpen(prev => !prev)}
          style={{
            background: 'none',
            border: 'none',
            cursor: 'pointer',
            padding: 0,
            position: 'relative',
            display: 'block',
          }}
          title={chatOpen ? 'Close chat' : 'Chat with Alma AI'}
        >
          {/* Pulse ring */}
          {pulse && !chatOpen && (
            <span style={{
              position: 'absolute',
              inset: '-6px',
              borderRadius: '50%',
              border: '2px solid rgba(99,102,241,0.6)',
              animation: 'scottPulse 2s ease-out infinite',
              pointerEvents: 'none',
            }} />
          )}

          {/* Avatar card */}
          <div style={{
            width: `${avatarSize}px`,
            height: `${avatarSize}px`,
            borderRadius: '50%',
            background: 'linear-gradient(145deg, #1a1a2e 0%, #2d2d4e 100%)',
            boxShadow: chatOpen
              ? '0 0 0 3px #6366f1, 0 8px 32px rgba(99,102,241,0.5)'
              : '0 6px 28px rgba(0,0,0,0.4), 0 0 0 2px rgba(99,102,241,0.3)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            overflow: 'hidden',
            transition: 'box-shadow 0.3s ease',
          }}>
            <img
              src="/manus-storage/alma-ai-photo-v2_0228959b.png"
              alt="Alma AI"
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                objectPosition: 'center top',
                animation: 'scottIdleBob 4s ease-in-out infinite',
              }}
            />
          </div>

          {/* Online badge */}
          <span style={{
            position: 'absolute',
            bottom: '3px',
            right: '3px',
            width: '14px',
            height: '14px',
            background: '#22C55E',
            borderRadius: '50%',
            border: '2px solid white',
            boxShadow: '0 0 6px rgba(34,197,94,0.6)',
          }} />
        </button>

        {/* Label */}
        {!chatOpen && (
          <span style={{
            fontSize: '10.5px',
            fontFamily: "'Plus Jakarta Sans', sans-serif",
            fontWeight: 700,
            letterSpacing: '0.02em',
          background: 'rgba(6,6,18,0.9)',
          padding: '3px 10px',
          borderRadius: '20px',
          boxShadow: '0 2px 12px rgba(0,0,0,0.4)',
          border: '1px solid rgba(99,102,241,0.3)',
          color: '#fff',
          }}>
            Alma AI
          </span>
        )}
      </div>

      <style>{`
        @keyframes scottPulse {
          0% { transform: scale(1); opacity: 1; }
          100% { transform: scale(1.6); opacity: 0; }
        }
        @keyframes scottFadeIn {
          from { opacity: 0; transform: translateY(8px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
}

// ─── Alma AI Portrait SVG — Professional female sales concierge ─────────────
function AlmaPortrait() {
  return (
    <svg
      width="72"
      height="72"
      viewBox="0 0 72 72"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={{ display: 'block' }}
    >
      <defs>
        <clipPath id="avatarCircle">
          <circle cx="36" cy="36" r="36" />
        </clipPath>
        <radialGradient id="skinGrad" cx="50%" cy="40%" r="55%">
          <stop offset="0%" stopColor="#FDDCB5" />
          <stop offset="100%" stopColor="#F4A96A" />
        </radialGradient>
        <radialGradient id="bgGrad" cx="50%" cy="0%" r="100%">
          <stop offset="0%" stopColor="#2d2d4e" />
          <stop offset="100%" stopColor="#1a1a2e" />
        </radialGradient>
        <linearGradient id="blazerGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1e3a5f" />
          <stop offset="100%" stopColor="#0f1f35" />
        </linearGradient>
        <linearGradient id="hairGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#8B4513" />
          <stop offset="60%" stopColor="#6B3410" />
          <stop offset="100%" stopColor="#4A2409" />
        </linearGradient>
        <filter id="softShadow" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="2" stdDeviation="2" floodOpacity="0.2" />
        </filter>
        <style>{`
          @keyframes almaIdleBob {
            0%,100% { transform: translateY(0px); }
            50%      { transform: translateY(-1.5px); }
          }
          .alma-portrait-group {
            animation: almaIdleBob 3s ease-in-out infinite;
          }
        `}</style>
      </defs>

      <g clipPath="url(#avatarCircle)">
        {/* Background — deep navy */}
        <rect width="72" height="72" fill="url(#bgGrad)" />

        <g className="alma-portrait-group">
          {/* ── SHOULDERS / BLAZER ── */}
          <path d="M2 72 Q2 52 16 48 Q24 46 36 45 Q48 46 56 48 Q70 52 70 72Z" fill="url(#blazerGrad)" />
          {/* Blazer lapels */}
          <path d="M36 45 L29 52 L25 72" stroke="#2d5a8e" strokeWidth="1.5" fill="none" />
          <path d="M36 45 L43 52 L47 72" stroke="#2d5a8e" strokeWidth="1.5" fill="none" />
          {/* Blouse visible between lapels */}
          <path d="M29 52 Q36 57 43 52" fill="white" opacity="0.12" />

          {/* ── NECK ── */}
          <path d="M30 43 Q30 49 36 50 Q42 49 42 43Z" fill="url(#skinGrad)" />

          {/* ── HEAD — softer oval, feminine ── */}
          <ellipse cx="36" cy="29" rx="16" ry="18" fill="url(#skinGrad)" filter="url(#softShadow)" />
          {/* Softer jaw */}
          <path d="M20 32 Q20 43 36 45 Q52 43 52 32" fill="url(#skinGrad)" />

          {/* ── HAIR — dark brown, flowing, shoulder-length ── */}
          {/* Back hair layer */}
          <ellipse cx="36" cy="13" rx="18" ry="12" fill="#3d1f0a" />
          {/* Side hair flowing down */}
          <path d="M18 20 Q14 36 16 50 Q20 48 20 35 Q20 22 22 18Z" fill="#4A2409" />
          <path d="M54 20 Q58 36 56 50 Q52 48 52 35 Q52 22 50 18Z" fill="#4A2409" />
          {/* Top hair */}
          <path d="M18 18 Q20 8 36 7 Q52 8 54 18 Q46 10 36 10 Q26 10 18 18Z" fill="url(#hairGrad)" />
          {/* Hair highlight */}
          <path d="M24 9 Q36 6 46 10" stroke="#C47A3A" strokeWidth="2" fill="none" strokeLinecap="round" opacity="0.5" />
          {/* Soft wave detail */}
          <path d="M18 26 Q16 33 17 42" stroke="#6B3410" strokeWidth="2.5" fill="none" strokeLinecap="round" opacity="0.6" />
          <path d="M54 26 Q56 33 55 42" stroke="#6B3410" strokeWidth="2.5" fill="none" strokeLinecap="round" opacity="0.6" />

          {/* ── EARS ── */}
          <ellipse cx="20" cy="28" rx="3" ry="4" fill="#F4A96A" />
          <ellipse cx="52" cy="28" rx="3" ry="4" fill="#F4A96A" />
          {/* Small earring — orange dot */}
          <circle cx="20" cy="31" r="1.5" fill="#F97316" opacity="0.9" />
          <circle cx="52" cy="31" r="1.5" fill="#F97316" opacity="0.9" />

          {/* ── EYEBROWS — dark, arched, feminine ── */}
          <path d="M23 20 Q28 17 33 19" stroke="#4A2409" strokeWidth="2" fill="none" strokeLinecap="round" />
          <path d="M39 19 Q44 17 49 20" stroke="#4A2409" strokeWidth="2" fill="none" strokeLinecap="round" />

          {/* ── EYES — warm brown, expressive ── */}
          <ellipse cx="28" cy="27" rx="6" ry="5" fill="white" />
          <ellipse cx="44" cy="27" rx="6" ry="5" fill="white" />
          {/* Irises — warm brown */}
          <circle cx="28" cy="27.5" r="3.8" fill="#7B3F00" />
          <circle cx="44" cy="27.5" r="3.8" fill="#7B3F00" />
          <circle cx="28" cy="27.5" r="2.6" fill="#5C2E00" />
          <circle cx="44" cy="27.5" r="2.6" fill="#5C2E00" />
          {/* Pupils */}
          <circle cx="28.5" cy="28" r="1.6" fill="#0F172A" />
          <circle cx="44.5" cy="28" r="1.6" fill="#0F172A" />
          {/* Eye shine */}
          <circle cx="29.5" cy="26.5" r="1" fill="white" opacity="0.9" />
          <circle cx="45.5" cy="26.5" r="1" fill="white" opacity="0.9" />
          {/* Upper lashes */}
          <path d="M22 24 Q28 21 34 24" stroke="#2d1a0a" strokeWidth="1.2" fill="none" strokeLinecap="round" />
          <path d="M38 24 Q44 21 50 24" stroke="#2d1a0a" strokeWidth="1.2" fill="none" strokeLinecap="round" />

          {/* ── NOSE — delicate ── */}
          <path d="M34.5 31 Q36 36 37.5 31" stroke="#D4956A" strokeWidth="1.2" fill="none" strokeLinecap="round" />
          <circle cx="33.8" cy="34.5" r="1" fill="#E8956A" opacity="0.3" />
          <circle cx="38.2" cy="34.5" r="1" fill="#E8956A" opacity="0.3" />

          {/* ── MOUTH — warm smile, lip color ── */}
          <path d="M29 38.5 Q36 43 43 38.5" stroke="#C2693A" strokeWidth="1.5" fill="none" strokeLinecap="round" />
          {/* Lips fill */}
          <path d="M29 38.5 Q36 42 43 38.5 Q36 40.5 29 38.5Z" fill="#E07050" opacity="0.6" />
          {/* Cupid bow */}
          <path d="M31 38.5 Q33 37 36 37.5 Q39 37 41 38.5" stroke="#C2693A" strokeWidth="0.8" fill="none" />
          {/* Corner dimples */}
          <circle cx="29.5" cy="38.5" r="0.8" fill="#D4956A" opacity="0.5" />
          <circle cx="42.5" cy="38.5" r="0.8" fill="#D4956A" opacity="0.5" />

          {/* ── CHEEKS — soft blush ── */}
          <ellipse cx="22" cy="33" rx="4" ry="2.5" fill="#F97316" opacity="0.1" />
          <ellipse cx="50" cy="33" rx="4" ry="2.5" fill="#F97316" opacity="0.1" />
        </g>
      </g>
    </svg>
  );
}
