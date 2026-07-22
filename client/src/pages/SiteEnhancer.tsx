/**
 * Stage 2: Site Enhancer
 * 10-question optional enhancement flow — all questions skippable
 * Triggered from the success screen after Stage 1 build
 */
import { useState, useRef } from 'react';
import { useParams, useLocation } from 'wouter';
import { trpc } from '@/lib/trpc';
import {
  ArrowRight, ArrowLeft, SkipForward, CheckCircle,
  Palette, MessageSquare, Target, Briefcase, Users,
  Image, Droplets, Shield, Phone, Upload, Loader2,
} from 'lucide-react';

// ─── Types ────────────────────────────────────────────────────────────────────

interface EnhancerAnswers {
  logoUrl?: string;
  style?: 'modern' | 'luxury' | 'bold' | 'minimal';
  tone?: 'professional' | 'friendly' | 'premium' | 'aggressive';
  primaryGoal?: 'leads' | 'calls' | 'bookings' | 'sales';
  services: string[];
  targetAudience?: string;
  imageUrls: string[];
  preferredColors?: string;
  trustElements?: string;
  contactMethod?: 'phone' | 'email' | 'form' | 'chat' | 'text';
}

const INITIAL: EnhancerAnswers = {
  services: [],
  imageUrls: [],
};

// ─── Step Definitions ─────────────────────────────────────────────────────────

const STEPS = [
  { id: 1, title: 'Upload Your Logo', subtitle: 'We\'ll extract your brand colors automatically', icon: Upload },
  { id: 2, title: 'Choose Your Style', subtitle: 'How should your site look and feel?', icon: Palette },
  { id: 3, title: 'Set Your Tone', subtitle: 'How should your copy sound?', icon: MessageSquare },
  { id: 4, title: 'Primary Goal', subtitle: 'What do you most want visitors to do?', icon: Target },
  { id: 5, title: 'Your Services', subtitle: 'What specific services do you offer?', icon: Briefcase },
  { id: 6, title: 'Target Audience', subtitle: 'Who is your ideal customer?', icon: Users },
  { id: 7, title: 'Add Images', subtitle: 'Upload photos or paste image URLs', icon: Image },
  { id: 8, title: 'Brand Colors', subtitle: 'Override the default color palette', icon: Droplets },
  { id: 9, title: 'Trust Elements', subtitle: 'What builds trust with your customers?', icon: Shield },
  { id: 10, title: 'Contact Preference', subtitle: 'How do you prefer to be contacted?', icon: Phone },
];

// ─── Inline styles ────────────────────────────────────────────────────────────

const S = {
  page: { background: '#080810', minHeight: '100vh', paddingTop: '68px' } as React.CSSProperties,
  wrap: { maxWidth: '680px', margin: '0 auto', padding: '60px 24px 80px' } as React.CSSProperties,
  label: { fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '13px', fontWeight: 600, color: 'rgba(255,255,255,0.5)', letterSpacing: '0.08em', textTransform: 'uppercase' as const, marginBottom: '8px' },
  optionGrid: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' } as React.CSSProperties,
  option: (selected: boolean): React.CSSProperties => ({
    padding: '16px 20px', borderRadius: '14px',
    border: selected ? '2px solid #3B82F6' : '1px solid rgba(255,255,255,0.1)',
    background: selected ? 'rgba(59,130,246,0.12)' : 'rgba(255,255,255,0.03)',
    cursor: 'pointer', textAlign: 'left', transition: 'all 0.2s ease',
    fontFamily: "'Plus Jakarta Sans', sans-serif",
  }),
  optionTitle: (selected: boolean): React.CSSProperties => ({
    fontSize: '15px', fontWeight: 700, color: selected ? '#93C5FD' : 'white', marginBottom: '3px',
  }),
  optionSub: { fontSize: '12px', color: 'rgba(255,255,255,0.4)', fontWeight: 500 } as React.CSSProperties,
  input: {
    width: '100%', padding: '14px 18px', borderRadius: '12px',
    background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.12)',
    color: 'white', fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '15px',
    outline: 'none', boxSizing: 'border-box' as const,
  } as React.CSSProperties,
  textarea: {
    width: '100%', padding: '14px 18px', borderRadius: '12px',
    background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.12)',
    color: 'white', fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '15px',
    outline: 'none', resize: 'vertical' as const, minHeight: '100px', boxSizing: 'border-box' as const,
  } as React.CSSProperties,
  tag: (selected: boolean): React.CSSProperties => ({
    padding: '8px 14px', borderRadius: '100px',
    border: selected ? '1px solid #3B82F6' : '1px solid rgba(255,255,255,0.15)',
    background: selected ? 'rgba(59,130,246,0.15)' : 'rgba(255,255,255,0.04)',
    cursor: 'pointer', fontFamily: "'Plus Jakarta Sans', sans-serif",
    fontSize: '13px', fontWeight: 600, color: selected ? '#93C5FD' : 'rgba(255,255,255,0.7)',
    transition: 'all 0.15s ease',
  }),
};

