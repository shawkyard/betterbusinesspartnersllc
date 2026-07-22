import { useState } from 'react';

// ─── Types ────────────────────────────────────────────────────────────────────
interface ModuleInfo {
  title: string;
  desc: string;
  bullets: string[];
}

const MODULE_INFO: Record<string, ModuleInfo> = {
  'Input Routing': {
    title: 'Input Routing',
    desc: 'Smart model routing and load balancing across all connected AI systems.',
    bullets: ['Selects optimal model per request', 'Balances load across providers', 'Handles failover automatically', 'Routes by task type & cost', 'Tracks latency per model'],
  },
  'Normalization Engine': {
    title: 'Normalization Engine',
    desc: 'Normalizes AI outputs into a shared structure so users can compare apples to apples.',
    bullets: ['Standardizes fields & types', 'Converts units & formats', 'Resolves synonyms', 'Handles missing values', 'Produces consistent output', 'Enables reliable comparison'],
  },
  'Prompt Enrichment': {
    title: 'Prompt Enrichment',
    desc: 'Context expansion and intent detection to build stronger prompts before the AI starts working.',
    bullets: ['Expands vague queries', 'Detects user intent', 'Adds business context', 'Improves answer quality', 'Reduces hallucinations'],
  },
  'Canonical Mapping': {
    title: 'Canonical Mapping',
    desc: 'Maps all inputs and outputs to a universal canonical data model for cross-system consistency.',
    bullets: ['Universal data schema', 'Cross-model field alignment', 'Semantic normalization', 'Type coercion', 'Version-safe mapping'],
  },
  'Schema Mapping': {
    title: 'Schema Mapping',
    desc: 'Maps inputs to canonical schema so every model receives a structured, consistent request.',
    bullets: ['Input standardization', 'Field aliasing', 'Type enforcement', 'Null handling', 'Schema versioning'],
  },
  'Validation': {
    title: 'Validation',
    desc: 'Rule checks, constraints, and data quality gates applied before outputs are used.',
    bullets: ['Constraint enforcement', 'Data quality scoring', 'Anomaly detection', 'Required field checks', 'Output confidence gates'],
  },
  'Scoring': {
    title: 'Scoring',
    desc: 'Quality, relevance, and confidence scoring for every AI output.',
    bullets: ['Relevance scoring', 'Confidence estimation', 'Quality benchmarking', 'Cross-model ranking', 'Weighted aggregation'],
  },
  'Consensus Engine': {
    title: 'Consensus Engine',
    desc: 'Cross-model agreement and merge logic to synthesize the strongest final answer.',
    bullets: ['Agreement detection', 'Conflict flagging', 'Weighted merging', 'Disagreement surfacing', 'Final answer synthesis'],
  },
  'Memory / Knowledge Layer': {
    title: 'Memory / Knowledge Layer',
    desc: 'Vector store, long-term memory, and business knowledge for persistent context.',
    bullets: ['Vector embeddings', 'Long-term memory', 'Business knowledge base', 'Session continuity', 'Retrieval-augmented generation'],
  },
  'Recommendation Logic': {
    title: 'Recommendation Logic',
    desc: 'Ranking, suggestions, and decision support powered by Alma AI intelligence.',
    bullets: ['Ranked suggestions', 'Decision support', 'Personalization layer', 'A/B scoring', 'Outcome prediction'],
  },
  'Agent Orchestration': {
    title: 'Agent Orchestration',
    desc: 'Task planning, tool use, and autonomous workflows for AI agents.',
    bullets: ['Multi-step task planning', 'Tool selection & use', 'Autonomous execution', 'Error recovery', 'Human-in-the-loop hooks'],
  },
  'API Gateway': {
    title: 'API Gateway',
    desc: 'Secure access, rate limiting, and authentication for all Alma AI integrations.',
    bullets: ['OAuth & API key auth', 'Rate limiting', 'Request logging', 'IP allowlisting', 'Webhook support'],
  },
  'UI Delivery Layer': {
    title: 'UI Delivery Layer',
    desc: 'Dashboards, components, and SDKs for embedding Alma AI into any product.',
    bullets: ['React component library', 'White-label dashboards', 'SDK for web & mobile', 'Embeddable widgets', 'Theme customization'],
  },
};

