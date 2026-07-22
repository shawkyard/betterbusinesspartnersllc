import { useState, useRef } from 'react';
import { trpc } from '@/lib/trpc';
import { useAuth } from '@/_core/hooks/useAuth';
import { getLoginUrl } from '@/const';
import { Streamdown } from 'streamdown';
import { Search, Sparkles, ChevronRight, RotateCcw, Copy, Check } from 'lucide-react';

// ─── Guided Prompt Suggestions ────────────────────────────────────────────────
const PROMPT_CATEGORIES = [
  {
    label: 'Business Strategy',
    icon: '📈',
    prompts: [
      'What are the top 3 ways a small business can increase revenue this quarter?',
      'How do I build a recurring revenue model for a service business?',
      'What should my go-to-market strategy look like for a new AI product?',
    ],
  },
  {
    label: 'Research & Analysis',
    icon: '🔍',
    prompts: [
      'Compare the top 5 CRM platforms for a 10-person sales team',
      'What are the biggest trends in AI for small businesses in 2025?',
      'Analyze the pros and cons of white-labeling vs. building from scratch',
    ],
  },
  {
    label: 'Marketing & Sales',
    icon: '🎯',
    prompts: [
      'Write a cold email subject line that gets opened for a B2B SaaS product',
      'What are the best ways to generate leads without paid advertising?',
      'Create a 30-second elevator pitch for an AI loyalty platform',
    ],
  },
  {
    label: 'Content & Copy',
    icon: '✍️',
    prompts: [
      'Write a landing page headline for a website that converts visitors to leads',
      'Create 5 social media post ideas for a business consulting firm',
      'Write a professional bio for a tech entrepreneur',
    ],
  },
];

// ─── Why Different ────────────────────────────────────────────────────────────
const WHY_POINTS = [
  {
    icon: '⚡',
    title: 'Powered by Alma AI',
    desc: 'Avery AI runs on the Alma AI intelligence layer — a normalization engine that routes your query through OpenAI, Claude, and Gemini, then compares, validates, and synthesizes the best answer from all of them.',
  },
  {
    icon: '🧠',
    title: 'Multi-AI Normalization',
    desc: 'Most search engines give you one answer from one model. Avery runs your question through multiple AI systems simultaneously, normalizes the outputs, and surfaces the strongest, most accurate result.',
  },
  {
    icon: '🏆',
    title: '#1 AI Search for Business',
    desc: "Avery isn't just a chatbot — it's a business intelligence engine. Every result is optimized for real-world business decisions, not just generic answers.",
  },
];

