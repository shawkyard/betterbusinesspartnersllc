/* ============================================================
   SpaceShowroom — Deep-space floating website showcase
   Dark starfield background, site cards drifting in 3D parallax.
   Click any card → opens SiteLightbox modal (never navigates away).
   ============================================================ */
import { useState, useEffect, useRef } from 'react';
import SiteLightbox from '@/components/SiteLightbox';
import type { ClientSite } from '@/lib/systems-data';

// ── Showcase sites (real + placeholder) ──────────────────────────────────────
const SHOWCASE_SITES: ClientSite[] = [
  {
    id: 'ss-001',
    slug: 'radius-it-solutions',
    clientName: 'Radius IT Solutions',
    subdomain: 'radius-it.hawktech.agency',
    tagline: 'Managed IT that scales with you.',
    description: 'High-converting managed IT services site with trust architecture, service showcase, and multi-step lead capture targeting SMBs.',
    industry: 'IT / Technology',
    siteType: 'Lead Generation Site',
    status: 'Live',
    featured: true,
    dateAdded: '2026-04-01',
    accentColor: '#3B82F6',
    gradient: 'linear-gradient(135deg, #1E40AF, #3B82F6)',
    tags: ['IT', 'Lead Gen', 'B2B'],
    highlights: ['Multi-step inquiry form', 'Service tier comparison', 'Trust signal architecture', 'Local SEO structure'],
    launchDate: 'April 2026',
  },
  {
    id: 'ss-002',
    slug: 'cornerstone-regenerative',
    clientName: 'Cornerstone Regenerative',
    subdomain: 'cornerstone.hawktech.agency',
    tagline: 'Regenerative medicine for real people.',
    description: 'Trust-first regenerative medicine site targeting adults 50+ and athletes. Features a 7-step patient journey and soft-sell consultation booking.',
    industry: 'Healthcare / Medical',
    siteType: 'Healthcare Consultation Site',
    status: 'Live',
    featured: true,
    dateAdded: '2026-04-20',
    accentColor: '#00ACC1',
    gradient: 'linear-gradient(135deg, #0A1628, #00ACC1)',
    tags: ['Healthcare', 'Stem Cell', 'Consultation'],
    highlights: ['7-step patient journey', 'Educational dinner model', 'No-pressure booking', 'Physician-supervised'],
    launchDate: 'April 2026',
  },
  {
    id: 'ss-003',
    slug: 'spartan-funding',
    clientName: 'Spartan Funding',
    subdomain: 'spartan.hawktech.agency',
    tagline: 'Fast business funding. No runaround.',
    description: 'A high-converting business funding site built to capture merchant cash advance and SBA loan leads. Bold design, instant pre-qualification flow.',
    industry: 'Finance / Insurance',
    siteType: 'Lead Generation Site',
    status: 'Live',
    featured: true,
    dateAdded: '2026-04-29',
    accentColor: '#DC2626',
    gradient: 'linear-gradient(135deg, #7F1D1D, #DC2626)',
    tags: ['Finance', 'Funding', 'Lead Gen'],
    highlights: ['Instant pre-qualification', 'Funding calculator', 'Trust signals', 'Fast approval flow'],
    launchDate: 'April 2026',
  },
  {
    id: 'ss-004',
    slug: 'fleettrack-gps',
    clientName: 'FleetTrack GPS',
    subdomain: 'fleettrack.hawktech.agency',
    tagline: 'Know where every vehicle is. Right now.',
    description: 'SaaS lead generation site for a fleet GPS tracking platform. Real-time map demo, ROI calculator, 3-tier pricing, free trial capture.',
    industry: 'IT / Technology',
    siteType: 'SaaS Lead Site',
    status: 'In Development',
    featured: true,
    dateAdded: '2026-04-22',
    accentColor: '#8B5CF6',
    gradient: 'linear-gradient(135deg, #4C1D95, #8B5CF6)',
    tags: ['GPS', 'Fleet', 'SaaS'],
    highlights: ['Live GPS map demo', 'Fleet ROI calculator', '3-tier pricing', 'Mobile app showcase'],
    launchDate: 'May 2026',
  },
  {
    id: 'ss-005',
    slug: 'engman-mortgage',
    clientName: 'Engman Mortgage',
    subdomain: 'engman.hawktech.agency',
    tagline: 'Home loans made simple.',
    description: 'High-converting mortgage lead generation site for Eric Engman. Captures purchase and refinance leads, showcases loan programs, builds trust with first-time buyers.',
    industry: 'Finance / Insurance',
    siteType: 'Mortgage Lead Generation Site',
    status: 'In Development',
    featured: true,
    dateAdded: '2026-04-23',
    accentColor: '#0EA5E9',
    gradient: 'linear-gradient(135deg, #0369A1, #0EA5E9)',
    tags: ['Mortgage', 'Finance', 'Real Estate'],
    highlights: ['Purchase & refi leads', 'Loan program showcase', 'Mortgage calculator', 'Trust signals'],
    launchDate: 'May 2026',
  },
  {
    id: 'ss-006',
    slug: 'kirkyard',
    clientName: 'KirkYard',
    subdomain: 'kirkyard.hawktech.agency',
    tagline: 'Premium outdoor living spaces.',
    description: 'A bold contractor site for KirkYard landscaping and outdoor design. Project gallery, instant estimate capture, and local SEO structure.',
    industry: 'Construction / Trades',
    siteType: 'Contractor Lead Site',
    status: 'In Development',
    featured: true,
    dateAdded: '2026-04-28',
    accentColor: '#16A34A',
    gradient: 'linear-gradient(135deg, #14532D, #16A34A)',
    tags: ['Landscaping', 'Contractor', 'Lead Gen'],
    highlights: ['Project gallery', 'Instant estimate form', 'Local SEO', 'Before/after showcase'],
    launchDate: 'May 2026',
  },
  {
    id: 'ss-007',
    slug: 'gym-roi-monthly',
    clientName: 'Gym ROI Monthly',
    subdomain: 'gymroi.hawktech.agency',
    tagline: 'Turn members into monthly revenue.',
    description: 'A fitness business intelligence platform with an interactive ROI calculator showing gym owners exactly how much revenue they are leaving on the table.',
    industry: 'Fitness / Wellness',
    siteType: 'ROI Calculator Platform',
    status: 'In Development',
    featured: true,
    dateAdded: '2026-04-25',
    accentColor: '#F59E0B',
    gradient: 'linear-gradient(135deg, #78350F, #F59E0B)',
    tags: ['Fitness', 'ROI', 'SaaS'],
    highlights: ['Interactive ROI calculator', 'Revenue gap analysis', 'Member retention tools', 'Monthly reporting'],
    launchDate: 'May 2026',
  },
  {
    id: 'ss-008',
    slug: 'plr-content-platform',
    clientName: 'PLR Content Hub',
    subdomain: 'plr.hawktech.agency',
    tagline: 'Done-for-you content. License it. Use it.',
    description: 'A digital content licensing platform for PLR content. Browse, preview, and download high-value content packages across multiple niches.',
    industry: 'Marketing / Agency',
    siteType: 'Digital Product Platform',
    status: 'Live',
    featured: false,
    dateAdded: '2026-04-10',
    accentColor: '#7C3AED',
    gradient: 'linear-gradient(135deg, #4C1D95, #7C3AED)',
    tags: ['Content', 'PLR', 'Digital Products'],
    highlights: ['Content catalog', 'Licensing tiers', 'Instant download', 'Affiliate program'],
    launchDate: 'April 2026',
  },
  {
    id: 'ss-009',
    slug: 'lodos-os',
    clientName: 'LoDOS Operating System',
    subdomain: 'lodos.hawktech.agency',
    tagline: 'The OS for local business operations.',
    description: 'A business operating system platform for local businesses — scheduling, CRM, invoicing, and team management in one clean dashboard.',
    industry: 'IT / Technology',
    siteType: 'SaaS Platform',
    status: 'In Development',
    featured: true,
    dateAdded: '2026-04-27',
    accentColor: '#06B6D4',
    gradient: 'linear-gradient(135deg, #164E63, #06B6D4)',
    tags: ['SaaS', 'Operations', 'CRM'],
    highlights: ['Scheduling & CRM', 'Invoicing & payments', 'Team management', 'Mobile-first dashboard'],
    launchDate: 'May 2026',
  },
];

