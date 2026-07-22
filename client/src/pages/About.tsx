/**
 * About — betterbusinesspartnersllc.com
 * Alma's authentic founder story — from credit bureau CDs to AI Growth Lab
 * "Better Business Partners Round Two" — same mission, new tools
 */
import { Link } from "wouter";
import { ArrowRight, Heart, Target, Shield, Clock, Zap, Globe, Phone, Mail, Quote } from "lucide-react";
const VALUES = [
  { icon: Heart, color: "#EC4899", title: "We Actually Care", desc: "We are not a faceless agency. We pick up the phone, answer texts, and genuinely want your business to grow. Alma will tell you directly — they have never once thought about how much money they can make. They only think about how much money they can make for you." },
  { icon: Target, color: "#F97316", title: "Growth Over Features", desc: "Alma learned this in 1993: don't sell systems based on functionality. Sell them based on how crazy they can grow. That philosophy hasn't changed — it just got a lot more powerful with AI." },
  { icon: Shield, color: "#2563EB", title: "You Own Everything", desc: "Your domain, your code, your content. Always. We never hold your business hostage. If something goes wrong, we will take a financial bath before we let a customer down." },
  { icon: Clock, color: "#16A34A", title: "Fast & Reliable", desc: "Most sites go live in 48 hours. When something breaks, we fix it fast because your business depends on it. We run healthy margins specifically so we can absorb problems and still take care of you." },
  { icon: Zap, color: "#7C3AED", title: "AI-First Thinking", desc: "We have invested hundreds of hours learning the latest AI tools so you do not have to. AI is the new CD-ROM — the tool that opens the marketing gate for every business willing to use it." },
  { icon: Globe, color: "#D97706", title: "Small Business Focused", desc: "We built this agency specifically for small and medium businesses. Fair pricing, clear explanations, no overselling. If you don't grow, we don't deserve to get paid." },
];

const STATS = [
  { value: "33+", label: "Years Helping Entrepreneurs" },
  { value: "1,200+", label: "Businesses Served" },
  { value: "100%", label: "Client Code Ownership" },
  { value: "24/7", label: "AI Systems Running" },
];


// Alma's credentials
const ALMA_CREDENTIALS = [
  "Air Force Veteran — 6 Years of Service",
  "Master's Degree Graduate",
  "Medical School — Surgical Career",
  "Real Estate Investor — Multi-Family & Single-Family",
  "CEO & Co-Founder, Better Business Partners LLC",
  "Wife, Mother of Two, and Dog Mom to Pebbles",
];

const ALMA_PHOTO = "/manus-storage/alma-ceo-photo_fdeb572e.png";

