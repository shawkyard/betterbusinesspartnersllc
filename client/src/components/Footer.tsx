/* ============================================================
   Footer — BBP Premium
   Dark section backgrounds matching live site: #111827, #0f1a2e
   Orange gradient CTA strip, trust bar, 5-column main footer.
   Font: Plus Jakarta Sans. Accent: #F97316 → #ea580c gradient
   Contact: 801-624-8688 | sales@wastachgroiai.com
   ============================================================ */
import { Link } from "wouter";
import { Phone, Mail, MessageSquare, ArrowRight, CheckCircle, MapPin } from "lucide-react";

const FOOTER_LINKS = {
  "Solutions": [
    { label: "AI Websites", href: "/services/ai-websites", external: false },
    { label: "AI Chatbots", href: "/services/ai-chatbots", external: false },
    { label: "Phone Agents", href: "/services/ai-phone-agents", external: false },
    { label: "Lead Generation", href: "/services/lead-generation", external: false },
    { label: "Business Automation", href: "/services/automation", external: false },
    { label: "Web Apps & Portals", href: "/services/web-apps", external: false },
  ],
  "Industries": [
    { label: "Real Estate", href: "/industries/real-estate", external: false },
    { label: "Healthcare", href: "/industries/healthcare", external: false },
    { label: "Home Services", href: "/industries/home-services", external: false },
    { label: "Law Firms", href: "/industries/legal", external: false },
    { label: "Restaurants", href: "/industries/restaurants", external: false },
    { label: "All Industries", href: "/industries", external: false },
  ],
  "Company": [
    { label: "About Us", href: "/about", external: false },
    { label: "Founder's Message", href: "/founders-message", external: false },
    { label: "Pricing", href: "/pricing", external: false },
    { label: "Blog", href: "/blog", external: false },
    { label: "Get Started ($395/mo)", href: "/start", external: false },
    { label: "Contact", href: "/contact", external: false },
  ],
};

