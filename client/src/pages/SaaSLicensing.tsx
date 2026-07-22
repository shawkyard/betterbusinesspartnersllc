/**
 * SaaS / Licensing Landing Page
 * Buyer Path 2: Software / SaaS / Platform / Agency Buyer
 * Focused on licensing, white-label systems, API-connected tools, and recurring revenue
 */

import { Link } from 'wouter';
import { ArrowRight, CheckCircle } from 'lucide-react';

const TOOL_EXAMPLES = [
  { icon: '📊', label: 'ROI Calculators', desc: 'Show customers the exact return they can expect from your product or service.' },
  { icon: '🏆', label: 'Loyalty Revenue Tools', desc: 'Help your customers track, optimize, and grow their loyalty program revenue.' },
  { icon: '📈', label: 'Customer Dashboards', desc: 'Give your customers a branded portal to see their data, results, and recommendations.' },
  { icon: '🤖', label: 'AI Sales Assistants', desc: 'Conversational AI that helps your customers sell, answer questions, or qualify leads.' },
  { icon: '🔍', label: 'Competitor Intelligence Tools', desc: 'Automated research tools that monitor markets and surface competitive insights.' },
  { icon: '📏', label: 'Benchmarking Systems', desc: 'Let customers compare their performance against industry standards.' },
  { icon: '💡', label: 'Program Recommendation Engines', desc: 'AI that recommends the right plan, product, or program for each customer.' },
  { icon: '🧠', label: 'AI Research Agents', desc: 'Autonomous agents that gather, analyze, and summarize business intelligence.' },
  { icon: '🖥️', label: 'Custom Portals', desc: 'Branded web portals your customers log into to access their tools and data.' },
  { icon: '🏷️', label: 'White-Label Web Apps', desc: 'Fully branded apps your company owns and offers under your name.' },
  { icon: '🔗', label: 'API-Connected Interfaces', desc: 'Front-end tools that connect to your existing data, CRM, or platform via API.' },
];

const LICENSING_OPTIONS = [
  'Used internally by your team',
  'Sold directly to your customers',
  'Licensed monthly as a recurring revenue product',
  'White-labeled under your brand',
  'Embedded inside your existing platform',
  'Connected to your systems by API',
  'Expanded and upgraded over time as your needs grow',
];

const WHO_THIS_IS_FOR = [
  { icon: '💻', label: 'Software Companies', desc: 'Add AI-powered tools to your product suite without building from scratch.' },
  { icon: '📦', label: 'SaaS Platforms', desc: 'Offer your customers better dashboards, calculators, and intelligence tools.' },
  { icon: '🏢', label: 'Agencies', desc: 'Build white-label tools you can offer to every client on a recurring basis.' },
  { icon: '🎯', label: 'Loyalty Platforms', desc: 'Give your merchants and partners better analytics and recommendation tools.' },
  { icon: '🤝', label: 'Consultants', desc: 'Deliver proprietary tools that differentiate your practice and create stickiness.' },
  { icon: '👥', label: 'Companies With Customer Bases', desc: 'Any business that serves other businesses and wants to offer more value.' },
];

