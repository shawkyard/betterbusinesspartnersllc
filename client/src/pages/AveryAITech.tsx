/**
 * Alma AI Technology Page
 * Buyer Path 3: Technology / Deep-Dive Buyer
 * Explains patent-pending AI middleware, multi-model orchestration, normalization layer,
 * canonical mapping, AI comparison, prompt improvement, model blending, and business intelligence output
 */

import AlmaAIDiagram from '@/components/AlmaAIDiagram';
import { Link } from 'wouter';
import { ArrowRight, CheckCircle } from 'lucide-react';

const WHAT_AVERY_DOES = [
  { icon: '✍️', label: 'Improve the Prompt', desc: 'Before any AI engine receives the request, Avery builds a stronger, more specific prompt based on the business context, goal, and output type.' },
  { icon: '🔀', label: 'Route to Multiple AI Engines', desc: 'Avery sends the improved prompt to multiple AI models simultaneously, gathering independent responses from each.' },
  { icon: '📊', label: 'Compare Model Responses', desc: 'Each response is evaluated against the others — identifying where models agree, where they diverge, and where one is clearly stronger.' },
  { icon: '🔗', label: 'Normalize Outputs', desc: 'All responses are normalized into a shared structure so they can be compared, merged, and evaluated on equal terms.' },
  { icon: '✅', label: 'Identify Agreement and Disagreement', desc: 'Avery flags where models converge on the same answer (high confidence) and where they differ (areas requiring judgment).' },
  { icon: '🧬', label: 'Blend the Strongest Ideas', desc: 'The best elements from each response are combined into a single, stronger output — not just the first answer from one model.' },
  { icon: '🔍', label: 'Preserve Separate Model Views', desc: 'When useful, Avery can surface individual model perspectives side-by-side so users can see the range of thinking.' },
  { icon: '💡', label: 'Create a Clearer Final Recommendation', desc: 'The final output is structured, readable, and actionable — designed for business use, not raw AI output.' },
  { icon: '🏢', label: 'Support Business Applications', desc: 'Avery is built to support research, sales pages, websites, apps, and business tools — not just general Q&A.' },
];

const BUSINESS_VALUE_AREAS = [
  'Website strategy and landing page decisions',
  'Customer audience discovery and targeting',
  'Loyalty program design and optimization',
  'Competitor positioning and market research',
  'Pricing and product strategy',
  'Sales messaging and conversion copy',
  'ROI modeling and financial projections',
  'Customer recommendations and personalization',
];

const ARCHITECTURE_LAYERS = [
  { step: '01', label: 'Input Layer', desc: 'User provides a business goal, question, or task. Avery captures context: industry, audience, output type, and depth required.' },
  { step: '02', label: 'Prompt Engineering Layer', desc: 'Avery rewrites and strengthens the prompt before it reaches any AI engine. Better input produces better output.' },
  { step: '03', label: 'Multi-Model Routing Layer', desc: 'The improved prompt is routed to multiple AI engines simultaneously. Each engine processes independently.' },
  { step: '04', label: 'Normalization Layer', desc: 'All responses are normalized into a canonical structure — same format, same evaluation criteria, same comparison baseline.' },
  { step: '05', label: 'Comparison and Synthesis Layer', desc: 'Avery compares outputs, identifies agreement and disagreement, scores response quality, and blends the strongest elements.' },
  { step: '06', label: 'Business Intelligence Output Layer', desc: 'The final result is formatted as a clear, structured business output — ready for use in a website, report, tool, or recommendation.' },
];

