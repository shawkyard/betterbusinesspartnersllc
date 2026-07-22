import { useState, useEffect, useRef } from 'react';
import { trpc } from '@/lib/trpc';
import { useAuth } from '@/_core/hooks/useAuth';
import { getLoginUrl } from '@/const';
import {
  Sparkles, Download, ExternalLink, ChevronRight, Loader2,
  Presentation, Palette, Users, Mic, FileText, CheckCircle2,
  Star, Zap, BookOpen, BarChart3, Briefcase, Globe, Heart, Cpu,
  Save, Trash2, Clock, ArrowRight, Play, Lock
} from 'lucide-react';

// ─── Theme Category Icons ──────────────────────────────────────────────────────
const CATEGORY_ICONS: Record<string, React.ReactNode> = {
  business: <Briefcase size={14} />,
  premium: <Star size={14} />,
  tech: <Cpu size={14} />,
  professional: <Globe size={14} />,
  creative: <Heart size={14} />,
};

const CATEGORY_COLORS: Record<string, string> = {
  business: '#3B82F6',
  premium: '#F59E0B',
  tech: '#8B5CF6',
  professional: '#10B981',
  creative: '#F97316',
};

// ─── Format Options ────────────────────────────────────────────────────────────
const FORMATS = [
  { id: 'presentation', label: 'Presentation', icon: <Presentation size={18} />, desc: 'Slide deck with visuals' },
  { id: 'document', label: 'Document', icon: <FileText size={18} />, desc: 'Long-form written report' },
];

const EXPORT_FORMATS = [
  { id: 'pptx', label: 'PowerPoint (.pptx)', icon: '📊' },
  { id: 'pdf', label: 'PDF (.pdf)', icon: '📄' },
];

// ─── Example Topics ────────────────────────────────────────────────────────────
const EXAMPLE_TOPICS = [
  'Q3 Sales Performance Review for Executive Team',
  'AI Strategy for Small Business Owners in 2025',
  'Why Our Product Beats the Competition',
  'New Employee Onboarding: First 30 Days',
  'Marketing Campaign Results: Summer Launch',
  'Investment Pitch: Series A Funding Round',
  'Customer Success Stories and Case Studies',
  'Product Roadmap: Next 12 Months',
];

// ─── Step Indicator ────────────────────────────────────────────────────────────
function StepDot({ step, current, done }: { step: number; current: number; done: boolean }) {
  const active = step === current;
  const completed = done || step < current;
  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '6px' }}>
      <div style={{
        width: '36px', height: '36px', borderRadius: '50%',
        background: completed ? '#F97316' : active ? 'rgba(249,115,22,0.2)' : 'rgba(255,255,255,0.05)',
        border: `2px solid ${completed ? '#F97316' : active ? '#F97316' : 'rgba(255,255,255,0.15)'}`,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        color: completed ? 'white' : active ? '#F97316' : 'rgba(255,255,255,0.3)',
        fontFamily: "'Plus Jakarta Sans', sans-serif",
        fontWeight: 700, fontSize: '14px',
        transition: 'all 0.3s ease',
      }}>
        {completed ? <CheckCircle2 size={16} /> : step}
      </div>
    </div>
  );
}