export default function Footer() {
  return (
    <footer>
      {/* Pre-footer CTA strip */}
      <div style={{
        background: 'linear-gradient(135deg, #0f1a2e 0%, #1a0a05 100%)',
        padding: '3rem 2rem',
        borderTop: '1px solid rgba(249,115,22,0.2)',
      }}>
        <div style={{ maxWidth: 1200, margin: '0 auto', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1.5rem' }}>
          <div>
            <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: '11px', letterSpacing: '0.16em', textTransform: 'uppercase', color: '#F97316', marginBottom: '10px' }}>READY TO GROW?</div>
            <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 900, fontSize: 'clamp(1.5rem, 3vw, 2rem)', color: 'white', lineHeight: 1.1, letterSpacing: '-0.025em', margin: 0 }}>
              Stop Losing Customers to<br />
              <span style={{ fontStyle: 'italic', color: '#F97316' }}>Competitors.</span>
            </p>
            <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '1rem', color: 'rgba(255,255,255,0.65)', marginTop: '0.75rem' }}>
              Join 96+ businesses that cut costs, improved leads, and gained visibility — starting on day one.
            </p>
          </div>
          <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
            <Link href="/start">
              <button style={{
                background: 'linear-gradient(135deg, #F97316, #ea580c)',
                color: 'white',
                border: 'none',
                borderRadius: '12px',
                padding: '14px 28px',
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontWeight: 700,
                fontSize: '15px',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                boxShadow: 'rgba(249,115,22,0.42) 0px 4px 18px',
                transition: 'all 0.2s ease',
              }}
              onMouseEnter={e => { (e.currentTarget as HTMLElement).style.transform = 'translateY(-2px)'; (e.currentTarget as HTMLElement).style.boxShadow = 'rgba(249,115,22,0.55) 0px 8px 28px'; }}
              onMouseLeave={e => { (e.currentTarget as HTMLElement).style.transform = 'none'; (e.currentTarget as HTMLElement).style.boxShadow = 'rgba(249,115,22,0.42) 0px 4px 18px'; }}
              >
                Start My Site — $395/mo Today <ArrowRight size={16} />
              </button>
            </Link>
            <Link href="/pricing">
              <button style={{
                background: 'transparent',
                color: 'rgba(255,255,255,0.8)',
                border: '1px solid rgba(255,255,255,0.2)',
                borderRadius: '12px',
                padding: '14px 28px',
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontWeight: 600,
                fontSize: '15px',
                cursor: 'pointer',
                transition: 'all 0.2s ease',
              }}
              onMouseEnter={e => { (e.currentTarget as HTMLElement).style.borderColor = 'rgba(249,115,22,0.5)'; (e.currentTarget as HTMLElement).style.color = 'white'; }}
              onMouseLeave={e => { (e.currentTarget as HTMLElement).style.borderColor = 'rgba(255,255,255,0.2)'; (e.currentTarget as HTMLElement).style.color = 'rgba(255,255,255,0.8)'; }}
              >
                See Pricing
              </button>
            </Link>
          </div>
        </div>
      </div>

      {/* Trust strip */}
      <div style={{ background: '#0f1a2e', padding: '1rem 2rem', borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '2.5rem', flexWrap: 'wrap' }}>
          {['First Draft in Days, Not Months', '$395/mo · $0 Setup Fee', '12-Month Initial Agreement', 'Built for Your Industry'].map(item => (
            <div key={item} style={{ display: 'flex', alignItems: 'center', gap: '6px', fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '13px', fontWeight: 600, color: 'rgba(255,255,255,0.7)' }}>
              <CheckCircle size={14} color="#22C55E" />
              {item}
            </div>
          ))}
        </div>
      </div>

      {/* Main footer */}
      <div style={{ background: '#111827', padding: '4rem 2rem 2rem' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1.4fr 1fr 1fr 1fr 1fr', gap: '2rem', marginBottom: '3rem' }}
            className="grid-cols-1 sm:grid-cols-2 lg:grid-cols-5">

            {/* Brand + Contact column */}
            <div>
              <Link href="/" style={{ display: 'inline-block', marginBottom: '1rem' }}>
                <img
                  src="/manus-storage/bbp-logo-correct_983b29a2.png"
                  alt="Better Business Partners LLC"
                  style={{ height: 'auto', width: '280px', maxWidth: '100%', objectFit: 'contain', display: 'block', filter: 'drop-shadow(0 2px 8px rgba(0,0,0,0.45))' }}
                />
              </Link>
              <p style={{
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontSize: '0.875rem',
                color: 'rgba(255,255,255,0.6)',
                lineHeight: 1.65,
                maxWidth: 220,
                marginBottom: '1.5rem',
              }}>
                Better Business Partners LLC — the company behind YourLocalPro and a growing portfolio of AI-powered business tools.
              </p>

              {/* Contact info */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.625rem', marginBottom: '1.25rem' }}>
                <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: '0.7rem', letterSpacing: '0.06em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.4)', marginBottom: '0.25rem' }}>
                  Get In Touch
                </p>
                <a href="sms:+18016248688" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', textDecoration: 'none', color: 'rgba(255,255,255,0.8)', fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '0.875rem', fontWeight: 600 }}>
                  <Phone size={14} color="#F97316" />
                  801-624-8688
                </a>
                <a href="mailto:sales@wastachgroiai.com" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', textDecoration: 'none', color: 'rgba(255,255,255,0.8)', fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '0.875rem', fontWeight: 600 }}>
                  <Mail size={14} color="#F97316" />
                  sales@wastachgroiai.com
                </a>
              </div>

              {/* Service area — single verified line */}
              <div style={{ marginTop: '0.75rem' }}>
                <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: '0.7rem', letterSpacing: '0.06em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.4)', marginBottom: '0.625rem' }}>Service Area</p>
                <div style={{
                  background: 'rgba(249,115,22,0.06)',
                  border: '1px solid rgba(249,115,22,0.15)',
                  borderRadius: '8px',
                  padding: '0.625rem 0.75rem',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                }}>
                  <MapPin size={14} color="#F97316" />
                  <span style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '0.85rem', fontWeight: 700, color: 'rgba(255,255,255,0.9)' }}>Roy, Utah</span>
                  <span style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '0.75rem', fontWeight: 500, color: 'rgba(255,255,255,0.5)' }}>· Serving clients nationwide</span>
                </div>
              </div>
            </div>

            {/* Link columns */}
            {Object.entries(FOOTER_LINKS).map(([heading, links]) => (
              <div key={heading}>
                <p style={{
                  fontFamily: "'Plus Jakarta Sans', sans-serif",
                  fontWeight: 800,
                  fontSize: '0.75rem',
                  letterSpacing: '0.07em',
                  textTransform: 'uppercase',
                  color: 'rgba(255,255,255,0.5)',
                  marginBottom: '1rem',
                }}>
                  {heading}
                </p>
                <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                  {links.map((link) => (
                    <li key={link.label}>
                      {link.external ? (
                        <a href={link.href} target="_blank" rel="noopener noreferrer" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '0.875rem', color: 'rgba(255,255,255,0.65)', textDecoration: 'none', cursor: 'pointer', transition: 'color 0.15s ease', display: 'inline-block', fontWeight: 400 }}
                          onMouseEnter={e => (e.currentTarget as HTMLElement).style.color = '#fb923c'}
                          onMouseLeave={e => (e.currentTarget as HTMLElement).style.color = 'rgba(255,255,255,0.65)'}
                        >{link.label}</a>
                      ) : (
                        <Link href={link.href}>
                          <span style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '0.875rem', color: 'rgba(255,255,255,0.65)', textDecoration: 'none', cursor: 'pointer', transition: 'color 0.15s ease', display: 'inline-block' }}
                          onMouseEnter={e => (e.currentTarget as HTMLElement).style.color = '#F97316'}
                          onMouseLeave={e => (e.currentTarget as HTMLElement).style.color = 'rgba(255,255,255,0.65)'}
                          >
                            {link.label}
                          </span>
                        </Link>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Bottom row */}
          <div style={{
            borderTop: '1px solid rgba(255,255,255,0.1)',
            paddingTop: '1.5rem',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '0.75rem',
          }}>
            <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '0.8125rem', color: 'rgba(255,255,255,0.45)' }}>
              © {new Date().getFullYear()} Better Business Partners LLC. All rights reserved.
            </p>
            <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '0.8125rem', color: 'rgba(255,255,255,0.45)' }}>
              Built for real businesses that want real results.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
