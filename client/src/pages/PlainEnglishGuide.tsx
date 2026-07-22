/**
 * Plain English AI Guide
 * "The Sanity Page" — defines every confusing AI/tech term for small business owners
 * Design: clean, readable, light background, dark cards, organized by category
 */
import { useState } from 'react';
import { Link } from 'wouter';
import { Search, ChevronDown, ChevronUp, CheckCircle, ArrowRight } from 'lucide-react';

const FONT = "'Plus Jakarta Sans', sans-serif";

// ─── GLOSSARY DATA ─────────────────────────────────────────────────────────────
const CATEGORIES = [
  {
    id: 'ai-basics',
    label: 'AI Basics',
    emoji: '🤖',
    color: '#F97316',
    desc: 'The words everyone throws around but nobody explains',
    terms: [
      {
        term: 'AI (Artificial Intelligence)',
        plain: 'Software that can learn, make decisions, and do tasks that used to require a human.',
        example: 'When Netflix recommends a show you actually want to watch — that\'s AI. When your email filters spam — that\'s AI. When a chatbot answers your customer\'s question at midnight — that\'s AI.',
        myth: 'It\'s not a robot. It\'s not magic. It\'s software that gets smarter the more it\'s used.',
      },
      {
        term: 'AI Consulting',
        plain: 'Someone sits down with you and figures out where AI can actually help YOUR business — then tells you what to do first.',
        example: 'A plumber calls us. We look at how they run their business. We find that they\'re spending 3 hours a day answering the same 10 questions by phone. We tell them: "Build a chatbot. Here\'s exactly what it should say." That\'s AI consulting.',
        myth: 'It\'s not a sales pitch for software. It\'s not a 200-page report. It\'s a practical conversation that ends with a clear action plan.',
      },
      {
        term: 'Machine Learning',
        plain: 'A type of AI that gets better at its job the more it does it — like a new employee who learns your business over time.',
        example: 'A spam filter that starts out okay and gets really good after a few months because it\'s been watching what you mark as spam.',
        myth: 'You don\'t need to understand how it works. You just need to know: the more data it sees, the better it gets.',
      },
      {
        term: 'Large Language Model (LLM)',
        plain: 'The technology behind ChatGPT, Claude, and Gemini. It\'s software trained on billions of pages of text so it can read, write, and answer questions like a human.',
        example: 'When you ask ChatGPT to write an email and it sounds like a real person wrote it — that\'s an LLM doing the work.',
        myth: 'It doesn\'t "think." It predicts what word comes next based on patterns. But the output is often indistinguishable from human writing.',
      },
      {
        term: 'Prompt',
        plain: 'The instructions you give to an AI tool. The better your instructions, the better the result.',
        example: '"Write a 3-sentence bio for my plumbing company" is a prompt. "Write a 3-sentence bio for my plumbing company in Salt Lake City that specializes in emergency repairs and has been in business 15 years" is a much better prompt.',
        myth: 'Most people give terrible prompts and then say AI doesn\'t work. Better prompts = dramatically better results.',
      },
      {
        term: 'Generative AI',
        plain: 'AI that creates new things — text, images, videos, audio — instead of just analyzing existing data.',
        example: 'ChatGPT writing your website copy. Midjourney creating a logo concept. ElevenLabs turning text into a voice recording. All generative AI.',
        myth: 'It\'s not copying from somewhere. It\'s generating something new based on patterns it learned.',
      },
    ],
  },
  {
    id: 'ai-tools',
    label: 'AI Tools & Products',
    emoji: '🛠️',
    color: '#3B82F6',
    desc: 'What all these AI products actually do',
    terms: [
      {
        term: 'ChatGPT',
        plain: 'An AI from OpenAI that can write, research, answer questions, summarize documents, write code, and have a conversation. Think of it as a very smart assistant that never sleeps.',
        example: 'You paste in a customer complaint and ask "How should I respond to this?" and it writes a professional, calm reply in seconds.',
        myth: 'It doesn\'t browse the internet in real time (unless you use the paid version). It can be wrong. Always double-check facts.',
      },
      {
        term: 'Claude',
        plain: 'An AI from Anthropic, similar to ChatGPT but often better at long documents, nuanced writing, and following complex instructions.',
        example: 'You upload a 40-page contract and ask "What are the 5 things I should be worried about?" and it reads the whole thing and tells you.',
        myth: 'It\'s not the same as ChatGPT. Different strengths. Some tasks it does better, some worse.',
      },
      {
        term: 'Gemini',
        plain: 'Google\'s AI. Strong at research, real-time information, and tasks that connect to Google products like Docs, Gmail, and Search.',
        example: 'You ask it to find recent news about your competitor and summarize what\'s happening — it pulls live results.',
        myth: 'It\'s not just Google Search with a chat interface. It can reason, write, and analyze, not just look things up.',
      },
      {
        term: 'Alma AI',
        plain: 'The core intelligence system behind everything Better Business Partners builds. Alma AI powers our websites, web apps, loyalty tools, AI agents, and revenue systems. It normalizes information, compares AI outputs, organizes business data, and creates tools that help companies make better decisions and more money.',
        example: 'Your website chatbot, your competitor research tool, your loyalty app, and your revenue dashboard are all powered by Alma AI behind the scenes.',
        myth: 'Alma AI is not a chatbot or a search bar. It is the intelligence layer that makes all of our products smarter. Avery AI is one product built on top of Alma AI.',
      },
      {
        term: 'Avery AI',
        plain: 'Our public AI search engine, powered by Alma AI. Instead of picking one AI tool and hoping it\'s the best one, Avery runs your question through multiple AI engines at once, compares the answers, and builds you the strongest possible result. Avery AI is the search experience. Alma AI is the intelligence system behind it.',
        example: 'You ask "What should my restaurant\'s marketing focus be this summer?" Avery asks ChatGPT, Claude, Gemini, and Grok the same question — then compares where they agree, where they differ, and builds one final answer that\'s better than any single AI could give you.',
        myth: 'It\'s not just a chatbot. It\'s a research and decision-making engine.',
      },
      {
        term: 'AI Chatbot',
        plain: 'A program on your website that can have a real conversation with visitors — answer questions, collect their contact info, and help them find what they need — without you being there.',
        example: 'A dental office puts a chatbot on their website. At 10pm, a patient asks "Do you take Delta Dental insurance?" The chatbot answers yes, explains the process, and books them an appointment — all without the front desk doing anything.',
        myth: 'Modern AI chatbots are not the clunky "press 1 for yes, press 2 for no" systems from 10 years ago. They have real conversations.',
      },
      {
        term: 'AI Phone Agent',
        plain: 'An AI that can answer your business phone, have a real conversation, answer questions, take messages, and even book appointments — in a voice that sounds human.',
        example: 'You\'re a contractor. Your phone rings 40 times a day. An AI phone agent answers every call, qualifies the lead, and books the ones worth your time into your calendar.',
        myth: 'People often can\'t tell they\'re talking to an AI. The technology has gotten that good.',
      },
      {
        term: 'AI Virtual Assistant',
        plain: 'An AI that knows your business and can handle specific tasks for you — answering emails, summarizing reports, drafting responses, organizing information.',
        example: 'Every morning it reads your overnight emails, flags the urgent ones, drafts replies for the routine ones, and gives you a summary of what happened while you slept.',
        myth: 'It\'s not the same as Siri or Alexa. Those are voice interfaces. An AI virtual assistant is trained on YOUR business and does real work.',
      },
    ],
  },
  {
    id: 'ai-agents',
    label: 'AI Agents & Automation',
    emoji: '⚡',
    color: '#8B5CF6',
    desc: 'The stuff that actually does work for you',
    terms: [
      {
        term: 'AI Agent',
        plain: 'An AI that doesn\'t just answer questions — it takes actions. It can browse the web, send emails, fill out forms, pull data from systems, and complete multi-step tasks on its own.',
        example: 'You tell an AI agent: "Find me 50 restaurants in Denver that don\'t have a website." It searches the web, cross-references business directories, filters the results, and hands you a spreadsheet — in 10 minutes.',
        myth: 'It\'s not magic. It\'s a very capable program that can use other software tools the same way a human would.',
      },
      {
        term: 'Automation',
        plain: 'Setting up a system so that when X happens, Y automatically happens — without you doing anything.',
        example: 'When someone fills out your contact form → they automatically get a welcome email → your CRM creates a new lead → you get a text notification. All of that happens in seconds, automatically, every time.',
        myth: 'Automation isn\'t just for big companies. A one-person business can save 10+ hours a week with basic automation.',
      },
      {
        term: 'Workflow Automation',
        plain: 'A series of automated steps that handle a business process from start to finish — no human needed in the middle.',
        example: 'A new customer signs up → invoice is created → welcome email sent → onboarding checklist assigned → calendar invite sent → all automatically.',
        myth: 'You don\'t need to be technical to use it. Tools like Zapier and Make let you build automations by clicking, not coding.',
      },
      {
        term: 'AI Chief of Staff',
        plain: 'An AI that acts like a senior assistant who knows your whole business — summarizes what happened, flags what needs attention, prepares you for meetings, and keeps things moving.',
        example: 'Every morning you get a briefing: "3 leads came in overnight. Your biggest client opened your proposal. Your team missed a deadline on Project X. Here\'s what needs your attention today."',
        myth: 'It\'s not a replacement for your team. It\'s a layer that keeps you informed and in control without you having to chase information.',
      },
      {
        term: 'AI Workforce',
        plain: 'A team of AI agents working together — each one handling a different part of your business — like having a full staff that works 24/7 and never calls in sick.',
        example: 'One AI handles customer inquiries. Another monitors your reviews and flags negative ones. Another finds new leads. Another sends follow-up emails. They all work together automatically.',
        myth: 'It doesn\'t replace your human team. It handles the repetitive, time-consuming work so your people can focus on what actually requires a human.',
      },
    ],
  },
  {
    id: 'marketing-terms',
    label: 'Marketing & Lead Gen',
    emoji: '📈',
    color: '#22C55E',
    desc: 'What marketers say vs. what they actually mean',
    terms: [
      {
        term: 'Lead Generation',
        plain: 'Finding people who might want to buy from you and getting their contact information so you can follow up.',
        example: 'Running a Facebook ad that offers a free estimate → someone fills out the form → you now have a lead.',
        myth: '"Leads" are not customers. They\'re interested people. The work of turning them into customers is called sales.',
      },
      {
        term: 'Pipeline',
        plain: 'The list of potential customers you\'re currently working on — from first contact to closed deal.',
        example: 'You have 20 people who asked for a quote. 5 are ready to buy. 10 are thinking about it. 5 went cold. That\'s your pipeline.',
        myth: 'A full pipeline doesn\'t mean a full bank account. You need a process to move people through it.',
      },
      {
        term: 'Conversion Rate',
        plain: 'The percentage of visitors (or leads) who actually do what you want them to do.',
        example: '100 people visit your website. 3 fill out the contact form. Your conversion rate is 3%. Industry average for most small businesses is 2-5%.',
        myth: 'A "good" conversion rate varies wildly by industry. The goal is to improve YOUR rate over time, not hit some magic number.',
      },
      {
        term: 'SEO (Search Engine Optimization)',
        plain: 'Making your website show up higher on Google when people search for what you sell.',
        example: 'Someone in Phoenix types "emergency plumber near me." If your plumbing website is optimized, you show up on page 1. If not, you\'re invisible.',
        myth: 'SEO is not a one-time fix. It\'s ongoing work. And it takes 3-6 months to see results. Anyone promising instant results is lying.',
      },
      {
        term: 'ICP (Ideal Customer Profile)',
        plain: 'A description of your best customer — the type of person or business most likely to buy from you, stay with you, and refer others.',
        example: 'For a commercial cleaning company: "Office buildings with 20-100 employees, within 30 miles, that have had a cleaning service before and care about reliability over price."',
        myth: 'Most businesses say "everyone is my customer." That\'s why most businesses struggle. The more specific your ICP, the more effective your marketing.',
      },
      {
        term: 'Revenue Pages',
        plain: 'Pages on your website built specifically for one type of customer — so when they land on it, they immediately feel like it was made for them.',
        example: 'A landscaping company has one generic homepage. But they also have a page just for HOAs, a page just for commercial properties, and a page just for new construction. Each one speaks directly to that customer\'s specific needs.',
        myth: 'One generic homepage cannot speak to every customer equally well. Specific pages convert dramatically better.',
      },
      {
        term: 'CTA (Call to Action)',
        plain: 'The button or line of text that tells someone what to do next.',
        example: '"Book a Free Call," "Get My Free Quote," "See How It Works" — these are CTAs. They tell the visitor what step to take.',
        myth: '"Click Here" and "Submit" are terrible CTAs. The more specific and benefit-focused, the more people click.',
      },
      {
        term: 'Funnel',
        plain: 'The path a stranger takes to become a customer — from first hearing about you to actually paying you.',
        example: 'See your ad → visit your website → read about your service → fill out a form → get a call → become a customer. That\'s a funnel.',
        myth: 'Funnels don\'t have to be complicated. The best ones are simple, clear, and remove every possible reason for someone to say no.',
      },
    ],
  },
  {
    id: 'website-terms',
    label: 'Website & Tech',
    emoji: '🌐',
    color: '#EC4899',
    desc: 'What the web people are actually talking about',
    terms: [
      {
        term: 'Website Scan',
        plain: 'We look at your current website and tell you what\'s working, what\'s broken, what customers you\'re missing, and what\'s costing you leads.',
        example: 'We scan a dentist\'s website and find: no page for cosmetic dentistry patients, no page for Spanish speakers, contact form broken on mobile, loading 8 seconds slow. That\'s a website scan.',
        myth: 'It\'s not a sales trick to scare you into buying something. It\'s a real analysis of what your website is and isn\'t doing.',
      },
      {
        term: 'Landing Page',
        plain: 'A single focused page built for one specific purpose — usually to get someone to take one action (call, fill out a form, buy something).',
        example: 'You run a Google ad for "roof repair Denver." The ad takes people to a page that\'s ONLY about roof repair in Denver, with a big "Get a Free Estimate" button. That\'s a landing page.',
        myth: 'Sending ad traffic to your homepage is one of the most common and expensive mistakes small businesses make.',
      },
      {
        term: 'CRM (Customer Relationship Manager)',
        plain: 'Software that keeps track of all your customers and leads — who they are, what you talked about, what they bought, and when to follow up.',
        example: 'Instead of keeping leads in a spreadsheet and forgetting to call people back, a CRM reminds you, tracks every conversation, and shows you who\'s about to close.',
        myth: 'You don\'t need a $500/month enterprise CRM. For most small businesses, a simple $30/month tool does everything you need.',
      },
      {
        term: 'API',
        plain: 'A way for two software programs to talk to each other and share information automatically.',
        example: 'When someone books an appointment on your website and it automatically shows up in your Google Calendar — that\'s an API connection doing the work.',
        myth: 'You don\'t need to understand how APIs work. You just need to know they exist and that they\'re what makes software integrations possible.',
      },
      {
        term: 'Responsive Design',
        plain: 'A website that automatically adjusts to look good on any screen — phone, tablet, or desktop.',
        example: 'You look at your website on your phone and everything is readable, buttons are easy to tap, and nothing is cut off. That\'s responsive design.',
        myth: 'Over 60% of web traffic is now on mobile. A website that only looks good on desktop is losing more than half its visitors.',
      },
      {
        term: 'Hosting',
        plain: 'The service that keeps your website files stored on a computer (server) that\'s always on, so people can visit your site anytime.',
        example: 'GoDaddy, Bluehost, and AWS are hosting companies. You pay them monthly to keep your website "on" and accessible.',
        myth: 'Cheap hosting = slow website = lower Google rankings = fewer customers. Don\'t skimp on hosting.',
      },
    ],
  },
  {
    id: 'bbp-terms',
    label: 'Our Services, Explained',
    emoji: '🏢',
    color: '#F97316',
    desc: 'What we actually do — in plain English',
    terms: [
      {
        term: 'AI Growth Lab',
        plain: 'Our collection of free AI tools built specifically for business owners — calculators, scanners, builders, and planners that give you real answers about your business.',
        example: 'Use the ROI Calculator to see what a chatbot would actually save you per year. Use the Website Scanner to find which customers you\'re missing. Use the Lead Gen Tool to find new prospects. All free.',
        myth: 'It\'s not a demo. These are real tools that give you real data about your specific business.',
      },
      {
        term: 'Revenue Page Hub',
        plain: 'We build a set of pages for your website — one for each type of customer you want to reach — so every visitor sees something that feels made for them.',
        example: 'A home services company gets pages for: homeowners, property managers, HOAs, commercial clients, and new construction. Each page speaks to that customer\'s specific problems and needs.',
        myth: 'This is not just "more pages." It\'s a strategy to make your website relevant to more people, which means more calls.',
      },
      {
        term: 'AI Strategy Sprint',
        plain: 'A 4-hour working session where we dig into your business, find every place AI can help, and give you a clear step-by-step plan to follow.',
        example: 'We spend 4 hours with a restaurant owner. We find: they spend 2 hours/day on reservations (automate it), they have no system for collecting reviews (fix it), their menu isn\'t showing up on Google (fix it). They leave with a prioritized action list.',
        myth: 'It\'s not a presentation. It\'s a working session. You leave with something you can actually use.',
      },
      {
        term: 'Done-For-You vs. DIY',
        plain: 'Done-For-You means we build it for you. DIY means we give you the tools and you build it yourself. Both are valid — it depends on your time and budget.',
        example: 'Done-For-You: We build your website, set up your chatbot, and manage everything. DIY: You use our website builder and chatbot planner to do it yourself at a fraction of the cost.',
        myth: 'Neither is better. DIY is cheaper. Done-For-You is faster and usually higher quality. We offer both.',
      },
    ],
  },
];

