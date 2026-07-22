/**
 * SiteShowcase — Full-width showcase section
 * Real screenshots of live client sites, click to open iframe modal
 */

import { useState } from 'react';
import { X, ExternalLink, ChevronLeft, ChevronRight } from 'lucide-react';

// ── Site data with real screenshot URLs ───────────────────────────────────────
const SITES = [
  {
    name: 'Raidius',
    category: 'Digital Marketing',
    url: 'https://raidius.hawktech.agency',
    screenshot: '/manus-storage/raidius_b71fb83f.jpg',
    color: '#111827',
    desc: 'Full-stack digital marketing platform with lead tracking and analytics.',
  },
  {
    name: 'Cornerstone',
    category: 'Business Services',
    url: 'https://cornerstone.hawktech.agency',
    screenshot: '/manus-storage/cornerstone_6405b9cd.jpg',
    color: '#0F4C81',
    desc: 'Professional business services site with appointment booking and CRM.',
  },
  {
    name: 'Spartan',
    category: 'Fitness & Training',
    url: 'https://spartan.hawktech.agency',
    screenshot: '/manus-storage/spartan_4834a3c1.jpg',
    color: '#1a1a1a',
    desc: 'High-performance fitness brand site with class scheduling and membership.',
  },
  {
    name: 'Engman',
    category: 'Home Services',
    url: 'https://engman.hawktech.agency',
    screenshot: '/manus-storage/engman_e0373792.jpg',
    color: '#2D5016',
    desc: 'Landscaping and home services with quote calculator and booking.',
  },
  {
    name: 'KirkHawk',
    category: 'Real Estate',
    url: 'https://kirkhawk.hawktech.agency',
    screenshot: '/manus-storage/kirkhawk_cdb73474.jpg',
    color: '#7C3AED',
    desc: 'Real estate portfolio site with property listings and lead capture.',
  },
  {
    name: 'TomHawk Yard',
    category: 'Lawn & Landscaping',
    url: 'https://tomhawkyard.hawktech.agency',
    screenshot: '/manus-storage/tomhawkyard_e7f2c37d.jpg',
    color: '#166534',
    desc: 'Lawn care business with automated quote system and seasonal promotions.',
  },
  {
    name: 'GPS360',
    category: 'GPS & Fleet',
    url: 'https://gps360.hawktech.agency',
    screenshot: '/manus-storage/gps360_59bfe065.jpg',
    color: '#0369A1',
    desc: 'GPS fleet management platform with real-time tracking dashboard.',
  },
  {
    name: 'GymROI',
    category: 'Fitness Business',
    url: 'https://gymroi.hawktech.agency',
    screenshot: '/manus-storage/gymroi_38b4f57e.jpg',
    color: '#DC2626',
    desc: 'Gym ROI calculator and membership management platform.',
  },
  {
    name: 'PLR',
    category: 'Content & Media',
    url: 'https://plr.hawktech.agency',
    screenshot: '/manus-storage/plr_a4b11332.jpg',
    color: '#9333EA',
    desc: 'Private label rights content marketplace with digital downloads.',
  },
  {
    name: 'Lodos',
    category: 'Restaurant & Food',
    url: 'https://lodos.hawktech.agency',
    screenshot: '/manus-storage/lodos_5b072646.jpg',
    color: '#B45309',
    desc: 'Restaurant site with online ordering, menu management, and reservations.',
  },
  {
    name: 'DDTalks',
    category: 'Social & Community',
    url: 'https://ddtalks-new.mylocal.city/',
    screenshot: '/manus-storage/loyalty_2bd0d994.jpg',
    color: '#0F766E',
    desc: 'Community discussion platform with real-time conversations and engagement.',
  },
];

