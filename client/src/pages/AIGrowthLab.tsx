/**
 * AI Growth Lab — Better Business Partners LLC
 * "The AI Growth Lab lets you test premium AI business tools, explore growth systems,
 * and discover what AI can build for your company."
 */

import { useState } from 'react';
import { Link } from 'wouter';
import {
  Bot, Globe, BarChart3, Zap, Phone, Mail, Search, Calculator,
  ArrowRight, ChevronRight, Star, TrendingUp, Target, Clock,
  Shield, Cpu, Layers, Users, Briefcase, DollarSign, Rocket,
  CheckCircle, Play, Sparkles, Brain, Building2
} from 'lucide-react';

// ── Role definitions ──────────────────────────────────────────────────────────
const ROLES = [
  { id: 'owner', label: 'Owner / CEO', icon: '👑', focus: 'Revenue, growth, time savings, better systems' },
  { id: 'sales', label: 'Sales Leader', icon: '🎯', focus: 'Pipeline, follow-up, higher close rates' },
  { id: 'marketing', label: 'Marketing Leader', icon: '📣', focus: 'Campaigns, SEO, landing pages, conversion' },
  { id: 'ops', label: 'Operations Leader', icon: '⚙️', focus: 'Automation, workflow efficiency, process consistency' },
  { id: 'founder', label: 'Founder / Builder', icon: '🚀', focus: 'MVPs, AI tools, go-to-market systems' },
];

// ── Industry definitions ──────────────────────────────────────────────────────
const INDUSTRIES = [
  { id: 'local', label: 'Local Services', icon: '🏠' },
  { id: 'contractor', label: 'Contractors', icon: '🔨' },
  { id: 'mortgage', label: 'Mortgage / Real Estate', icon: '🏡' },
  { id: 'financial', label: 'Financial Services', icon: '💼' },
  { id: 'retail', label: 'Retail / E-commerce', icon: '🛍️' },
  { id: 'professional', label: 'Professional Services', icon: '⚖️' },
  { id: 'saas', label: 'SaaS / Technology', icon: '💻' },
  { id: 'healthcare', label: 'Healthcare / Wellness', icon: '🏥' },
  { id: 'agency', label: 'Agency / Consultant', icon: '📊' },
  { id: 'startup', label: 'Startup / Founder', icon: '🌱' },
];