const UPSTREAM_SOURCES = [
  { name: 'OpenAI', sub: 'ChatGPT', icon: '⬡' },
  { name: 'Claude', sub: 'Anthropic', icon: '◈' },
  { name: 'Gemini', sub: 'Google', icon: '✦' },
  { name: 'Grok', sub: 'xAI', icon: '✕' },
  { name: 'DeepSeek', sub: 'AI', icon: '◎' },
  { name: 'Mistral', sub: 'AI', icon: '▲' },
  { name: 'Llama', sub: 'Meta', icon: '⬡' },
  { name: 'Perplexity', sub: 'AI Search', icon: '◉' },
  { name: 'AWS', sub: 'Amazon Cloud', icon: '☁' },
  { name: 'Enterprise', sub: 'Data / APIs', icon: '⊞' },
];

const DOWNSTREAM_PRODUCTS = [
  { icon: '♛', label: 'Loyalty Intelligence', sub: 'Customer loyalty insights' },
  { icon: '⬡', label: 'Website Builder', sub: 'Build & publish web experiences' },
  { icon: '🔍', label: 'Avery AI — powered by Alma AI', sub: 'AI search & answers for your business', highlight: true },
  { icon: '◎', label: 'ROI Calculators', sub: 'Industry & custom ROI models' },
  { icon: '◈', label: 'Competitor Intelligence', sub: 'Track, compare & win insights' },
  { icon: '⊞', label: 'Revenue Pages', sub: 'High-converting content pages' },
  { icon: '◉', label: 'Customer Portals', sub: 'Self-service & account hubs' },
  { icon: '✦', label: 'Custom Web Apps', sub: 'Tailored apps & solutions' },
  { icon: '⬡', label: 'API Licensing', sub: 'Programmatic access' },
  { icon: '▲', label: 'White-Label Solution', sub: 'Your brand. Our power.' },
  { icon: '✕', label: 'Partner Integrations', sub: 'Connect & expand' },
];

const LICENSING_OPTIONS = [
  { icon: '◎', label: 'License Alma AI Core', sub: 'Embed the core intelligence layer in your platform.', tag: 'Enterprise License' },
  { icon: '⬡', label: 'License API Access', sub: 'Access Alma AI via secure REST & GraphQL APIs.', tag: 'Usage-Based' },
  { icon: '⊞', label: 'Use Our UI', sub: 'Use our dashboards, components & user interfaces.', tag: 'Managed SaaS' },
  { icon: '◈', label: 'Bring Your Own UI', sub: 'Integrate Alma AI with your existing frontend.', tag: 'Developer Friendly' },
  { icon: '▲', label: 'White-Label Solution', sub: 'Launch under your brand with full white-labeling.', tag: 'Brand Ready' },
  { icon: '✦', label: 'Custom Industry Applications', sub: 'We build tailored solutions for your industry.', tag: 'Co-Development' },
];

const EXPANSION_MORE = ['New LLMs (Future)', 'Industry Models', 'Private Models', 'Web & Social Signals', 'IoT & Sensor Data'];
const EXPANSION_MODULES = ['Multimodal Processor', 'Reasoning Engine', 'Planning Engine', 'Auto-Eval Lab', 'Synthetic Data Generator'];
const EXPANSION_SCALE = ['Auto-Scaling Compute', 'Global Regions', 'High-Availability Architecture', 'Observability & Monitoring'];

// ─── Section Label ────────────────────────────────────────────────────────────
function SectionLabel({ num, label }: { num: number; label: string }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '20px' }}>
      <div style={{
        width: '24px', height: '24px', borderRadius: '6px',
        background: 'rgba(249,115,22,0.15)', border: '1px solid rgba(249,115,22,0.3)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 800, fontSize: '11px', color: '#F97316',
      }}>{num}</div>
      <span style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: '11px', color: 'rgba(255,255,255,0.45)', letterSpacing: '0.12em', textTransform: 'uppercase' }}>{label}</span>
    </div>
  );
}