export default function AveryAI() {
  const { isAuthenticated } = useAuth();
  const [query, setQuery] = useState('');
  const [result, setResult] = useState<string | null>(null);
  const [isRunning, setIsRunning] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const resultRef = useRef<HTMLDivElement>(null);

  const runMutation = trpc.avery.run.useMutation();

  const handleSearch = async (promptText?: string) => {
    const finalQuery = promptText ?? query;
    if (!finalQuery.trim()) return;

    if (!isAuthenticated) {
      sessionStorage.setItem('avery_pending_prompt', finalQuery);
      window.location.href = getLoginUrl();
      return;
    }

    if (promptText) setQuery(promptText);
    setIsRunning(true);
    setResult(null);
    setError(null);

    try {
      const data = await runMutation.mutateAsync({
        prompt: finalQuery,
        providers: ['chatgpt'],
        levers: { search: 3, consensus: 2, creativity: 3, accuracy: 4, detail: 3, strategy: 3, technical: 2, visual: 2 },
        outputMode: 'Answer',
        deepSearch: false,
        promptAnswers: {},
      });
      setResult(data.content);
      setTimeout(() => resultRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 100);
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : 'Something went wrong. Please try again.');
    } finally {
      setIsRunning(false);
    }
  };

  const handleCopy = () => {
    if (!result) return;
    navigator.clipboard.writeText(result);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleReset = () => {
    setQuery('');
    setResult(null);
    setError(null);
  };

  return (
    <div style={{ background: '#080810', minHeight: '100vh', fontFamily: '"Plus Jakarta Sans", -apple-system, sans-serif' }}>
      {/* ── HERO ──────────────────────────────────────────────────────────────── */}
      <section style={{ paddingTop: '100px', paddingBottom: '60px', position: 'relative', overflow: 'hidden' }}>
        {/* Background glow */}
        <div style={{
          position: 'absolute', top: 0, left: '50%', transform: 'translateX(-50%)',
          width: '700px', height: '400px',
          background: 'radial-gradient(ellipse, rgba(249,115,22,0.1) 0%, transparent 70%)',
          pointerEvents: 'none',
        }} />

        <div style={{ maxWidth: '760px', margin: '0 auto', padding: '0 24px', textAlign: 'center', position: 'relative' }}>
          {/* Badge */}
          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: '8px',
            background: 'rgba(249,115,22,0.1)', border: '1px solid rgba(249,115,22,0.25)',
            borderRadius: '100px', padding: '6px 16px', marginBottom: '28px',
          }}>
            <Sparkles size={13} color="#F97316" />
            <span style={{ fontSize: '12px', fontWeight: 700, color: '#F97316', letterSpacing: '0.05em' }}>
              POWERED BY ALMA AI · MULTI-MODEL INTELLIGENCE
            </span>
          </div>

          <h1 style={{
            fontWeight: 800, fontSize: 'clamp(36px, 6vw, 64px)', lineHeight: 1.05,
            letterSpacing: '-0.03em', color: 'white', margin: '0 0 16px',
          }}>
            Avery AI
          </h1>
          <p style={{ fontSize: '18px', color: 'rgba(255,255,255,0.55)', lineHeight: 1.7, margin: '0 0 40px', maxWidth: '520px', marginLeft: 'auto', marginRight: 'auto' }}>
            The smarter AI search engine. Ask anything — Avery normalizes answers from multiple AI models and gives you the best result.
          </p>

          {/* ── SEARCH BAR ─────────────────────────────────────────────────── */}
          <div style={{ position: 'relative', maxWidth: '640px', margin: '0 auto' }}>
            <div style={{
              display: 'flex', alignItems: 'center', gap: '12px',
              background: 'rgba(255,255,255,0.06)',
              border: '1.5px solid rgba(249,115,22,0.35)',
              borderRadius: '16px', padding: '14px 18px',
              boxShadow: '0 0 40px rgba(249,115,22,0.08)',
            }}>
              <Search size={20} color="rgba(255,255,255,0.4)" style={{ flexShrink: 0 }} />
              <textarea
                value={query}
                onChange={e => setQuery(e.target.value)}
                onKeyDown={e => {
                  if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault();
                    handleSearch();
                  }
                }}
                placeholder="Ask Avery anything — business, strategy, research, content..."
                rows={2}
                style={{
                  flex: 1, background: 'transparent', border: 'none', outline: 'none',
                  color: 'white', fontSize: '16px', resize: 'none',
                  fontFamily: '"Plus Jakarta Sans", -apple-system, sans-serif',
                  lineHeight: 1.5,
                }}
              />
              <button
                onClick={() => handleSearch()}
                disabled={isRunning || !query.trim()}
                style={{
                  background: isRunning || !query.trim() ? 'rgba(249,115,22,0.4)' : 'linear-gradient(135deg, #F97316, #ea580c)',
                  border: 'none', borderRadius: '10px', padding: '10px 20px',
                  color: 'white', fontWeight: 700, fontSize: '14px', cursor: isRunning || !query.trim() ? 'not-allowed' : 'pointer',
                  display: 'flex', alignItems: 'center', gap: '6px', flexShrink: 0,
                  transition: 'all 0.2s ease',
                }}
              >
                {isRunning ? (
                  <>
                    <div style={{ width: '14px', height: '14px', border: '2px solid rgba(255,255,255,0.4)', borderTopColor: 'white', borderRadius: '50%', animation: 'spin 0.8s linear infinite' }} />
                    Thinking...
                  </>
                ) : (
                  <>Ask Avery <ChevronRight size={14} /></>
                )}
              </button>
            </div>
            <p style={{ fontSize: '12px', color: 'rgba(255,255,255,0.3)', marginTop: '10px' }}>
              Press Enter to search · Shift+Enter for new line
            </p>
          </div>
        </div>
      </section>

      {/* ── RESULT ────────────────────────────────────────────────────────────── */}
      {(result || error) && (
        <section ref={resultRef} style={{ maxWidth: '760px', margin: '0 auto', padding: '0 24px 60px' }}>
          {error ? (
            <div style={{
              background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.3)',
              borderRadius: '16px', padding: '20px 24px', color: '#fca5a5',
              fontSize: '15px', display: 'flex', alignItems: 'center', justifyContent: 'space-between',
            }}>
              <span>{error}</span>
              <button onClick={handleReset} style={{ background: 'none', border: 'none', color: '#fca5a5', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '6px', fontSize: '13px' }}>
                <RotateCcw size={14} /> Try again
              </button>
            </div>
          ) : (
            <div style={{
              background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(249,115,22,0.2)',
              borderRadius: '20px', overflow: 'hidden',
            }}>
              {/* Result header */}
              <div style={{
                display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                padding: '16px 24px', borderBottom: '1px solid rgba(255,255,255,0.06)',
                background: 'rgba(249,115,22,0.05)',
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <Sparkles size={15} color="#F97316" />
                  <span style={{ fontSize: '13px', fontWeight: 700, color: '#F97316', letterSpacing: '0.04em' }}>AVERY AI RESULT</span>
                </div>
                <div style={{ display: 'flex', gap: '8px' }}>
                  <button
                    onClick={handleCopy}
                    style={{
                      background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)',
                      borderRadius: '8px', padding: '6px 12px', color: 'rgba(255,255,255,0.7)',
                      cursor: 'pointer', fontSize: '12px', fontWeight: 600,
                      display: 'flex', alignItems: 'center', gap: '5px',
                    }}
                  >
                    {copied ? <><Check size={12} /> Copied</> : <><Copy size={12} /> Copy</>}
                  </button>
                  <button
                    onClick={handleReset}
                    style={{
                      background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)',
                      borderRadius: '8px', padding: '6px 12px', color: 'rgba(255,255,255,0.7)',
                      cursor: 'pointer', fontSize: '12px', fontWeight: 600,
                      display: 'flex', alignItems: 'center', gap: '5px',
                    }}
                  >
                    <RotateCcw size={12} /> New Search
                  </button>
                </div>
              </div>
              {/* Result content */}
              <div style={{ padding: '28px 32px', color: 'rgba(255,255,255,0.88)', lineHeight: 1.8, fontSize: '15px' }}>
                <Streamdown>{result!}</Streamdown>
              </div>
            </div>
          )}
        </section>
      )}

      {/* ── GUIDED PROMPTS ────────────────────────────────────────────────────── */}
      {!result && !isRunning && (
        <section style={{ maxWidth: '900px', margin: '0 auto', padding: '0 24px 80px' }}>
          <div style={{ textAlign: 'center', marginBottom: '36px' }}>
            <p style={{ fontSize: '13px', fontWeight: 700, color: '#F97316', letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: '8px' }}>
              NOT SURE WHAT TO ASK?
            </p>
            <p style={{ fontSize: '16px', color: 'rgba(255,255,255,0.5)', margin: 0 }}>
              Pick a prompt below to get started — or type your own above.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(380px, 1fr))', gap: '20px' }}>
            {PROMPT_CATEGORIES.map(cat => (
              <div key={cat.label} style={{
                background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)',
                borderRadius: '16px', padding: '20px 22px',
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '14px' }}>
                  <span style={{ fontSize: '20px' }}>{cat.icon}</span>
                  <span style={{ fontSize: '13px', fontWeight: 700, color: 'rgba(255,255,255,0.7)', letterSpacing: '0.04em', textTransform: 'uppercase' }}>{cat.label}</span>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  {cat.prompts.map(p => (
                    <button
                      key={p}
                      type="button"
                      disabled={isRunning}
                      onClick={() => handleSearch(p)}
                      style={{
                        background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)',
                        borderRadius: '10px', padding: '10px 14px', textAlign: 'left',
                        color: 'rgba(255,255,255,0.75)', fontSize: '13.5px', lineHeight: 1.5,
                        cursor: isRunning ? 'not-allowed' : 'pointer',
                        opacity: isRunning ? 0.5 : 1,
                        transition: 'all 0.15s ease',
                        fontFamily: '"Plus Jakarta Sans", -apple-system, sans-serif',
                      }}
                      onMouseEnter={e => {
                        (e.currentTarget as HTMLButtonElement).style.background = 'rgba(249,115,22,0.1)';
                        (e.currentTarget as HTMLButtonElement).style.borderColor = 'rgba(249,115,22,0.3)';
                        (e.currentTarget as HTMLButtonElement).style.color = 'white';
                      }}
                      onMouseLeave={e => {
                        (e.currentTarget as HTMLButtonElement).style.background = 'rgba(255,255,255,0.04)';
                        (e.currentTarget as HTMLButtonElement).style.borderColor = 'rgba(255,255,255,0.08)';
                        (e.currentTarget as HTMLButtonElement).style.color = 'rgba(255,255,255,0.75)';
                      }}
                    >
                      {p}
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* ── WHY AVERY IS DIFFERENT ────────────────────────────────────────────── */}
      <section style={{ background: 'rgba(255,255,255,0.02)', borderTop: '1px solid rgba(255,255,255,0.06)', padding: '80px 24px' }}>
        <div style={{ maxWidth: '900px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '48px' }}>
            <p style={{ fontSize: '12px', fontWeight: 700, color: '#F97316', letterSpacing: '0.14em', textTransform: 'uppercase', marginBottom: '12px' }}>
              WHY AVERY IS DIFFERENT
            </p>
            <h2 style={{ fontWeight: 800, fontSize: 'clamp(28px, 4vw, 42px)', color: 'white', margin: '0 0 16px', letterSpacing: '-0.025em' }}>
              Not just another AI chatbot.
            </h2>
            <p style={{ fontSize: '17px', color: 'rgba(255,255,255,0.5)', maxWidth: '540px', margin: '0 auto', lineHeight: 1.7 }}>
              Avery AI is built on a normalization layer that most AI tools don't have. Here's why that matters.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '24px' }}>
            {WHY_POINTS.map(pt => (
              <div key={pt.title} style={{
                background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)',
                borderRadius: '20px', padding: '28px 24px',
              }}>
                <div style={{ fontSize: '32px', marginBottom: '16px' }}>{pt.icon}</div>
                <h3 style={{ fontWeight: 700, fontSize: '17px', color: 'white', margin: '0 0 10px' }}>{pt.title}</h3>
                <p style={{ fontSize: '14px', color: 'rgba(255,255,255,0.5)', lineHeight: 1.7, margin: 0 }}>{pt.desc}</p>
              </div>
            ))}
          </div>

          {/* The normalization callout */}
          <div style={{
            marginTop: '40px',
            background: 'linear-gradient(135deg, rgba(249,115,22,0.08), rgba(249,115,22,0.04))',
            border: '1px solid rgba(249,115,22,0.2)',
            borderRadius: '20px', padding: '32px 36px',
            display: 'flex', alignItems: 'center', gap: '24px', flexWrap: 'wrap',
          }}>
            <div style={{ flex: 1, minWidth: '240px' }}>
              <div style={{ fontSize: '12px', fontWeight: 700, color: '#F97316', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '10px' }}>THE ALMA AI LAYER</div>
              <p style={{ fontSize: '16px', color: 'rgba(255,255,255,0.8)', lineHeight: 1.7, margin: 0 }}>
                We couldn't get consistent, trustworthy answers from a single AI model. So we built a normalization layer — Alma AI Core — that routes every query through multiple models, compares the outputs, validates the data, and synthesizes the strongest answer. That's what makes Avery the <strong style={{ color: 'white' }}>#1 AI search engine for business</strong> on the internet.
              </p>
            </div>
            <div style={{ textAlign: 'center', flexShrink: 0 }}>
              <div style={{ fontSize: '48px', fontWeight: 800, color: '#F97316', lineHeight: 1 }}>x⁶y</div>
              <div style={{ fontSize: '11px', color: 'rgba(255,255,255,0.4)', marginTop: '6px', letterSpacing: '0.06em' }}>MULTI-MODEL POWER</div>
            </div>
          </div>
        </div>
      </section>

      {/* ── BOTTOM CTA ────────────────────────────────────────────────────────── */}
      <section style={{ padding: '80px 24px', textAlign: 'center' }}>
        <div style={{ maxWidth: '560px', margin: '0 auto' }}>
          <h2 style={{ fontWeight: 800, fontSize: 'clamp(28px, 4vw, 40px)', color: 'white', margin: '0 0 16px', letterSpacing: '-0.025em' }}>
            Ready to search smarter?
          </h2>
          <p style={{ fontSize: '16px', color: 'rgba(255,255,255,0.5)', margin: '0 0 32px', lineHeight: 1.7 }}>
            Type your question above, or pick a guided prompt to get started in seconds.
          </p>
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            style={{
              background: 'linear-gradient(135deg, #F97316, #ea580c)',
              border: 'none', borderRadius: '12px', padding: '14px 32px',
              color: 'white', fontWeight: 700, fontSize: '16px', cursor: 'pointer',
              boxShadow: '0 6px 25px rgba(249,115,22,0.4)',
              fontFamily: '"Plus Jakarta Sans", -apple-system, sans-serif',
              display: 'inline-flex', alignItems: 'center', gap: '8px',
            }}
          >
            Ask Avery Now <ChevronRight size={16} />
          </button>
        </div>
      </section>
      <style>{`
        @keyframes spin { to { transform: rotate(360deg); } }
        textarea::placeholder { color: rgba(255,255,255,0.3); }
      `}</style>
    </div>
  );
}
