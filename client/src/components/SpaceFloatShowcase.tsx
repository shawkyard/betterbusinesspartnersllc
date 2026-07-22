/**
 * SpaceFloatShowcase — LARGE VERSION
 * Deep-space floating gallery filling the full hero right column.
 * Cards range from tiny/distant to very large/close, drifting at different speeds.
 * Already in motion on page load. No interaction required.
 */
import { useEffect, useRef, useMemo } from 'react';

// ─── Asset catalogue ──────────────────────────────────────────────────────────
const WEBSITES = [
  { img: '/manus-storage/live-spartan_e2db0920.png',      label: 'Spartan Funding',          tag: 'Mortgage' },
  { img: '/manus-storage/live-cornerstone_3c9c1ad0.png',  label: 'Cornerstone Regenerative', tag: 'Healthcare' },
  { img: '/manus-storage/live-tomhawkyard_878df57d.png',  label: 'Tom Hawkyard',             tag: 'Real Estate' },
  { img: '/manus-storage/gps365-new_41e65325.png',        label: 'GPS365',                   tag: 'Fleet Tech' },
  { img: '/manus-storage/raidius-new_5648ea96.png',       label: 'Raidius IT',               tag: 'Managed IT' },
  { img: '/manus-storage/live-plr_72ae2417.png',          label: 'PLR Kingdom',              tag: 'SaaS' },
];

const INFOGRAPHICS = [
  { img: '/manus-storage/infographic-01_5409e070.webp',   label: 'AI Sales System' },
  { img: '/manus-storage/infographic-02_c0332135.webp',   label: 'Automation Blueprint' },
  { img: '/manus-storage/infographic-07_58436c7c.webp',   label: 'ICP Strategy Map' },
  { img: '/manus-storage/infographic-09_50ffc438.webp',   label: 'Sales Conversion' },
  { img: '/manus-storage/infographic-14_5dc87f78.webp',   label: 'Growth Framework' },
  { img: '/manus-storage/infographic-17_218a9bd7.webp',   label: 'ROI Dashboard' },
  { img: '/manus-storage/infographic-03_95644b8b.webp',   label: 'AI Agent Ecosystem' },
  { img: '/manus-storage/infographic-05_92ac339f.webp',   label: 'Data-to-Decision' },
];

const PPTS = [
  { img: '/manus-storage/alma-blueprint-cover-01_3589181d.png',  label: 'Alma AI Blueprint',    tag: 'Deck' },
  { img: '/manus-storage/loyalty-cover-01_c8d645d5.png',         label: 'Loyalty Intelligence', tag: 'Deck' },
  { img: '/manus-storage/infographic-3-cover-01_93e72c9f.png',   label: 'Infographic Design',   tag: 'Deck' },
];

// ─── Seeded pseudo-random ─────────────────────────────────────────────────────
function sr(n: number): number {
  const x = Math.sin(n * 9301 + 49297) * 233280;
  return x - Math.floor(x);
}

// ─── Float item type ──────────────────────────────────────────────────────────
type FloatItem = {
  img: string;
  label: string;
  tag?: string;
  type: 'website' | 'infographic' | 'ppt';
  depth: number;   // 0=far/tiny, 1=close/huge
  startFrac: number; // 0–1 initial position fraction across track
  laneY: number;   // 0–1 vertical position fraction
  speed: number;   // px/sec
  aspect: number;  // w/h
};