// ── Tools ─────────────────────────────────────────────────────────────────────
const TOOLS = [
  {
    id: 'roi-calculator',
    title: 'Website ROI Calculator',
    badge: 'Most Popular',
    badgeColor: '#F97316',
    desc: 'Calculate exactly how much revenue your website should be generating — and how much you\'re leaving on the table.',
    icon: <Calculator size={22} />,
    color: '#F97316',
    href: '/tools/website-roi-calculator',
    category: 'Revenue Intelligence',
    time: '3 min',
    tags: ['Revenue', 'Conversion', 'ROI'],
  },
  {
    id: 'landing-page',
    title: 'Landing Page Builder',
    badge: 'AI-Powered',
    badgeColor: '#3B82F6',
    desc: 'Generate a complete landing page outline for your highest-value audience — headline, sections, CTAs, and copy.',
    icon: <Globe size={22} />,
    color: '#3B82F6',
    href: '/tools/landing-page-builder',
    category: 'Website Intelligence',
    time: '5 min',
    tags: ['Landing Pages', 'Conversion', 'Copy'],
  },
  {
    id: 'sales-email',
    title: 'Sales Email Intelligence Generator',
    badge: 'New',
    badgeColor: '#10B981',
    desc: 'Generate high-converting sales emails tailored to your industry, audience, and offer — ready to send.',
    icon: <Mail size={22} />,
    color: '#10B981',
    href: '/tools/sales-email-generator',
    category: 'Sales Intelligence',
    time: '4 min',
    tags: ['Email', 'Sales', 'Outreach'],
  },
  {
    id: 'seo-plan',
    title: 'Local SEO Growth Plan',
    badge: 'High Impact',
    badgeColor: '#8B5CF6',
    desc: 'Get a custom SEO roadmap for your local market — keywords, content strategy, and ranking opportunities.',
    icon: <Search size={22} />,
    color: '#8B5CF6',
    href: '/tools/local-seo-growth-plan',
    category: 'Visibility Intelligence',
    time: '4 min',
    tags: ['SEO', 'Local', 'Traffic'],
  },
  {
    id: 'chatbot-planner',
    title: 'AI Chatbot Planner',
    badge: 'Interactive',
    badgeColor: '#EC4899',
    desc: 'Map out a complete AI chatbot system for your business — flows, triggers, responses, and lead capture.',
    icon: <Bot size={22} />,
    color: '#EC4899',
    href: '/tools/ai-chatbot-planner',
    category: 'AI Agent Intelligence',
    time: '5 min',
    tags: ['Chatbot', 'AI', 'Automation'],
  },
  {
    id: 'ai-system-planner',
    title: 'AI Business System Planner',
    badge: 'Premium',
    badgeColor: '#F59E0B',
    desc: 'Design a complete AI system for your business — agents, automations, workflows, and integration points.',
    icon: <Brain size={22} />,
    color: '#F59E0B',
    href: '/tools/ai-business-system-planner',
    category: 'AI Strategy Intelligence',
    time: '6 min',
    tags: ['AI Systems', 'Strategy', 'Automation'],
  },
  {
    id: 'lead-gen-agent',
    title: 'Lead Generation Agent Planner',
    badge: 'AI-Powered',
    badgeColor: '#06B6D4',
    desc: 'Plan a complete AI lead generation system — targeting, outreach sequences, and qualification flows.',
    icon: <Target size={22} />,
    color: '#06B6D4',
    href: '/tools/lead-gen-agent-planner',
    category: 'Lead Intelligence',
    time: '5 min',
    tags: ['Lead Gen', 'AI Agent', 'Outreach'],
  },
  {
    id: 'automation-roi',
    title: 'Automation ROI Calculator',
    badge: 'Quick Win',
    badgeColor: '#84CC16',
    desc: 'Calculate how much time and money you\'re losing to manual work — and what AI automation is worth.',
    icon: <Zap size={22} />,
    color: '#84CC16',
    href: '/tools/automation-roi-calculator',
    category: 'Automation Intelligence',
    time: '3 min',
    tags: ['Automation', 'ROI', 'Efficiency'],
  },
  {
    id: 'phone-agent',
    title: 'AI Phone Agent Planner',
    badge: 'Enterprise',
    badgeColor: '#F97316',
    desc: 'Design an AI phone agent that handles inbound calls, qualifies leads, and books appointments 24/7.',
    icon: <Phone size={22} />,
    color: '#F97316',
    href: '/tools/ai-phone-agent-planner',
    category: 'AI Agent Intelligence',
    time: '5 min',
    tags: ['Phone Agent', 'AI', 'Lead Capture'],
  },
  {
    id: 'growth-audit',
    title: 'Website Growth Audit',
    badge: 'Diagnostic',
    badgeColor: '#EF4444',
    desc: 'Score your website across 8 growth dimensions — conversion, SEO, speed, trust, and AI readiness.',
    icon: <BarChart3 size={22} />,
    color: '#EF4444',
    href: '/tools/website-growth-audit',
    category: 'Website Intelligence',
    time: '4 min',
    tags: ['Audit', 'Score', 'Growth'],
  },
  {
    id: 'follow-up',
    title: 'Follow-Up Sequence Builder',
    badge: 'Sales Booster',
    badgeColor: '#10B981',
    desc: 'Build a complete multi-touch follow-up sequence — emails, texts, and timing — for any sales scenario.',
    icon: <TrendingUp size={22} />,
    color: '#10B981',
    href: '/tools/follow-up-sequence-builder',
    category: 'Sales Intelligence',
    time: '5 min',
    tags: ['Follow-Up', 'Sequences', 'Sales'],
  },
  {
    id: 'lead-qualifier',
    title: 'Lead Qualification Scorecard',
    badge: 'Sales Intelligence',
    badgeColor: '#8B5CF6',
    desc: 'Create a custom lead scoring system that tells your team exactly which leads to prioritize.',
    icon: <CheckCircle size={22} />,
    color: '#8B5CF6',
    href: '/tools/lead-qualification-scorecard',
    category: 'Sales Intelligence',
    time: '4 min',
    tags: ['Lead Scoring', 'Qualification', 'Sales'],
  },
];

