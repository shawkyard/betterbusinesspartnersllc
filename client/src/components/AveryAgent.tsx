/**
 * AveryAgent — Floating Avery AI badge
 * Shown only on /avery-ai, replacing the Alma AI chat bubble on that page.
 * Badge shows Avery's photo (man in grey blazer).
 */
import { useState, useEffect } from 'react';

const AVERY_PHOTO = '/manus-storage/1629321822103_8fc6d721.jpg';

export default function AveryAgent() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 1000);
    return () => clearTimeout(t);
  }, []);

  const handleClick = () => {
    const el = document.getElementById('avery-command-center') || document.getElementById('avery-prompt-builder');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else {
      window.scrollTo({ top: window.innerHeight * 1.5, behavior: 'smooth' });
    }
  };

  if (!visible) return null;

  return (
    <>
      <style>{`
        @keyframes averyIn {
          from { opacity: 0; transform: translateY(20px) scale(0.9); }
          to   { opacity: 1; transform: translateY(0) scale(1); }
        }
        @keyframes averyGlow {
          0%, 100% { box-shadow: 0 0 0 0 rgba(249,115,22,0.6), 0 8px 30px rgba(0,0,0,0.6); }
          50%       { box-shadow: 0 0 0 10px rgba(249,115,22,0), 0 8px 30px rgba(0,0,0,0.6); }
        }
        .avery-btn:hover .avery-photo { transform: scale(1.07); }
        .avery-photo { transition: transform 0.25s ease; }
      `}</style>
      <div style={{
        position: 'fixed', bottom: '24px', right: '24px', zIndex: 9999,
        display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '8px',
        animation: 'averyIn 0.5s ease forwards',
      }}>
        {/* Label */}
        <div style={{
          background: 'rgba(10,8,4,0.9)', border: '1px solid rgba(249,115,22,0.4)',
          borderRadius: '10px', padding: '6px 13px',
          fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700,
          fontSize: '12px', color: 'white', letterSpacing: '0.02em',
          backdropFilter: 'blur(8px)', whiteSpace: 'nowrap',
        }}>
          Talk to Avery ↓
        </div>
        {/* Badge — Avery's photo */}
        <button
          className="avery-btn"
          onClick={handleClick}
          title="Talk to Avery AI"
          style={{
            background: 'none', border: 'none', cursor: 'pointer', padding: 0,
            borderRadius: '50%',
            animation: 'averyGlow 2.2s ease-in-out infinite',
          }}
        >
          <img
            className="avery-photo"
            src={AVERY_PHOTO}
            alt="Avery"
            style={{
              width: '84px', height: '84px', borderRadius: '50%',
              objectFit: 'cover', objectPosition: 'center top',
              display: 'block', border: '3px solid rgba(249,115,22,0.7)',
            }}
          />
        </button>
        {/* Live dot */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '5px', justifyContent: 'flex-end' }}>
          <span style={{
            width: '7px', height: '7px', background: '#22C55E', borderRadius: '50%',
            boxShadow: '0 0 6px rgba(34,197,94,0.8)',
          }} />
          <span style={{
            fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '10px',
            fontWeight: 600, color: 'rgba(255,255,255,0.5)', letterSpacing: '0.05em',
          }}>Avery AI • Live</span>
        </div>
      </div>
    </>
  );
}
