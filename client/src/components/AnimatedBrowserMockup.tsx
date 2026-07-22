import { useState, useEffect, useRef } from 'react';

// ── Site data with all page screenshots ─────────────────────────────────────
export const BROWSER_SITES = [
  {
    key: 'spartan',
    name: 'Spartan Funding',
    url: 'engman.hawktech.agency',
    industry: 'MORTGAGE',
    color: '#F97316',
    pages: [
      { img: '/manus-storage/spartan_page1_4dc72fc4.png', label: 'Home' },
      { img: '/manus-storage/spartan_page2_859ba55c.png', label: 'About' },
      { img: '/manus-storage/spartan_page3_4ff5b9ce.png', label: 'Services' },
      { img: '/manus-storage/spartan_page4_4172f648.png', label: 'Contact' },
    ],
  },
  {
    key: 'cornerstone',
    name: 'Cornerstone Regenerative',
    url: 'cornerstone.hawktech.agency',
    industry: 'MEDICAL',
    color: '#10B981',
    pages: [
      { img: '/manus-storage/cornerstone_page1_1e1fa449.png', label: 'Home' },
      { img: '/manus-storage/cornerstone_page2_7f5e939d.png', label: 'Services' },
      { img: '/manus-storage/cornerstone_page3_550a8eb9.png', label: 'About' },
      { img: '/manus-storage/cornerstone_page4_83d2be41.png', label: 'Contact' },
    ],
  },
  {
    key: 'tomhawkyard',
    name: 'Tom Hawkyard',
    url: 'tomhawkyard.hawktech.agency',
    industry: 'REAL ESTATE',
    color: '#3B82F6',
    pages: [
      { img: '/manus-storage/tomhawkyard_page1_8ce3c00e.png', label: 'Home' },
      { img: '/manus-storage/tomhawkyard_page2_83e1a894.png', label: 'Listings' },
      { img: '/manus-storage/tomhawkyard_page3_e609f887.png', label: 'About' },
      { img: '/manus-storage/tomhawkyard_page4_71f87f75.png', label: 'Contact' },
    ],
  },
  {
    key: 'plr',
    name: 'PLR Kingdom',
    url: 'plr.hawktech.agency',
    industry: 'SAAS / CONTENT',
    color: '#8B5CF6',
    pages: [
      { img: '/manus-storage/plr_page1_189c76c8.png', label: 'Home' },
      { img: '/manus-storage/plr_page2_4c0c46e2.png', label: 'Library' },
      { img: '/manus-storage/plr_page3_52877dda.png', label: 'Pricing' },
      { img: '/manus-storage/plr_page4_5ff22998.png', label: 'About' },
    ],
  },
  {
    key: 'gps365',
    name: 'GPS365',
    url: 'gps365.hawktech.agency',
    industry: 'FLEET TECH',
    color: '#EAB308',
    pages: [
      { img: '/manus-storage/gps365_page1_315b9d4e.png', label: 'Home' },
      { img: '/manus-storage/gps365_page2_ac556f78.png', label: 'Features' },
      { img: '/manus-storage/gps365_page3_7b3885d1.png', label: 'Pricing' },
      { img: '/manus-storage/gps365_page4_3ec376b9.png', label: 'Contact' },
    ],
  },
  {
    key: 'raidius',
    name: 'Raidius IT Solutions',
    url: 'raidius-it.hawktech.agency',
    industry: 'MANAGED IT',
    color: '#06B6D4',
    pages: [
      { img: '/manus-storage/raidius_page1_00ccfae9.png', label: 'Home' },
      { img: '/manus-storage/raidius_page2_27670aea.png', label: 'Services' },
      { img: '/manus-storage/raidius_page3_682ddf23.png', label: 'About' },
      { img: '/manus-storage/raidius_page4_e55d7ab1.png', label: 'Contact' },
    ],
  },
];