// ── Star field data ───────────────────────────────────────────────────────────
const STARS = Array.from({ length: 80 }, (_, i) => ({
  id: i,
  x: Math.random() * 100,
  y: Math.random() * 100,
  size: Math.random() * 2 + 0.5,
  opacity: Math.random() * 0.6 + 0.2,
  twinkleDelay: Math.random() * 4,
}));

// ── Card positions in the "space" grid ───────────────────────────────────────
// Each card gets a base position + drift animation offset
const CARD_POSITIONS = [
  { x: 2,  y: 5,  z: 0,   driftX: 8,  driftY: 6,  duration: 14, delay: 0 },
  { x: 35, y: 0,  z: 1,   driftX: -6, driftY: 10, duration: 17, delay: 2 },
  { x: 65, y: 3,  z: 0.5, driftX: 5,  driftY: -8, duration: 12, delay: 1 },
  { x: 0,  y: 42, z: 1,   driftX: 10, driftY: 5,  duration: 16, delay: 3 },
  { x: 30, y: 40, z: 0,   driftX: -8, driftY: -6, duration: 13, delay: 1.5 },
  { x: 62, y: 38, z: 0.5, driftX: 6,  driftY: 8,  duration: 18, delay: 0.5 },
  { x: 5,  y: 72, z: 1,   driftX: -5, driftY: -9, duration: 15, delay: 2.5 },
  { x: 38, y: 70, z: 0,   driftX: 7,  driftY: 5,  duration: 11, delay: 1 },
  { x: 68, y: 68, z: 0.5, driftX: -9, driftY: 7,  duration: 19, delay: 3.5 },
];

