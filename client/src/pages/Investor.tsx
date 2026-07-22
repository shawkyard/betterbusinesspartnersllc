/**
 * Investor — betterbusinesspartnersllc.com/investor
 * Public investor showcase: 3D floating video cards, layered sections, upload-ready placeholders
 * Design: Dark premium, 3D depth, orange/purple accents, visuals-first
 */

import { useState, useRef } from 'react';
import { Play, X, FileText, Download, Mail, Phone, ChevronRight, ExternalLink } from 'lucide-react';
const LOGO = '/manus-storage/bbp-logo-transparent_fe203873.png';

// ─── Types ────────────────────────────────────────────────────────────────────
interface VideoCard {
  id: string;
  title: string;
  subtitle: string;
  duration: string;
  tag: string;
  tagColor: string;
  src: string | null; // null = placeholder (not yet uploaded)
  tilt: string; // CSS transform for 3D float
  glowColor: string;
}

interface DocCard {
  id: string;
  title: string;
  description: string;
  type: 'pdf' | 'docx' | 'pptx';
  src: string | null;
  accent: string;
}

// ─── Video Sections ───────────────────────────────────────────────────────────
const VIDEO_SECTIONS: { label: string; accent: string; description: string; videos: VideoCard[] }[] = [
  {
    label: 'The First 90 Days',
    accent: '#F97316',
    description: 'Exactly how we deploy, acquire clients, and generate revenue from day one after funding.',
    videos: [
      {
        id: 'v1',
        title: 'Surviving & Thriving: First 90 Days',
        subtitle: 'Our exact playbook for launch, client acquisition, and early revenue generation.',
        duration: '~2 min',
        tag: 'Operations',
        tagColor: '#F97316',
        src: null,
        tilt: 'perspective(900px) rotateY(-6deg) rotateX(3deg)',
        glowColor: 'rgba(249,115,22,0.35)',
      },
      {
        id: 'v2',
        title: 'Team, Systems & Infrastructure',
        subtitle: 'How we staff up, build systems, and operate lean from day one.',
        duration: '~2 min',
        tag: 'Operations',
        tagColor: '#F97316',
        src: null,
        tilt: 'perspective(900px) rotateY(0deg) rotateX(-2deg)',
        glowColor: 'rgba(249,115,22,0.25)',
      },
      {
        id: 'v3',
        title: 'Revenue Milestones & KPIs',
        subtitle: 'The specific numbers we are targeting in months 1, 2, and 3.',
        duration: '~2 min',
        tag: 'Finance',
        tagColor: '#22C55E',
        src: null,
        tilt: 'perspective(900px) rotateY(6deg) rotateX(3deg)',
        glowColor: 'rgba(34,197,94,0.3)',
      },
    ],
  },
  {
    label: 'How We Build Websites',
    accent: '#6366F1',
    description: 'Our AI-powered website production system — from scan to launch in days, not months.',
    videos: [
      {
        id: 'v4',
        title: 'The Website Production Engine',
        subtitle: 'How we build premium AI-powered websites faster than any agency on earth.',
        duration: '~2 min',
        tag: 'Product',
        tagColor: '#6366F1',
        src: null,
        tilt: 'perspective(900px) rotateY(-5deg) rotateX(4deg)',
        glowColor: 'rgba(99,102,241,0.35)',
      },
      {
        id: 'v5',
        title: 'The Client Experience',
        subtitle: 'What it feels like to be a BBP client — from onboarding to launch.',
        duration: '~2 min',
        tag: 'Product',
        tagColor: '#6366F1',
        src: null,
        tilt: 'perspective(900px) rotateY(3deg) rotateX(-3deg)',
        glowColor: 'rgba(99,102,241,0.25)',
      },
      {
        id: 'v6',
        title: 'SEO, Agents & Automation',
        subtitle: 'The AI stack that makes every website a 24/7 revenue machine.',
        duration: '~2 min',
        tag: 'AI',
        tagColor: '#0EA5E9',
        src: null,
        tilt: 'perspective(900px) rotateY(7deg) rotateX(2deg)',
        glowColor: 'rgba(14,165,233,0.3)',
      },
    ],
  },
  {
    label: 'Loyalty OS — Wholesale',
    accent: '#22C55E',
    description: 'Our white-label loyalty intelligence platform for software vendors and e-commerce platforms.',
    videos: [
      {
        id: 'v7',
        title: 'Loyalty OS: The Platform',
        subtitle: 'What Loyalty OS is, who it serves, and why it is a category-defining product.',
        duration: '~2 min',
        tag: 'Product',
        tagColor: '#22C55E',
        src: null,
        tilt: 'perspective(900px) rotateY(-7deg) rotateX(2deg)',
        glowColor: 'rgba(34,197,94,0.35)',
      },
      {
        id: 'v8',
        title: 'Wholesale Revenue Model',
        subtitle: '$3/$2/$1 per account tiers — how we scale to millions in ARR through partners.',
        duration: '~2 min',
        tag: 'Revenue',
        tagColor: '#22C55E',
        src: null,
        tilt: 'perspective(900px) rotateY(2deg) rotateX(-4deg)',
        glowColor: 'rgba(34,197,94,0.25)',
      },
      {
        id: 'v9',
        title: 'Partner Onboarding & Integration',
        subtitle: 'How vendors integrate Loyalty OS and what the white-label experience looks like.',
        duration: '~2 min',
        tag: 'Partners',
        tagColor: '#F59E0B',
        src: null,
        tilt: 'perspective(900px) rotateY(6deg) rotateX(3deg)',
        glowColor: 'rgba(245,158,11,0.3)',
      },
    ],
  },
  {
    label: 'The AI Stack & IP',
    accent: '#8B5CF6',
    description: 'Our proprietary AI systems, intellectual property, and the technology moat we are building.',
    videos: [
      {
        id: 'v10',
        title: 'Alma AI: The Intelligence Layer',
        subtitle: 'Our core AI engine — what it does, how it works, and why it is defensible.',
        duration: '~2 min',
        tag: 'Technology',
        tagColor: '#8B5CF6',
        src: null,
        tilt: 'perspective(900px) rotateY(-6deg) rotateX(3deg)',
        glowColor: 'rgba(139,92,246,0.35)',
      },
      {
        id: 'v11',
        title: 'Agent Architecture',
        subtitle: 'How our AI agents work together to automate business growth 24/7.',
        duration: '~2 min',
        tag: 'Technology',
        tagColor: '#8B5CF6',
        src: null,
        tilt: 'perspective(900px) rotateY(1deg) rotateX(-2deg)',
        glowColor: 'rgba(139,92,246,0.25)',
      },
      {
        id: 'v12',
        title: 'Data Moat & Competitive Advantage',
        subtitle: 'Why our data flywheel creates a defensible competitive position over time.',
        duration: '~2 min',
        tag: 'IP',
        tagColor: '#EC4899',
        src: null,
        tilt: 'perspective(900px) rotateY(7deg) rotateX(4deg)',
        glowColor: 'rgba(236,72,153,0.3)',
      },
    ],
  },
  {
    label: 'After Funding: The Roadmap',
    accent: '#0EA5E9',
    description: 'Where the capital goes, what we build, and the milestones that unlock the next phase.',
    videos: [
      {
        id: 'v13',
        title: 'Capital Allocation Plan',
        subtitle: 'Exactly where every dollar goes and why — team, tech, and growth.',
        duration: '~2 min',
        tag: 'Finance',
        tagColor: '#0EA5E9',
        src: null,
        tilt: 'perspective(900px) rotateY(-5deg) rotateX(2deg)',
        glowColor: 'rgba(14,165,233,0.35)',
      },
      {
        id: 'v14',
        title: '12-Month Product Roadmap',
        subtitle: 'The features, platforms, and partnerships we are building in year one.',
        duration: '~2 min',
        tag: 'Product',
        tagColor: '#0EA5E9',
        src: null,
        tilt: 'perspective(900px) rotateY(3deg) rotateX(-3deg)',
        glowColor: 'rgba(14,165,233,0.25)',
      },
      {
        id: 'v15',
        title: 'The Exit Thesis',
        subtitle: 'Strategic acquirers, IPO path, and the value creation story for investors.',
        duration: '~2 min',
        tag: 'Strategy',
        tagColor: '#F97316',
        src: null,
        tilt: 'perspective(900px) rotateY(6deg) rotateX(3deg)',
        glowColor: 'rgba(249,115,22,0.3)',
      },
    ],
  },
];

