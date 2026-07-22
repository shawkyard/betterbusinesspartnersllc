/**
 * Checkout Cancel — betterbusinesspartnersllc.com
 * Shown when a user cancels out of Stripe checkout
 */

import { Link } from 'wouter';
import { XCircle, ArrowRight, Phone } from 'lucide-react';
export default function CheckoutCancel() {
  return (
    <div style={{ background: '#f8f7f4', minHeight: '100vh' }}>
      <section style={{ padding: '5rem 1.5rem', textAlign: 'center' }}>
        <div style={{ maxWidth: 560, margin: '0 auto' }}>

          <div style={{
            width: 80, height: 80,
            background: '#FEE2E2',
            borderRadius: '50%',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            margin: '0 auto 2rem',
          }}>
            <XCircle size={40} color="#EF4444" />
          </div>

          <h1 style={{
            fontFamily: "'Plus Jakarta Sans', sans-serif",
            fontWeight: 900,
            fontSize: 'clamp(1.75rem, 3.5vw, 2.5rem)',
            letterSpacing: '-0.03em',
            color: '#111827',
            margin: '0 0 1rem',
          }}>
            No worries — you're not committed.
          </h1>

          <p style={{
            fontFamily: "'Plus Jakarta Sans', sans-serif",
            fontSize: '1.0625rem',
            color: '#6B7280',
            lineHeight: 1.7,
            margin: '0 0 2.5rem',
          }}>
            Your payment was cancelled and nothing was charged. If you have questions about our packages or want to talk through options, we're happy to help.
          </p>

          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap', marginBottom: '2rem' }}>
            <Link href="/pricing">
              <button style={{
                padding: '13px 28px',
                background: 'linear-gradient(135deg, #F97316, #ea580c)',
                border: 'none',
                borderRadius: '12px',
                color: 'white',
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontWeight: 700,
                fontSize: '15px',
                cursor: 'pointer',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                boxShadow: '0 4px 20px rgba(249,115,22,0.35)',
              }}>
                View Pricing Again <ArrowRight size={15} />
              </button>
            </Link>

            <a href="tel:+18015551234">
              <button style={{
                padding: '13px 28px',
                background: 'white',
                border: '1.5px solid #E5E7EB',
                borderRadius: '12px',
                color: '#111827',
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontWeight: 700,
                fontSize: '15px',
                cursor: 'pointer',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
              }}>
                <Phone size={15} /> Talk to Us
              </button>
            </a>
          </div>

          <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '13px', color: '#9CA3AF' }}>
            Remember: Chamber members and nonprofits get <strong style={{ color: '#F97316' }}>30% off</strong> everything.
          </p>
        </div>
      </section>
    </div>
  );
}
