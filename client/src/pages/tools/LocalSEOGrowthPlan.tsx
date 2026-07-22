/**
 * Local SEO Growth Plan — AI Growth Lab Tool
 * Generates a custom SEO roadmap for local businesses
 */

import { useState } from 'react';
import { Link } from 'wouter';
import { ArrowRight, ArrowLeft, Search, CheckCircle, TrendingUp, Target, Globe, MapPin, Star, ChevronRight } from 'lucide-react';

const STEPS = ['Business Info', 'Current SEO', 'Target Keywords', 'Your SEO Plan'];

const LOCAL_SERVICES = [
  'Plumbing', 'HVAC', 'Electrical', 'Roofing', 'Landscaping', 'Cleaning Services',
  'Pest Control', 'Painting', 'Flooring', 'Remodeling', 'Moving Services', 'Auto Repair',
  'Dentist', 'Chiropractor', 'Physical Therapy', 'Veterinarian', 'Accountant',
  'Attorney / Law Firm', 'Real Estate Agent', 'Mortgage Broker', 'Insurance Agent',
  'Restaurant', 'Salon / Barbershop', 'Gym / Fitness', 'Other',
];

const SEO_ISSUES = [
  { id: 'gmb', label: 'Google Business Profile not optimized', icon: '📍' },
  { id: 'reviews', label: 'Not enough Google reviews', icon: '⭐' },
  { id: 'citations', label: 'Missing local citations (Yelp, BBB, etc.)', icon: '📋' },
  { id: 'content', label: 'No local content / blog posts', icon: '📝' },
  { id: 'speed', label: 'Website loads slowly', icon: '⚡' },
  { id: 'mobile', label: 'Website not mobile-friendly', icon: '📱' },
  { id: 'backlinks', label: 'No local backlinks', icon: '🔗' },
  { id: 'schema', label: 'No structured data / schema markup', icon: '🏷️' },
];

