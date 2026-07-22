import { useEffect, useState } from 'react';
import { Link } from 'wouter';
import {
  Brain, Zap, Target, Clock, BarChart3, Bot, Globe, FileText,
  Shield, ChevronDown, ChevronRight, CheckCircle, ArrowRight,
  Lightbulb, TrendingUp, Users, Wrench, MessageSquare, Layers
} from 'lucide-react';
const SEO_TITLE = 'AI Consulting for Small Businesses | Better Business Partners';
const SEO_DESC = 'Practical AI consulting for small businesses. Get help with AI strategy, tools, automation, lead generation, Revenue Pages, and business growth.';
const F = "'Plus Jakarta Sans', sans-serif";

function ConsultingMockup() {
  const [activeItem, setActiveItem] = useState(0);
  const opportunities = ['More Leads', 'Better Follow-Up', 'AI Assistants', 'Revenue Pages', 'Chatbot Agents', 'Automation'];
  useEffect(() => {
    const t = setInterval(() => setActiveItem(p => (p + 1) % opportunities.length), 1400);
    return () => clearInterval(t);
  }, []);
  return (
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '10px', width: '100%', maxWidth: '560px' }}>
      <div style={{ background: '#0d1117', borderRadius: '12px', padding: '14px', border: '1px solid rgba(255,255,255,0.1)' }}>
        <div style={{ fontFamily: F, fontSize: '10px', fontWeight: 700, color: '#F97316', letterSpacing: '0.08em', textTransform: 'uppercase' as const, marginBottom: '10px' }}>Business Review</div>
        {['Website', 'Lead Flow', 'Sales Process', 'Customer Questions', 'Repetitive Tasks', 'Current Tools'].map((item, i) => (
          <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '7px' }}>
            <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#22C55E', flexShrink: 0 }} />
            <span style={{ fontFamily: F, fontSize: '10px', color: 'rgba(255,255,255,0.75)' }}>{item}</span>
          </div>
        ))}
      </div>
      <div style={{ background: '#0d1117', borderRadius: '12px', padding: '14px', border: '1px solid rgba(249,115,22,0.35)' }}>
        <div style={{ fontFamily: F, fontSize: '10px', fontWeight: 700, color: '#F97316', letterSpacing: '0.08em', textTransform: 'uppercase' as const, marginBottom: '10px' }}>AI Opportunity Map</div>
        {opportunities.map((item, i) => (
          <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '7px', background: activeItem === i ? 'rgba(249,115,22,0.15)' : 'transparent', borderRadius: '6px', padding: '3px 5px', transition: 'background 0.3s' }}>
            <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: activeItem === i ? '#F97316' : 'rgba(255,255,255,0.2)', transition: 'background 0.3s', flexShrink: 0 }} />
            <span style={{ fontFamily: F, fontSize: '10px', color: activeItem === i ? '#F97316' : 'rgba(255,255,255,0.55)', fontWeight: activeItem === i ? 700 : 400, transition: 'all 0.3s' }}>{item}</span>
          </div>
        ))}
      </div>
      <div style={{ background: '#0d1117', borderRadius: '12px', padding: '14px', border: '1px solid rgba(255,255,255,0.1)' }}>
        <div style={{ fontFamily: F, fontSize: '10px', fontWeight: 700, color: '#F97316', letterSpacing: '0.08em', textTransform: 'uppercase' as const, marginBottom: '10px' }}>Recommended Builds</div>
        {['Revenue Page Hub', 'AI Virtual Assistant', 'AI Lead Generation', 'AI Chatbot Agent', 'AI Copywriting System'].map((item, i) => (
          <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '7px' }}>
            <CheckCircle size={10} color="#F97316" style={{ flexShrink: 0 }} />
            <span style={{ fontFamily: F, fontSize: '10px', color: 'rgba(255,255,255,0.75)' }}>{item}</span>
          </div>
        ))}
        <div style={{ marginTop: '10px', background: 'rgba(249,115,22,0.15)', borderRadius: '6px', padding: '6px 8px', border: '1px solid rgba(249,115,22,0.3)' }}>
          <div style={{ fontFamily: F, fontSize: '9px', fontWeight: 700, color: '#F97316' }}>4-Hour Sprint Available</div>
        </div>
      </div>
    </div>
  );
}

function FAQItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div style={{ borderBottom: '1px solid rgba(0,0,0,0.08)', overflow: 'hidden' }}>
      <button onClick={() => setOpen(p => !p)} style={{ width: '100%', display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '18px 0', background: 'none', border: 'none', cursor: 'pointer', textAlign: 'left' as const, gap: '16px' }}>
        <span style={{ fontFamily: F, fontWeight: 700, fontSize: '15px', color: '#111827' }}>{q}</span>
        <ChevronDown size={18} color="#F97316" style={{ transform: open ? 'rotate(180deg)' : 'none', transition: 'transform 0.2s', flexShrink: 0 }} />
      </button>
      {open && <div style={{ fontFamily: F, fontSize: '14px', color: '#374151', lineHeight: 1.7, paddingBottom: '18px' }}>{a}</div>}
    </div>
  );
}

function SectionLabel({ text }: { text: string }) {
  return (
    <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', background: 'rgba(249,115,22,0.08)', border: '1px solid rgba(249,115,22,0.2)', borderRadius: '100px', padding: '5px 14px', marginBottom: '16px' }}>
      <span style={{ fontFamily: F, fontWeight: 700, fontSize: '12px', color: '#F97316', letterSpacing: '0.06em', textTransform: 'uppercase' as const }}>{text}</span>
    </div>
  );
}