// ── Iframe Modal ──────────────────────────────────────────────────────────────
function SiteModal({ site, onClose, onPrev, onNext, hasPrev, hasNext }: {
  site: typeof SITES[0];
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
  hasPrev: boolean;
  hasNext: boolean;
}) {
  return (
    <div
      onClick={onClose}
      style={{
        position: 'fixed', inset: 0, zIndex: 9000,
        background: 'rgba(0,0,0,0.88)',
        backdropFilter: 'blur(12px)',
        display: 'flex', flexDirection: 'column',
        alignItems: 'center', justifyContent: 'center',
        padding: '20px',
        animation: 'fadeIn 0.2s ease',
      }}
    >
      {/* Modal container */}
      <div
        onClick={e => e.stopPropagation()}
        style={{
          width: '100%', maxWidth: '1200px',
          height: '90vh',
          display: 'flex', flexDirection: 'column',
          borderRadius: '16px',
          overflow: 'hidden',
          boxShadow: '0 32px 80px rgba(0,0,0,0.6)',
        }}
      >
        {/* Browser chrome bar */}
        <div style={{
          background: '#1a1a2e',
          padding: '12px 16px',
          display: 'flex', alignItems: 'center', gap: '12px',
          borderBottom: '1px solid rgba(255,255,255,0.1)',
          flexShrink: 0,
        }}>
          {/* Traffic lights */}
          <div style={{ display: 'flex', gap: '6px' }}>
            <div onClick={onClose} style={{ width: 12, height: 12, borderRadius: '50%', background: '#FF5F57', cursor: 'pointer' }} />
            <div style={{ width: 12, height: 12, borderRadius: '50%', background: '#FEBC2E' }} />
            <div style={{ width: 12, height: 12, borderRadius: '50%', background: '#28C840' }} />
          </div>
          {/* URL bar */}
          <div style={{
            flex: 1, background: 'rgba(255,255,255,0.08)',
            borderRadius: '8px', padding: '6px 12px',
            fontFamily: 'monospace', fontSize: '13px', color: 'rgba(255,255,255,0.7)',
            display: 'flex', alignItems: 'center', gap: '8px',
          }}>
            <span style={{ color: '#22C55E', fontSize: '10px' }}>🔒</span>
            {site.url}
          </div>
          {/* Open in new tab */}
          <a
            href={site.url}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: 'flex', alignItems: 'center', gap: '6px',
              color: 'rgba(255,255,255,0.6)',
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              fontSize: '12px', fontWeight: 600,
              textDecoration: 'none',
              padding: '6px 10px',
              background: 'rgba(255,255,255,0.08)',
              borderRadius: '6px',
              transition: 'all 0.15s ease',
              whiteSpace: 'nowrap',
            }}
            onMouseEnter={e => { (e.currentTarget as HTMLElement).style.color = 'white'; (e.currentTarget as HTMLElement).style.background = 'rgba(255,255,255,0.15)'; }}
            onMouseLeave={e => { (e.currentTarget as HTMLElement).style.color = 'rgba(255,255,255,0.6)'; (e.currentTarget as HTMLElement).style.background = 'rgba(255,255,255,0.08)'; }}
          >
            <ExternalLink size={12} />
            Open in new tab
          </a>
          {/* Close */}
          <button
            onClick={onClose}
            style={{
              background: 'rgba(255,255,255,0.08)', border: 'none',
              borderRadius: '8px', color: 'rgba(255,255,255,0.7)',
              cursor: 'pointer', padding: '6px 10px',
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              fontSize: '13px', display: 'flex', alignItems: 'center', gap: '4px',
              transition: 'all 0.15s ease',
            }}
            onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = 'rgba(255,255,255,0.15)'; (e.currentTarget as HTMLElement).style.color = 'white'; }}
            onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = 'rgba(255,255,255,0.08)'; (e.currentTarget as HTMLElement).style.color = 'rgba(255,255,255,0.7)'; }}
          >
            <X size={14} /> Close
          </button>
        </div>

        {/* iframe */}
        <iframe
          src={site.url}
          title={site.name}
          style={{ flex: 1, border: 'none', background: 'white' }}
          sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
        />
      </div>

      {/* Prev / Next nav */}
      {hasPrev && (
        <button
          onClick={e => { e.stopPropagation(); onPrev(); }}
          style={{
            position: 'fixed', left: '20px', top: '50%', transform: 'translateY(-50%)',
            background: 'rgba(255,255,255,0.1)', border: '1px solid rgba(255,255,255,0.2)',
            borderRadius: '50%', width: 48, height: 48,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            cursor: 'pointer', color: 'white', transition: 'all 0.15s ease',
          }}
          onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = 'rgba(249,115,22,0.8)'; }}
          onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = 'rgba(255,255,255,0.1)'; }}
        >
          <ChevronLeft size={22} />
        </button>
      )}
      {hasNext && (
        <button
          onClick={e => { e.stopPropagation(); onNext(); }}
          style={{
            position: 'fixed', right: '20px', top: '50%', transform: 'translateY(-50%)',
            background: 'rgba(255,255,255,0.1)', border: '1px solid rgba(255,255,255,0.2)',
            borderRadius: '50%', width: 48, height: 48,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            cursor: 'pointer', color: 'white', transition: 'all 0.15s ease',
          }}
          onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = 'rgba(249,115,22,0.8)'; }}
          onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = 'rgba(255,255,255,0.1)'; }}
        >
          <ChevronRight size={22} />
        </button>
      )}
    </div>
  );
}

