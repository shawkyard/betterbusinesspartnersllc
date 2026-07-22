/**
 * /history — Founder story + Better Business Partners origin
 *
 * The homepage is reserved for the sales funnel (10-industry audience showcase
 * + free audit). The biographical / philosophical material that previously
 * lived inline on Home.tsx now lives here so visitors who want to know
 * "who's behind this" have a dedicated page they can read and link to.
 */
import { Link } from 'wouter';
import { useScan } from '@/contexts/ScanContext';
import { ArrowRight, FileText } from 'lucide-react';

const FONT = "'Plus Jakarta Sans', sans-serif";
const ORANGE = '#F97316';
const ORANGE_DARK = '#ea580c';
const DARK = '#0a0a14';

export default function HistoryPage() {
  const { openScan } = useScan();

  return (
    <div style={{ background: '#fff', minHeight: '100vh', paddingTop: '64px' }}>
      {/* Hero */}
      <section style={{ background: DARK, color: '#fff', padding: '88px 24px 64px', position: 'relative', overflow: 'hidden' }}>
        <div aria-hidden style={{ position: 'absolute', top: '-200px', right: '-100px', width: '700px', height: '600px', background: 'radial-gradient(ellipse, rgba(249,115,22,0.16) 0%, transparent 70%)', pointerEvents: 'none' }} />
        <div style={{ maxWidth: '1000px', margin: '0 auto', position: 'relative', zIndex: 1 }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', background: 'rgba(249,115,22,0.15)', border: '1px solid rgba(249,115,22,0.4)', borderRadius: '100px', padding: '6px 16px', marginBottom: '20px' }}>
            <span style={{ width: '7px', height: '7px', background: ORANGE, borderRadius: '50%' }} />
            <span style={{ fontFamily: FONT, fontWeight: 800, fontSize: '12px', color: ORANGE, letterSpacing: '0.1em', textTransform: 'uppercase' }}>The Origin Story</span>
          </div>
          <h1 style={{ fontFamily: FONT, fontWeight: 900, fontSize: 'clamp(2rem, 4.5vw, 3.6rem)', lineHeight: 1.08, letterSpacing: '-0.025em', margin: '0 0 18px' }}>
            From writing software in 1991 to building <span style={{ color: ORANGE }}>AI-powered audience pages</span> in 2026.
          </h1>
          <p style={{ fontFamily: FONT, fontSize: '18px', color: 'rgba(255,255,255,0.72)', lineHeight: 1.7, margin: 0, maxWidth: '760px' }}>
            Better Business Partners didn't start as a website agency. It started in a bedroom in 1991 with a copy of dBASE,
            a customer who needed a credit-reporting application, and a young founder named Alma who thought "I can probably build that."
            Thirty-five years and a dozen companies later, the philosophy hasn't changed: <strong style={{ color: '#fff' }}>build the
            sales engine the operator can't.</strong>
          </p>
        </div>
      </section>

      {/* Body */}
      <section style={{ padding: '64px 24px 80px', background: '#fff' }}>
        <div style={{ maxWidth: '760px', margin: '0 auto', fontFamily: FONT, fontSize: '17px', color: '#1f2937', lineHeight: 1.78 }}>

          <h2 style={{ fontFamily: FONT, fontWeight: 900, fontSize: '28px', color: '#0d1b2a', margin: '0 0 12px', letterSpacing: '-0.02em' }}>1991 — Bourne Software</h2>
          <p style={{ marginTop: 0 }}>
            Alma's first company was a one-person software shop writing custom applications for small lenders and credit
            companies. The work taught Alma something they'd carry for the rest of their career: <strong>the people who build the
            product are almost never the people who can sell it.</strong> Engineers ship. Salespeople close. The two skill sets
            rarely live in the same head, and small businesses suffer because they're stuck doing both.
          </p>

          <h2 style={{ fontFamily: FONT, fontWeight: 900, fontSize: '28px', color: '#0d1b2a', margin: '36px 0 12px', letterSpacing: '-0.02em' }}>2002 — I Credit Vision</h2>
          <p style={{ marginTop: 0 }}>
            In the early 2000s Alma built I Credit Vision, a credit-reporting platform that grew to roughly 7,000 reports
            per month working with mortgage brokers in San Jose. The customer base wasn't won by being the cheapest or
            the best-looking; it was won by <strong>building one outreach approach per audience.</strong> Refi brokers got
            one pitch. New-purchase brokers got a different pitch. Investor buyers got a third. The mechanic was simple:
            different audiences need different conversations.
          </p>

          <h2 style={{ fontFamily: FONT, fontWeight: 900, fontSize: '28px', color: '#0d1b2a', margin: '36px 0 12px', letterSpacing: '-0.02em' }}>The Lesson That Built BBP</h2>
          <p style={{ marginTop: 0 }}>
            Across every business — software, credit reporting, lender services — the same gap kept showing up: the
            owner-operator was wearing the sales hat and bleeding money doing it. The product was good. The team was good.
            The website was generic. <strong>One homepage trying to sell to ten different buyers</strong>, and as a result
            converting almost none of them.
          </p>

          <p>
            Better Business Partners exists to close that gap. We don't replace founders or salespeople; we replace the
            generic homepage with a fleet of dedicated audience pages. Each one talks to one buyer. Each one has its own
            hook, its own proof, its own ROI math, its own CTA. Plug them into the existing website. Or let us build a
            new one with audience pages baked in. Either way, the operator gets back to operating, and the website
            finally pulls its weight.
          </p>

          <h2 style={{ fontFamily: FONT, fontWeight: 900, fontSize: '28px', color: '#0d1b2a', margin: '36px 0 12px', letterSpacing: '-0.02em' }}>2026 — AI Changes the Math</h2>
          <p style={{ marginTop: 0 }}>
            What used to take a month and $20,000 — building a single landing page that converted — now takes us
            48 hours. AI lets us write tighter copy faster, generate audience-specific imagery, and stand up a 12-page
            audience hub for the price most agencies charge for a single page. <strong>That's the whole pitch.</strong>{' '}
            Same thinking as I Credit Vision in 2002. Same thinking as Bourne Software in 1991. Just with the speed and
            scale that 2026 finally allows.
          </p>

          <h2 style={{ fontFamily: FONT, fontWeight: 900, fontSize: '28px', color: '#0d1b2a', margin: '36px 0 12px', letterSpacing: '-0.02em' }}>What Hasn't Changed</h2>
          <p style={{ marginTop: 0 }}>
            Every audit and every project still gets reviewed by Alma personally. We're not running a thousand-client
            agency, and we don't want to. We work with operators who actually want to grow, who answer their phone,
            and who'd rather build a system than chase another ad campaign. If that sounds like you, the next step is
            simple: get the free audit. We'll show you what we'd build, hand-mocked for your exact business, before you
            ever spend a dollar.
          </p>

          {/* Inline CTA */}
          <div style={{ marginTop: '40px', padding: '24px 28px', borderRadius: '16px', background: 'linear-gradient(135deg, rgba(249,115,22,0.08), rgba(251,146,60,0.06))', border: `1px solid ${ORANGE}55`, display: 'flex', flexWrap: 'wrap', gap: '16px', alignItems: 'center', justifyContent: 'space-between' }}>
            <div>
              <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: '17px', color: '#0d1b2a', marginBottom: '4px' }}>Want to see what we'd build for YOUR business?</div>
              <div style={{ fontFamily: FONT, fontSize: '14px', color: '#4b5563' }}>Free executive audit. Hand-reviewed by Alma. 24-hour turnaround. No card required.</div>
            </div>
            <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
              <button onClick={() => openScan()} style={{ padding: '12px 22px', borderRadius: '10px', background: `linear-gradient(135deg, ${ORANGE}, ${ORANGE_DARK})`, border: 'none', cursor: 'pointer', fontFamily: FONT, fontWeight: 800, fontSize: '14px', color: '#fff', boxShadow: '0 6px 22px rgba(249,115,22,0.4)', display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                <FileText size={15} /> Get My Free Audit
              </button>
              <Link href="/philosophy" style={{ padding: '12px 22px', borderRadius: '10px', background: '#fff', border: '1px solid #d1d5db', color: '#0d1b2a', textDecoration: 'none', fontFamily: FONT, fontWeight: 700, fontSize: '14px', display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                Read Our Philosophy <ArrowRight size={14} />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