const PROBLEM_CARDS = [
  { icon: <Layers size={22} />, title: 'Too Many Tools', desc: 'There are hundreds of AI tools, but most business owners do not know which ones are worth using.' },
  { icon: <Target size={22} />, title: 'No Clear Roadmap', desc: 'AI sounds powerful, but without a plan it becomes random experiments instead of a business system.' },
  { icon: <Clock size={22} />, title: 'No Time to Figure It Out', desc: 'Business owners are busy. They need clear recommendations, not another confusing software rabbit hole.' },
];

const CONSULTING_AREAS = [
  { icon: <Brain size={20} />, title: 'AI Opportunity Review', desc: 'We review your business and identify where AI can help with leads, sales, operations, customer support, content, and automation.' },
  { icon: <Globe size={20} />, title: 'Website and Lead Flow Review', desc: 'We look at your website, calls to action, forms, pages, and customer journey to find ways AI can help convert more visitors into leads.' },
  { icon: <Wrench size={20} />, title: 'Tool Recommendations', desc: 'We help you decide which AI tools, platforms, assistants, automations, and workflows make sense for your business.' },
  { icon: <Target size={20} />, title: 'Lead Generation Strategy', desc: 'We identify how AI can help you find prospects, create outreach angles, build Revenue Pages, and improve follow-up.' },
  { icon: <Bot size={20} />, title: 'AI Agent Opportunities', desc: 'We help define where AI agents could help with research, admin work, sales support, customer questions, or internal workflows.' },
  { icon: <Zap size={20} />, title: 'Automation Ideas', desc: 'We find repetitive tasks that could be simplified, organized, or automated with AI-supported workflows.' },
  { icon: <FileText size={20} />, title: 'Content and Copywriting Systems', desc: 'We show how AI can help create website copy, sales emails, social posts, blog ideas, ads, FAQs, and customer education.' },
  { icon: <BarChart3 size={20} />, title: 'Implementation Roadmap', desc: 'We prioritize what to build first based on business value, simplicity, cost, and speed to launch.' },
];

const PROCESS_STEPS = [
  { n: '01', title: 'Understand Your Business', desc: 'We learn what you sell, who you serve, how you get customers, and where your business gets stuck.' },
  { n: '02', title: 'Review Your Website and Sales Flow', desc: 'We look at your website, lead capture, calls to action, follow-up process, and customer journey.' },
  { n: '03', title: 'Find the Best AI Opportunities', desc: 'We identify where AI can help with leads, time savings, customer support, content, automation, and revenue.' },
  { n: '04', title: 'Prioritize the First Builds', desc: 'We rank ideas by impact, simplicity, speed, cost, and likely business value.' },
  { n: '05', title: 'Recommend Tools and Workflows', desc: 'We show which tools, prompts, agents, pages, assistants, or automations make sense.' },
  { n: '06', title: 'Create Your AI Roadmap', desc: 'You leave with clear next steps, recommended builds, and a practical plan for using AI in your business.' },
];

const SPRINT_INCLUDES = [
  'business review', 'website and lead-flow review', 'AI opportunity map',
  'lead generation ideas', 'automation recommendations', 'AI assistant opportunities',
  'Revenue Page recommendations', 'AI tool suggestions', 'first-build priority list', 'practical implementation roadmap',
];

const HOURLY_USES = [
  'review AI ideas', 'plan a website or Revenue Page system', 'choose tools',
  'improve lead generation', 'design AI assistants', 'map automations',
  'review copy and offers', 'plan AI agent workflows', 'prepare a product or MVP idea', 'troubleshoot business process problems',
];

const OUTCOME_GROUPS = [
  { label: 'More Leads', color: '#F97316', items: ['Revenue Pages', 'AI Lead Generation', 'Website Scan', 'Better Calls to Action', 'Outreach Angles', 'Lead Capture Forms'] },
  { label: 'More Time Back', color: '#3B82F6', items: ['AI Virtual Assistants', 'Chatbot Agents', 'Admin Workflows', 'Customer FAQ Support', 'Follow-Up Drafts', 'Task Summaries'] },
  { label: 'Better Sales & Marketing', color: '#10B981', items: ['AI Copywriting', 'Sales Emails', 'Landing Pages', 'Social Posts', 'Offer Messaging', 'Customer Education'] },
  { label: 'Smarter Business Systems', color: '#8B5CF6', items: ['AI Agent Development', 'Workflow Automation', 'Reporting Ideas', 'Tool Stack Planning', 'AI Marketplace Tools', 'Custom MVP Builds'] },
];

const PROJECTS = [
  { icon: <Globe size={20} />, title: 'AI Website Growth Plan', desc: 'Review your current website and identify how AI, Revenue Pages, lead capture, and better messaging could help generate more business.' },
  { icon: <Target size={20} />, title: 'AI Lead Generation Plan', desc: 'Define your best customer types, lead sources, outreach angles, qualification process, and AI-supported prospecting flow.' },
  { icon: <Bot size={20} />, title: 'AI Virtual Assistant Plan', desc: 'Map an assistant that can answer questions, capture leads, qualify inquiries, and support website visitors.' },
  { icon: <MessageSquare size={20} />, title: 'AI Chatbot Agent Plan', desc: 'Design a chatbot agent trained around your business, services, FAQs, lead flow, and escalation rules.' },
  { icon: <FileText size={20} />, title: 'AI Copywriting System', desc: 'Create a repeatable system for generating sales copy, service pages, emails, ads, blogs, and social content.' },
  { icon: <Zap size={20} />, title: 'AI Automation Roadmap', desc: 'Identify repetitive work that can be streamlined with AI tools, workflows, forms, agents, or integrations.' },
  { icon: <Lightbulb size={20} />, title: 'AI Venture / MVP Planning', desc: 'Turn a product idea into a practical AI-powered business tool, landing page, offer, and first-build roadmap.' },
  { icon: <Shield size={20} />, title: 'AI Security and Risk Review', desc: 'Review basic AI usage risks, data handling, customer-facing AI messages, and responsible workflow guardrails.' },
];

