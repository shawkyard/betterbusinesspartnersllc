/**
 * AI Agents — betterbusinesspartnersllc.com
 * Design: GPS365-inspired — bold impact headline, agent feature grid, 3-step setup, dark CTA
 */

import { useState } from 'react';
import { Link } from 'wouter';
import { Play, ArrowRight, CheckCircle, Phone, Mail, Zap, Bot, Globe, BarChart3, Users, Calendar, MessageSquare, Search, ChevronRight } from 'lucide-react';
import { AnnualBonusBanner } from '@/components/PricingSection';

const ASSETS = {
  heroGraphic: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663573907938/doJSz6onn7XNh5Ld5TMCTT/graphic-hero-agents-UMkPYbNYZYXsHLLwYucSmX.webp',
  phoneAgent: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663573907938/doJSz6onn7XNh5Ld5TMCTT/graphic-phone-agent-ndajERHs9bQafhWv29UVki.webp',
  linkedinAgent: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663573907938/doJSz6onn7XNh5Ld5TMCTT/graphic-linkedin-agent-LTNWyn3SpYhQoVtNPEQbkf.webp',
  emailAgent: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663573907938/doJSz6onn7XNh5Ld5TMCTT/graphic-email-agent-dSXQDwWVDADGFo97Hkyioe.webp',
  resultsDash: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663573907938/doJSz6onn7XNh5Ld5TMCTT/graphic-results-dashboard-C7uztrfEZdb3JfoFKnJJjw.webp',
  chatbotDemo: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663573907938/doJSz6onn7XNh5Ld5TMCTT/graphic-chatbot-demo-gwxxwRMYSM6oKqsLRF48q9.webp',
  automationFlow: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663573907938/doJSz6onn7XNh5Ld5TMCTT/graphic-automation-flow-ZDpo6brDBB3tgQsKCKoMMk.webp',
};

const AGENTS = [
  {
    id: 'phone',
    title: 'AI Phone Caller',
    icon: Phone,
    color: '#F97316',
    bg: '#FFF7ED',
    badge: 'Most Popular',
    thumb: ASSETS.phoneAgent,
    videoSrc: '/manus-storage/agent_phone_5873aabe.mp4',
    tagline: 'Dials 247 prospects per day. Never misses a follow-up.',
    metrics: [{ value: '247', label: 'Calls/day' }, { value: '34%', label: 'Connect rate' }, { value: '12%', label: 'Qualified leads' }],
  },
  {
    id: 'linkedin',
    title: 'LinkedIn Prospector',
    icon: Users,
    color: '#0077B5',
    bg: '#EFF6FF',
    badge: 'Lead Booster',
    thumb: ASSETS.linkedinAgent,
    videoSrc: '/manus-storage/agent_linkedin_aab2ca61.mp4',
    tagline: 'Finds your ideal clients on LinkedIn and starts the conversation.',
    metrics: [{ value: '150', label: 'Requests/day' }, { value: '42%', label: 'Accept rate' }, { value: '18%', label: 'Reply rate' }],
  },
  {
    id: 'email',
    title: 'Email Automation',
    icon: Mail,
    color: '#16A34A',
    bg: '#F0FDF4',
    badge: 'Stop Losing Leads',
    thumb: ASSETS.emailAgent,
    videoSrc: '/manus-storage/agent_email_a4f2b271.mp4',
    tagline: '68% open rates. Personalized at scale.',
    metrics: [{ value: '68%', label: 'Open rate' }, { value: '24%', label: 'Click rate' }, { value: '3x', label: 'Industry avg' }],
  },
  {
    id: 'scrape',
    title: 'Lead Extractor',
    icon: Search,
    color: '#7C3AED',
    bg: '#FAF5FF',
    badge: 'Best Starter Add-On',
    thumb: ASSETS.resultsDash,
    videoSrc: '/manus-storage/agent_scrape_86e0253c.mp4',
    tagline: '500 qualified leads in 4 minutes from any source.',
    metrics: [{ value: '500', label: 'Leads/4 min' }, { value: '94%', label: 'Accuracy' }, { value: '12+', label: 'Sources' }],
  },
  {
    id: 'chatbot',
    title: 'AI Website Chatbot',
    icon: MessageSquare,
    color: '#0EA5E9',
    bg: '#F0F9FF',
    badge: 'Book More Calls',
    thumb: ASSETS.chatbotDemo,
    videoSrc: '/manus-storage/agent_chatbot_140abe5d.mp4',
    tagline: 'Answers questions, qualifies leads, books appointments 24/7.',
    metrics: [{ value: '24/7', label: 'Availability' }, { value: '89%', label: 'Satisfaction' }, { value: '3x', label: 'Lead capture' }],
  },
  {
    id: 'booking',
    title: 'Booking Agent',
    icon: Calendar,
    color: '#DB2777',
    bg: '#FDF2F8',
    badge: 'Fill Your Calendar',
    thumb: ASSETS.automationFlow,
    videoSrc: '/manus-storage/agent_booking_76d2602d.mp4',
    tagline: 'Books appointments directly into your calendar without human intervention.',
    metrics: [{ value: '100%', label: 'Automated' }, { value: '0', label: 'No-shows' }, { value: '2x', label: 'Bookings' }],
  },
];