interface FloatingCardProps {
  site: ClientSite;
  pos: typeof CARD_POSITIONS[0];
  onOpen: (site: ClientSite) => void;
  index: number;
}

function FloatingCard({ site, pos, onOpen, index }: FloatingCardProps) {
  const [hovered, setHovered] = useState(false);

  const ACCENT_COLORS: Record<string, string> = {
    'IT / Technology': '#3B82F6',
    'Healthcare / Medical': '#10B981',
    'Finance / Insurance': '#F59E0B',
    'Construction / Trades': '#F97316',
    'Fitness / Wellness': '#EC4899',
    'Marketing / Agency': '#8B5CF6',
    'Other': '#6B7280',
  };
  const accent = ACCENT_COLORS[site.industry] || site.accentColor || '#F97316';
  const isLive = site.status === 'Live';

  return (
    <div
      onClick={() => onOpen(site)}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        position: 'absolute',
        left: `${pos.x}%`,
        top: `${pos.y}%`,
        width: 'clamp(160px, 18vw, 220px)',
        cursor: 'pointer',
        zIndex: Math.round(pos.z * 10) + 1,
        animation: `drift${index % 3} ${pos.duration}s ease-in-out ${pos.delay}s infinite alternate`,
        transform: hovered
          ? `scale(1.08) translateZ(${pos.z * 30}px)`
          : `scale(1) translateZ(${pos.z * 20}px)`,
        transition: 'transform 0.3s ease, box-shadow 0.3s ease',
        willChange: 'transform',
      }}
    >
      {/* Card */}
      <div style={{
        background: hovered
          ? 'rgba(255,255,255,0.12)'
          : 'rgba(255,255,255,0.07)',
        backdropFilter: 'blur(16px)',
        WebkitBackdropFilter: 'blur(16px)',
        border: hovered
          ? `1.5px solid ${accent}60`
          : '1px solid rgba(255,255,255,0.12)',
        borderRadius: '1rem',
        padding: '0.875rem',
        boxShadow: hovered
          ? `0 20px 60px rgba(0,0,0,0.5), 0 0 0 1px ${accent}40, inset 0 1px 0 rgba(255,255,255,0.15)`
          : '0 8px 32px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.08)',
        transition: 'all 0.3s ease',
      }}>
        {/* Color bar */}
        <div style={{
          height: 3,
          background: `linear-gradient(90deg, ${accent}, ${accent}80)`,
          borderRadius: '2px',
          marginBottom: '0.75rem',
        }} />

        {/* Status dot + name */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.375rem' }}>
          <div style={{
            width: 6, height: 6, borderRadius: '50%',
            background: isLive ? '#22C55E' : '#F59E0B',
            boxShadow: isLive ? '0 0 6px #22C55E' : '0 0 6px #F59E0B',
            flexShrink: 0,
          }} />
          <p style={{
            fontFamily: "'Plus Jakarta Sans', sans-serif",
            fontWeight: 800,
            fontSize: '0.8125rem',
            color: 'white',
            margin: 0,
            lineHeight: 1.2,
            overflow: 'hidden',
            textOverflow: 'ellipsis',
            whiteSpace: 'nowrap',
          }}>
            {site.clientName}
          </p>
        </div>

        <p style={{
          fontFamily: "'Plus Jakarta Sans', sans-serif",
          fontSize: '0.6875rem',
          color: 'rgba(255,255,255,0.55)',
          margin: '0 0 0.625rem',
          lineHeight: 1.4,
          overflow: 'hidden',
          display: '-webkit-box',
          WebkitLineClamp: 2,
          WebkitBoxOrient: 'vertical',
        }}>
          {site.tagline}
        </p>

        {/* Industry badge */}
        <div style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '0.25rem',
          background: `${accent}20`,
          border: `1px solid ${accent}40`,
          borderRadius: '100px',
          padding: '2px 8px',
          marginBottom: '0.625rem',
        }}>
          <span style={{
            fontFamily: "'Plus Jakarta Sans', sans-serif",
            fontWeight: 700,
            fontSize: '0.5625rem',
            color: accent,
            letterSpacing: '0.04em',
            textTransform: 'uppercase',
          }}>
            {site.industry.split(' / ')[0]}
          </span>
        </div>

        {/* View button */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '0.375rem',
          background: hovered ? accent : `${accent}25`,
          border: `1px solid ${accent}50`,
          borderRadius: '0.5rem',
          padding: '0.4rem 0.75rem',
          transition: 'all 0.2s ease',
        }}>
          <span style={{
            fontFamily: "'Plus Jakarta Sans', sans-serif",
            fontWeight: 700,
            fontSize: '0.6875rem',
            color: hovered ? 'white' : accent,
            transition: 'color 0.2s ease',
          }}>
            View Site →
          </span>
        </div>
      </div>
    </div>
  );
}