export default function AveryAITech() {
  return (
    <div style={{ background: '#080810', minHeight: '100vh' }}>
      <div style={{ paddingTop: '68px' }}>

        {/* ── HERO ─────────────────────────────────────────────────────────────── */}
        <section style={{ padding: '80px 24px 60px', background: 'linear-gradient(180deg, #0d0d1f 0%, #080810 100%)', position: 'relative', overflow: 'hidden' }}>
          <div style={{ position: 'absolute', top: '-60px', left: '50%', transform: 'translateX(-50%)', width: '800px', height: '500px', background: 'radial-gradient(ellipse, rgba(249,115,22,0.1) 0%, transparent 70%)', pointerEvents: 'none' }} />
          <div style={{ maxWidth: '1000px', margin: '0 auto', position: 'relative', textAlign: 'center' }}>
            {/* Label pill */}
            <div style={{ marginBottom: '20px' }}>
              <span style={{ display: 'inline-block', background: 'rgba(249,115,22,0.12)', border: '1px solid rgba(249,115,22,0.3)', borderRadius: '100px', padding: '5px 16px', fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: '11px', color: '#F97316', letterSpacing: '0.1em', textTransform: 'uppercase' }}>
                Patent-Pending AI Middleware Technology
              </span>
            </div>
            <h1 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 800, fontSize: 'clamp(30px, 4.5vw, 58px)', lineHeight: 1.1, letterSpacing: '-0.03em', color: 'white', margin: '0 0 24px' }}>
              More AI Models Do Not Automatically Mean{' '}
              <span style={{ background: 'linear-gradient(135deg, #F97316, #fb923c)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
                Better Answers. Better Orchestration Does.
              </span>
            </h1>
            <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '18px', color: 'rgba(255,255,255,0.7)', lineHeight: 1.75, maxWidth: '720px', margin: '0 auto 36px' }}>
              Avery AI is our AI command layer designed to connect multiple AI engines, normalize their outputs, compare their answers, and help produce clearer, stronger, more useful business results.
            </p>
            <div style={{ display: 'flex', gap: '14px', justifyContent: 'center', flexWrap: 'wrap' }}>
              <Link href="/avery-ai">
                <button style={{ padding: '14px 30px', borderRadius: '10px', background: 'linear-gradient(135deg, #F97316, #ea580c)', border: 'none', cursor: 'pointer', fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: '15px', color: 'white', boxShadow: '0 6px 20px rgba(249,115,22,0.4)', display: 'flex', alignItems: 'center', gap: '8px' }}>
                  See How Avery AI Can Power Your Business System <ArrowRight size={15} />
                </button>
              </Link>
              <Link href="/ai-consulting">
                <button style={{ padding: '14px 24px', borderRadius: '10px', background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.15)', cursor: 'pointer', fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 600, fontSize: '15px', color: 'white' }}>
                  Talk to Our Team
                </button>
              </Link>
            </div>
          </div>
        </section>
        {/* ── ALMA AI ARCHITECTURE DIAGRAM ─────────────────────────────────────── */}
        <section style={{ padding: '80px 24px', background: '#080810' }}>
          <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
            <AlmaAIDiagram />
          </div>
        </section>

        {/* ── PROBLEM SECTION ──────────────────────────────────────────────────── */}
        <section style={{ padding: '72px 24px', background: '#0d0d1f' }}>
          <div style={{ maxWidth: '900px', margin: '0 auto' }}>
            <div style={{ textAlign: 'center', marginBottom: '48px' }}>
              <h2 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 800, fontSize: 'clamp(24px, 3vw, 38px)', color: 'white', margin: '0 0 16px', letterSpacing: '-0.02em' }}>
                The Problem With Using Multiple AI Models{' '}
                <span style={{ color: '#F97316' }}>Directly</span>
              </h2>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px' }}>
              <div style={{ background: 'rgba(239,68,68,0.06)', border: '1px solid rgba(239,68,68,0.15)', borderRadius: '16px', padding: '28px' }}>
                <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '16px', color: 'rgba(255,255,255,0.8)', lineHeight: 1.8, margin: '0 0 16px' }}>
                  If you ask several AI systems the same question, you may get several different answers. That can be useful, but it can also create confusion.
                </p>
                <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '16px', color: 'rgba(255,255,255,0.65)', lineHeight: 1.8, margin: 0 }}>
                  One model may use different assumptions. Another may organize the answer differently. Another may miss context. Another may produce a stronger answer in one area but weaker in another.
                </p>
              </div>
              <div style={{ background: 'rgba(249,115,22,0.06)', border: '1px solid rgba(249,115,22,0.15)', borderRadius: '16px', padding: '28px', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: '15px', color: '#F97316', marginBottom: '16px' }}>Without a middle layer, the user has to figure out what matters.</div>
                {['Different assumptions per model', 'Inconsistent answer structure', 'Missing context in some responses', 'No way to compare quality', 'No synthesis into a final answer', 'User left to sort it out manually'].map((item, i) => (
                  <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '10px' }}>
                    <span style={{ color: '#EF4444', fontSize: '14px' }}>✕</span>
                    <span style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '14px', color: 'rgba(255,255,255,0.7)' }}>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ── WHAT AVERY DOES ──────────────────────────────────────────────────── */}
        <section style={{ padding: '72px 24px', background: '#080810' }}>
          <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
            <div style={{ textAlign: 'center', marginBottom: '52px' }}>
              <h2 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 800, fontSize: 'clamp(24px, 3vw, 38px)', color: 'white', margin: '0 0 16px', letterSpacing: '-0.02em' }}>
                What Avery AI Does{' '}
                <span style={{ color: '#F97316' }}>Differently</span>
              </h2>
              <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '16px', color: 'rgba(255,255,255,0.6)', lineHeight: 1.7, maxWidth: '600px', margin: '0 auto' }}>
                Avery AI operates as a middleware layer between your business request and the AI engines — orchestrating, normalizing, comparing, and synthesizing at every step.
              </p>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '18px' }}>
              {WHAT_AVERY_DOES.map(item => (
                <div key={item.label} style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '14px', padding: '24px', display: 'flex', gap: '16px', alignItems: 'flex-start' }}>
                  <div style={{ fontSize: '24px', flexShrink: 0 }}>{item.icon}</div>
                  <div>
                    <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: '14px', color: 'white', marginBottom: '6px' }}>{item.label}</div>
                    <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '13px', color: 'rgba(255,255,255,0.55)', lineHeight: 1.65 }}>{item.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── ARCHITECTURE SECTION ─────────────────────────────────────────────── */}
        <section style={{ padding: '72px 24px', background: '#0d0d1f' }}>
          <div style={{ maxWidth: '900px', margin: '0 auto' }}>
            <div style={{ textAlign: 'center', marginBottom: '52px' }}>
              <h2 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 800, fontSize: 'clamp(24px, 3vw, 38px)', color: 'white', margin: '0 0 16px', letterSpacing: '-0.02em' }}>
                The Six-Layer Architecture
              </h2>
              <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '16px', color: 'rgba(255,255,255,0.6)', lineHeight: 1.7, maxWidth: '600px', margin: '0 auto' }}>
                Every request processed by Avery AI passes through six structured layers — each designed to improve the quality of the final output.
              </p>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              {ARCHITECTURE_LAYERS.map((layer, i) => (
                <div key={layer.step} style={{ display: 'flex', gap: '20px', alignItems: 'flex-start', background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '14px', padding: '22px 24px' }}>
                  <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 800, fontSize: '22px', color: '#F97316', flexShrink: 0, minWidth: '36px' }}>{layer.step}</div>
                  <div>
                    <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: '15px', color: 'white', marginBottom: '6px' }}>{layer.label}</div>
                    <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '14px', color: 'rgba(255,255,255,0.6)', lineHeight: 1.65 }}>{layer.desc}</div>
                  </div>
                  {i < ARCHITECTURE_LAYERS.length - 1 && (
                    <div style={{ marginLeft: 'auto', color: 'rgba(249,115,22,0.4)', fontSize: '18px', flexShrink: 0 }}>↓</div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── BUSINESS VALUE SECTION ───────────────────────────────────────────── */}
        <section style={{ padding: '72px 24px', background: '#080810' }}>
          <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '60px', alignItems: 'center' }}>
              {/* Left */}
              <div>
                <h2 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 800, fontSize: 'clamp(22px, 2.8vw, 34px)', color: 'white', margin: '0 0 20px', letterSpacing: '-0.02em' }}>
                  Why This Matters{' '}
                  <span style={{ color: '#F97316' }}>for Business</span>
                </h2>
                <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '16px', color: 'rgba(255,255,255,0.7)', lineHeight: 1.8, margin: '0 0 16px' }}>
                  Better answers matter when you are making decisions about website strategy, landing pages, customer audiences, loyalty programs, competitor positioning, pricing, product strategy, sales messaging, ROI modeling, and customer recommendations.
                </p>
                <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '16px', color: 'rgba(255,255,255,0.65)', lineHeight: 1.8, margin: '0 0 32px' }}>
                  Avery AI helps us build stronger systems because it gives us a more disciplined way to gather, compare, and use intelligence. The result is not just a faster answer — it is a more trustworthy one.
                </p>
                <Link href="/avery-ai">
                  <button style={{ padding: '13px 26px', borderRadius: '10px', background: 'linear-gradient(135deg, #F97316, #ea580c)', border: 'none', cursor: 'pointer', fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: '15px', color: 'white', boxShadow: '0 6px 20px rgba(249,115,22,0.4)', display: 'flex', alignItems: 'center', gap: '8px' }}>
                    See How Avery AI Can Power Your Business System <ArrowRight size={15} />
                  </button>
                </Link>
              </div>
              {/* Right: business value areas */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: '13px', color: '#F97316', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: '4px' }}>
                  Business Decisions Avery AI Supports
                </div>
                {BUSINESS_VALUE_AREAS.map((area, i) => (
                  <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '12px', background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '10px', padding: '13px 16px' }}>
                    <CheckCircle size={15} color="#F97316" style={{ flexShrink: 0 }} />
                    <span style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '14px', color: 'rgba(255,255,255,0.8)' }}>{area}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ── PATENT / TRUST SECTION ───────────────────────────────────────────── */}
        <section style={{ padding: '56px 24px', background: '#0d0d1f' }}>
          <div style={{ maxWidth: '800px', margin: '0 auto', textAlign: 'center' }}>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '10px', background: 'rgba(249,115,22,0.1)', border: '1px solid rgba(249,115,22,0.25)', borderRadius: '12px', padding: '16px 24px', marginBottom: '24px' }}>
              <span style={{ fontSize: '22px' }}>🔐</span>
              <span style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: '14px', color: '#F97316' }}>Patent-Pending Technology</span>
            </div>
            <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '15px', color: 'rgba(255,255,255,0.6)', lineHeight: 1.8, maxWidth: '640px', margin: '0 auto' }}>
              The Alma AI middleware architecture — including its normalization layer, canonical mapping system, multi-model orchestration protocol, and business intelligence output structure — is patent-pending intellectual property of Better Business Partners LLC.
            </p>
          </div>
        </section>

        {/* ── FINAL CTA ────────────────────────────────────────────────────────── */}
        <section style={{ padding: '80px 24px', background: 'linear-gradient(135deg, #0d0d1f 0%, #111827 100%)', textAlign: 'center' }}>
          <div style={{ maxWidth: '700px', margin: '0 auto' }}>
            <h2 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 800, fontSize: 'clamp(26px, 3.5vw, 42px)', color: 'white', margin: '0 0 16px', letterSpacing: '-0.02em' }}>
              Ready to Build Smarter Business Systems?
            </h2>
            <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '16px', color: 'rgba(255,255,255,0.65)', lineHeight: 1.75, margin: '0 0 36px' }}>
              Whether you need a smarter website, a licensed AI tool, or a full business intelligence system — Avery AI is the engine behind it.
            </p>
            <div style={{ display: 'flex', gap: '14px', justifyContent: 'center', flexWrap: 'wrap' }}>
              <Link href="/avery-ai">
                <button style={{ padding: '15px 34px', borderRadius: '10px', background: 'linear-gradient(135deg, #F97316, #ea580c)', border: 'none', cursor: 'pointer', fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: '16px', color: 'white', boxShadow: '0 6px 24px rgba(249,115,22,0.45)', display: 'flex', alignItems: 'center', gap: '8px' }}>
                  Launch Avery AI Free <ArrowRight size={16} />
                </button>
              </Link>
              <Link href="/saas-licensing">
                <button style={{ padding: '15px 28px', borderRadius: '10px', background: 'rgba(255,255,255,0.07)', border: '1px solid rgba(255,255,255,0.2)', cursor: 'pointer', fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 600, fontSize: '16px', color: 'white' }}>
                  Licensing Options
                </button>
              </Link>
            </div>
          </div>
        </section>

      </div>
    </div>
  );
}
