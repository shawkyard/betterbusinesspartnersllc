/**
 * /philosophy — Why we build audience pages instead of generic websites.
 *
 * Companion to /history. The homepage now leads with the funnel; visitors who
 * want the "why" get it here. Same dual-CTA structure (free audit + talk first).
 */
import { Link } from 'wouter';
import { useScan } from '@/contexts/ScanContext';
import { ArrowRight, FileText, Target, Layers, Zap, Users } from 'lucide-react';

const FONT = "'Plus Jakarta Sans', sans-serif";
const ORANGE = '#F97316';
const ORANGE_DARK = '#ea580c';
const DARK = '#0a0a14';

const PRINCIPLES: Array<{ icon: typeof Target; title: string; body: string }> = [
  {
    icon: Users,
    title: 'One audience per page. Always.',
    body: "A homepage trying to talk to ten kinds of buyers ends up talking to none of them. Each audience deserves its own page, its own hook, its own ROI math, and its own CTA. We build that fleet, you keep your existing site, and every visitor finally feels spoken to.",
  },
  {
    icon: Target,
    title: 'Specificity beats polish.',
    body: 'A plain page that says "Dallas Homeowners — Stop Overpaying for Plumbing" outperforms a beautiful generic homepage every single time. We optimize for relevance to one audience, not visual flair for everyone.',
  },
  {
    icon: Layers,
    title: 'Bolt-on, not rip-and-replace.',
    body: "We'd rather add 12 audience pages to your existing site than rebuild it. Faster, cheaper, and the lift is measurable. Want a full upgrade? We do that too — but only when the existing site genuinely needs it.",
  },
  {
    icon: Zap,
    title: 'AI compresses the cost. Humans keep the taste.',
    body: 'AI lets us produce audience pages in 48 hours that used to take a month. But every audit, every page, and every product launch still gets reviewed by Alma personally. AI does the typing. Humans do the thinking.',
  },
];