// ─── Main Component ───────────────────────────────────────────────────────────

export default function SiteEnhancer() {
  const { siteId: siteIdParam } = useParams<{ siteId: string }>();
  const siteId = parseInt(siteIdParam ?? '0', 10);
  const [, setLocation] = useLocation();

  const [step, setStep] = useState(0); // 0 = intro
  const [answers, setAnswers] = useState<EnhancerAnswers>(INITIAL);
  const [serviceInput, setServiceInput] = useState('');
  const [imageInput, setImageInput] = useState('');
  const [logoUploading, setLogoUploading] = useState(false);
  const [enhancing, setEnhancing] = useState(false);
  const [done, setDone] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const uploadLogo = trpc.builder.uploadLogo.useMutation();
  const enhanceSite = trpc.builder.enhanceSite.useMutation();
  const siteStatus = trpc.builder.getSiteStatus.useQuery(
    { siteId },
    { enabled: enhancing, refetchInterval: enhancing ? 3000 : false }
  );

  // Watch for completion
  if (enhancing && siteStatus.data?.status === 'active') {
    setEnhancing(false);
    setDone(true);
  }

  const set = <K extends keyof EnhancerAnswers>(key: K, value: EnhancerAnswers[K]) => {
    setAnswers(prev => ({ ...prev, [key]: value }));
  };

  const toggleService = (s: string) => {
    set('services', answers.services.includes(s)
      ? answers.services.filter(x => x !== s)
      : [...answers.services, s]);
  };

  const handleLogoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setLogoUploading(true);
    try {
      const reader = new FileReader();
      reader.onload = async (ev) => {
        const base64 = (ev.target?.result as string).split(',')[1];
        const { url } = await uploadLogo.mutateAsync({ base64, mimeType: file.type, fileName: file.name });
        set('logoUrl', url);
        setLogoUploading(false);
      };
      reader.readAsDataURL(file);
    } catch {
      setLogoUploading(false);
    }
  };

  const handleSubmit = async () => {
    setEnhancing(true);
    try {
      await enhanceSite.mutateAsync({
        siteId,
        ...answers,
        services: answers.services.length > 0 ? answers.services : undefined,
        imageUrls: answers.imageUrls.length > 0 ? answers.imageUrls : undefined,
      });
    } catch (err) {
      console.error(err);
      setEnhancing(false);
    }
  };

  const totalSteps = STEPS.length;
  const progress = step === 0 ? 0 : (step / totalSteps) * 100;

  // ─── Done Screen ──────────────────────────────────────────────────────────────
  if (done) {
    return (
      <div style={S.page}>
        <div style={{ ...S.wrap, textAlign: 'center' }}>
          <div style={{ fontSize: '64px', marginBottom: '24px' }}>✨</div>
          <h1 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 800, fontSize: '36px', color: 'white', marginBottom: '12px' }}>
            Your site just got better.
          </h1>
          <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '17px', color: 'rgba(255,255,255,0.55)', marginBottom: '40px' }}>
            AI has regenerated your site with your preferences applied.
          </p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', maxWidth: '400px', margin: '0 auto' }}>
            <a
              href={`/sites/${siteId}`}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                padding: '16px 28px', borderRadius: '14px',
                background: 'linear-gradient(135deg, #22C55E, #16a34a)',
                textDecoration: 'none', fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontWeight: 800, fontSize: '17px', color: 'white',
                display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px',
              }}
            >
              <ArrowRight size={18} /> View Updated Site
            </a>
            <button
              onClick={() => setLocation(`/editor/${siteId}`)}
              style={{
                padding: '14px 20px', borderRadius: '12px',
                background: 'rgba(59,130,246,0.1)', border: '1px solid rgba(59,130,246,0.3)',
                cursor: 'pointer', fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontWeight: 700, fontSize: '15px', color: '#93C5FD',
              }}
            >
              Advanced Customization →
            </button>
            <button
              onClick={() => setLocation('/my-sites')}
              style={{
                padding: '14px 20px', borderRadius: '12px',
                background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)',
                cursor: 'pointer', fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontWeight: 700, fontSize: '15px', color: 'rgba(255,255,255,0.6)',
              }}
            >
              Go to My Sites
            </button>
          </div>
        </div>
      </div>
    );
  }

  // ─── Enhancing Screen ─────────────────────────────────────────────────────────
  if (enhancing) {
    return (
      <div style={S.page}>
        <div style={{ ...S.wrap, textAlign: 'center' }}>
          <Loader2 size={48} style={{ color: '#3B82F6', animation: 'spin 1s linear infinite', marginBottom: '24px' }} />
          <h1 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 800, fontSize: '30px', color: 'white', marginBottom: '12px' }}>
            Improving your site…
          </h1>
          <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '16px', color: 'rgba(255,255,255,0.5)' }}>
            AI is applying your preferences and regenerating the design.
          </p>
          <style>{`@keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }`}</style>
        </div>
      </div>
    );
  }

  // ─── Intro Screen ─────────────────────────────────────────────────────────────
  if (step === 0) {
    return (
      <div style={S.page}>
        <div style={{ ...S.wrap, textAlign: 'center' }}>
          <div style={{ fontSize: '56px', marginBottom: '24px' }}>🎨</div>
          <h1 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 800, fontSize: '38px', color: 'white', marginBottom: '16px', lineHeight: 1.2 }}>
            Let's Make It Look Amazing
          </h1>
          <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '18px', color: 'rgba(255,255,255,0.55)', marginBottom: '12px', maxWidth: '480px', margin: '0 auto 12px' }}>
            Answer up to 10 optional questions. Skip any you want.
          </p>
          <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '14px', color: 'rgba(255,255,255,0.3)', marginBottom: '48px' }}>
            Takes about 2 minutes. Every answer improves the result.
          </p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', maxWidth: '400px', margin: '0 auto' }}>
            <button
              onClick={() => setStep(1)}
              style={{
                padding: '16px 28px', borderRadius: '14px',
                background: 'linear-gradient(135deg, #3B82F6, #2563EB)',
                border: 'none', cursor: 'pointer',
                fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 800, fontSize: '17px', color: 'white',
                boxShadow: '0 6px 25px rgba(59,130,246,0.35)',
                display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px',
              }}
            >
              Start Improving <ArrowRight size={18} />
            </button>
            <button
              onClick={handleSubmit}
              style={{
                padding: '14px 20px', borderRadius: '12px',
                background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)',
                cursor: 'pointer', fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontWeight: 700, fontSize: '15px', color: 'rgba(255,255,255,0.5)',
              }}
            >
              Skip All — Regenerate Now
            </button>
          </div>
        </div>
      </div>
    );
  }

  // ─── Step Screen ──────────────────────────────────────────────────────────────
  const currentStep = STEPS[step - 1];
  const StepIcon = currentStep.icon;

  const renderStepContent = () => {
    switch (step) {
      case 1: // Logo upload
        return (
          <div>
            <input ref={fileInputRef} type="file" accept="image/*" style={{ display: 'none' }} onChange={handleLogoUpload} />
            {answers.logoUrl ? (
              <div style={{ display: 'flex', alignItems: 'center', gap: '16px', padding: '16px', background: 'rgba(34,197,94,0.06)', border: '1px solid rgba(34,197,94,0.2)', borderRadius: '12px', marginBottom: '16px' }}>
                <img src={answers.logoUrl} alt="Logo" style={{ width: '60px', height: '60px', objectFit: 'contain', borderRadius: '8px' }} />
                <div>
                  <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, color: '#22C55E', fontSize: '14px' }}>✓ Logo uploaded</div>
                  <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '12px', color: 'rgba(255,255,255,0.4)' }}>Colors will be extracted automatically</div>
                </div>
              </div>
            ) : null}
            <button
              onClick={() => fileInputRef.current?.click()}
              disabled={logoUploading}
              style={{
                width: '100%', padding: '20px', borderRadius: '14px',
                border: '2px dashed rgba(255,255,255,0.15)', background: 'rgba(255,255,255,0.03)',
                cursor: 'pointer', fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontWeight: 700, fontSize: '15px', color: 'rgba(255,255,255,0.6)',
                display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px',
              }}
            >
              {logoUploading ? <Loader2 size={18} style={{ animation: 'spin 1s linear infinite' }} /> : <Upload size={18} />}
              {logoUploading ? 'Uploading…' : answers.logoUrl ? 'Upload Different Logo' : 'Click to Upload Logo'}
            </button>
          </div>
        );

      case 2: // Style
        return (
          <div style={S.optionGrid}>
            {([
              { value: 'modern', label: 'Modern', desc: 'Clean, minimal, geometric' },
              { value: 'luxury', label: 'Luxury', desc: 'Dark, gold accents, premium' },
              { value: 'bold', label: 'Bold', desc: 'High contrast, energetic' },
              { value: 'minimal', label: 'Minimal', desc: 'Ultra-clean, elegant' },
            ] as const).map(opt => (
              <button key={opt.value} onClick={() => set('style', opt.value)} style={S.option(answers.style === opt.value)}>
                <div style={S.optionTitle(answers.style === opt.value)}>{opt.label}</div>
                <div style={S.optionSub}>{opt.desc}</div>
              </button>
            ))}
          </div>
        );

      case 3: // Tone
        return (
          <div style={S.optionGrid}>
            {([
              { value: 'professional', label: 'Professional', desc: 'Formal, authoritative' },
              { value: 'friendly', label: 'Friendly', desc: 'Warm, approachable' },
              { value: 'premium', label: 'Premium', desc: 'Exclusive, aspirational' },
              { value: 'aggressive', label: 'Aggressive', desc: 'Direct, results-focused' },
            ] as const).map(opt => (
              <button key={opt.value} onClick={() => set('tone', opt.value)} style={S.option(answers.tone === opt.value)}>
                <div style={S.optionTitle(answers.tone === opt.value)}>{opt.label}</div>
                <div style={S.optionSub}>{opt.desc}</div>
              </button>
            ))}
          </div>
        );

      case 4: // Primary goal
        return (
          <div style={S.optionGrid}>
            {([
              { value: 'leads', label: 'Get Leads', desc: 'Capture contact info' },
              { value: 'calls', label: 'Get Calls', desc: 'Drive phone calls' },
              { value: 'bookings', label: 'Get Bookings', desc: 'Schedule appointments' },
              { value: 'sales', label: 'Make Sales', desc: 'Drive direct purchases' },
            ] as const).map(opt => (
              <button key={opt.value} onClick={() => set('primaryGoal', opt.value)} style={S.option(answers.primaryGoal === opt.value)}>
                <div style={S.optionTitle(answers.primaryGoal === opt.value)}>{opt.label}</div>
                <div style={S.optionSub}>{opt.desc}</div>
              </button>
            ))}
          </div>
        );

      case 5: // Services
        return (
          <div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '16px' }}>
              {answers.services.map(s => (
                <button key={s} onClick={() => toggleService(s)} style={S.tag(true)}>
                  {s} ✕
                </button>
              ))}
            </div>
            <div style={{ display: 'flex', gap: '8px' }}>
              <input
                style={S.input}
                value={serviceInput}
                onChange={e => setServiceInput(e.target.value)}
                onKeyDown={e => {
                  if (e.key === 'Enter' && serviceInput.trim()) {
                    toggleService(serviceInput.trim());
                    setServiceInput('');
                  }
                }}
                placeholder="Type a service and press Enter (e.g. Roof Repair)"
              />
              <button
                onClick={() => { if (serviceInput.trim()) { toggleService(serviceInput.trim()); setServiceInput(''); } }}
                style={{
                  padding: '14px 18px', borderRadius: '12px', background: '#3B82F6',
                  border: 'none', cursor: 'pointer', color: 'white', fontWeight: 700, fontSize: '14px',
                  fontFamily: "'Plus Jakarta Sans', sans-serif", flexShrink: 0,
                }}
              >
                Add
              </button>
            </div>
          </div>
        );

      case 6: // Target audience
        return (
          <textarea
            style={S.textarea}
            value={answers.targetAudience ?? ''}
            onChange={e => set('targetAudience', e.target.value)}
            placeholder="e.g. Homeowners aged 35-60 in the Dallas area who need emergency plumbing services"
          />
        );

      case 7: // Images
        return (
          <div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '16px' }}>
              {answers.imageUrls.map((url, i) => (
                <div key={i} style={{ position: 'relative' }}>
                  <img src={url} alt="" style={{ width: '80px', height: '60px', objectFit: 'cover', borderRadius: '8px', border: '1px solid rgba(255,255,255,0.1)' }} />
                  <button
                    onClick={() => set('imageUrls', answers.imageUrls.filter((_, j) => j !== i))}
                    style={{ position: 'absolute', top: '-6px', right: '-6px', width: '18px', height: '18px', borderRadius: '50%', background: '#EF4444', border: 'none', cursor: 'pointer', color: 'white', fontSize: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                  >✕</button>
                </div>
              ))}
            </div>
            <div style={{ display: 'flex', gap: '8px' }}>
              <input
                style={S.input}
                value={imageInput}
                onChange={e => setImageInput(e.target.value)}
                onKeyDown={e => {
                  if (e.key === 'Enter' && imageInput.trim()) {
                    set('imageUrls', [...answers.imageUrls, imageInput.trim()]);
                    setImageInput('');
                  }
                }}
                placeholder="Paste image URL and press Enter"
              />
              <button
                onClick={() => { if (imageInput.trim()) { set('imageUrls', [...answers.imageUrls, imageInput.trim()]); setImageInput(''); } }}
                style={{
                  padding: '14px 18px', borderRadius: '12px', background: '#3B82F6',
                  border: 'none', cursor: 'pointer', color: 'white', fontWeight: 700, fontSize: '14px',
                  fontFamily: "'Plus Jakarta Sans', sans-serif", flexShrink: 0,
                }}
              >
                Add
              </button>
            </div>
          </div>
        );

      case 8: // Colors
        return (
          <div>
            <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '14px', color: 'rgba(255,255,255,0.4)', marginBottom: '16px' }}>
              Describe your preferred colors or paste hex codes. Leave blank to use the default orange/blue theme.
            </p>
            <input
              style={S.input}
              value={answers.preferredColors ?? ''}
              onChange={e => set('preferredColors', e.target.value)}
              placeholder="e.g. Navy blue and gold (#1E3A5F, #D4AF37)"
            />
          </div>
        );

      case 9: // Trust elements
        return (
          <textarea
            style={S.textarea}
            value={answers.trustElements ?? ''}
            onChange={e => set('trustElements', e.target.value)}
            placeholder="e.g. 500+ 5-star reviews, Licensed & insured, 15 years in business, Money-back guarantee, BBB A+ rated"
          />
        );

      case 10: // Contact method
        return (
          <div style={S.optionGrid}>
            {([
              { value: 'phone', label: 'Phone Call', desc: 'Drive direct calls' },
              { value: 'text', label: 'Text Message', desc: 'SMS-first contact' },
              { value: 'form', label: 'Lead Form', desc: 'Capture info first' },
              { value: 'email', label: 'Email', desc: 'Email-first contact' },
              { value: 'chat', label: 'Live Chat', desc: 'Chat widget' },
            ] as const).map(opt => (
              <button key={opt.value} onClick={() => set('contactMethod', opt.value)} style={S.option(answers.contactMethod === opt.value)}>
                <div style={S.optionTitle(answers.contactMethod === opt.value)}>{opt.label}</div>
                <div style={S.optionSub}>{opt.desc}</div>
              </button>
            ))}
          </div>
        );

      default:
        return null;
    }
  };

  const isLastStep = step === totalSteps;

  return (
    <div style={S.page}>
      {/* Progress bar */}
      <div style={{ position: 'fixed', top: '68px', left: 0, right: 0, height: '3px', background: 'rgba(255,255,255,0.06)', zIndex: 100 }}>
        <div style={{ height: '100%', width: `${progress}%`, background: 'linear-gradient(90deg, #3B82F6, #60A5FA)', transition: 'width 0.4s ease' }} />
      </div>

      <div style={S.wrap}>
        {/* Step header */}
        <div style={{ textAlign: 'center', marginBottom: '48px' }}>
          <div style={{
            width: '56px', height: '56px', borderRadius: '16px',
            background: 'rgba(59,130,246,0.12)', border: '1px solid rgba(59,130,246,0.2)',
            display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 20px',
          }}>
            <StepIcon size={24} color="#60A5FA" />
          </div>
          <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '12px', fontWeight: 700, color: 'rgba(255,255,255,0.3)', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '8px' }}>
            Question {step} of {totalSteps}
          </div>
          <h2 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 800, fontSize: '28px', color: 'white', marginBottom: '8px' }}>
            {currentStep.title}
          </h2>
          <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '15px', color: 'rgba(255,255,255,0.45)' }}>
            {currentStep.subtitle}
          </p>
        </div>

        {/* Step content */}
        <div style={{ marginBottom: '40px' }}>
          {renderStepContent()}
        </div>

        {/* Navigation */}
        <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
          <button
            onClick={() => setStep(s => s - 1)}
            style={{
              padding: '13px 18px', borderRadius: '12px',
              background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)',
              cursor: 'pointer', color: 'rgba(255,255,255,0.5)',
              display: 'flex', alignItems: 'center', gap: '6px',
              fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 600, fontSize: '14px',
            }}
          >
            <ArrowLeft size={15} /> Back
          </button>

          <button
            onClick={() => setStep(s => s + 1)}
            style={{
              padding: '13px 18px', borderRadius: '12px',
              background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)',
              cursor: 'pointer', color: 'rgba(255,255,255,0.35)',
              display: 'flex', alignItems: 'center', gap: '6px',
              fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 600, fontSize: '14px',
            }}
          >
            <SkipForward size={15} /> Skip
          </button>

          <div style={{ flex: 1 }} />

          {isLastStep ? (
            <button
              onClick={handleSubmit}
              style={{
                padding: '14px 28px', borderRadius: '12px',
                background: 'linear-gradient(135deg, #3B82F6, #2563EB)',
                border: 'none', cursor: 'pointer',
                fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 800, fontSize: '16px', color: 'white',
                display: 'flex', alignItems: 'center', gap: '8px',
                boxShadow: '0 6px 25px rgba(59,130,246,0.35)',
              }}
            >
              <CheckCircle size={18} /> Improve My Site
            </button>
          ) : (
            <button
              onClick={() => setStep(s => s + 1)}
              style={{
                padding: '14px 28px', borderRadius: '12px',
                background: 'linear-gradient(135deg, #3B82F6, #2563EB)',
                border: 'none', cursor: 'pointer',
                fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 800, fontSize: '16px', color: 'white',
                display: 'flex', alignItems: 'center', gap: '8px',
              }}
            >
              Next <ArrowRight size={16} />
            </button>
          )}
        </div>

        {/* Submit from any step */}
        {!isLastStep && (
          <div style={{ textAlign: 'center', marginTop: '20px' }}>
            <button
              onClick={handleSubmit}
              style={{
                background: 'none', border: 'none', cursor: 'pointer',
                fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '13px',
                color: 'rgba(255,255,255,0.3)', textDecoration: 'underline',
              }}
            >
              Apply what I've answered so far →
            </button>
          </div>
        )}
      </div>
      <style>{`@keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }`}</style>
    </div>
  );
}
