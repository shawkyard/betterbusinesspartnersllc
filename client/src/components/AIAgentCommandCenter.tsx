/**
 * AI Agent Command Center
 * Futuristic dashboard showing 8 AI agents working in real-time.
 * Each card cycles through status messages with pulsing activity indicators.
 */
import { useEffect, useRef, useState } from 'react';
import { Search, PenTool, Palette, TrendingUp, Users, BarChart3, MessageSquare, Video } from 'lucide-react';

const FONT = "'Plus Jakarta Sans', sans-serif";
const ORANGE = '#F97316';

// ─── Agent definitions ────────────────────────────────────────────────────────
const AGENTS = [
  {
    id: 'research',
    name: 'Research Agent',
    icon: Search,
    color: '#6366F1',
    glow: 'rgba(99,102,241,0.3)',
    statuses: [
      'Finding buyers...',
      'Scanning LinkedIn',
      'Profiling prospects',
      'Mapping decision makers',
      'Building target list',
      'Verifying contacts',
    ],
    tasks: 847,
    uptime: '99.9%',
  },
  {
    id: 'copy',
    name: 'Copywriting Agent',
    icon: PenTool,
    color: '#F97316',
    glow: 'rgba(249,115,22,0.3)',
    statuses: [
      'Writing page...',
      'Crafting headlines',
      'Writing email sequence',
      'Generating CTAs',
      'Optimizing hooks',
      'A/B testing copy',
    ],
    tasks: 1203,
    uptime: '99.7%',
  },
  {
    id: 'design',
    name: 'Design Agent',
    icon: Palette,
    color: '#EC4899',
    glow: 'rgba(236,72,153,0.3)',
    statuses: [
      'Building CTA...',
      'Designing hero section',
      'Creating infographic',
      'Generating layouts',
      'Selecting color palette',
      'Optimizing mobile view',
    ],
    tasks: 562,
    uptime: '99.8%',
  },
  {
    id: 'seo',
    name: 'SEO Agent',
    icon: TrendingUp,
    color: '#22C55E',
    glow: 'rgba(34,197,94,0.3)',
    statuses: [
      'Checking website...',
      'Analyzing keywords',
      'Auditing backlinks',
      'Fixing meta tags',
      'Scoring page speed',
      'Mapping content gaps',
    ],
    tasks: 2104,
    uptime: '100%',
  },
  {
    id: 'lead',
    name: 'Lead Agent',
    icon: Users,
    color: '#14B8A6',
    glow: 'rgba(20,184,166,0.3)',
    statuses: [
      'Creating email...',
      'Qualifying leads',
      'Sending follow-ups',
      'Booking meetings',
      'Scoring prospects',
      'Updating pipeline',
    ],
    tasks: 3891,
    uptime: '99.6%',
  },
  {
    id: 'roi',
    name: 'ROI Agent',
    icon: BarChart3,
    color: '#EAB308',
    glow: 'rgba(234,179,8,0.3)',
    statuses: [
      'Generating report...',
      'Calculating ROI',
      'Analyzing ad spend',
      'Projecting revenue',
      'Benchmarking KPIs',
      'Forecasting growth',
    ],
    tasks: 418,
    uptime: '99.9%',
  },
  {
    id: 'chatbot',
    name: 'Chatbot Agent',
    icon: MessageSquare,
    color: '#8B5CF6',
    glow: 'rgba(139,92,246,0.3)',
    statuses: [
      'Answering visitor...',
      'Capturing lead info',
      'Booking appointment',
      'Handling objections',
      'Qualifying buyer',
      'Escalating to human',
    ],
    tasks: 9274,
    uptime: '100%',
  },
  {
    id: 'video',
    name: 'Video Agent',
    icon: Video,
    color: '#F43F5E',
    glow: 'rgba(244,63,94,0.3)',
    statuses: [
      'Scripting video...',
      'Generating voiceover',
      'Editing footage',
      'Adding captions',
      'Rendering output',
      'Publishing to social',
    ],
    tasks: 231,
    uptime: '99.5%',
  },
];

// ─── Activity bar ─────────────────────────────────────────────────────────────
function ActivityBar({ color, active }: { color: string; active: boolean }) {
  const bars = [3, 5, 7, 4, 6, 8, 5, 3, 6, 4];
  return (
    <div style={{ display: 'flex', alignItems: 'flex-end', gap: '2px', height: '20px' }}>
      {bars.map((h, i) => (
        <div
          key={i}
          style={{
            width: '3px',
            height: active ? `${h * 2 + Math.sin(Date.now() / 200 + i) * 4}px` : `${h}px`,
            background: active ? color : 'rgba(255,255,255,0.1)',
            borderRadius: '1px',
            transition: 'height 0.3s ease',
            animation: active ? `barPulse${i % 3} ${0.4 + i * 0.07}s ease-in-out infinite alternate` : 'none',
          }}
        />
      ))}
    </div>
  );
}