function buildItems(): FloatItem[] {
  const items: FloatItem[] = [];
  let idx = 0;

  // Depth tiers — spread across full range for dramatic parallax
  const depthPool = [0.06, 0.12, 0.22, 0.35, 0.50, 0.65, 0.78, 0.88, 0.95];

  const add = (img: string, label: string, tag: string | undefined, type: FloatItem['type'], aspect: number) => {
    const depth = depthPool[idx % depthPool.length] + (sr(idx + 7) - 0.5) * 0.06;
    const clampedDepth = Math.max(0.04, Math.min(0.97, depth));
    // Far = fast, close = slow (parallax)
    const speed = 12 + (1 - clampedDepth) * 55 + sr(idx + 33) * 10;
    items.push({
      img, label, tag, type, aspect,
      depth: clampedDepth,
      startFrac: sr(idx + 100),
      laneY: 0.01 + sr(idx + 200) * 0.88,
      speed,
    });
    idx++;
  };

  // Add all assets — websites twice at different depths for more variety
  WEBSITES.forEach((w) => add(w.img, w.label, w.tag, 'website', 16 / 10));
  INFOGRAPHICS.forEach((g) => add(g.img, g.label, undefined, 'infographic', 3 / 4));
  PPTS.forEach((p) => add(p.img, p.label, p.tag, 'ppt', 16 / 9));
  // Second pass of websites at shifted depths
  WEBSITES.slice(0, 4).forEach((w) => add(w.img, w.label, w.tag, 'website', 16 / 10));
  // Second pass of infographics
  INFOGRAPHICS.slice(0, 4).forEach((g) => add(g.img, g.label, undefined, 'infographic', 3 / 4));

  return items;
}

