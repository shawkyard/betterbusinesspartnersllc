import { Link } from 'wouter';
import { useScan } from '@/contexts/ScanContext';
import { ArrowLeft, Quote } from 'lucide-react';
export default function FoundersMessage() {
  const { openScan } = useScan();
  return (
    <div style={{ background: '#ffffff', minHeight: '100vh' }}>
      {/* ── HERO BANNER ─────────────────────────────────────────────────────── */}
      <div style={{
        background: 'linear-gradient(135deg, #080810 0%, #0d0d1f 60%, #111128 100%)',
        paddingTop: '100px',
        paddingBottom: '72px',
        paddingLeft: '24px',
        paddingRight: '24px',
        textAlign: 'center',
        position: 'relative',
        overflow: 'hidden',
      }}>
        {/* Background glow */}
        <div style={{
          position: 'absolute', top: '-60px', left: '50%', transform: 'translateX(-50%)',
          width: '700px', height: '400px',
          background: 'radial-gradient(ellipse, rgba(249,115,22,0.1) 0%, transparent 70%)',
          pointerEvents: 'none',
        }} />

        {/* Back link */}
        <div style={{ maxWidth: '860px', margin: '0 auto', textAlign: 'left', marginBottom: '32px' }}>
          <Link href="/">
            <span style={{
              display: 'inline-flex', alignItems: 'center', gap: '6px',
              color: 'rgba(255,255,255,0.55)',
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              fontSize: '14px',
              fontWeight: 500,
              cursor: 'pointer',
              textDecoration: 'none',
              transition: 'color 0.2s',
            }}
              onMouseEnter={e => (e.currentTarget.style.color = '#F97316')}
              onMouseLeave={e => (e.currentTarget.style.color = 'rgba(255,255,255,0.55)')}
            >
              <ArrowLeft size={14} /> Back to Home
            </span>
          </Link>
        </div>

        {/* Eyebrow */}
        <div style={{
          display: 'inline-flex', alignItems: 'center', gap: '8px',
          background: 'rgba(249,115,22,0.1)',
          border: '1px solid rgba(249,115,22,0.3)',
          borderRadius: '100px',
          padding: '6px 16px',
          marginBottom: '24px',
        }}>
          <span style={{ width: '7px', height: '7px', background: '#F97316', borderRadius: '50%' }} />
          <span style={{
            fontFamily: "'Plus Jakarta Sans', sans-serif",
            fontWeight: 600, fontSize: '12px',
            color: '#F97316', letterSpacing: '0.08em', textTransform: 'uppercase' as const,
          }}>
            Founder's Philosophy
          </span>
        </div>

        <h1 style={{
          fontFamily: "'Plus Jakarta Sans', sans-serif",
          fontWeight: 800,
          fontSize: 'clamp(28px, 4.5vw, 52px)',
          lineHeight: 1.15,
          letterSpacing: '-0.025em',
          color: 'white',
          margin: '0 auto 20px',
          maxWidth: '780px',
        }}>
          A Website Should Not Just Explain What You Do.{' '}
          <span style={{
            background: 'linear-gradient(135deg, #F97316, #fb923c)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
          }}>
            It Should Help You Sell.
          </span>
        </h1>

        <p style={{
          fontFamily: "'Plus Jakarta Sans', sans-serif",
          fontSize: '17px',
          color: 'rgba(255,255,255,0.6)',
          lineHeight: 1.7,
          maxWidth: '560px',
          margin: '0 auto',
        }}>
          The thinking behind Better Business Partners — and why we build websites differently.
        </p>
      </div>

      {/* ── CONTENT BODY ────────────────────────────────────────────────────── */}
      <div style={{ background: '#fafafa', padding: '80px 24px 100px' }}>
        <div style={{ maxWidth: '780px', margin: '0 auto' }}>

          {/* Opening quote block */}
          <div style={{
            background: 'white',
            border: '1px solid #f0ebe3',
            borderLeft: '4px solid #F97316',
            borderRadius: '12px',
            padding: '32px 36px',
            marginBottom: '52px',
            boxShadow: '0 4px 24px rgba(0,0,0,0.06)',
            position: 'relative',
          }}>
            <Quote size={32} style={{ color: '#F97316', opacity: 0.25, position: 'absolute', top: '20px', right: '24px' }} />
            <p style={{
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              fontSize: '22px',
              fontWeight: 700,
              color: '#0d0d1f',
              lineHeight: 1.45,
              margin: 0,
            }}>
              Better Business Partners was built from a simple belief: a website should not just explain what you do. It should help you sell.
            </p>
          </div>

          {/* Body paragraphs */}
          {[
            `After 33 years in the software, sales, and marketing technology industry, one of the hardest challenges I have seen is helping customers understand the value of something they cannot easily see.`,
            `Software is often intangible. Complex services are often intangible. Even great products can be hard to explain when the buyer has to connect all the dots themselves.`,
            `Years ago, we had phones, fax machines, mailers, CDs, brochures, PowerPoints, email, and websites. Every tool had the same purpose: make the value easier to understand. The better the visual, the easier it was for the customer to see the problem, understand the solution, and believe in the outcome.`,
            `That is the philosophy behind Better Business Partners.`,
          ].map((para, i) => (
            <p key={i} style={{
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              fontSize: '17px',
              color: '#3d3d4e',
              lineHeight: 1.8,
              marginBottom: '24px',
            }}>
              {para}
            </p>
          ))}

          {/* Highlighted statement */}
          <div style={{
            background: 'linear-gradient(135deg, #fff7ed, #fff)',
            border: '1px solid rgba(249,115,22,0.2)',
            borderRadius: '12px',
            padding: '28px 32px',
            margin: '40px 0',
          }}>
            <p style={{
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              fontSize: '19px',
              fontWeight: 700,
              color: '#0d0d1f',
              lineHeight: 1.5,
              margin: 0,
            }}>
              We are not just building websites. We are building{' '}
              <span style={{ color: '#F97316' }}>sales machines</span>{' '}
              that help businesses make their value clear, specific, visual, and believable.
            </p>
          </div>

          {[
            `Most websites are too generic. They talk about the company, the services, and the features, then expect every visitor to figure out how it applies to them. That is not good enough anymore.`,
            `Our approach is different.`,
            `We look at your business, but we also look at your customers. We study who they are, what they care about, what pain they are feeling, what value they need to see, and what would help them make a confident buying decision.`,
            `Then we build websites and sales pages that make that value obvious.`,
          ].map((para, i) => (
            <p key={i} style={{
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              fontSize: '17px',
              color: '#3d3d4e',
              lineHeight: 1.8,
              marginBottom: '24px',
            }}>
              {para}
            </p>
          ))}

          {/* Bullet list */}
          <div style={{
            background: 'white',
            border: '1px solid #e8e4de',
            borderRadius: '14px',
            padding: '32px 36px',
            margin: '40px 0',
            boxShadow: '0 2px 16px rgba(0,0,0,0.05)',
          }}>
            <p style={{
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              fontSize: '13px',
              fontWeight: 700,
              color: '#F97316',
              letterSpacing: '0.08em',
              textTransform: 'uppercase' as const,
              marginBottom: '20px',
              margin: '0 0 20px',
            }}>
              That means:
            </p>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
              {[
                'Showing the before and after',
                'Making intangible value tangible',
                'Speaking directly to each audience',
                'Explaining the pain clearly',
                'Showing the value proposition',
                'Adding proof, ROI, visuals, calculators, forms, chatbots, and clear next steps',
                'Helping each customer understand why your product or service matters to them',
              ].map((item, i) => (
                <li key={i} style={{
                  display: 'flex', alignItems: 'flex-start', gap: '12px',
                  fontFamily: "'Plus Jakarta Sans', sans-serif",
                  fontSize: '16px',
                  color: '#3d3d4e',
                  lineHeight: 1.6,
                  paddingBottom: i < 6 ? '14px' : '0',
                  borderBottom: i < 6 ? '1px solid #f0ebe3' : 'none',
                  marginBottom: i < 6 ? '14px' : '0',
                }}>
                  <span style={{
                    width: '22px', height: '22px', minWidth: '22px',
                    background: 'rgba(249,115,22,0.12)',
                    borderRadius: '50%',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    marginTop: '2px',
                  }}>
                    <span style={{ width: '7px', height: '7px', background: '#F97316', borderRadius: '50%' }} />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {[
            `This thinking came from decades of selling complex solutions. When you are selling something expensive, technical, strategic, or unfamiliar, you cannot rely on the buyer to magically understand the value. You have to help them see it.`,
            `That is why before-and-after visuals matter. Weight loss companies figured this out years ago. People understand transformation when they can see it. The same idea applies to software, services, home improvement, healthcare, finance, real estate, logistics, contractors, and almost any business that needs to explain value clearly.`,
            `Our job is to help our customers win.`,
            `That means we are not interested in building websites that simply sit there. We want to build assets that help generate leads, increase conversion, save time, save money, or create measurable business value.`,
            `Everything we build now, and everything we productize in the future, will come back to the same questions:`,
          ].map((para, i) => (
            <p key={i} style={{
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              fontSize: '17px',
              color: '#3d3d4e',
              lineHeight: 1.8,
              marginBottom: '24px',
            }}>
              {para}
            </p>
          ))}

          {/* Standards grid */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '16px',
            margin: '40px 0',
          }}>
            {[
              { q: 'Does this help the customer make more money?' },
              { q: 'Does this help the customer save money?' },
              { q: 'Does this help the customer save time?' },
              { q: 'Can we measure the result?' },
              { q: 'Can we improve it?' },
            ].map((item, i) => (
              <div key={i} style={{
                background: 'white',
                border: '1px solid #e8e4de',
                borderRadius: '10px',
                padding: '20px 22px',
                display: 'flex', alignItems: 'center', gap: '14px',
                boxShadow: '0 2px 10px rgba(0,0,0,0.04)',
              }}>
                <span style={{
                  width: '32px', height: '32px', minWidth: '32px',
                  background: 'linear-gradient(135deg, #F97316, #ea580c)',
                  borderRadius: '8px',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontFamily: "'Plus Jakarta Sans', sans-serif",
                  fontWeight: 800, fontSize: '14px', color: 'white',
                }}>
                  {i + 1}
                </span>
                <span style={{
                  fontFamily: "'Plus Jakarta Sans', sans-serif",
                  fontSize: '15px',
                  fontWeight: 600,
                  color: '#0d0d1f',
                  lineHeight: 1.4,
                }}>
                  {item.q}
                </span>
              </div>
            ))}
          </div>

          <p style={{
            fontFamily: "'Plus Jakarta Sans', sans-serif",
            fontSize: '15px',
            fontWeight: 700,
            color: '#F97316',
            letterSpacing: '0.04em',
            textTransform: 'uppercase' as const,
            marginBottom: '32px',
          }}>
            Those are our standards.
          </p>

          {[
            `When we launch a website, we care about whether it performs. Is it converting better? Is it explaining the business better? Is it helping attract better-fit customers? Is it making the sales process easier? Is it helping the customer's own customers understand the value faster?`,
            `That is the point.`,
            `We are not in the business of making brochure websites. We are in the business of building websites that help sell honestly, clearly, and effectively.`,
            `And if something is not working the way it should, we do not shrug and walk away. We keep improving it. We revise, test, rethink, and rebuild until the customer feels confident that the website is doing what it was supposed to do.`,
            `That is our commitment.`,
            `Because at the center of this company is a very simple idea:`,
          ].map((para, i) => (
            <p key={i} style={{
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              fontSize: '17px',
              color: '#3d3d4e',
              lineHeight: 1.8,
              marginBottom: '24px',
            }}>
              {para}
            </p>
          ))}

          {/* Closing statement */}
          <div style={{
            background: 'linear-gradient(135deg, #080810, #0d0d1f)',
            borderRadius: '16px',
            padding: '48px 40px',
            textAlign: 'center',
            marginTop: '48px',
            marginBottom: '64px',
            position: 'relative',
            overflow: 'hidden',
          }}>
            <div style={{
              position: 'absolute', inset: 0,
              background: 'radial-gradient(ellipse 60% 80% at 50% 50%, rgba(249,115,22,0.08) 0%, transparent 70%)',
              pointerEvents: 'none',
            }} />
            <p style={{
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              fontSize: 'clamp(20px, 3vw, 28px)',
              fontWeight: 800,
              color: 'white',
              lineHeight: 1.4,
              margin: '0 auto',
              maxWidth: '600px',
              position: 'relative',
            }}>
              We help businesses show their value better, so their customers can{' '}
              <span style={{
                background: 'linear-gradient(135deg, #F97316, #fb923c)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}>
                buy with confidence.
              </span>
            </p>
            <p style={{
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              fontSize: '15px',
              color: 'rgba(255,255,255,0.5)',
              marginTop: '16px',
              marginBottom: 0,
            }}>
              That is what Better Business Partners is here to do.
            </p>
          </div>

          {/* CTA */}
          <div style={{ textAlign: 'center' }}>
            <button onClick={() => openScan()} style={{
                padding: '14px 32px',
                borderRadius: '12px',
                background: 'linear-gradient(135deg, #F97316, #ea580c)',
                border: 'none',
                cursor: 'pointer',
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontWeight: 700,
                fontSize: '16px',
                color: 'white',
                boxShadow: '0 6px 25px rgba(249,115,22,0.4)',
                marginRight: '12px',
              }}>
                Get My Website Scan
              </button>
            <Link href="/">
              <button style={{
                padding: '14px 32px',
                borderRadius: '12px',
                background: 'transparent',
                border: '2px solid rgba(249,115,22,0.4)',
                cursor: 'pointer',
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontWeight: 600,
                fontSize: '16px',
                color: '#F97316',
              }}>
                Back to Home
              </button>
            </Link>
          </div>

        </div>
      </div>
    </div>
  );
}