// ─── Single agent card ────────────────────────────────────────────────────────
function AgentCard({ agent, isActive }: { agent: typeof AGENTS[0]; isActive: boolean }) {
  const [statusIdx, setStatusIdx] = useState(0);
  const [taskCount, setTaskCount] = useState(agent.tasks);
  const [pulse, setPulse] = useState(false);

  useEffect(() => {
    // Rotate status messages
    const interval = setInterval(() => {
      setStatusIdx(i => (i + 1) % agent.statuses.length);
      setPulse(true);
      setTimeout(() => setPulse(false), 300);
    }, 2200 + Math.random() * 1800);

    // Increment task counter occasionally
    const taskInterval = setInterval(() => {
      if (Math.random() > 0.5) {
        setTaskCount(n => n + 1);
      }
    }, 3000 + Math.random() * 4000);

    return () => {
      clearInterval(interval);
      clearInterval(taskInterval);
    };
  }, [agent.statuses.length]);

  const Icon = agent.icon;

  return (
    <div
      style={{
        background: 'linear-gradient(135deg, rgba(255,255,255,0.04) 0%, rgba(255,255,255,0.02) 100%)',
        border: `1px solid ${isActive ? agent.color + '50' : 'rgba(255,255,255,0.08)'}`,
        borderRadius: '16px',
        padding: '18px',
        position: 'relative',
        overflow: 'hidden',
        transition: 'all 0.3s ease',
        boxShadow: isActive ? `0 0 20px ${agent.glow}` : 'none',
      }}
    >
      {/* Background glow */}
      <div style={{
        position: 'absolute',
        top: '-20px',
        right: '-20px',
        width: '80px',
        height: '80px',
        borderRadius: '50%',
        background: agent.glow,
        filter: 'blur(20px)',
        opacity: isActive ? 0.6 : 0.2,
        transition: 'opacity 0.3s ease',
        pointerEvents: 'none',
      }} />

      {/* Grid lines overlay */}
      <div style={{
        position: 'absolute',
        inset: 0,
        backgroundImage: `linear-gradient(rgba(255,255,255,0.02) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.02) 1px, transparent 1px)`,
        backgroundSize: '20px 20px',
        pointerEvents: 'none',
        borderRadius: '16px',
      }} />

      {/* Header row */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '12px', position: 'relative' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          {/* Icon */}
          <div style={{
            width: '36px',
            height: '36px',
            borderRadius: '10px',
            background: `linear-gradient(135deg, ${agent.color}30, ${agent.color}15)`,
            border: `1px solid ${agent.color}40`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexShrink: 0,
          }}>
            <Icon size={16} color={agent.color} />
          </div>
          <div>
            <div style={{ fontFamily: FONT, fontWeight: 700, fontSize: '13px', color: 'white', lineHeight: 1.2 }}>{agent.name}</div>
            <div style={{ fontFamily: FONT, fontSize: '10px', color: 'rgba(255,255,255,0.4)', marginTop: '1px' }}>Uptime: {agent.uptime}</div>
          </div>
        </div>

        {/* Status dot */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '5px',
          background: 'rgba(34,197,94,0.1)',
          border: '1px solid rgba(34,197,94,0.25)',
          borderRadius: '20px',
          padding: '3px 8px',
        }}>
          <div style={{
            width: '6px',
            height: '6px',
            borderRadius: '50%',
            background: '#22C55E',
            animation: 'statusPulse 1.5s ease-in-out infinite',
          }} />
          <span style={{ fontFamily: FONT, fontSize: '9px', fontWeight: 700, color: '#22C55E', letterSpacing: '0.05em' }}>LIVE</span>
        </div>
      </div>

      {/* Current status */}
      <div style={{
        background: 'rgba(0,0,0,0.3)',
        borderRadius: '8px',
        padding: '8px 10px',
        marginBottom: '10px',
        border: `1px solid ${agent.color}20`,
        position: 'relative',
      }}>
        <div style={{ fontFamily: FONT, fontSize: '10px', color: 'rgba(255,255,255,0.4)', marginBottom: '3px', letterSpacing: '0.06em', textTransform: 'uppercase' }}>Current Task</div>
        <div style={{
          fontFamily: FONT,
          fontSize: '12px',
          fontWeight: 700,
          color: agent.color,
          opacity: pulse ? 0.5 : 1,
          transition: 'opacity 0.15s ease',
        }}>
          ▶ {agent.statuses[statusIdx]}
        </div>
      </div>

      {/* Bottom row: activity bars + task count */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <ActivityBar color={agent.color} active={isActive} />
        <div style={{ textAlign: 'right' }}>
          <div style={{ fontFamily: FONT, fontSize: '16px', fontWeight: 800, color: 'white', lineHeight: 1 }}>{taskCount.toLocaleString()}</div>
          <div style={{ fontFamily: FONT, fontSize: '9px', color: 'rgba(255,255,255,0.4)', marginTop: '2px' }}>tasks completed</div>
        </div>
      </div>
    </div>
  );
}

// ─── Main component ───────────────────────────────────────────────────────────
export default function AIAgentCommandCenter() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [tick, setTick] = useState(0);

  // Rotate which agent is "highlighted"
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIdx(i => (i + 1) % AGENTS.length);
      setTick(n => n + 1);
    }, 1800);
    return () => clearInterval(interval);
  }, []);

  // System stats
  const [totalTasks, setTotalTasks] = useState(18530);
  useEffect(() => {
    const interval = setInterval(() => {
      setTotalTasks(n => n + Math.floor(Math.random() * 3) + 1);
    }, 1200);
    return () => clearInterval(interval);
  }, []);

  return (
    <>
      <style>{`
        @keyframes statusPulse {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.4; transform: scale(1.4); }
        }
        @keyframes barPulse0 {
          from { transform: scaleY(0.6); }
          to   { transform: scaleY(1.4); }
        }
        @keyframes barPulse1 {
          from { transform: scaleY(0.8); }
          to   { transform: scaleY(1.2); }
        }
        @keyframes barPulse2 {
          from { transform: scaleY(0.5); }
          to   { transform: scaleY(1.5); }
        }
        @keyframes commandGlow {
          0%, 100% { opacity: 0.6; }
          50% { opacity: 1; }
        }
        @keyframes scanLine {
          0% { transform: translateY(-100%); }
          100% { transform: translateY(100%); }
        }
      `}</style>

      <div style={{
        background: 'linear-gradient(135deg, #0a0a1a 0%, #0d0d20 50%, #0a0a1a 100%)',
        borderRadius: '20px',
        padding: '28px',
        border: '1px solid rgba(249,115,22,0.15)',
        position: 'relative',
        overflow: 'hidden',
      }}>
        {/* Scan line effect */}
        <div style={{
          position: 'absolute',
          left: 0,
          right: 0,
          height: '2px',
          background: 'linear-gradient(90deg, transparent, rgba(249,115,22,0.3), transparent)',
          animation: 'scanLine 4s linear infinite',
          pointerEvents: 'none',
          zIndex: 1,
        }} />

        {/* Background grid */}
        <div style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: `linear-gradient(rgba(249,115,22,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(249,115,22,0.03) 1px, transparent 1px)`,
          backgroundSize: '40px 40px',
          pointerEvents: 'none',
        }} />

        {/* Header */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '24px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div style={{
              width: '10px',
              height: '10px',
              borderRadius: '50%',
              background: ORANGE,
              animation: 'commandGlow 2s ease-in-out infinite',
              boxShadow: `0 0 10px ${ORANGE}`,
            }} />
            <span style={{ fontFamily: FONT, fontWeight: 800, fontSize: '16px', color: 'white', letterSpacing: '0.02em' }}>
              AI AGENT COMMAND CENTER
            </span>
            <div style={{
              background: 'rgba(34,197,94,0.1)',
              border: '1px solid rgba(34,197,94,0.3)',
              borderRadius: '6px',
              padding: '2px 8px',
              fontFamily: FONT,
              fontSize: '10px',
              fontWeight: 700,
              color: '#22C55E',
              letterSpacing: '0.08em',
            }}>
              ALL SYSTEMS OPERATIONAL
            </div>
          </div>

          {/* Live counter */}
          <div style={{ textAlign: 'right' }}>
            <div style={{ fontFamily: FONT, fontSize: '20px', fontWeight: 800, color: ORANGE, lineHeight: 1 }}>
              {totalTasks.toLocaleString()}
            </div>
            <div style={{ fontFamily: FONT, fontSize: '10px', color: 'rgba(255,255,255,0.4)', marginTop: '2px' }}>
              total tasks completed today
            </div>
          </div>
        </div>

        {/* Agent grid — 4 columns × 2 rows */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(4, 1fr)',
          gap: '12px',
          position: 'relative',
          zIndex: 2,
        }} className="agent-cmd-grid">
          {AGENTS.map((agent, i) => (
            <AgentCard key={agent.id} agent={agent} isActive={i === activeIdx} />
          ))}
        </div>

        {/* Footer bar */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          marginTop: '20px',
          paddingTop: '16px',
          borderTop: '1px solid rgba(255,255,255,0.06)',
          position: 'relative',
          zIndex: 2,
        }}>
          <div style={{ fontFamily: FONT, fontSize: '11px', color: 'rgba(255,255,255,0.35)' }}>
            Powered by OpenAI · Claude · Gemini — Running 24/7 for BBP clients
          </div>
          <div style={{ display: 'flex', gap: '16px' }}>
            {[
              { label: 'Agents Active', value: '8/8' },
              { label: 'Avg Response', value: '1.2s' },
              { label: 'Accuracy', value: '97.4%' },
            ].map(stat => (
              <div key={stat.label} style={{ textAlign: 'center' }}>
                <div style={{ fontFamily: FONT, fontSize: '13px', fontWeight: 800, color: ORANGE }}>{stat.value}</div>
                <div style={{ fontFamily: FONT, fontSize: '9px', color: 'rgba(255,255,255,0.35)' }}>{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Responsive: collapse to 2 cols on small screens */}
      <style>{`
        @media (max-width: 900px) {
          .agent-cmd-grid { grid-template-columns: repeat(2, 1fr) !important; }
        }
        @media (max-width: 500px) {
          .agent-cmd-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </>
  );
}