// ── Main Component ────────────────────────────────────────────────────────────
export default function SpaceShowroom() {
  const [activeSite, setActiveSite] = useState<ClientSite | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  // Parallax mouse effect
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const handleMouseMove = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      const cx = (e.clientX - rect.left) / rect.width - 0.5;
      const cy = (e.clientY - rect.top) / rect.height - 0.5;

      const cards = container.querySelectorAll<HTMLElement>('[data-parallax]');
      cards.forEach((card, i) => {
        const depth = parseFloat(card.dataset.depth || '1');
        const tx = cx * depth * 20;
        const ty = cy * depth * 15;
        card.style.transform = `translate(${tx}px, ${ty}px)`;
      });
    };

    container.addEventListener('mousemove', handleMouseMove);
    return () => container.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <>
      <div
        ref={containerRef}
        style={{
          position: 'relative',
          width: '100%',
          height: '100%',
          minHeight: 520,
          overflow: 'hidden',
          borderRadius: '1.5rem',
          background: 'radial-gradient(ellipse at 30% 40%, #0f1729 0%, #060a14 60%, #020408 100%)',
          border: '1px solid rgba(255,255,255,0.08)',
        }}
      >
        {/* Stars */}
        {STARS.map(star => (
          <div
            key={star.id}
            style={{
              position: 'absolute',
              left: `${star.x}%`,
              top: `${star.y}%`,
              width: star.size,
              height: star.size,
              borderRadius: '50%',
              background: 'white',
              opacity: star.opacity,
              animation: `twinkle ${2 + star.twinkleDelay}s ease-in-out ${star.twinkleDelay}s infinite alternate`,
            }}
          />
        ))}

        {/* Nebula glow blobs */}
        <div style={{
          position: 'absolute', top: '10%', left: '20%',
          width: 300, height: 200,
          background: 'radial-gradient(ellipse, rgba(99,102,241,0.12) 0%, transparent 70%)',
          pointerEvents: 'none',
        }} />
        <div style={{
          position: 'absolute', bottom: '15%', right: '15%',
          width: 250, height: 180,
          background: 'radial-gradient(ellipse, rgba(249,115,22,0.08) 0%, transparent 70%)',
          pointerEvents: 'none',
        }} />
        <div style={{
          position: 'absolute', top: '50%', left: '50%',
          width: 400, height: 300,
          transform: 'translate(-50%, -50%)',
          background: 'radial-gradient(ellipse, rgba(6,182,212,0.06) 0%, transparent 70%)',
          pointerEvents: 'none',
        }} />

        {/* Floating site cards */}
        {SHOWCASE_SITES.slice(0, CARD_POSITIONS.length).map((site, i) => (
          <FloatingCard
            key={site.id}
            site={site}
            pos={CARD_POSITIONS[i]}
            onOpen={setActiveSite}
            index={i}
          />
        ))}

        {/* Bottom label */}
        <div style={{
          position: 'absolute',
          bottom: '1rem',
          left: '50%',
          transform: 'translateX(-50%)',
          display: 'flex',
          alignItems: 'center',
          gap: '0.5rem',
          background: 'rgba(255,255,255,0.06)',
          backdropFilter: 'blur(8px)',
          border: '1px solid rgba(255,255,255,0.1)',
          borderRadius: '100px',
          padding: '0.375rem 1rem',
          whiteSpace: 'nowrap',
        }}>
          <div style={{ width: 6, height: 6, borderRadius: '50%', background: '#22C55E', boxShadow: '0 0 8px #22C55E' }} />
          <span style={{
            fontFamily: "'Plus Jakarta Sans', sans-serif",
            fontWeight: 700,
            fontSize: '0.6875rem',
            color: 'rgba(255,255,255,0.7)',
            letterSpacing: '0.04em',
          }}>
            {SHOWCASE_SITES.filter(s => s.status === 'Live').length} LIVE SITES · CLICK ANY TO EXPLORE
          </span>
        </div>
      </div>

      {/* Keyframe animations */}
      <style>{`
        @keyframes drift0 {
          from { transform: translate(0px, 0px) rotate(-0.5deg); }
          to   { transform: translate(8px, 6px) rotate(0.5deg); }
        }
        @keyframes drift1 {
          from { transform: translate(0px, 0px) rotate(0.3deg); }
          to   { transform: translate(-6px, 10px) rotate(-0.3deg); }
        }
        @keyframes drift2 {
          from { transform: translate(0px, 0px) rotate(-0.2deg); }
          to   { transform: translate(5px, -8px) rotate(0.4deg); }
        }
        @keyframes twinkle {
          from { opacity: 0.2; transform: scale(0.8); }
          to   { opacity: 0.9; transform: scale(1.2); }
        }
      `}</style>

      {/* Lightbox modal */}
      <SiteLightbox site={activeSite} onClose={() => setActiveSite(null)} />
    </>
  );
}
