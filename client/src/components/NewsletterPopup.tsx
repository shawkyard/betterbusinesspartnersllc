/**
 * NewsletterPopup — betterbusinesspartnersllc.com
 * Appears after 45 seconds on first visit (once per session) — gives the background video time to play first.
 * Collects name + email, submits via tRPC newsletter.subscribe.
 */

import { useState, useEffect } from 'react';
import { X, Mail, Gift, CheckCircle } from 'lucide-react';
import { trpc } from '@/lib/trpc';

const SESSION_KEY = 'wwe_newsletter_dismissed';

export default function NewsletterPopup() {
  const [visible, setVisible] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const subscribe = trpc.newsletter.subscribe.useMutation({
    onSuccess: (data) => {
      setSubmitted(true);
      sessionStorage.setItem(SESSION_KEY, 'true');
    },
    onError: (err) => {
      setError(err.message || 'Something went wrong. Please try again.');
    },
  });

  useEffect(() => {
    // Don't show if already dismissed this session
    if (sessionStorage.getItem(SESSION_KEY)) return;
    const timer = setTimeout(() => setVisible(true), 45000);
    return () => clearTimeout(timer);
  }, []);

  const dismiss = () => {
    setVisible(false);
    sessionStorage.setItem(SESSION_KEY, 'true');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!email.trim()) {
      setError('Please enter your email address.');
      return;
    }
    subscribe.mutate({ name: name.trim() || undefined, email: email.trim(), source: 'popup' });
  };

  if (!visible) return null;

  return (
    <>
      {/* Backdrop */}
      <div
        onClick={dismiss}
        style={{
          position: 'fixed', inset: 0, zIndex: 9000,
          background: 'rgba(0,0,0,0.55)',
          backdropFilter: 'blur(4px)',
          animation: 'fadeIn 0.3s ease',
        }}
      />

      {/* Modal */}
      <div style={{
        position: 'fixed',
        top: '50%', left: '50%',
        transform: 'translate(-50%, -50%)',
        zIndex: 9001,
        width: '100%',
        maxWidth: '480px',
        margin: '0 1rem',
        animation: 'slideUp 0.35s cubic-bezier(0.34, 1.56, 0.64, 1)',
      }}>
        <div style={{
          background: 'white',
          borderRadius: '1.5rem',
          overflow: 'hidden',
          boxShadow: '0 24px 80px rgba(0,0,0,0.35)',
          position: 'relative',
        }}>
          {/* Close button */}
          <button
            onClick={dismiss}
            style={{
              position: 'absolute', top: '1rem', right: '1rem',
              background: 'rgba(0,0,0,0.08)',
              border: 'none',
              borderRadius: '50%',
              width: '32px', height: '32px',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              cursor: 'pointer',
              zIndex: 1,
            }}
          >
            <X size={16} color="#374151" />
          </button>

          {/* Header */}
          <div style={{
            background: 'linear-gradient(135deg, #0d0d1f 0%, #1a1a3e 100%)',
            padding: '2rem 2rem 1.5rem',
            textAlign: 'center',
          }}>
            {/* Gift icon */}
            <div style={{
              width: 56, height: 56,
              background: 'linear-gradient(135deg, #F97316, #ea580c)',
              borderRadius: '50%',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              margin: '0 auto 1rem',
              boxShadow: '0 6px 20px rgba(249,115,22,0.5)',
            }}>
              <Gift size={26} color="white" />
            </div>

            <div style={{
              display: 'inline-block',
              background: 'rgba(249,115,22,0.15)',
              border: '1px solid rgba(249,115,22,0.3)',
              borderRadius: '100px',
              padding: '4px 12px',
              marginBottom: '0.75rem',
            }}>
              <span style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: '11px', color: '#F97316', letterSpacing: '0.06em', textTransform: 'uppercase' }}>
                Limited Time Offer
              </span>
            </div>

            <h2 style={{
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              fontWeight: 900,
              fontSize: '1.5rem',
              letterSpacing: '-0.025em',
              color: 'white',
              margin: '0 0 0.5rem',
              lineHeight: 1.2,
            }}>
              Get <span style={{ color: '#F97316' }}>25% OFF</span> Your Website
            </h2>
            <p style={{
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              fontSize: '0.875rem',
              color: 'rgba(255,255,255,0.65)',
              margin: 0,
              lineHeight: 1.6,
            }}>
              Join our newsletter and unlock 25% off setup + monthly fees. Chamber members, nonprofits, and government agencies qualify automatically.
            </p>
          </div>

          {/* Form */}
          <div style={{ padding: '1.75rem 2rem 2rem' }}>
            {submitted ? (
              <div style={{ textAlign: 'center', padding: '1rem 0' }}>
                <div style={{
                  width: 56, height: 56,
                  background: 'linear-gradient(135deg, #22C55E, #16A34A)',
                  borderRadius: '50%',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  margin: '0 auto 1rem',
                  boxShadow: '0 6px 20px rgba(34,197,94,0.4)',
                }}>
                  <CheckCircle size={26} color="white" />
                </div>
                <h3 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 800, fontSize: '1.125rem', color: '#111827', margin: '0 0 0.5rem' }}>
                  You're in! 🎉
                </h3>
                <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '14px', color: '#6B7280', margin: '0 0 1.25rem', lineHeight: 1.6 }}>
                  Your 25% discount has been noted. We'll be in touch with your exclusive offer shortly.
                </p>
                <button
                  onClick={dismiss}
                  style={{
                    padding: '10px 24px',
                    background: 'linear-gradient(135deg, #F97316, #ea580c)',
                    border: 'none',
                    borderRadius: '2rem',
                    color: 'white',
                    fontFamily: "'Plus Jakarta Sans', sans-serif",
                    fontWeight: 700,
                    fontSize: '14px',
                    cursor: 'pointer',
                  }}
                >
                  Continue Browsing
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit}>
                <div style={{ marginBottom: '0.875rem' }}>
                  <input
                    type="text"
                    placeholder="Your name (optional)"
                    value={name}
                    onChange={e => setName(e.target.value)}
                    style={{
                      width: '100%',
                      padding: '12px 14px',
                      border: '1.5px solid #E5E7EB',
                      borderRadius: '0.75rem',
                      fontFamily: "'Plus Jakarta Sans', sans-serif",
                      fontSize: '14px',
                      color: '#111827',
                      outline: 'none',
                      boxSizing: 'border-box',
                      transition: 'border-color 0.15s ease',
                    }}
                    onFocus={e => (e.target.style.borderColor = '#F97316')}
                    onBlur={e => (e.target.style.borderColor = '#E5E7EB')}
                  />
                </div>
                <div style={{ marginBottom: '0.875rem' }}>
                  <input
                    type="email"
                    placeholder="Your email address *"
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                    required
                    style={{
                      width: '100%',
                      padding: '12px 14px',
                      border: '1.5px solid #E5E7EB',
                      borderRadius: '0.75rem',
                      fontFamily: "'Plus Jakarta Sans', sans-serif",
                      fontSize: '14px',
                      color: '#111827',
                      outline: 'none',
                      boxSizing: 'border-box',
                      transition: 'border-color 0.15s ease',
                    }}
                    onFocus={e => (e.target.style.borderColor = '#F97316')}
                    onBlur={e => (e.target.style.borderColor = '#E5E7EB')}
                  />
                </div>

                {error && (
                  <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '13px', color: '#EF4444', margin: '0 0 0.75rem' }}>{error}</p>
                )}

                <button
                  type="submit"
                  disabled={subscribe.isPending}
                  style={{
                    width: '100%',
                    padding: '13px 20px',
                    background: subscribe.isPending ? '#9CA3AF' : 'linear-gradient(135deg, #F97316, #ea580c)',
                    border: 'none',
                    borderRadius: '0.75rem',
                    color: 'white',
                    fontFamily: "'Plus Jakarta Sans', sans-serif",
                    fontWeight: 800,
                    fontSize: '15px',
                    cursor: subscribe.isPending ? 'not-allowed' : 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '8px',
                    boxShadow: '0 4px 16px rgba(249,115,22,0.35)',
                    marginBottom: '0.875rem',
                  }}
                >
                  <Mail size={16} />
                  {subscribe.isPending ? 'Sending...' : 'Claim My 25% Discount'}
                </button>

                <p style={{
                  fontFamily: "'Plus Jakarta Sans', sans-serif",
                  fontSize: '11.5px',
                  color: '#9CA3AF',
                  textAlign: 'center',
                  margin: 0,
                  lineHeight: 1.5,
                }}>
                  No spam, ever. Unsubscribe anytime. By subscribing you agree to receive occasional emails from Better Business Partners.
                </p>
              </form>
            )}
          </div>
        </div>
      </div>

      <style>{`
        @keyframes fadeIn { from { opacity: 0 } to { opacity: 1 } }
        @keyframes slideUp { from { opacity: 0; transform: translate(-50%, -44%) } to { opacity: 1; transform: translate(-50%, -50%) } }
      `}</style>
    </>
  );
}