// ─── Theme Card ────────────────────────────────────────────────────────────────
function ThemeCard({ theme, selected, onSelect }: {
  theme: { id: string; name: string; description: string; category: string };
  selected: boolean;
  onSelect: () => void;
}) {
  const [hover, setHover] = useState(false);
  const catColor = CATEGORY_COLORS[theme.category] || '#F97316';

  return (
    <div
      onClick={onSelect}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        borderRadius: '12px',
        border: selected ? `2px solid ${catColor}` : `1px solid ${hover ? 'rgba(255,255,255,0.2)' : 'rgba(255,255,255,0.08)'}`,
        background: selected ? `rgba(${catColor === '#F97316' ? '249,115,22' : catColor === '#F59E0B' ? '245,158,11' : catColor === '#3B82F6' ? '59,130,246' : catColor === '#8B5CF6' ? '139,92,246' : catColor === '#10B981' ? '16,185,129' : '249,115,22'},0.08)` : hover ? 'rgba(255,255,255,0.04)' : 'rgba(255,255,255,0.02)',
        padding: '14px',
        cursor: 'pointer',
        transition: 'all 0.2s ease',
        transform: hover && !selected ? 'translateY(-2px)' : 'none',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {selected && (
        <div style={{
          position: 'absolute', top: '8px', right: '8px',
          background: catColor, borderRadius: '50%',
          width: '20px', height: '20px',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>
          <CheckCircle2 size={12} color="white" />
        </div>
      )}
      <div style={{
        display: 'inline-flex', alignItems: 'center', gap: '4px',
        background: `${catColor}20`, borderRadius: '6px',
        padding: '3px 8px', marginBottom: '8px',
        color: catColor, fontSize: '11px', fontWeight: 600,
        fontFamily: "'Plus Jakarta Sans', sans-serif",
      }}>
        {CATEGORY_ICONS[theme.category]}
        {theme.category.charAt(0).toUpperCase() + theme.category.slice(1)}
      </div>
      <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: '14px', color: 'white', marginBottom: '4px' }}>
        {theme.name}
      </div>
      <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '12px', color: 'rgba(255,255,255,0.5)', lineHeight: 1.4 }}>
        {theme.description}
      </div>
    </div>
  );
}

// ─── My Decks Panel ────────────────────────────────────────────────────────────
function MyDecksPanel({ userId }: { userId: number | undefined }) {
  const { data: decks, isLoading, refetch } = trpc.deckBuilder.listMyDecks.useQuery(undefined, {
    enabled: !!userId,
  });
  const deleteMutation = trpc.deckBuilder.delete.useMutation({ onSuccess: () => refetch() });

  if (!userId) {
    return (
      <div style={{
        background: 'rgba(249,115,22,0.05)', border: '1px solid rgba(249,115,22,0.2)',
        borderRadius: '16px', padding: '24px', textAlign: 'center',
      }}>
        <Lock size={32} color="rgba(249,115,22,0.5)" style={{ margin: '0 auto 12px' }} />
        <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: '16px', color: 'white', marginBottom: '8px' }}>
          Save Your Decks
        </div>
        <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '13px', color: 'rgba(255,255,255,0.5)', marginBottom: '16px' }}>
          Sign in to save presentations to your library and access them anytime.
        </div>
        <a href={getLoginUrl()} style={{
          display: 'inline-flex', alignItems: 'center', gap: '6px',
          background: 'linear-gradient(135deg, #F97316, #ea580c)',
          color: 'white', textDecoration: 'none',
          padding: '10px 20px', borderRadius: '8px',
          fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: '14px',
        }}>
          Sign In Free <ArrowRight size={14} />
        </a>
      </div>
    );
  }

  if (isLoading) return <div style={{ color: 'rgba(255,255,255,0.4)', fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '14px', padding: '20px 0' }}>Loading your decks...</div>;

  if (!decks?.length) return (
    <div style={{ color: 'rgba(255,255,255,0.4)', fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '14px', padding: '20px 0', textAlign: 'center' }}>
      No saved decks yet. Build your first one above!
    </div>
  );

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
      {decks.map(deck => (
        <div key={deck.id} style={{
          background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)',
          borderRadius: '12px', padding: '14px 16px',
          display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '12px',
        }}>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: '14px', color: 'white', marginBottom: '3px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
              {deck.title}
            </div>
            <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '12px', color: 'rgba(255,255,255,0.4)', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Clock size={11} /> {new Date(deck.createdAt).toLocaleDateString()}
              {deck.themeName && <span>· {deck.themeName}</span>}
            </div>
          </div>
          <div style={{ display: 'flex', gap: '8px', flexShrink: 0 }}>
            {deck.gammaUrl && (
              <a href={deck.gammaUrl} target="_blank" rel="noopener noreferrer" style={{
                display: 'flex', alignItems: 'center', gap: '4px',
                background: 'rgba(249,115,22,0.15)', border: '1px solid rgba(249,115,22,0.3)',
                color: '#F97316', textDecoration: 'none',
                padding: '6px 10px', borderRadius: '6px',
                fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 600, fontSize: '12px',
              }}>
                <Play size={11} /> View
              </a>
            )}
            {deck.exportUrl && (
              <a href={deck.exportUrl} target="_blank" rel="noopener noreferrer" style={{
                display: 'flex', alignItems: 'center', gap: '4px',
                background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.12)',
                color: 'rgba(255,255,255,0.7)', textDecoration: 'none',
                padding: '6px 10px', borderRadius: '6px',
                fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 600, fontSize: '12px',
              }}>
                <Download size={11} /> .pptx
              </a>
            )}
            <button
              onClick={() => deleteMutation.mutate({ id: deck.id })}
              style={{
                background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.2)',
                color: '#EF4444', cursor: 'pointer',
                padding: '6px 8px', borderRadius: '6px',
              }}
            >
              <Trash2 size={12} />
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}