// ── Cursor positions to simulate browsing ───────────────────────────────────
const CURSOR_PATHS = [
  // Simulate moving to nav, clicking, scrolling
  [
    { x: 60, y: 12, delay: 0 },
    { x: 45, y: 12, delay: 600 },
    { x: 45, y: 12, delay: 1200 },
    { x: 50, y: 40, delay: 1800 },
    { x: 30, y: 55, delay: 2400 },
    { x: 30, y: 70, delay: 3000 },
  ],
  [
    { x: 20, y: 30, delay: 0 },
    { x: 50, y: 20, delay: 500 },
    { x: 70, y: 12, delay: 1000 },
    { x: 70, y: 12, delay: 1600 },
    { x: 60, y: 50, delay: 2200 },
    { x: 40, y: 65, delay: 2800 },
  ],
  [
    { x: 80, y: 15, delay: 0 },
    { x: 55, y: 15, delay: 700 },
    { x: 55, y: 15, delay: 1400 },
    { x: 35, y: 35, delay: 2000 },
    { x: 50, y: 60, delay: 2600 },
    { x: 65, y: 75, delay: 3200 },
  ],
];

interface Props {
  startSiteIndex?: number;
  siteInterval?: number; // ms per site
  pageInterval?: number; // ms per page
  label?: string;
  labelColor?: string;
}

