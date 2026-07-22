/**
 * AlmaChat — Sales AI Concierge Chat Panel for betterbusinesspartnersllc.com
 * Full conversation flow: Q&A, lead capture, warm human tone
 * Topics: websites, AI, pricing, timelines, hosting, source code, process
 */

import { useState, useRef, useEffect } from 'react';
import { X, Send, ChevronDown } from 'lucide-react';
import { trpc } from '@/lib/trpc';

interface Message {
  id: string;
  from: 'scott' | 'user';
  text: string;
  time: string;
}

interface LeadData {
  name?: string;
  business?: string;
  phone?: string;
  email?: string;
  website?: string;
  project?: string;
  budget?: string;
  timeline?: string;
}

// ─── Knowledge base ───────────────────────────────────────────────────────────
const KNOWLEDGE: Record<string, string> = {
  what_build: `Great question! We build a wide range of digital products:\n\n• **Professional websites** — lead generation, service businesses, portfolios, e-commerce\n• **AI-powered websites** — sites with built-in chatbots, lead capture, and automation\n• **Web apps** — custom tools, calculators, dashboards, booking systems\n• **AI chatbots** — smart assistants trained on your business that answer questions 24/7\n• **Lead capture systems** — forms, funnels, and follow-up automation\n• **Scheduling tools** — online booking integrated into your site\n• **Marketing collateral** — landing pages, email templates, digital assets\n\nMost sites take us about 2 days to build. Want me to tell you more about any of these?`,

  pricing: `Here's how our pricing works — and we try to keep it fair:\n\n**Setup Fee:** $500–$1,000 depending on complexity (most standard sites are around $700)\n\n**Monthly:** $300–$700/month for hosting, support, updates, and maintenance\n\n**AI Add-ons:** AI chatbots and automation tools are available as add-ons\n\n**Commitment:** We ask for a 1-year commitment to keep monthly pricing low. After that, you own the source code and can take it anywhere.\n\nOur whole model is built around helping small businesses afford great tech — setup covers our build time, monthly keeps everything running.\n\nWant a more specific estimate? Tell me what you're looking to build.`,

  timeline: `Most projects take us **1–2 business days** from start to launch. Here's the typical flow:\n\n1. **Day 1 morning** — You share your business details, goals, and any existing content\n2. **Day 1 afternoon** — We build the first version and share a preview link\n3. **Day 2** — Revisions, final polish, and go-live\n\nMore complex web apps or AI integrations may take 3–5 days.\n\nWe move fast because we use AI-assisted development — but we never sacrifice quality. Every site is reviewed and tested before delivery.`,

  ai_websites: `Yes — AI is one of our specialties! Here's what we can add to any website:\n\n• **AI chatbots** — like me! Trained on your business to answer questions, capture leads, and book appointments 24/7\n• **Smart lead forms** — forms that adapt based on what the visitor is looking for\n• **Automated follow-up** — when someone fills out a form, the system can auto-respond, qualify them, and notify you\n• **AI content** — we can help generate and optimize your site copy for SEO\n• **Scheduling automation** — AI-powered booking that syncs with your calendar\n\nWe've invested a lot of time learning this technology specifically so small businesses can benefit from it without overpaying.`,

  chatbot: `Absolutely — building AI chatbots is one of our core services.\n\nHere's what a Better Business Partners chatbot can do:\n\n• Answer questions about your business 24/7/365\n• Capture visitor names, emails, and phone numbers\n• Qualify leads before they reach you\n• Book appointments directly into your calendar\n• Escalate to a human (you) when needed via text or email\n\nThe bot is trained on your specific business — your services, pricing, FAQs, and personality.\n\nWant to know what it would cost to add one to your site?`,

  source_code: `Yes — you own your source code. Period.\n\nHere's our policy:\n• During your 1-year commitment, we host and maintain everything\n• After 1 year, if you decide to leave, we export and hand over the complete source code\n• You can take it to any developer or hosting provider\n• No lock-in, no ransom — it's yours\n\nWe ask for the 1-year commitment because it lets us keep monthly pricing low. We'd rather earn your long-term business than overcharge upfront.`,

  hosting: `We handle all hosting as part of your monthly plan. Here's what's included:\n\n• Fast, reliable cloud hosting\n• SSL certificate (the little padlock in your browser)\n• Regular backups\n• Security monitoring\n• Performance optimization\n• Software updates\n• Technical support\n\nYou never have to worry about servers, domain renewals, or "the site went down" calls. We handle it.\n\nMonthly hosting ranges from $300–$700 depending on your plan.`,

  leads: `Getting more leads is exactly what we design for. Here's our approach:\n\n• **Lead capture forms** on every key page — not just the contact page\n• **Clear calls-to-action** that tell visitors exactly what to do next\n• **SEO optimization** so the right people find you on Google\n• **AI chatbots** that engage visitors who don't fill out forms\n• **Fast load times** — slow sites lose leads before they even see your offer\n• **Mobile-first design** — over 60% of web traffic is mobile\n\nWe build sites designed to generate leads, not just look pretty. Want to talk about your specific situation?`,

  process: `Here's exactly how working with us goes:\n\n**Step 1 — Tell us what you need**\nFill out our quick form or text us at 801-624-8688. Tell us your business, goals, and any examples you like.\n\n**Step 2 — We build a first version**\nUsually within 24 hours, you'll have a preview link to review.\n\n**Step 3 — Revisions**\nWe refine until you're happy. Most clients need 1–2 rounds.\n\n**Step 4 — Go live**\nWe deploy to your domain and handle all the technical setup.\n\n**Step 5 — Ongoing support**\nMonthly plan covers updates, hosting, and support.\n\nSimple. Fast. No tech headaches for you.`,

  about: `Better Business Partners LLC was founded by Alma, who spent 33 years in software sales before making a decision: instead of being replaced by AI, they decided to master it.\n\nThe agency was built with one mission: help small businesses and entrepreneurs use modern websites and AI tools to actually make more money — without overpaying for it.\n\nOur team handles client care and relationships with a personal touch.\n\nWe're based in Utah and Florida, and we work with businesses across the country.\n\nOur business model is simple: reasonable setup fees + affordable monthly plans. We want long-term relationships, not one-time transactions.`,

  contact: `The best way to reach us:\n\n📱 **Text:** 801-624-8688 ← fastest response\n📧 **Email:** sales@wastachgroiai.com\n\nWe typically respond within a few hours during business hours, and often faster.\n\nOr I can collect your info right now and have someone reach out to you — just say "contact me" and I'll get your details.`,

  commitment: `We ask for a **1-year commitment** — here's why that's actually good for you:\n\n• It lets us keep monthly pricing significantly lower than if you paid month-to-month\n• It gives us time to properly support, update, and grow your site\n• It aligns our incentives — we want your site to succeed long-term\n\nAfter 1 year:\n• You can renew at the same rate\n• Or we hand over the complete source code and you're free to go\n• No penalties, no games\n\nMost clients stay because the value is there. But we never hold you hostage.`,

  training: `Yes — we offer training for people who want to learn how to build websites and AI tools themselves.\n\nWe especially love working with:\n• **Retirees and seniors** looking for a meaningful side income\n• **Career changers** who want to enter the tech space\n• **Entrepreneurs** who want to understand what they're paying for\n\nScott built this agency partly to prove that anyone — regardless of age or background — can learn to use these tools. If you're interested in training, reach out and we'll talk about options.`,
};

