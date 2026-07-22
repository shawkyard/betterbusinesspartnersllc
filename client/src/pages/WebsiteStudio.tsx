/**
 * WebsiteStudio — Better Business Partners LLC
 * Ultra-premium AI Website Builder Studio
 * Brand: Plus Jakarta Sans · #F97316 orange · #111827 dark · #F8F7F4 cream
 * Features: cinematic hero, hero video, 28 type toggles, experience guidance,
 *           ICP/TAM builder, output settings, dynamic pricing, AI chatbot, form page
 */
import { useState, useEffect, useCallback, useRef } from 'react';
import { Link } from 'wouter';
import { trpc } from '@/lib/trpc';
import { toast } from 'sonner';
import {
  Play, X, ArrowRight, Sparkles, ChevronDown, ChevronRight,
  Zap, Globe, Target, Megaphone, Smartphone, BarChart3,
  CheckCircle, Star, Clock, Shield, Users, TrendingUp,
  MessageCircle, Video, Image, Calculator, Wand2, Bot,
  Layers, PenTool, Rocket, Award, DollarSign, Send,
} from 'lucide-react';

// ─── Brand Tokens ─────────────────────────────────────────────────────────────
const B = {
  orange: '#F97316',
  orangeDark: '#EA580C',
  orangeLight: '#FFF7ED',
  orangeBorder: '#FED7AA',
  dark: '#111827',
  dark2: '#1F2937',
  dark3: '#374151',
  muted: '#6B7280',
  light: '#9CA3AF',
  border: '#E5E7EB',
  bg: '#F8F7F4',
  white: '#FFFFFF',
  green: '#22C55E',
  blue: '#3B82F6',
  navy: '#0F1A2E',
  navyMid: '#1A2B4B',
  font: "'Plus Jakarta Sans', -apple-system, sans-serif",
};

// ─── Types ────────────────────────────────────────────────────────────────────
type ExperienceLevel = 'beginner' | 'intermediate' | 'expert';
type WorkMode = 'personal' | 'work';
type Category = 'websites' | 'martech' | 'promotion' | 'apps';

interface StudioType {
  id: string;
  category: Category;
  icon: string;
  name: string;
  tagline: string;
  color: string;
}

interface OutputSettings {
  pageCount: number;
  pageLength: 'short' | 'medium' | 'long' | 'epic';
  tone: string;
  includeImages: boolean;
  imageStyle: string;
  includeVideo: boolean;
  videoUrl: string;
  includeChatbot: boolean;
  includeROICalc: boolean;
  includeAnimations: boolean;
  logoPlacement: string;
}

interface WorkContext {
  jobTitle: string;
  jobDescription: string;
  targetAudience: string;
}

interface ICPData {
  avatar: string;
  painPoints: string;
  triggers: string;
  objections: string;
  dreamOutcome: string;
}

interface TAMData {
  marketSize: string;
  segment: string;
  geography: string;
  addressablePct: string;
}

interface BrandData {
  companyName: string;
  tagline: string;
  primaryColor: string;
  logoUrl: string;
  emulateUrl: string;
}

// ─── Studio Types ─────────────────────────────────────────────────────────────
const STUDIO_TYPES: StudioType[] = [
  { id: 'new-website', category: 'websites', icon: '🌐', name: 'New Website', tagline: 'Your brand, built from scratch', color: B.blue },
  { id: 'emulate', category: 'websites', icon: '🪞', name: 'Emulate a Site', tagline: 'Clone the look of any site you love', color: '#8B5CF6' },
  { id: 'landing-page', category: 'websites', icon: '🎯', name: 'Landing Page', tagline: 'One goal, maximum conversions', color: B.orange },
  { id: 'sales-funnel', category: 'websites', icon: '🔻', name: 'Sales Funnel', tagline: 'Lead → prospect → customer', color: '#EF4444' },
  { id: 'lead-magnet', category: 'websites', icon: '🧲', name: 'Lead Magnet', tagline: 'Give value, capture emails', color: B.green },
  { id: 'webinar-page', category: 'websites', icon: '🎙️', name: 'Webinar / Event', tagline: 'Fill seats, build authority', color: '#06B6D4' },
  { id: 'case-study', category: 'websites', icon: '📊', name: 'Case Study', tagline: 'Show proof, close deals', color: '#EAB308' },
  { id: 'pricing-page', category: 'websites', icon: '💰', name: 'Pricing / Offer', tagline: "Present your offer so clearly they can't say no", color: '#F59E0B' },
  { id: 'agency-page', category: 'websites', icon: '🏢', name: 'Agency / Services', tagline: 'Position as the obvious choice', color: B.blue },
  { id: 'personal-brand', category: 'websites', icon: '👤', name: 'Personal Brand', tagline: 'Your story, your authority', color: '#EC4899' },
  { id: 'product-launch', category: 'websites', icon: '🚀', name: 'Product Launch', tagline: 'Build hype, launch big', color: B.orange },
  { id: 'booking-page', category: 'websites', icon: '📅', name: 'Booking Page', tagline: 'Get calls booked on autopilot', color: '#10B981' },
  { id: 'email-sequence', category: 'martech', icon: '📧', name: 'Email Sequence', tagline: '5-7 email nurture that converts', color: '#6366F1' },
  { id: 'ad-copy', category: 'martech', icon: '📣', name: 'Ad Copy Page', tagline: 'Facebook / Google / LinkedIn ready', color: B.orange },
  { id: 'retargeting', category: 'martech', icon: '🔁', name: 'Retargeting Page', tagline: 'Win back visitors who almost converted', color: '#EF4444' },
  { id: 'seo-hub', category: 'martech', icon: '🔍', name: 'SEO Content Hub', tagline: 'Pillar + cluster strategy for rank #1', color: B.green },
  { id: 'social-proof', category: 'martech', icon: '⭐', name: 'Social Proof Wall', tagline: 'Reviews and trust signals that sell', color: '#EAB308' },
  { id: 'comparison', category: 'martech', icon: '⚖️', name: 'Comparison Page', tagline: 'You vs. competitors — positioned to win', color: B.blue },
  { id: 'flash-sale', category: 'promotion', icon: '⚡', name: 'Flash Sale', tagline: 'Urgency-driven offer with countdown', color: '#EF4444' },
  { id: 'contest', category: 'promotion', icon: '🏆', name: 'Contest / Giveaway', tagline: 'Viral growth through prizes', color: B.orange },
  { id: 'referral', category: 'promotion', icon: '🤝', name: 'Referral Program', tagline: 'Turn customers into salespeople', color: B.green },
  { id: 'seasonal', category: 'promotion', icon: '🎄', name: 'Seasonal Campaign', tagline: 'Holiday offer that drives urgency', color: '#EC4899' },
  { id: 'coupon', category: 'promotion', icon: '🎟️', name: 'Coupon / Offer', tagline: 'Discount page that protects brand value', color: '#8B5CF6' },
  { id: 'saas-landing', category: 'apps', icon: '💻', name: 'SaaS Landing Page', tagline: 'Convert visitors to trials', color: '#6366F1' },
  { id: 'app-preview', category: 'apps', icon: '📱', name: 'App Store Preview', tagline: 'App store-style showcase', color: B.blue },
  { id: 'feature-announcement', category: 'apps', icon: '✨', name: 'Feature Announcement', tagline: 'Launch a feature with maximum impact', color: B.orange },
  { id: 'changelog', category: 'apps', icon: '📋', name: 'Changelog / Release', tagline: 'Build trust through transparency', color: '#10B981' },
  { id: 'beta-signup', category: 'apps', icon: '🧪', name: 'Beta Signup', tagline: 'Build your early adopter list', color: '#8B5CF6' },
];

const CATEGORIES: { id: Category; label: string; icon: React.ReactNode; count: number }[] = [
  { id: 'websites', label: 'Websites', icon: <Globe size={16} />, count: 12 },
  { id: 'martech', label: 'MarTech', icon: <BarChart3 size={16} />, count: 6 },
  { id: 'promotion', label: 'Promotion', icon: <Megaphone size={16} />, count: 5 },
  { id: 'apps', label: 'Apps', icon: <Smartphone size={16} />, count: 5 },
];

const JOB_TITLES = [
  'CEO / Founder', 'VP Marketing', 'VP Sales', 'Marketing Manager',
  'Sales Representative', 'Agency Owner', 'Consultant / Advisor',
  'Freelancer', 'Product Manager', 'Content Strategist', 'Other',
];

// ─── Pricing ──────────────────────────────────────────────────────────────────
function getPricing(pageCount: number) {
  if (pageCount <= 10) return { setup: 495, monthly: 197, tier: 'Starter', label: '1–10 pages', color: B.blue };
  if (pageCount <= 20) return { setup: 795, monthly: 267, tier: 'Pro', label: '11–20 pages', color: B.orange };
  if (pageCount <= 50) return { setup: 795, monthly: pageCount * 25, tier: 'Unlimited', label: `${pageCount} pages @ $25/page/mo`, color: '#8B5CF6' };
  return { setup: 0, monthly: 0, tier: 'Enterprise', label: '50+ pages — contact us', color: B.dark };
}

