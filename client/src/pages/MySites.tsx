/**
 * MySites — user dashboard showing all their generated sites,
 * trial status, product add-ons, and upgrade prompts
 */

import { useState } from 'react';
import { Link } from 'wouter';
import { trpc } from '@/lib/trpc';
import { useAuth } from '@/_core/hooks/useAuth';
import { getLoginUrl } from '@/const';
import {
  Globe, Plus, ExternalLink, Clock, CheckCircle, Zap, Phone, Mail,
  Calendar, BarChart3, MessageSquare, Linkedin, Loader2, ArrowRight, Lock
} from 'lucide-react';

// ─── Product Catalog ──────────────────────────────────────────────────────────

const PRODUCTS = [
  { key: 'chatbot', label: 'AI Chatbot', icon: MessageSquare, color: '#A855F7', desc: 'Captures leads on your site 24/7, answers questions, books appointments' },
  { key: 'phone_caller', label: 'AI Phone Caller', icon: Phone, color: '#3B82F6', desc: 'Calls your leads automatically, qualifies them, and fills your calendar' },
  { key: 'email_automation', label: 'Email Automation', icon: Mail, color: '#22C55E', desc: 'Personalized email sequences that follow up until they reply' },
  { key: 'appointment_setter', label: 'Appointment Setter', icon: Calendar, color: '#F97316', desc: 'Books meetings automatically via SMS, syncs your calendar' },
  { key: 'linkedin_prospector', label: 'LinkedIn Prospector', icon: Linkedin, color: '#0EA5E9', desc: 'Finds ideal clients on LinkedIn and sends personalized outreach' },
];

// ─── Helper ───────────────────────────────────────────────────────────────────

function daysLeft(date: Date | null | undefined): number {
  if (!date) return 0;
  return Math.max(0, Math.ceil((new Date(date).getTime() - Date.now()) / (1000 * 60 * 60 * 24)));
}

// ─── Main Component ───────────────────────────────────────────────────────────