const WHO_FOR = [
  { icon: <Users size={20} />, title: 'Small Business Owners', desc: 'You know AI matters, but you need someone to explain what it should actually do for your business.' },
  { icon: <Wrench size={20} />, title: 'Local Service Businesses', desc: 'Use AI to improve lead capture, customer questions, service pages, follow-up, and admin workflows.' },
  { icon: <TrendingUp size={20} />, title: 'Sales-Driven Companies', desc: 'Use AI for prospecting, outreach, qualification, sales copy, landing pages, and follow-up.' },
  { icon: <Lightbulb size={20} />, title: 'Founders and Entrepreneurs', desc: 'Use AI to shape product ideas, build MVPs, create launch pages, and test business concepts.' },
  { icon: <BarChart3 size={20} />, title: 'Agencies and Consultants', desc: 'Use AI to build faster, create better client deliverables, and expand service capacity.' },
  { icon: <Globe size={20} />, title: 'Businesses With Existing Websites', desc: 'Use AI to find missed audiences, build Revenue Pages, and improve conversion.' },
];

const CONNECTED_SERVICES = [
  { title: 'Revenue Page Hub', desc: 'Build customer-specific landing pages that convert more visitors.', href: '/revenue-page-hub' },
  { title: 'DIY Website Builder', desc: 'Launch a full AI website with Revenue Pages fast.', href: '/diy-website-builder' },
  { title: 'AI Lead Generation Tool', desc: 'Find better-fit prospects and prepare smarter outreach.', href: '/ai-lead-generation-tool' },
  { title: 'AI Virtual Assistant', desc: 'Answer questions, capture leads, and qualify visitors 24/7.', href: '#' },
  { title: 'AI Chatbot Agents', desc: 'Trained chatbots for your services, FAQs, and lead flow.', href: '#' },
  { title: 'AI Agent Development', desc: 'Custom AI agents for research, admin, and sales workflows.', href: '#' },
  { title: 'AI Copywriting', desc: 'Generate sales copy, emails, ads, and content with AI.', href: '#' },
  { title: 'AI Venture Studio', desc: 'Turn product ideas into AI-powered MVPs and launch plans.', href: '#' },
  { title: 'AI Marketplace', desc: 'Browse and activate pre-built AI tools for your business.', href: '#' },
  { title: 'AI Logos & Brand Design', desc: 'Premium AI-generated logos and brand identity systems.', href: '#' },
  { title: 'AI Cybersecurity', desc: 'AI-supported security review and risk guidance. (Coming Soon)', href: '#' },
];

const VALUE_CARDS = [
  { icon: <Shield size={22} />, title: 'Avoid Wasting Money on the Wrong Tools', desc: 'Get guidance before spending on software, subscriptions, automations, or custom builds.' },
  { icon: <Target size={22} />, title: 'Start With the Highest-Value Use Case', desc: 'Focus first on the AI projects most likely to help with leads, revenue, or time savings.' },
  { icon: <Zap size={22} />, title: 'Move Faster With a Clear Roadmap', desc: 'Stop guessing and start with a practical plan for what to build, test, and improve.' },
  { icon: <Brain size={22} />, title: 'Use AI Without Losing Control', desc: 'Keep human judgment in the process while AI supports repetitive tasks, research, writing, and workflows.' },
];

const FAQS = [
  { q: 'Do I need to understand AI before booking consulting?', a: 'No. This consulting is designed for normal business owners. We explain AI in plain English and focus on practical business outcomes.' },
  { q: 'What can we cover in one hour?', a: 'In one hour, we can review your business, discuss AI opportunities, recommend tools, and outline a few practical next steps.' },
  { q: 'Why is the 4-hour sprint recommended?', a: 'Four hours gives us enough time to review your business more deeply, map opportunities, prioritize ideas, and create a practical AI roadmap.' },
  { q: 'Can you build the tools after the consulting?', a: 'Yes. Better Business Partners can help with Revenue Pages, AI assistants, chatbot agents, lead generation tools, copywriting systems, websites, and custom AI agents.' },
  { q: 'Is this only for large companies?', a: 'No. Small businesses may benefit the most because AI can help them save time, respond faster, generate leads, and look more professional.' },
  { q: 'Can AI help me get more leads?', a: 'Yes. AI can help identify customer audiences, create Revenue Pages, improve copy, generate outreach ideas, qualify leads, and support follow-up.' },
  { q: 'Will you tell me what tools to use?', a: 'Yes. Tool recommendations are part of the consulting process when relevant.' },
  { q: 'Can this include my website?', a: 'Yes. We can review your website, lead flow, calls to action, content, Revenue Page opportunities, and conversion paths.' },
];