// ─── Starter chips ────────────────────────────────────────────────────────────
const STARTERS = [
  { label: "What can you build?", key: 'what_build' },
  { label: "How much does it cost?", key: 'pricing' },
  { label: "Can you add AI to my site?", key: 'ai_websites' },
  { label: "Can you build a chatbot?", key: 'chatbot' },
  { label: "How long does it take?", key: 'timeline' },
  { label: "Do I own the source code?", key: 'source_code' },
  { label: "I want more leads", key: 'leads' },
  { label: "Have someone contact me", key: 'COLLECT_LEAD' },
];

// ─── Simple keyword matcher ───────────────────────────────────────────────────
function getResponse(input: string): string | null {
  const t = input.toLowerCase();
  if (t.includes('build') || t.includes('make') || t.includes('create') || t.includes('what do you')) return KNOWLEDGE.what_build;
  if (t.includes('pric') || t.includes('cost') || t.includes('much') || t.includes('fee') || t.includes('charge')) return KNOWLEDGE.pricing;
  if (t.includes('ai') || t.includes('artificial') || t.includes('smart') || t.includes('automat')) return KNOWLEDGE.ai_websites;
  if (t.includes('chatbot') || t.includes('chat bot') || t.includes('bot') || t.includes('assistant')) return KNOWLEDGE.chatbot;
  if (t.includes('time') || t.includes('long') || t.includes('fast') || t.includes('quick') || t.includes('days')) return KNOWLEDGE.timeline;
  if (t.includes('source') || t.includes('code') || t.includes('own') || t.includes('mine')) return KNOWLEDGE.source_code;
  if (t.includes('host') || t.includes('server') || t.includes('uptime')) return KNOWLEDGE.hosting;
  if (t.includes('lead') || t.includes('customer') || t.includes('traffic') || t.includes('seo')) return KNOWLEDGE.leads;
  if (t.includes('process') || t.includes('how does') || t.includes('how do') || t.includes('work')) return KNOWLEDGE.process;
  if (t.includes('about') || t.includes('who') || t.includes('scott') || t.includes('agency') || t.includes('story')) return KNOWLEDGE.about;
  if (t.includes('contact') || t.includes('reach') || t.includes('call') || t.includes('text') || t.includes('email') || t.includes('phone')) return KNOWLEDGE.contact;
  if (t.includes('commit') || t.includes('contract') || t.includes('year') || t.includes('lock')) return KNOWLEDGE.commitment;
  if (t.includes('train') || t.includes('learn') || t.includes('senior') || t.includes('retire') || t.includes('teach')) return KNOWLEDGE.training;
  return null;
}