export default function LocalSEOGrowthPlan() {
  const [step, setStep] = useState(0);
  const [form, setForm] = useState({
    businessName: '',
    serviceType: '',
    city: '',
    state: '',
    currentRanking: 'not-ranking',
    hasGMB: false,
    gmbReviews: 0,
    issues: [] as string[],
    targetKeyword1: '',
    targetKeyword2: '',
    targetKeyword3: '',
    email: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const set = (key: string, value: unknown) => setForm(f => ({ ...f, [key]: value }));
  const toggleIssue = (id: string) => setForm(f => ({ ...f, issues: f.issues.includes(id) ? f.issues.filter(x => x !== id) : [...f.issues, id] }));

  const canNext = () => {
    if (step === 0) return form.serviceType !== '' && form.city !== '';
    if (step === 1) return true;
    if (step === 2) return form.targetKeyword1 !== '';
    return true;
  };

  // Generate SEO plan
  const keywords = [
    form.targetKeyword1 || `${form.serviceType} ${form.city}`,
    form.targetKeyword2 || `best ${form.serviceType} in ${form.city}`,
    form.targetKeyword3 || `${form.serviceType} near me`,
    `affordable ${form.serviceType} ${form.city}`,
    `${form.serviceType} ${form.state}`,
    `emergency ${form.serviceType} ${form.city}`,
  ].filter(Boolean);

  const seoScore = Math.max(10, Math.min(85,
    (form.hasGMB ? 20 : 0) +
    Math.min(25, form.gmbReviews * 0.5) +
    (form.currentRanking === 'top3' ? 30 : form.currentRanking === 'top10' ? 20 : form.currentRanking === 'top20' ? 10 : 5) +
    Math.max(0, 20 - form.issues.length * 3)
  ));

  const scoreColor = seoScore >= 60 ? '#10B981' : seoScore >= 35 ? '#F59E0B' : '#EF4444';
  const scoreLabel = seoScore >= 60 ? 'Good' : seoScore >= 35 ? 'Needs Work' : 'Critical';

  const priorities: { title: string; desc: string; impact: string; icon: string }[] = [];
  if (!form.hasGMB) priorities.push({ title: 'Create & Optimize Google Business Profile', desc: 'Your GMB is the #1 local ranking factor. Set it up with photos, hours, services, and posts.', impact: 'Very High', icon: '📍' });
  if (form.gmbReviews < 20) priorities.push({ title: 'Get More Google Reviews', desc: `You have ${form.gmbReviews} reviews. Aim for 50+ to dominate local search. Set up an automated review request system.`, impact: 'Very High', icon: '⭐' });
  if (form.issues.includes('citations')) priorities.push({ title: 'Build Local Citations', desc: 'Get listed on Yelp, BBB, Angi, HomeAdvisor, and 50+ local directories with consistent NAP data.', impact: 'High', icon: '📋' });
  if (form.issues.includes('content')) priorities.push({ title: 'Create Local Service Content', desc: `Write location-specific pages for ${form.city} and surrounding areas. Blog about local topics and services.`, impact: 'High', icon: '📝' });
  if (form.issues.includes('speed')) priorities.push({ title: 'Improve Website Speed', desc: 'Slow sites rank lower. Aim for under 2 seconds load time. Compress images, use CDN, optimize code.', impact: 'Medium', icon: '⚡' });
  if (form.issues.includes('backlinks')) priorities.push({ title: 'Build Local Backlinks', desc: 'Partner with local businesses, sponsor events, join the chamber of commerce, and get featured in local news.', impact: 'High', icon: '🔗' });

  return (
    <div style={{ background: '#080810', minHeight: '100vh', paddingTop: '80px' }}>
      <section style={{ padding: '60px 24px 40px', background: 'linear-gradient(180deg, #0d0d1f 0%, #080810 100%)' }}>
        <div style={{ maxWidth: '800px', margin: '0 auto' }}>
          <Link href="/ai-growth-lab" style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '13px', color: 'rgba(255,255,255,0.4)', textDecoration: 'none', marginBottom: '24px' }}>
            <ArrowLeft size={14} /> Back to AI Growth Lab
          </Link>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', background: 'rgba(139,92,246,0.1)', border: '1px solid rgba(139,92,246,0.25)', borderRadius: '100px', padding: '5px 14px', marginBottom: '20px' }}>
            <Search size={13} color="#8B5CF6" />
            <span style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 600, fontSize: '12px', color: '#8B5CF6' }}>Local SEO Growth Plan</span>
          </div>
          <h1 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 800, fontSize: 'clamp(32px, 5vw, 52px)', lineHeight: 1.1, letterSpacing: '-0.03em', color: 'white', margin: '0 0 16px' }}>
            Get Your Custom <span style={{ background: 'linear-gradient(135deg, #8B5CF6, #a78bfa)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>Local SEO Roadmap</span>
          </h1>
          <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '17px', color: 'rgba(255,255,255,0.55)', lineHeight: 1.7, margin: 0 }}>
            Answer 4 quick questions. Get a prioritized SEO action plan, keyword strategy, and ranking roadmap built for your local market.
          </p>
        </div>
      </section>

      <section style={{ padding: '0 24px 40px' }}>
        <div style={{ maxWidth: '800px', margin: '0 auto' }}>
          <div style={{ display: 'flex', gap: '8px', marginBottom: '8px' }}>
            {STEPS.map((s, i) => (
              <div key={s} style={{ flex: 1, height: '4px', borderRadius: '2px', background: i <= step ? '#8B5CF6' : 'rgba(255,255,255,0.1)', transition: 'background 0.3s' }} />
            ))}
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            {STEPS.map((s, i) => (
              <span key={s} style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '11px', color: i === step ? '#8B5CF6' : 'rgba(255,255,255,0.3)', fontWeight: i === step ? 700 : 400 }}>{s}</span>
            ))}
          </div>
        </div>
      </section>

      <section style={{ padding: '0 24px 80px' }}>
        <div style={{ maxWidth: '800px', margin: '0 auto' }}>
          <div style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '20px', padding: '40px' }}>

            {step === 0 && (
              <div>
                <h2 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: '22px', color: 'white', margin: '0 0 8px' }}>Your Business</h2>
                <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '14px', color: 'rgba(255,255,255,0.45)', margin: '0 0 32px' }}>Tell us what you do and where you serve customers.</p>

                <div style={{ marginBottom: '20px' }}>
                  <label style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '13px', fontWeight: 600, color: 'rgba(255,255,255,0.6)', display: 'block', marginBottom: '8px' }}>Business Name (optional)</label>
                  <input type="text" placeholder="e.g. Smith Plumbing LLC" value={form.businessName} onChange={e => set('businessName', e.target.value)} style={{ width: '100%', padding: '12px 16px', borderRadius: '10px', background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)', color: 'white', fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '14px', outline: 'none', boxSizing: 'border-box' }} />
                </div>

                <div style={{ marginBottom: '20px' }}>
                  <label style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '13px', fontWeight: 600, color: 'rgba(255,255,255,0.6)', display: 'block', marginBottom: '8px' }}>Service Type *</label>
                  <select value={form.serviceType} onChange={e => set('serviceType', e.target.value)} style={{ width: '100%', padding: '12px 16px', borderRadius: '10px', background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)', color: form.serviceType ? 'white' : 'rgba(255,255,255,0.35)', fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '14px', outline: 'none', boxSizing: 'border-box' }}>
                    <option value="" disabled>Select your service type...</option>
                    {LOCAL_SERVICES.map(s => <option key={s} value={s} style={{ background: '#1a1a2e' }}>{s}</option>)}
                  </select>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                  <div>
                    <label style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '13px', fontWeight: 600, color: 'rgba(255,255,255,0.6)', display: 'block', marginBottom: '8px' }}>City *</label>
                    <input type="text" placeholder="e.g. Denver" value={form.city} onChange={e => set('city', e.target.value)} style={{ width: '100%', padding: '12px 16px', borderRadius: '10px', background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)', color: 'white', fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '14px', outline: 'none', boxSizing: 'border-box' }} />
                  </div>
                  <div>
                    <label style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '13px', fontWeight: 600, color: 'rgba(255,255,255,0.6)', display: 'block', marginBottom: '8px' }}>State</label>
                    <input type="text" placeholder="e.g. CO" value={form.state} onChange={e => set('state', e.target.value)} style={{ width: '100%', padding: '12px 16px', borderRadius: '10px', background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)', color: 'white', fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '14px', outline: 'none', boxSizing: 'border-box' }} />
                  </div>
                </div>
              </div>
            )}

            {step === 1 && (
              <div>
                <h2 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: '22px', color: 'white', margin: '0 0 8px' }}>Your Current SEO</h2>
                <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '14px', color: 'rgba(255,255,255,0.45)', margin: '0 0 32px' }}>Tell us where you stand today so we can build the right plan.</p>

                <div style={{ marginBottom: '24px' }}>
                  <label style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '13px', fontWeight: 600, color: 'rgba(255,255,255,0.6)', display: 'block', marginBottom: '12px' }}>Where do you rank for your main keyword?</label>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    {[
                      { id: 'top3', label: 'Top 3 results (Google Map Pack)', icon: '🥇' },
                      { id: 'top10', label: 'Page 1 (positions 4–10)', icon: '🥈' },
                      { id: 'top20', label: 'Page 2 (positions 11–20)', icon: '🥉' },
                      { id: 'not-ranking', label: 'Not ranking / don\'t know', icon: '❓' },
                    ].map(opt => (
                      <button key={opt.id} onClick={() => set('currentRanking', opt.id)} style={{ padding: '12px 16px', borderRadius: '10px', cursor: 'pointer', textAlign: 'left', fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '13.5px', fontWeight: 600, background: form.currentRanking === opt.id ? 'rgba(139,92,246,0.12)' : 'rgba(255,255,255,0.04)', border: form.currentRanking === opt.id ? '1px solid rgba(139,92,246,0.4)' : '1px solid rgba(255,255,255,0.08)', color: form.currentRanking === opt.id ? '#8B5CF6' : 'rgba(255,255,255,0.6)', transition: 'all 0.15s', display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <span style={{ fontSize: '18px' }}>{opt.icon}</span> {opt.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div style={{ marginBottom: '24px' }}>
                  <label style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '13px', fontWeight: 600, color: 'rgba(255,255,255,0.6)', display: 'block', marginBottom: '12px' }}>Google Business Profile</label>
                  <div style={{ display: 'flex', gap: '10px' }}>
                    {[{ val: true, label: 'Yes, I have one' }, { val: false, label: 'No / Not sure' }].map(opt => (
                      <button key={String(opt.val)} onClick={() => set('hasGMB', opt.val)} style={{ flex: 1, padding: '12px 16px', borderRadius: '10px', cursor: 'pointer', fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '13.5px', fontWeight: 600, background: form.hasGMB === opt.val ? 'rgba(139,92,246,0.12)' : 'rgba(255,255,255,0.04)', border: form.hasGMB === opt.val ? '1px solid rgba(139,92,246,0.4)' : '1px solid rgba(255,255,255,0.08)', color: form.hasGMB === opt.val ? '#8B5CF6' : 'rgba(255,255,255,0.6)', transition: 'all 0.15s' }}>
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>

                {form.hasGMB && (
                  <div style={{ marginBottom: '24px' }}>
                    <label style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '13px', fontWeight: 600, color: 'rgba(255,255,255,0.6)', display: 'block', marginBottom: '8px' }}>
                      Google Reviews: <span style={{ color: '#8B5CF6' }}>{form.gmbReviews}</span>
                    </label>
                    <input type="range" min={0} max={500} step={5} value={form.gmbReviews} onChange={e => set('gmbReviews', +e.target.value)} style={{ width: '100%', accentColor: '#8B5CF6' }} />
                  </div>
                )}

                <div>
                  <label style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '13px', fontWeight: 600, color: 'rgba(255,255,255,0.6)', display: 'block', marginBottom: '12px' }}>Known SEO Issues (select all that apply)</label>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
                    {SEO_ISSUES.map(issue => (
                      <button key={issue.id} onClick={() => toggleIssue(issue.id)} style={{ padding: '10px 14px', borderRadius: '9px', cursor: 'pointer', textAlign: 'left', fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '12.5px', fontWeight: 600, background: form.issues.includes(issue.id) ? 'rgba(239,68,68,0.1)' : 'rgba(255,255,255,0.04)', border: form.issues.includes(issue.id) ? '1px solid rgba(239,68,68,0.35)' : '1px solid rgba(255,255,255,0.08)', color: form.issues.includes(issue.id) ? '#EF4444' : 'rgba(255,255,255,0.55)', transition: 'all 0.15s', display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <span>{issue.icon}</span> {issue.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {step === 2 && (
              <div>
                <h2 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: '22px', color: 'white', margin: '0 0 8px' }}>Target Keywords</h2>
                <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '14px', color: 'rgba(255,255,255,0.45)', margin: '0 0 32px' }}>What keywords do you want to rank for? We'll build your content strategy around these.</p>

                <div style={{ marginBottom: '20px' }}>
                  <label style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '13px', fontWeight: 600, color: 'rgba(255,255,255,0.6)', display: 'block', marginBottom: '8px' }}>Primary Keyword *</label>
                  <input type="text" placeholder={`e.g. ${form.serviceType || 'plumber'} ${form.city || 'Denver'}`} value={form.targetKeyword1} onChange={e => set('targetKeyword1', e.target.value)} style={{ width: '100%', padding: '12px 16px', borderRadius: '10px', background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)', color: 'white', fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '14px', outline: 'none', boxSizing: 'border-box' }} />
                </div>
                <div style={{ marginBottom: '20px' }}>
                  <label style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '13px', fontWeight: 600, color: 'rgba(255,255,255,0.6)', display: 'block', marginBottom: '8px' }}>Secondary Keyword (optional)</label>
                  <input type="text" placeholder={`e.g. best ${form.serviceType || 'plumber'} in ${form.city || 'Denver'}`} value={form.targetKeyword2} onChange={e => set('targetKeyword2', e.target.value)} style={{ width: '100%', padding: '12px 16px', borderRadius: '10px', background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)', color: 'white', fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '14px', outline: 'none', boxSizing: 'border-box' }} />
                </div>
                <div>
                  <label style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '13px', fontWeight: 600, color: 'rgba(255,255,255,0.6)', display: 'block', marginBottom: '8px' }}>Tertiary Keyword (optional)</label>
                  <input type="text" placeholder={`e.g. emergency ${form.serviceType || 'plumber'} near me`} value={form.targetKeyword3} onChange={e => set('targetKeyword3', e.target.value)} style={{ width: '100%', padding: '12px 16px', borderRadius: '10px', background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)', color: 'white', fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '14px', outline: 'none', boxSizing: 'border-box' }} />
                </div>
              </div>
            )}

            {step === 3 && (
              <div>
                <div style={{ textAlign: 'center', marginBottom: '36px' }}>
                  <h2 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 800, fontSize: '24px', color: 'white', margin: '0 0 8px' }}>
                    {form.businessName ? `${form.businessName}'s` : 'Your'} Local SEO Growth Plan
                  </h2>
                  <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '14px', color: 'rgba(255,255,255,0.45)', margin: 0 }}>
                    {form.city && form.serviceType ? `Built for ${form.serviceType} in ${form.city}${form.state ? ', ' + form.state : ''}` : 'Your custom SEO roadmap'}
                  </p>
                </div>

                {/* SEO Score */}
                <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '36px' }}>
                  <div style={{ textAlign: 'center', background: 'rgba(255,255,255,0.03)', border: `1px solid ${scoreColor}30`, borderRadius: '20px', padding: '32px 48px' }}>
                    <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 800, fontSize: '72px', color: scoreColor, lineHeight: 1 }}>{seoScore}</div>
                    <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: '16px', color: scoreColor, marginTop: '4px' }}>{scoreLabel}</div>
                    <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '12px', color: 'rgba(255,255,255,0.35)', marginTop: '4px' }}>Local SEO Score</div>
                  </div>
                </div>

                {/* Keywords */}
                <div style={{ marginBottom: '28px' }}>
                  <h3 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: '16px', color: 'white', margin: '0 0 14px' }}>Target Keyword Strategy</h3>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                    {keywords.map((kw, i) => (
                      <span key={i} style={{ padding: '6px 14px', borderRadius: '8px', background: i < 3 ? 'rgba(139,92,246,0.12)' : 'rgba(255,255,255,0.05)', border: i < 3 ? '1px solid rgba(139,92,246,0.3)' : '1px solid rgba(255,255,255,0.08)', fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '13px', fontWeight: 600, color: i < 3 ? '#8B5CF6' : 'rgba(255,255,255,0.5)' }}>
                        {i < 3 ? '🎯 ' : ''}{kw}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Priority Actions */}
                <div style={{ marginBottom: '28px' }}>
                  <h3 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: '16px', color: 'white', margin: '0 0 14px' }}>Priority Actions</h3>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                    {priorities.slice(0, 5).map((p, i) => (
                      <div key={i} style={{ display: 'flex', gap: '14px', alignItems: 'flex-start', padding: '16px 18px', background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.07)', borderRadius: '12px' }}>
                        <span style={{ fontSize: '20px', flexShrink: 0 }}>{p.icon}</span>
                        <div style={{ flex: 1 }}>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
                            <span style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: '14px', color: 'white' }}>{p.title}</span>
                            <span style={{ padding: '2px 8px', borderRadius: '4px', background: p.impact === 'Very High' ? 'rgba(239,68,68,0.15)' : p.impact === 'High' ? 'rgba(249,115,22,0.15)' : 'rgba(245,158,11,0.15)', fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '10px', fontWeight: 700, color: p.impact === 'Very High' ? '#EF4444' : p.impact === 'High' ? '#F97316' : '#F59E0B' }}>{p.impact}</span>
                          </div>
                          <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '12.5px', color: 'rgba(255,255,255,0.5)', margin: 0, lineHeight: 1.5 }}>{p.desc}</p>
                        </div>
                      </div>
                    ))}
                    {priorities.length === 0 && (
                      <div style={{ padding: '20px', background: 'rgba(16,185,129,0.06)', border: '1px solid rgba(16,185,129,0.15)', borderRadius: '12px', textAlign: 'center' }}>
                        <CheckCircle size={24} color="#10B981" style={{ marginBottom: '8px' }} />
                        <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '14px', color: 'rgba(255,255,255,0.7)', margin: 0 }}>Great foundation! Focus on content creation and link building to reach the top 3.</p>
                      </div>
                    )}
                  </div>
                </div>

                {/* CTA */}
                {!submitted ? (
                  <div style={{ background: 'rgba(139,92,246,0.08)', border: '1px solid rgba(139,92,246,0.2)', borderRadius: '16px', padding: '28px' }}>
                    <h3 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: '18px', color: 'white', margin: '0 0 8px' }}>Want Better Business Partners to Execute This Plan?</h3>
                    <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '13.5px', color: 'rgba(255,255,255,0.5)', margin: '0 0 20px' }}>Enter your email and we'll send you this SEO plan plus a custom proposal.</p>
                    <div style={{ display: 'flex', gap: '10px' }}>
                      <input type="email" placeholder="your@email.com" value={form.email} onChange={e => set('email', e.target.value)} style={{ flex: 1, padding: '12px 16px', borderRadius: '10px', background: 'rgba(255,255,255,0.07)', border: '1px solid rgba(255,255,255,0.12)', color: 'white', fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '14px', outline: 'none' }} />
                      <button onClick={() => form.email && setSubmitted(true)} style={{ padding: '12px 24px', borderRadius: '10px', background: 'linear-gradient(135deg, #8B5CF6, #7C3AED)', border: 'none', cursor: 'pointer', fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: '14px', color: 'white', whiteSpace: 'nowrap' }}>
                        Send My SEO Plan
                      </button>
                    </div>
                  </div>
                ) : (
                  <div style={{ background: 'rgba(16,185,129,0.08)', border: '1px solid rgba(16,185,129,0.2)', borderRadius: '16px', padding: '28px', textAlign: 'center' }}>
                    <CheckCircle size={36} color="#10B981" style={{ marginBottom: '12px' }} />
                    <h3 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: '18px', color: 'white', margin: '0 0 8px' }}>SEO Plan Sent!</h3>
                    <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '14px', color: 'rgba(255,255,255,0.5)', margin: '0 0 20px' }}>Check your inbox. Our team will follow up with a custom SEO proposal.</p>
                    <Link href="/request" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '12px 24px', borderRadius: '10px', background: 'linear-gradient(135deg, #8B5CF6, #7C3AED)', fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: '14px', color: 'white', textDecoration: 'none' }}>
                      Book a Strategy Call <ArrowRight size={14} />
                    </Link>
                  </div>
                )}
              </div>
            )}

            {step < 3 && (
              <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '36px', paddingTop: '24px', borderTop: '1px solid rgba(255,255,255,0.07)' }}>
                {step > 0 ? (
                  <button onClick={() => setStep(s => s - 1)} style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '12px 20px', borderRadius: '10px', background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)', cursor: 'pointer', fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 600, fontSize: '14px', color: 'rgba(255,255,255,0.7)' }}>
                    <ArrowLeft size={14} /> Back
                  </button>
                ) : <div />}
                <button onClick={() => canNext() && setStep(s => s + 1)} disabled={!canNext()} style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '12px 28px', borderRadius: '10px', background: canNext() ? 'linear-gradient(135deg, #8B5CF6, #7C3AED)' : 'rgba(255,255,255,0.08)', border: 'none', cursor: canNext() ? 'pointer' : 'not-allowed', fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: '14px', color: canNext() ? 'white' : 'rgba(255,255,255,0.3)', transition: 'all 0.15s' }}>
                  {step === 2 ? 'Generate My SEO Plan' : 'Continue'} <ArrowRight size={14} />
                </button>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
