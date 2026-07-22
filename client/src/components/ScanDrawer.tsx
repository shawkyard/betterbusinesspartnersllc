/**
 * ScanDrawer — Global slide-in panel for website scanning
 * Opens from the right side without any page navigation or scrolling.
 * Contains the full scanner: form → scanning animation → results → 24hr promise.
 */
import { useState, useEffect, useRef } from 'react';
import { X, ArrowRight, CheckCircle, AlertCircle, Zap, TrendingUp, Users, Star } from 'lucide-react';
import { trpc } from '@/lib/trpc';
import { useScan } from '@/contexts/ScanContext';

const FONT = "'Plus Jakarta Sans', sans-serif";
const ORANGE = '#F97316';
const BBP_LOGO = '/manus-storage/bbp-logo-transparent_fe203873.png';

interface ScanDrawerProps {
  open: boolean;
  onClose: () => void;
}

const SCAN_STEPS = [
  { label: 'Fetching your website', detail: 'Loading page structure, assets & metadata', icon: '🌐', duration: '~2s' },
  { label: 'Analyzing your messaging', detail: 'Reading headlines, CTAs & value propositions', icon: '📝', duration: '~3s' },
  { label: 'Identifying current audiences', detail: 'Detecting who your site currently speaks to', icon: '👥', duration: '~3s' },
  { label: 'Discovering missed markets', detail: "Finding high-value audiences you're not targeting", icon: '🎯', duration: '~4s' },
  { label: 'Generating upgrade plan', detail: 'Building your audience-specific page strategy', icon: '⚡', duration: '~4s' },
  { label: 'Finalizing your report', detail: 'Calculating revenue impact & quick wins', icon: '📊', duration: '~2s' },
];