// ─── Document Cards ───────────────────────────────────────────────────────────
const DOCUMENTS: DocCard[] = [
  { id: 'd1', title: 'Business Plan', description: 'Full company business plan — vision, market, operations, financials.', type: 'pdf', src: null, accent: '#F97316' },
  { id: 'd2', title: 'Go-To-Market Strategy', description: 'Our detailed GTM plan — channels, ICP, acquisition, and expansion.', type: 'pdf', src: null, accent: '#6366F1' },
  { id: 'd3', title: 'Financial Projections', description: '3-year financial model with unit economics, ARR targets, and burn rate.', type: 'pdf', src: null, accent: '#22C55E' },
  { id: 'd4', title: 'Alma AI Architecture Blueprint', description: 'Technical deep-dive into our AI stack and system architecture IP.', type: 'pdf', src: null, accent: '#8B5CF6' },
  { id: 'd5', title: 'Loyalty OS White Paper', description: 'The origin document — the intelligence layer that powers Loyalty OS.', type: 'pdf', src: null, accent: '#0EA5E9' },
  { id: 'd6', title: 'Investor Deck', description: 'Condensed pitch deck for quick review — 12 slides, full story.', type: 'pptx', src: null, accent: '#EC4899' },
];

// ─── 3D Video Card ────────────────────────────────────────────────────────────
function VideoCard3D({ card, onPlay }: { card: VideoCard; onPlay: (card: VideoCard) => void }) {
  const [hovered, setHovered] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const cardRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 20;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * -14;
    setMousePos({ x, y });
  };

  const transform = hovered
    ? `perspective(900px) rotateY(${mousePos.x}deg) rotateX(${mousePos.y}deg) translateZ(20px) scale(1.03)`
    : card.tilt;

  return (
    <div
      ref={cardRef}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => { setHovered(false); setMousePos({ x: 0, y: 0 }); }}
      onMouseMove={handleMouseMove}
      onClick={() => onPlay(card)}
      style={{
        transform,
        transition: hovered ? 'transform 0.1s ease' : 'transform 0.5s cubic-bezier(0.23,1,0.32,1)',
        cursor: 'pointer',
        borderRadius: '18px',
        overflow: 'hidden',
        border: hovered ? `1px solid ${card.tagColor}60` : '1px solid rgba(255,255,255,0.07)',
        boxShadow: hovered
          ? `0 32px 80px rgba(0,0,0,0.6), 0 0 0 1px ${card.tagColor}30, 0 8px 32px ${card.glowColor}`
          : `0 16px 48px rgba(0,0,0,0.5), 0 4px 16px ${card.glowColor}`,
        background: 'linear-gradient(145deg, #0f0f1e 0%, #0a0a16 100%)',
        willChange: 'transform',
      }}
    >
      {/* Thumbnail area */}
      <div style={{ position: 'relative', aspectRatio: '16/9', background: 'linear-gradient(135deg, #0d0d20 0%, #080812 100%)', overflow: 'hidden' }}>
        {/* Gradient overlay pattern */}
        <div style={{
          position: 'absolute', inset: 0,
          background: `radial-gradient(ellipse at 30% 40%, ${card.glowColor} 0%, transparent 65%)`,
          opacity: hovered ? 0.9 : 0.6,
          transition: 'opacity 0.3s ease',
        }} />
        {/* Grid lines for tech feel */}
        <div style={{
          position: 'absolute', inset: 0,
          backgroundImage: `linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)`,
          backgroundSize: '40px 40px',
        }} />
        {/* Upload placeholder text */}
        {!card.src && (
          <div style={{
            position: 'absolute', inset: 0,
            display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
            gap: '8px',
          }}>
            <div style={{
              width: '48px', height: '48px',
              background: `${card.tagColor}20`,
              border: `1px dashed ${card.tagColor}50`,
              borderRadius: '50%',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
              <Play size={20} color={card.tagColor} style={{ marginLeft: '2px' }} />
            </div>
            <span style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '11px', color: 'rgba(255,255,255,0.3)', letterSpacing: '0.05em' }}>
              VIDEO COMING SOON
            </span>
          </div>
        )}
        {/* Tag badge */}
        <div style={{
          position: 'absolute', top: '12px', left: '12px',
          background: `${card.tagColor}22`,
          border: `1px solid ${card.tagColor}40`,
          borderRadius: '6px',
          padding: '3px 9px',
          fontFamily: "'Plus Jakarta Sans', sans-serif",
          fontWeight: 700, fontSize: '10px',
          color: card.tagColor,
          letterSpacing: '0.07em',
          textTransform: 'uppercase' as const,
        }}>{card.tag}</div>
        {/* Duration */}
        <div style={{
          position: 'absolute', bottom: '12px', right: '12px',
          background: 'rgba(0,0,0,0.6)',
          borderRadius: '5px',
          padding: '2px 7px',
          fontFamily: "'Plus Jakarta Sans', sans-serif",
          fontSize: '11px', color: 'rgba(255,255,255,0.6)',
        }}>{card.duration}</div>
        {/* Play button overlay on hover */}
        <div style={{
          position: 'absolute', inset: 0,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          opacity: hovered ? 1 : 0,
          transition: 'opacity 0.2s ease',
          background: 'rgba(0,0,0,0.25)',
        }}>
          <div style={{
            width: '56px', height: '56px',
            background: card.tagColor,
            borderRadius: '50%',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            boxShadow: `0 8px 32px ${card.glowColor}`,
          }}>
            <Play size={22} color="white" fill="white" style={{ marginLeft: '3px' }} />
          </div>
        </div>
      </div>
      {/* Card info */}
      <div style={{ padding: '16px 18px 18px' }}>
        <div style={{
          fontFamily: "'Plus Jakarta Sans', sans-serif",
          fontWeight: 700, fontSize: '14px',
          color: 'white', marginBottom: '5px',
          lineHeight: 1.3,
        }}>{card.title}</div>
        <div style={{
          fontFamily: "'Plus Jakarta Sans', sans-serif",
          fontSize: '12px',
          color: 'rgba(255,255,255,0.45)',
          lineHeight: 1.5,
        }}>{card.subtitle}</div>
      </div>
    </div>
  );
}