const STATS = [
  { value: '247', label: 'Calls per day per agent' },
  { value: '68%', label: 'Email open rates' },
  { value: '500', label: 'Leads extracted in 4 min' },
  { value: '24/7', label: 'Always working' },
];

const STEPS = [
  { num: '01', icon: '🔌', title: 'Connect Your Business', desc: 'Tell us about your target customers, your offer, and your CRM. Setup takes under 30 minutes.' },
  { num: '02', icon: '🤖', title: 'Agents Go to Work', desc: 'Your AI agents start prospecting, calling, emailing, and booking — all on autopilot from day one.' },
  { num: '03', icon: '📈', title: 'You Close the Deals', desc: 'You only talk to warm, qualified prospects. Your agents handle everything else.' },
];

function VideoModal({ src, title, onClose }: { src: string; title: string; onClose: () => void }) {
  return (
    <div onClick={onClose} style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.85)', backdropFilter: 'blur(8px)', zIndex: 9999, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '20px' }}>
      <div onClick={e => e.stopPropagation()} style={{ width: '100%', maxWidth: 900 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
          <h3 style={{ color: 'white', fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: '18px', margin: 0 }}>{title}</h3>
          <button onClick={onClose} style={{ background: 'rgba(255,255,255,0.1)', border: '1px solid rgba(255,255,255,0.2)', borderRadius: '8px', color: 'white', cursor: 'pointer', padding: '6px 14px', fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '13px' }}>✕ Close</button>
        </div>
        <video src={src} controls autoPlay style={{ width: '100%', borderRadius: '16px', border: '1px solid rgba(249,115,22,0.3)' }} />
      </div>
    </div>
  );
}

export default function AIAgents() {
  const [modal, setModal] = useState<{ src: string; title: string } | null>(null);

  return (
    <div style={{ background: '#f8f7f4', minHeight: '100vh' }}>
      {/* ── HERO ─────────────────────────────────────────────────────────────── */}
      <section style={{ background: 'white', padding: '5rem 1.5rem 4rem', borderBottom: '1px solid #E5E7EB' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4rem', alignItems: 'center' }} className="grid-cols-1 lg:grid-cols-2">
          <div>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', background: '#FFF7ED', border: '1px solid #FED7AA', borderRadius: '100px', padding: '6px 14px', marginBottom: '1.5rem' }}>
              <span style={{ width: 7, height: 7, background: '#22C55E', borderRadius: '50%', display: 'block' }} />
              <span style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: '13px', color: '#F97316' }}>AI agents running 24/7</span>
            </div>
            <h1 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 900, fontSize: 'clamp(2.25rem, 4.5vw, 3.5rem)', lineHeight: 1.08, letterSpacing: '-0.03em', color: '#111827', margin: '0 0 1.25rem' }}>
              YOUR SALES TEAM IS<br />
              <span style={{ color: '#F97316', fontStyle: 'italic' }}>BLEEDING LEADS.</span><br />
              AI AGENTS STOP<br />THE LEAK.
            </h1>
            <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '1.0625rem', color: '#4B5563', lineHeight: 1.7, margin: '0 0 2rem', maxWidth: 480 }}>
              Phone agents, chatbots, LinkedIn prospectors, email sequences, and lead extractors — all running 24/7 without a salary, benefits, or sick days.
            </p>
            <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
              <Link href="/pricing">
                <button style={{ background: '#F97316', color: 'white', border: 'none', borderRadius: '2rem', padding: '15px 30px', fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 800, fontSize: '16px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px', boxShadow: '0 6px 24px rgba(249,115,22,0.4)', transition: 'all 0.15s ease' }}
                  onMouseEnter={e => { (e.currentTarget as HTMLElement).style.transform = 'translateY(-2px)'; }}
                  onMouseLeave={e => { (e.currentTarget as HTMLElement).style.transform = 'none'; }}>
                  Deploy My Agents <ArrowRight size={16} />
                </button>
              </Link>
              <Link href="/pricing">
                <button style={{ background: 'transparent', color: '#111827', border: '2px solid #E5E7EB', borderRadius: '2rem', padding: '15px 28px', fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: '16px', cursor: 'pointer', transition: 'all 0.15s ease' }}
                  onMouseEnter={e => { (e.currentTarget as HTMLElement).style.borderColor = '#F97316'; (e.currentTarget as HTMLElement).style.color = '#F97316'; }}
                  onMouseLeave={e => { (e.currentTarget as HTMLElement).style.borderColor = '#E5E7EB'; (e.currentTarget as HTMLElement).style.color = '#111827'; }}>
                  See Pricing
                </button>
              </Link>
            </div>
          </div>
          <div>
            <img src={ASSETS.heroGraphic} alt="Better Business Partners AI Agents" style={{ width: '100%', borderRadius: '1.25rem', boxShadow: '0 24px 64px rgba(0,0,0,0.1)', border: '1px solid #E5E7EB' }} />
          </div>
        </div>
      </section>

      {/* ── STAT BAR ─────────────────────────────────────────────────────────── */}
      <div style={{ background: 'white', borderBottom: '1px solid #E5E7EB', padding: '2rem 1.5rem' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1rem', textAlign: 'center' }} className="grid-cols-2 sm:grid-cols-4">
          {STATS.map(stat => (
            <div key={stat.label} style={{ padding: '0.5rem' }}>
              <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 900, fontSize: 'clamp(1.75rem, 3vw, 2.5rem)', color: '#F97316', letterSpacing: '-0.03em', margin: 0 }}>{stat.value}</p>
              <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '13px', color: '#6B7280', fontWeight: 500, marginTop: '4px' }}>{stat.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* ── AGENT GRID ───────────────────────────────────────────────────────── */}
      <section style={{ background: '#f8f7f4', padding: '5rem 1.5rem' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: '12px', letterSpacing: '0.08em', textTransform: 'uppercase', color: '#F97316', marginBottom: '1rem' }}>
              <span style={{ display: 'block', width: '1.5rem', height: '2px', background: '#F97316', borderRadius: '1px' }} />
              Meet Your Team
              <span style={{ display: 'block', width: '1.5rem', height: '2px', background: '#F97316', borderRadius: '1px' }} />
            </div>
            <h2 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 900, fontSize: 'clamp(1.75rem, 3.5vw, 2.75rem)', color: '#111827', letterSpacing: '-0.025em', margin: '0 0 1rem' }}>
              AGENTS THAT <span style={{ color: '#F97316', fontStyle: 'italic' }}>ACTUALLY WORK</span>
            </h2>
            <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '1.0625rem', color: '#6B7280', maxWidth: 480, margin: '0 auto' }}>
              Click any agent to watch a live demo. Each one is ready to deploy in under 30 minutes.
            </p>
          </div>

          <div style={{ marginBottom: '28px' }}>
            <AnnualBonusBanner dark={false} />
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1.5rem' }} className="grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
            {AGENTS.map(agent => (
              <div key={agent.id} style={{ background: 'white', borderRadius: '1.25rem', border: '1.5px solid #E5E7EB', overflow: 'hidden', transition: 'all 0.2s ease' }}
                onMouseEnter={e => { (e.currentTarget as HTMLElement).style.borderColor = agent.color; (e.currentTarget as HTMLElement).style.boxShadow = `0 8px 32px ${agent.color}18`; (e.currentTarget as HTMLElement).style.transform = 'translateY(-4px)'; }}
                onMouseLeave={e => { (e.currentTarget as HTMLElement).style.borderColor = '#E5E7EB'; (e.currentTarget as HTMLElement).style.boxShadow = 'none'; (e.currentTarget as HTMLElement).style.transform = 'none'; }}>
                {/* Thumbnail */}
                <div style={{ position: 'relative', aspectRatio: '16/9', overflow: 'hidden', cursor: 'pointer' }} onClick={() => setModal({ src: agent.videoSrc, title: agent.title })}>
                  <img src={agent.thumb} alt={agent.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  <div style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.25)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <div style={{ width: '52px', height: '52px', background: agent.color, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: `0 4px 20px ${agent.color}60` }}>
                      <Play size={20} color="white" fill="white" style={{ marginLeft: '2px' }} />
                    </div>
                  </div>
                  {agent.badge && (
                    <div style={{ position: 'absolute', top: '10px', left: '10px', background: agent.color, borderRadius: '6px', padding: '3px 10px', fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: '10px', color: 'white', letterSpacing: '0.05em', textTransform: 'uppercase' }}>{agent.badge}</div>
                  )}
                </div>
                {/* Info */}
                <div style={{ padding: '1.25rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '0.5rem' }}>
                    <div style={{ width: '2rem', height: '2rem', background: agent.bg, borderRadius: '0.5rem', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <agent.icon size={16} color={agent.color} />
                    </div>
                    <h3 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 800, fontSize: '15px', color: '#111827', margin: 0 }}>{agent.title}</h3>
                  </div>
                  <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '13px', color: '#6B7280', lineHeight: 1.55, marginBottom: '1rem' }}>{agent.tagline}</p>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '0.5rem' }}>
                    {agent.metrics.map(m => (
                      <div key={m.label} style={{ background: '#f8f7f4', borderRadius: '0.625rem', padding: '0.5rem', textAlign: 'center' }}>
                        <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 900, fontSize: '1rem', color: agent.color, margin: 0 }}>{m.value}</p>
                        <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '11px', color: '#9CA3AF', margin: 0 }}>{m.label}</p>
                      </div>
                    ))}
                  </div>
                  {/* Pricing */}
                  <div style={{ marginTop: '1rem', paddingTop: '1rem', borderTop: '1px solid #E5E7EB', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <div>
                      <span style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 900, fontSize: '18px', color: '#111827' }}>$199</span>
                      <span style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '12px', color: '#6B7280' }}> down + </span>
                      <span style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 800, fontSize: '15px', color: '#F97316' }}>$99/mo</span>
                    </div>
                    <a href="/pricing" style={{ background: '#F97316', color: 'white', border: 'none', borderRadius: '2rem', padding: '8px 18px', fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: '13px', cursor: 'pointer', textDecoration: 'none' }}>Add This Agent →</a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 3-STEP SETUP ─────────────────────────────────────────────────────── */}
      <section style={{ background: 'white', padding: '5rem 1.5rem' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: '12px', letterSpacing: '0.08em', textTransform: 'uppercase', color: '#F97316', marginBottom: '1rem' }}>
              <span style={{ display: 'block', width: '1.5rem', height: '2px', background: '#F97316', borderRadius: '1px' }} />
              Simple Setup
              <span style={{ display: 'block', width: '1.5rem', height: '2px', background: '#F97316', borderRadius: '1px' }} />
            </div>
            <h2 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 900, fontSize: 'clamp(1.75rem, 3.5vw, 2.75rem)', color: '#111827', letterSpacing: '-0.025em', margin: '0 0 1rem' }}>
              DEPLOYED IN <span style={{ color: '#F97316' }}>3 STEPS</span>
            </h2>
            <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '1.0625rem', color: '#6B7280', maxWidth: 480, margin: '0 auto' }}>
              No technical knowledge required. We handle everything.
            </p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '2rem' }} className="grid-cols-1 md:grid-cols-3">
            {STEPS.map((step, i) => (
              <div key={i} style={{ background: '#f8f7f4', borderRadius: '1.25rem', padding: '2rem', border: '1.5px solid #E5E7EB', transition: 'all 0.2s ease' }}
                onMouseEnter={e => { (e.currentTarget as HTMLElement).style.borderColor = '#F97316'; (e.currentTarget as HTMLElement).style.boxShadow = '0 8px 32px rgba(249,115,22,0.1)'; (e.currentTarget as HTMLElement).style.transform = 'translateY(-4px)'; }}
                onMouseLeave={e => { (e.currentTarget as HTMLElement).style.borderColor = '#E5E7EB'; (e.currentTarget as HTMLElement).style.boxShadow = 'none'; (e.currentTarget as HTMLElement).style.transform = 'none'; }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '1rem' }}>
                  <div style={{ width: '2.75rem', height: '2.75rem', background: '#F97316', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                    <span style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 900, fontSize: '14px', color: 'white' }}>{step.num}</span>
                  </div>
                  <span style={{ fontSize: '28px' }}>{step.icon}</span>
                </div>
                <h3 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 800, fontSize: '1.125rem', color: '#111827', marginBottom: '0.75rem' }}>{step.title}</h3>
                <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '0.9375rem', color: '#6B7280', lineHeight: 1.65 }}>{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>


      {/* ── NOT A CHATBOT — HYPERAGENT-INSPIRED ─────────────────────────────── */}
      <section style={{ background: 'linear-gradient(160deg, #0a0a14 0%, #0f1a2e 55%, #1a0a05 100%)', padding: '5rem 1.5rem' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', background: 'rgba(249,115,22,0.1)', border: '1px solid rgba(249,115,22,0.25)', borderRadius: '100px', padding: '6px 16px', marginBottom: '1.5rem' }}>
              <span style={{ width: 7, height: 7, background: '#22C55E', borderRadius: '50%', display: 'inline-block' }} />
              <span style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: '13px', color: '#F97316' }}>Powered by BBP AI Agents</span>
            </div>
            <h2 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 900, fontSize: 'clamp(2rem, 4vw, 3.25rem)', color: 'white', letterSpacing: '-0.03em', lineHeight: 1.1, margin: '0 0 1.25rem' }}>
              Not a chatbot.<br />
              <span style={{ background: 'linear-gradient(135deg, #F97316, #fb923c)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>Weeks of work. Overnight.</span>
            </h2>
            <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '1.125rem', color: 'rgba(255,255,255,0.65)', maxWidth: 640, margin: '0 auto', lineHeight: 1.7 }}>
              Our AI agents autonomously browse websites, pull and analyze data, generate content, create interactive apps, and work inside your existing tools — 24/7, without a salary.
            </p>
          </div>
          {/* 3 Use Case Cards */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1.5rem' }} className="grid-cols-1 md:grid-cols-3">
            {[
              {
                num: '01',
                title: 'Technical Recruiting',
                color: '#F97316',
                icon: '🎯',
                tagline: 'Sourced, evaluated, and drafted personalized outreach for 27 candidates — overnight.',
                steps: [
                  'Extracted role requirements, must-have skills, and team context from the job description.',
                  'Searched LinkedIn, GitHub, and Google Scholar to build a ranked candidate list.',
                  'Built a Talent Scout app with match scores, skills breakdowns, and side-by-side comparisons.',
                  'Drafted personalized outreach emails for each candidate — ready to send in one click.',
                ],
              },
              {
                num: '02',
                title: 'Chief of Staff',
                color: '#6366F1',
                icon: '📊',
                tagline: 'Pulled overnight metrics, flagged urgent issues, and compiled a decision-ready morning brief by 7 AM.',
                steps: [
                  'Connected to Shopify, HubSpot, and Gmail to pull overnight revenue and pipeline updates.',
                  'Scanned Slack channels and calendar to surface urgent threads and scheduling conflicts.',
                  'Searched the web for competitor pricing changes and industry coverage.',
                  'Compiled a Morning Brief with key metrics, prioritized actions, and a structured daily schedule.',
                ],
              },
              {
                num: '03',
                title: 'Growth Marketing',
                color: '#22C55E',
                icon: '🚀',
                tagline: 'Planned a full out-of-home campaign — mapping inventory, scoring placements, and mocking up creative.',
                steps: [
                  'Pulled available billboard inventory and plotted locations on an interactive map.',
                  'Analyzed traffic volume and commute patterns to rank placements by expected impressions.',
                  'Captured Street View shots of top-ranked placements from multiple angles.',
                  'Overlaid creative onto each image and compiled a Campaign Planner with budget optimizer.',
                ],
              },
            ].map((card) => (
              <div key={card.num} style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '1.25rem', padding: '2rem', transition: 'all 0.25s ease' }}
                onMouseEnter={e => { (e.currentTarget as HTMLElement).style.borderColor = card.color + '55'; (e.currentTarget as HTMLElement).style.background = 'rgba(255,255,255,0.06)'; (e.currentTarget as HTMLElement).style.transform = 'translateY(-4px)'; }}
                onMouseLeave={e => { (e.currentTarget as HTMLElement).style.borderColor = 'rgba(255,255,255,0.08)'; (e.currentTarget as HTMLElement).style.background = 'rgba(255,255,255,0.04)'; (e.currentTarget as HTMLElement).style.transform = 'none'; }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '1rem' }}>
                  <div style={{ width: '2.5rem', height: '2.5rem', background: card.color + '22', border: `1px solid ${card.color}44`, borderRadius: '0.75rem', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '18px' }}>{card.icon}</div>
                  <div>
                    <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: '11px', color: card.color, letterSpacing: '0.08em', textTransform: 'uppercase' }}>{card.num}</div>
                    <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 800, fontSize: '16px', color: 'white' }}>{card.title}</div>
                  </div>
                </div>
                <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '13.5px', color: 'rgba(255,255,255,0.55)', lineHeight: 1.6, marginBottom: '1.25rem', fontStyle: 'italic' }}>{card.tagline}</p>
                <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.625rem' }}>
                  {card.steps.map((step, i) => (
                    <li key={i} style={{ display: 'flex', gap: '10px', alignItems: 'flex-start' }}>
                      <span style={{ width: '18px', height: '18px', background: card.color + '22', border: `1px solid ${card.color}44`, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, marginTop: '2px' }}>
                        <span style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 800, fontSize: '9px', color: card.color }}>{i + 1}</span>
                      </span>
                      <span style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '13px', color: 'rgba(255,255,255,0.6)', lineHeight: 1.55 }}>{step}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── LEARNS YOUR BUSINESS ─────────────────────────────────────────────── */}
      <section style={{ background: '#f8f7f4', padding: '5rem 1.5rem' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '5rem', alignItems: 'center' }} className="grid-cols-1 lg:grid-cols-2">
            <div>
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: '12px', letterSpacing: '0.08em', textTransform: 'uppercase', color: '#F97316', marginBottom: '1.25rem' }}>
                <span style={{ display: 'block', width: '1.5rem', height: '2px', background: '#F97316', borderRadius: '1px' }} />
                Self-Improvement
              </div>
              <h2 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 900, fontSize: 'clamp(1.75rem, 3.5vw, 2.75rem)', color: '#111827', letterSpacing: '-0.025em', lineHeight: 1.1, margin: '0 0 1.25rem' }}>
                Learns the nuances of<br /><span style={{ color: '#F97316' }}>your business</span>
              </h2>
              <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '1.0625rem', color: '#4B5563', lineHeight: 1.7, marginBottom: '2rem' }}>
                Every session makes the next one better. Our agents generate new skills and memories worth retaining — silently accumulating knowledge about your business without requiring explicit training.
              </p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                {[
                  { icon: '💼', title: 'Evaluate deals like a top-tier investor', desc: 'The agent learns your scoring rubric, evaluation framework, and risk taxonomy — producing due diligence reports in your format, with your weighting.' },
                  { icon: '🎨', title: "Your brand's voice, style, and identity", desc: 'The agent internalizes your brand guidelines, color palette, and tone — producing landing pages, campaign assets, and email sequences ready for market.' },
                  { icon: '📊', title: 'Answers that reflect your actual data', desc: 'The agent codifies your metric definitions and business logic. Ask a question, get analysis grounded in your actual data model.' },
                ].map((item, i) => (
                  <div key={i} style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start', background: 'white', borderRadius: '1rem', padding: '1.25rem', border: '1.5px solid #E5E7EB', transition: 'all 0.2s ease' }}
                    onMouseEnter={e => { (e.currentTarget as HTMLElement).style.borderColor = '#F97316'; (e.currentTarget as HTMLElement).style.boxShadow = '0 4px 20px rgba(249,115,22,0.1)'; }}
                    onMouseLeave={e => { (e.currentTarget as HTMLElement).style.borderColor = '#E5E7EB'; (e.currentTarget as HTMLElement).style.boxShadow = 'none'; }}>
                    <span style={{ fontSize: '24px', flexShrink: 0 }}>{item.icon}</span>
                    <div>
                      <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 800, fontSize: '15px', color: '#111827', marginBottom: '0.375rem' }}>{item.title}</div>
                      <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '13.5px', color: '#6B7280', lineHeight: 1.6 }}>{item.desc}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <div style={{ background: 'linear-gradient(160deg, #0a0a14 0%, #0f1a2e 100%)', borderRadius: '1.5rem', padding: '2.5rem', border: '1px solid rgba(255,255,255,0.08)' }}>
                <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: '13px', color: '#F97316', letterSpacing: '0.06em', textTransform: 'uppercase', marginBottom: '1.5rem' }}>Agent Memory Bank</div>
                {[
                  { label: 'Brand Voice & Tone', value: 'Loaded', color: '#22C55E' },
                  { label: 'Scoring Rubric (5-factor)', value: 'Active', color: '#22C55E' },
                  { label: 'CRM Schema Mapping', value: 'Synced', color: '#22C55E' },
                  { label: 'Competitor Intelligence', value: 'Updating...', color: '#F97316' },
                  { label: 'ICP Profile (Top 1%)', value: 'Loaded', color: '#22C55E' },
                  { label: 'Outreach Templates', value: '47 saved', color: '#6366F1' },
                ].map((item, i) => (
                  <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0.875rem 1rem', background: 'rgba(255,255,255,0.04)', borderRadius: '0.75rem', marginBottom: '0.625rem', border: '1px solid rgba(255,255,255,0.06)' }}>
                    <span style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '13.5px', color: 'rgba(255,255,255,0.7)', fontWeight: 600 }}>{item.label}</span>
                    <span style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '12px', color: item.color, fontWeight: 700, display: 'flex', alignItems: 'center', gap: '6px' }}>
                      <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: item.color, display: 'inline-block' }} />
                      {item.value}
                    </span>
                  </div>
                ))}
                <div style={{ marginTop: '1.5rem', padding: '1rem', background: 'rgba(249,115,22,0.1)', borderRadius: '0.75rem', border: '1px solid rgba(249,115,22,0.2)' }}>
                  <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '12px', color: '#F97316', fontWeight: 700, marginBottom: '0.375rem' }}>LAST SESSION RESULT</div>
                  <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '13px', color: 'rgba(255,255,255,0.6)', lineHeight: 1.5 }}>Generated 12 new outreach sequences, identified 3 new competitor moves, and updated ICP scoring model with 94% confidence.</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── FROM AGENT TO TEAM INFRASTRUCTURE ───────────────────────────────── */}
      <section style={{ background: 'white', padding: '5rem 1.5rem' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: '12px', letterSpacing: '0.08em', textTransform: 'uppercase', color: '#F97316', marginBottom: '1rem' }}>
              <span style={{ display: 'block', width: '1.5rem', height: '2px', background: '#F97316', borderRadius: '1px' }} />
              Deploy & Orchestrate
              <span style={{ display: 'block', width: '1.5rem', height: '2px', background: '#F97316', borderRadius: '1px' }} />
            </div>
            <h2 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 900, fontSize: 'clamp(1.75rem, 3.5vw, 2.75rem)', color: '#111827', letterSpacing: '-0.025em', margin: '0 0 1rem' }}>
              From agent to <span style={{ color: '#F97316' }}>team infrastructure</span>
            </h2>
            <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '1.0625rem', color: '#6B7280', maxWidth: 560, margin: '0 auto', lineHeight: 1.7 }}>
              Deploy agents everywhere your team already works. Then oversee your entire fleet — track results, evaluate quality, and optimize with every run.
            </p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '2rem' }} className="grid-cols-1 md:grid-cols-3">
            {[
              {
                icon: '🏗️',
                title: 'Build Your Team',
                color: '#F97316',
                desc: 'Save agents with a persistent configuration — system prompt, tool access, skills, memories, and budget limits — building the foundation for every run.',
                features: ['Custom system prompts', 'Tool & API access controls', 'Budget limits per agent', 'Persistent memory'],
              },
              {
                icon: '🔗',
                title: 'Invocable by Your Org',
                color: '#6366F1',
                desc: 'Once created, anyone on your team can run an agent through Slack, a scheduled job, or wherever your team already works — with all its skills and memory intact.',
                features: ['Slack integration', 'Scheduled cron jobs', 'API invocation', 'Shared team access'],
              },
              {
                icon: '📡',
                title: 'Agent Command Center',
                color: '#22C55E',
                desc: 'Full oversight on every agent. Evaluate output quality with configurable rubrics. Track usage, cost, and performance across the fleet.',
                features: ['Quality rubric scoring', 'Cost & usage tracking', 'A/B test performance', 'Fleet-wide analytics'],
              },
            ].map((card, i) => (
              <div key={i} style={{ background: '#f8f7f4', borderRadius: '1.25rem', padding: '2rem', border: '1.5px solid #E5E7EB', transition: 'all 0.2s ease' }}
                onMouseEnter={e => { (e.currentTarget as HTMLElement).style.borderColor = card.color; (e.currentTarget as HTMLElement).style.boxShadow = `0 8px 32px ${card.color}18`; (e.currentTarget as HTMLElement).style.transform = 'translateY(-4px)'; }}
                onMouseLeave={e => { (e.currentTarget as HTMLElement).style.borderColor = '#E5E7EB'; (e.currentTarget as HTMLElement).style.boxShadow = 'none'; (e.currentTarget as HTMLElement).style.transform = 'none'; }}>
                <div style={{ fontSize: '32px', marginBottom: '1rem' }}>{card.icon}</div>
                <h3 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 800, fontSize: '1.125rem', color: '#111827', marginBottom: '0.75rem' }}>{card.title}</h3>
                <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '0.9375rem', color: '#6B7280', lineHeight: 1.65, marginBottom: '1.25rem' }}>{card.desc}</p>
                <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                  {card.features.map((f, j) => (
                    <li key={j} style={{ display: 'flex', alignItems: 'center', gap: '8px', fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '13px', color: '#374151', fontWeight: 600 }}>
                      <span style={{ width: '16px', height: '16px', background: card.color + '22', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                        <span style={{ width: '6px', height: '6px', background: card.color, borderRadius: '50%', display: 'block' }} />
                      </span>
                      {f}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── DARK CTA ─────────────────────────────────────────────────────────── */}
      <section style={{ background: '#111827', padding: '5rem 1.5rem', textAlign: 'center' }}>
        <div style={{ maxWidth: 700, margin: '0 auto' }}>
          <h2 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 900, fontSize: 'clamp(2rem, 4vw, 3rem)', color: 'white', letterSpacing: '-0.025em', lineHeight: 1.1, marginBottom: '1rem' }}>
            STOP LOSING LEADS TO <span style={{ color: '#F97316', fontStyle: 'italic' }}>COMPETITORS.</span>
          </h2>
          <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '1.125rem', color: 'rgba(255,255,255,0.7)', marginBottom: '2.5rem' }}>
            Your competitors are already using AI. Don't get left behind.
          </p>
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link href="/pricing">
              <button style={{ background: '#F97316', color: 'white', border: 'none', borderRadius: '2rem', padding: '16px 32px', fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 800, fontSize: '16px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px', boxShadow: '0 6px 24px rgba(249,115,22,0.4)', transition: 'all 0.15s ease' }}
                onMouseEnter={e => { (e.currentTarget as HTMLElement).style.transform = 'translateY(-2px)'; }}
                onMouseLeave={e => { (e.currentTarget as HTMLElement).style.transform = 'none'; }}>
                Deploy My Agents <ArrowRight size={16} />
              </button>
            </Link>
            <Link href="/pricing">
              <button style={{ background: 'transparent', color: 'white', border: '2px solid rgba(255,255,255,0.3)', borderRadius: '2rem', padding: '16px 32px', fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: '16px', cursor: 'pointer', transition: 'all 0.15s ease' }}
                onMouseEnter={e => { (e.currentTarget as HTMLElement).style.borderColor = 'white'; }}
                onMouseLeave={e => { (e.currentTarget as HTMLElement).style.borderColor = 'rgba(255,255,255,0.3)'; }}>
                See Pricing
              </button>
            </Link>
          </div>
        </div>
      </section>
      {modal && <VideoModal src={modal.src} title={modal.title} onClose={() => setModal(null)} />}
    </div>
  );
}