// ─── Starfield ────────────────────────────────────────────────────────────────
function Starfield({ width, height }: { width: number; height: number }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const rafRef = useRef<number>(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const N = 420;
    type Star = { x: number; y: number; r: number; ts: number; ba: number };
    const stars: Star[] = Array.from({ length: N }, (_, i) => ({
      x: sr(i * 3 + 1) * width,
      y: sr(i * 7 + 2) * height,
      r: 0.3 + sr(i * 11 + 3) * 2.2,
      ts: 0.25 + sr(i * 13 + 4) * 1.4,
      ba: 0.2 + sr(i * 17 + 5) * 0.8,
    }));

    // Larger glow clusters
    const clusters: Star[] = Array.from({ length: 18 }, (_, i) => ({
      x: sr(i * 31 + 99) * width,
      y: sr(i * 37 + 77) * height,
      r: 3 + sr(i * 41 + 55) * 4,
      ts: 0.1 + sr(i * 43 + 33) * 0.35,
      ba: 0.12 + sr(i * 47 + 11) * 0.3,
    }));

    let frame = 0;
    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      frame++;
      const t = frame * 0.007;

      stars.forEach((s) => {
        const alpha = s.ba * (0.45 + 0.55 * Math.sin(t * s.ts + s.x * 0.008));
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255,255,255,${alpha.toFixed(3)})`;
        ctx.fill();
      });

      clusters.forEach((s) => {
        const alpha = s.ba * (0.35 + 0.65 * Math.sin(t * s.ts + s.y * 0.006));
        const g = ctx.createRadialGradient(s.x, s.y, 0, s.x, s.y, s.r * 4);
        g.addColorStop(0, `rgba(210,220,255,${(alpha * 0.95).toFixed(3)})`);
        g.addColorStop(0.35, `rgba(180,195,255,${(alpha * 0.45).toFixed(3)})`);
        g.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r * 4, 0, Math.PI * 2);
        ctx.fillStyle = g;
        ctx.fill();
      });

      rafRef.current = requestAnimationFrame(draw);
    };
    draw();
    return () => cancelAnimationFrame(rafRef.current);
  }, [width, height]);

  return (
    <canvas
      ref={canvasRef}
      width={width}
      height={height}
      style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}
    />
  );
}

// ─── Main component ───────────────────────────────────────────────────────────
// These are the logical dimensions — the component fills its container via CSS
const LOGICAL_W = 900;
const LOGICAL_H = 680;

// Card width range: tiny distant → very large close
const MIN_CARD_W = 90;
const MAX_CARD_W = 400;

export default function SpaceFloatShowcase() {
  const items = useMemo(() => buildItems(), []);

  const offsetsRef = useRef<number[]>(
    items.map((item) => {
      const cardW = MIN_CARD_W + item.depth * (MAX_CARD_W - MIN_CARD_W);
      const trackW = LOGICAL_W + cardW + 100;
      return item.startFrac * trackW;
    })
  );
  const rafRef = useRef<number>(0);
  const lastRef = useRef<number>(0);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const animate = (ts: number) => {
      const dt = Math.min((ts - lastRef.current) / 1000, 0.05);
      lastRef.current = ts;

      items.forEach((item, i) => {
        const cardW = MIN_CARD_W + item.depth * (MAX_CARD_W - MIN_CARD_W);
        const trackW = LOGICAL_W + cardW + 100;
        offsetsRef.current[i] += item.speed * dt;
        if (offsetsRef.current[i] > trackW) {
          offsetsRef.current[i] -= trackW;
        }
        const el = cardRefs.current[i];
        if (el) {
          const x = offsetsRef.current[i] - cardW - 50;
          el.style.transform = `translateX(${x}px)`;
        }
      });

      rafRef.current = requestAnimationFrame(animate);
    };
    rafRef.current = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(rafRef.current);
  }, [items]);

  return (
    <div
      style={{
        position: 'relative',
        width: '100%',
        height: `${LOGICAL_H}px`,
        borderRadius: '18px',
        overflow: 'hidden',
        background: 'radial-gradient(ellipse at 35% 45%, #08082a 0%, #030310 55%, #010108 100%)',
        boxShadow: '0 0 120px rgba(249,115,22,0.12), 0 0 0 1px rgba(255,255,255,0.05), inset 0 0 80px rgba(0,0,12,0.9)',
      }}
    >
      <Starfield width={LOGICAL_W} height={LOGICAL_H} />

      {/* Nebula glow layers */}
      <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at 80% 20%, rgba(249,115,22,0.09) 0%, transparent 48%)', pointerEvents: 'none' }} />
      <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at 10% 80%, rgba(99,102,241,0.08) 0%, transparent 42%)', pointerEvents: 'none' }} />
      <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at 55% 50%, rgba(16,185,129,0.05) 0%, transparent 38%)', pointerEvents: 'none' }} />

      {/* Cards sorted by depth so far ones render behind near ones */}
      {[...items]
        .map((item, i) => ({ item, i }))
        .sort((a, b) => a.item.depth - b.item.depth)
        .map(({ item, i }) => {
          const cardW = Math.round(MIN_CARD_W + item.depth * (MAX_CARD_W - MIN_CARD_W));
          const cardH = Math.round(cardW / item.aspect);
          const maxTop = Math.max(0, LOGICAL_H - cardH - 10);
          const top = Math.round(item.laneY * maxTop);
          const opacity = 0.2 + item.depth * 0.8;
          const blurPx = Math.max(0, Math.round((1 - item.depth) * 3.5));
          const brightness = 0.45 + item.depth * 0.55;
          const hasBrowserChrome = item.type === 'website' && cardW > 160;
          const chromeH = hasBrowserChrome ? 18 : 0;
          const borderAlpha = (0.04 + item.depth * 0.2).toFixed(2);
          const glowColor = item.type === 'website'
            ? `rgba(249,115,22,${(item.depth * 0.22).toFixed(2)})`
            : item.type === 'ppt'
            ? `rgba(99,102,241,${(item.depth * 0.22).toFixed(2)})`
            : `rgba(16,185,129,${(item.depth * 0.18).toFixed(2)})`;
          const boxShadow = item.depth > 0.5
            ? `0 ${Math.round(item.depth * 28)}px ${Math.round(item.depth * 56)}px rgba(0,0,0,0.85), 0 0 ${Math.round(item.depth * 24)}px ${glowColor}`
            : `0 4px 14px rgba(0,0,0,0.65)`;

          return (
            <div
              key={i}
              ref={(el) => { cardRefs.current[i] = el; }}
              style={{
                position: 'absolute',
                top: `${top}px`,
                left: 0,
                width: `${cardW}px`,
                height: `${cardH}px`,
                willChange: 'transform',
                opacity,
                filter: [
                  blurPx > 0 ? `blur(${blurPx}px)` : '',
                  `brightness(${brightness.toFixed(2)})`,
                ].filter(Boolean).join(' ') || undefined,
                zIndex: Math.round(item.depth * 20),
              }}
            >
              <div style={{
                width: '100%',
                height: '100%',
                borderRadius: '8px',
                overflow: 'hidden',
                border: `1px solid rgba(255,255,255,${borderAlpha})`,
                boxShadow,
                background: '#060616',
                display: 'flex',
                flexDirection: 'column',
              }}>
                {hasBrowserChrome && (
                  <div style={{
                    height: `${chromeH}px`,
                    background: 'rgba(18,18,38,0.97)',
                    borderBottom: '1px solid rgba(255,255,255,0.07)',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '4px',
                    padding: '0 8px',
                    flexShrink: 0,
                  }}>
                    {['#ef4444','#f59e0b','#22c55e'].map((c) => (
                      <div key={c} style={{ width: '6px', height: '6px', borderRadius: '50%', background: c, opacity: 0.65 }} />
                    ))}
                    {cardW > 220 && (
                      <div style={{ flex: 1, height: '8px', background: 'rgba(255,255,255,0.05)', borderRadius: '4px', marginLeft: '6px' }} />
                    )}
                  </div>
                )}
                <img
                  src={item.img}
                  alt={item.label}
                  style={{
                    width: '100%',
                    height: `calc(100% - ${chromeH}px)`,
                    objectFit: 'cover',
                    objectPosition: 'top center',
                    display: 'block',
                    flexShrink: 0,
                  }}
                  loading="lazy"
                />
              </div>

              {/* Label badge — only for large close cards */}
              {item.depth > 0.72 && cardW > 240 && (
                <div style={{
                  position: 'absolute',
                  bottom: '-22px',
                  left: '50%',
                  transform: 'translateX(-50%)',
                  background: 'rgba(4,4,18,0.88)',
                  backdropFilter: 'blur(8px)',
                  border: '1px solid rgba(255,255,255,0.1)',
                  borderRadius: '100px',
                  padding: '3px 12px',
                  whiteSpace: 'nowrap',
                  fontSize: '10px',
                  fontWeight: 700,
                  color: 'rgba(255,255,255,0.75)',
                  letterSpacing: '0.05em',
                  textTransform: 'uppercase',
                  zIndex: 5,
                  fontFamily: "'Plus Jakarta Sans', sans-serif",
                }}>
                  {item.tag ?? item.label}
                </div>
              )}
            </div>
          );
        })}

      {/* Edge fade masks — wide soft fade on all sides */}
      <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to right, #010108 0%, rgba(1,1,8,0.65) 7%, transparent 16%, transparent 84%, rgba(1,1,8,0.65) 93%, #010108 100%)', pointerEvents: 'none', zIndex: 25 }} />
      <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to bottom, rgba(1,1,8,0.6) 0%, transparent 10%, transparent 90%, rgba(1,1,8,0.6) 100%)', pointerEvents: 'none', zIndex: 25 }} />

      {/* Live work badge */}
      <div style={{ position: 'absolute', bottom: '16px', right: '18px', zIndex: 30, display: 'flex', alignItems: 'center', gap: '7px' }}>
        <div style={{ width: '7px', height: '7px', borderRadius: '50%', background: '#22C55E', boxShadow: '0 0 10px #22C55E' }} />
        <span style={{ fontSize: '10px', fontWeight: 700, color: 'rgba(255,255,255,0.4)', letterSpacing: '0.08em', textTransform: 'uppercase', fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
          Live Client Work
        </span>
      </div>

      {/* Type labels top-left */}
      <div style={{ position: 'absolute', top: '16px', left: '18px', zIndex: 30, display: 'flex', gap: '7px', flexWrap: 'wrap' }}>
        {[
          { label: 'Websites', color: '#F97316' },
          { label: 'Infographics', color: '#10B981' },
          { label: 'Decks', color: '#818CF8' },
        ].map(({ label, color }) => (
          <div key={label} style={{
            background: 'rgba(0,0,0,0.65)',
            backdropFilter: 'blur(8px)',
            border: `1px solid ${color}44`,
            borderRadius: '100px',
            padding: '3px 10px',
            fontSize: '9px',
            fontWeight: 700,
            color,
            letterSpacing: '0.07em',
            textTransform: 'uppercase',
            fontFamily: "'Plus Jakarta Sans', sans-serif",
          }}>
            {label}
          </div>
        ))}
      </div>
    </div>
  );
}