export default function AIConsulting() {
  useEffect(() => {
    document.title = SEO_TITLE;
    const meta = document.querySelector('meta[name="description"]');
    if (meta) meta.setAttribute('content', SEO_DESC);
  }, []);

  return (
    <div className="bbp-page-frame" style={{ background: '#ffffff', minHeight: '100vh', paddingTop: '68px' }}>
      {/* HERO */}
      <section style={{ background: 'linear-gradient(180deg, #0d0d1f 0%, #111827 100%)', padding: '80px 24px 70px', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', top: '-80px', left: '50%', transform: 'translateX(-50%)', width: '700px', height: '400px', background: 'radial-gradient(ellipse, rgba(249,115,22,0.14) 0%, transparent 70%)', pointerEvents: 'none' }} />
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '60px', alignItems: 'center' }} className="hero-grid">
            <div>
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', background: 'rgba(249,115,22,0.1)', border: '1px solid rgba(249,115,22,0.25)', borderRadius: '100px', padding: '6px 14px', marginBottom: '24px' }}>
                <span style={{ width: '7px', height: '7px', background: '#22C55E', borderRadius: '50%' }} />
                <span style={{ fontFamily: F, fontWeight: 600, fontSize: '13px', color: '#F97316' }}>AI Consulting for Business Growth</span>
              </div>
              <h1 style={{ fontFamily: F, fontWeight: 800, fontSize: 'clamp(30px, 4vw, 52px)', lineHeight: 1.1, letterSpacing: '-0.03em', color: 'white', margin: '0 0 20px' }}>
                AI Consulting That Shows You Exactly What to{' '}
                <span style={{ background: 'linear-gradient(135deg, #F97316, #fb923c)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>Build, Automate, and Improve First</span>
              </h1>
              <p style={{ fontFamily: F, fontSize: '17px', color: 'rgba(255,255,255,0.65)', lineHeight: 1.7, margin: '0 0 32px', maxWidth: '480px' }}>
                Most business owners know AI is important, but they do not know where to start. We review your business, identify practical AI opportunities, recommend the right tools, and help you build systems that can generate more leads, save time, and support growth.
              </p>
              <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', marginBottom: '16px' }}>
                <Link href="/request">
                  <button style={{ padding: '14px 26px', borderRadius: '10px', background: 'linear-gradient(135deg, #F97316, #ea580c)', border: 'none', cursor: 'pointer', fontFamily: F, fontWeight: 700, fontSize: '15px', color: 'white', boxShadow: '0 6px 25px rgba(249,115,22,0.4)', display: 'flex', alignItems: 'center', gap: '8px' }}>
                    Book AI Consulting <ArrowRight size={15} />
                  </button>
                </Link>
                <Link href="/request">
                  <button style={{ padding: '14px 26px', borderRadius: '10px', background: 'rgba(255,255,255,0.07)', border: '1px solid rgba(255,255,255,0.18)', cursor: 'pointer', fontFamily: F, fontWeight: 600, fontSize: '15px', color: 'white' }}>
                    Book 4-Hour AI Strategy Sprint
                  </button>
                </Link>
              </div>
              <p style={{ fontFamily: F, fontSize: '13px', color: 'rgba(255,255,255,0.45)', margin: 0 }}>Plain-English AI strategy built around leads, time savings, automation, and revenue.</p>
            </div>
            <div style={{ display: 'flex', justifyContent: 'center' }}>
              <ConsultingMockup />
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 1: Problem */}
      <section style={{ padding: '80px 24px', background: '#ffffff' }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '48px' }}>
            <SectionLabel text="The Real Problem" />
            <h2 style={{ fontFamily: F, fontWeight: 800, fontSize: 'clamp(26px, 3.5vw, 40px)', color: '#111827', margin: '0 0 16px' }}>You Do Not Need More AI Hype. You Need a Practical Plan.</h2>
            <p style={{ fontFamily: F, fontSize: '16px', color: '#6B7280', lineHeight: 1.7, maxWidth: '640px', margin: '0 auto 8px' }}>
              AI is moving fast. Every day there are new tools, agents, prompts, automations, chatbots, and platforms. The problem is not that business owners lack options. The problem is knowing which options actually make sense for their business.
            </p>
            <p style={{ fontFamily: F, fontSize: '15px', color: '#374151', lineHeight: 1.7, maxWidth: '600px', margin: '0 auto' }}>
              Better Business Partners helps you cut through the noise and answer the most important questions: Where can AI help me make more money? Where can AI save me time? What tools should I use? What should I build first? What should I avoid?
            </p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '20px' }}>
            {PROBLEM_CARDS.map((c, i) => (
              <div key={i} style={{ background: '#111827', borderRadius: '16px', padding: '28px', border: '1px solid rgba(255,255,255,0.06)' }}>
                <div style={{ width: '44px', height: '44px', background: 'rgba(249,115,22,0.15)', borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '16px', color: '#F97316' }}>{c.icon}</div>
                <div style={{ fontFamily: F, fontWeight: 700, fontSize: '17px', color: 'white', marginBottom: '8px' }}>{c.title}</div>
                <div style={{ fontFamily: F, fontSize: '14px', color: 'rgba(255,255,255,0.55)', lineHeight: 1.6 }}>{c.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 2: Consulting Areas */}
      <section style={{ padding: '80px 24px', background: '#f9fafb' }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '48px' }}>
            <SectionLabel text="Consulting Areas" />
            <h2 style={{ fontFamily: F, fontWeight: 800, fontSize: 'clamp(26px, 3.5vw, 40px)', color: '#111827', margin: '0 0 12px' }}>What We Help You Figure Out</h2>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '16px' }}>
            {CONSULTING_AREAS.map((c, i) => (
              <div key={i} style={{ background: '#ffffff', borderRadius: '14px', padding: '24px', border: '1px solid #e5e7eb', boxShadow: '0 1px 4px rgba(0,0,0,0.05)' }}>
                <div style={{ width: '40px', height: '40px', background: 'rgba(249,115,22,0.1)', borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '14px', color: '#F97316' }}>{c.icon}</div>
                <div style={{ fontFamily: F, fontWeight: 700, fontSize: '15px', color: '#111827', marginBottom: '8px' }}>{c.title}</div>
                <div style={{ fontFamily: F, fontSize: '13.5px', color: '#6B7280', lineHeight: 1.6 }}>{c.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 3: Process */}
      <section style={{ padding: '80px 24px', background: '#ffffff' }}>
        <div style={{ maxWidth: '900px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '48px' }}>
            <SectionLabel text="Our Process" />
            <h2 style={{ fontFamily: F, fontWeight: 800, fontSize: 'clamp(26px, 3.5vw, 40px)', color: '#111827', margin: '0 0 12px' }}>Our AI Consulting Process</h2>
            <p style={{ fontFamily: F, fontSize: '16px', color: '#6B7280' }}>A simple, practical process built for business owners.</p>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column' as const }}>
            {PROCESS_STEPS.map((s, i) => (
              <div key={i} style={{ display: 'flex', gap: '24px', alignItems: 'flex-start' }}>
                <div style={{ display: 'flex', flexDirection: 'column' as const, alignItems: 'center', flexShrink: 0 }}>
                  <div style={{ width: '48px', height: '48px', background: 'linear-gradient(135deg, #F97316, #ea580c)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: F, fontWeight: 800, fontSize: '14px', color: 'white', boxShadow: '0 4px 12px rgba(249,115,22,0.35)' }}>{s.n}</div>
                  {i < PROCESS_STEPS.length - 1 && <div style={{ width: '2px', height: '48px', background: 'linear-gradient(to bottom, #F97316, rgba(249,115,22,0.1))' }} />}
                </div>
                <div style={{ paddingBottom: i < PROCESS_STEPS.length - 1 ? '32px' : '0', paddingTop: '10px' }}>
                  <div style={{ fontFamily: F, fontWeight: 700, fontSize: '17px', color: '#111827', marginBottom: '6px' }}>{s.title}</div>
                  <div style={{ fontFamily: F, fontSize: '14.5px', color: '#6B7280', lineHeight: 1.6 }}>{s.desc}</div>
                </div>
              </div>
            ))}
          </div>
          <div style={{ textAlign: 'center', marginTop: '48px' }}>
            <Link href="/request">
              <button style={{ padding: '14px 32px', borderRadius: '10px', background: 'linear-gradient(135deg, #F97316, #ea580c)', border: 'none', cursor: 'pointer', fontFamily: F, fontWeight: 700, fontSize: '16px', color: 'white', boxShadow: '0 6px 25px rgba(249,115,22,0.4)', display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
                Book AI Consulting <ArrowRight size={16} />
              </button>
            </Link>
          </div>
        </div>
      </section>

      {/* SECTION 4: 4-Hour Sprint */}
      <section style={{ padding: '80px 24px', background: '#f9fafb' }}>
        <div style={{ maxWidth: '900px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '40px' }}>
            <SectionLabel text="Featured Offer" />
            <h2 style={{ fontFamily: F, fontWeight: 800, fontSize: 'clamp(26px, 3.5vw, 40px)', color: '#111827', margin: '0 0 12px' }}>The 4-Hour AI Strategy Sprint</h2>
            <p style={{ fontFamily: F, fontSize: '16px', color: '#6B7280' }}>The best starting point if you want a real AI plan instead of scattered ideas.</p>
          </div>
          <div style={{ background: '#111827', borderRadius: '20px', padding: '40px', border: '2px solid rgba(249,115,22,0.4)', boxShadow: '0 20px 60px rgba(0,0,0,0.15)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '20px', marginBottom: '28px' }}>
              <div>
                <div style={{ fontFamily: F, fontWeight: 800, fontSize: '42px', color: '#F97316', lineHeight: 1 }}>$1,200</div>
                <div style={{ fontFamily: F, fontSize: '13px', color: 'rgba(255,255,255,0.45)', marginTop: '4px' }}>Normally $1,400 in hourly consulting value</div>
              </div>
              <div style={{ background: 'rgba(249,115,22,0.15)', border: '1px solid rgba(249,115,22,0.3)', borderRadius: '10px', padding: '10px 16px' }}>
                <div style={{ fontFamily: F, fontWeight: 700, fontSize: '13px', color: '#F97316' }}>Recommended Starting Point</div>
              </div>
            </div>
            <p style={{ fontFamily: F, fontSize: '15px', color: 'rgba(255,255,255,0.7)', lineHeight: 1.7, marginBottom: '28px' }}>
              The 4-Hour AI Strategy Sprint gives us enough time to understand your business, review your website and lead flow, identify AI opportunities, recommend tools, and create a practical roadmap for what to build first.
            </p>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '10px', marginBottom: '32px' }}>
              {SPRINT_INCLUDES.map((item, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <CheckCircle size={14} color="#F97316" style={{ flexShrink: 0 }} />
                  <span style={{ fontFamily: F, fontSize: '13px', color: 'rgba(255,255,255,0.75)' }}>{item}</span>
                </div>
              ))}
            </div>
            <Link href="/request">
              <button style={{ padding: '14px 28px', borderRadius: '10px', background: 'linear-gradient(135deg, #F97316, #ea580c)', border: 'none', cursor: 'pointer', fontFamily: F, fontWeight: 700, fontSize: '15px', color: 'white', boxShadow: '0 6px 20px rgba(249,115,22,0.4)', display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
                Book 4-Hour AI Strategy Sprint <ArrowRight size={15} />
              </button>
            </Link>
            <p style={{ fontFamily: F, fontSize: '12px', color: 'rgba(255,255,255,0.35)', marginTop: '16px' }}>Designed for business owners who want clear direction before investing in tools, websites, agents, automations, or custom builds.</p>
          </div>
        </div>
      </section>

      {/* SECTION 5: Hourly */}
      <section style={{ padding: '80px 24px', background: '#ffffff' }}>
        <div style={{ maxWidth: '900px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '40px' }}>
            <SectionLabel text="Hourly Consulting" />
            <h2 style={{ fontFamily: F, fontWeight: 800, fontSize: 'clamp(26px, 3.5vw, 40px)', color: '#111827', margin: '0 0 12px' }}>Hourly AI Consulting</h2>
            <p style={{ fontFamily: F, fontSize: '16px', color: '#6B7280' }}>Ongoing expert guidance when you need help thinking through AI, tools, systems, pages, agents, or growth ideas.</p>
          </div>
          <div style={{ background: '#f9fafb', borderRadius: '20px', padding: '40px', border: '1px solid #e5e7eb', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '40px', alignItems: 'center' }}>
            <div>
              <div style={{ fontFamily: F, fontWeight: 800, fontSize: '48px', color: '#F97316', lineHeight: 1, marginBottom: '8px' }}>$350<span style={{ fontSize: '20px', color: '#6B7280', fontWeight: 600 }}>/hour</span></div>
              <p style={{ fontFamily: F, fontSize: '15px', color: '#374151', lineHeight: 1.7, marginBottom: '24px' }}>Flexible hourly consulting for any AI question, tool review, strategy session, or planning conversation.</p>
              <Link href="/request">
                <button style={{ padding: '13px 26px', borderRadius: '10px', background: 'linear-gradient(135deg, #F97316, #ea580c)', border: 'none', cursor: 'pointer', fontFamily: F, fontWeight: 700, fontSize: '15px', color: 'white', display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
                  Book Hourly Consulting <ArrowRight size={15} />
                </button>
              </Link>
            </div>
            <div>
              <div style={{ fontFamily: F, fontWeight: 700, fontSize: '13px', color: '#F97316', letterSpacing: '0.06em', textTransform: 'uppercase' as const, marginBottom: '14px' }}>Common Use Cases</div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
                {HOURLY_USES.map((item, i) => (
                  <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '7px' }}>
                    <ChevronRight size={13} color="#F97316" style={{ flexShrink: 0 }} />
                    <span style={{ fontFamily: F, fontSize: '13px', color: '#374151' }}>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 6: AI Outcomes */}
      <section style={{ padding: '80px 24px', background: '#f9fafb' }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '48px' }}>
            <SectionLabel text="AI Outcomes" />
            <h2 style={{ fontFamily: F, fontWeight: 800, fontSize: 'clamp(26px, 3.5vw, 40px)', color: '#111827', margin: '0 0 12px' }}>What AI Can Help With in Your Business</h2>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '20px' }}>
            {OUTCOME_GROUPS.map((g, i) => (
              <div key={i} style={{ background: '#ffffff', borderRadius: '16px', padding: '24px', border: '1px solid #e5e7eb' }}>
                <div style={{ fontFamily: F, fontWeight: 800, fontSize: '15px', color: g.color, marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: g.color }} />
                  {g.label}
                </div>
                <div style={{ display: 'flex', flexDirection: 'column' as const, gap: '8px' }}>
                  {g.items.map((item, j) => (
                    <div key={j} style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <ChevronRight size={13} color={g.color} style={{ flexShrink: 0 }} />
                      <span style={{ fontFamily: F, fontSize: '13.5px', color: '#374151' }}>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 7: Projects */}
      <section style={{ padding: '80px 24px', background: '#ffffff' }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '48px' }}>
            <SectionLabel text="Project Types" />
            <h2 style={{ fontFamily: F, fontWeight: 800, fontSize: 'clamp(26px, 3.5vw, 40px)', color: '#111827', margin: '0 0 12px' }}>Popular AI Consulting Projects</h2>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '16px' }}>
            {PROJECTS.map((p, i) => (
              <div key={i} style={{ background: '#f9fafb', borderRadius: '14px', padding: '22px', border: '1px solid #e5e7eb' }}>
                <div style={{ width: '40px', height: '40px', background: 'rgba(249,115,22,0.1)', borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '14px', color: '#F97316' }}>{p.icon}</div>
                <div style={{ fontFamily: F, fontWeight: 700, fontSize: '15px', color: '#111827', marginBottom: '8px' }}>{p.title}</div>
                <div style={{ fontFamily: F, fontSize: '13.5px', color: '#6B7280', lineHeight: 1.6 }}>{p.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 8: Who It's For */}
      <section style={{ padding: '80px 24px', background: '#f9fafb' }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '48px' }}>
            <SectionLabel text="Who This Is For" />
            <h2 style={{ fontFamily: F, fontWeight: 800, fontSize: 'clamp(26px, 3.5vw, 40px)', color: '#111827', margin: '0 0 12px' }}>Who AI Consulting Is For</h2>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '16px' }}>
            {WHO_FOR.map((c, i) => (
              <div key={i} style={{ background: '#ffffff', borderRadius: '14px', padding: '24px', border: '1px solid #e5e7eb', display: 'flex', gap: '14px', alignItems: 'flex-start' }}>
                <div style={{ width: '40px', height: '40px', background: 'rgba(249,115,22,0.1)', borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#F97316', flexShrink: 0 }}>{c.icon}</div>
                <div>
                  <div style={{ fontFamily: F, fontWeight: 700, fontSize: '15px', color: '#111827', marginBottom: '6px' }}>{c.title}</div>
                  <div style={{ fontFamily: F, fontSize: '13.5px', color: '#6B7280', lineHeight: 1.6 }}>{c.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 9: Connected Services */}
      <section style={{ padding: '80px 24px', background: '#ffffff' }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '48px' }}>
            <SectionLabel text="Build What Makes Sense" />
            <h2 style={{ fontFamily: F, fontWeight: 800, fontSize: 'clamp(26px, 3.5vw, 40px)', color: '#111827', margin: '0 0 12px' }}>Consulting Can Lead Into Any Better Business Partners Service</h2>
            <p style={{ fontFamily: F, fontSize: '16px', color: '#6B7280' }}>Start with strategy, then build only what makes sense.</p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '12px' }}>
            {CONNECTED_SERVICES.map((s, i) => (
              <Link key={i} href={s.href}>
                <div
                  style={{ background: '#f9fafb', borderRadius: '12px', padding: '18px', border: '1px solid #e5e7eb', cursor: 'pointer', transition: 'border-color 0.2s', height: '100%' }}
                  onMouseEnter={e => (e.currentTarget.style.borderColor = '#F97316')}
                  onMouseLeave={e => (e.currentTarget.style.borderColor = '#e5e7eb')}
                >
                  <div style={{ fontFamily: F, fontWeight: 700, fontSize: '14px', color: '#111827', marginBottom: '6px' }}>{s.title}</div>
                  <div style={{ fontFamily: F, fontSize: '12.5px', color: '#6B7280', lineHeight: 1.5 }}>{s.desc}</div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 10: Business Value */}
      <section style={{ padding: '80px 24px', background: '#111827' }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '48px' }}>
            <SectionLabel text="Business Value" />
            <h2 style={{ fontFamily: F, fontWeight: 800, fontSize: 'clamp(26px, 3.5vw, 40px)', color: 'white', margin: '0 0 12px' }}>Why This Makes Business Sense</h2>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '20px' }}>
            {VALUE_CARDS.map((c, i) => (
              <div key={i} style={{ background: 'rgba(255,255,255,0.04)', borderRadius: '16px', padding: '28px', border: '1px solid rgba(255,255,255,0.08)' }}>
                <div style={{ width: '44px', height: '44px', background: 'rgba(249,115,22,0.15)', borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '16px', color: '#F97316' }}>{c.icon}</div>
                <div style={{ fontFamily: F, fontWeight: 700, fontSize: '17px', color: 'white', marginBottom: '8px' }}>{c.title}</div>
                <div style={{ fontFamily: F, fontSize: '14px', color: 'rgba(255,255,255,0.55)', lineHeight: 1.6 }}>{c.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 11: Pricing */}
      <section style={{ padding: '80px 24px', background: '#f9fafb' }}>
        <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '40px' }}>
            <SectionLabel text="Pricing" />
            <h2 style={{ fontFamily: F, fontWeight: 800, fontSize: 'clamp(26px, 3.5vw, 40px)', color: '#111827', margin: '0 0 12px' }}>Pricing</h2>
            <p style={{ fontFamily: F, fontSize: '16px', color: '#6B7280' }}>Start with one session, a 4-hour sprint, or ongoing consulting.</p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '20px' }}>
            {[
              { title: 'AI Consulting Session', price: '$350', unit: '/hour', items: ['expert AI strategy', 'business review', 'tool recommendations', 'practical next steps', 'flexible hourly support'], cta: 'Book Consulting', featured: false },
              { title: '4-Hour AI Strategy Sprint', price: '$1,200', unit: ' one-time', items: ['4 hours of consulting', 'business opportunity review', 'website and lead-flow review', 'AI opportunity map', 'recommended first builds', 'implementation roadmap'], cta: 'Book 4-Hour Sprint', featured: true },
              { title: 'AI Build Planning + Support', price: 'Custom', unit: ' Quote', items: ['deeper planning', 'done-with-you support', 'custom AI agent planning', 'Revenue Page planning', 'workflow design', 'launch support'], cta: 'Request Custom Support', featured: false },
            ].map((card, i) => (
              <div key={i} style={{ background: card.featured ? '#111827' : '#ffffff', borderRadius: '18px', padding: '32px', border: card.featured ? '2px solid rgba(249,115,22,0.5)' : '1px solid #e5e7eb', position: 'relative' }}>
                {card.featured && <div style={{ position: 'absolute', top: '-12px', left: '50%', transform: 'translateX(-50%)', background: 'linear-gradient(135deg, #F97316, #ea580c)', borderRadius: '100px', padding: '4px 14px', fontFamily: F, fontWeight: 700, fontSize: '11px', color: 'white', whiteSpace: 'nowrap' as const }}>Recommended Starting Point</div>}
                <div style={{ fontFamily: F, fontWeight: 700, fontSize: '17px', color: card.featured ? 'white' : '#111827', marginBottom: '8px' }}>{card.title}</div>
                <div style={{ fontFamily: F, fontWeight: 800, fontSize: '36px', color: '#F97316', lineHeight: 1, marginBottom: '20px' }}>{card.price}<span style={{ fontSize: '16px', fontWeight: 600, color: card.featured ? 'rgba(255,255,255,0.5)' : '#6B7280' }}>{card.unit}</span></div>
                <div style={{ display: 'flex', flexDirection: 'column' as const, gap: '8px', marginBottom: '24px' }}>
                  {card.items.map((item, j) => (
                    <div key={j} style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <CheckCircle size={14} color="#F97316" style={{ flexShrink: 0 }} />
                      <span style={{ fontFamily: F, fontSize: '13px', color: card.featured ? 'rgba(255,255,255,0.7)' : '#374151' }}>{item}</span>
                    </div>
                  ))}
                </div>
                <Link href="/request">
                  <button style={{ width: '100%', padding: '13px', borderRadius: '10px', background: card.featured ? 'linear-gradient(135deg, #F97316, #ea580c)' : 'rgba(249,115,22,0.08)', border: card.featured ? 'none' : '1px solid rgba(249,115,22,0.3)', cursor: 'pointer', fontFamily: F, fontWeight: 700, fontSize: '14px', color: card.featured ? 'white' : '#F97316' }}>
                    {card.cta}
                  </button>
                </Link>
              </div>
            ))}
          </div>
          <p style={{ fontFamily: F, fontSize: '12px', color: '#9CA3AF', textAlign: 'center', marginTop: '20px' }}>Third-party software, paid APIs, CRM integrations, paid databases, advertising spend, hosting, advanced development, or specialized implementation work may be quoted separately.</p>
        </div>
      </section>

      {/* SECTION 12: Human Judgment */}
      <section style={{ padding: '80px 24px', background: '#ffffff' }}>
        <div style={{ maxWidth: '800px', margin: '0 auto', textAlign: 'center' }}>
          <SectionLabel text="Our Approach" />
          <h2 style={{ fontFamily: F, fontWeight: 800, fontSize: 'clamp(26px, 3.5vw, 36px)', color: '#111827', margin: '0 0 16px' }}>Human Judgment Still Matters</h2>
          <p style={{ fontFamily: F, fontSize: '16px', color: '#6B7280', lineHeight: 1.7, marginBottom: '32px' }}>AI can create leverage, but it should not replace business judgment. Better Business Partners helps you use AI responsibly, practically, and clearly.</p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: '12px', textAlign: 'left' as const }}>
            {['we do not recommend spam systems', 'we do not recommend fake claims', 'we do not bypass private systems', 'we do not pretend AI is human', 'we recommend human review for important outputs', 'we focus on ethical, practical business use', 'we help you avoid unnecessary complexity'].map((item, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', background: '#f9fafb', borderRadius: '10px', padding: '12px 14px', border: '1px solid #e5e7eb' }}>
                <CheckCircle size={15} color="#22C55E" style={{ flexShrink: 0, marginTop: '1px' }} />
                <span style={{ fontFamily: F, fontSize: '13px', color: '#374151', lineHeight: 1.5 }}>{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 13: FAQ */}
      <section style={{ padding: '80px 24px', background: '#f9fafb' }}>
        <div style={{ maxWidth: '760px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '40px' }}>
            <SectionLabel text="FAQ" />
            <h2 style={{ fontFamily: F, fontWeight: 800, fontSize: 'clamp(26px, 3.5vw, 36px)', color: '#111827', margin: '0' }}>Frequently Asked Questions</h2>
          </div>
          <div style={{ background: '#ffffff', borderRadius: '16px', padding: '8px 32px', border: '1px solid #e5e7eb' }}>
            {FAQS.map((f, i) => <FAQItem key={i} q={f.q} a={f.a} />)}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="bbp-bottom-frame" style={{ padding: '80px 24px', background: '#111827', textAlign: 'center' }}>
        <div style={{ maxWidth: '700px', margin: '0 auto' }}>
          <SectionLabel text="Get Started" />
          <h2 style={{ fontFamily: F, fontWeight: 800, fontSize: 'clamp(28px, 4vw, 46px)', color: 'white', margin: '0 0 16px', lineHeight: 1.15 }}>Ready to Find Out What AI Should Do for Your Business?</h2>
          <p style={{ fontFamily: F, fontSize: '17px', color: 'rgba(255,255,255,0.6)', lineHeight: 1.7, marginBottom: '36px' }}>Book an AI consulting session or start with the 4-Hour AI Strategy Sprint. We'll help you find the practical AI opportunities that can help your business get more leads, save time, and grow.</p>
          <div style={{ display: 'flex', gap: '14px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link href="/request">
              <button style={{ padding: '15px 30px', borderRadius: '12px', background: 'linear-gradient(135deg, #F97316, #ea580c)', border: 'none', cursor: 'pointer', fontFamily: F, fontWeight: 700, fontSize: '16px', color: 'white', boxShadow: '0 6px 25px rgba(249,115,22,0.45)', display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
                Book AI Consulting <ArrowRight size={16} />
              </button>
            </Link>
            <Link href="/request">
              <button style={{ padding: '15px 30px', borderRadius: '12px', background: 'rgba(255,255,255,0.07)', border: '1px solid rgba(255,255,255,0.2)', cursor: 'pointer', fontFamily: F, fontWeight: 600, fontSize: '16px', color: 'white' }}>
                Book 4-Hour AI Strategy Sprint
              </button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