export default function AnimatedBrowserMockup({
  startSiteIndex = 0,
  siteInterval = 16000,
  pageInterval = 3800,
  label = 'Sales Machines — Live',
  labelColor = '#F97316',
}: Props) {
  const [siteIdx, setSiteIdx] = useState(startSiteIndex % BROWSER_SITES.length);
  const [pageIdx, setPageIdx] = useState(0);
  const [transitioning, setTransitioning] = useState(false);
  const [cursorPos, setCursorPos] = useState({ x: 50, y: 50 });
  const [cursorVisible, setCursorVisible] = useState(true);
  const [scrollY, setScrollY] = useState(0);
  const cursorPathRef = useRef(0);
  const cursorStepRef = useRef(0);
  const cursorTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const site = BROWSER_SITES[siteIdx];
  const page = site.pages[pageIdx];

  // Animate cursor along a path
  const animateCursor = () => {
    const path = CURSOR_PATHS[cursorPathRef.current % CURSOR_PATHS.length];
    const step = cursorStepRef.current;
    if (step >= path.length) {
      cursorPathRef.current += 1;
      cursorStepRef.current = 0;
      return;
    }
    const point = path[step];
    cursorTimerRef.current = setTimeout(() => {
      setCursorPos({ x: point.x, y: point.y });
      cursorStepRef.current += 1;
      animateCursor();
    }, step === 0 ? 0 : path[step].delay - path[step - 1].delay);
  };

  // Page cycling within a site
  useEffect(() => {
    const t = setInterval(() => {
      setTransitioning(true);
      setTimeout(() => {
        setPageIdx(p => {
          const next = (p + 1) % site.pages.length;
          // Reset scroll and cursor on new page
          setScrollY(0);
          cursorPathRef.current += 1;
          cursorStepRef.current = 0;
          if (cursorTimerRef.current) clearTimeout(cursorTimerRef.current);
          animateCursor();
          return next;
        });
        setTransitioning(false);
      }, 350);
    }, pageInterval);
    return () => clearInterval(t);
  }, [siteIdx, pageInterval]);

  // Site cycling
  useEffect(() => {
    const t = setInterval(() => {
      setTransitioning(true);
      setTimeout(() => {
        setSiteIdx(s => (s + 1) % BROWSER_SITES.length);
        setPageIdx(0);
        setScrollY(0);
        setTransitioning(false);
      }, 400);
    }, siteInterval);
    return () => clearInterval(t);
  }, [siteInterval]);

  // Scroll simulation
  useEffect(() => {
    const t = setInterval(() => {
      setScrollY(y => {
        if (y >= 60) return 0;
        return y + 8;
      });
    }, 180);
    return () => clearInterval(t);
  }, [pageIdx]);

  // Start cursor animation
  useEffect(() => {
    animateCursor();
    return () => {
      if (cursorTimerRef.current) clearTimeout(cursorTimerRef.current);
    };
  }, []);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 0 }}>
      {/* Label bar */}
      <div style={{
        display: 'flex', alignItems: 'center', gap: '10px',
        padding: '10px 18px',
        background: 'rgba(2,8,40,0.95)',
        border: `2px solid ${labelColor}66`,
        borderBottom: 'none',
        borderRadius: '16px 16px 0 0',
        boxShadow: `0 0 20px ${labelColor}18`,
      }}>
        <div style={{ flex: 1, height: 1, background: `linear-gradient(to right, transparent, ${labelColor}55)` }} />
        <span style={{
          fontFamily: "'Plus Jakarta Sans', sans-serif",
          fontWeight: 800, fontSize: '11px',
          color: labelColor, letterSpacing: '0.1em',
          textTransform: 'uppercase', whiteSpace: 'nowrap',
        }}>{label}</span>
        <div style={{ flex: 1, height: 1, background: `linear-gradient(to left, transparent, ${labelColor}55)` }} />
      </div>

      {/* Browser chrome */}
      <div style={{
        background: '#0d0d1f',
        border: `2px solid ${site.color}55`,
        borderTop: `1px solid ${site.color}33`,
        borderRadius: '0 0 16px 16px',
        overflow: 'hidden',
        boxShadow: `0 16px 50px rgba(0,0,0,0.5), 0 0 0 1px ${site.color}22, 0 0 40px ${site.color}12`,
      }}>
        {/* Browser toolbar */}
        <div style={{
          background: '#141428',
          padding: '8px 12px',
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          borderBottom: '1px solid rgba(255,255,255,0.06)',
        }}>
          {/* Traffic lights */}
          <div style={{ display: 'flex', gap: '5px' }}>
            <div style={{ width: 10, height: 10, borderRadius: '50%', background: '#FF5F57' }} />
            <div style={{ width: 10, height: 10, borderRadius: '50%', background: '#FFBD2E' }} />
            <div style={{ width: 10, height: 10, borderRadius: '50%', background: '#28C840' }} />
          </div>
          {/* Nav buttons */}
          <div style={{ display: 'flex', gap: '4px' }}>
            <div style={{ width: 20, height: 20, borderRadius: '4px', background: 'rgba(255,255,255,0.05)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <svg width="8" height="8" viewBox="0 0 8 8" fill="none"><path d="M5 1L2 4l3 3" stroke="rgba(255,255,255,0.4)" strokeWidth="1.5" strokeLinecap="round"/></svg>
            </div>
            <div style={{ width: 20, height: 20, borderRadius: '4px', background: 'rgba(255,255,255,0.05)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <svg width="8" height="8" viewBox="0 0 8 8" fill="none"><path d="M3 1l3 3-3 3" stroke="rgba(255,255,255,0.4)" strokeWidth="1.5" strokeLinecap="round"/></svg>
            </div>
          </div>
          {/* URL bar */}
          <div style={{
            flex: 1,
            background: 'rgba(255,255,255,0.06)',
            border: '1px solid rgba(255,255,255,0.1)',
            borderRadius: '6px',
            padding: '4px 10px',
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
          }}>
            <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
              <path d="M5 1a4 4 0 100 8A4 4 0 005 1z" stroke="#22C55E" strokeWidth="1.2"/>
              <path d="M3 5h4M5 3v4" stroke="#22C55E" strokeWidth="1.2"/>
            </svg>
            <span style={{ fontFamily: 'monospace', fontSize: '11px', color: 'rgba(255,255,255,0.5)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
              {site.url}/{page.label.toLowerCase() === 'home' ? '' : page.label.toLowerCase()}
            </span>
          </div>
          {/* Industry badge */}
          <div style={{
            padding: '3px 8px',
            background: `${site.color}22`,
            border: `1px solid ${site.color}44`,
            borderRadius: '6px',
            fontFamily: "'Plus Jakarta Sans', sans-serif",
            fontWeight: 700,
            fontSize: '9px',
            color: site.color,
            letterSpacing: '0.06em',
            whiteSpace: 'nowrap',
          }}>{site.industry}</div>
        </div>

        {/* Page tabs */}
        <div style={{
          background: '#111124',
          padding: '0 12px',
          display: 'flex',
          gap: '2px',
          borderBottom: '1px solid rgba(255,255,255,0.05)',
        }}>
          {site.pages.map((p, i) => (
            <div key={i} style={{
              padding: '5px 12px',
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              fontSize: '10px',
              fontWeight: i === pageIdx ? 700 : 500,
              color: i === pageIdx ? site.color : 'rgba(255,255,255,0.3)',
              borderBottom: i === pageIdx ? `2px solid ${site.color}` : '2px solid transparent',
              cursor: 'default',
              transition: 'all 0.2s',
              whiteSpace: 'nowrap',
            }}>{p.label}</div>
          ))}
        </div>

        {/* Viewport — screenshot with scroll simulation */}
        <div style={{
          position: 'relative',
          height: '260px',
          overflow: 'hidden',
          background: '#000',
        }}>
          {/* Screenshot */}
          <img
            src={page.img}
            alt={`${site.name} - ${page.label}`}
            style={{
              width: '100%',
              height: 'auto',
              display: 'block',
              transform: `translateY(-${scrollY}px)`,
              transition: transitioning ? 'opacity 0.35s ease' : 'transform 0.3s ease',
              opacity: transitioning ? 0 : 1,
              objectFit: 'cover',
              objectPosition: 'top',
            }}
          />

          {/* Animated cursor */}
          {cursorVisible && (
            <div style={{
              position: 'absolute',
              left: `${cursorPos.x}%`,
              top: `${cursorPos.y}%`,
              transform: 'translate(-50%, -50%)',
              transition: 'left 0.6s cubic-bezier(0.25, 0.46, 0.45, 0.94), top 0.6s cubic-bezier(0.25, 0.46, 0.45, 0.94)',
              pointerEvents: 'none',
              zIndex: 10,
            }}>
              {/* Cursor SVG */}
              <svg width="18" height="22" viewBox="0 0 18 22" fill="none" style={{ filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.8))' }}>
                <path d="M1 1l6 16 3-5 5 5 2-2-5-5 5-3L1 1z" fill="white" stroke="rgba(0,0,0,0.6)" strokeWidth="1.5" strokeLinejoin="round"/>
              </svg>
              {/* Click ripple effect */}
              <div style={{
                position: 'absolute',
                top: '50%', left: '50%',
                transform: 'translate(-50%, -50%)',
                width: '20px', height: '20px',
                borderRadius: '50%',
                border: `1px solid ${site.color}`,
                opacity: 0.4,
                animation: 'cursorRipple 1.5s ease-out infinite',
              }} />
            </div>
          )}

          {/* Scroll indicator */}
          <div style={{
            position: 'absolute',
            right: '6px',
            top: '8px',
            bottom: '8px',
            width: '3px',
            background: 'rgba(255,255,255,0.06)',
            borderRadius: '2px',
          }}>
            <div style={{
              width: '100%',
              height: `${Math.max(15, 100 - scrollY * 1.2)}%`,
              background: `${site.color}88`,
              borderRadius: '2px',
              marginTop: `${scrollY * 0.4}%`,
              transition: 'margin-top 0.3s ease, height 0.3s ease',
            }} />
          </div>
        </div>

        {/* Footer bar */}
        <div style={{
          background: '#0d0d1f',
          padding: '6px 12px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          borderTop: '1px solid rgba(255,255,255,0.05)',
        }}>
          <span style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '10px', color: 'rgba(255,255,255,0.35)', fontWeight: 600 }}>
            {site.name}
          </span>
          <a
            href={`https://${site.url}`}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              fontSize: '10px',
              color: site.color,
              fontWeight: 700,
              textDecoration: 'none',
              display: 'flex',
              alignItems: 'center',
              gap: '4px',
            }}
          >
            Visit Site
            <svg width="8" height="8" viewBox="0 0 8 8" fill="none"><path d="M1 7L7 1M7 1H3M7 1v4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/></svg>
          </a>
        </div>
      </div>

      <style>{`
        @keyframes cursorRipple {
          0% { transform: translate(-50%, -50%) scale(0.5); opacity: 0.6; }
          100% { transform: translate(-50%, -50%) scale(2.5); opacity: 0; }
        }
      `}</style>
    </div>
  );
}
