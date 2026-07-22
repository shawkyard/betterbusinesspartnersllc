// ============================================================
// betterbusinesspartnersllc.com — 404 Not Found Page
// Design: "Friendly Money" — warm, light, rounded, approachable
// ============================================================

import { Link } from 'wouter';
import { ArrowLeft, ArrowRight } from 'lucide-react';
export default function NotFound() {
  return (
    <div style={{ background: '#FAFAFA', minHeight: '100vh', fontFamily: 'DM Sans, sans-serif' }}>
      <div
        className="flex flex-col items-center justify-center px-5 text-center"
        style={{ minHeight: '80vh', paddingTop: '80px' }}
      >
        {/* Big friendly emoji */}
        <div className="text-8xl mb-4">🤔</div>

        {/* Ghost 404 number */}
        <div
          style={{
            fontFamily: 'Nunito, sans-serif',
            fontWeight: 900,
            fontSize: 'clamp(5rem, 15vw, 10rem)',
            color: '#F0F0F8',
            letterSpacing: '-0.05em',
            lineHeight: 1,
            marginBottom: '-1rem',
          }}
        >
          404
        </div>

        <h1
          style={{
            fontFamily: 'Nunito, sans-serif',
            fontWeight: 900,
            fontSize: 'clamp(1.5rem, 4vw, 2.25rem)',
            color: '#1A1A3E',
            letterSpacing: '-0.03em',
            marginBottom: '0.75rem',
          }}
        >
          Oops! Page Not Found
        </h1>
        <p className="text-lg mb-8 max-w-sm" style={{ color: '#6B7280', lineHeight: 1.6 }}>
          This page doesn't exist yet — but we're building new things every day!
        </p>

        <div className="flex flex-wrap gap-4 justify-center">
          <Link href="/">
            <button
              className="flex items-center gap-2 px-6 py-3 rounded-full font-black"
              style={{
                fontFamily: 'Nunito, sans-serif',
                background: 'linear-gradient(135deg, #FF6B35, #FF8C42)',
                color: 'white',
                border: 'none',
                cursor: 'pointer',
                boxShadow: '0 6px 24px rgba(255,107,53,0.35)',
              }}
            >
              <ArrowLeft size={16} /> Back to Home
            </button>
          </Link>
          <Link href="/systems">
            <button
              className="flex items-center gap-2 px-6 py-3 rounded-full font-black"
              style={{
                fontFamily: 'Nunito, sans-serif',
                background: 'white',
                color: '#374151',
                border: '2px solid #F0F0F8',
                cursor: 'pointer',
              }}
            >
              Browse Systems <ArrowRight size={16} />
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
}
