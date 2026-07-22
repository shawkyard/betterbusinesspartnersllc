/**
 * Checkout Success — betterbusinesspartnersllc.com
 * Shown after a successful Stripe payment
 */

import { useEffect, useState } from 'react';
import { Link } from 'wouter';
import { CheckCircle, ArrowRight, Phone, Mail, Calendar } from 'lucide-react';
const PACKAGE_NAMES: Record<string, string> = {
  starter: 'Starter Site',
  standard: 'Standard Site',
  premium: 'Premium Platform',
  'revenue-pages-starter': 'Revenue Page Hub — Starter',
};

export default function CheckoutSuccess() {
  const params = new URLSearchParams(window.location.search);
  const packageId = params.get('package') || '';
  const product = params.get('product') || '';
  const type = params.get('type') || 'setup';
  // Support both ?package= (old flow) and ?product= (Revenue Pages flow)
  const resolvedId = product || packageId || 'standard';
  const packageName = PACKAGE_NAMES[resolvedId] || 'Your Package';
  const isRevenuePages = resolvedId === 'revenue-pages-starter';
  const isSubscription = type === 'subscription' || isRevenuePages;

  const [countdown, setCountdown] = useState(10);

  useEffect(() => {
    const timer = setInterval(() => {
      setCountdown(c => {
        if (c <= 1) {
          clearInterval(timer);
          return 0;
        }
        return c - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div style={{ background: '#f8f7f4', minHeight: '100vh' }}>
      <section style={{ padding: '5rem 1.5rem', textAlign: 'center' }}>
        <div style={{ maxWidth: 640, margin: '0 auto' }}>

          {/* Success Icon */}
          <div style={{
            width: 96, height: 96,
            background: 'linear-gradient(135deg, #22C55E, #16A34A)',
            borderRadius: '50%',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            margin: '0 auto 2rem',
            boxShadow: '0 8px 32px rgba(34,197,94,0.35)',
          }}>
            <CheckCircle size={48} color="white" />
          </div>

          {/* Headline */}
          <h1 style={{
            fontFamily: "'Plus Jakarta Sans', sans-serif",
            fontWeight: 900,
            fontSize: 'clamp(2rem, 4vw, 3rem)',
            letterSpacing: '-0.03em',
            color: '#111827',
            margin: '0 0 1rem',
          }}>
            Payment Confirmed! 🎉
          </h1>

          <p style={{
            fontFamily: "'Plus Jakarta Sans', sans-serif",
            fontSize: '1.125rem',
            color: '#6B7280',
            lineHeight: 1.7,
            margin: '0 0 2.5rem',
          }}>
            Thank you for choosing Better Business Partners. Your{' '}
            <strong style={{ color: '#111827' }}>{packageName}</strong>{' '}
            {isSubscription ? 'subscription' : 'setup fee'} has been processed successfully.
          </p>

          {/* What Happens Next */}
          <div style={{
            background: 'white',
            border: '1.5px solid #E5E7EB',
            borderRadius: '1.5rem',
            padding: '2rem',
            marginBottom: '2rem',
            textAlign: 'left',
          }}>
            <h2 style={{
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              fontWeight: 800,
              fontSize: '1.25rem',
              color: '#111827',
              margin: '0 0 1.25rem',
            }}>
              What Happens Next
            </h2>

            {(isRevenuePages ? [
              { step: '1', icon: Mail, title: 'Check your email', desc: 'You\'ll receive a confirmation receipt and a welcome email with your Revenue Page Hub details.' },
              { step: '2', icon: Phone, title: 'We\'ll call you within 24 hours', desc: 'Our team will review your scan results, confirm your top audiences, and begin building your Revenue Pages.' },
              { step: '3', icon: Calendar, title: 'Your pages go live in 48–72 hours', desc: 'We\'ll build, review, and launch your Revenue Pages. You\'ll get a link to preview everything before it goes live.' },
            ] : [
              { step: '1', icon: Mail, title: 'Check your email', desc: 'You\'ll receive a confirmation receipt and a welcome email within the next few minutes.' },
              { step: '2', icon: Phone, title: 'We\'ll call you within 24 hours', desc: 'Our team will reach out to schedule your onboarding call and gather your content, branding, and goals.' },
              { step: '3', icon: Calendar, title: 'Your site goes live in 48–72 hours', desc: 'Most sites are live within 2–3 business days of your onboarding call. Complex builds may take 5–10 days.' },
            ]).map(({ step, icon: Icon, title, desc }) => (
              <div key={step} style={{ display: 'flex', gap: '1rem', marginBottom: '1.25rem', alignItems: 'flex-start' }}>
                <div style={{
                  width: 40, height: 40, flexShrink: 0,
                  background: 'linear-gradient(135deg, #F97316, #ea580c)',
                  borderRadius: '50%',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}>
                  <Icon size={18} color="white" />
                </div>
                <div>
                  <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: '15px', color: '#111827', marginBottom: '2px' }}>{title}</div>
                  <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '14px', color: '#6B7280', lineHeight: 1.6 }}>{desc}</div>
                </div>
              </div>
            ))}
          </div>

          {/* Contact */}
          <div style={{
            background: 'linear-gradient(135deg, #0d0d1f, #1a1a3e)',
            borderRadius: '1.5rem',
            padding: '2rem',
            marginBottom: '2rem',
            color: 'white',
          }}>
            <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: '1rem', margin: '0 0 0.75rem' }}>
              Questions? We're here.
            </p>
            <div style={{ display: 'flex', gap: '1.5rem', justifyContent: 'center', flexWrap: 'wrap' }}>
              <a href="tel:+18016248688" style={{ color: '#F97316', fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 600, fontSize: '15px', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '6px' }}>
                <Phone size={15} /> 801-624-8688
              </a>
              <a href="mailto:sales@wastachgroiai.com" style={{ color: '#F97316', fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 600, fontSize: '15px', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '6px' }}>
                <Mail size={15} /> sales@wastachgroiai.com
              </a>
            </div>
          </div>

          {/* CTA */}
          <Link href="/">
            <button style={{
              padding: '14px 32px',
              background: 'linear-gradient(135deg, #F97316, #ea580c)',
              border: 'none',
              borderRadius: '12px',
              color: 'white',
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              fontWeight: 700,
              fontSize: '16px',
              cursor: 'pointer',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              boxShadow: '0 6px 25px rgba(249,115,22,0.4)',
            }}>
              Back to Home <ArrowRight size={16} />
            </button>
          </Link>
        </div>
      </section>
    </div>
  );
}