// ─── Video Modal ──────────────────────────────────────────────────────────────
function VideoModal({ card, onClose }: { card: VideoCard; onClose: () => void }) {
  return (
    <div
      onClick={onClose}
      style={{
        position: 'fixed', inset: 0, zIndex: 9000,
        background: 'rgba(0,0,0,0.88)',
        backdropFilter: 'blur(12px)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        padding: '24px',
        animation: 'fadeIn 0.2s ease',
      }}
    >
      <div onClick={e => e.stopPropagation()} style={{ width: '100%', maxWidth: '860px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px' }}>
          <div>
            <span style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '11px', color: card.tagColor, fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase' as const }}>{card.tag}</span>
            <h3 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 800, fontSize: '20px', color: 'white', margin: '4px 0 0' }}>{card.title}</h3>
          </div>
          <button onClick={onClose} style={{
            background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.15)',
            borderRadius: '8px', color: 'white', cursor: 'pointer', padding: '8px 14px',
            fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '13px',
            display: 'flex', alignItems: 'center', gap: '6px',
          }}>
            <X size={14} /> Close
          </button>
        </div>
        {card.src ? (
          <video src={card.src} controls autoPlay style={{ width: '100%', borderRadius: '16px', border: `1px solid ${card.tagColor}30` }} />
        ) : (
          <div style={{
            aspectRatio: '16/9', borderRadius: '16px',
            background: 'linear-gradient(135deg, #0f0f20, #080812)',
            border: `1px dashed ${card.tagColor}40`,
            display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '12px',
          }}>
            <div style={{ width: '64px', height: '64px', background: `${card.tagColor}15`, border: `1px dashed ${card.tagColor}40`, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Play size={28} color={card.tagColor} style={{ marginLeft: '3px' }} />
            </div>
            <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '15px', color: 'rgba(255,255,255,0.4)', margin: 0 }}>Video uploading soon</p>
          </div>
        )}
      </div>
    </div>
  );
}