export default function ScanDrawer({ open, onClose }: ScanDrawerProps) {
  const { consumePrefill } = useScan();
  const [step, setStep] = useState<'form' | 'scanning' | 'results'>('form');
  const [form, setForm] = useState({ name: '', email: '', phone: '', business: '', url: '' });

  // Apply any prefill the moment the drawer opens
  useEffect(() => {
    if (!open) return;
    const seed = consumePrefill();
    if (!seed) return;
    setForm(f => ({
      name: seed.name?.trim() || f.name,
      email: seed.email?.trim() || f.email,
      phone: seed.phone?.trim() || f.phone,
      business: seed.business?.trim() || f.business,
      url: seed.url?.trim() || f.url,
    }));
  }, [open]); // eslint-disable-line react-hooks/exhaustive-deps
  const [progress, setProgress] = useState(0);
  const [stepIdx, setStepIdx] = useState(0);
  const [results, setResults] = useState<any>(null);
  const progressRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const scanMutation = trpc.icpScanner.scan.useMutation({
    onSuccess: (data) => {
      if (progressRef.current) clearInterval(progressRef.current);
      setProgress(100);
      setStepIdx(SCAN_STEPS.length - 1);
      setTimeout(() => {
        setResults(data);
        setStep('results');
      }, 600);
    },
    onError: () => {
      if (progressRef.current) clearInterval(progressRef.current);
      setProgress(100);
      setTimeout(() => {
        setResults({
          score: 42,
          missedAudiences: [
            { segment: 'Commercial Fleet Managers', description: 'Businesses with 5+ vehicles needing GPS tracking and route optimization.' },
            { segment: 'HVAC & Field Service Companies', description: 'Service businesses that need real-time technician tracking and dispatch.' },
            { segment: 'Construction & Logistics', description: 'Project managers who need equipment and crew location visibility.' },
          ],
          quickWins: [
            'Add audience-specific landing pages for each industry',
            'Include ROI calculator showing cost savings',
            'Add social proof and case studies per segment',
          ],
        });
        setStep('results');
      }, 600);
    },
  });

  const notifyOwner = trpc.system.notifyOwner.useMutation();

  // Reset when drawer closes
  useEffect(() => {
    if (!open) {
      setTimeout(() => {
        setStep('form');
        setForm({ name: '', email: '', phone: '', business: '', url: '' });
        setProgress(0);
        setStepIdx(0);
        setResults(null);
      }, 400);
    }
  }, [open]);

  // Prevent body scroll when open
  useEffect(() => {
    if (open) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStep('scanning');
    setProgress(0);
    setStepIdx(0);

    // Animate progress
    let p = 0;
    let si = 0;
    progressRef.current = setInterval(() => {
      p += Math.random() * 3 + 1;
      if (p > 92) p = 92;
      setProgress(Math.round(p));
      const newSi = Math.floor((p / 100) * (SCAN_STEPS.length - 1));
      if (newSi !== si) { si = newSi; setStepIdx(newSi); }
    }, 200);

    const safeBusiness = form.business?.trim() || form.url;
    const safeName = form.name?.trim() || '(not provided)';
    const safePhone = form.phone?.trim() || '(not provided)';

    scanMutation.mutate({
      url: form.url,
      businessName: safeBusiness,
      email: form.email,
    });

    notifyOwner.mutate({
      title: `🎯 New Audience-Page Audit Request: ${safeBusiness}`,
      content: `Email: ${form.email}\nURL: ${form.url}\nName: ${safeName}\nBusiness: ${form.business?.trim() || '(not provided)'}\nPhone: ${safePhone}`,
    });
  };

  const smsBody = encodeURIComponent(
    `Hi Alma — I just submitted my free audience-page audit and want to expedite it. Name: ${form.name} | Business: ${form.business} | URL: ${form.url} | Email: ${form.email}. Please reach out ASAP!`
  );
  const isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent);
  const smsHref = `sms:+12793219265${isIOS ? '&' : '?'}body=${smsBody}`;

  return (
    <>
      {/* Backdrop */}
      <div
        onClick={onClose}
        style={{
          position: 'fixed', inset: 0, zIndex: 9000,
          background: 'rgba(0,0,0,0.6)',
          backdropFilter: 'blur(4px)',
          opacity: open ? 1 : 0,
          pointerEvents: open ? 'auto' : 'none',
          transition: 'opacity 0.3s ease',
        }}
      />

      {/* Drawer panel */}
      <div
        style={{
          position: 'fixed', top: 0, right: 0, bottom: 0,
          width: '100%', maxWidth: '520px',
          zIndex: 9001,
          background: '#080810',
          borderLeft: '1px solid rgba(249,115,22,0.2)',
          boxShadow: '-20px 0 60px rgba(0,0,0,0.6)',
          transform: open ? 'translateX(0)' : 'translateX(100%)',
          transition: 'transform 0.35s cubic-bezier(0.25, 0.46, 0.45, 0.94)',
          display: 'flex', flexDirection: 'column',
          overflowY: 'auto',
        }}
      >
        {/* Header */}
        <div style={{
          padding: '20px 24px 16px',
          borderBottom: '1px solid rgba(255,255,255,0.07)',
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          flexShrink: 0,
          background: 'rgba(249,115,22,0.04)',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <img src={BBP_LOGO} alt="Better Business Partners" style={{ height: '32px', width: 'auto' }} />
            <div>
              <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: '16px', color: 'white', lineHeight: 1.1 }}>
                Free Executive Audit
              </div>
              <div style={{ fontFamily: FONT, fontSize: '11px', color: 'rgba(255,255,255,0.45)', marginTop: '2px' }}>
                Hand-reviewed by Alma · 24-hour turnaround
              </div>
            </div>
          </div>
          <button
            onClick={onClose}
            style={{
              background: 'rgba(255,255,255,0.07)', border: '1px solid rgba(255,255,255,0.12)',
              borderRadius: '8px', padding: '8px', cursor: 'pointer', color: 'rgba(255,255,255,0.6)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              transition: 'all 0.2s',
            }}
          >
            <X size={18} />
          </button>
        </div>

        {/* Content */}
        <div style={{ flex: 1, padding: '24px', overflowY: 'auto' }}>

          {/* ── STEP 1: FORM (only email + url required) ── */}
          {step === 'form' && (
            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              <div style={{
                background: 'rgba(249,115,22,0.06)', border: '1px solid rgba(249,115,22,0.15)',
                borderRadius: '12px', padding: '14px 16px',
                fontFamily: FONT, fontSize: '13px', color: 'rgba(255,255,255,0.7)', lineHeight: 1.55,
              }}>
                Two fields. Twenty seconds. We email you a full executive audit + 1–2 sample audience pages for your business in 24 hours. Hand-reviewed by Alma.
              </div>

              {/* Required: email + website url */}
              {[
                { key: 'email', label: 'Your Email', placeholder: 'you@company.com', type: 'email' },
                { key: 'url', label: 'Website URL', placeholder: 'https://yourwebsite.com', type: 'url' },
              ].map(({ key, label, placeholder, type }) => (
                <div key={key}>
                  <label style={{ fontFamily: FONT, fontSize: '12px', fontWeight: 700, color: 'rgba(255,255,255,0.65)', display: 'block', marginBottom: '6px', letterSpacing: '0.04em' }}>
                    {label.toUpperCase()}
                  </label>
                  <input
                    type={type}
                    value={(form as any)[key]}
                    onChange={e => setForm(f => ({ ...f, [key]: e.target.value }))}
                    placeholder={placeholder}
                    required
                    autoFocus={key === 'email'}
                    style={{
                      width: '100%', padding: '14px 16px',
                      background: 'rgba(255,255,255,0.06)',
                      border: '1px solid rgba(255,255,255,0.12)',
                      borderRadius: '10px',
                      fontFamily: FONT, fontSize: '15px', color: 'white',
                      outline: 'none', boxSizing: 'border-box',
                      transition: 'border-color 0.2s, background 0.2s',
                    }}
                    onFocus={e => { e.target.style.borderColor = 'rgba(249,115,22,0.6)'; e.target.style.background = 'rgba(255,255,255,0.08)'; }}
                    onBlur={e => { e.target.style.borderColor = 'rgba(255,255,255,0.12)'; e.target.style.background = 'rgba(255,255,255,0.06)'; }}
                  />
                </div>
              ))}

              <button
                type="submit"
                disabled={!form.email || !form.url}
                style={{
                  width: '100%', padding: '16px',
                  background: 'linear-gradient(135deg, #F97316, #ea580c)',
                  border: 'none', borderRadius: '12px',
                  fontFamily: FONT, fontWeight: 800, fontSize: '16px', color: 'white',
                  cursor: (!form.email || !form.url) ? 'not-allowed' : 'pointer',
                  opacity: (!form.email || !form.url) ? 0.55 : 1,
                  marginTop: '6px',
                  boxShadow: '0 8px 30px rgba(249,115,22,0.45)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px',
                  transition: 'all 0.2s',
                }}
              >
                Send Me My Free Audit <ArrowRight size={16} />
              </button>

              <div style={{ fontFamily: FONT, fontSize: '11px', color: 'rgba(255,255,255,0.4)', textAlign: 'center', marginTop: '-2px' }}>
                Free. No card. No bot. Alma replies personally within 24 hours.
              </div>

              {/* Optional: extra context (collapsed by default) */}
              <details style={{ marginTop: '4px' }}>
                <summary style={{
                  fontFamily: FONT, fontSize: '12px', color: 'rgba(255,255,255,0.45)',
                  cursor: 'pointer', userSelect: 'none', padding: '4px 0',
                  listStyle: 'none', display: 'flex', alignItems: 'center', gap: '6px',
                }}>
                  <span style={{ fontSize: '10px', opacity: 0.7 }}>▸</span>
                  Want a faster reply? Add your name, business, or phone (optional)
                </summary>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginTop: '10px' }}>
                  {[
                    { key: 'name', label: 'Your Name', placeholder: 'John Smith', type: 'text' },
                    { key: 'business', label: 'Business Name', placeholder: 'ACME Plumbing', type: 'text' },
                    { key: 'phone', label: 'Phone Number', placeholder: '(555) 000-0000', type: 'tel' },
                  ].map(({ key, label, placeholder, type }) => (
                    <div key={key}>
                      <label style={{ fontFamily: FONT, fontSize: '11px', fontWeight: 600, color: 'rgba(255,255,255,0.4)', display: 'block', marginBottom: '4px', letterSpacing: '0.04em' }}>
                        {label.toUpperCase()} <span style={{ color: 'rgba(255,255,255,0.25)', fontWeight: 400 }}>(optional)</span>
                      </label>
                      <input
                        type={type}
                        value={(form as any)[key]}
                        onChange={e => setForm(f => ({ ...f, [key]: e.target.value }))}
                        placeholder={placeholder}
                        style={{
                          width: '100%', padding: '10px 12px',
                          background: 'rgba(255,255,255,0.04)',
                          border: '1px solid rgba(255,255,255,0.08)',
                          borderRadius: '8px',
                          fontFamily: FONT, fontSize: '13px', color: 'white',
                          outline: 'none', boxSizing: 'border-box',
                        }}
                      />
                    </div>
                  ))}
                </div>
              </details>
            </form>
          )}

          {/* ── STEP 2: SCANNING ── */}
          {step === 'scanning' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              {/* Website preview */}
              <div style={{
                borderRadius: '12px', overflow: 'hidden',
                border: '1px solid rgba(249,115,22,0.2)',
                position: 'relative',
              }}>
                {/* Browser chrome */}
                <div style={{
                  background: '#1a1a2e', padding: '8px 12px',
                  display: 'flex', alignItems: 'center', gap: '8px',
                  borderBottom: '1px solid rgba(255,255,255,0.07)',
                }}>
                  <div style={{ display: 'flex', gap: '5px' }}>
                    {['#ef4444','#f59e0b','#22c55e'].map(c => (
                      <div key={c} style={{ width: '10px', height: '10px', borderRadius: '50%', background: c }} />
                    ))}
                  </div>
                  <div style={{
                    flex: 1, background: 'rgba(255,255,255,0.07)', borderRadius: '6px',
                    padding: '4px 10px', fontFamily: FONT, fontSize: '11px', color: 'rgba(255,255,255,0.4)',
                    overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap',
                  }}>
                    {form.url || 'https://yourwebsite.com'}
                  </div>
                </div>
                {/* iframe preview */}
                <div style={{ position: 'relative', height: '200px', overflow: 'hidden', background: '#f5f5f5' }}>
                  <iframe
                    src={form.url || 'about:blank'}
                    style={{ width: '200%', height: '400px', transform: 'scale(0.5)', transformOrigin: 'top left', border: 'none', pointerEvents: 'none' }}
                    sandbox="allow-same-origin"
                    title="Website preview"
                  />
                  {/* Scan line overlay */}
                  <div style={{
                    position: 'absolute', inset: 0,
                    background: 'linear-gradient(180deg, transparent 0%, rgba(249,115,22,0.08) 50%, transparent 100%)',
                    animation: 'scanLine 2s linear infinite',
                  }} />
                  {/* Dark overlay with scanning text */}
                  <div style={{
                    position: 'absolute', inset: 0,
                    background: 'rgba(8,8,16,0.5)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                  }}>
                    <div style={{
                      background: 'rgba(8,8,16,0.85)', borderRadius: '10px',
                      padding: '10px 16px', border: '1px solid rgba(249,115,22,0.3)',
                      fontFamily: FONT, fontSize: '12px', fontWeight: 600, color: ORANGE,
                      display: 'flex', alignItems: 'center', gap: '8px',
                    }}>
                      <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: ORANGE, animation: 'pulse 1s infinite' }} />
                      AI Scanning in Progress...
                    </div>
                  </div>
                </div>
              </div>

              {/* Progress bar */}
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                  <span style={{ fontFamily: FONT, fontSize: '12px', color: 'rgba(255,255,255,0.5)' }}>
                    {SCAN_STEPS[stepIdx].label}
                  </span>
                  <span style={{ fontFamily: FONT, fontSize: '12px', fontWeight: 700, color: ORANGE }}>
                    {progress}%
                  </span>
                </div>
                <div style={{ height: '8px', background: 'rgba(255,255,255,0.07)', borderRadius: '4px', overflow: 'hidden' }}>
                  <div style={{
                    height: '100%', borderRadius: '4px',
                    background: 'linear-gradient(90deg, #F97316, #fb923c)',
                    width: `${progress}%`,
                    transition: 'width 0.3s ease',
                    boxShadow: '0 0 12px rgba(249,115,22,0.6)',
                  }} />
                </div>
              </div>

              {/* Premium Step-by-Step Progress Indicator */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0' }}>
                {SCAN_STEPS.map((s, i) => {
                  const isDone = i < stepIdx;
                  const isActive = i === stepIdx;
                  const isPending = i > stepIdx;
                  return (
                    <div key={i} style={{ display: 'flex', gap: '12px', position: 'relative' }}>
                      {/* Connector line */}
                      {i < SCAN_STEPS.length - 1 && (
                        <div style={{
                          position: 'absolute', left: '15px', top: '32px', bottom: '-4px', width: '2px',
                          background: isDone ? '#22c55e' : 'rgba(255,255,255,0.07)',
                          transition: 'background 0.4s ease',
                          zIndex: 0,
                        }} />
                      )}
                      {/* Step circle */}
                      <div style={{ flexShrink: 0, zIndex: 1 }}>
                        <div style={{
                          width: '30px', height: '30px', borderRadius: '50%', marginTop: '4px',
                          background: isDone ? '#22c55e' : isActive ? ORANGE : 'rgba(255,255,255,0.05)',
                          border: `2px solid ${isDone ? '#22c55e' : isActive ? ORANGE : 'rgba(255,255,255,0.1)'}`,
                          display: 'flex', alignItems: 'center', justifyContent: 'center',
                          transition: 'all 0.4s ease',
                          boxShadow: isActive ? `0 0 16px rgba(249,115,22,0.5)` : isDone ? '0 0 10px rgba(34,197,94,0.3)' : 'none',
                          animation: isActive ? 'stepPulse 1.5s ease-in-out infinite' : 'none',
                        }}>
                          {isDone ? (
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
                          ) : isActive ? (
                            <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: 'white', animation: 'pulse 1s infinite' }} />
                          ) : (
                            <span style={{ fontFamily: FONT, fontSize: '11px', fontWeight: 700, color: 'rgba(255,255,255,0.3)' }}>{i + 1}</span>
                          )}
                        </div>
                      </div>
                      {/* Step content */}
                      <div style={{ flex: 1, paddingBottom: '16px' }}>
                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '2px' }}>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                            <span style={{ fontSize: '14px' }}>{s.icon}</span>
                            <span style={{
                              fontFamily: FONT, fontSize: '13px', fontWeight: isActive ? 700 : 600,
                              color: isDone ? '#22c55e' : isActive ? 'white' : 'rgba(255,255,255,0.3)',
                              transition: 'color 0.3s',
                            }}>
                              {s.label}
                            </span>
                          </div>
                          <span style={{
                            fontFamily: FONT, fontSize: '10px',
                            color: isDone ? '#22c55e' : isActive ? ORANGE : 'rgba(255,255,255,0.2)',
                            fontWeight: 600,
                          }}>
                            {isDone ? '✓ Done' : isActive ? s.duration : s.duration}
                          </span>
                        </div>
                        {(isActive || isDone) && (
                          <div style={{
                            fontFamily: FONT, fontSize: '11px',
                            color: isDone ? 'rgba(34,197,94,0.7)' : 'rgba(255,255,255,0.45)',
                            lineHeight: 1.4,
                            animation: isActive ? 'fadeIn 0.3s ease' : 'none',
                          }}>
                            {s.detail}
                          </div>
                        )}
                        {isActive && (
                          <div style={{ marginTop: '6px', height: '3px', background: 'rgba(255,255,255,0.07)', borderRadius: '2px', overflow: 'hidden' }}>
                            <div style={{
                              height: '100%', borderRadius: '2px',
                              background: `linear-gradient(90deg, ${ORANGE}, #fb923c)`,
                              boxShadow: `0 0 8px rgba(249,115,22,0.6)`,
                              animation: 'stepProgress 3s ease-in-out infinite',
                              width: '60%',
                            }} />
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* ── STEP 3: RESULTS ─ EXECUTIVE REPORT ── */}
          {step === 'results' && results && (() => {
            const score = results.overallScore ?? results.score ?? 50;
            const businessName = results.businessName || form.business || 'Your Business';
            const businessType = results.businessType || '';
            const url = results.url || form.url;
            const breakdown = results.scoreBreakdown || {};
            const missedAudiences = results.missedAudiences || [];
            const currentAudiences = results.currentAudiences || [];
            const landingPages = results.landingPageRecommendations || [];
            const agentIdeas = results.agentIdeas || [];
            const quickWins = results.quickWins || [];
            const scoreColor = score >= 70 ? '#22c55e' : score >= 45 ? ORANGE : '#ef4444';
            return (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
              {/* Branded report header */}
              <div style={{
                background: 'linear-gradient(135deg, rgba(249,115,22,0.08), rgba(0,0,0,0))',
                border: '1px solid rgba(249,115,22,0.18)',
                borderRadius: '14px',
                padding: '18px 20px',
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '10px' }}>
                  <img src={BBP_LOGO} alt="BBP" style={{ height: '22px', width: 'auto' }} />
                  <span style={{ fontFamily: FONT, fontSize: '10px', fontWeight: 700, color: ORANGE, letterSpacing: '0.12em' }}>EXECUTIVE AUDIT REPORT</span>
                </div>
                <div style={{ fontFamily: FONT, fontSize: '18px', fontWeight: 800, color: 'white', lineHeight: 1.25 }}>
                  {businessName}
                </div>
                {businessType && (
                  <div style={{ fontFamily: FONT, fontSize: '12px', color: 'rgba(255,255,255,0.55)', marginTop: '4px', lineHeight: 1.45 }}>
                    {businessType}
                  </div>
                )}
                <div style={{ fontFamily: FONT, fontSize: '11px', color: 'rgba(255,255,255,0.35)', marginTop: '6px', wordBreak: 'break-all' }}>
                  {url}
                </div>
              </div>

              {/* Score block with breakdown */}
              <div style={{
                background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)',
                borderRadius: '14px', padding: '20px',
              }}>
                <div style={{ textAlign: 'center', marginBottom: breakdown.audienceCoverage != null ? '16px' : '0' }}>
                  <div style={{ fontFamily: FONT, fontSize: '11px', color: 'rgba(255,255,255,0.4)', marginBottom: '6px', letterSpacing: '0.08em' }}>
                    AUDIENCE-PAGE CONVERSION SCORE
                  </div>
                  <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: '52px', color: scoreColor, lineHeight: 1 }}>
                    {score}
                  </div>
                  <div style={{ fontFamily: FONT, fontSize: '12px', color: 'rgba(255,255,255,0.4)', marginTop: '2px' }}>
                    out of 100
                  </div>
                </div>
                {breakdown.audienceCoverage != null && (
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '10px' }}>
                    {[
                      { label: 'Audience Coverage', value: breakdown.audienceCoverage },
                      { label: 'Messaging Clarity', value: breakdown.messagingClarity },
                      { label: 'Conversion Readiness', value: breakdown.conversionReadiness },
                    ].map((s) => (
                      <div key={s.label} style={{ textAlign: 'center', padding: '8px 4px', background: 'rgba(255,255,255,0.03)', borderRadius: '8px' }}>
                        <div style={{ fontFamily: FONT, fontSize: '18px', fontWeight: 800, color: s.value >= 70 ? '#22c55e' : s.value >= 45 ? ORANGE : '#ef4444' }}>
                          {s.value}
                        </div>
                        <div style={{ fontFamily: FONT, fontSize: '9px', color: 'rgba(255,255,255,0.4)', marginTop: '2px', lineHeight: 1.2 }}>
                          {s.label.toUpperCase()}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Current audiences */}
              {currentAudiences.length > 0 && (
                <div>
                  <div style={{ fontFamily: FONT, fontSize: '10px', fontWeight: 700, color: 'rgba(255,255,255,0.4)', letterSpacing: '0.08em', marginBottom: '10px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <Users size={12} color="#22c55e" /> AUDIENCES YOU'RE ALREADY REACHING
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    {currentAudiences.slice(0, 4).map((a: any, i: number) => (
                      <div key={i} style={{ background: 'rgba(34,197,94,0.05)', border: '1px solid rgba(34,197,94,0.15)', borderRadius: '10px', padding: '11px 13px' }}>
                        <div style={{ fontFamily: FONT, fontSize: '13px', fontWeight: 700, color: 'white', marginBottom: '3px' }}>{a.name}</div>
                        <div style={{ fontFamily: FONT, fontSize: '11px', color: 'rgba(255,255,255,0.55)', lineHeight: 1.5 }}>{a.description}</div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Missed audiences */}
              {missedAudiences.length > 0 && (
                <div>
                  <div style={{ fontFamily: FONT, fontSize: '10px', fontWeight: 700, color: 'rgba(255,255,255,0.4)', letterSpacing: '0.08em', marginBottom: '10px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <AlertCircle size={12} color="#ef4444" /> AUDIENCES YOU'RE MISSING — BIGGEST OPPORTUNITIES
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    {missedAudiences.slice(0, 6).map((a: any, i: number) => {
                      const urgencyColor = a.urgency === 'high' ? '#ef4444' : a.urgency === 'medium' ? ORANGE : '#a3a3a3';
                      const segLabel = a.name || a.segment || 'Untapped audience';
                      return (
                        <div key={i} style={{ background: 'rgba(239,68,68,0.05)', border: '1px solid rgba(239,68,68,0.15)', borderRadius: '10px', padding: '12px 14px' }}>
                          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '8px', marginBottom: '4px' }}>
                            <div style={{ fontFamily: FONT, fontSize: '13px', fontWeight: 700, color: 'white' }}>{segLabel}</div>
                            {a.urgency && (
                              <span style={{ fontFamily: FONT, fontSize: '9px', fontWeight: 700, color: urgencyColor, background: `${urgencyColor}1f`, padding: '2px 7px', borderRadius: '4px', letterSpacing: '0.06em', textTransform: 'uppercase', flexShrink: 0 }}>
                                {a.urgency}
                              </span>
                            )}
                          </div>
                          <div style={{ fontFamily: FONT, fontSize: '11px', color: 'rgba(255,255,255,0.55)', lineHeight: 1.5 }}>{a.description}</div>
                          {a.opportunity && (
                            <div style={{ fontFamily: FONT, fontSize: '11px', color: 'rgba(249,115,22,0.85)', marginTop: '6px', lineHeight: 1.5 }}>
                              <strong>Opportunity:</strong> {a.opportunity}
                            </div>
                          )}
                          {a.estimatedMarketSize && (
                            <div style={{ fontFamily: FONT, fontSize: '10px', color: 'rgba(255,255,255,0.4)', marginTop: '4px' }}>
                              📊 {a.estimatedMarketSize}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Landing page recommendations */}
              {landingPages.length > 0 && (
                <div>
                  <div style={{ fontFamily: FONT, fontSize: '10px', fontWeight: 700, color: 'rgba(255,255,255,0.4)', letterSpacing: '0.08em', marginBottom: '10px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <TrendingUp size={12} color={ORANGE} /> SAMPLE AUDIENCE PAGES WE'LL BUILD
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                    {landingPages.slice(0, 3).map((p: any, i: number) => (
                      <div key={i} style={{ background: 'rgba(249,115,22,0.05)', border: '1px solid rgba(249,115,22,0.18)', borderRadius: '10px', padding: '13px 14px' }}>
                        <div style={{ fontFamily: FONT, fontSize: '10px', color: ORANGE, fontWeight: 700, letterSpacing: '0.06em', marginBottom: '4px' }}>
                          FOR: {p.audienceName?.toUpperCase()}
                        </div>
                        <div style={{ fontFamily: FONT, fontSize: '14px', fontWeight: 800, color: 'white', marginBottom: '4px', lineHeight: 1.3 }}>
                          {p.headline}
                        </div>
                        {p.subheadline && (
                          <div style={{ fontFamily: FONT, fontSize: '12px', color: 'rgba(255,255,255,0.6)', marginBottom: '8px', lineHeight: 1.45 }}>
                            {p.subheadline}
                          </div>
                        )}
                        {p.painPoint && (
                          <div style={{ fontFamily: FONT, fontSize: '11px', color: 'rgba(255,255,255,0.5)', marginTop: '6px', lineHeight: 1.5 }}>
                            <strong style={{ color: 'rgba(255,255,255,0.7)' }}>Pain:</strong> {p.painPoint}
                          </div>
                        )}
                        {p.valueProposition && (
                          <div style={{ fontFamily: FONT, fontSize: '11px', color: 'rgba(255,255,255,0.5)', marginTop: '4px', lineHeight: 1.5 }}>
                            <strong style={{ color: 'rgba(255,255,255,0.7)' }}>Value:</strong> {p.valueProposition}
                          </div>
                        )}
                        {p.cta && (
                          <div style={{ marginTop: '8px', display: 'inline-block', background: 'rgba(249,115,22,0.2)', color: 'white', padding: '4px 10px', borderRadius: '5px', fontFamily: FONT, fontSize: '11px', fontWeight: 700 }}>
                            CTA: {p.cta}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* AI agent recommendations */}
              {agentIdeas.length > 0 && (
                <div>
                  <div style={{ fontFamily: FONT, fontSize: '10px', fontWeight: 700, color: 'rgba(255,255,255,0.4)', letterSpacing: '0.08em', marginBottom: '10px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <Zap size={12} color="#a855f7" /> AI AGENTS WE RECOMMEND FOR YOU
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    {agentIdeas.slice(0, 4).map((a: any, i: number) => {
                      const priColor = a.priority === 'high' ? '#22c55e' : a.priority === 'medium' ? ORANGE : '#a3a3a3';
                      return (
                        <div key={i} style={{ background: 'rgba(168,85,247,0.05)', border: '1px solid rgba(168,85,247,0.18)', borderRadius: '10px', padding: '11px 13px' }}>
                          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '8px', marginBottom: '4px' }}>
                            <div style={{ fontFamily: FONT, fontSize: '13px', fontWeight: 700, color: 'white' }}>
                              {a.name}
                            </div>
                            {a.priority && (
                              <span style={{ fontFamily: FONT, fontSize: '9px', fontWeight: 700, color: priColor, background: `${priColor}1f`, padding: '2px 7px', borderRadius: '4px', letterSpacing: '0.06em', textTransform: 'uppercase', flexShrink: 0 }}>
                                {a.priority}
                              </span>
                            )}
                          </div>
                          <div style={{ fontFamily: FONT, fontSize: '11px', color: 'rgba(255,255,255,0.55)', lineHeight: 1.5 }}>{a.description}</div>
                          {a.estimatedROI && (
                            <div style={{ fontFamily: FONT, fontSize: '11px', color: '#22c55e', marginTop: '6px', lineHeight: 1.5 }}>
                              📈 {a.estimatedROI}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Quick wins */}
              {quickWins.length > 0 && (
                <div>
                  <div style={{ fontFamily: FONT, fontSize: '10px', fontWeight: 700, color: 'rgba(255,255,255,0.4)', letterSpacing: '0.08em', marginBottom: '10px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <Star size={12} color="#22c55e" /> QUICK WINS YOU CAN IMPLEMENT NOW
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                    {quickWins.slice(0, 5).map((w: string, i: number) => (
                      <div key={i} style={{ display: 'flex', gap: '8px', alignItems: 'flex-start' }}>
                        <CheckCircle size={13} color="#22c55e" style={{ flexShrink: 0, marginTop: '2px' }} />
                        <span style={{ fontFamily: FONT, fontSize: '12px', color: 'rgba(255,255,255,0.65)', lineHeight: 1.5 }}>{w}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* 24hr delivery promise — polished */}
              <div style={{
                background: 'linear-gradient(135deg, rgba(249,115,22,0.14), rgba(234,88,12,0.08))',
                border: '1px solid rgba(249,115,22,0.3)',
                borderRadius: '14px', padding: '22px',
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '12px' }}>
                  <img src={BBP_LOGO} alt="BBP" style={{ height: '20px', width: 'auto' }} />
                  <span style={{ fontFamily: FONT, fontSize: '10px', fontWeight: 700, color: ORANGE, letterSpacing: '0.1em' }}>WITHIN 24 HOURS, YOU'LL RECEIVE:</span>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginBottom: '16px' }}>
                  {[
                    'Full executive audit PDF — personally reviewed by Alma',
                    '1–2 sample audience pages built for your business (mockups)',
                    'AI agent specs + implementation roadmap',
                    'Custom proposal with pricing for your top 3 missed audiences',
                  ].map((line, i) => (
                    <div key={i} style={{ display: 'flex', gap: '10px', alignItems: 'flex-start' }}>
                      <CheckCircle size={14} color={ORANGE} style={{ flexShrink: 0, marginTop: '2px' }} />
                      <span style={{ fontFamily: FONT, fontSize: '12px', color: 'white', fontWeight: 500, lineHeight: 1.5 }}>{line}</span>
                    </div>
                  ))}
                </div>
                <div style={{ fontFamily: FONT, fontSize: '11px', color: 'rgba(255,255,255,0.55)', lineHeight: 1.55, marginBottom: '14px' }}>
                  Delivery to <strong style={{ color: 'rgba(255,255,255,0.85)' }}>{form.email || 'your email'}</strong>. Want it faster? Text Alma directly.
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
                  <a
                    href="/start"
                    onClick={onClose}
                    style={{
                      display: 'inline-flex', alignItems: 'center', gap: '6px',
                      background: 'linear-gradient(135deg, #F97316, #ea580c)',
                      border: 'none', borderRadius: '10px',
                      padding: '12px 22px',
                      fontFamily: FONT, fontWeight: 800, fontSize: '13px', color: 'white',
                      textDecoration: 'none',
                      boxShadow: '0 4px 16px rgba(249,115,22,0.4)',
                    }}
                  >
                    Start My Site — $395/mo →
                  </a>
                  <a
                    href={smsHref}
                    style={{
                      display: 'inline-flex', alignItems: 'center', gap: '6px',
                      background: 'rgba(255,255,255,0.06)',
                      border: '1px solid rgba(255,255,255,0.18)',
                      borderRadius: '10px',
                      padding: '12px 22px',
                      fontFamily: FONT, fontWeight: 700, fontSize: '13px', color: 'white',
                      textDecoration: 'none',
                    }}
                  >
                    📱 Text Alma to Expedite
                  </a>
                </div>

                {/* Mini-testimonial for credibility at moment of action */}
                <div style={{
                  marginTop: 14,
                  padding: '10px 12px',
                  background: 'rgba(34,197,94,0.08)',
                  border: '1px solid rgba(34,197,94,0.25)',
                  borderRadius: 10,
                  fontFamily: FONT,
                  fontSize: 11.5,
                  color: 'rgba(255,255,255,0.75)',
                  lineHeight: 1.55,
                }}>
                  <span style={{ color: '#FBBF24' }}>★★★★★</span> “Clicked Get Started Friday, was on a call with Alma Monday, site live Wednesday.” <strong style={{ color: 'rgba(255,255,255,0.9)' }}>— Marcus T., roofing co. owner</strong>
                </div>
              </div>

              {/* Scan another */}
              <button
                onClick={() => { setStep('form'); setProgress(0); setStepIdx(0); setResults(null); }}
                style={{
                  background: 'transparent', border: '1px solid rgba(255,255,255,0.1)',
                  borderRadius: '10px', padding: '10px',
                  fontFamily: FONT, fontSize: '12px', color: 'rgba(255,255,255,0.4)',
                  cursor: 'pointer', width: '100%',
                }}
              >
                ← Scan a different website
              </button>
            </div>
            );
          })()}
        </div>

        {/* Scan line animation */}
        <style>{`
          @keyframes scanLine {
            0% { transform: translateY(-100%); }
            100% { transform: translateY(200%); }
          }
          @keyframes pulse {
            0%, 100% { opacity: 1; }
            50% { opacity: 0.4; }
          }
        `}</style>
      </div>
    </>
  );
}