// ─── Term Card ─────────────────────────────────────────────────────────────────
function TermCard({ term, plain, example, myth, color }: {
  term: string; plain: string; example: string; myth: string; color: string;
}) {
  const [open, setOpen] = useState(false);
  return (
    <div
      style={{
        background: 'white',
        borderRadius: '14px',
        border: '1.5px solid #e5e7eb',
        overflow: 'hidden',
        transition: 'box-shadow 0.2s ease',
        boxShadow: open ? '0 8px 32px rgba(0,0,0,0.1)' : '0 2px 8px rgba(0,0,0,0.04)',
      }}
    >
      {/* Header */}
      <button
        onClick={() => setOpen(!open)}
        style={{
          width: '100%',
          background: 'none',
          border: 'none',
          cursor: 'pointer',
          padding: '20px 24px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '16px',
          textAlign: 'left',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div style={{
            width: '8px', height: '8px', borderRadius: '50%',
            background: color, flexShrink: 0,
          }} />
          <span style={{
            fontFamily: FONT, fontWeight: 700, fontSize: '16px', color: '#111827',
          }}>{term}</span>
        </div>
        <div style={{ color: '#9ca3af', flexShrink: 0 }}>
          {open ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
        </div>
      </button>

      {/* Plain English — always visible */}
      <div style={{ padding: '0 24px 16px', borderTop: '1px solid #f3f4f6' }}>
        <div style={{
          background: '#f9fafb',
          borderRadius: '10px',
          padding: '14px 16px',
          marginTop: '12px',
        }}>
          <div style={{
            fontFamily: FONT, fontSize: '11px', fontWeight: 700,
            color: color, letterSpacing: '0.08em', textTransform: 'uppercase',
            marginBottom: '6px',
          }}>Plain English</div>
          <p style={{
            fontFamily: FONT, fontSize: '15px', color: '#111827',
            lineHeight: 1.65, margin: 0, fontWeight: 500,
          }}>{plain}</p>
        </div>

        {/* Expandable: example + myth */}
        {open && (
          <div style={{ marginTop: '12px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {/* Real-world example */}
            <div style={{
              background: '#fff7ed',
              border: '1px solid #fed7aa',
              borderRadius: '10px',
              padding: '14px 16px',
            }}>
              <div style={{
                fontFamily: FONT, fontSize: '11px', fontWeight: 700,
                color: '#ea580c', letterSpacing: '0.08em', textTransform: 'uppercase',
                marginBottom: '6px',
              }}>Real-World Example</div>
              <p style={{
                fontFamily: FONT, fontSize: '14px', color: '#7c2d12',
                lineHeight: 1.65, margin: 0,
              }}>{example}</p>
            </div>

            {/* The truth */}
            <div style={{
              background: '#f0fdf4',
              border: '1px solid #bbf7d0',
              borderRadius: '10px',
              padding: '14px 16px',
            }}>
              <div style={{
                fontFamily: FONT, fontSize: '11px', fontWeight: 700,
                color: '#15803d', letterSpacing: '0.08em', textTransform: 'uppercase',
                marginBottom: '6px',
              }}>The Truth (No Hype)</div>
              <p style={{
                fontFamily: FONT, fontSize: '14px', color: '#14532d',
                lineHeight: 1.65, margin: 0,
              }}>{myth}</p>
            </div>
          </div>
        )}

        {!open && (
          <button
            onClick={() => setOpen(true)}
            style={{
              background: 'none', border: 'none', cursor: 'pointer',
              fontFamily: FONT, fontSize: '13px', color: color,
              fontWeight: 600, padding: '8px 0 0', display: 'flex',
              alignItems: 'center', gap: '4px',
            }}
          >
            See example + the truth <ChevronDown size={14} />
          </button>
        )}
      </div>
    </div>
  );
}

// ─── Main Page ─────────────────────────────────────────────────────────────────
export default function PlainEnglishGuide() {
  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState('all');

  const filtered = CATEGORIES.map(cat => ({
    ...cat,
    terms: cat.terms.filter(t =>
      search === '' ||
      t.term.toLowerCase().includes(search.toLowerCase()) ||
      t.plain.toLowerCase().includes(search.toLowerCase())
    ),
  })).filter(cat =>
    (activeCategory === 'all' || cat.id === activeCategory) && cat.terms.length > 0
  );

  const totalTerms = CATEGORIES.reduce((sum, c) => sum + c.terms.length, 0);

  return (
    <div style={{ background: '#f9fafb', minHeight: '100vh', fontFamily: FONT }}>
      {/* ── HERO ─────────────────────────────────────────────────────────────── */}
      <section style={{
        background: 'linear-gradient(160deg, #111827 0%, #1f2937 100%)',
        padding: '100px 24px 80px',
        position: 'relative',
        overflow: 'hidden',
      }}>
        {/* Glow */}
        <div style={{
          position: 'absolute', top: '-60px', right: '10%',
          width: '500px', height: '400px',
          background: 'radial-gradient(ellipse, rgba(249,115,22,0.15) 0%, transparent 70%)',
          pointerEvents: 'none',
        }} />
        <div style={{ maxWidth: '860px', margin: '0 auto', textAlign: 'center', position: 'relative' }}>
          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: '8px',
            background: 'rgba(249,115,22,0.12)', border: '1px solid rgba(249,115,22,0.3)',
            borderRadius: '100px', padding: '6px 16px', marginBottom: '28px',
          }}>
            <span style={{ fontSize: '14px' }}>🧠</span>
            <span style={{ fontWeight: 600, fontSize: '13px', color: '#F97316' }}>
              The Sanity Page — No Hype. No Jargon. Just the Truth.
            </span>
          </div>

          <h1 style={{
            fontWeight: 800,
            fontSize: 'clamp(32px, 5vw, 56px)',
            lineHeight: 1.1,
            letterSpacing: '-0.03em',
            color: 'white',
            margin: '0 0 20px',
          }}>
            AI & Tech Terms,{' '}
            <span style={{ color: '#F97316' }}>Explained Like You're a Human</span>
          </h1>

          <p style={{
            fontSize: '18px', color: 'rgba(255,255,255,0.7)',
            lineHeight: 1.7, margin: '0 0 16px', maxWidth: '640px', marginLeft: 'auto', marginRight: 'auto',
          }}>
            The AI industry is full of buzzwords designed to sound impressive and make you feel like you need an expert to understand anything. You don't. Here's what everything actually means.
          </p>
          <p style={{
            fontSize: '15px', color: 'rgba(255,255,255,0.45)',
            lineHeight: 1.6, margin: '0 auto 40px', maxWidth: '560px',
          }}>
            {totalTerms} terms defined. Plain English only. Real examples from real businesses. No sales pitch.
          </p>

          {/* Search */}
          <div style={{ position: 'relative', maxWidth: '480px', margin: '0 auto' }}>
            <Search size={18} style={{
              position: 'absolute', left: '16px', top: '50%',
              transform: 'translateY(-50%)', color: '#9ca3af',
            }} />
            <input
              type="text"
              placeholder="Search any term... (e.g. chatbot, SEO, pipeline)"
              value={search}
              onChange={e => setSearch(e.target.value)}
              style={{
                width: '100%',
                padding: '14px 16px 14px 46px',
                borderRadius: '12px',
                border: '1.5px solid rgba(255,255,255,0.15)',
                background: 'rgba(255,255,255,0.08)',
                color: 'white',
                fontFamily: FONT,
                fontSize: '15px',
                outline: 'none',
                boxSizing: 'border-box',
              }}
            />
          </div>
        </div>
      </section>

      {/* ── CATEGORY FILTER ──────────────────────────────────────────────────── */}
      <section style={{ background: 'white', borderBottom: '1px solid #e5e7eb', padding: '0 24px', position: 'sticky', top: 0, zIndex: 50 }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto', display: 'flex', gap: '4px', overflowX: 'auto', padding: '12px 0' }}>
          <button
            onClick={() => setActiveCategory('all')}
            style={{
              padding: '8px 16px', borderRadius: '8px', border: 'none', cursor: 'pointer',
              fontFamily: FONT, fontWeight: 600, fontSize: '13px', whiteSpace: 'nowrap',
              background: activeCategory === 'all' ? '#111827' : 'transparent',
              color: activeCategory === 'all' ? 'white' : '#6b7280',
            }}
          >
            All Terms ({totalTerms})
          </button>
          {CATEGORIES.map(cat => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              style={{
                padding: '8px 16px', borderRadius: '8px', border: 'none', cursor: 'pointer',
                fontFamily: FONT, fontWeight: 600, fontSize: '13px', whiteSpace: 'nowrap',
                background: activeCategory === cat.id ? cat.color : 'transparent',
                color: activeCategory === cat.id ? 'white' : '#6b7280',
              }}
            >
              {cat.emoji} {cat.label}
            </button>
          ))}
        </div>
      </section>

      {/* ── TERMS ────────────────────────────────────────────────────────────── */}
      <section style={{ padding: '48px 24px 80px' }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
          {filtered.length === 0 && (
            <div style={{ textAlign: 'center', padding: '80px 24px', color: '#6b7280' }}>
              <div style={{ fontSize: '48px', marginBottom: '16px' }}>🔍</div>
              <div style={{ fontWeight: 700, fontSize: '18px', color: '#111827', marginBottom: '8px' }}>
                No terms found for "{search}"
              </div>
              <div style={{ fontSize: '15px' }}>
                Try a different word, or{' '}
                <button
                  onClick={() => setSearch('')}
                  style={{ background: 'none', border: 'none', color: '#F97316', cursor: 'pointer', fontWeight: 600 }}
                >
                  clear the search
                </button>
              </div>
            </div>
          )}

          {filtered.map(cat => (
            <div key={cat.id} style={{ marginBottom: '56px' }}>
              {/* Category header */}
              <div style={{ marginBottom: '24px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '6px' }}>
                  <span style={{ fontSize: '28px' }}>{cat.emoji}</span>
                  <h2 style={{
                    fontWeight: 800, fontSize: 'clamp(20px, 3vw, 28px)',
                    color: '#111827', margin: 0,
                  }}>{cat.label}</h2>
                  <div style={{
                    background: cat.color + '18', border: `1px solid ${cat.color}40`,
                    borderRadius: '100px', padding: '3px 10px',
                    fontSize: '12px', fontWeight: 700, color: cat.color,
                  }}>
                    {cat.terms.length} terms
                  </div>
                </div>
                <p style={{ color: '#6b7280', fontSize: '15px', margin: 0 }}>{cat.desc}</p>
              </div>

              {/* Term cards */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {cat.terms.map((t, i) => (
                  <TermCard key={i} color={cat.color} {...t} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── BOTTOM CTA ───────────────────────────────────────────────────────── */}
      <section style={{
        background: '#111827',
        padding: '72px 24px',
        textAlign: 'center',
      }}>
        <div style={{ maxWidth: '640px', margin: '0 auto' }}>
          <div style={{ fontSize: '40px', marginBottom: '16px' }}>💬</div>
          <h2 style={{
            fontWeight: 800, fontSize: 'clamp(24px, 4vw, 36px)',
            color: 'white', margin: '0 0 16px', lineHeight: 1.2,
          }}>
            Still Have Questions?{' '}
            <span style={{ color: '#F97316' }}>Just Ask Us.</span>
          </h2>
          <p style={{
            fontSize: '17px', color: 'rgba(255,255,255,0.65)',
            lineHeight: 1.7, margin: '0 0 32px',
          }}>
            We built this page because we believe confused people don't buy, and confused businesses don't grow. If something is still unclear, talk to us. No sales pressure. Just straight answers.
          </p>
          <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link href="/ai-consulting">
              <button style={{
                padding: '14px 28px', borderRadius: '12px',
                background: 'linear-gradient(135deg, #F97316, #ea580c)',
                border: 'none', cursor: 'pointer',
                fontFamily: FONT, fontWeight: 700, fontSize: '15px', color: 'white',
                boxShadow: '0 4px 18px rgba(249,115,22,0.4)',
                display: 'flex', alignItems: 'center', gap: '8px',
              }}>
                Talk to Us — It's Free <ArrowRight size={16} />
              </button>
            </Link>
            <Link href="/contact">
              <button style={{
                padding: '14px 28px', borderRadius: '12px',
                background: 'rgba(255,255,255,0.08)',
                border: '1.5px solid rgba(255,255,255,0.2)',
                cursor: 'pointer',
                fontFamily: FONT, fontWeight: 700, fontSize: '15px', color: 'white',
              }}>
                Send Us a Message
              </button>
            </Link>
          </div>
          <div style={{ marginTop: '24px', display: 'flex', justifyContent: 'center', gap: '24px', flexWrap: 'wrap' }}>
            {[
              '✅ No tech knowledge needed',
              '✅ No jargon in our conversations',
              '✅ No pressure, ever',
            ].map((item, i) => (
              <span key={i} style={{ fontSize: '13px', color: 'rgba(255,255,255,0.5)', fontWeight: 500 }}>{item}</span>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