export default function SaaSLicensing() {
  return (
    <div style={{ background: '#080810', minHeight: '100vh' }}>
      <div style={{ paddingTop: '68px' }}>

        {/* ── HERO ─────────────────────────────────────────────────────────────── */}
        <section style={{ padding: '80px 24px 60px', background: 'linear-gradient(180deg, #0d0d1f 0%, #080810 100%)', position: 'relative', overflow: 'hidden' }}>
          <div style={{ position: 'absolute', top: '-80px', right: '10%', width: '500px', height: '400px', background: 'radial-gradient(ellipse, rgba(249,115,22,0.1) 0%, transparent 70%)', pointerEvents: 'none' }} />
          <div style={{ maxWidth: '1100px', margin: '0 auto', position: 'relative' }}>
            {/* Label pill */}
            <div style={{ marginBottom: '20px' }}>
              <span style={{ display: 'inline-block', background: 'rgba(249,115,22,0.12)', border: '1px solid rgba(249,115,22,0.3)', borderRadius: '100px', padding: '5px 16px', fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: '11px', color: '#F97316', letterSpacing: '0.1em', textTransform: 'uppercase' }}>
                For Software Companies, SaaS Platforms, Agencies &amp; Loyalty Programs
              </span>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '60px', alignItems: 'center' }}>
              {/* Left */}
              <div>
                <h1 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 800, fontSize: 'clamp(30px, 4vw, 52px)', lineHeight: 1.1, letterSpacing: '-0.03em', color: 'white', margin: '0 0 20px' }}>
                  Have Customers of Your Own?{' '}
                  <span style={{ background: 'linear-gradient(135deg, #F97316, #fb923c)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
                    We Can Build Tools You Can Offer Them Monthly.
                  </span>
                </h1>
                <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '17px', color: 'rgba(255,255,255,0.7)', lineHeight: 1.75, margin: '0 0 32px', maxWidth: '480px' }}>
                  We build custom web apps, calculators, dashboards, AI agents, and licensing-ready revenue systems — all powered by Alma AI, our core intelligence platform. Built for software companies, agencies, loyalty platforms, consultants, and companies with customer bases they want to serve better.
                </p>
                <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
                  <Link href="/ai-consulting">
                    <button style={{ padding: '14px 28px', borderRadius: '10px', background: 'linear-gradient(135deg, #F97316, #ea580c)', border: 'none', cursor: 'pointer', fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: '15px', color: 'white', boxShadow: '0 6px 20px rgba(249,115,22,0.4)', display: 'flex', alignItems: 'center', gap: '8px' }}>
                      Talk to Us About Licensing <ArrowRight size={16} />
                    </button>
                  </Link>
                  <Link href="/alma-ai-tech">
                    <button style={{ padding: '14px 24px', borderRadius: '10px', background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.15)', cursor: 'pointer', fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 600, fontSize: '15px', color: 'white' }}>
                      See the Technology
                    </button>
                  </Link>
                </div>
                <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap', marginTop: '24px' }}>
                  {['White-label ready', 'API-connectable', 'Monthly recurring revenue'].map(t => (
                    <span key={t} style={{ display: 'flex', alignItems: 'center', gap: '6px', fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '12px', color: 'rgba(255,255,255,0.55)' }}>
                      <CheckCircle size={13} color="#22C55E" /> {t}
                    </span>
                  ))}
                </div>
              </div>
              {/* Right: who this is for */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                {WHO_THIS_IS_FOR.map(item => (
                  <div key={item.label} style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '12px', padding: '18px' }}>
                    <div style={{ fontSize: '22px', marginBottom: '8px' }}>{item.icon}</div>
                    <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: '13px', color: 'white', marginBottom: '4px' }}>{item.label}</div>
                    <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '12px', color: 'rgba(255,255,255,0.5)', lineHeight: 1.5 }}>{item.desc}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ── PAIN SECTION ─────────────────────────────────────────────────────── */}
        <section style={{ padding: '72px 24px', background: '#0d0d1f' }}>
          <div style={{ maxWidth: '900px', margin: '0 auto', textAlign: 'center' }}>
            <h2 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 800, fontSize: 'clamp(24px, 3vw, 38px)', color: 'white', margin: '0 0 20px', letterSpacing: '-0.02em' }}>
              Your Customers Need Better Tools, but Building Them{' '}
              <span style={{ color: '#F97316' }}>Internally Takes Time</span>
            </h2>
            <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '17px', color: 'rgba(255,255,255,0.65)', lineHeight: 1.8, maxWidth: '720px', margin: '0 auto 40px' }}>
              Many platforms and agencies know their customers need better insights, calculators, dashboards, AI assistants, and decision tools — but building those systems from scratch can be expensive, slow, and risky. We help you move faster.
            </p>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '18px', textAlign: 'left' }}>
              {[
                { icon: '⏱️', label: 'Time to Build', desc: 'Internal builds can take 6–18 months. We can deliver in weeks.' },
                { icon: '💰', label: 'Cost to Build', desc: 'Full engineering teams are expensive. We offer a faster, more focused path.' },
                { icon: '⚠️', label: 'Risk of Building Wrong', desc: 'We have already built these tool types. You get proven patterns, not experiments.' },
              ].map(item => (
                <div key={item.label} style={{ background: 'rgba(249,115,22,0.06)', border: '1px solid rgba(249,115,22,0.15)', borderRadius: '14px', padding: '22px' }}>
                  <div style={{ fontSize: '26px', marginBottom: '10px' }}>{item.icon}</div>
                  <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: '14px', color: 'white', marginBottom: '6px' }}>{item.label}</div>
                  <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '13px', color: 'rgba(255,255,255,0.6)', lineHeight: 1.6 }}>{item.desc}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── OFFER SECTION ────────────────────────────────────────────────────── */}
        <section style={{ padding: '72px 24px', background: '#080810' }}>
          <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
            <div style={{ textAlign: 'center', marginBottom: '52px' }}>
              <h2 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 800, fontSize: 'clamp(24px, 3vw, 38px)', color: 'white', margin: '0 0 16px', letterSpacing: '-0.02em' }}>
                We Build Revenue Tools Your Customers Can{' '}
                <span style={{ color: '#F97316' }}>Actually Use</span>
              </h2>
              <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '16px', color: 'rgba(255,255,255,0.6)', lineHeight: 1.7, maxWidth: '600px', margin: '0 auto' }}>
                Every tool we build is designed to be useful, usable, and licensable — something your customers will log into every week.
              </p>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '18px' }}>
              {TOOL_EXAMPLES.map(item => (
                <div key={item.label} style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '14px', padding: '24px' }}>
                  <div style={{ fontSize: '28px', marginBottom: '12px' }}>{item.icon}</div>
                  <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: '15px', color: 'white', marginBottom: '8px' }}>{item.label}</div>
                  <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '13px', color: 'rgba(255,255,255,0.55)', lineHeight: 1.65 }}>{item.desc}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── LICENSING SECTION ────────────────────────────────────────────────── */}
        <section style={{ padding: '72px 24px', background: '#0d0d1f' }}>
          <div style={{ maxWidth: '900px', margin: '0 auto' }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '60px', alignItems: 'center' }}>
              {/* Left */}
              <div>
                <h2 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 800, fontSize: 'clamp(22px, 2.8vw, 34px)', color: 'white', margin: '0 0 16px', letterSpacing: '-0.02em' }}>
                  Built for Monthly Licensing, White Label, or API Integration
                </h2>
                <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '15px', color: 'rgba(255,255,255,0.6)', lineHeight: 1.75, margin: '0 0 28px' }}>
                  Every tool we build can be deployed in multiple ways. You choose how it fits into your business model.
                </p>
                <Link href="/ai-consulting">
                  <button style={{ padding: '13px 26px', borderRadius: '10px', background: 'linear-gradient(135deg, #F97316, #ea580c)', border: 'none', cursor: 'pointer', fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: '15px', color: 'white', boxShadow: '0 6px 20px rgba(249,115,22,0.4)', display: 'flex', alignItems: 'center', gap: '8px' }}>
                    Talk to Us About Licensing <ArrowRight size={15} />
                  </button>
                </Link>
              </div>
              {/* Right: licensing options */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {LICENSING_OPTIONS.map((opt, i) => (
                  <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '12px', background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '10px', padding: '14px 18px' }}>
                    <CheckCircle size={16} color="#F97316" style={{ flexShrink: 0 }} />
                    <span style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '14px', color: 'rgba(255,255,255,0.8)' }}>{opt}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ── FINAL CTA ────────────────────────────────────────────────────────── */}
        <section style={{ padding: '80px 24px', background: 'linear-gradient(135deg, #0d0d1f 0%, #111827 100%)', textAlign: 'center' }}>
          <div style={{ maxWidth: '700px', margin: '0 auto' }}>
            <h2 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 800, fontSize: 'clamp(26px, 3.5vw, 42px)', color: 'white', margin: '0 0 16px', letterSpacing: '-0.02em' }}>
              Ready to Build Tools Your Customers Will Pay For Monthly?
            </h2>
            <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '16px', color: 'rgba(255,255,255,0.65)', lineHeight: 1.75, margin: '0 0 36px' }}>
              Let us show you what we can build, how fast we can build it, and how it fits into your licensing or white-label model. No obligation.
            </p>
            <div style={{ display: 'flex', gap: '14px', justifyContent: 'center', flexWrap: 'wrap' }}>
              <Link href="/ai-consulting">
                <button style={{ padding: '15px 34px', borderRadius: '10px', background: 'linear-gradient(135deg, #F97316, #ea580c)', border: 'none', cursor: 'pointer', fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: '16px', color: 'white', boxShadow: '0 6px 24px rgba(249,115,22,0.45)', display: 'flex', alignItems: 'center', gap: '8px' }}>
                  Talk to Us About Licensing <ArrowRight size={16} />
                </button>
              </Link>
              <Link href="/alma-ai-tech">
                <button style={{ padding: '15px 28px', borderRadius: '10px', background: 'rgba(255,255,255,0.07)', border: '1px solid rgba(255,255,255,0.2)', cursor: 'pointer', fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 600, fontSize: '16px', color: 'white' }}>
                  See the Technology
                </button>
              </Link>
            </div>
          </div>
        </section>

      </div>
    </div>
  );
}