// ── Site Card ─────────────────────────────────────────────────────────────────
function SiteCard({ site, onClick }: { site: typeof SITES[0]; onClick: () => void }) {
  const [hover, setHover] = useState(false);

  return (
    <div
      onClick={onClick}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        borderRadius: '16px',
        overflow: 'hidden',
        cursor: 'pointer',
        border: hover ? '2px solid #F97316' : '2px solid #E5E7EB',
        transition: 'all 0.25s ease',
        transform: hover ? 'translateY(-6px)' : 'none',
        boxShadow: hover ? '0 20px 50px rgba(0,0,0,0.18), 0 0 0 0 rgba(249,115,22,0)' : '0 4px 16px rgba(0,0,0,0.08)',
        background: 'white',
      }}
    >
      {/* Screenshot */}
      <div style={{ position: 'relative', aspectRatio: '16/10', overflow: 'hidden', background: '#f3f4f6' }}>
        <img
          src={site.screenshot}
          alt={`${site.name} website screenshot`}
          loading="lazy"
          style={{
            width: '100%', height: '100%',
            objectFit: 'cover', objectPosition: 'top',
            transition: 'transform 0.4s ease',
            transform: hover ? 'scale(1.04)' : 'scale(1)',
          }}
        />
        {/* Overlay on hover */}
        <div style={{
          position: 'absolute', inset: 0,
          background: hover ? 'rgba(0,0,0,0.35)' : 'rgba(0,0,0,0)',
          transition: 'background 0.25s ease',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>
          {hover && (
            <div style={{
              background: '#F97316',
              color: 'white',
              borderRadius: '100px',
              padding: '10px 24px',
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              fontWeight: 800,
              fontSize: '14px',
              display: 'flex', alignItems: 'center', gap: '8px',
              boxShadow: '0 4px 20px rgba(249,115,22,0.5)',
              animation: 'fadeInUp 0.2s ease',
            }}>
              Browse Site →
            </div>
          )}
        </div>
        {/* Category badge */}
        <div style={{
          position: 'absolute', top: '12px', left: '12px',
          background: site.color,
          color: 'white',
          borderRadius: '100px',
          padding: '4px 12px',
          fontFamily: "'Plus Jakarta Sans', sans-serif",
          fontWeight: 700,
          fontSize: '11px',
          letterSpacing: '0.04em',
          textTransform: 'uppercase',
        }}>
          {site.category}
        </div>
      </div>

      {/* Card footer */}
      <div style={{ padding: '16px 18px 18px' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '4px' }}>
          <h3 style={{
            fontFamily: "'Plus Jakarta Sans', sans-serif",
            fontWeight: 800, fontSize: '17px',
            color: '#111827', margin: 0,
          }}>
            {site.name}
          </h3>
          <div style={{
            width: 28, height: 28, borderRadius: '50%',
            background: hover ? '#F97316' : '#F3F4F6',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            transition: 'all 0.2s ease',
            flexShrink: 0,
          }}>
            <ExternalLink size={12} color={hover ? 'white' : '#9CA3AF'} />
          </div>
        </div>
        <p style={{
          fontFamily: "'Plus Jakarta Sans', sans-serif",
          fontSize: '13px', color: '#6B7280',
          margin: 0, lineHeight: 1.5,
        }}>
          {site.desc}
        </p>
      </div>
    </div>
  );
}