// ─── Document Card ────────────────────────────────────────────────────────────
function DocCardComponent({ doc }: { doc: DocCard }) {
  const [hovered, setHovered] = useState(false);
  const icons: Record<string, string> = { pdf: 'PDF', docx: 'DOC', pptx: 'PPT' };

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: hovered ? 'rgba(255,255,255,0.05)' : 'rgba(255,255,255,0.025)',
        border: hovered ? `1px solid ${doc.accent}40` : '1px solid rgba(255,255,255,0.07)',
        borderRadius: '16px',
        padding: '24px',
        transition: 'all 0.25s ease',
        transform: hovered ? 'translateY(-4px)' : 'none',
        boxShadow: hovered ? `0 16px 40px rgba(0,0,0,0.4), 0 0 0 1px ${doc.accent}20` : '0 4px 16px rgba(0,0,0,0.3)',
        cursor: doc.src ? 'pointer' : 'default',
        display: 'flex', gap: '16px', alignItems: 'flex-start',
      }}
      onClick={() => doc.src && window.open(doc.src, '_blank')}
    >
      {/* Icon */}
      <div style={{
        width: '48px', height: '56px', flexShrink: 0,
        background: `${doc.accent}15`,
        border: `1px solid ${doc.accent}30`,
        borderRadius: '10px',
        display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
        gap: '2px',
      }}>
        <FileText size={18} color={doc.accent} />
        <span style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '8px', fontWeight: 800, color: doc.accent, letterSpacing: '0.05em' }}>{icons[doc.type]}</span>
      </div>
      {/* Info */}
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: '15px', color: 'white', marginBottom: '5px' }}>{doc.title}</div>
        <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '13px', color: 'rgba(255,255,255,0.45)', lineHeight: 1.5, marginBottom: '10px' }}>{doc.description}</div>
        {doc.src ? (
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '12px', color: doc.accent, fontWeight: 600 }}>
            <Download size={12} /> Download
          </div>
        ) : (
          <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '11px', color: 'rgba(255,255,255,0.25)', fontWeight: 500, letterSpacing: '0.04em' }}>
            UPLOADING SOON
          </div>
        )}
      </div>
    </div>
  );
}