// ── Score Cards ───────────────────────────────────────────────────────────────
const SCORE_CARDS = [
  { label: 'Website Conversion Score', value: '?', color: '#F97316', icon: <Globe size={16} /> },
  { label: 'Lead Capture Score', value: '?', color: '#3B82F6', icon: <Target size={16} /> },
  { label: 'AI Automation Opportunity', value: '?', color: '#8B5CF6', icon: <Zap size={16} /> },
  { label: 'Revenue Upside Potential', value: '?', color: '#10B981', icon: <DollarSign size={16} /> },
  { label: 'Sales Follow-Up Strength', value: '?', color: '#EC4899', icon: <TrendingUp size={16} /> },
  { label: 'Growth System Readiness', value: '?', color: '#F59E0B', icon: <Rocket size={16} /> },
];

// ── Roadmap Steps ─────────────────────────────────────────────────────────────
const ROADMAP_STEPS = [
  { step: 1, title: 'Improve your website conversion', tool: 'Website ROI Calculator', href: '/tools/website-roi-calculator' },
  { step: 2, title: 'Build a landing page for your highest-value audience', tool: 'Landing Page Builder', href: '/tools/landing-page-builder' },
  { step: 3, title: 'Add automated follow-up', tool: 'Follow-Up Sequence Builder', href: '/tools/follow-up-sequence-builder' },
  { step: 4, title: 'Add chatbot or phone agent', tool: 'AI Chatbot Planner', href: '/tools/ai-chatbot-planner' },
  { step: 5, title: 'Build a custom ROI calculator', tool: 'Automation ROI Calculator', href: '/tools/automation-roi-calculator' },
  { step: 6, title: 'Launch lead generation campaigns', tool: 'Lead Generation Agent Planner', href: '/tools/lead-gen-agent-planner' },
];

// ── Business Challenges ───────────────────────────────────────────────────────
const CHALLENGES = [
  { label: 'I need more leads', icon: '🎯', href: '/tools/lead-gen-agent-planner' },
  { label: 'My website is not converting', icon: '🌐', href: '/tools/website-roi-calculator' },
  { label: 'I need better sales emails', icon: '✉️', href: '/tools/sales-email-generator' },
  { label: 'I need local SEO help', icon: '📍', href: '/tools/local-seo-growth-plan' },
  { label: 'I need better follow-up', icon: '🔄', href: '/tools/follow-up-sequence-builder' },
  { label: 'I need to qualify leads', icon: '✅', href: '/tools/lead-qualification-scorecard' },
  { label: 'I need a chatbot', icon: '🤖', href: '/tools/ai-chatbot-planner' },
  { label: 'I need a phone agent', icon: '📞', href: '/tools/ai-phone-agent-planner' },
  { label: 'I need automation', icon: '⚡', href: '/tools/automation-roi-calculator' },
  { label: 'I need an ROI calculator', icon: '💰', href: '/tools/website-roi-calculator' },
  { label: 'I need a custom AI agent', icon: '🧠', href: '/services/ai-agent-development' },
  { label: 'I want to launch an AI business', icon: '🚀', href: '/ai-venture-studio' },
];