// ── Main Component ────────────────────────────────────────────────────────────
export default function SiteShowcase() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const openModal = (index: number) => setActiveIndex(index);
  const closeModal = () => setActiveIndex(null);
  const prevSite = () => setActiveIndex(i => (i !== null && i > 0 ? i - 1 : i));
  const nextSite = () => setActiveIndex(i => (i !== null && i < SITES.length - 1 ? i + 1 : i));

  return (
    <>
      <section style={{ background: '#f8f7f4', padding: '5rem 1.5rem' }}>
        <div style={{ maxWidth: 1280, margin: '0 auto' }}>
          {/* Section header */}
          <div style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
            <div style={{
              display: 'inline-flex', alignItems: 'center', gap: '8px',
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              fontWeight: 700, fontSize: '12px',
              letterSpacing: '0.08em', textTransform: 'uppercase',
              color: '#F97316', marginBottom: '1rem',
            }}>
              <span style={{ display: 'block', width: '1.5rem', height: '2px', background: '#F97316', borderRadius: '1px' }} />
              Live Client Sites
              <span style={{ display: 'block', width: '1.5rem', height: '2px', background: '#F97316', borderRadius: '1px' }} />
            </div>
            <h2 style={{
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              fontWeight: 900,
              fontSize: 'clamp(2rem, 4vw, 3rem)',
              color: '#111827',
              letterSpacing: '-0.025em',
              lineHeight: 1.1,
              margin: '0 0 1rem',
            }}>
              REAL SITES. <span style={{ color: '#F97316', fontStyle: 'italic' }}>REAL RESULTS.</span>
            </h2>
            <p style={{
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              fontSize: '1.125rem', color: '#4B5563',
              maxWidth: 560, margin: '0 auto', lineHeight: 1.65,
            }}>
              Every site below is live, real, and built by Better Business Partners. Click any card to browse the site right here — no new tab required.
            </p>
          </div>

          {/* Grid */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: '1.5rem',
          }} className="grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
            {SITES.map((site, i) => (
              <SiteCard key={site.name} site={site} onClick={() => openModal(i)} />
            ))}
          </div>

          {/* Bottom CTA */}
          <div style={{ textAlign: 'center', marginTop: '3rem' }}>
            <p style={{
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              fontSize: '1rem', color: '#6B7280',
              marginBottom: '1.25rem',
            }}>
              Want a site like these for your business?
            </p>
            <a href="/pricing" style={{ textDecoration: 'none' }}>
              <button style={{
                background: '#F97316',
                color: 'white',
                border: 'none',
                borderRadius: '2rem',
                padding: '15px 32px',
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontWeight: 800,
                fontSize: '16px',
                cursor: 'pointer',
                display: 'inline-flex', alignItems: 'center', gap: '8px',
                boxShadow: '0 6px 24px rgba(249,115,22,0.4)',
                transition: 'all 0.15s ease',
              }}
              onMouseEnter={e => { (e.currentTarget as HTMLElement).style.transform = 'translateY(-2px)'; (e.currentTarget as HTMLElement).style.boxShadow = '0 10px 32px rgba(249,115,22,0.5)'; }}
              onMouseLeave={e => { (e.currentTarget as HTMLElement).style.transform = 'none'; (e.currentTarget as HTMLElement).style.boxShadow = '0 6px 24px rgba(249,115,22,0.4)'; }}
              >
                Start My Site — $395/mo →
              </button>
            </a>
          </div>
        </div>
      </section>

      {/* Modal */}
      {activeIndex !== null && (
        <SiteModal
          site={SITES[activeIndex]}
          onClose={closeModal}
          onPrev={prevSite}
          onNext={nextSite}
          hasPrev={activeIndex > 0}
          hasNext={activeIndex < SITES.length - 1}
        />
      )}
    </>
  );
}