export default function MySites() {
  const { user, isAuthenticated, loading } = useAuth();
  const [activatingSiteId, setActivatingSiteId] = useState<number | null>(null);
  const [activatingProduct, setActivatingProduct] = useState<string | null>(null);

  const { data: sites, isLoading: sitesLoading, refetch: refetchSites } = trpc.builder.getMySites.useQuery(
    undefined,
    { enabled: isAuthenticated }
  );

  const { data: myProducts, refetch: refetchProducts } = trpc.builder.getMyProducts.useQuery(
    undefined,
    { enabled: isAuthenticated }
  );

  const activateProduct = trpc.builder.activateProduct.useMutation({
    onSuccess: () => { refetchProducts(); setActivatingSiteId(null); setActivatingProduct(null); },
  });

  const handleActivate = async (siteId: number, productKey: string) => {
    setActivatingSiteId(siteId);
    setActivatingProduct(productKey);
    await activateProduct.mutateAsync({ siteId, productKey: productKey as any });
  };

  if (loading) {
    return (
      <div style={{ background: '#080810', minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <Loader2 size={32} color="#F97316" style={{ animation: 'spin 1s linear infinite' }} />
        <style>{`@keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }`}</style>
      </div>
    );
  }

  if (!isAuthenticated) {
    return (
      <div style={{ background: '#080810', minHeight: '100vh', paddingTop: '68px' }}>
        <div style={{ maxWidth: '500px', margin: '0 auto', padding: '80px 24px', textAlign: 'center' }}>
          <Lock size={48} color="#F97316" style={{ margin: '0 auto 24px' }} />
          <h2 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 800, fontSize: '28px', color: 'white', margin: '0 0 16px' }}>
            Sign in to view your sites
          </h2>
          <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '16px', color: 'rgba(255,255,255,0.5)', margin: '0 0 32px' }}>
            Your dashboard is waiting. Sign in to manage your websites and AI agents.
          </p>
          <a href={getLoginUrl()} style={{ textDecoration: 'none' }}>
            <button style={{
              padding: '14px 28px', borderRadius: '12px',
              background: 'linear-gradient(135deg, #F97316, #ea580c)', border: 'none', cursor: 'pointer',
              fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: '16px', color: 'white',
              boxShadow: '0 6px 25px rgba(249,115,22,0.4)',
            }}>
              Sign In Free →
            </button>
          </a>
        </div>
      </div>
    );
  }

  return (
    <div style={{ background: '#080810', minHeight: '100vh', paddingTop: '68px' }}>
      <div style={{ maxWidth: '1100px', margin: '0 auto', padding: '60px 24px 80px' }}>

        {/* Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '48px', flexWrap: 'wrap', gap: '16px' }}>
          <div>
            <h1 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 800, fontSize: 'clamp(24px, 4vw, 36px)', color: 'white', margin: '0 0 8px', letterSpacing: '-0.02em' }}>
              My Websites
            </h1>
            <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '16px', color: 'rgba(255,255,255,0.5)', margin: 0 }}>
              Welcome back, {user?.name || 'there'}. Manage your sites and AI agents below.
            </p>
          </div>
          <Link href="/build">
            <button style={{
              padding: '12px 22px', borderRadius: '12px',
              background: 'linear-gradient(135deg, #F97316, #ea580c)', border: 'none', cursor: 'pointer',
              fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: '14px', color: 'white',
              boxShadow: '0 4px 20px rgba(249,115,22,0.4)',
              display: 'flex', alignItems: 'center', gap: '8px',
            }}>
              <Plus size={16} /> Build Another Site
            </button>
          </Link>
        </div>

        {/* Sites list */}
        {sitesLoading ? (
          <div style={{ textAlign: 'center', padding: '60px 0' }}>
            <Loader2 size={32} color="#F97316" style={{ animation: 'spin 1s linear infinite', margin: '0 auto' }} />
          </div>
        ) : !sites || sites.length === 0 ? (
          <div style={{
            textAlign: 'center', padding: '80px 24px',
            background: 'rgba(255,255,255,0.02)', border: '1px dashed rgba(255,255,255,0.1)',
            borderRadius: '24px',
          }}>
            <Globe size={48} color="rgba(255,255,255,0.2)" style={{ margin: '0 auto 20px' }} />
            <h3 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: '22px', color: 'white', margin: '0 0 12px' }}>
              No sites yet
            </h3>
            <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '15px', color: 'rgba(255,255,255,0.4)', margin: '0 0 28px' }}>
              Start your professional website today.
            </p>
            <Link href="/build">
              <button style={{
                padding: '13px 28px', borderRadius: '12px',
                background: 'linear-gradient(135deg, #F97316, #ea580c)', border: 'none', cursor: 'pointer',
                fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: '15px', color: 'white',
              }}>
                Get Started →
              </button>
            </Link>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
            {sites.map(site => {
              const siteProducts = myProducts?.filter(p => p.siteId === site.id) ?? [];
              const activeProductKeys = new Set(siteProducts.map(p => p.productKey));
              const trialDays = daysLeft(site.trialEndsAt);

              return (
                <div key={site.id} style={{
                  background: 'rgba(255,255,255,0.03)',
                  border: '1px solid rgba(255,255,255,0.08)',
                  borderRadius: '20px',
                  overflow: 'hidden',
                }}>
                  {/* Site header */}
                  <div style={{
                    padding: '24px 28px',
                    borderBottom: '1px solid rgba(255,255,255,0.06)',
                    display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px',
                  }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
                      <div style={{
                        width: '44px', height: '44px',
                        background: 'rgba(249,115,22,0.1)', border: '1px solid rgba(249,115,22,0.2)',
                        borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center',
                      }}>
                        <Globe size={20} color="#F97316" />
                      </div>
                      <div>
                        <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: '18px', color: 'white' }}>
                          {site.businessName}
                        </div>
                        <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '13px', color: '#F97316', fontWeight: 500 }}>
                          {site.subdomain}.hawktech.agency
                        </div>
                      </div>
                    </div>
                    <div style={{ display: 'flex', gap: '10px', alignItems: 'center', flexWrap: 'wrap' }}>
                      {/* Status badge */}
                      <div style={{
                        padding: '5px 12px', borderRadius: '100px',
                        background: site.status === 'active' ? 'rgba(34,197,94,0.1)' : 'rgba(249,115,22,0.1)',
                        border: `1px solid ${site.status === 'active' ? 'rgba(34,197,94,0.3)' : 'rgba(249,115,22,0.3)'}`,
                        display: 'flex', alignItems: 'center', gap: '6px',
                      }}>
                        {site.status === 'active' ? (
                          <><span style={{ width: '6px', height: '6px', background: '#22C55E', borderRadius: '50%' }} /><span style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '12px', fontWeight: 600, color: '#22C55E' }}>Live</span></>
                        ) : (
                          <><Loader2 size={10} color="#F97316" style={{ animation: 'spin 1s linear infinite' }} /><span style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '12px', fontWeight: 600, color: '#F97316' }}>Generating</span></>
                        )}
                      </div>
                      {/* Trial badge */}
                      {trialDays > 0 && (
                        <div style={{
                          padding: '5px 12px', borderRadius: '100px',
                          background: 'rgba(59,130,246,0.1)', border: '1px solid rgba(59,130,246,0.2)',
                          display: 'flex', alignItems: 'center', gap: '6px',
                        }}>
                          <Clock size={11} color="#3B82F6" />
                          <span style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '12px', fontWeight: 600, color: '#3B82F6' }}>
                            {trialDays} days free
                          </span>
                        </div>
                      )}
                      {/* View site */}
                      {site.status === 'active' && (
                        <a href={`/sites/${site.subdomain}`} target="_blank" rel="noopener noreferrer" style={{ textDecoration: 'none' }}>
                          <button style={{
                            padding: '8px 16px', borderRadius: '10px',
                            background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.12)',
                            cursor: 'pointer', color: 'white', fontFamily: "'Plus Jakarta Sans', sans-serif",
                            fontWeight: 600, fontSize: '13px',
                            display: 'flex', alignItems: 'center', gap: '6px',
                          }}>
                            <ExternalLink size={13} /> View Site
                          </button>
                        </a>
                      )}
                    </div>
                  </div>

                  {/* AI Agent Add-ons */}
                  <div style={{ padding: '24px 28px' }}>
                    <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: '11px', color: 'rgba(255,255,255,0.6)', marginBottom: '16px', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                      AI Agent Add-Ons — $5/year each · 30-day free trial
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '12px' }}>
                      {PRODUCTS.map(product => {
                        const isActive = activeProductKeys.has(product.key);
                        const productData = siteProducts.find(p => p.productKey === product.key);
                        const days = daysLeft(productData?.trialEndsAt);
                        const ProductIcon = product.icon;
                        const isActivating = activatingSiteId === site.id && activatingProduct === product.key;

                        return (
                          <div key={product.key} style={{
                            padding: '16px', borderRadius: '14px',
                            background: isActive ? `rgba(${product.color === '#A855F7' ? '168,85,247' : product.color === '#3B82F6' ? '59,130,246' : product.color === '#22C55E' ? '34,197,94' : product.color === '#F97316' ? '249,115,22' : '14,165,233'}, 0.08)` : 'rgba(255,255,255,0.03)',
                            border: isActive ? `1px solid ${product.color}40` : '1px solid rgba(255,255,255,0.07)',
                            transition: 'all 0.2s ease',
                          }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '8px' }}>
                              <ProductIcon size={16} color={isActive ? product.color : 'rgba(255,255,255,0.4)'} />
                              <span style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: '13px', color: isActive ? 'white' : 'rgba(255,255,255,0.6)' }}>
                                {product.label}
                              </span>
                            </div>
                            <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '11px', color: 'rgba(255,255,255,0.4)', lineHeight: 1.5, margin: '0 0 12px' }}>
                              {product.desc}
                            </p>
                            {isActive ? (
                              <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                                <CheckCircle size={12} color={product.color} />
                                <span style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '11px', color: product.color, fontWeight: 600 }}>
                                  {productData?.status === 'trial' ? `Trial — ${days} days left` : 'Active'}
                                </span>
                              </div>
                            ) : (
                              <button
                                onClick={() => handleActivate(site.id, product.key)}
                                disabled={isActivating}
                                style={{
                                  width: '100%', padding: '8px', borderRadius: '8px',
                                  background: `${product.color}18`, border: `1px solid ${product.color}40`,
                                  cursor: 'pointer', color: product.color,
                                  fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 600, fontSize: '12px',
                                  display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px',
                                }}
                              >
                                {isActivating ? <Loader2 size={12} style={{ animation: 'spin 1s linear infinite' }} /> : <Zap size={12} />}
                                Get Started
                              </button>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Pricing note */}
        <div style={{
          marginTop: '48px', padding: '28px 32px', borderRadius: '20px',
          background: 'rgba(249,115,22,0.05)', border: '1px solid rgba(249,115,22,0.15)',
          display: 'flex', alignItems: 'flex-start', gap: '16px', flexWrap: 'wrap',
        }}>
          <div style={{ flex: 1, minWidth: '200px' }}>
            <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: '16px', color: 'white', marginBottom: '6px' }}>
              Simple, Transparent Pricing
            </div>
            <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '14px', color: 'rgba(255,255,255,0.5)', lineHeight: 1.7 }}>
              Your website is <strong style={{ color: 'white' }}>professionally hosted</strong> at yourname.hawktech.agency. Each AI agent add-on is <strong style={{ color: '#F97316' }}>$5/year</strong> . Cancel anytime. No contracts.
            </div>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', minWidth: '160px' }}>
            <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '13px', color: 'rgba(255,255,255,0.5)', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <CheckCircle size={13} color="#22C55E" /> Free website hosting
            </div>
            <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '13px', color: 'rgba(255,255,255,0.5)', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <CheckCircle size={13} color="#22C55E" /> Lead capture forms included
            </div>
            <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '13px', color: 'rgba(255,255,255,0.5)', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <CheckCircle size={13} color="#22C55E" /> $5/yr per AI agent add-on
            </div>
            <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '13px', color: 'rgba(255,255,255,0.5)', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <CheckCircle size={13} color="#22C55E" /> 30-day free trial on each
            </div>
          </div>
        </div>
      </div>
      <style>{`@keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }`}</style>
    </div>
  );
}