// ─── Type Questions ───────────────────────────────────────────────────────────
function getTypeQuestions(typeId: string, level: ExperienceLevel) {
  type Q = { key: string; label: string; type: 'text' | 'textarea' | 'select'; options?: string[]; placeholder?: string; hint?: string };
  const base: Record<string, Q[]> = {
    'new-website': [
      { key: 'whatYouDo', label: 'What does your business do?', type: 'textarea', placeholder: 'We help [who] achieve [what] by [how]...', hint: 'One or two clear sentences' },
      { key: 'differentiator', label: 'What makes you different from competitors?', type: 'textarea', placeholder: 'Unlike others, we...' },
      { key: 'services', label: 'List your 3 main services or products', type: 'textarea', placeholder: '1. Service A\n2. Service B\n3. Service C' },
      { key: 'siteGoal', label: 'Primary goal for this website', type: 'select', options: ['Generate leads', 'Drive sales', 'Build brand awareness', 'Book appointments', 'Educate visitors'] },
      { key: 'testimonials', label: 'Any testimonials or results to include?', type: 'textarea', placeholder: '"Working with [company] increased our revenue by 40%..." — Client Name' },
    ],
    'emulate': [
      { key: 'emulateTarget', label: 'URL of the site you want to emulate (style only)', type: 'text', placeholder: 'https://example.com', hint: "We extract design language, not content" },
      { key: 'whatsDifferent', label: "What should be different?", type: 'textarea', placeholder: 'More modern, different color scheme...' },
      { key: 'yourUVP', label: 'Your unique value proposition', type: 'textarea', placeholder: 'We are the only company that...' },
      { key: 'yourServices', label: 'Your services or products', type: 'textarea', placeholder: 'List what you offer...' },
    ],
    'landing-page': [
      { key: 'offer', label: 'What is the ONE offer on this page?', type: 'textarea', placeholder: 'Free 30-minute strategy call / $97 course / Free audit...' },
      { key: 'targetICP', label: 'Who is this page specifically for?', type: 'text', placeholder: 'e.g. SaaS founders with 10-50 employees' },
      { key: 'painPoint', label: "What's the #1 pain point you're solving?", type: 'textarea', placeholder: 'They struggle with...' },
      { key: 'cta', label: 'Primary call to action', type: 'select', options: ['Book a call', 'Buy now', 'Download free resource', 'Sign up free', 'Get a quote', 'Start free trial'] },
      { key: 'proof', label: 'Any stats or proof points?', type: 'textarea', placeholder: '500+ clients served, 94% retention rate...' },
      { key: 'urgency', label: 'Urgency or scarcity element?', type: 'text', placeholder: 'Limited to 10 clients/month...' },
    ],
    'sales-funnel': [
      { key: 'product', label: 'What product or service are you selling?', type: 'textarea', placeholder: 'Describe your offer...' },
      { key: 'pricePoint', label: 'Price point', type: 'text', placeholder: '$997 one-time / $197/month...' },
      { key: 'funnelStages', label: 'Funnel structure', type: 'select', options: ['Opt-in → VSL → Checkout', 'Opt-in → Tripwire → Upsell', 'Free trial → Paid', 'Webinar → Offer', 'Quiz → Offer', 'Custom'] },
      { key: 'leadMagnet', label: "What's the hook / lead magnet?", type: 'text', placeholder: 'Free PDF, quiz, video, mini-course...' },
      { key: 'objections', label: 'Top 3 objections to overcome', type: 'textarea', placeholder: "1. Too expensive\n2. Not sure it'll work\n3. Don't have time" },
      { key: 'guarantee', label: 'Guarantee offered?', type: 'text', placeholder: '30-day money back...' },
    ],
    'lead-magnet': [
      { key: 'freeOffer', label: 'What is the free offer?', type: 'select', options: ['PDF / eBook', 'Checklist', 'Video training', 'Quiz / Assessment', 'Template', 'Mini-course', 'Webinar replay', 'Tool / Calculator'] },
      { key: 'magnetTitle', label: 'Title of the lead magnet', type: 'text', placeholder: 'The Ultimate Guide to...' },
      { key: 'bullets', label: '3 things they will get', type: 'textarea', placeholder: '1. How to...\n2. The secret to...\n3. A proven framework for...' },
      { key: 'whoFor', label: 'Who is it for?', type: 'text', placeholder: 'Small business owners who...' },
      { key: 'afterOptIn', label: 'What happens after they opt in?', type: 'text', placeholder: 'Email sequence, free call, redirect to sales page...' },
    ],
    'email-sequence': [
      { key: 'sequenceGoal', label: 'Goal of the sequence', type: 'select', options: ['Nurture leads to a call', 'Sell a product', 'Onboard new customers', 'Re-engage cold leads', 'Promote a launch', 'Build authority'] },
      { key: 'emailCount', label: 'Number of emails', type: 'select', options: ['3 emails', '5 emails', '7 emails', '10 emails', '14-day drip'] },
      { key: 'readerSituation', label: "Where is the reader right now?", type: 'textarea', placeholder: 'They just downloaded my lead magnet...' },
      { key: 'desiredAction', label: 'What action do you want them to take?', type: 'text', placeholder: 'Book a call, buy X, attend webinar...' },
    ],
    'ad-copy': [
      { key: 'adPlatform', label: 'Ad platform', type: 'select', options: ['Facebook / Instagram', 'Google Search', 'LinkedIn', 'YouTube', 'TikTok', 'Twitter/X', 'Multi-platform'] },
      { key: 'adGoal', label: 'Campaign goal', type: 'select', options: ['Lead generation', 'Website traffic', 'Product sales', 'App installs', 'Brand awareness', 'Event signups'] },
      { key: 'adOffer', label: 'What are you promoting?', type: 'textarea', placeholder: 'Free consultation, product, event...' },
      { key: 'adAudience', label: 'Target audience for the ad', type: 'text', placeholder: 'Business owners 35-55, interested in...' },
      { key: 'adBudget', label: 'Approximate daily budget', type: 'select', options: ['Under $50/day', '$50-200/day', '$200-1000/day', '$1000+/day'] },
    ],
    'flash-sale': [
      { key: 'saleOffer', label: 'What is on sale?', type: 'textarea', placeholder: 'Product name, service, bundle...' },
      { key: 'discount', label: 'Discount or offer', type: 'text', placeholder: '50% off, buy 2 get 1 free, $200 off...' },
      { key: 'deadline', label: 'Sale deadline', type: 'text', placeholder: 'Ends midnight Friday / 48 hours only...' },
      { key: 'reason', label: 'Reason for the sale', type: 'text', placeholder: 'Anniversary sale, end of quarter...' },
    ],
    'saas-landing': [
      { key: 'productName', label: 'Product name', type: 'text', placeholder: 'Your SaaS product name' },
      { key: 'coreProblem', label: 'Core problem it solves', type: 'textarea', placeholder: 'Most [role] struggle with [problem]. [Product] fixes this by...' },
      { key: 'keyFeatures', label: 'Top 3-5 features', type: 'textarea', placeholder: '1. Feature A — what it does\n2. Feature B...' },
      { key: 'pricingModel', label: 'Pricing model', type: 'select', options: ['Free trial', 'Freemium', 'Flat monthly', 'Per seat', 'Usage-based', 'Annual only'] },
      { key: 'competitors', label: 'Main competitors', type: 'text', placeholder: 'Salesforce, HubSpot, etc.' },
    ],
    'personal-brand': [
      { key: 'yourName', label: 'Your name and title', type: 'text', placeholder: 'Jane Smith, Executive Coach' },
      { key: 'yourStory', label: 'Your story in 2-3 sentences', type: 'textarea', placeholder: 'I spent 15 years in corporate before...' },
      { key: 'expertise', label: 'Your expertise / niche', type: 'text', placeholder: 'Leadership development for tech founders' },
      { key: 'whoYouHelp', label: 'Who you help', type: 'text', placeholder: 'Series A founders scaling their first team' },
      { key: 'framework', label: 'Your signature framework or method', type: 'text', placeholder: 'The 3-Step Leadership Accelerator™' },
      { key: 'socialProof', label: 'Credibility signals', type: 'textarea', placeholder: 'Podcast, book, speaking gigs, press mentions...' },
    ],
  };

  const defaultQ: typeof base['new-website'] = [
    { key: 'mainGoal', label: 'What is the main goal of this page?', type: 'textarea', placeholder: 'Describe what you want visitors to do...' },
    { key: 'targetAudience', label: 'Who is your target audience?', type: 'text', placeholder: 'Describe your ideal visitor...' },
    { key: 'keyMessage', label: 'What is your key message?', type: 'textarea', placeholder: 'The most important thing you want them to know...' },
    { key: 'cta', label: 'What action should they take?', type: 'text', placeholder: 'Book a call, buy now, sign up...' },
  ];

  const questions = base[typeId] || defaultQ;
  if (level === 'beginner') return questions.slice(0, Math.min(4, questions.length));
  return questions;
}

// ─── Shared Styles ────────────────────────────────────────────────────────────
const inputStyle: React.CSSProperties = {
  width: '100%', padding: '12px 16px', borderRadius: '10px',
  border: `1.5px solid ${B.border}`, background: B.white,
  fontFamily: B.font, fontSize: '14px', color: B.dark,
  outline: 'none', boxSizing: 'border-box', transition: 'border-color 0.15s',
};
const textareaStyle: React.CSSProperties = {
  ...inputStyle, resize: 'vertical' as const, lineHeight: 1.6,
};
const selectStyle: React.CSSProperties = {
  ...inputStyle, cursor: 'pointer', appearance: 'none' as const,
  backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 12 12'%3E%3Cpath fill='%236B7280' d='M6 8L1 3h10z'/%3E%3C/svg%3E")`,
  backgroundRepeat: 'no-repeat', backgroundPosition: 'right 14px center',
};