function now() {
  return new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

function uid() {
  return Math.random().toString(36).slice(2);
}

// ─── Lead capture flow ────────────────────────────────────────────────────────
type LeadStep = 'idle' | 'name' | 'business' | 'phone' | 'email' | 'project' | 'done';

const LEAD_PROMPTS: Record<LeadStep, string> = {
  idle: '',
  name: "I'd love to help connect you with our team. What's your name?",
  business: "Great, {name}! What's the name of your business?",
  phone: "What's the best phone number to reach you? (We prefer text — it's faster!)",
  email: "And your email address?",
  project: "Last one — what are you looking to build or improve? Even a rough idea is fine.",
  done: "Perfect — I've got everything I need! 🎉\n\nI'll pass this along to our team right away. Expect a text or email within a few hours.\n\nIn the meantime, feel free to keep asking me questions — I'm here 24/7. Is there anything else I can help with?",
};

// ─── Component ────────────────────────────────────────────────────────────────
export default function AlmaChat({ onClose }: { onClose: () => void }) {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: uid(),
      from: 'scott',
      text: "Hi, I'm Alma AI 👋\n\nI'm here 24/7/365 to help you explore websites, AI chatbots, lead tools, and automation.\n\nTell me what you want to build, and I'll help point you in the right direction.",
      time: now(),
    },
  ]);
  const [input, setInput] = useState('');
  const [leadStep, setLeadStep] = useState<LeadStep>('idle');
  const [leadData, setLeadData] = useState<LeadData>({});
  const [isTyping, setIsTyping] = useState(false);
  const [showStarters, setShowStarters] = useState(true);
  const bottomRef = useRef<HTMLDivElement>(null);
  const chatMutation = trpc.alma.chat.useMutation();

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const addAlmaMessage = (text: string, delay = 900) => {
    setIsTyping(true);
    setTimeout(() => {
      setIsTyping(false);
      setMessages(prev => [...prev, { id: uid(), from: 'scott', text, time: now() }]);
    }, delay);
  };

  const handleSend = (text?: string) => {
    const msg = (text ?? input).trim();
    if (!msg) return;
    setInput('');
    setShowStarters(false);

    // Add user message
    setMessages(prev => [...prev, { id: uid(), from: 'user', text: msg, time: now() }]);

    // ── Lead capture flow ──
    if (leadStep !== 'idle') {
      handleLeadStep(msg);
      return;
    }

    // ── Trigger lead capture ──
    if (msg === 'COLLECT_LEAD' || msg.toLowerCase().includes('contact me') || msg.toLowerCase().includes('reach out') || msg.toLowerCase().includes('follow up')) {
      setLeadStep('name');
      addAlmaMessage(LEAD_PROMPTS.name);
      return;
    }

    // ── Live LLM response ──
    const conversationHistory = messages
      .filter(m => m.from !== 'scott' || m.id !== messages[0]?.id) // skip welcome
      .map(m => ({
        role: m.from === 'user' ? 'user' as const : 'assistant' as const,
        content: m.text,
      }));
    // Add the current user message
    conversationHistory.push({ role: 'user', content: msg });

    setIsTyping(true);
    chatMutation.mutate(
      { messages: conversationHistory },
      {
        onSuccess: (data) => {
          setIsTyping(false);
          const replyText = typeof data.reply === 'string' ? data.reply : String(data.reply);
          setMessages(prev => [...prev, { id: uid(), from: 'scott', text: replyText, time: now() }]);
        },
        onError: () => {
          setIsTyping(false);
          setMessages(prev => [...prev, {
            id: uid(),
            from: 'scott',
            text: "I'm having a little trouble right now. Please text us directly at 801-624-8688 or say \"contact me\" and I'll collect your info for a callback.",
            time: now(),
          }]);
        },
      }
    );
  };

  const handleLeadStep = (value: string) => {
    switch (leadStep) {
      case 'name':
        setLeadData(d => ({ ...d, name: value }));
        setLeadStep('business');
        addAlmaMessage(LEAD_PROMPTS.business.replace('{name}', value));
        break;
      case 'business':
        setLeadData(d => ({ ...d, business: value }));
        setLeadStep('phone');
        addAlmaMessage(LEAD_PROMPTS.phone);
        break;
      case 'phone':
        setLeadData(d => ({ ...d, phone: value }));
        setLeadStep('email');
        addAlmaMessage(LEAD_PROMPTS.email);
        break;
      case 'email':
        setLeadData(d => ({ ...d, email: value }));
        setLeadStep('project');
        addAlmaMessage(LEAD_PROMPTS.project);
        break;
      case 'project':
        setLeadData(d => ({ ...d, project: value }));
        setLeadStep('done');
        addAlmaMessage(LEAD_PROMPTS.done, 1200);
        // In a real backend this would POST the lead data
        console.log('Lead captured:', { ...leadData, project: value });
        break;
      default:
        setLeadStep('idle');
        break;
    }
  };

  const handleStarterClick = (key: string, label: string) => {
    setShowStarters(false);
    if (key === 'COLLECT_LEAD') {
      setMessages(prev => [...prev, { id: uid(), from: 'user', text: label, time: now() }]);
      setLeadStep('name');
      addAlmaMessage(LEAD_PROMPTS.name);
    } else {
      setMessages(prev => [...prev, { id: uid(), from: 'user', text: label, time: now() }]);
      addAlmaMessage(KNOWLEDGE[key] ?? "Let me look that up for you...");
    }
  };

  // Format text with **bold** markdown
  const formatText = (text: string) => {
    return text.split('\n').map((line, i) => {
      const parts = line.split(/\*\*(.*?)\*\*/g);
      return (
        <span key={i}>
          {parts.map((part, j) =>
            j % 2 === 1 ? <strong key={j}>{part}</strong> : part
          )}
          {i < text.split('\n').length - 1 && <br />}
        </span>
      );
    });
  };

  return (
    <div style={{
      width: '340px',
      maxWidth: 'calc(100vw - 40px)',
      background: 'white',
      borderRadius: '20px',
      boxShadow: '0 20px 60px rgba(0,0,0,0.18), 0 4px 16px rgba(0,0,0,0.1)',
      display: 'flex',
      flexDirection: 'column',
      overflow: 'hidden',
      fontFamily: "'Plus Jakarta Sans', sans-serif",
      border: '1px solid #E5E7EB',
      maxHeight: '520px',
    }}>
      {/* Header */}
      <div style={{
        background: 'linear-gradient(135deg, #1a1a2e 0%, #2d2d4e 100%)',
        padding: '14px 16px',
        display: 'flex',
        alignItems: 'center',
        gap: '10px',
      }}>
        {/* Avatar small */}
        <div style={{
          width: '38px', height: '38px',
          borderRadius: '50%',
          background: '#374151',
          overflow: 'hidden',
          flexShrink: 0,
          border: '2px solid rgba(249,115,22,0.6)',
        }}>
          <img
            src="/manus-storage/alma-ai-photo-v2_0228959b.png"
            alt="Alma AI"
            style={{ width: '38px', height: '38px', objectFit: 'cover', objectPosition: 'center top', borderRadius: '50%', display: 'block' }}
          />
        </div>
        <div style={{ flex: 1 }}>
          <div style={{ color: 'white', fontWeight: 700, fontSize: '14px', lineHeight: 1.2 }}>Alma AI</div>
          <div style={{ color: '#9CA3AF', fontSize: '11px', display: 'flex', alignItems: 'center', gap: '5px' }}>
            <span style={{ width: '7px', height: '7px', background: '#22C55E', borderRadius: '50%', display: 'inline-block' }} />
            Sales Team · Online 24/7
          </div>
        </div>
        <button
          onClick={onClose}
          style={{
            background: 'rgba(255,255,255,0.1)',
            border: 'none',
            borderRadius: '8px',
            width: '28px', height: '28px',
            cursor: 'pointer',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            color: 'white',
          }}
        >
          <X size={14} />
        </button>
      </div>

      {/* Messages */}
      <div style={{
        flex: 1,
        overflowY: 'auto',
        padding: '14px',
        display: 'flex',
        flexDirection: 'column',
        gap: '10px',
        background: '#F9FAFB',
      }}>
        {messages.map(msg => (
          <div key={msg.id} style={{
            display: 'flex',
            justifyContent: msg.from === 'user' ? 'flex-end' : 'flex-start',
            gap: '8px',
            alignItems: 'flex-end',
          }}>
            {msg.from === 'scott' && (
              <div style={{
                width: '26px', height: '26px', borderRadius: '50%',
                background: '#1a1a2e', flexShrink: 0,
                overflow: 'hidden',
                border: '1px solid rgba(249,115,22,0.4)',
              }}>
                <img src="/manus-storage/alma-ai-photo-v2_0228959b.png" alt="Alma" style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center top', display: 'block' }} />
              </div>
            )}
            <div style={{
              maxWidth: '80%',
              background: msg.from === 'user' ? '#F97316' : 'white',
              color: msg.from === 'user' ? 'white' : '#1a1a2e',
              borderRadius: msg.from === 'user' ? '16px 16px 4px 16px' : '16px 16px 16px 4px',
              padding: '10px 13px',
              fontSize: '13px',
              lineHeight: 1.55,
              boxShadow: '0 1px 4px rgba(0,0,0,0.08)',
              border: msg.from === 'scott' ? '1px solid #E5E7EB' : 'none',
            }}>
              {formatText(msg.text)}
              <div style={{
                fontSize: '10px',
                color: msg.from === 'user' ? 'rgba(255,255,255,0.7)' : '#9CA3AF',
                marginTop: '4px',
                textAlign: 'right',
              }}>{msg.time}</div>
            </div>
          </div>
        ))}

        {/* Typing indicator */}
        {isTyping && (
          <div style={{ display: 'flex', alignItems: 'flex-end', gap: '8px' }}>
            <div style={{
              width: '26px', height: '26px', borderRadius: '50%',
              background: '#1a1a2e', flexShrink: 0,
              overflow: 'hidden',
              border: '1px solid rgba(249,115,22,0.4)',
            }}>
              <img src="/manus-storage/alma-ai-photo-v2_0228959b.png" alt="Alma" style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center top', display: 'block' }} />
            </div>
            <div style={{
              background: 'white',
              border: '1px solid #E5E7EB',
              borderRadius: '16px 16px 16px 4px',
              padding: '10px 14px',
              display: 'flex', gap: '4px', alignItems: 'center',
            }}>
              {[0, 1, 2].map(i => (
                <span key={i} style={{
                  width: '7px', height: '7px',
                  background: '#9CA3AF',
                  borderRadius: '50%',
                  display: 'inline-block',
                  animation: `scottDot 1.2s ease-in-out ${i * 0.2}s infinite`,
                }} />
              ))}
            </div>
          </div>
        )}

        {/* Conversation starters */}
        {showStarters && !isTyping && (
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginTop: '4px' }}>
            {STARTERS.map(s => (
              <button
                key={s.key}
                onClick={() => handleStarterClick(s.key, s.label)}
                style={{
                  background: 'white',
                  border: '1.5px solid #E5E7EB',
                  borderRadius: '20px',
                  padding: '5px 11px',
                  fontSize: '11.5px',
                  fontFamily: "'Plus Jakarta Sans', sans-serif",
                  fontWeight: 600,
                  color: '#374151',
                  cursor: 'pointer',
                  transition: 'all 0.15s ease',
                  whiteSpace: 'nowrap',
                }}
                onMouseEnter={e => {
                  (e.target as HTMLButtonElement).style.background = '#F97316';
                  (e.target as HTMLButtonElement).style.color = 'white';
                  (e.target as HTMLButtonElement).style.borderColor = '#F97316';
                }}
                onMouseLeave={e => {
                  (e.target as HTMLButtonElement).style.background = 'white';
                  (e.target as HTMLButtonElement).style.color = '#374151';
                  (e.target as HTMLButtonElement).style.borderColor = '#E5E7EB';
                }}
              >
                {s.label}
              </button>
            ))}
          </div>
        )}

        <div ref={bottomRef} />
      </div>

      {/* Input */}
      <div style={{
        padding: '10px 12px',
        borderTop: '1px solid #E5E7EB',
        background: 'white',
        display: 'flex',
        gap: '8px',
        alignItems: 'flex-end',
      }}>
        <textarea
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={e => {
            if (e.key === 'Enter' && !e.shiftKey) {
              e.preventDefault();
              handleSend();
            }
          }}
          placeholder="Ask me anything..."
          rows={1}
          style={{
            flex: 1,
            border: '1.5px solid #E5E7EB',
            borderRadius: '12px',
            padding: '9px 12px',
            fontSize: '13px',
            fontFamily: "'Plus Jakarta Sans', sans-serif",
            resize: 'none',
            outline: 'none',
            lineHeight: 1.5,
            color: '#1a1a2e',
            background: '#F9FAFB',
            maxHeight: '80px',
            overflowY: 'auto',
          }}
          onFocus={e => { e.target.style.borderColor = '#F97316'; }}
          onBlur={e => { e.target.style.borderColor = '#E5E7EB'; }}
        />
        <button
          type="button"
          onClick={() => handleSend()}
          disabled={!input.trim() || isTyping}
          style={{
            width: '38px', height: '38px',
            borderRadius: '12px',
            background: (input.trim() && !isTyping) ? '#F97316' : '#E5E7EB',
            border: 'none',
            cursor: (input.trim() && !isTyping) ? 'pointer' : 'default',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            transition: 'background 0.2s ease',
            flexShrink: 0,
          }}
        >
          <Send size={15} color={(input.trim() && !isTyping) ? 'white' : '#9CA3AF'} />
        </button>
      </div>

      {/* Footer */}
      <div style={{
        padding: '6px 14px 8px',
        background: 'white',
        borderTop: '1px solid #F3F4F6',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
      }}>
        <span style={{ fontSize: '10px', color: '#9CA3AF', fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
          📱 Text: 801-624-8688
        </span>
        <a
          href="mailto:sales@wastachgroiai.com"
          style={{ fontSize: '10px', color: '#F97316', textDecoration: 'none', fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 600 }}
        >
          sales@wastachgroiai.com
        </a>
      </div>

      <style>{`
        @keyframes scottDot {
          0%,80%,100% { transform: scale(0.6); opacity: 0.4; }
          40%          { transform: scale(1); opacity: 1; }
        }
      `}</style>
    </div>
  );
}