// ─── Main Component ───────────────────────────────────────────────────────────
export default function Investor() {
  const [activeVideo, setActiveVideo] = useState<VideoCard | null>(null);

  return (
    <div style={{ background: '#07070f', minHeight: '100vh' }}>
      <style>{`
        @keyframes fadeIn { from { opacity: 0 } to { opacity: 1 } }
        @keyframes floatUp { from { opacity: 0; transform: translateY(30px) } to { opacity: 1; transform: translateY(0) } }
        @keyframes pulse3d { 0%,100% { box-shadow: 0 16px 48px rgba(0,0,0,0.5), 0 4px 16px rgba(249,115,22,0.2) } 50% { box-shadow: 0 20px 60px rgba(0,0,0,0.6), 0 8px 32px rgba(249,115,22,0.35) } }
        .video-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 28px; }
        .doc-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 20px; }
        @media (max-width: 1024px) { .video-grid { grid-template-columns: repeat(2, 1fr); } }
        @media (max-width: 640px) { .video-grid { grid-template-columns: 1fr; } .doc-grid { grid-template-columns: 1fr; } }
      `}</style>

      {/* ── HERO ──────────────────────────────────────────────────────────────── */}
      <section style={{
        position: 'relative', overflow: 'hidden',
        padding: '100px 24px 80px',
        background: 'linear-gradient(180deg, #0d0d1f 0%, #07070f 100%)',
        borderBottom: '1px solid rgba(255,255,255,0.05)',
      }}>
        {/* Glow orbs */}
        <div style={{ position: 'absolute', top: '-80px', left: '20%', width: '600px', height: '400px', background: 'radial-gradient(ellipse, rgba(249,115,22,0.1) 0%, transparent 70%)', pointerEvents: 'none' }} />
        <div style={{ position: 'absolute', top: '-40px', right: '15%', width: '500px', height: '350px', background: 'radial-gradient(ellipse, rgba(139,92,246,0.08) 0%, transparent 70%)', pointerEvents: 'none' }} />

        <div style={{ maxWidth: '1100px', margin: '0 auto', textAlign: 'center', position: 'relative' }}>
          {/* Logo */}
          <img src={LOGO} alt="Better Business Partners" style={{ height: '72px', marginBottom: '32px', filter: 'drop-shadow(0 4px 20px rgba(249,115,22,0.3))' }} />

          {/* Seeking funding badge */}
          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: '8px',
            background: 'rgba(249,115,22,0.1)', border: '1px solid rgba(249,115,22,0.3)',
            borderRadius: '100px', padding: '7px 18px', marginBottom: '28px',
          }}>
            <span style={{ width: '8px', height: '8px', background: '#22C55E', borderRadius: '50%', display: 'block', animation: 'pulse 2s infinite' }} />
            <span style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: '13px', color: '#F97316', letterSpacing: '0.04em' }}>
              Actively Seeking Investment — Series Seed
            </span>
          </div>

          <h1 style={{
            fontFamily: "'Plus Jakarta Sans', sans-serif",
            fontWeight: 900,
            fontSize: 'clamp(2.5rem, 5.5vw, 4.5rem)',
            lineHeight: 1.05,
            letterSpacing: '-0.03em',
            color: 'white',
            margin: '0 0 20px',
          }}>
            The Investment<br />
            <span style={{ background: 'linear-gradient(135deg, #F97316 20%, #fb923c 80%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
              Opportunity
            </span>
          </h1>

          <p style={{
            fontFamily: "'Plus Jakarta Sans', sans-serif",
            fontSize: '1.2rem', color: 'rgba(255,255,255,0.6)',
            lineHeight: 1.7, maxWidth: '680px', margin: '0 auto 48px',
          }}>
            Better Business Partners LLC is building the AI-powered operating system for small and mid-sized business growth — combining premium websites, intelligent agents, and a white-label loyalty intelligence platform into a single, scalable revenue engine.
          </p>

          {/* Stats row */}
          <div style={{ display: 'flex', gap: '40px', justifyContent: 'center', flexWrap: 'wrap' }}>
            {[
              { value: '$2.4M', label: 'Projected ARR — Year 1', color: '#F97316' },
              { value: '3', label: 'Core Revenue Streams', color: '#6366F1' },
              { value: '10,000+', label: 'Addressable Accounts', color: '#22C55E' },
              { value: '24/7', label: 'AI-Powered Operations', color: '#0EA5E9' },
            ].map(s => (
              <div key={s.label} style={{ textAlign: 'center' }}>
                <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 900, fontSize: '2.25rem', color: s.color, lineHeight: 1 }}>{s.value}</div>
                <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '12px', color: 'rgba(255,255,255,0.4)', fontWeight: 500, marginTop: '5px', maxWidth: '120px' }}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── VIDEO SECTIONS ────────────────────────────────────────────────────── */}
      {VIDEO_SECTIONS.map((section, si) => (
        <section key={section.label} style={{
          padding: '80px 24px',
          background: si % 2 === 0 ? '#07070f' : '#0a0a14',
          borderBottom: '1px solid rgba(255,255,255,0.04)',
          position: 'relative', overflow: 'hidden',
        }}>
          {/* Subtle section glow */}
          <div style={{
            position: 'absolute', top: '0', left: '50%', transform: 'translateX(-50%)',
            width: '800px', height: '200px',
            background: `radial-gradient(ellipse, ${section.accent}08 0%, transparent 70%)`,
            pointerEvents: 'none',
          }} />

          <div style={{ maxWidth: '1200px', margin: '0 auto', position: 'relative' }}>
            {/* Section header */}
            <div style={{ marginBottom: '48px' }}>
              <div style={{
                display: 'inline-flex', alignItems: 'center', gap: '10px',
                background: `${section.accent}12`,
                border: `1px solid ${section.accent}25`,
                borderRadius: '100px', padding: '6px 16px', marginBottom: '16px',
              }}>
                <span style={{ width: '7px', height: '7px', background: section.accent, borderRadius: '50%', display: 'block' }} />
                <span style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: '12px', color: section.accent, letterSpacing: '0.08em', textTransform: 'uppercase' as const }}>
                  {String(si + 1).padStart(2, '0')} / {String(VIDEO_SECTIONS.length).padStart(2, '0')}
                </span>
              </div>
              <h2 style={{
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontWeight: 900,
                fontSize: 'clamp(1.75rem, 3.5vw, 2.75rem)',
                color: 'white',
                letterSpacing: '-0.025em',
                margin: '0 0 12px',
              }}>{section.label}</h2>
              <p style={{
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontSize: '16px', color: 'rgba(255,255,255,0.5)',
                lineHeight: 1.7, maxWidth: '620px', margin: 0,
              }}>{section.description}</p>
            </div>

            {/* 3D Video card grid */}
            <div className="video-grid" style={{ perspective: '1200px' }}>
              {section.videos.map(card => (
                <VideoCard3D key={card.id} card={card} onPlay={setActiveVideo} />
              ))}
            </div>
          </div>
        </section>
      ))}

      {/* ── DOCUMENTS ─────────────────────────────────────────────────────────── */}
      <section style={{ padding: '80px 24px', background: '#07070f', borderBottom: '1px solid rgba(255,255,255,0.04)' }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
          <div style={{ marginBottom: '48px' }}>
            <div style={{
              display: 'inline-flex', alignItems: 'center', gap: '10px',
              background: 'rgba(249,115,22,0.1)', border: '1px solid rgba(249,115,22,0.25)',
              borderRadius: '100px', padding: '6px 16px', marginBottom: '16px',
            }}>
              <span style={{ width: '7px', height: '7px', background: '#F97316', borderRadius: '50%', display: 'block' }} />
              <span style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: '12px', color: '#F97316', letterSpacing: '0.08em', textTransform: 'uppercase' as const }}>Due Diligence</span>
            </div>
            <h2 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 900, fontSize: 'clamp(1.75rem, 3.5vw, 2.75rem)', color: 'white', letterSpacing: '-0.025em', margin: '0 0 12px' }}>
              Documents & Plans
            </h2>
            <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '16px', color: 'rgba(255,255,255,0.5)', lineHeight: 1.7, maxWidth: '580px', margin: 0 }}>
              Business plan, financial model, go-to-market strategy, and technical blueprints — everything you need for a complete picture.
            </p>
          </div>
          <div className="doc-grid">
            {DOCUMENTS.map(doc => (
              <DocCardComponent key={doc.id} doc={doc} />
            ))}
          </div>
        </div>
      </section>

      {/* ── CONNECT CTA ───────────────────────────────────────────────────────── */}
      <section style={{
        padding: '80px 24px 100px',
        background: 'linear-gradient(180deg, #0a0a14 0%, #0d0d1f 100%)',
        textAlign: 'center',
      }}>
        <div style={{ maxWidth: '700px', margin: '0 auto' }}>
          <img src={LOGO} alt="BBP" style={{ height: '56px', marginBottom: '28px', opacity: 0.9 }} />
          <h2 style={{
            fontFamily: "'Plus Jakarta Sans', sans-serif",
            fontWeight: 900, fontSize: 'clamp(1.75rem, 3.5vw, 2.75rem)',
            color: 'white', letterSpacing: '-0.025em', margin: '0 0 16px',
          }}>Ready to Talk?</h2>
          <p style={{
            fontFamily: "'Plus Jakarta Sans', sans-serif",
            fontSize: '17px', color: 'rgba(255,255,255,0.55)',
            lineHeight: 1.7, margin: '0 0 40px',
          }}>
            We respond to serious inquiries within 24 hours. Let's explore what a partnership looks like.
          </p>
          <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <a href="mailto:sales@wastachgroiai.com" style={{ textDecoration: 'none' }}>
              <button style={{
                padding: '14px 28px',
                background: 'linear-gradient(135deg, #F97316, #ea580c)',
                border: 'none', borderRadius: '12px',
                color: 'white', cursor: 'pointer',
                fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: '15px',
                display: 'flex', alignItems: 'center', gap: '8px',
                boxShadow: '0 6px 24px rgba(249,115,22,0.4)',
              }}>
                <Mail size={16} /> Email Us
              </button>
            </a>
            <a href="tel:+18016248688" style={{ textDecoration: 'none' }}>
              <button style={{
                padding: '14px 28px',
                background: 'rgba(255,255,255,0.06)',
                border: '1px solid rgba(255,255,255,0.15)',
                borderRadius: '12px',
                color: 'white', cursor: 'pointer',
                fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: '15px',
                display: 'flex', alignItems: 'center', gap: '8px',
              }}>
                <Phone size={16} /> 801-624-8688
              </button>
            </a>
            <a href="/contact" style={{ textDecoration: 'none' }}>
              <button style={{
                padding: '14px 28px',
                background: 'rgba(99,102,241,0.12)',
                border: '1px solid rgba(99,102,241,0.3)',
                borderRadius: '12px',
                color: '#818CF8', cursor: 'pointer',
                fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: '15px',
                display: 'flex', alignItems: 'center', gap: '8px',
              }}>
                Schedule a Call <ChevronRight size={15} />
              </button>
            </a>
          </div>
        </div>
      </section>
      {/* Video modal */}
      {activeVideo && <VideoModal card={activeVideo} onClose={() => setActiveVideo(null)} />}
    </div>
  );
}