export default function AIGrowthLab() {
  const [selectedRole, setSelectedRole] = useState<string | null>(null);
  const [selectedIndustry, setSelectedIndustry] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<'tools' | 'roadmap' | 'challenges'>('tools');
  const [email, setEmail] = useState('');
  const [roadmapSubmitted, setRoadmapSubmitted] = useState(false);

  return (
    <div style={{ background: '#080810', minHeight: '100vh', paddingTop: '80px' }}>
      {/* ── HERO ── */}
      <section style={{
        position: 'relative',
        overflow: 'hidden',
        padding: '80px 24px 60px',
        background: 'linear-gradient(180deg, #0d0d1f 0%, #080810 100%)',
      }}>
        {/* Animated background orbs */}
        <div style={{ position: 'absolute', top: '-80px', left: '10%', width: '600px', height: '400px', background: 'radial-gradient(ellipse, rgba(249,115,22,0.1) 0%, transparent 70%)', pointerEvents: 'none' }} />
        <div style={{ position: 'absolute', top: '100px', right: '5%', width: '400px', height: '300px', background: 'radial-gradient(ellipse, rgba(139,92,246,0.08) 0%, transparent 70%)', pointerEvents: 'none' }} />

        <div style={{ maxWidth: '1100px', margin: '0 auto', textAlign: 'center' }}>
          {/* Badge */}
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', background: 'rgba(249,115,22,0.1)', border: '1px solid rgba(249,115,22,0.25)', borderRadius: '100px', padding: '6px 16px', marginBottom: '28px' }}>
            <Sparkles size={13} color="#F97316" />
            <span style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 600, fontSize: '13px', color: '#F97316' }}>Better Business Partners AI Growth Lab</span>
          </div>

          <h1 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 800, fontSize: 'clamp(40px, 6vw, 72px)', lineHeight: 1.05, letterSpacing: '-0.03em', color: 'white', margin: '0 0 24px' }}>
            Step Into the<br />
            <span style={{ background: 'linear-gradient(135deg, #F97316, #fb923c)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>AI Growth Lab</span>
          </h1>

          <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '20px', color: 'rgba(255,255,255,0.6)', lineHeight: 1.7, margin: '0 auto 40px', maxWidth: '680px' }}>
            Test premium AI tools for websites, sales, marketing, lead generation, SEO, ROI, automation, chatbots, phone agents, and custom business systems.
          </p>

          <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <a href="#tools" style={{ padding: '14px 28px', borderRadius: '12px', background: 'linear-gradient(135deg, #F97316, #ea580c)', border: 'none', cursor: 'pointer', fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: '16px', color: 'white', boxShadow: '0 6px 25px rgba(249,115,22,0.4)', display: 'inline-flex', alignItems: 'center', gap: '8px', textDecoration: 'none' }}>
              Start My AI Growth Path <ArrowRight size={16} />
            </a>
            <a href="#challenges" style={{ padding: '14px 28px', borderRadius: '12px', background: 'rgba(255,255,255,0.07)', border: '1px solid rgba(255,255,255,0.12)', cursor: 'pointer', fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 600, fontSize: '16px', color: 'rgba(255,255,255,0.85)', display: 'inline-flex', alignItems: 'center', gap: '8px', textDecoration: 'none' }}>
              Explore All Tools
            </a>
          </div>
        </div>
      </section>

      {/* ── SCORE CARDS ── */}
      <section style={{ padding: '0 24px 60px' }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '32px' }}>
            <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '13px', fontWeight: 600, color: 'rgba(255,255,255,0.4)', letterSpacing: '0.08em', textTransform: 'uppercase' }}>Your Business Growth Scores</p>
            <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '15px', color: 'rgba(255,255,255,0.5)', marginTop: '6px' }}>Use the tools below to unlock your scores</p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: '12px' }}>
            {SCORE_CARDS.map(card => (
              <div key={card.label} style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.07)', borderRadius: '14px', padding: '20px 16px', textAlign: 'center' }}>
                <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '10px', color: card.color }}>{card.icon}</div>
                <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 800, fontSize: '28px', color: card.color, lineHeight: 1 }}>{card.value}</div>
                <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '11.5px', color: 'rgba(255,255,255,0.4)', marginTop: '6px', lineHeight: 1.4 }}>{card.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── PERSONALIZATION ── */}
      <section style={{ padding: '0 24px 60px' }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
          <div style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '20px', padding: '36px' }}>
            <h2 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: '22px', color: 'white', margin: '0 0 8px' }}>Personalize Your Experience</h2>
            <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '15px', color: 'rgba(255,255,255,0.5)', margin: '0 0 28px' }}>Tell us your role and industry to get the most relevant tools and recommendations.</p>

            <div style={{ marginBottom: '24px' }}>
              <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '12px', fontWeight: 700, color: 'rgba(255,255,255,0.4)', letterSpacing: '0.07em', textTransform: 'uppercase', marginBottom: '12px' }}>Your Role</p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                {ROLES.map(role => (
                  <button
                    key={role.id}
                    onClick={() => setSelectedRole(role.id === selectedRole ? null : role.id)}
                    style={{
                      padding: '8px 16px', borderRadius: '8px', cursor: 'pointer',
                      fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '13.5px', fontWeight: 600,
                      background: selectedRole === role.id ? 'rgba(249,115,22,0.15)' : 'rgba(255,255,255,0.05)',
                      border: selectedRole === role.id ? '1px solid rgba(249,115,22,0.5)' : '1px solid rgba(255,255,255,0.1)',
                      color: selectedRole === role.id ? '#F97316' : 'rgba(255,255,255,0.65)',
                      transition: 'all 0.15s',
                    }}
                  >
                    {role.icon} {role.label}
                  </button>
                ))}
              </div>
              {selectedRole && (
                <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '13px', color: '#F97316', marginTop: '10px' }}>
                  ✓ We'll focus on: {ROLES.find(r => r.id === selectedRole)?.focus}
                </p>
              )}
            </div>

            <div>
              <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '12px', fontWeight: 700, color: 'rgba(255,255,255,0.4)', letterSpacing: '0.07em', textTransform: 'uppercase', marginBottom: '12px' }}>Your Industry</p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                {INDUSTRIES.map(ind => (
                  <button
                    key={ind.id}
                    onClick={() => setSelectedIndustry(ind.id === selectedIndustry ? null : ind.id)}
                    style={{
                      padding: '8px 16px', borderRadius: '8px', cursor: 'pointer',
                      fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '13.5px', fontWeight: 600,
                      background: selectedIndustry === ind.id ? 'rgba(139,92,246,0.15)' : 'rgba(255,255,255,0.05)',
                      border: selectedIndustry === ind.id ? '1px solid rgba(139,92,246,0.5)' : '1px solid rgba(255,255,255,0.1)',
                      color: selectedIndustry === ind.id ? '#8B5CF6' : 'rgba(255,255,255,0.65)',
                      transition: 'all 0.15s',
                    }}
                  >
                    {ind.icon} {ind.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── TABS ── */}
      <section id="tools" style={{ padding: '0 24px 20px' }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
          <div style={{ display: 'flex', gap: '4px', background: 'rgba(255,255,255,0.04)', borderRadius: '12px', padding: '4px', width: 'fit-content', marginBottom: '32px' }}>
            {(['tools', 'roadmap', 'challenges'] as const).map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                style={{
                  padding: '9px 20px', borderRadius: '9px', cursor: 'pointer', border: 'none',
                  fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '13.5px', fontWeight: 600,
                  background: activeTab === tab ? 'rgba(249,115,22,0.15)' : 'transparent',
                  color: activeTab === tab ? '#F97316' : 'rgba(255,255,255,0.5)',
                  transition: 'all 0.15s',
                  textTransform: 'capitalize',
                }}
              >
                {tab === 'tools' ? '🛠 AI Growth Tools' : tab === 'roadmap' ? '🗺 My Roadmap' : '🎯 Business Challenges'}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ── TOOLS GRID ── */}
      {activeTab === 'tools' && (
        <section style={{ padding: '0 24px 80px' }}>
          <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
            <div style={{ marginBottom: '28px' }}>
              <h2 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: '28px', color: 'white', margin: '0 0 8px' }}>Premium AI Growth Tools</h2>
              <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '15px', color: 'rgba(255,255,255,0.5)' }}>
                Each tool is a mini business application. Not a form. A full AI-powered growth intelligence experience.
              </p>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '16px' }}>
              {TOOLS.map(tool => (
                <ToolCard key={tool.id} tool={tool} />
              ))}
            </div>

            {/* Full Build CTA */}
            <div style={{ marginTop: '60px', background: 'linear-gradient(135deg, rgba(249,115,22,0.12), rgba(139,92,246,0.08))', border: '1px solid rgba(249,115,22,0.2)', borderRadius: '20px', padding: '48px', textAlign: 'center' }}>
              <h2 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 800, fontSize: '32px', color: 'white', margin: '0 0 16px' }}>
                Want the Full Version Built for Your Business?
              </h2>
              <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '17px', color: 'rgba(255,255,255,0.6)', lineHeight: 1.7, margin: '0 auto 32px', maxWidth: '600px' }}>
                The preview gives you the strategy. The full build gives you the system. Better Business Partners LLC can turn this into a complete website, landing page, AI agent, calculator, chatbot, campaign, workflow, or automation built around your company.
              </p>
              <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap' }}>
                <Link href="/request" style={{ padding: '14px 28px', borderRadius: '12px', background: 'linear-gradient(135deg, #F97316, #ea580c)', fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: '15px', color: 'white', textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: '8px', boxShadow: '0 6px 25px rgba(249,115,22,0.4)' }}>
                  Build This for My Business <ArrowRight size={15} />
                </Link>
                <Link href="/services/ai-consulting" style={{ padding: '14px 28px', borderRadius: '12px', background: 'rgba(255,255,255,0.07)', border: '1px solid rgba(255,255,255,0.12)', fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 600, fontSize: '15px', color: 'rgba(255,255,255,0.85)', textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
                  Schedule AI Consulting
                </Link>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ── ROADMAP ── */}
      {activeTab === 'roadmap' && (
        <section style={{ padding: '0 24px 80px' }}>
          <div style={{ maxWidth: '800px', margin: '0 auto' }}>
            <div style={{ marginBottom: '36px' }}>
              <h2 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: '28px', color: 'white', margin: '0 0 8px' }}>Your AI Growth Roadmap</h2>
              <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '15px', color: 'rgba(255,255,255,0.5)' }}>
                A recommended path to transform your business with AI — step by step.
              </p>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '48px' }}>
              {ROADMAP_STEPS.map((step, i) => (
                <Link key={step.step} href={step.href} style={{ textDecoration: 'none' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '20px', background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.07)', borderRadius: '14px', padding: '20px 24px', transition: 'border-color 0.15s', cursor: 'pointer' }}>
                    <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: 'rgba(249,115,22,0.15)', border: '1px solid rgba(249,115,22,0.3)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                      <span style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 800, fontSize: '15px', color: '#F97316' }}>{step.step}</span>
                    </div>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: '15px', color: 'white', marginBottom: '3px' }}>{step.title}</div>
                      <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '12.5px', color: 'rgba(255,255,255,0.4)' }}>Tool: {step.tool}</div>
                    </div>
                    <ChevronRight size={18} color="rgba(255,255,255,0.3)" />
                  </div>
                </Link>
              ))}
            </div>

            {/* Email capture */}
            {!roadmapSubmitted ? (
              <div style={{ background: 'rgba(249,115,22,0.08)', border: '1px solid rgba(249,115,22,0.2)', borderRadius: '16px', padding: '32px' }}>
                <h3 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: '20px', color: 'white', margin: '0 0 8px' }}>Have Better Business Partners Build My Roadmap</h3>
                <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '14px', color: 'rgba(255,255,255,0.5)', margin: '0 0 20px' }}>Enter your email to receive a personalized AI growth roadmap for your business.</p>
                <div style={{ display: 'flex', gap: '10px' }}>
                  <input
                    type="email"
                    placeholder="your@email.com"
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                    style={{ flex: 1, padding: '12px 16px', borderRadius: '10px', background: 'rgba(255,255,255,0.07)', border: '1px solid rgba(255,255,255,0.12)', color: 'white', fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '14px', outline: 'none' }}
                  />
                  <button
                    onClick={() => email && setRoadmapSubmitted(true)}
                    style={{ padding: '12px 24px', borderRadius: '10px', background: 'linear-gradient(135deg, #F97316, #ea580c)', border: 'none', cursor: 'pointer', fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: '14px', color: 'white', whiteSpace: 'nowrap' }}
                  >
                    Send My AI Roadmap
                  </button>
                </div>
              </div>
            ) : (
              <div style={{ background: 'rgba(16,185,129,0.08)', border: '1px solid rgba(16,185,129,0.2)', borderRadius: '16px', padding: '32px', textAlign: 'center' }}>
                <CheckCircle size={40} color="#10B981" style={{ marginBottom: '12px' }} />
                <h3 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: '20px', color: 'white', margin: '0 0 8px' }}>Roadmap Sent!</h3>
                <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '14px', color: 'rgba(255,255,255,0.5)' }}>Check your inbox. Our team will follow up with a custom AI growth plan for your business.</p>
              </div>
            )}
          </div>
        </section>
      )}

      {/* ── CHALLENGES ── */}
      {activeTab === 'challenges' && (
        <section id="challenges" style={{ padding: '0 24px 80px' }}>
          <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
            <div style={{ marginBottom: '36px' }}>
              <h2 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: '28px', color: 'white', margin: '0 0 8px' }}>Choose Your Business Challenge</h2>
              <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '15px', color: 'rgba(255,255,255,0.5)' }}>
                Tell us what you're trying to solve — we'll route you to the best tools and systems.
              </p>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: '12px' }}>
              {CHALLENGES.map(c => (
                <Link key={c.label} href={c.href} style={{ textDecoration: 'none' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '14px', background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.07)', borderRadius: '12px', padding: '18px 20px', cursor: 'pointer', transition: 'all 0.15s' }}>
                    <span style={{ fontSize: '22px' }}>{c.icon}</span>
                    <span style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 600, fontSize: '14px', color: 'rgba(255,255,255,0.8)' }}>{c.label}</span>
                    <ChevronRight size={15} color="rgba(255,255,255,0.25)" style={{ marginLeft: 'auto' }} />
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── CONSULTING CTA ── */}
      <section style={{ padding: '0 24px 80px' }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
          <div style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '20px', padding: '48px', display: 'grid', gridTemplateColumns: '1fr auto', gap: '40px', alignItems: 'center' }}>
            <div>
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', background: 'rgba(139,92,246,0.1)', border: '1px solid rgba(139,92,246,0.25)', borderRadius: '100px', padding: '4px 12px', marginBottom: '16px' }}>
                <Brain size={12} color="#8B5CF6" />
                <span style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 600, fontSize: '12px', color: '#8B5CF6' }}>AI Consulting</span>
              </div>
              <h2 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: '26px', color: 'white', margin: '0 0 12px' }}>Not Sure Where to Start?</h2>
              <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '15px', color: 'rgba(255,255,255,0.55)', lineHeight: 1.7, margin: 0, maxWidth: '500px' }}>
                Tell us about your business, your goals, and the systems you want to improve. Better Business Partners LLC can identify which AI tools, agents, websites, calculators, and automation systems will create the most value first.
              </p>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', flexShrink: 0 }}>
              <Link href="/services/ai-consulting" style={{ padding: '14px 28px', borderRadius: '12px', background: 'linear-gradient(135deg, #8B5CF6, #7C3AED)', fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: '15px', color: 'white', textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: '8px', whiteSpace: 'nowrap', boxShadow: '0 6px 25px rgba(139,92,246,0.35)' }}>
                Book AI Growth Consulting <ArrowRight size={15} />
              </Link>
              <Link href="/request" style={{ padding: '12px 24px', borderRadius: '12px', background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)', fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 600, fontSize: '14px', color: 'rgba(255,255,255,0.75)', textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: '8px', justifyContent: 'center' }}>
                Request a Custom AI System
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── MICROCOPY STRIP ── */}
      <section style={{ padding: '0 24px 80px' }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1px', background: 'rgba(255,255,255,0.06)', borderRadius: '16px', overflow: 'hidden' }}>
            {[
              { text: 'Do not just browse AI. Put it to work.', icon: '⚡' },
              { text: 'Every tool is a starting point for a full business system.', icon: '🔗' },
              { text: 'Test the idea. Build the system. Grow the business.', icon: '🚀' },
              { text: 'Free tools show what is possible. Full systems create the impact.', icon: '💡' },
            ].map((item, i) => (
              <div key={i} style={{ background: '#080810', padding: '24px 20px', textAlign: 'center' }}>
                <div style={{ fontSize: '24px', marginBottom: '8px' }}>{item.icon}</div>
                <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '13.5px', color: 'rgba(255,255,255,0.55)', lineHeight: 1.6, margin: 0, fontStyle: 'italic' }}>"{item.text}"</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

// ── Tool Card Component ───────────────────────────────────────────────────────
function ToolCard({ tool }: { tool: typeof TOOLS[0] }) {
  const [hover, setHover] = useState(false);

  return (
    <Link href={tool.href} style={{ textDecoration: 'none' }}>
      <div
        onMouseEnter={() => setHover(true)}
        onMouseLeave={() => setHover(false)}
        style={{
          background: hover ? 'rgba(255,255,255,0.05)' : 'rgba(255,255,255,0.03)',
          border: hover ? `1px solid ${tool.color}40` : '1px solid rgba(255,255,255,0.07)',
          borderRadius: '16px',
          padding: '24px',
          cursor: 'pointer',
          transition: 'all 0.2s ease',
          transform: hover ? 'translateY(-3px)' : 'none',
          boxShadow: hover ? `0 12px 40px rgba(0,0,0,0.3), 0 0 0 1px ${tool.color}20` : 'none',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: '16px' }}>
          <div style={{ width: '44px', height: '44px', borderRadius: '12px', background: `${tool.color}18`, border: `1px solid ${tool.color}30`, display: 'flex', alignItems: 'center', justifyContent: 'center', color: tool.color }}>
            {tool.icon}
          </div>
          <div style={{ display: 'flex', gap: '6px', alignItems: 'center' }}>
            <span style={{ background: `${tool.badgeColor}18`, border: `1px solid ${tool.badgeColor}35`, borderRadius: '6px', padding: '3px 8px', fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: '10px', color: tool.badgeColor, letterSpacing: '0.04em' }}>{tool.badge}</span>
          </div>
        </div>

        <div style={{ flex: 1 }}>
          <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '10px', fontWeight: 700, color: 'rgba(255,255,255,0.35)', letterSpacing: '0.07em', textTransform: 'uppercase', marginBottom: '6px' }}>{tool.category}</div>
          <h3 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: '16px', color: 'white', margin: '0 0 10px', lineHeight: 1.3 }}>{tool.title}</h3>
          <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '13.5px', color: 'rgba(255,255,255,0.5)', lineHeight: 1.6, margin: '0 0 16px' }}>{tool.desc}</p>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingTop: '14px', borderTop: '1px solid rgba(255,255,255,0.06)' }}>
          <div style={{ display: 'flex', gap: '6px' }}>
            {tool.tags.map(tag => (
              <span key={tag} style={{ background: 'rgba(255,255,255,0.06)', borderRadius: '4px', padding: '2px 7px', fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 500, fontSize: '11px', color: 'rgba(255,255,255,0.4)' }}>{tag}</span>
            ))}
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '5px', fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '12px', color: 'rgba(255,255,255,0.35)' }}>
            <Clock size={12} /> {tool.time}
          </div>
        </div>
      </div>
    </Link>
  );
}