// ─── Main Component ────────────────────────────────────────────────────────────
export default function DeckBuilder() {
  const { user } = useAuth();
  const [step, setStep] = useState(1); // 1=topic, 2=theme, 3=options, 4=generating, 5=done
  const [topic, setTopic] = useState('');
  const [format, setFormat] = useState<'presentation' | 'document'>('presentation');
  const [themeId, setThemeId] = useState('blue-steel');
  const [exportFormat, setExportFormat] = useState<'pptx' | 'pdf'>('pptx');
  const [categoryFilter, setCategoryFilter] = useState<string>('all');
  const [presentationId, setPresentationId] = useState<number | null>(null);
  const [pollInterval, setPollInterval] = useState<number | null>(null);
  const [result, setResult] = useState<{ gammaUrl?: string | null; exportUrl?: string | null; title?: string } | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isSaved, setIsSaved] = useState(false);
  const pollRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const { data: themes } = trpc.deckBuilder.getThemes.useQuery();
  const createMutation = trpc.deckBuilder.create.useMutation();
  const saveMutation = trpc.deckBuilder.saveToLibrary.useMutation({ onSuccess: () => setIsSaved(true) });

  const { data: statusData } = trpc.deckBuilder.getStatus.useQuery(
    { id: presentationId! },
    {
      enabled: !!presentationId && step === 4,
      refetchInterval: step === 4 ? 4000 : false,
    }
  );

  // Watch status changes
  useEffect(() => {
    if (!statusData) return;
    if (statusData.status === 'completed') {
      setResult({ gammaUrl: statusData.gammaUrl, exportUrl: statusData.exportUrl, title: statusData.title });
      setStep(5);
    } else if (statusData.status === 'failed') {
      setError(statusData.errorMessage || 'Generation failed. Please try again.');
      setStep(3);
    }
  }, [statusData]);

  const filteredThemes = themes?.filter(t => categoryFilter === 'all' || t.category === categoryFilter) ?? [];
  const selectedTheme = themes?.find(t => t.id === themeId);

  const handleGenerate = async () => {
    setError(null);
    setStep(4);
    try {
      const res = await createMutation.mutateAsync({ topic, themeId, format, exportFormat });
      setPresentationId(res.id);
    } catch (err: any) {
      setError(err.message || 'Failed to start generation');
      setStep(3);
    }
  };

  const handleSave = () => {
    if (!presentationId || !user) return;
    saveMutation.mutate({ id: presentationId, title: topic.slice(0, 80) });
  };

  const handleReset = () => {
    setStep(1);
    setTopic('');
    setThemeId('blue-steel');
    setFormat('presentation');
    setExportFormat('pptx');
    setPresentationId(null);
    setResult(null);
    setError(null);
    setIsSaved(false);
    setCategoryFilter('all');
  };

  return (
    <div style={{ background: '#080810', minHeight: '100vh' }}>
      {/* ── HERO ─────────────────────────────────────────────────────────────── */}
      <section style={{
        position: 'relative', overflow: 'hidden',
        padding: '80px 24px 60px',
        background: 'linear-gradient(180deg, #0d0d1f 0%, #080810 100%)',
      }}>
        <div style={{
          position: 'absolute', top: '-80px', left: '50%', transform: 'translateX(-50%)',
          width: '700px', height: '400px',
          background: 'radial-gradient(ellipse, rgba(249,115,22,0.1) 0%, transparent 70%)',
          pointerEvents: 'none',
        }} />
        <div style={{ maxWidth: '900px', margin: '0 auto', textAlign: 'center' }}>
          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: '8px',
            background: 'rgba(249,115,22,0.1)', border: '1px solid rgba(249,115,22,0.25)',
            borderRadius: '100px', padding: '6px 16px', marginBottom: '24px',
          }}>
            <Sparkles size={14} color="#F97316" />
            <span style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 600, fontSize: '13px', color: '#F97316' }}>
              Powered by Alma AI · Presentation Builder
            </span>
          </div>
          <h1 style={{
            fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 800,
            fontSize: 'clamp(32px, 5vw, 56px)', lineHeight: 1.1,
            letterSpacing: '-0.03em', color: 'white', margin: '0 0 16px',
          }}>
            Build Stunning Presentations<br />
            <span style={{ background: 'linear-gradient(135deg, #F97316, #fb923c)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
              in 60 Seconds
            </span>
          </h1>
          <p style={{
            fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '18px',
            color: 'rgba(255,255,255,0.6)', lineHeight: 1.7, margin: '0 0 32px', maxWidth: '600px', marginLeft: 'auto', marginRight: 'auto',
          }}>
            Type your topic. Pick a theme. Alma AI builds a polished, professional presentation — ready to download as PowerPoint or PDF.
          </p>
          {/* Competitor comparison badges */}
          <div style={{ display: 'flex', justifyContent: 'center', gap: '12px', flexWrap: 'wrap', marginBottom: '8px' }}>
            {['Beats Gamma', 'Beats Beautiful.ai', 'Beats Google Slides AI', 'Free to Start'].map(badge => (
              <div key={badge} style={{
                display: 'flex', alignItems: 'center', gap: '6px',
                background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)',
                borderRadius: '100px', padding: '5px 12px',
                fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '12px', fontWeight: 600, color: 'rgba(255,255,255,0.6)',
              }}>
                <CheckCircle2 size={12} color="#22C55E" /> {badge}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── BUILDER ──────────────────────────────────────────────────────────── */}
      <section style={{ padding: '0 24px 80px', maxWidth: '1100px', margin: '0 auto' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 340px', gap: '32px', alignItems: 'start' }}>

          {/* Left: Builder Steps */}
          <div>
            {/* Step Progress */}
            {step < 4 && (
              <div style={{
                display: 'flex', alignItems: 'center', gap: '0', marginBottom: '32px',
                background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)',
                borderRadius: '16px', padding: '20px 24px',
              }}>
                {[1, 2, 3].map((s, i) => (
                  <div key={s} style={{ display: 'flex', alignItems: 'center', flex: i < 2 ? 1 : 0 }}>
                    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '6px' }}>
                      <StepDot step={s} current={step} done={false} />
                      <span style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '11px', fontWeight: 600, color: s === step ? '#F97316' : s < step ? 'rgba(249,115,22,0.6)' : 'rgba(255,255,255,0.3)', whiteSpace: 'nowrap' }}>
                        {s === 1 ? 'Your Topic' : s === 2 ? 'Choose Theme' : 'Options'}
                      </span>
                    </div>
                    {i < 2 && <div style={{ flex: 1, height: '2px', background: s < step ? '#F97316' : 'rgba(255,255,255,0.08)', margin: '0 12px', marginBottom: '20px', transition: 'background 0.3s' }} />}
                  </div>
                ))}
              </div>
            )}

            {/* STEP 1: Topic */}
            {step === 1 && (
              <div style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '20px', padding: '32px' }}>
                <h2 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 800, fontSize: '22px', color: 'white', margin: '0 0 8px' }}>
                  What is your presentation about?
                </h2>
                <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '14px', color: 'rgba(255,255,255,0.5)', margin: '0 0 24px' }}>
                  Be specific. The more detail you give, the better the result.
                </p>
                <textarea
                  value={topic}
                  onChange={e => setTopic(e.target.value)}
                  placeholder="e.g. Q3 Sales Performance Review for our executive team — include revenue vs. target, top deals closed, pipeline health, and next quarter forecast"
                  rows={5}
                  style={{
                    width: '100%', boxSizing: 'border-box',
                    background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.15)',
                    borderRadius: '12px', padding: '16px',
                    fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '15px', color: 'white',
                    resize: 'vertical', outline: 'none', lineHeight: 1.6,
                  }}
                />
                <div style={{ marginTop: '16px', marginBottom: '24px' }}>
                  <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '12px', fontWeight: 600, color: 'rgba(255,255,255,0.4)', marginBottom: '10px', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                    Quick Examples
                  </div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                    {EXAMPLE_TOPICS.map(ex => (
                      <button key={ex} onClick={() => setTopic(ex)} style={{
                        background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.1)',
                        borderRadius: '8px', padding: '6px 12px', cursor: 'pointer',
                        fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '12px', color: 'rgba(255,255,255,0.6)',
                        transition: 'all 0.15s ease',
                      }}>{ex}</button>
                    ))}
                  </div>
                </div>
                {/* Format selector */}
                <div style={{ marginBottom: '24px' }}>
                  <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '13px', fontWeight: 700, color: 'rgba(255,255,255,0.7)', marginBottom: '10px' }}>Output Format</div>
                  <div style={{ display: 'flex', gap: '10px' }}>
                    {FORMATS.map(f => (
                      <button key={f.id} onClick={() => setFormat(f.id as 'presentation' | 'document')} style={{
                        flex: 1, padding: '14px',
                        background: format === f.id ? 'rgba(249,115,22,0.1)' : 'rgba(255,255,255,0.03)',
                        border: `1px solid ${format === f.id ? 'rgba(249,115,22,0.5)' : 'rgba(255,255,255,0.1)'}`,
                        borderRadius: '12px', cursor: 'pointer',
                        display: 'flex', alignItems: 'center', gap: '10px',
                        color: format === f.id ? '#F97316' : 'rgba(255,255,255,0.6)',
                        fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 600, fontSize: '14px',
                        transition: 'all 0.15s ease',
                      }}>
                        {f.icon} <div style={{ textAlign: 'left' }}><div>{f.label}</div><div style={{ fontSize: '11px', fontWeight: 400, opacity: 0.7 }}>{f.desc}</div></div>
                      </button>
                    ))}
                  </div>
                </div>
                <button
                  onClick={() => topic.trim().length >= 3 && setStep(2)}
                  disabled={topic.trim().length < 3}
                  style={{
                    width: '100%', padding: '16px',
                    background: topic.trim().length >= 3 ? 'linear-gradient(135deg, #F97316, #ea580c)' : 'rgba(255,255,255,0.05)',
                    border: 'none', borderRadius: '12px', cursor: topic.trim().length >= 3 ? 'pointer' : 'not-allowed',
                    fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: '16px',
                    color: topic.trim().length >= 3 ? 'white' : 'rgba(255,255,255,0.3)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px',
                    transition: 'all 0.2s ease',
                    boxShadow: topic.trim().length >= 3 ? '0 6px 25px rgba(249,115,22,0.35)' : 'none',
                  }}
                >
                  Choose a Theme <ChevronRight size={18} />
                </button>
              </div>
            )}

            {/* STEP 2: Theme */}
            {step === 2 && (
              <div style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '20px', padding: '32px' }}>
                <h2 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 800, fontSize: '22px', color: 'white', margin: '0 0 8px' }}>
                  Pick Your Visual Theme
                </h2>
                <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '14px', color: 'rgba(255,255,255,0.5)', margin: '0 0 20px' }}>
                  16 premium themes curated for business, tech, and enterprise presentations.
                </p>
                {/* Category filter */}
                <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '20px' }}>
                  {['all', 'business', 'premium', 'tech', 'professional', 'creative'].map(cat => (
                    <button key={cat} onClick={() => setCategoryFilter(cat)} style={{
                      padding: '6px 14px', borderRadius: '100px', cursor: 'pointer',
                      background: categoryFilter === cat ? 'rgba(249,115,22,0.15)' : 'rgba(255,255,255,0.04)',
                      border: `1px solid ${categoryFilter === cat ? 'rgba(249,115,22,0.4)' : 'rgba(255,255,255,0.1)'}`,
                      color: categoryFilter === cat ? '#F97316' : 'rgba(255,255,255,0.5)',
                      fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 600, fontSize: '12px',
                      transition: 'all 0.15s ease',
                    }}>
                      {cat === 'all' ? 'All Themes' : cat.charAt(0).toUpperCase() + cat.slice(1)}
                    </button>
                  ))}
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))', gap: '10px', marginBottom: '24px', maxHeight: '380px', overflowY: 'auto', paddingRight: '4px' }}>
                  {filteredThemes.map(theme => (
                    <ThemeCard key={theme.id} theme={theme} selected={themeId === theme.id} onSelect={() => setThemeId(theme.id)} />
                  ))}
                </div>
                <div style={{ display: 'flex', gap: '12px' }}>
                  <button onClick={() => setStep(1)} style={{
                    flex: 1, padding: '14px',
                    background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)',
                    borderRadius: '12px', cursor: 'pointer',
                    fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 600, fontSize: '15px', color: 'rgba(255,255,255,0.6)',
                  }}>← Back</button>
                  <button onClick={() => setStep(3)} style={{
                    flex: 2, padding: '14px',
                    background: 'linear-gradient(135deg, #F97316, #ea580c)',
                    border: 'none', borderRadius: '12px', cursor: 'pointer',
                    fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: '15px', color: 'white',
                    display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px',
                    boxShadow: '0 6px 25px rgba(249,115,22,0.35)',
                  }}>
                    Set Options <ChevronRight size={16} />
                  </button>
                </div>
              </div>
            )}

            {/* STEP 3: Options */}
            {step === 3 && (
              <div style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '20px', padding: '32px' }}>
                <h2 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 800, fontSize: '22px', color: 'white', margin: '0 0 8px' }}>
                  Final Options
                </h2>
                <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '14px', color: 'rgba(255,255,255,0.5)', margin: '0 0 24px' }}>
                  Choose your export format and confirm your selections.
                </p>
                {/* Summary */}
                <div style={{ background: 'rgba(249,115,22,0.05)', border: '1px solid rgba(249,115,22,0.15)', borderRadius: '12px', padding: '16px', marginBottom: '24px' }}>
                  <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '12px', fontWeight: 700, color: '#F97316', marginBottom: '10px', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Your Selections</div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                    <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '13px', color: 'rgba(255,255,255,0.7)' }}>
                      <span style={{ color: 'rgba(255,255,255,0.4)' }}>Topic: </span>{topic.slice(0, 80)}{topic.length > 80 ? '...' : ''}
                    </div>
                    <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '13px', color: 'rgba(255,255,255,0.7)' }}>
                      <span style={{ color: 'rgba(255,255,255,0.4)' }}>Format: </span>{format === 'presentation' ? 'Slide Presentation' : 'Document'}
                    </div>
                    <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '13px', color: 'rgba(255,255,255,0.7)' }}>
                      <span style={{ color: 'rgba(255,255,255,0.4)' }}>Theme: </span>{selectedTheme?.name || themeId}
                    </div>
                  </div>
                </div>
                {/* Export format */}
                <div style={{ marginBottom: '24px' }}>
                  <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '13px', fontWeight: 700, color: 'rgba(255,255,255,0.7)', marginBottom: '10px' }}>Export Format</div>
                  <div style={{ display: 'flex', gap: '10px' }}>
                    {EXPORT_FORMATS.map(f => (
                      <button key={f.id} onClick={() => setExportFormat(f.id as 'pptx' | 'pdf')} style={{
                        flex: 1, padding: '12px',
                        background: exportFormat === f.id ? 'rgba(249,115,22,0.1)' : 'rgba(255,255,255,0.03)',
                        border: `1px solid ${exportFormat === f.id ? 'rgba(249,115,22,0.5)' : 'rgba(255,255,255,0.1)'}`,
                        borderRadius: '10px', cursor: 'pointer',
                        fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 600, fontSize: '13px',
                        color: exportFormat === f.id ? '#F97316' : 'rgba(255,255,255,0.6)',
                        display: 'flex', alignItems: 'center', gap: '8px',
                        transition: 'all 0.15s ease',
                      }}>
                        <span style={{ fontSize: '18px' }}>{f.icon}</span> {f.label}
                      </button>
                    ))}
                  </div>
                </div>
                {error && (
                  <div style={{ background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.3)', borderRadius: '10px', padding: '12px 16px', marginBottom: '16px', fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '13px', color: '#EF4444' }}>
                    {error}
                  </div>
                )}
                <div style={{ display: 'flex', gap: '12px' }}>
                  <button onClick={() => setStep(2)} style={{
                    flex: 1, padding: '14px',
                    background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)',
                    borderRadius: '12px', cursor: 'pointer',
                    fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 600, fontSize: '15px', color: 'rgba(255,255,255,0.6)',
                  }}>← Back</button>
                  <button onClick={handleGenerate} disabled={createMutation.isPending} style={{
                    flex: 2, padding: '14px',
                    background: 'linear-gradient(135deg, #F97316, #ea580c)',
                    border: 'none', borderRadius: '12px', cursor: 'pointer',
                    fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: '15px', color: 'white',
                    display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px',
                    boxShadow: '0 6px 25px rgba(249,115,22,0.35)',
                  }}>
                    {createMutation.isPending ? <><Loader2 size={16} className="animate-spin" /> Starting...</> : <><Sparkles size={16} /> Build My Presentation</>}
                  </button>
                </div>
              </div>
            )}

            {/* STEP 4: Generating */}
            {step === 4 && (
              <div style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '20px', padding: '48px 32px', textAlign: 'center' }}>
                <div style={{ position: 'relative', width: '80px', height: '80px', margin: '0 auto 24px' }}>
                  <div style={{
                    position: 'absolute', inset: 0, borderRadius: '50%',
                    border: '3px solid rgba(249,115,22,0.2)',
                    borderTop: '3px solid #F97316',
                    animation: 'spin 1s linear infinite',
                  }} />
                  <div style={{
                    position: 'absolute', inset: '10px', borderRadius: '50%',
                    border: '2px solid rgba(249,115,22,0.1)',
                    borderBottom: '2px solid rgba(249,115,22,0.5)',
                    animation: 'spin 1.5s linear infinite reverse',
                  }} />
                  <Sparkles size={24} color="#F97316" style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)' }} />
                </div>
                <h3 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 800, fontSize: '22px', color: 'white', margin: '0 0 12px' }}>
                  Building Your Presentation
                </h3>
                <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '15px', color: 'rgba(255,255,255,0.5)', margin: '0 0 32px', maxWidth: '400px', marginLeft: 'auto', marginRight: 'auto' }}>
                  Alma AI is generating your slides, selecting layouts, writing content, and choosing images. This takes 30–90 seconds.
                </p>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', maxWidth: '320px', margin: '0 auto' }}>
                  {['Analyzing your topic...', 'Structuring slide flow...', 'Writing content...', 'Applying theme & visuals...', 'Finalizing export...'].map((step, i) => (
                    <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '10px', opacity: 0.6 + i * 0.08 }}>
                      <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#F97316', flexShrink: 0 }} />
                      <span style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '13px', color: 'rgba(255,255,255,0.6)' }}>{step}</span>
                    </div>
                  ))}
                </div>
                <style>{`@keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }`}</style>
              </div>
            )}

            {/* STEP 5: Done */}
            {step === 5 && result && (
              <div style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(34,197,94,0.3)', borderRadius: '20px', padding: '32px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '20px' }}>
                  <div style={{ width: '48px', height: '48px', borderRadius: '50%', background: 'rgba(34,197,94,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <CheckCircle2 size={24} color="#22C55E" />
                  </div>
                  <div>
                    <h3 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 800, fontSize: '20px', color: 'white', margin: 0 }}>
                      Your Presentation Is Ready!
                    </h3>
                    <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '13px', color: 'rgba(255,255,255,0.5)', margin: 0 }}>
                      {selectedTheme?.name} theme · {format === 'presentation' ? 'Slide deck' : 'Document'}
                    </p>
                  </div>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '24px' }}>
                  {result.gammaUrl && (
                    <a href={result.gammaUrl} target="_blank" rel="noopener noreferrer" style={{
                      display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px',
                      background: 'linear-gradient(135deg, #F97316, #ea580c)',
                      color: 'white', textDecoration: 'none',
                      padding: '16px 24px', borderRadius: '12px',
                      fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: '16px',
                      boxShadow: '0 6px 25px rgba(249,115,22,0.35)',
                    }}>
                      <Play size={18} /> View Presentation <ExternalLink size={14} />
                    </a>
                  )}
                  {result.exportUrl && (
                    <a href={result.exportUrl} target="_blank" rel="noopener noreferrer" style={{
                      display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px',
                      background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.15)',
                      color: 'white', textDecoration: 'none',
                      padding: '14px 24px', borderRadius: '12px',
                      fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: '15px',
                    }}>
                      <Download size={16} /> Download .{exportFormat.toUpperCase()}
                    </a>
                  )}
                  {user && !isSaved && (
                    <button onClick={handleSave} disabled={saveMutation.isPending} style={{
                      display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px',
                      background: 'rgba(249,115,22,0.08)', border: '1px solid rgba(249,115,22,0.25)',
                      color: '#F97316', cursor: 'pointer',
                      padding: '12px 24px', borderRadius: '12px',
                      fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 600, fontSize: '14px',
                    }}>
                      <Save size={15} /> {saveMutation.isPending ? 'Saving...' : 'Save to My Library'}
                    </button>
                  )}
                  {isSaved && (
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', padding: '12px', fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '14px', color: '#22C55E' }}>
                      <CheckCircle2 size={15} /> Saved to your library
                    </div>
                  )}
                </div>
                <button onClick={handleReset} style={{
                  width: '100%', padding: '12px',
                  background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.1)',
                  borderRadius: '10px', cursor: 'pointer',
                  fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 600, fontSize: '14px', color: 'rgba(255,255,255,0.5)',
                }}>
                  Build Another Presentation
                </button>
              </div>
            )}
          </div>

          {/* Right: Sidebar */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            {/* My Decks */}
            <div style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '16px', padding: '20px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px' }}>
                <BookOpen size={16} color="#F97316" />
                <h3 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: '15px', color: 'white', margin: 0 }}>My Saved Decks</h3>
              </div>
              <MyDecksPanel userId={user?.id} />
            </div>

            {/* Feature callouts */}
            <div style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '16px', padding: '20px' }}>
              <h3 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: '14px', color: 'rgba(255,255,255,0.7)', margin: '0 0 14px', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                Why This Beats the Rest
              </h3>
              {[
                { icon: <Zap size={14} />, title: 'Faster than Gamma', desc: 'No account needed. Type and go.' },
                { icon: <Palette size={14} />, title: '16 Premium Themes', desc: 'Curated for business, not generic.' },
                { icon: <BarChart3 size={14} />, title: 'PPTX + PDF Export', desc: 'Edit in PowerPoint after download.' },
                { icon: <Users size={14} />, title: 'Built for Sales Teams', desc: 'Pitches, reviews, proposals — fast.' },
              ].map(f => (
                <div key={f.title} style={{ display: 'flex', gap: '10px', marginBottom: '12px' }}>
                  <div style={{ width: '28px', height: '28px', borderRadius: '8px', background: 'rgba(249,115,22,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#F97316', flexShrink: 0 }}>
                    {f.icon}
                  </div>
                  <div>
                    <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: '13px', color: 'white' }}>{f.title}</div>
                    <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '12px', color: 'rgba(255,255,255,0.4)' }}>{f.desc}</div>
                  </div>
                </div>
              ))}
            </div>

            {/* Upgrade CTA */}
            <div style={{
              background: 'linear-gradient(135deg, rgba(249,115,22,0.1), rgba(234,88,12,0.05))',
              border: '1px solid rgba(249,115,22,0.25)',
              borderRadius: '16px', padding: '20px', textAlign: 'center',
            }}>
              <Star size={24} color="#F97316" style={{ margin: '0 auto 10px' }} />
              <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: '14px', color: 'white', marginBottom: '6px' }}>
                Unlimited Decks
              </div>
              <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '12px', color: 'rgba(255,255,255,0.5)', marginBottom: '14px' }}>
                Save, share, and download unlimited presentations with a BBP Pro account.
              </div>
              <a href="/pricing" style={{
                display: 'block', padding: '10px',
                background: 'linear-gradient(135deg, #F97316, #ea580c)',
                color: 'white', textDecoration: 'none',
                borderRadius: '8px',
                fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: '13px',
              }}>
                Upgrade to Pro
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
