/**
 * Navbar — Better Business Partners LLC
 * Premium navigation with links to all pages
 */
import { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { Menu, X, Phone } from "lucide-react";
import { useScan } from "@/contexts/ScanContext";

const LOGO_URL = '/manus-storage/bbp-logo-correct_983b29a2.png';
const FONT = "'Plus Jakarta Sans', sans-serif";
const ORANGE = '#F97316';
const ORANGE_DARK = '#ea580c';
const DARK = '#0a0a14';
const WHITE = '#ffffff';

const NAV_LINKS = [
  { label: 'How It Works', route: '/how-it-works' },
  { label: 'Transformations', route: '/transformations' },
  { label: 'Case Studies', route: '/case-studies' },
  { label: 'Examples', route: '/use-cases' },
  { label: 'Pricing', route: '/pricing' },
  { label: 'Get Started', route: '/contact' },
];

const SECONDARY_LINKS = [
  { label: 'Company', route: '/company' },
  { label: 'Blog', route: '/blog' },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [location] = useLocation();
  const { openScan } = useScan();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => { setMenuOpen(false); }, [location]);

  return (
    <>
      <nav style={{
        position: 'fixed',
        top: 0, left: 0, right: 0,
        zIndex: 1000,
        background: scrolled ? 'rgba(10,10,20,0.97)' : DARK,
        backdropFilter: 'blur(12px)',
        borderBottom: scrolled ? '1px solid rgba(255,255,255,0.08)' : '1px solid transparent',
        transition: 'all 0.3s ease',
        height: '88px',
        display: 'flex',
        alignItems: 'center',
      }}>
        <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 24px', width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '16px' }}>
          {/* Logo */}
          <Link href="/" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', flexShrink: 0 }}>
            <img
              src={LOGO_URL}
              alt="Better Business Partners LLC"
              className="bbp-logo"
              style={{
                height: '72px',
                width: 'auto',
                maxWidth: '320px',
                objectFit: 'contain',
                display: 'block',
                filter: 'drop-shadow(0 2px 8px rgba(0,0,0,0.5))',
              }}
            />
          </Link>

          {/* Desktop nav */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }} className="desktop-nav">
            {NAV_LINKS.map(link => {
              const isPricing = link.route === '/contact';
              return (
                <Link key={link.label} href={link.route} style={{ textDecoration: 'none' }}>
                  <button
                    style={{
                      background: isPricing ? `linear-gradient(135deg, ${ORANGE}, ${ORANGE_DARK})` : 'none',
                      border: 'none',
                      cursor: 'pointer',
                      padding: isPricing ? '8px 16px' : '8px 12px',
                      borderRadius: '8px',
                      fontFamily: FONT,
                      fontWeight: isPricing ? 700 : 600,
                      fontSize: '14px',
                      color: isPricing ? WHITE : 'rgba(255,255,255,0.75)',
                      transition: 'all 0.15s ease',
                      whiteSpace: 'nowrap',
                      boxShadow: isPricing ? '0 4px 12px rgba(249,115,22,0.3)' : 'none',
                    }}
                    onMouseEnter={e => {
                      if (!isPricing) {
                        (e.target as HTMLButtonElement).style.color = WHITE;
                        (e.target as HTMLButtonElement).style.background = 'rgba(255,255,255,0.06)';
                      }
                    }}
                    onMouseLeave={e => {
                      if (!isPricing) {
                        (e.target as HTMLButtonElement).style.color = 'rgba(255,255,255,0.75)';
                        (e.target as HTMLButtonElement).style.background = 'none';
                      }
                    }}
                  >
                    {link.label}
                  </button>
                </Link>
              );
            })}
          </div>

          {/* Right: phone + CTA */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flexShrink: 0 }} className="desktop-cta">
            <a href="tel:+18016248688" style={{ display: 'flex', alignItems: 'center', gap: '6px', textDecoration: 'none', color: 'rgba(255,255,255,0.6)', fontFamily: FONT, fontSize: '13px', fontWeight: 600 }} className="phone-link">
              <Phone size={14} />
              801-624-8688
            </a>
            <button
              onClick={() => openScan()}
              style={{
                padding: '9px 20px',
                borderRadius: '10px',
                background: `linear-gradient(135deg, ${ORANGE}, ${ORANGE_DARK})`,
                border: 'none',
                cursor: 'pointer',
                fontFamily: FONT,
                fontWeight: 700,
                fontSize: '14px',
                color: WHITE,
                boxShadow: '0 4px 16px rgba(249,115,22,0.4)',
                whiteSpace: 'nowrap',
              }}
            >
                Run Free AI Scan
              </button>
            </div>

            {/* Mobile hamburger */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            style={{ background: 'none', border: 'none', cursor: 'pointer', padding: '8px', color: WHITE, display: 'none' }}
            className="mobile-menu-btn"
            aria-label="Toggle menu"
          >
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      {/* Mobile menu overlay */}
      {menuOpen && (
        <div style={{
          position: 'fixed', inset: 0, zIndex: 999,
          background: 'rgba(10,10,20,0.98)',
          backdropFilter: 'blur(16px)',
          display: 'flex', flexDirection: 'column',
          paddingTop: '80px',
          animation: 'slideDown 0.2s ease',
        }}>
          <div style={{ padding: '0 24px', display: 'flex', flexDirection: 'column', gap: '4px' }}>
            {NAV_LINKS.map(link => (
              <Link key={link.label} href={link.route} style={{ textDecoration: 'none' }}>
                <button
                  onClick={() => setMenuOpen(false)}
                  style={{
                    background: 'none', border: 'none', cursor: 'pointer',
                    padding: '16px 0',
                    borderBottom: '1px solid rgba(255,255,255,0.06)',
                    fontFamily: FONT, fontWeight: 700, fontSize: '18px',
                    color: WHITE, textAlign: 'left', width: '100%',
                  }}
                >
                  {link.label}
                </button>
              </Link>
            ))}
            {SECONDARY_LINKS.map(link => (
              <Link key={link.label} href={link.route} style={{ textDecoration: 'none' }}>
                <button
                  onClick={() => setMenuOpen(false)}
                  style={{
                    background: 'none', border: 'none', cursor: 'pointer',
                    padding: '12px 0',
                    borderBottom: '1px solid rgba(255,255,255,0.06)',
                    fontFamily: FONT, fontWeight: 500, fontSize: '16px',
                    color: 'rgba(255,255,255,0.6)', textAlign: 'left', width: '100%',
                  }}
                >
                  {link.label}
                </button>
              </Link>
            ))}
            <div style={{ marginTop: '24px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <a href="tel:+18016248688" style={{ display: 'flex', alignItems: 'center', gap: '8px', textDecoration: 'none', color: 'rgba(255,255,255,0.6)', fontFamily: FONT, fontSize: '16px', fontWeight: 600 }}>
                <Phone size={16} />
                801-624-8688
              </a>
              <button
                onClick={() => { setMenuOpen(false); openScan(); }}
                style={{
                  padding: '16px',
                  borderRadius: '12px',
                  background: `linear-gradient(135deg, ${ORANGE}, ${ORANGE_DARK})`,
                  border: 'none',
                  cursor: 'pointer',
                  fontFamily: FONT,
                  fontWeight: 700,
                  fontSize: '18px',
                  color: WHITE,
                  boxShadow: '0 4px 20px rgba(249,115,22,0.4)',
                }}
              >
                Run Free AI Scan
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Spacer to push content below fixed 88px navbar */}
      <div style={{ height: '88px' }} aria-hidden="true" />

      <style>{`
        @keyframes slideDown { from { opacity: 0; transform: translateY(-10px); } to { opacity: 1; transform: translateY(0); } }
        @media(max-width: 900px) {
          .desktop-nav { display: none !important; }
          .phone-link { display: none !important; }
          .desktop-cta { display: none !important; }
          .mobile-menu-btn { display: flex !important; }
          .bbp-logo { height: 56px !important; max-width: 220px !important; }
        }
        @media(max-width: 600px) {
          .bbp-logo { height: 46px !important; max-width: 180px !important; }
        }
        @media(max-width: 1100px) {
          .phone-link { display: none !important; }
        }
      `}</style>
    </>
  );
}