export default function PhilosophyPage() {
  const { openScan } = useScan();

  return (
    <div style={{ background: '#fff', minHeight: '100vh', paddingTop: '64px' }}>
      {/* Hero */}
      <section style={{ background: DARK, color: '#fff', padding: '88px 24px 64px', position: 'relative', overflow: 'hidden' }}>
        <div aria-hidden style={{ position: 'absolute', top: '-180px', left: '-100px', width: '700px', height: '600px', background: 'radial-gradient(ellipse, rgba(249,115,22,0.16) 0%, transparent 70%)', pointerEvents: 'none' }} />
        <div style={{ maxWidth: '1000px', margin: '0 auto', position: 'relative', zIndex: 1 }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', background: 'rgba(249,115,22,0.15)', border: '1px solid rgba(249,115,22,0.4)', borderRadius: '100px', padding: '6px 16px', marginBottom: '20px' }}>
            <span style={{ width: '7px', height: '7px', background: ORANGE, borderRadius: '50%' }} />
            <span style={{ fontFamily: FONT, fontWeight: 800, fontSize: '12px', color: ORANGE, letterSpacing: '0.1em', textTransform: 'uppercase' }}>The Doctrine</span>
          </div>
          <h1 style={{ fontFamily: FONT, fontWeight: 900, fontSize: 'clamp(2rem, 4.5vw, 3.6rem)', lineHeight: 1.08, letterSpacing: '-0.025em', margin: '0 0 18px' }}>
            We don't sell websites. <span style={{ color: ORANGE }}>We sell audience-specific selling.</span>
          </h1>
          <p style={{ fontFamily: FONT, fontSize: '18px', color: 'rgba(255,255,255,0.72)', lineHeight: 1.7, margin: 0, maxWidth: '760px' }}>
            Every business serves more than one type of customer. Every business uses one homepage to try to reach all of them.
            That gap is the single biggest source of wasted ad spend, abandoned trials, and sales cycles that stall. Here's how we close it.
          </p>
        </div>
      </section>

      {/* Principles */}
      <section style={{ padding: '64px 24px 32px', background: '#fff' }}>
        <div style={{ maxWidth: '1120px', margin: '0 auto' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '20px' }}>
            {PRINCIPLES.map((p, i) => {
              const Icon = p.icon;
              return (
                <div key={i} style={{ background: '#f9fafb', border: '1px solid #e5e7eb', borderRadius: '16px', padding: '26px 24px' }}>
                  <div style={{ width: '44px', height: '44px', borderRadius: '12px', background: 'rgba(249,115,22,0.12)', border: '1px solid rgba(249,115,22,0.35)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '16px' }}>
                    <Icon size={20} color={ORANGE} />
                  </div>
                  <h3 style={{ fontFamily: FONT, fontWeight: 900, fontSize: '18px', color: '#0d1b2a', margin: '0 0 8px', letterSpacing: '-0.01em' }}>{p.title}</h3>
                  <p style={{ fontFamily: FONT, fontSize: '14.5px', color: '#4b5563', lineHeight: 1.65, margin: 0 }}>{p.body}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* The math */}
      <section style={{ padding: '32px 24px 80px', background: '#fff' }}>
        <div style={{ maxWidth: '760px', margin: '0 auto', fontFamily: FONT, fontSize: '17px', color: '#1f2937', lineHeight: 1.78 }}>
          <h2 style={{ fontFamily: FONT, fontWeight: 900, fontSize: '28px', color: '#0d1b2a', margin: '0 0 12px', letterSpacing: '-0.02em' }}>The Math, In Plain English</h2>
          <p style={{ marginTop: 0 }}>
            Suppose your business serves 8 distinct buyer types. Your current homepage converts at 1.4% across all of them
            because the messaging is averaged out — relevant to none, generic to all. Even a modest dedicated page typically
            converts that buyer type at <strong>3–6%</strong>, because the page actually answers their specific question, names
            their specific objection, and shows their specific outcome.
          </p>
          <p>
            Multiply that across 8 audiences and the result isn't a 2x improvement — it's a fundamentally different sales
            engine. Same traffic. Same product. Different conversation per buyer. <strong>That's the entire thesis.</strong>
          </p>

          <h2 style={{ fontFamily: FONT, fontWeight: 900, fontSize: '28px', color: '#0d1b2a', margin: '36px 0 12px', letterSpacing: '-0.02em' }}>What we won't do</h2>
          <p style={{ marginTop: 0 }}>
            We won't take on businesses that don't actually serve multiple audiences — there's nothing for us to optimize.
            We won't promise rankings, virality, or magic. We won't lock you into a contract. And we won't run an audit
            without sending you the actual report; the audit IS the value, whether you hire us afterward or not.
          </p>

          {/* CTA */}
          <div style={{ marginTop: '40px', padding: '24px 28px', borderRadius: '16px', background: 'linear-gradient(135deg, rgba(249,115,22,0.08), rgba(251,146,60,0.06))', border: `1px solid ${ORANGE}55`, display: 'flex', flexWrap: 'wrap', gap: '16px', alignItems: 'center', justifyContent: 'space-between' }}>
            <div>
              <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: '17px', color: '#0d1b2a', marginBottom: '4px' }}>Ready to see this applied to your business?</div>
              <div style={{ fontFamily: FONT, fontSize: '14px', color: '#4b5563' }}>Free executive audit + 1–2 sample audience pages, hand-reviewed by Alma.</div>
            </div>
            <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
              <button onClick={() => openScan()} style={{ padding: '12px 22px', borderRadius: '10px', background: `linear-gradient(135deg, ${ORANGE}, ${ORANGE_DARK})`, border: 'none', cursor: 'pointer', fontFamily: FONT, fontWeight: 800, fontSize: '14px', color: '#fff', boxShadow: '0 6px 22px rgba(249,115,22,0.4)', display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                <FileText size={15} /> Get My Free Audit
              </button>
              <Link href="/history" style={{ padding: '12px 22px', borderRadius: '10px', background: '#fff', border: '1px solid #d1d5db', color: '#0d1b2a', textDecoration: 'none', fontFamily: FONT, fontWeight: 700, fontSize: '14px', display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                Read Our History <ArrowRight size={14} />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