// ─── Main Component ───────────────────────────────────────────────────────────
export default function WebsiteStudio() {
  const [step, setStep] = useState<'entry' | 'type' | 'questions' | 'output' | 'preview'>('entry');
  const [workMode, setWorkMode] = useState<WorkMode | null>(null);
  const [wantsGuidance, setWantsGuidance] = useState<boolean | null>(null);
  const [promptCount, setPromptCount] = useState('');
  const [experienceLevel, setExperienceLevel] = useState<ExperienceLevel>('intermediate');
  const [workContext, setWorkContext] = useState<WorkContext>({ jobTitle: '', jobDescription: '', targetAudience: '' });
  const [activeCategory, setActiveCategory] = useState<Category>('websites');
  const [selectedType, setSelectedType] = useState<StudioType | null>(null);
  const [brand, setBrand] = useState<BrandData>({ companyName: '', tagline: '', primaryColor: '#F97316', logoUrl: '', emulateUrl: '' });
  const [icp, setICP] = useState<ICPData>({ avatar: '', painPoints: '', triggers: '', objections: '', dreamOutcome: '' });
  const [tam, setTAM] = useState<TAMData>({ marketSize: '', segment: '', geography: '', addressablePct: '' });
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [output, setOutput] = useState<OutputSettings>({
    pageCount: 5, pageLength: 'medium', tone: 'professional',
    includeImages: true, imageStyle: 'stock', includeVideo: false, videoUrl: '',
    includeChatbot: true, includeROICalc: false, includeAnimations: true, logoPlacement: 'header-footer',
  });
  const [rawPrompt, setRawPrompt] = useState('');
  const [generatedHtml, setGeneratedHtml] = useState('');
  const [buildId, setBuildId] = useState<number | null>(null);
  const [videoModal, setVideoModal] = useState(false);
  const [chatOpen, setChatOpen] = useState(false);
  const [chatMessages, setChatMessages] = useState<{ role: 'user' | 'assistant'; content: string }[]>([
    { role: 'assistant', content: "Hi! I'm your Website Studio AI assistant. I can help you choose the right page type, craft your ICP, or answer any questions about the studio. What are you building today?" }
  ]);
  const [chatInput, setChatInput] = useState('');
  const chatEndRef = useRef<HTMLDivElement>(null);

  const generateMutation = trpc.websiteStudio.generate.useMutation({
    onSuccess: (data) => {
      setGeneratedHtml(data.html);
      setBuildId(data.buildId);
      setStep('preview');
      toast.success('Your page is ready!', { description: 'Preview it below and purchase to go live.' });
    },
    onError: (err) => {
      toast.error('Generation failed', { description: String(err) });
    },
  });

  const checkoutMutation = trpc.websiteStudio.createCheckout.useMutation({
    onSuccess: (data) => {
      window.open(data.url, '_blank');
      toast.success('Redirecting to checkout...', { description: 'Complete your purchase to go live.' });
    },
    onError: (err) => {
      toast.error('Checkout failed', { description: String(err) });
    },
  });

  const chatMutation = trpc.alma.chat.useMutation({
    onSuccess: (data) => {
      setChatMessages(prev => [...prev, { role: 'assistant' as const, content: String(data.reply || "Let me help you with that!") }]);
    },
    onError: () => {
      setChatMessages(prev => [...prev, { role: 'assistant' as const, content: "I'm here to help! What would you like to know about building your website?" }]);
    },
  });

  useEffect(() => {
    const n = parseInt(promptCount, 10);
    if (!isNaN(n)) {
      if (n <= 4) setExperienceLevel('beginner');
      else if (n <= 10) setExperienceLevel('intermediate');
      else setExperienceLevel('expert');
    }
  }, [promptCount]);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chatMessages]);

  const pricing = getPricing(output.pageCount);
  const canProceedFromEntry = workMode !== null && (wantsGuidance === false || (wantsGuidance === true && promptCount !== ''));

  const handleGenerate = useCallback(() => {
    if (!selectedType) return;
    generateMutation.mutate({
      buildType: selectedType.id,
      workMode: workMode || 'personal',
      experienceLevel,
      workContext,
      brand,
      icp,
      tam,
      answers,
      output,
      rawPrompt: experienceLevel === 'expert' ? rawPrompt : '',
    });
  }, [selectedType, workMode, experienceLevel, workContext, brand, icp, tam, answers, output, rawPrompt]);

  const handleSendChat = () => {
    if (!chatInput.trim()) return;
    const msg = chatInput.trim();
    setChatMessages(prev => [...prev, { role: 'user', content: msg }]);
    setChatInput('');
    chatMutation.mutate({ messages: [{ role: 'user', content: msg }] });
  };

  const levelInfo = {
    beginner: { label: 'Beginner', color: B.green, bg: '#DCFCE7', desc: '4 simple questions' },
    intermediate: { label: 'Intermediate', color: B.orange, bg: '#FFF7ED', desc: 'Standard depth' },
    expert: { label: 'Expert', color: '#8B5CF6', bg: '#F5F3FF', desc: 'Full control' },
  };

  // ─── Render ─────────────────────────────────────────────────────────────────
  return (
    <div style={{ background: B.bg, minHeight: '100vh', fontFamily: B.font }}>
      {/* ── HERO ─────────────────────────────────────────────────────────────── */}
      <section style={{ background: B.white, borderBottom: `1px solid ${B.border}`, paddingTop: '68px', overflow: 'hidden', position: 'relative' }}>
        {/* Subtle orange glow */}
        <div style={{ position: 'absolute', top: '-80px', right: '-80px', width: '500px', height: '500px', background: 'radial-gradient(circle, rgba(249,115,22,0.08) 0%, transparent 70%)', pointerEvents: 'none' }} />
        <div style={{ position: 'absolute', bottom: '-60px', left: '-60px', width: '400px', height: '400px', background: 'radial-gradient(circle, rgba(59,130,246,0.06) 0%, transparent 70%)', pointerEvents: 'none' }} />

        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '80px 32px 0', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '64px', alignItems: 'end' }}>
          {/* Left */}
          <div style={{ paddingBottom: '80px' }}>
            {/* Badge */}
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', background: B.orangeLight, border: `1px solid ${B.orangeBorder}`, borderRadius: '100px', padding: '6px 16px', marginBottom: '28px' }}>
              <span style={{ width: '7px', height: '7px', background: B.green, borderRadius: '50%', boxShadow: `0 0 0 3px ${B.green}30` }} />
              <span style={{ fontFamily: B.font, fontWeight: 700, fontSize: '13px', color: B.orange }}>AI Website Builder Studio — 28 Page Types</span>
            </div>

            <h1 style={{ fontFamily: B.font, fontWeight: 900, fontSize: 'clamp(2.5rem, 4.5vw, 3.75rem)', lineHeight: 1.05, letterSpacing: '-0.03em', color: B.dark, margin: '0 0 24px' }}>
              Build Any Page.<br />
              <span style={{ color: B.orange }}>In Minutes.</span><br />
              With AI.
            </h1>

            <p style={{ fontFamily: B.font, fontSize: '18px', color: B.dark3, lineHeight: 1.7, margin: '0 0 36px', maxWidth: '480px' }}>
              Websites, MarTech, Promotions, and Apps — all generated from your answers. Calibrated to your brand, your ICP, and your goals.
            </p>

            {/* Trust chips */}
            <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', marginBottom: '40px' }}>
              {[
                { icon: <Zap size={13} color={B.orange} />, text: '28 page types' },
                { icon: <Target size={13} color={B.green} />, text: 'ICP + TAM builder' },
                { icon: <Bot size={13} color={B.blue} />, text: 'AI chatbot included' },
                { icon: <Shield size={13} color='#8B5CF6' />, text: 'Stripe checkout' },
              ].map((chip, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '6px', background: B.bg, border: `1px solid ${B.border}`, borderRadius: '100px', padding: '6px 14px' }}>
                  {chip.icon}
                  <span style={{ fontFamily: B.font, fontWeight: 600, fontSize: '12.5px', color: B.dark3 }}>{chip.text}</span>
                </div>
              ))}
            </div>

            {/* CTAs */}
            <div style={{ display: 'flex', gap: '14px', flexWrap: 'wrap' }}>
              <button
                onClick={() => { const el = document.getElementById('studio-builder'); el?.scrollIntoView({ behavior: 'smooth' }); }}
                style={{ background: B.orange, color: B.white, border: 'none', borderRadius: '50px', padding: '16px 32px', fontFamily: B.font, fontWeight: 800, fontSize: '16px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px', boxShadow: `0 8px 30px rgba(249,115,22,0.4)`, transition: 'transform 0.15s, box-shadow 0.15s' }}
                onMouseEnter={e => { (e.currentTarget as HTMLButtonElement).style.transform = 'translateY(-2px)'; (e.currentTarget as HTMLButtonElement).style.boxShadow = '0 12px 40px rgba(249,115,22,0.5)'; }}
                onMouseLeave={e => { (e.currentTarget as HTMLButtonElement).style.transform = 'none'; (e.currentTarget as HTMLButtonElement).style.boxShadow = '0 8px 30px rgba(249,115,22,0.4)'; }}
              >
                <Wand2 size={16} /> Start Building Now
              </button>
              <button
                onClick={() => setVideoModal(true)}
                style={{ background: B.white, color: B.dark, border: `2px solid ${B.border}`, borderRadius: '50px', padding: '16px 28px', fontFamily: B.font, fontWeight: 700, fontSize: '16px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px', transition: 'border-color 0.15s' }}
                onMouseEnter={e => { (e.currentTarget as HTMLButtonElement).style.borderColor = B.orange; }}
                onMouseLeave={e => { (e.currentTarget as HTMLButtonElement).style.borderColor = B.border; }}
              >
                <Play size={15} fill="currentColor" /> Watch Demo
              </button>
            </div>
          </div>

          {/* Right — feature preview cards */}
          <div style={{ position: 'relative', paddingBottom: '0' }}>
            {/* Main card */}
            <div style={{ background: B.navy, borderRadius: '20px 20px 0 0', padding: '28px', border: `1px solid rgba(255,255,255,0.08)`, boxShadow: '0 -8px 40px rgba(0,0,0,0.15)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '20px' }}>
                <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#EF4444' }} />
                <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#F59E0B' }} />
                <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: B.green }} />
                <span style={{ fontFamily: B.font, fontSize: '12px', color: 'rgba(255,255,255,0.4)', marginLeft: '8px' }}>website-studio.ai</span>
              </div>
              {/* Mock type grid */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '8px', marginBottom: '16px' }}>
                {STUDIO_TYPES.slice(0, 6).map(t => (
                  <div key={t.id} style={{ background: 'rgba(255,255,255,0.06)', borderRadius: '10px', padding: '12px 10px', border: `1px solid rgba(255,255,255,0.08)` }}>
                    <div style={{ fontSize: '20px', marginBottom: '4px' }}>{t.icon}</div>
                    <div style={{ fontFamily: B.font, fontWeight: 700, fontSize: '11px', color: 'rgba(255,255,255,0.9)' }}>{t.name}</div>
                  </div>
                ))}
              </div>
              {/* Mock generation bar */}
              <div style={{ background: 'rgba(255,255,255,0.06)', borderRadius: '10px', padding: '14px 16px', display: 'flex', alignItems: 'center', gap: '12px', border: `1px solid rgba(249,115,22,0.3)` }}>
                <div style={{ width: '32px', height: '32px', background: `${B.orange}20`, borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <Sparkles size={16} color={B.orange} />
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontFamily: B.font, fontWeight: 700, fontSize: '12px', color: 'rgba(255,255,255,0.9)', marginBottom: '6px' }}>Generating your landing page...</div>
                  <div style={{ background: 'rgba(255,255,255,0.1)', borderRadius: '100px', height: '4px', overflow: 'hidden' }}>
                    <div style={{ width: '72%', height: '100%', background: `linear-gradient(90deg, ${B.orange}, #FB923C)`, borderRadius: '100px' }} />
                  </div>
                </div>
                <span style={{ fontFamily: B.font, fontWeight: 800, fontSize: '12px', color: B.orange }}>72%</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── STATS BAR ────────────────────────────────────────────────────────── */}
      <div style={{ background: B.orange, padding: '20px 32px' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '16px' }}>
          {[
            { value: '28', label: 'Page Types' },
            { value: '4', label: 'Categories' },
            { value: '3', label: 'Experience Levels' },
            { value: '∞', label: 'Possibilities' },
          ].map((s, i) => (
            <div key={i} style={{ textAlign: 'center' }}>
              <div style={{ fontFamily: B.font, fontWeight: 900, fontSize: '28px', color: B.white, lineHeight: 1 }}>{s.value}</div>
              <div style={{ fontFamily: B.font, fontWeight: 600, fontSize: '12px', color: 'rgba(255,255,255,0.8)', marginTop: '4px' }}>{s.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* ── STUDIO BUILDER ───────────────────────────────────────────────────── */}
      <div id="studio-builder" style={{ maxWidth: '1100px', margin: '0 auto', padding: '64px 32px 100px' }}>

        {/* Section header */}
        <div style={{ textAlign: 'center', marginBottom: '56px' }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', background: B.orangeLight, border: `1px solid ${B.orangeBorder}`, borderRadius: '100px', padding: '6px 16px', marginBottom: '16px' }}>
            <Wand2 size={13} color={B.orange} />
            <span style={{ fontFamily: B.font, fontWeight: 700, fontSize: '12.5px', color: B.orange }}>Studio Builder</span>
          </div>
          <h2 style={{ fontFamily: B.font, fontWeight: 900, fontSize: 'clamp(1.75rem, 3vw, 2.5rem)', color: B.dark, margin: '0 0 12px', letterSpacing: '-0.02em' }}>
            Build Your Page in 4 Steps
          </h2>
          <p style={{ fontFamily: B.font, fontSize: '16px', color: B.muted, margin: 0 }}>
            Answer a few questions. We generate a complete, conversion-ready page.
          </p>
        </div>

        {/* ── STEP 1: ENTRY ─────────────────────────────────────────────────── */}
        <StepCard
          step={1} title="Your Context" icon={<Users size={18} color={B.orange} />}
          subtitle="Calibrates every question and output to your exact situation"
          collapsed={step !== 'entry'}
          summary={step !== 'entry' ? `${workMode === 'work' ? (workContext.jobTitle || 'Work mode') : 'Personal project'} · ${wantsGuidance ? levelInfo[experienceLevel].label : 'No guidance'}` : undefined}
          onEdit={() => setStep('entry')}
        >
          {/* Who is this for */}
          <PremiumLabel>Who is this for?</PremiumLabel>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px', marginBottom: '28px' }}>
            {([
              ['personal', '🙋', 'Personal Project', 'For my own business or side project'],
              ['work', '💼', 'For Work / Client', 'Building for my company, employer, or a client'],
            ] as const).map(([val, icon, label, desc]) => (
              <PremiumToggleCard key={val} selected={workMode === val} onClick={() => setWorkMode(val)} accentColor={B.orange}>
                <div style={{ fontSize: '32px', marginBottom: '10px' }}>{icon}</div>
                <div style={{ fontFamily: B.font, fontWeight: 800, fontSize: '15px', color: workMode === val ? B.orange : B.dark, marginBottom: '4px' }}>{label}</div>
                <div style={{ fontFamily: B.font, fontSize: '12.5px', color: B.muted, lineHeight: 1.5 }}>{desc}</div>
              </PremiumToggleCard>
            ))}
          </div>

          {/* Work context */}
          {workMode === 'work' && (
            <div style={{ background: B.orangeLight, borderRadius: '14px', padding: '24px', marginBottom: '28px', border: `1px solid ${B.orangeBorder}` }}>
              <div style={{ fontFamily: B.font, fontWeight: 800, fontSize: '13px', color: B.orange, letterSpacing: '0.06em', textTransform: 'uppercase', marginBottom: '16px' }}>Work Context</div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                <div>
                  <PremiumLabel>Job Title</PremiumLabel>
                  <select value={workContext.jobTitle} onChange={e => setWorkContext({ ...workContext, jobTitle: e.target.value })} style={selectStyle}>
                    <option value="">Select your role...</option>
                    {JOB_TITLES.map(t => <option key={t} value={t}>{t}</option>)}
                  </select>
                </div>
                <div>
                  <PremiumLabel>Target Audience <span style={{ color: B.light, fontWeight: 400 }}>(who you serve)</span></PremiumLabel>
                  <input value={workContext.targetAudience} onChange={e => setWorkContext({ ...workContext, targetAudience: e.target.value })} placeholder="e.g. Mid-market CFOs at manufacturing companies" style={inputStyle} />
                </div>
              </div>
              <div style={{ marginTop: '16px' }}>
                <PremiumLabel>Job Description <span style={{ color: B.light, fontWeight: 400 }}>(optional)</span></PremiumLabel>
                <textarea value={workContext.jobDescription} onChange={e => setWorkContext({ ...workContext, jobDescription: e.target.value })} placeholder="I manage marketing for a B2B SaaS company..." rows={2} style={textareaStyle} />
              </div>
            </div>
          )}

          {/* Prompt guidance */}
          <PremiumLabel>Do you want prompt guidance?</PremiumLabel>
          <p style={{ fontFamily: B.font, fontSize: '13.5px', color: B.muted, marginBottom: '14px', lineHeight: 1.6 }}>
            Guidance adapts questions to your experience level so you get better output with less effort.
          </p>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px', marginBottom: wantsGuidance ? '24px' : '0' }}>
            {([
              ['yes', '✅', 'Yes, guide me', 'Ask me the right questions step by step'],
              ['no', '🚀', 'No, I know what I want', 'Skip guidance and go straight to building'],
            ] as [string, string, string, string][]).map(([val, icon, label, desc]) => (
              <PremiumToggleCard key={val} selected={wantsGuidance === (val === 'yes')} onClick={() => setWantsGuidance(val === 'yes')} accentColor={B.orange}>
                <div style={{ fontSize: '28px', marginBottom: '8px' }}>{icon}</div>
                <div style={{ fontFamily: B.font, fontWeight: 800, fontSize: '14px', color: wantsGuidance === (val === 'yes') ? B.orange : B.dark, marginBottom: '4px' }}>{label}</div>
                <div style={{ fontFamily: B.font, fontSize: '12px', color: B.muted }}>{desc}</div>
              </PremiumToggleCard>
            ))}
          </div>

          {/* Prompt count */}
          {wantsGuidance === true && (
            <div style={{ background: B.white, borderRadius: '14px', padding: '24px', border: `1.5px solid ${B.border}`, marginTop: '0' }}>
              <PremiumLabel>How many AI prompts have you written before?</PremiumLabel>
              <p style={{ fontFamily: B.font, fontSize: '13px', color: B.muted, marginBottom: '16px' }}>Sets your experience level so we ask the right depth of questions.</p>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '12px' }}>
                {([
                  ['1-4', 'beginner', '🌱', 'Beginner', '1–4 prompts', B.green, '#DCFCE7'],
                  ['5-10', 'intermediate', '⚡', 'Intermediate', '5–10 prompts', B.orange, B.orangeLight],
                  ['10+', 'expert', '🔥', 'Expert', '10+ prompts', '#8B5CF6', '#F5F3FF'],
                ] as [string, ExperienceLevel, string, string, string, string, string][]).map(([val, lvl, icon, label, sub, color, bg]) => (
                  <div
                    key={val}
                    onClick={() => { setPromptCount(val === '1-4' ? '3' : val === '5-10' ? '7' : '15'); }}
                    style={{
                      borderRadius: '12px', padding: '16px', cursor: 'pointer', textAlign: 'center',
                      border: `2px solid ${experienceLevel === lvl ? color : B.border}`,
                      background: experienceLevel === lvl ? bg : B.white,
                      transition: 'all 0.15s ease',
                    }}
                  >
                    <div style={{ fontSize: '24px', marginBottom: '6px' }}>{icon}</div>
                    <div style={{ fontFamily: B.font, fontWeight: 800, fontSize: '14px', color: experienceLevel === lvl ? color : B.dark, marginBottom: '2px' }}>{label}</div>
                    <div style={{ fontFamily: B.font, fontSize: '11.5px', color: B.muted }}>{sub}</div>
                    {experienceLevel === lvl && (
                      <div style={{ marginTop: '8px', fontFamily: B.font, fontSize: '11px', fontWeight: 700, color: color, background: `${color}20`, borderRadius: '100px', padding: '2px 8px', display: 'inline-block' }}>
                        {levelInfo[lvl].desc}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {canProceedFromEntry && (
            <button onClick={() => setStep('type')} style={{ marginTop: '28px', background: B.orange, color: B.white, border: 'none', borderRadius: '50px', padding: '15px 32px', fontFamily: B.font, fontWeight: 800, fontSize: '15px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px', boxShadow: `0 6px 24px rgba(249,115,22,0.35)` }}>
              Choose Your Page Type <ArrowRight size={15} />
            </button>
          )}
        </StepCard>

        {/* ── STEP 2: TYPE SELECTOR ─────────────────────────────────────────── */}
        {(step === 'type' || step === 'questions' || step === 'output' || step === 'preview') && (
          <StepCard
            step={2} title="Choose Your Page Type" icon={<Layers size={18} color={B.orange} />}
            subtitle="28 types across 4 categories — each with tailored questions and generation prompts"
            collapsed={step !== 'type'}
            summary={step !== 'type' && selectedType ? `${selectedType.icon} ${selectedType.name}` : undefined}
            onEdit={() => setStep('type')}
          >
            {/* Category tabs */}
            <div style={{ display: 'flex', gap: '8px', marginBottom: '28px', flexWrap: 'wrap' }}>
              {CATEGORIES.map(cat => (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.id)}
                  style={{
                    display: 'flex', alignItems: 'center', gap: '7px',
                    padding: '9px 18px', borderRadius: '50px', cursor: 'pointer',
                    fontFamily: B.font, fontWeight: 700, fontSize: '13.5px',
                    border: `2px solid ${activeCategory === cat.id ? B.orange : B.border}`,
                    background: activeCategory === cat.id ? B.orangeLight : B.white,
                    color: activeCategory === cat.id ? B.orange : B.dark3,
                    transition: 'all 0.15s ease',
                  }}
                >
                  {cat.icon} {cat.label}
                  <span style={{ background: activeCategory === cat.id ? B.orange : B.border, color: activeCategory === cat.id ? B.white : B.muted, borderRadius: '100px', padding: '1px 7px', fontSize: '11px', fontWeight: 800 }}>{cat.count}</span>
                </button>
              ))}
            </div>

            {/* Type grid */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(190px, 1fr))', gap: '12px' }}>
              {STUDIO_TYPES.filter(t => t.category === activeCategory).map(type => (
                <div
                  key={type.id}
                  onClick={() => { setSelectedType(type); setAnswers({}); setStep('questions'); }}
                  style={{
                    borderRadius: '14px', padding: '20px 16px', cursor: 'pointer',
                    border: `2px solid ${selectedType?.id === type.id ? type.color : B.border}`,
                    background: selectedType?.id === type.id ? `${type.color}08` : B.white,
                    transition: 'all 0.15s ease',
                    boxShadow: selectedType?.id === type.id ? `0 0 0 4px ${type.color}15, 0 4px 20px rgba(0,0,0,0.06)` : '0 1px 4px rgba(0,0,0,0.05)',
                    position: 'relative',
                  }}
                  onMouseEnter={e => { if (selectedType?.id !== type.id) (e.currentTarget as HTMLDivElement).style.borderColor = type.color; }}
                  onMouseLeave={e => { if (selectedType?.id !== type.id) (e.currentTarget as HTMLDivElement).style.borderColor = B.border; }}
                >
                  {selectedType?.id === type.id && (
                    <div style={{ position: 'absolute', top: '10px', right: '10px', width: '20px', height: '20px', background: type.color, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <CheckCircle size={12} color="white" />
                    </div>
                  )}
                  <div style={{ fontSize: '30px', marginBottom: '10px' }}>{type.icon}</div>
                  <div style={{ fontFamily: B.font, fontWeight: 800, fontSize: '13.5px', color: B.dark, marginBottom: '4px' }}>{type.name}</div>
                  <div style={{ fontFamily: B.font, fontSize: '11.5px', color: B.muted, lineHeight: 1.5 }}>{type.tagline}</div>
                  <div style={{ marginTop: '12px', display: 'inline-block', padding: '3px 10px', borderRadius: '100px', background: `${type.color}15`, color: type.color, fontSize: '10px', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.05em', fontFamily: B.font }}>
                    {activeCategory}
                  </div>
                </div>
              ))}
            </div>
          </StepCard>
        )}

        {/* ── STEP 3: QUESTIONS ─────────────────────────────────────────────── */}
        {(step === 'questions' || step === 'output' || step === 'preview') && selectedType && (
          <StepCard
            step={3} title={`About Your ${selectedType.name}`} icon={<PenTool size={18} color={B.orange} />}
            subtitle={`${levelInfo[experienceLevel].desc} — tailored to ${selectedType.name}`}
            collapsed={step !== 'questions'}
            summary={step !== 'questions' ? `${brand.companyName || 'Brand set'} · ${Object.keys(answers).length} answers` : undefined}
            onEdit={() => setStep('questions')}
          >
            {/* Brand */}
            <SectionLabel icon="🎨" label="Brand & Identity" />
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '16px' }}>
              <div>
                <PremiumLabel>Company / Brand Name</PremiumLabel>
                <input value={brand.companyName} onChange={e => setBrand({ ...brand, companyName: e.target.value })} placeholder="Your company name" style={inputStyle} />
              </div>
              <div>
                <PremiumLabel>Tagline <span style={{ color: B.light, fontWeight: 400 }}>(optional)</span></PremiumLabel>
                <input value={brand.tagline} onChange={e => setBrand({ ...brand, tagline: e.target.value })} placeholder="Your brand tagline" style={inputStyle} />
              </div>
              <div>
                <PremiumLabel>Primary Brand Color</PremiumLabel>
                <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
                  <input type="color" value={brand.primaryColor} onChange={e => setBrand({ ...brand, primaryColor: e.target.value })} style={{ width: '48px', height: '42px', borderRadius: '8px', border: `1.5px solid ${B.border}`, cursor: 'pointer', padding: '2px' }} />
                  <input value={brand.primaryColor} onChange={e => setBrand({ ...brand, primaryColor: e.target.value })} placeholder="#F97316" style={{ ...inputStyle, flex: 1 }} />
                </div>
              </div>
              <div>
                <PremiumLabel>Logo URL <span style={{ color: B.light, fontWeight: 400 }}>(optional)</span></PremiumLabel>
                <input value={brand.logoUrl} onChange={e => setBrand({ ...brand, logoUrl: e.target.value })} placeholder="https://yoursite.com/logo.png" style={inputStyle} />
              </div>
            </div>
            <div style={{ marginBottom: '28px' }}>
              <PremiumLabel>Emulate a Website's Style <span style={{ color: B.light, fontWeight: 400 }}>(optional — we extract colors, fonts, and design language)</span></PremiumLabel>
              <input value={brand.emulateUrl} onChange={e => setBrand({ ...brand, emulateUrl: e.target.value })} placeholder="https://inspiration-site.com" style={inputStyle} />
            </div>

            {/* ICP */}
            <SectionLabel icon="🎯" label="Ideal Customer Profile (ICP)" />
            <div style={{ background: B.bg, borderRadius: '14px', padding: '20px', border: `1.5px solid ${B.border}`, marginBottom: '28px' }}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                <div>
                  <PremiumLabel>Customer Avatar</PremiumLabel>
                  <input value={icp.avatar} onChange={e => setICP({ ...icp, avatar: e.target.value })} placeholder="e.g. 45-year-old plumbing contractor, owns 3 trucks" style={inputStyle} />
                </div>
                <div>
                  <PremiumLabel>Their Dream Outcome</PremiumLabel>
                  <input value={icp.dreamOutcome} onChange={e => setICP({ ...icp, dreamOutcome: e.target.value })} placeholder="e.g. 5 new jobs per week without chasing leads" style={inputStyle} />
                </div>
              </div>
              <div style={{ marginTop: '14px' }}>
                <PremiumLabel>Pain Points <span style={{ color: B.light, fontWeight: 400 }}>(what keeps them up at night)</span></PremiumLabel>
                <textarea value={icp.painPoints} onChange={e => setICP({ ...icp, painPoints: e.target.value })} placeholder="They struggle with inconsistent leads, wasted ad spend..." rows={2} style={textareaStyle} />
              </div>
              {(experienceLevel === 'intermediate' || experienceLevel === 'expert') && (
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginTop: '14px' }}>
                  <div>
                    <PremiumLabel>Buying Triggers</PremiumLabel>
                    <input value={icp.triggers} onChange={e => setICP({ ...icp, triggers: e.target.value })} placeholder="Lost a big client, new budget cycle..." style={inputStyle} />
                  </div>
                  <div>
                    <PremiumLabel>Objections</PremiumLabel>
                    <input value={icp.objections} onChange={e => setICP({ ...icp, objections: e.target.value })} placeholder="Too expensive, not sure it'll work..." style={inputStyle} />
                  </div>
                </div>
              )}
            </div>

            {/* TAM */}
            {(experienceLevel === 'intermediate' || experienceLevel === 'expert') && (
              <>
                <SectionLabel icon="📊" label="Total Addressable Market (TAM)" />
                <div style={{ background: B.bg, borderRadius: '14px', padding: '20px', border: `1.5px solid ${B.border}`, marginBottom: '28px' }}>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                    {[
                      { key: 'marketSize', label: 'Market Size Estimate', placeholder: 'e.g. 50,000 plumbing contractors in the US' },
                      { key: 'segment', label: 'Your Segment', placeholder: 'e.g. Solo operators with 1-3 trucks' },
                      { key: 'geography', label: 'Geographic Focus', placeholder: 'e.g. Southeast US, 5 major metros' },
                      { key: 'addressablePct', label: 'Realistically Addressable %', placeholder: 'e.g. 5% = 2,500 potential clients' },
                    ].map(f => (
                      <div key={f.key}>
                        <PremiumLabel>{f.label}</PremiumLabel>
                        <input value={(tam as unknown as Record<string, string>)[f.key]} onChange={e => setTAM({ ...tam, [f.key]: e.target.value })} placeholder={f.placeholder} style={inputStyle} />
                      </div>
                    ))}
                  </div>
                </div>
              </>
            )}

            {/* Type-specific questions */}
            <SectionLabel icon="📝" label={`${selectedType.name} Details`} />
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', marginBottom: '28px' }}>
              {getTypeQuestions(selectedType.id, experienceLevel).map(q => (
                <div key={q.key}>
                  <PremiumLabel>
                    {q.label}
                    {q.hint && <span style={{ color: B.light, fontWeight: 400, fontSize: '12px', marginLeft: '6px' }}>— {q.hint}</span>}
                  </PremiumLabel>
                  {q.type === 'textarea' ? (
                    <textarea value={answers[q.key] || ''} onChange={e => setAnswers({ ...answers, [q.key]: e.target.value })} placeholder={q.placeholder} rows={3} style={textareaStyle} />
                  ) : q.type === 'select' ? (
                    <select value={answers[q.key] || ''} onChange={e => setAnswers({ ...answers, [q.key]: e.target.value })} style={selectStyle}>
                      <option value="">Select...</option>
                      {q.options?.map(o => <option key={o} value={o}>{o}</option>)}
                    </select>
                  ) : (
                    <input value={answers[q.key] || ''} onChange={e => setAnswers({ ...answers, [q.key]: e.target.value })} placeholder={q.placeholder} style={inputStyle} />
                  )}
                </div>
              ))}
            </div>

            {/* Expert override */}
            {experienceLevel === 'expert' && (
              <div style={{ background: B.navy, borderRadius: '14px', padding: '24px', marginBottom: '28px', border: `1px solid rgba(249,115,22,0.2)` }}>
                <PremiumLabel style={{ color: '#FED7AA' }}>🔥 Expert Override — Raw Prompt <span style={{ color: 'rgba(255,255,255,0.4)', fontWeight: 400 }}>(optional — overrides all questions above)</span></PremiumLabel>
                <textarea value={rawPrompt} onChange={e => setRawPrompt(e.target.value)} placeholder="Write your own detailed prompt here. Be as specific as possible about tone, structure, sections, copy style, and any special requirements..." rows={6} style={{ ...textareaStyle, background: 'rgba(255,255,255,0.06)', color: '#F9FAFB', border: '1px solid rgba(255,255,255,0.1)' }} />
              </div>
            )}

            <button onClick={() => setStep('output')} style={{ background: B.orange, color: B.white, border: 'none', borderRadius: '50px', padding: '15px 32px', fontFamily: B.font, fontWeight: 800, fontSize: '15px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px', boxShadow: `0 6px 24px rgba(249,115,22,0.35)` }}>
              Set Output Options <ArrowRight size={15} />
            </button>
          </StepCard>
        )}

        {/* ── STEP 4: OUTPUT SETTINGS ───────────────────────────────────────── */}
        {(step === 'output' || step === 'preview') && (
          <StepCard
            step={4} title="Output Settings" icon={<Rocket size={18} color={B.orange} />}
            subtitle="Configure exactly what gets built — pages, tone, features, and more"
            collapsed={step !== 'output'}
            summary={step !== 'output' ? `${output.pageCount} pages · ${output.tone} · ${output.pageLength}` : undefined}
            onEdit={() => setStep('output')}
          >
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '32px' }}>
              {/* Left column */}
              <div>
                {/* Page count */}
                <div style={{ marginBottom: '28px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                    <PremiumLabel style={{ margin: 0 }}>Number of Pages</PremiumLabel>
                    <span style={{ fontFamily: B.font, fontWeight: 900, fontSize: '22px', color: pricing.color }}>{output.pageCount > 50 ? '50+' : output.pageCount}</span>
                  </div>
                  <input
                    type="range" min={1} max={55} value={output.pageCount}
                    onChange={e => setOutput({ ...output, pageCount: Number(e.target.value) })}
                    style={{ width: '100%', accentColor: B.orange, cursor: 'pointer', height: '6px' }}
                  />
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontFamily: B.font, fontSize: '11px', color: B.light, marginTop: '4px' }}>
                    <span>1</span><span>10</span><span>20</span><span>50+</span>
                  </div>
                </div>

                {/* Page length */}
                <div style={{ marginBottom: '24px' }}>
                  <PremiumLabel>Page Length</PremiumLabel>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '8px' }}>
                    {([
                      ['short', '⚡', 'Short', 'Scroll-stopper'],
                      ['medium', '📄', 'Medium', 'Standard'],
                      ['long', '📜', 'Long', 'Deep-dive sales'],
                      ['epic', '🏔️', 'Epic', 'Everything'],
                    ] as [string, string, string, string][]).map(([val, icon, label, desc]) => (
                      <div key={val} onClick={() => setOutput({ ...output, pageLength: val as OutputSettings['pageLength'] })} style={{ borderRadius: '10px', padding: '12px', cursor: 'pointer', border: `2px solid ${output.pageLength === val ? B.orange : B.border}`, background: output.pageLength === val ? B.orangeLight : B.white, transition: 'all 0.12s' }}>
                        <span style={{ fontSize: '18px' }}>{icon}</span>
                        <div style={{ fontFamily: B.font, fontWeight: 700, fontSize: '13px', color: output.pageLength === val ? B.orange : B.dark, marginTop: '4px' }}>{label}</div>
                        <div style={{ fontFamily: B.font, fontSize: '11px', color: B.muted }}>{desc}</div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Tone */}
                <div>
                  <PremiumLabel>Tone</PremiumLabel>
                  <select value={output.tone} onChange={e => setOutput({ ...output, tone: e.target.value })} style={selectStyle}>
                    {[
                      ['professional', '🎩 Professional — Polished, credible, authoritative'],
                      ['friendly', '😊 Friendly — Warm, approachable, conversational'],
                      ['bold', '⚡ Bold / Aggressive — Direct, punchy, high-energy'],
                      ['luxury', '💎 Luxury — Premium, exclusive, sophisticated'],
                      ['playful', '🎉 Playful — Fun, creative, personality-forward'],
                      ['technical', '🔬 Technical — Data-driven, precise, expert-level'],
                    ].map(([val, label]) => <option key={val} value={val}>{label}</option>)}
                  </select>
                </div>
              </div>

              {/* Right column — feature toggles */}
              <div>
                <PremiumLabel>Premium Features</PremiumLabel>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '24px' }}>
                  {([
                    ['includeImages', <Image size={15} color={B.blue} />, 'Images', 'Stock photos, illustrations, or mockups'],
                    ['includeVideo', <Video size={15} color='#EF4444' />, 'Video Section', 'Placeholder embed or YouTube URL'],
                    ['includeChatbot', <MessageCircle size={15} color={B.orange} />, 'AI Chatbot', 'Live chat widget on the generated page'],
                    ['includeROICalc', <Calculator size={15} color={B.green} />, 'ROI Calculator', 'Interactive JS calculator section'],
                    ['includeAnimations', <Sparkles size={15} color='#8B5CF6' />, 'Animations', 'Scroll effects, counters, typing'],
                  ] as [keyof OutputSettings, React.ReactNode, string, string][]).map(([key, icon, label, desc]) => (
                    <div
                      key={key}
                      onClick={() => setOutput({ ...output, [key]: !output[key as keyof OutputSettings] })}
                      style={{ display: 'flex', alignItems: 'center', gap: '14px', padding: '14px 16px', borderRadius: '12px', cursor: 'pointer', border: `2px solid ${output[key] ? B.orange : B.border}`, background: output[key] ? B.orangeLight : B.white, transition: 'all 0.12s' }}
                    >
                      <div style={{ width: '32px', height: '32px', background: B.bg, borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>{icon}</div>
                      <div style={{ flex: 1 }}>
                        <div style={{ fontFamily: B.font, fontWeight: 700, fontSize: '13.5px', color: output[key] ? B.orange : B.dark }}>{label}</div>
                        <div style={{ fontFamily: B.font, fontSize: '11.5px', color: B.muted }}>{desc}</div>
                      </div>
                      <div style={{ width: '20px', height: '20px', borderRadius: '50%', background: output[key] ? B.orange : B.border, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, transition: 'background 0.12s' }}>
                        {output[key] && <CheckCircle size={12} color="white" />}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Logo placement */}
                <div>
                  <PremiumLabel>Logo Placement</PremiumLabel>
                  <select value={output.logoPlacement} onChange={e => setOutput({ ...output, logoPlacement: e.target.value })} style={selectStyle}>
                    <option value="header-footer">Header + Footer</option>
                    <option value="header">Header Only</option>
                    <option value="every-section">Every Section</option>
                    <option value="watermark">Watermark</option>
                    <option value="none">None</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Pricing card */}
            <div style={{ marginTop: '32px', background: B.navy, borderRadius: '16px', padding: '28px', border: `1px solid rgba(249,115,22,0.2)` }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '16px' }}>
                <div>
                  <div style={{ fontFamily: B.font, fontWeight: 800, fontSize: '11px', color: B.orange, letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: '8px' }}>
                    {pricing.tier} Plan — {pricing.label}
                  </div>
                  {pricing.tier === 'Enterprise' ? (
                    <div style={{ fontFamily: B.font, fontWeight: 900, fontSize: '28px', color: B.white }}>Contact Us</div>
                  ) : (
                    <div style={{ display: 'flex', alignItems: 'baseline', gap: '8px' }}>
                      <span style={{ fontFamily: B.font, fontWeight: 900, fontSize: '36px', color: B.white }}>${pricing.setup}</span>
                      <span style={{ fontFamily: B.font, fontSize: '14px', color: 'rgba(255,255,255,0.5)' }}>setup</span>
                      <span style={{ fontFamily: B.font, fontSize: '20px', color: 'rgba(255,255,255,0.4)', margin: '0 4px' }}>+</span>
                      <span style={{ fontFamily: B.font, fontWeight: 900, fontSize: '28px', color: B.orange }}>${pricing.monthly}</span>
                      <span style={{ fontFamily: B.font, fontSize: '14px', color: 'rgba(255,255,255,0.5)' }}>/mo</span>
                    </div>
                  )}
                  {output.pageCount > 20 && output.pageCount <= 50 && (
                    <div style={{ fontFamily: B.font, fontSize: '12px', color: 'rgba(255,255,255,0.5)', marginTop: '4px' }}>
                      e.g. {output.pageCount} pages × $25 = ${output.pageCount * 25}/month
                    </div>
                  )}
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                  {[
                    output.includeChatbot && '✓ AI Chatbot included',
                    output.includeROICalc && '✓ ROI Calculator included',
                    output.includeAnimations && '✓ Animations included',
                    output.includeVideo && '✓ Video section included',
                  ].filter(Boolean).map((f, i) => (
                    <div key={i} style={{ fontFamily: B.font, fontSize: '12px', color: B.green, display: 'flex', alignItems: 'center', gap: '6px' }}>{f}</div>
                  ))}
                </div>
              </div>
            </div>

            {/* Generate button */}
            <button
              onClick={handleGenerate}
              disabled={generateMutation.isPending}
              style={{ marginTop: '24px', width: '100%', background: generateMutation.isPending ? B.light : `linear-gradient(135deg, ${B.orange}, ${B.orangeDark})`, color: B.white, border: 'none', borderRadius: '50px', padding: '18px 32px', fontFamily: B.font, fontWeight: 900, fontSize: '17px', cursor: generateMutation.isPending ? 'not-allowed' : 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px', boxShadow: generateMutation.isPending ? 'none' : `0 8px 32px rgba(249,115,22,0.45)`, transition: 'all 0.15s' }}
            >
              {generateMutation.isPending ? (
                <><span style={{ animation: 'spin 1s linear infinite', display: 'inline-block' }}>⚙️</span> Generating Your Page...</>
              ) : (
                <><Sparkles size={18} /> Generate My {selectedType?.name || 'Page'} Now</>
              )}
            </button>
          </StepCard>
        )}

        {/* ── STEP 5: PREVIEW ───────────────────────────────────────────────── */}
        {step === 'preview' && generatedHtml && (
          <div style={{ background: B.white, borderRadius: '20px', border: `1.5px solid ${B.border}`, overflow: 'hidden', boxShadow: '0 8px 40px rgba(0,0,0,0.08)' }}>
            {/* Preview header */}
            <div style={{ padding: '20px 24px', borderBottom: `1px solid ${B.border}`, display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: B.bg }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <div style={{ display: 'flex', gap: '6px' }}>
                  <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: '#EF4444' }} />
                  <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: '#F59E0B' }} />
                  <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: B.green }} />
                </div>
                <div style={{ fontFamily: B.font, fontWeight: 700, fontSize: '13px', color: B.muted }}>
                  {selectedType?.icon} {selectedType?.name} Preview
                </div>
              </div>
              <div style={{ display: 'flex', gap: '10px' }}>
                <button onClick={handleGenerate} disabled={generateMutation.isPending} style={{ background: B.bg, color: B.dark3, border: `1.5px solid ${B.border}`, borderRadius: '8px', padding: '8px 16px', fontFamily: B.font, fontWeight: 700, fontSize: '13px', cursor: 'pointer' }}>
                  {generateMutation.isPending ? 'Regenerating...' : '↻ Regenerate'}
                </button>
              </div>
            </div>

            {/* iframe */}
            <iframe
              srcDoc={generatedHtml}
              style={{ width: '100%', height: '700px', border: 'none', display: 'block' }}
              sandbox="allow-scripts allow-same-origin"
              title="Generated Page Preview"
            />

            {/* Checkout CTA */}
            <div style={{ padding: '32px', borderTop: `1px solid ${B.border}`, background: B.navy, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '20px' }}>
              <div>
                <div style={{ fontFamily: B.font, fontWeight: 900, fontSize: '20px', color: B.white, marginBottom: '4px' }}>Ready to go live?</div>
                <div style={{ fontFamily: B.font, fontSize: '14px', color: 'rgba(255,255,255,0.6)' }}>
                  {pricing.tier === 'Enterprise' ? 'Contact us for enterprise pricing' : `$${pricing.setup} setup + $${pricing.monthly}/month — ${pricing.label}`}
                </div>
              </div>
              <button
                onClick={() => checkoutMutation.mutate({ buildId: buildId!, pageCount: output.pageCount })}
                disabled={checkoutMutation.isPending || pricing.tier === 'Enterprise'}
                style={{ background: B.orange, color: B.white, border: 'none', borderRadius: '50px', padding: '16px 36px', fontFamily: B.font, fontWeight: 900, fontSize: '16px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px', boxShadow: `0 6px 24px rgba(249,115,22,0.5)` }}
              >
                <DollarSign size={16} /> {checkoutMutation.isPending ? 'Redirecting...' : 'Get Started →'}
              </button>
            </div>
          </div>
        )}
      </div>

      {/* ── WHY STUDIO SECTION ───────────────────────────────────────────────── */}
      <section style={{ background: B.white, borderTop: `1px solid ${B.border}`, padding: '80px 32px' }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '56px' }}>
            <h2 style={{ fontFamily: B.font, fontWeight: 900, fontSize: 'clamp(1.75rem, 3vw, 2.5rem)', color: B.dark, margin: '0 0 12px', letterSpacing: '-0.02em' }}>
              Why Website Builder Studio?
            </h2>
            <p style={{ fontFamily: B.font, fontSize: '16px', color: B.muted, margin: 0 }}>
              Not a template. Not a drag-and-drop builder. A full AI generation engine.
            </p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '24px' }}>
            {[
              { icon: <Target size={24} color={B.orange} />, title: 'ICP-Calibrated Output', desc: 'Every headline, CTA, and section is written for your specific ideal customer — not a generic audience.', bg: B.orangeLight },
              { icon: <Sparkles size={24} color='#8B5CF6' />, title: 'AI That Knows Your Brand', desc: 'Provide your brand colors, logo, and tone. The AI generates pages that look like your team built them.', bg: '#F5F3FF' },
              { icon: <Zap size={24} color={B.green} />, title: 'Minutes, Not Months', desc: 'Answer a few questions. Get a complete, conversion-ready page. No designers, no developers required.', bg: '#DCFCE7' },
              { icon: <Bot size={24} color={B.blue} />, title: 'AI Chatbot Built In', desc: 'Every generated page can include a live AI chatbot that answers visitor questions and captures leads 24/7.', bg: '#EFF6FF' },
              { icon: <Calculator size={24} color='#F59E0B' />, title: 'ROI Calculators', desc: 'Interactive calculators that show prospects exactly what they stand to gain — the most powerful conversion tool.', bg: '#FFFBEB' },
              { icon: <Award size={24} color='#EC4899' />, title: '3 Experience Levels', desc: 'Beginner, Intermediate, or Expert mode — the studio adapts to your skill level and asks the right questions.', bg: '#FDF2F8' },
            ].map((card, i) => (
              <div key={i} style={{ background: card.bg, borderRadius: '16px', padding: '28px', border: `1px solid ${B.border}` }}>
                <div style={{ width: '48px', height: '48px', background: B.white, borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '16px', boxShadow: '0 2px 8px rgba(0,0,0,0.06)' }}>{card.icon}</div>
                <h3 style={{ fontFamily: B.font, fontWeight: 800, fontSize: '16px', color: B.dark, margin: '0 0 8px' }}>{card.title}</h3>
                <p style={{ fontFamily: B.font, fontSize: '14px', color: B.dark3, lineHeight: 1.65, margin: 0 }}>{card.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── PRICING SECTION ──────────────────────────────────────────────────── */}
      <section style={{ background: B.bg, padding: '80px 32px', borderTop: `1px solid ${B.border}` }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '56px' }}>
            <h2 style={{ fontFamily: B.font, fontWeight: 900, fontSize: 'clamp(1.75rem, 3vw, 2.5rem)', color: B.dark, margin: '0 0 12px', letterSpacing: '-0.02em' }}>Simple, Transparent Pricing</h2>
            <p style={{ fontFamily: B.font, fontSize: '16px', color: B.muted, margin: 0 }}>Scale from a single landing page to an unlimited multi-page platform.</p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '24px' }}>
            {[
              { tier: 'Starter', pages: '1–10 pages', setup: '$495', monthly: '$197/mo', color: B.blue, features: ['Up to 10 pages', 'All 28 page types', 'ICP + TAM builder', 'AI chatbot embed', 'ROI calculator', 'Animations', 'Logo placement', 'Stripe checkout'], featured: false },
              { tier: 'Pro', pages: '11–20 pages', setup: '$795', monthly: '$267/mo', color: B.orange, features: ['Up to 20 pages', 'Everything in Starter', 'Priority generation', 'Brand emulation', 'Expert mode access', 'Video sections', 'Multi-tone output', 'Dedicated support'], featured: true },
              { tier: 'Unlimited', pages: '21+ pages', setup: '$795', monthly: '$25/page/mo', color: '#8B5CF6', features: ['Unlimited pages', 'Everything in Pro', '$25 per page/month', 'Enterprise features', 'Custom integrations', 'White-label output', 'API access', 'SLA guarantee'], featured: false },
            ].map((plan, i) => (
              <div key={i} style={{ background: plan.featured ? B.navy : B.white, borderRadius: '20px', padding: '32px', border: `2px solid ${plan.featured ? plan.color : B.border}`, position: 'relative', boxShadow: plan.featured ? `0 16px 48px rgba(249,115,22,0.2)` : '0 2px 12px rgba(0,0,0,0.04)' }}>
                {plan.featured && (
                  <div style={{ position: 'absolute', top: '-14px', left: '50%', transform: 'translateX(-50%)', background: B.orange, color: B.white, borderRadius: '100px', padding: '5px 16px', fontFamily: B.font, fontWeight: 800, fontSize: '12px' }}>
                    Most Popular
                  </div>
                )}
                <div style={{ fontFamily: B.font, fontWeight: 900, fontSize: '20px', color: plan.featured ? B.white : B.dark, marginBottom: '4px' }}>{plan.tier}</div>
                <div style={{ fontFamily: B.font, fontSize: '13px', color: plan.featured ? 'rgba(255,255,255,0.5)' : B.muted, marginBottom: '20px' }}>{plan.pages}</div>
                <div style={{ display: 'flex', alignItems: 'baseline', gap: '6px', marginBottom: '8px' }}>
                  <span style={{ fontFamily: B.font, fontWeight: 900, fontSize: '32px', color: plan.color }}>{plan.setup}</span>
                  <span style={{ fontFamily: B.font, fontSize: '13px', color: plan.featured ? 'rgba(255,255,255,0.4)' : B.muted }}>setup</span>
                </div>
                <div style={{ fontFamily: B.font, fontWeight: 700, fontSize: '16px', color: plan.featured ? 'rgba(255,255,255,0.7)' : B.dark3, marginBottom: '24px' }}>{plan.monthly}</div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginBottom: '28px' }}>
                  {plan.features.map((f, fi) => (
                    <div key={fi} style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <CheckCircle size={14} color={plan.color} />
                      <span style={{ fontFamily: B.font, fontSize: '13.5px', color: plan.featured ? 'rgba(255,255,255,0.8)' : B.dark3 }}>{f}</span>
                    </div>
                  ))}
                </div>
                <button
                  onClick={() => { const el = document.getElementById('studio-builder'); el?.scrollIntoView({ behavior: 'smooth' }); }}
                  style={{ width: '100%', background: plan.featured ? B.orange : 'transparent', color: plan.featured ? B.white : plan.color, border: `2px solid ${plan.color}`, borderRadius: '50px', padding: '13px', fontFamily: B.font, fontWeight: 800, fontSize: '14px', cursor: 'pointer' }}
                >
                  {plan.featured ? 'Start Building →' : 'Get Started'}
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── DARK CTA ─────────────────────────────────────────────────────────── */}
      <section style={{ background: B.navy, padding: '80px 32px', textAlign: 'center' }}>
        <div style={{ maxWidth: '700px', margin: '0 auto' }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', background: 'rgba(249,115,22,0.15)', border: '1px solid rgba(249,115,22,0.3)', borderRadius: '100px', padding: '6px 16px', marginBottom: '24px' }}>
            <Sparkles size={13} color={B.orange} />
            <span style={{ fontFamily: B.font, fontWeight: 700, fontSize: '12.5px', color: B.orange }}>Ready to build?</span>
          </div>
          <h2 style={{ fontFamily: B.font, fontWeight: 900, fontSize: 'clamp(2rem, 4vw, 3rem)', color: B.white, margin: '0 0 16px', letterSpacing: '-0.02em', lineHeight: 1.1 }}>
            Your Next Page Is<br />
            <span style={{ color: B.orange }}>One Click Away.</span>
          </h2>
          <p style={{ fontFamily: B.font, fontSize: '17px', color: 'rgba(255,255,255,0.6)', margin: '0 0 36px', lineHeight: 1.7 }}>
            28 page types. ICP-calibrated copy. Your brand. Your goals. Built in minutes.
          </p>
          <div style={{ display: 'flex', gap: '14px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <button
              onClick={() => { const el = document.getElementById('studio-builder'); el?.scrollIntoView({ behavior: 'smooth' }); }}
              style={{ background: B.orange, color: B.white, border: 'none', borderRadius: '50px', padding: '16px 36px', fontFamily: B.font, fontWeight: 900, fontSize: '16px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px', boxShadow: `0 8px 32px rgba(249,115,22,0.5)` }}
            >
              <Wand2 size={16} /> Start Building Free
            </button>
            <Link href="/contact">
              <button style={{ background: 'rgba(255,255,255,0.08)', color: B.white, border: '2px solid rgba(255,255,255,0.15)', borderRadius: '50px', padding: '16px 32px', fontFamily: B.font, fontWeight: 700, fontSize: '16px', cursor: 'pointer' }}>
                Talk to Our Team
              </button>
            </Link>
          </div>
        </div>
      </section>
      {/* ── VIDEO MODAL ──────────────────────────────────────────────────────── */}
      {videoModal && (
        <div
          onClick={() => setVideoModal(false)}
          style={{ position: 'fixed', inset: 0, zIndex: 9999, background: 'rgba(0,0,0,0.85)', backdropFilter: 'blur(8px)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '24px' }}
        >
          <div onClick={e => e.stopPropagation()} style={{ width: '100%', maxWidth: '900px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
              <h3 style={{ fontFamily: B.font, fontWeight: 800, fontSize: '18px', color: B.white, margin: 0 }}>Website Builder Studio — Demo</h3>
              <button onClick={() => setVideoModal(false)} style={{ background: 'rgba(255,255,255,0.1)', border: '1px solid rgba(255,255,255,0.2)', borderRadius: '8px', color: B.white, cursor: 'pointer', padding: '8px 16px', fontFamily: B.font, fontSize: '13px', fontWeight: 700 }}>
                <X size={14} style={{ display: 'inline', marginRight: '6px' }} />Close
              </button>
            </div>
            {/* Demo video placeholder — replace src with actual video */}
            <div style={{ background: B.navy, borderRadius: '16px', aspectRatio: '16/9', display: 'flex', alignItems: 'center', justifyContent: 'center', border: `1px solid rgba(249,115,22,0.3)` }}>
              <div style={{ textAlign: 'center' }}>
                <div style={{ width: '80px', height: '80px', background: B.orange, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 16px', boxShadow: `0 8px 32px rgba(249,115,22,0.5)` }}>
                  <Play size={32} color="white" fill="white" />
                </div>
                <div style={{ fontFamily: B.font, fontWeight: 700, fontSize: '16px', color: 'rgba(255,255,255,0.7)' }}>Demo video coming soon</div>
                <div style={{ fontFamily: B.font, fontSize: '13px', color: 'rgba(255,255,255,0.4)', marginTop: '8px' }}>Upload a video to /manus-storage to activate</div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ── AI CHATBOT ───────────────────────────────────────────────────────── */}
      <div style={{ position: 'fixed', bottom: '24px', right: '24px', zIndex: 1000 }}>
        {chatOpen && (
          <div style={{ position: 'absolute', bottom: '72px', right: 0, width: '360px', background: B.white, borderRadius: '20px', boxShadow: '0 24px 80px rgba(0,0,0,0.2)', border: `1.5px solid ${B.border}`, overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
            {/* Chat header */}
            <div style={{ background: B.navy, padding: '16px 20px', display: 'flex', alignItems: 'center', gap: '12px' }}>
              <div style={{ width: '36px', height: '36px', background: B.orange, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                <Bot size={18} color="white" />
              </div>
              <div>
                <div style={{ fontFamily: B.font, fontWeight: 800, fontSize: '14px', color: B.white }}>Studio AI Assistant</div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
                  <span style={{ width: '6px', height: '6px', background: B.green, borderRadius: '50%' }} />
                  <span style={{ fontFamily: B.font, fontSize: '11px', color: 'rgba(255,255,255,0.5)' }}>Online · Instant replies</span>
                </div>
              </div>
              <button onClick={() => setChatOpen(false)} style={{ marginLeft: 'auto', background: 'rgba(255,255,255,0.1)', border: 'none', borderRadius: '8px', color: 'rgba(255,255,255,0.6)', cursor: 'pointer', padding: '6px', display: 'flex', alignItems: 'center' }}>
                <X size={14} />
              </button>
            </div>
            {/* Messages */}
            <div style={{ flex: 1, overflowY: 'auto', padding: '16px', display: 'flex', flexDirection: 'column', gap: '12px', maxHeight: '320px' }}>
              {chatMessages.map((msg, i) => (
                <div key={i} style={{ display: 'flex', justifyContent: msg.role === 'user' ? 'flex-end' : 'flex-start' }}>
                  <div style={{ maxWidth: '85%', padding: '10px 14px', borderRadius: msg.role === 'user' ? '14px 14px 4px 14px' : '14px 14px 14px 4px', background: msg.role === 'user' ? B.orange : B.bg, color: msg.role === 'user' ? B.white : B.dark, fontFamily: B.font, fontSize: '13.5px', lineHeight: 1.5 }}>
                    {msg.content}
                  </div>
                </div>
              ))}
              {chatMutation.isPending && (
                <div style={{ display: 'flex', justifyContent: 'flex-start' }}>
                  <div style={{ padding: '10px 14px', borderRadius: '14px 14px 14px 4px', background: B.bg, display: 'flex', gap: '4px', alignItems: 'center' }}>
                    {[0, 1, 2].map(j => <span key={j} style={{ width: '6px', height: '6px', background: B.light, borderRadius: '50%', animation: `bounce 1s ${j * 0.2}s infinite` }} />)}
                  </div>
                </div>
              )}
              <div ref={chatEndRef} />
            </div>
            {/* Input */}
            <div style={{ padding: '12px 16px', borderTop: `1px solid ${B.border}`, display: 'flex', gap: '8px' }}>
              <input
                value={chatInput}
                onChange={e => setChatInput(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && !e.shiftKey && handleSendChat()}
                placeholder="Ask me anything..."
                style={{ ...inputStyle, flex: 1, padding: '10px 14px', fontSize: '13px' }}
              />
              <button onClick={handleSendChat} disabled={!chatInput.trim() || chatMutation.isPending} style={{ background: B.orange, border: 'none', borderRadius: '10px', padding: '10px 14px', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                <Send size={15} color="white" />
              </button>
            </div>
          </div>
        )}
        {/* Chat toggle button */}
        <button
          onClick={() => setChatOpen(!chatOpen)}
          style={{ width: '56px', height: '56px', background: chatOpen ? B.dark : B.orange, border: 'none', borderRadius: '50%', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: `0 8px 32px rgba(249,115,22,0.45)`, transition: 'all 0.2s ease' }}
        >
          {chatOpen ? <X size={22} color="white" /> : <MessageCircle size={22} color="white" />}
        </button>
      </div>

      {/* Keyframes */}
      <style>{`
        @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
        @keyframes bounce { 0%, 80%, 100% { transform: translateY(0); } 40% { transform: translateY(-6px); } }
      `}</style>
    </div>
  );
}

// ─── Sub-Components ───────────────────────────────────────────────────────────

function StepCard({ step, title, icon, subtitle, collapsed, summary, onEdit, children }: {
  step: number; title: string; icon?: React.ReactNode; subtitle?: string;
  collapsed?: boolean; summary?: string; onEdit?: () => void; children?: React.ReactNode;
}) {
  if (collapsed && summary) {
    return (
      <div style={{ background: B.white, borderRadius: '16px', padding: '18px 24px', marginBottom: '16px', border: `1.5px solid ${B.border}`, display: 'flex', alignItems: 'center', gap: '16px', boxShadow: '0 1px 4px rgba(0,0,0,0.04)' }}>
        <div style={{ width: '32px', height: '32px', background: B.orange, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, fontFamily: B.font, fontWeight: 900, fontSize: '14px', color: B.white }}>{step}</div>
        <div style={{ flex: 1 }}>
          <div style={{ fontFamily: B.font, fontWeight: 800, fontSize: '14px', color: B.dark }}>{title}</div>
          <div style={{ fontFamily: B.font, fontSize: '12.5px', color: B.muted, marginTop: '2px' }}>{summary}</div>
        </div>
        <button onClick={onEdit} style={{ background: B.bg, border: `1.5px solid ${B.border}`, borderRadius: '8px', padding: '7px 14px', fontFamily: B.font, fontWeight: 700, fontSize: '12.5px', color: B.dark3, cursor: 'pointer' }}>Edit</button>
      </div>
    );
  }

  return (
    <div style={{ background: B.white, borderRadius: '20px', padding: '36px', marginBottom: '20px', border: `1.5px solid ${B.border}`, boxShadow: '0 2px 16px rgba(0,0,0,0.05)' }}>
      <div style={{ display: 'flex', alignItems: 'flex-start', gap: '16px', marginBottom: '28px' }}>
        <div style={{ width: '44px', height: '44px', background: B.orangeLight, border: `2px solid ${B.orangeBorder}`, borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
          {icon || <span style={{ fontFamily: B.font, fontWeight: 900, fontSize: '18px', color: B.orange }}>{step}</span>}
        </div>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '4px' }}>
            <div style={{ fontFamily: B.font, fontWeight: 900, fontSize: '20px', color: B.dark }}>{title}</div>
            <div style={{ background: B.orange, color: B.white, borderRadius: '100px', padding: '2px 10px', fontFamily: B.font, fontWeight: 800, fontSize: '11px' }}>Step {step}</div>
          </div>
          {subtitle && <div style={{ fontFamily: B.font, fontSize: '14px', color: B.muted, lineHeight: 1.5 }}>{subtitle}</div>}
        </div>
      </div>
      {children}
    </div>
  );
}

function PremiumToggleCard({ selected, onClick, accentColor, children }: { selected: boolean; onClick: () => void; accentColor: string; children: React.ReactNode }) {
  return (
    <div
      onClick={onClick}
      style={{
        borderRadius: '14px', padding: '20px', cursor: 'pointer', textAlign: 'center',
        border: `2px solid ${selected ? accentColor : B.border}`,
        background: selected ? `${accentColor}08` : B.white,
        transition: 'all 0.15s ease',
        boxShadow: selected ? `0 0 0 4px ${accentColor}12` : '0 1px 4px rgba(0,0,0,0.04)',
        position: 'relative',
      }}
      onMouseEnter={e => { if (!selected) (e.currentTarget as HTMLDivElement).style.borderColor = accentColor; }}
      onMouseLeave={e => { if (!selected) (e.currentTarget as HTMLDivElement).style.borderColor = B.border; }}
    >
      {selected && (
        <div style={{ position: 'absolute', top: '10px', right: '10px', width: '20px', height: '20px', background: accentColor, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <CheckCircle size={12} color="white" />
        </div>
      )}
      {children}
    </div>
  );
}

function PremiumLabel({ children, style }: { children: React.ReactNode; style?: React.CSSProperties }) {
  return (
    <label style={{ display: 'block', fontFamily: B.font, fontWeight: 700, fontSize: '13px', color: B.dark2, marginBottom: '8px', ...style }}>
      {children}
    </label>
  );
}

function SectionLabel({ icon, label }: { icon: string; label: string }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px', paddingBottom: '12px', borderBottom: `1px solid ${B.border}` }}>
      <span style={{ fontSize: '16px' }}>{icon}</span>
      <span style={{ fontFamily: B.font, fontWeight: 800, fontSize: '14px', color: B.dark, letterSpacing: '-0.01em' }}>{label}</span>
    </div>
  );
}