export default function About() {
  return (
    <div style={{ background: '#080810', minHeight: '100vh' }}>
      {/* HERO */}
      <section style={{ padding: '80px 24px 60px', position: 'relative', overflow: 'hidden' }}>
        <div style={{
          position: 'absolute', top: 0, left: '50%', transform: 'translateX(-50%)',
          width: '700px', height: '400px',
          background: 'radial-gradient(ellipse, rgba(249,115,22,0.15) 0%, transparent 70%)',
          pointerEvents: 'none',
        }} />
        <div style={{ maxWidth: '960px', margin: '0 auto', textAlign: 'center', position: 'relative' }}>
          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: '8px',
            background: 'rgba(249,115,22,0.12)', border: '1px solid rgba(249,115,22,0.3)',
            borderRadius: '100px', padding: '6px 16px', marginBottom: '24px',
          }}>
            <Heart size={13} color="#F97316" />
            <span style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: '13px', color: '#F97316' }}>Our Story</span>
          </div>
          <h1 style={{
            fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 900,
            fontSize: 'clamp(32px, 5vw, 56px)', lineHeight: 1.1, letterSpacing: '-0.03em',
            color: 'white', margin: '0 0 20px',
          }}>
            Better Business Partners.<br />
            <span style={{ background: 'linear-gradient(135deg, #F97316, #fb923c)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>Round Two.</span>
          </h1>
          <p style={{
            fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '20px',
            color: 'rgba(255,255,255,0.65)', lineHeight: 1.7, margin: '0 auto 40px', maxWidth: '700px',
          }}>
            The mission hasn't changed in 33 years. Help entrepreneurs grow. Give them the tools. Get out of their way. When they win, everyone wins.
          </p>
        </div>
      </section>

      {/* STATS */}
      <section style={{ padding: '40px 24px', background: 'rgba(255,255,255,0.03)', borderTop: '1px solid rgba(255,255,255,0.07)', borderBottom: '1px solid rgba(255,255,255,0.07)' }}>
        <div style={{ maxWidth: '960px', margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '24px', textAlign: 'center' }}>
          {STATS.map((s, i) => (
            <div key={i}>
              <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 800, fontSize: '36px', color: '#F97316', lineHeight: 1, marginBottom: '6px' }}>{s.value}</div>
              <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '13px', color: 'rgba(255,255,255,0.5)', fontWeight: 500 }}>{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* FOUNDER STORY */}
      <section style={{ padding: '80px 24px' }}>
        <div style={{ maxWidth: '960px', margin: '0 auto' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '60px', alignItems: 'start' }}>
            <div>
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', background: 'rgba(249,115,22,0.1)', border: '1px solid rgba(249,115,22,0.25)', borderRadius: '100px', padding: '5px 14px', marginBottom: '20px' }}>
                <span style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: '12px', color: '#F97316', letterSpacing: '0.05em', textTransform: 'uppercase' }}>The Origin Story</span>
              </div>
              <h2 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 800, fontSize: '28px', color: 'white', lineHeight: 1.2, marginBottom: '20px', letterSpacing: '-0.02em' }}>
                "I saw the whole picture. It just blew my mind."
              </h2>
              <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '15px', color: 'rgba(255,255,255,0.7)', lineHeight: 1.8, marginBottom: '20px' }}>
                It was 1993. Our founder Alma was sitting in a room with Mike — their boss — staring at a computer screen. Mike had just gotten approval from all three major credit repositories (TransUnion, Equifax, Experian) to distribute credit bureau access on CD-ROM. For the first time in history, mortgage brokers could log in and pull credit reports 24/7, from anywhere.
              </p>
              <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '15px', color: 'rgba(255,255,255,0.7)', lineHeight: 1.8, marginBottom: '20px' }}>
                Before that moment, getting a credit report meant faxing, driving to an office, or waiting. It was completely manual. This CD changed everything — and Alma saw it instantly.
              </p>
              <div style={{ background: 'rgba(249,115,22,0.08)', border: '1px solid rgba(249,115,22,0.2)', borderLeft: '3px solid #F97316', borderRadius: '0 12px 12px 0', padding: '20px 24px', marginBottom: '20px' }}>
                <Quote size={20} color="#F97316" style={{ marginBottom: '10px', opacity: 0.7 }} />
                <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '15px', color: 'rgba(255,255,255,0.85)', lineHeight: 1.7, fontStyle: 'italic', margin: 0 }}>
                  "I saw the whole picture. I mean, it just blew my mind. I said, 'You didn't tell me this was available.' And he goes, 'No, this hasn't been available. This takes a very special approval.'"
                </p>
                <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '13px', color: 'rgba(255,255,255,0.4)', margin: '10px 0 0' }}>— Alma, Founder of Better Business Partners</p>
              </div>
              <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '15px', color: 'rgba(255,255,255,0.7)', lineHeight: 1.8 }}>
                Alma didn't just sell the software. They created training courses, set up telemarketing rooms, built fax campaigns, printed pamphlets — 12 or 13 different ways for mortgage brokers to market with this new tool. They were shipping thousands of CDs. And the secret? Alma wasn't selling the system based on features. They were selling it based on how crazy customers could grow.
              </p>
            </div>
            <div>
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', background: 'rgba(139,92,246,0.1)', border: '1px solid rgba(139,92,246,0.25)', borderRadius: '100px', padding: '5px 14px', marginBottom: '20px' }}>
                <span style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: '12px', color: '#8B5CF6', letterSpacing: '0.05em', textTransform: 'uppercase' }}>The Philosophy</span>
              </div>
              <h2 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 800, fontSize: '28px', color: 'white', lineHeight: 1.2, marginBottom: '20px', letterSpacing: '-0.02em' }}>
                "I don't think about how much money I can make. I think about how much money I can make my customers."
              </h2>
              <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '15px', color: 'rgba(255,255,255,0.7)', lineHeight: 1.8, marginBottom: '20px' }}>
                Alma figured this out young. If you can understand your customer's situation and combine your skills with their business to help them grow — you will always be successful. Not because you're chasing money, but because you're creating real value.
              </p>
              <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '15px', color: 'rgba(255,255,255,0.7)', lineHeight: 1.8, marginBottom: '20px' }}>
                When Alma left Mike's company, they didn't leave the industry. They said: "I'm not going to leave this industry. This is too right. This is easy, easy, easy." That same approach — give people the tools, teach them how to use them, help them grow — became Better Business Partners.
              </p>
              <div style={{ background: 'rgba(139,92,246,0.08)', border: '1px solid rgba(139,92,246,0.2)', borderLeft: '3px solid #8B5CF6', borderRadius: '0 12px 12px 0', padding: '20px 24px', marginBottom: '20px' }}>
                <Quote size={20} color="#8B5CF6" style={{ marginBottom: '10px', opacity: 0.7 }} />
                <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '15px', color: 'rgba(255,255,255,0.85)', lineHeight: 1.7, fontStyle: 'italic', margin: 0 }}>
                  "I'm going to give them free tools, let them grow. And you know when they grow? They'll pay us. If they don't grow, we shouldn't get paid. That's it. That's all I'm going to do."
                </p>
                <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '13px', color: 'rgba(255,255,255,0.4)', margin: '10px 0 0' }}>— Alma</p>
              </div>
              <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '15px', color: 'rgba(255,255,255,0.7)', lineHeight: 1.8 }}>
                The CD-ROM was the tool in 1993. AI is the tool today. The mission is exactly the same: give entrepreneurs the unfair advantage they need to compete, grow, and win.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ROUND TWO */}
      <section style={{ padding: '60px 24px', background: 'rgba(255,255,255,0.02)', borderTop: '1px solid rgba(255,255,255,0.07)', borderBottom: '1px solid rgba(255,255,255,0.07)' }}>
        <div style={{ maxWidth: '960px', margin: '0 auto', textAlign: 'center' }}>
          <h2 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 800, fontSize: '36px', color: 'white', marginBottom: '16px', letterSpacing: '-0.02em' }}>
            Better Business Partners — Round Two
          </h2>
          <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '18px', color: 'rgba(255,255,255,0.6)', lineHeight: 1.7, maxWidth: '700px', margin: '0 auto 40px' }}>
            In 1993, Alma opened the marketing gate for mortgage brokers with a CD-ROM. In 2024, they're doing it again — this time with AI, for every entrepreneur who's ready to grow.
          </p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '24px', textAlign: 'left' }}>
            {[
              { year: "1993", tool: "CD-ROM Credit Bureau", result: "Mortgage brokers could pull reports 24/7 for the first time. Thousands of CDs shipped. Crazy growth." },
              { year: "2004", tool: "Web-Based Systems", result: "Took the same philosophy online. Helped hundreds of small businesses compete with enterprise tools." },
              { year: "2024", tool: "AI Growth Lab", result: "Free tools, ICP scanning, automated outreach, AI websites. The same mission. 1,000x the power." },
            ].map((era, i) => (
              <div key={i} style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '16px', padding: '24px' }}>
                <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 800, fontSize: '28px', color: '#F97316', marginBottom: '8px' }}>{era.year}</div>
                <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: '15px', color: 'white', marginBottom: '10px' }}>{era.tool}</div>
                <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '13.5px', color: 'rgba(255,255,255,0.55)', lineHeight: 1.6 }}>{era.result}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* VALUES */}
      <section style={{ padding: '80px 24px' }}>
        <div style={{ maxWidth: '960px', margin: '0 auto' }}>
          <h2 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 800, fontSize: '32px', color: 'white', marginBottom: '16px', textAlign: 'center', letterSpacing: '-0.02em' }}>The Promise</h2>
          <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '17px', color: 'rgba(255,255,255,0.6)', lineHeight: 1.7, textAlign: 'center', maxWidth: '650px', margin: '0 auto 48px' }}>
            This isn't marketing copy. This is how Alma has operated for 33 years.
          </p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '20px' }}>
            {VALUES.map((v, i) => {
              const Icon = v.icon;
              return (
                <div key={i} style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '16px', padding: '24px' }}>
                  <div style={{ width: '44px', height: '44px', background: `${v.color}18`, borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '16px' }}>
                    <Icon size={20} color={v.color} />
                  </div>
                  <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: '16px', color: 'white', marginBottom: '8px' }}>{v.title}</div>
                  <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '13.5px', color: 'rgba(255,255,255,0.55)', lineHeight: 1.7 }}>{v.desc}</div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SCOTT'S DIRECT WORDS */}
      <section style={{ padding: '60px 24px', background: 'rgba(249,115,22,0.05)', borderTop: '1px solid rgba(249,115,22,0.15)', borderBottom: '1px solid rgba(249,115,22,0.15)' }}>
        <div style={{ maxWidth: '800px', margin: '0 auto', textAlign: 'center' }}>
          <Quote size={32} color="#F97316" style={{ marginBottom: '20px', opacity: 0.6 }} />
          <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '22px', color: 'rgba(255,255,255,0.9)', lineHeight: 1.7, fontStyle: 'italic', marginBottom: '24px' }}>
            "I will give up money. We have to make profit to pay everything and keep everything going — obviously. But you need to know that we will take care of you. If there are problems that come up, we're going to be on your side. We're going to do everything we can to fix them. I would rather take a bath financially on deals than let a customer down. That's just the way I operate."
          </p>
          <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: '16px', color: '#F97316' }}>Alma</div>
          <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '13px', color: 'rgba(255,255,255,0.4)', marginTop: '4px' }}>Founder, Better Business Partners LLC</div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ padding: '80px 24px', textAlign: 'center' }}>
        <div style={{ maxWidth: '600px', margin: '0 auto' }}>
          <h2 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 800, fontSize: '36px', color: 'white', marginBottom: '16px', letterSpacing: '-0.02em' }}>
            Let's grow your business.
          </h2>
          <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '17px', color: 'rgba(255,255,255,0.6)', lineHeight: 1.7, marginBottom: '36px' }}>
            Start with a free ICP scan. No credit card, no commitment. Just clarity on who your best customers are and how to reach them.
          </p>
          <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link href="/tools/icp-scanner">
              <button style={{ padding: '14px 28px', borderRadius: '12px', background: 'linear-gradient(135deg, #F97316, #ea580c)', border: 'none', cursor: 'pointer', fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: '16px', color: 'white', display: 'flex', alignItems: 'center', gap: '8px', boxShadow: '0 6px 25px rgba(249,115,22,0.4)' }}>
                Scan My Business Free <ArrowRight size={16} />
              </button>
            </Link>
            <a href="sms:+18016248688" style={{ textDecoration: 'none' }}>
              <button style={{ padding: '14px 28px', borderRadius: '12px', background: 'transparent', border: '1px solid rgba(255,255,255,0.2)', cursor: 'pointer', fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 600, fontSize: '16px', color: 'rgba(255,255,255,0.8)', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Phone size={15} color="#F97316" /> Text Alma: 801-624-8688
              </button>
            </a>
          </div>
          <div style={{ marginTop: '20px' }}>
            <a href="mailto:sales@wastachgroiai.com" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '14px', color: 'rgba(255,255,255,0.4)', textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
              <Mail size={13} /> sales@wastachgroiai.com
            </a>
          </div>
        </div>
      </section>


      {/* ── ALMA: CO-FOUNDER & CEO ─────────────────────────────────────────── */}
      <section style={{ background: 'linear-gradient(135deg, #0d0d1f 0%, #080810 100%)', padding: '80px 24px', borderTop: '1px solid rgba(255,255,255,0.06)' }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '48px' }}>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', background: 'rgba(249,115,22,0.12)', border: '1px solid rgba(249,115,22,0.3)', borderRadius: '100px', padding: '6px 16px', marginBottom: '16px' }}>
              <span style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: '13px', color: '#F97316' }}>Meet the CEO</span>
            </div>
            <h2 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 900, fontSize: 'clamp(28px, 4vw, 48px)', color: 'white', letterSpacing: '-0.025em', margin: '0 0 16px' }}>
              The Woman Behind <span style={{ background: 'linear-gradient(135deg, #F97316, #fb923c)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>Alma AI</span>
            </h2>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.5fr', gap: '60px', alignItems: 'center' }} className="alma-grid">
            {/* Photo */}
            <div style={{ textAlign: 'center' }}>
              <div style={{ position: 'relative', display: 'inline-block' }}>
                <div style={{ width: '320px', height: '380px', borderRadius: '24px', overflow: 'hidden', border: '3px solid rgba(249,115,22,0.4)', boxShadow: '0 0 60px rgba(249,115,22,0.2), 0 20px 60px rgba(0,0,0,0.5)', margin: '0 auto' }}>
                  <img src="/manus-storage/alma-ceo-photo_fdeb572e.png" alt="Alma — CEO & Co-Founder" style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'top' }} />
                </div>
                <div style={{ position: 'absolute', bottom: '-16px', left: '50%', transform: 'translateX(-50%)', background: 'linear-gradient(135deg, #F97316, #ea580c)', borderRadius: '100px', padding: '8px 20px', whiteSpace: 'nowrap', boxShadow: '0 4px 20px rgba(249,115,22,0.5)' }}>
                  <span style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 800, fontSize: '14px', color: 'white' }}>Alma — CEO & Co-Founder</span>
                </div>
              </div>
            </div>
            {/* Bio */}
            <div>
              <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '18px', color: 'rgba(255,255,255,0.85)', lineHeight: 1.75, marginBottom: '28px' }}>
                Alma is not your typical tech CEO. She graduated early from high school, served 6 years in the Air Force, earned her Master's degree, completed medical school, and spent years as a surgeon — all before co-founding Better Business Partners LLC.
              </p>
              <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '16px', color: 'rgba(255,255,255,0.6)', lineHeight: 1.75, marginBottom: '32px' }}>
                Today she leads the AI division, building systems that help businesses grow the same way she has always operated — with discipline, precision, and an unrelenting commitment to results. She also invests in multi-family and single-family real estate, is a devoted wife and mother of two, and is the proud owner of Pebbles, a 2.5 lb Yorkie with a pink bow.
              </p>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                {ALMA_CREDENTIALS.map((cred, i) => (
                  <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '12px', padding: '12px 14px' }}>
                    <span style={{ color: '#F97316', fontWeight: 900, fontSize: '14px', flexShrink: 0 }}>✓</span>
                    <span style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '13px', color: 'rgba(255,255,255,0.75)', lineHeight: 1.5 }}>{cred}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