// ─── Core Module Box ──────────────────────────────────────────────────────────
function ModuleBox({ name, wide, onHover }: { name: string; wide?: boolean; onHover: (name: string | null) => void }) {
  const [hovered, setHovered] = useState(false);
  const isSpecial = name === 'Normalization Engine' || name === 'Canonical Mapping';

  return (
    <div
      onMouseEnter={() => { setHovered(true); onHover(name); }}
      onMouseLeave={() => { setHovered(false); onHover(null); }}
      style={{
        background: isSpecial
          ? 'linear-gradient(135deg, rgba(249,115,22,0.12), rgba(249,115,22,0.06))'
          : hovered ? 'rgba(249,115,22,0.08)' : 'rgba(255,255,255,0.04)',
        border: isSpecial
          ? '1.5px solid rgba(249,115,22,0.45)'
          : hovered ? '1px solid rgba(249,115,22,0.35)' : '1px solid rgba(255,255,255,0.1)',
        borderRadius: '10px',
        padding: '12px 14px',
        cursor: 'pointer',
        transition: 'all 0.2s ease',
        gridColumn: wide ? 'span 2' : undefined,
        position: 'relative',
      }}
    >
      {isSpecial && (
        <div style={{
          position: 'absolute', top: '-6px', right: '10px',
          width: '12px', height: '12px', borderRadius: '50%',
          background: '#F97316', boxShadow: '0 0 8px rgba(249,115,22,0.6)',
        }} />
      )}
      <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: '12px', color: isSpecial ? '#F97316' : 'white', marginBottom: '4px' }}>{name}</div>
      <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '11px', color: 'rgba(255,255,255,0.45)', lineHeight: 1.4 }}>
        {MODULE_INFO[name]?.desc.split(' ').slice(0, 6).join(' ') + '...'}
      </div>
    </div>
  );
}

// ─── Download PDF Button with hover animation ────────────────────────────────
function DownloadPDFButton() {
  const [hovered, setHovered] = useState(false);
  const [downloading, setDownloading] = useState(false);

  const handleClick = () => {
    setDownloading(true);
    const a = document.createElement('a');
    a.href = '/api/alma-ai-architecture-pdf';
    a.download = 'Alma-AI-Architecture-Overview.pdf';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(() => setDownloading(false), 2000);
  };

  return (
    <button
      onClick={handleClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        padding: '12px 22px',
        borderRadius: '10px',
        background: hovered ? 'rgba(249,115,22,0.1)' : 'rgba(255,255,255,0.04)',
        border: hovered ? '1px solid rgba(249,115,22,0.45)' : '1px solid rgba(255,255,255,0.12)',
        cursor: 'pointer',
        fontFamily: "'Plus Jakarta Sans', sans-serif",
        fontWeight: 600,
        fontSize: '14px',
        color: hovered ? '#F97316' : 'rgba(255,255,255,0.75)',
        display: 'flex',
        alignItems: 'center',
        gap: '8px',
        transition: 'all 0.25s ease',
        transform: hovered ? 'translateY(-2px)' : 'translateY(0)',
        boxShadow: hovered ? '0 6px 20px rgba(249,115,22,0.2), 0 0 0 1px rgba(249,115,22,0.15)' : 'none',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Shimmer overlay on hover */}
      <div style={{
        position: 'absolute',
        inset: 0,
        background: 'linear-gradient(90deg, transparent 0%, rgba(249,115,22,0.08) 50%, transparent 100%)',
        transform: hovered ? 'translateX(100%)' : 'translateX(-100%)',
        transition: 'transform 0.5s ease',
        pointerEvents: 'none',
      }} />
      {/* Icon — bounces down on hover */}
      <svg
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        style={{
          transition: 'transform 0.3s ease',
          transform: hovered ? 'translateY(2px)' : 'translateY(0)',
          flexShrink: 0,
        }}
      >
        <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
        <polyline points="7 10 12 15 17 10"/>
        <line x1="12" y1="15" x2="12" y2="3"/>
      </svg>
      {downloading ? 'Preparing PDF...' : 'Download Architecture PDF'}
    </button>
  );
}

// ─── Main Diagram ─────────────────────────────────────────────────────────────
export default function AlmaAIDiagram() {
  const [hoveredModule, setHoveredModule] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<string>('Normalization Engine');

  const hoverInfo = hoveredModule ? MODULE_INFO[hoveredModule] : MODULE_INFO[activeTab];

  return (
    <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>

      {/* ── SECTION HEADER ── */}
      <div style={{ textAlign: 'center', marginBottom: '48px' }}>
        <span style={{ display: 'inline-block', background: 'rgba(249,115,22,0.1)', border: '1px solid rgba(249,115,22,0.25)', borderRadius: '100px', padding: '5px 18px', fontWeight: 700, fontSize: '11px', color: '#F97316', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '16px' }}>
          System Architecture
        </span>
        <h2 style={{ fontWeight: 800, fontSize: 'clamp(24px, 3vw, 40px)', color: 'white', margin: '0 0 14px', letterSpacing: '-0.02em' }}>
          How Alma AI Powers Everything
        </h2>
        <p style={{ fontSize: '16px', color: 'rgba(255,255,255,0.55)', maxWidth: '560px', margin: '0 auto', lineHeight: 1.7 }}>
          Alma AI sits at the center. Every product, tool, and agent BBP builds draws from the same intelligence layer.
        </p>
      </div>

      {/* ── MAIN DIAGRAM CARD ── */}
      <div style={{
        background: 'linear-gradient(180deg, #0a0a1a 0%, #080810 100%)',
        border: '1px solid rgba(255,255,255,0.08)',
        borderRadius: '20px',
        padding: '32px',
        position: 'relative',
        overflow: 'hidden',
      }}>
        {/* Background glow */}
        <div style={{ position: 'absolute', top: '30%', left: '50%', transform: 'translateX(-50%)', width: '600px', height: '400px', background: 'radial-gradient(ellipse, rgba(249,115,22,0.06) 0%, transparent 70%)', pointerEvents: 'none' }} />

        {/* ── SECTION 1: UPSTREAM SOURCES ── */}
        <SectionLabel num={1} label="Upstream Intelligence & Data Sources" />
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '24px' }}>
          {UPSTREAM_SOURCES.map((src) => (
            <div key={src.name} style={{
              background: 'rgba(255,255,255,0.04)',
              border: '1px solid rgba(255,255,255,0.1)',
              borderRadius: '10px',
              padding: '10px 14px',
              textAlign: 'center',
              minWidth: '80px',
              flex: '1 1 80px',
            }}>
              <div style={{ fontSize: '18px', color: 'rgba(255,255,255,0.4)', marginBottom: '4px' }}>{src.icon}</div>
              <div style={{ fontWeight: 700, fontSize: '12px', color: 'white' }}>{src.name}</div>
              <div style={{ fontSize: '10px', color: 'rgba(255,255,255,0.4)', marginTop: '2px' }}>{src.sub}</div>
              <div style={{ fontSize: '9px', color: 'rgba(255,255,255,0.3)', marginTop: '2px' }}>LLM</div>
            </div>
          ))}
        </div>

        {/* Connector arrows down */}
        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '8px' }}>
          <svg width="100%" height="24" style={{ maxWidth: '700px' }}>
            {[10, 20, 30, 40, 50, 60, 70, 80, 90].map((pct, i) => (
              <line key={i} x1={`${pct}%`} y1="0" x2="50%" y2="24"
                stroke="rgba(249,115,22,0.3)" strokeWidth="1" strokeDasharray="3 2" />
            ))}
          </svg>
        </div>

        {/* ── SECTION 2: ALMA AI CORE ── */}
        <div style={{ marginBottom: '24px' }}>
          <SectionLabel num={2} label="Alma AI Core Intelligence Layer" />
          <div style={{
            border: '1.5px solid rgba(249,115,22,0.3)',
            borderRadius: '16px',
            padding: '24px',
            background: 'rgba(249,115,22,0.03)',
            position: 'relative',
          }}>
            {/* Hover info panel */}
            {hoverInfo && (
              <div style={{
                position: 'absolute', top: '16px', right: '16px',
                background: 'linear-gradient(135deg, #1a0800, #0d0500)',
                border: '1.5px solid rgba(249,115,22,0.5)',
                borderRadius: '12px',
                padding: '16px',
                width: '220px',
                zIndex: 10,
                boxShadow: '0 8px 32px rgba(0,0,0,0.5)',
              }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                  <span style={{ fontWeight: 800, fontSize: '12px', color: '#F97316' }}>HOVER STATE EXAMPLE</span>
                  <span style={{ color: 'rgba(255,255,255,0.4)', fontSize: '12px', cursor: 'pointer' }}>✕</span>
                </div>
                <div style={{ width: '36px', height: '36px', background: 'rgba(249,115,22,0.15)', border: '1px solid rgba(249,115,22,0.3)', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '10px', fontSize: '18px' }}>◈</div>
                <div style={{ fontWeight: 800, fontSize: '13px', color: 'white', marginBottom: '6px' }}>{hoverInfo.title}</div>
                <div style={{ fontSize: '11px', color: 'rgba(255,255,255,0.55)', lineHeight: 1.5, marginBottom: '10px' }}>{hoverInfo.desc}</div>
                {hoverInfo.bullets.map((b, i) => (
                  <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '4px' }}>
                    <span style={{ color: '#22C55E', fontSize: '10px' }}>✓</span>
                    <span style={{ fontSize: '11px', color: 'rgba(255,255,255,0.7)' }}>{b}</span>
                  </div>
                ))}
                <div style={{ marginTop: '10px', fontSize: '10px', color: 'rgba(255,255,255,0.3)', fontStyle: 'italic' }}>This is a UI interaction example. Hover any module to learn more.</div>
              </div>
            )}

            {/* Module grid */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '10px', marginRight: hoverInfo ? '240px' : '0', transition: 'margin 0.2s' }}>
              <ModuleBox name="Input Routing" onHover={setHoveredModule} />
              <ModuleBox name="Normalization Engine" onHover={setHoveredModule} />
              <ModuleBox name="Validation" onHover={setHoveredModule} />
              <ModuleBox name="Prompt Enrichment" onHover={setHoveredModule} />
              <ModuleBox name="Canonical Mapping" onHover={setHoveredModule} />
              <ModuleBox name="Scoring" onHover={setHoveredModule} />
              <ModuleBox name="Schema Mapping" onHover={setHoveredModule} />
              <ModuleBox name="Consensus Engine" onHover={setHoveredModule} />
              <div /> {/* spacer */}
              <ModuleBox name="Memory / Knowledge Layer" onHover={setHoveredModule} />
              <ModuleBox name="Recommendation Logic" onHover={setHoveredModule} />
              <ModuleBox name="Agent Orchestration" onHover={setHoveredModule} />
              <ModuleBox name="API Gateway" onHover={setHoveredModule} />
              <ModuleBox name="UI Delivery Layer" wide onHover={setHoveredModule} />
            </div>
          </div>
        </div>

        {/* Connector arrows down */}
        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '8px' }}>
          <svg width="100%" height="24" style={{ maxWidth: '700px' }}>
            {[10, 20, 30, 40, 50, 60, 70, 80, 90].map((pct, i) => (
              <line key={i} x1="50%" y1="0" x2={`${pct}%`} y2="24"
                stroke="rgba(249,115,22,0.3)" strokeWidth="1" strokeDasharray="3 2" />
            ))}
          </svg>
        </div>

        {/* ── SECTION 3: DOWNSTREAM PRODUCTS ── */}
        <div style={{ marginBottom: '32px' }}>
          <SectionLabel num={3} label="Downstream Products & Applications" />
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
            {DOWNSTREAM_PRODUCTS.map((p) => (
              <div key={p.label} style={{
                background: p.highlight ? 'linear-gradient(135deg, rgba(249,115,22,0.12), rgba(249,115,22,0.05))' : 'rgba(255,255,255,0.04)',
                border: p.highlight ? '1.5px solid rgba(249,115,22,0.45)' : '1px solid rgba(255,255,255,0.08)',
                borderRadius: '12px',
                padding: '14px 16px',
                textAlign: 'center',
                flex: '1 1 100px',
                minWidth: '100px',
                boxShadow: p.highlight ? '0 4px 20px rgba(249,115,22,0.12)' : 'none',
              }}>
                <div style={{ fontSize: '20px', marginBottom: '6px', color: p.highlight ? '#F97316' : 'rgba(255,255,255,0.5)' }}>{p.icon}</div>
                <div style={{ fontWeight: 700, fontSize: '11px', color: p.highlight ? '#F97316' : 'white', marginBottom: '3px', lineHeight: 1.3 }}>{p.label}</div>
                <div style={{ fontSize: '10px', color: 'rgba(255,255,255,0.4)', lineHeight: 1.3 }}>{p.sub}</div>
              </div>
            ))}
          </div>
        </div>

        {/* ── SECTION 4: LICENSING OPTIONS ── */}
        <div style={{ marginBottom: '32px' }}>
          <SectionLabel num={4} label="Licensing Options" />
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(160px, 1fr))', gap: '10px' }}>
            {LICENSING_OPTIONS.map((opt) => (
              <div key={opt.label} style={{
                background: 'rgba(255,255,255,0.04)',
                border: '1px solid rgba(255,255,255,0.08)',
                borderRadius: '12px',
                padding: '16px',
                textAlign: 'center',
              }}>
                <div style={{ fontSize: '22px', marginBottom: '8px', color: 'rgba(255,255,255,0.4)' }}>{opt.icon}</div>
                <div style={{ fontWeight: 700, fontSize: '12px', color: 'white', marginBottom: '6px', lineHeight: 1.3 }}>{opt.label}</div>
                <div style={{ fontSize: '11px', color: 'rgba(255,255,255,0.45)', lineHeight: 1.4, marginBottom: '8px' }}>{opt.sub}</div>
                <div style={{ display: 'inline-block', background: 'rgba(249,115,22,0.1)', border: '1px solid rgba(249,115,22,0.2)', borderRadius: '6px', padding: '2px 8px', fontSize: '10px', color: '#F97316', fontWeight: 600 }}>{opt.tag}</div>
              </div>
            ))}
          </div>
        </div>

        {/* ── SECTION 5: HOW ALMA AI EXPANDS ── */}
        <div style={{ marginBottom: '32px' }}>
          <SectionLabel num={5} label="How Alma AI Expands" />
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '16px' }}>
            {/* More Models */}
            <div style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.07)', borderRadius: '12px', padding: '16px' }}>
              <div style={{ fontWeight: 700, fontSize: '12px', color: 'white', marginBottom: '12px', textAlign: 'center' }}>More Models & Data Sources</div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', justifyContent: 'center' }}>
                {EXPANSION_MORE.map((item) => (
                  <div key={item} style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '6px', padding: '4px 8px', fontSize: '10px', color: 'rgba(255,255,255,0.6)', textAlign: 'center' }}>{item}</div>
                ))}
              </div>
              <div style={{ marginTop: '10px', fontSize: '10px', color: 'rgba(255,255,255,0.3)', textAlign: 'center', fontStyle: 'italic' }}>New sources plug in without changing your experience.</div>
            </div>
            {/* Future Modules */}
            <div style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.07)', borderRadius: '12px', padding: '16px' }}>
              <div style={{ fontWeight: 700, fontSize: '12px', color: 'white', marginBottom: '12px', textAlign: 'center' }}>Future Modules (Roadmap)</div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', justifyContent: 'center' }}>
                {EXPANSION_MODULES.map((item) => (
                  <div key={item} style={{ background: 'rgba(249,115,22,0.06)', border: '1px dashed rgba(249,115,22,0.2)', borderRadius: '6px', padding: '4px 8px', fontSize: '10px', color: 'rgba(249,115,22,0.7)', textAlign: 'center' }}>{item}</div>
                ))}
              </div>
              <div style={{ marginTop: '10px', fontSize: '10px', color: 'rgba(255,255,255,0.3)', textAlign: 'center', fontStyle: 'italic' }}>Modular by design. Add capabilities without disruption.</div>
            </div>
            {/* Horizontal Scale */}
            <div style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.07)', borderRadius: '12px', padding: '16px' }}>
              <div style={{ fontWeight: 700, fontSize: '12px', color: 'white', marginBottom: '12px', textAlign: 'center' }}>Horizontal Scale</div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', justifyContent: 'center' }}>
                {EXPANSION_SCALE.map((item) => (
                  <div key={item} style={{ background: 'rgba(34,197,94,0.06)', border: '1px solid rgba(34,197,94,0.15)', borderRadius: '6px', padding: '4px 8px', fontSize: '10px', color: 'rgba(34,197,94,0.8)', textAlign: 'center' }}>{item}</div>
                ))}
              </div>
              <div style={{ marginTop: '10px', fontSize: '10px', color: 'rgba(255,255,255,0.3)', textAlign: 'center', fontStyle: 'italic' }}>Built to scale with demand and data.</div>
            </div>
          </div>
        </div>

        {/* ── SECTION 6: HOVER INTERACTION EXAMPLE ── */}
        <div>
          <SectionLabel num={6} label="Hover Interaction Example" />
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
            {['Input Routing', 'Prompt Enrichment', 'Schema Mapping', 'Normalization Engine', 'Canonical Mapping', 'Validation', 'Scoring', 'Consensus Engine'].map((mod) => (
              <button
                key={mod}
                onClick={() => setActiveTab(mod)}
                style={{
                  background: activeTab === mod ? 'rgba(249,115,22,0.15)' : 'rgba(255,255,255,0.04)',
                  border: activeTab === mod ? '1.5px solid rgba(249,115,22,0.5)' : '1px solid rgba(255,255,255,0.08)',
                  borderRadius: '8px',
                  padding: '7px 12px',
                  fontFamily: "'Plus Jakarta Sans', sans-serif",
                  fontWeight: activeTab === mod ? 700 : 500,
                  fontSize: '12px',
                  color: activeTab === mod ? '#F97316' : 'rgba(255,255,255,0.6)',
                  cursor: 'pointer',
                  transition: 'all 0.15s ease',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                }}
              >
                {activeTab === mod && <span style={{ width: '6px', height: '6px', background: '#F97316', borderRadius: '50%', display: 'inline-block' }} />}
                {mod}
              </button>
            ))}
            <span style={{ fontSize: '11px', color: 'rgba(255,255,255,0.3)', marginLeft: '8px', fontStyle: 'italic' }}>Hover over any module to see details like the example above.</span>
          </div>
        </div>
      </div>

      {/* ── STICKY BOTTOM BAR ── */}
      <div style={{
        marginTop: '32px',
        background: 'linear-gradient(135deg, #0d0500, #1a0800)',
        border: '1px solid rgba(249,115,22,0.25)',
        borderRadius: '16px',
        padding: '20px 32px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        gap: '16px',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <div style={{ width: '44px', height: '44px', background: 'rgba(249,115,22,0.15)', border: '1.5px solid rgba(249,115,22,0.4)', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 900, fontSize: '20px', color: '#F97316' }}>A</div>
          <div>
            <div style={{ fontWeight: 800, fontSize: '16px', color: 'white' }}>Alma AI is the core intelligence.</div>
            <div style={{ fontWeight: 600, fontSize: '14px', color: '#F97316' }}>Avery AI is one powerful application.</div>
          </div>
        </div>
        <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
          <a href="/saas-licensing" style={{ textDecoration: 'none' }}>
            <button style={{ padding: '12px 22px', borderRadius: '10px', background: 'linear-gradient(135deg, #F97316, #ea580c)', border: 'none', cursor: 'pointer', fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: '14px', color: 'white', boxShadow: '0 4px 16px rgba(249,115,22,0.35)' }}>
              Explore Licensing Options →
            </button>
          </a>
          <a href="/avery-ai" style={{ textDecoration: 'none' }}>
            <button style={{ padding: '12px 22px', borderRadius: '10px', background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.15)', cursor: 'pointer', fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 600, fontSize: '14px', color: 'white' }}>
              See Alma AI in Action ▶
            </button>
          </a>
          <DownloadPDFButton />
        </div>
      </div>
    </div>
  );
}
