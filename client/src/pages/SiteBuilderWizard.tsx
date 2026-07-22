/**
 * SiteBuilderWizard — Smart Research-First Website Builder
 * Categorized industries, URL input, auto web search, content review, image picker, tone detection
 */

import { useState, useRef, useCallback, useEffect } from 'react';
import { useLocation } from 'wouter';
import { trpc } from '@/lib/trpc';
import { useAuth } from '@/_core/hooks/useAuth';
import { getLoginUrl } from '@/const';
import {
  Building2, Target, Package, Users, Flag, Image, Phone, Mail, MapPin, Globe,
  ArrowRight, ArrowLeft, CheckCircle, Loader2, Upload, X, Sparkles, Lock, Search,
  Link2, Plus, Trash2, Eye, EyeOff, ChevronDown, ChevronRight as ChevronRightIcon,
  AlertCircle, Check, FileText
} from 'lucide-react';

// ─── Session Persistence ──────────────────────────────────────────────────────
const SESSION_KEY = 'hawktech_wizard_v2';
function saveSession(state: any) { try { sessionStorage.setItem(SESSION_KEY, JSON.stringify(state)); } catch {} }
function loadSession(): any | null { try { const r = sessionStorage.getItem(SESSION_KEY); return r ? JSON.parse(r) : null; } catch { return null; } }
function clearSession() { try { sessionStorage.removeItem(SESSION_KEY); } catch {} }

// ─── Industry Categories ──────────────────────────────────────────────────────
const INDUSTRY_CATEGORIES: Record<string, string[]> = {
  'Auto & Transportation': [
    'Auto Dealership', 'Auto Detailing', 'Auto Repair / Mechanic', 'Car Rental',
    'Towing / Roadside Assistance', 'Trucking / Freight', 'Windshield Repair',
  ],
  'Beauty & Personal Care': [
    'Barbershop', 'Beauty / Salon', 'Hair Salon', 'Med Spa / Aesthetics',
    'Nail Salon', 'Permanent Makeup / Microblading', 'Tattoo Studio',
  ],
  'Construction & Trades': [
    'Concrete / Masonry', 'Electrical Contractor', 'Fencing', 'Flooring / Tile',
    'Garage Door', 'General Contractor', 'HVAC / Heating & Cooling', 'Landscaping / Lawn Care',
    'Painting / Drywall', 'Plumbing', 'Pool Service', 'Pressure Washing',
    'Roofing', 'Solar Energy', 'Tree Service',
  ],
  'E-Commerce & Retail': [
    'Clothing / Apparel', 'E-Commerce / Online Store', 'Furniture Store',
    'Gift Shop', 'Grocery / Specialty Food', 'Hardware / Home Improvement',
    'Jewelry Store', 'Pet Store', 'Sporting Goods',
  ],
  'Education & Childcare': [
    'Childcare / Daycare', 'Dance Studio', 'Music School',
    'Private Tutoring', 'Test Prep / Academic Coaching', 'Trade School / Vocational',
  ],
  'Events & Entertainment': [
    'Catering', 'DJ / Entertainment', 'Event Planning',
    'Photography / Videography', 'Venue / Event Space', 'Wedding Services',
  ],
  'Finance & Legal': [
    'Accounting / CPA', 'Attorney / Law Firm', 'Bookkeeping',
    'Financial Advisor / Wealth Management', 'Insurance Agent', 'Mortgage / Lending',
    'Notary / Legal Services', 'Tax Preparation',
  ],
  'Fitness & Wellness': [
    'CrossFit / Functional Fitness', 'Fitness Studio / Gym', 'Martial Arts',
    'Nutrition / Dietitian', 'Personal Training', 'Pilates / Yoga',
    'Sports Performance', 'Weight Loss Center',
  ],
  'Food & Beverage': [
    'Bakery / Pastry Shop', 'Bar / Nightclub', 'Brewery / Winery',
    'Cafe / Coffee Shop', 'Catering', 'Food Truck', 'Restaurant',
  ],
  'Health & Medical': [
    'Chiropractic', 'Dental / Orthodontics', 'Dermatology',
    'Eye Care / Optometry', 'Healthcare / Medical Practice', 'Mental Health / Therapy',
    'Physical Therapy / Rehab', 'Stem Cell / Regenerative Medicine', 'Urgent Care',
  ],
  'Home Services': [
    'Appliance Repair', 'Cleaning Service', 'Electrician',
    'Handyman', 'Home Inspection', 'Home Security / Alarm',
    'Interior Design', 'Junk Removal', 'Locksmith',
    'Moving Company', 'Pest Control', 'Plumber',
  ],
  'Non-Profit & Community': [
    'Animal Rescue / Shelter', 'Church / Religious Organization',
    'Community Organization', 'Foundation / Charity', 'Youth Sports / Recreation',
  ],
  'Professional Services': [
    'Business Consulting', 'Career Coaching', 'Executive Coaching',
    'HR / Staffing Agency', 'Life Coaching', 'Marketing Agency',
    'PR / Communications', 'Recruiting / Headhunting',
  ],
  'Real Estate': [
    'Commercial Real Estate', 'Home Builder / Developer',
    'Property Management', 'Real Estate Agent / Realtor',
    'Real Estate Investor', 'Vacation Rental / Airbnb',
  ],
  'Technology': [
    'App Development', 'Cybersecurity', 'IT Support / Managed Services',
    'Software / SaaS', 'Web Design / Development',
  ],
  'Other': ['Other (type it in)'],
};

// ─── Tone Options ─────────────────────────────────────────────────────────────
const TONES = [
  { value: 'professional', label: 'Professional', desc: 'Confident, results-focused, authoritative', icon: '💼' },
  { value: 'luxury', label: 'Luxury / Premium', desc: 'Elevated, exclusive, bespoke — for high-end clients', icon: '💎' },
  { value: 'budget', label: 'Value / Affordable', desc: 'Friendly, savings-focused, no-nonsense', icon: '💰' },
  { value: 'family', label: 'Family / Community', desc: 'Warm, trustworthy, neighborhood-focused', icon: '🏡' },
  { value: 'technical', label: 'Technical / Expert', desc: 'Precise, spec-driven, certification-focused', icon: '⚙️' },
];

// ─── Goals ────────────────────────────────────────────────────────────────────
const GOALS = [
  { value: 'leads', label: 'Capture more leads', icon: '🎯' },
  { value: 'sales', label: 'Drive online sales', icon: '💰' },
  { value: 'bookings', label: 'Book appointments', icon: '📅' },
  { value: 'info', label: 'Share information', icon: '📋' },
  { value: 'credibility', label: 'Build credibility', icon: '⭐' },
];

// ─── Types ────────────────────────────────────────────────────────────────────
interface WizardAnswers {
  businessName: string;
  industry: string;
  industryCustom: string;
  offer: string;
  targetCustomer: string;
  goal: string;
  logoUrl: string;
  logoFile: File | null;
  phone: string;
  leadsEmail: string;
  city: string;
  subdomain: string;
  businessTone: string;
  pasteContent: string;
}

interface ScrapedSource {
  url: string;
  title: string;
  text: string;
  images: string[];
  error?: string;
  hasContent: boolean;
  checked: boolean;
}

interface SearchResult {
  title: string;
  url: string;
  snippet: string;
  checked: boolean;
}

interface ApprovedImage {
  url: string;
  sourceUrl: string;
  checked: boolean;
}

const INITIAL: WizardAnswers = {
  businessName: '', industry: '', industryCustom: '', offer: '', targetCustomer: '',
  goal: '', logoUrl: '', logoFile: null, phone: '', leadsEmail: '', city: '',
  subdomain: '', businessTone: 'professional', pasteContent: '',
};

function toSubdomain(raw: string): string {
  return raw.toLowerCase().replace(/[^a-z0-9-]/g, '-').replace(/^-+|-+$/g, '').replace(/-{2,}/g, '-').slice(0, 32);
}

// ─── Wizard Phases ────────────────────────────────────────────────────────────
// Phase 0-9: Core questions (same as before)
// Phase 10: Research gate — do you want us to research your business?
// Phase 11: URL input — paste up to 10 URLs
// Phase 12: Document upload — upload a PDF or Word doc
// Phase 13: Auto-search — we search the web for your business
// Phase 14: Review sources — check/uncheck what to include
// Phase 15: Image picker — pick photos to use
// Phase 16: Paste box — add anything else
// Phase 17: Tone picker — confirm business vibe
// Phase 18: Build!

const TOTAL_CORE_STEPS = 10;

// ─── Main Component ───────────────────────────────────────────────────────────
export default function SiteBuilderWizard() {
  const [, setLocation] = useLocation();
  const { isAuthenticated } = useAuth();

  // Core wizard state
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<WizardAnswers>(INITIAL);
  const [logoPreview, setLogoPreview] = useState<string | null>(null);
  const [subdomainError, setSubdomainError] = useState('');
  const [logoUploading, setLogoUploading] = useState(false);
  const [createdSiteId, setCreatedSiteId] = useState<number | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Industry picker state
  const [expandedCategory, setExpandedCategory] = useState<string | null>(null);
  const [industrySearch, setIndustrySearch] = useState('');

  // Research flow state
  const [wantsResearch, setWantsResearch] = useState<boolean | null>(null);
  const [userUrls, setUserUrls] = useState<string[]>(['', '', '']);
  const [scrapedSources, setScrapedSources] = useState<ScrapedSource[]>([]);
  const [searchResults, setSearchResults] = useState<SearchResult[]>([]);
  const [approvedImages, setApprovedImages] = useState<ApprovedImage[]>([]);
  const [isScanning, setIsScanning] = useState(false);
  const [isSearching, setIsSearching] = useState(false);
  const [scanDone, setScanDone] = useState(false);
  const [searchDone, setSearchDone] = useState(false);

  // Document upload state
  const [docFile, setDocFile] = useState<File | null>(null);
  const [docParsing, setDocParsing] = useState(false);
  const [docParsed, setDocParsed] = useState(false);
  const [docText, setDocText] = useState('');
  const [docImages, setDocImages] = useState<string[]>([]);
  const [docError, setDocError] = useState('');
  const docInputRef = useRef<HTMLInputElement>(null);

  // tRPC hooks
  const checkSubdomain = trpc.builder.checkSubdomain.useQuery(
    { subdomain: answers.subdomain },
    { enabled: answers.subdomain.length >= 3, staleTime: 5000 }
  );
  const uploadLogo = trpc.builder.uploadLogo.useMutation();
  const scrapeUrlsMut = trpc.builder.scrapeUrlsWithImages.useMutation();
  const researchMut = trpc.builder.researchBusiness.useMutation();
  const parseDocMut = trpc.builder.parseDocument.useMutation();
  const createSite = trpc.builder.createSite.useMutation();

  // Restore session
  useEffect(() => {
    const saved = loadSession();
    if (saved?.answers) setAnswers(saved.answers);
    if (saved?.step) setStep(saved.step);
  }, []);

  // Save session on change
  useEffect(() => {
    saveSession({ answers, step });
  }, [answers, step]);

  const set = useCallback(<K extends keyof WizardAnswers>(key: K, val: WizardAnswers[K]) => {
    setAnswers(a => ({ ...a, [key]: val }));
  }, []);

  // ─── File upload ─────────────────────────────────────────────────────────────
  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      const result = ev.target?.result as string;
      setLogoPreview(result);
      setAnswers(a => ({ ...a, logoFile: file }));
    };
    reader.readAsDataURL(file);
  };

  // ─── Navigation ───────────────────────────────────────────────────────────────
  const canAdvanceCore = (): boolean => {
    const STEP_KEYS = [
      'businessName', 'industry', 'offer', 'targetCustomer', 'goal',
      'logo', 'phone', 'leadsEmail', 'city', 'subdomain',
    ];
    const key = STEP_KEYS[step];
    if (key === 'businessName') return answers.businessName.trim().length >= 2;
    if (key === 'industry') return answers.industry.length > 0;
    if (key === 'offer') return answers.offer.trim().length >= 10;
    if (key === 'targetCustomer') return answers.targetCustomer.trim().length >= 5;
    if (key === 'goal') return answers.goal.length > 0;
    if (key === 'logo') return true; // optional
    if (key === 'phone') return answers.phone.trim().length >= 7;
    if (key === 'leadsEmail') return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(answers.leadsEmail);
    if (key === 'city') return answers.city.trim().length >= 2;
    if (key === 'subdomain') {
      return answers.subdomain.length >= 3 && checkSubdomain.data?.available === true;
    }
    return false;
  };

  const handleNext = async () => {
    if (step < TOTAL_CORE_STEPS - 1) {
      setStep(s => s + 1);
      return;
    }

    // After core steps: go to research gate
    if (step === TOTAL_CORE_STEPS - 1) {
      // Upload logo if file selected
      if (answers.logoFile) {
        setLogoUploading(true);
        try {
          const reader = new FileReader();
          const base64 = await new Promise<string>((resolve, reject) => {
            reader.onload = e => resolve((e.target?.result as string).split(',')[1]);
            reader.onerror = reject;
            reader.readAsDataURL(answers.logoFile!);
          });
          const result = await uploadLogo.mutateAsync({
            base64,
            mimeType: answers.logoFile.type,
            fileName: answers.logoFile.name,
          });
          set('logoUrl', result.url);
        } catch {}
        setLogoUploading(false);
      }
      setStep(TOTAL_CORE_STEPS); // Research gate
      return;
    }

    // Research gate
    if (step === TOTAL_CORE_STEPS) {
      if (wantsResearch === false) {
        // Skip to tone picker
        setStep(17);
      } else {
        setStep(TOTAL_CORE_STEPS + 1); // URL input
      }
      return;
    }

    // URL input step
    if (step === TOTAL_CORE_STEPS + 1) {
      const validUrls = userUrls.filter(u => u.trim().length > 0 && u.startsWith('http'));
      if (validUrls.length > 0) {
        // Scrape the URLs
        setIsScanning(true);
        try {
          const results = await scrapeUrlsMut.mutateAsync({ urls: validUrls });
          const sources: ScrapedSource[] = results.map(r => ({
            ...r,
            checked: r.hasContent,
          }));
          setScrapedSources(sources);

          // Collect all images
          const imgs: ApprovedImage[] = [];
          for (const r of results) {
            for (const img of r.images) {
              imgs.push({ url: img, sourceUrl: r.url, checked: false });
            }
          }
          setApprovedImages(imgs);
        } catch {}
        setIsScanning(false);
        setScanDone(true);
      }
      setStep(TOTAL_CORE_STEPS + 2); // Document upload
      return;
    }

    // Document upload step
    if (step === TOTAL_CORE_STEPS + 2) {
      setStep(TOTAL_CORE_STEPS + 3); // Auto-search
      return;
    }

    // Auto-search step
    if (step === TOTAL_CORE_STEPS + 3) {
      setStep(TOTAL_CORE_STEPS + 4); // Review sources
      return;
    }

    // Review sources
    if (step === TOTAL_CORE_STEPS + 4) {
      setStep(TOTAL_CORE_STEPS + 5); // Image picker
      return;
    }

    // Image picker
    if (step === TOTAL_CORE_STEPS + 5) {
      setStep(TOTAL_CORE_STEPS + 6); // Paste box
      return;
    }

    // Paste box
    if (step === TOTAL_CORE_STEPS + 6) {
      setStep(17); // Tone picker
      return;
    }

    // Tone picker (step 17)
    if (step === 17) {
      await handleBuild();
      return;
    }
  };

  const handleBack = () => {
    if (step === 0) return;
    if (step === TOTAL_CORE_STEPS) { setStep(TOTAL_CORE_STEPS - 1); return; }
    if (step === TOTAL_CORE_STEPS + 1) { setStep(TOTAL_CORE_STEPS); return; }
    if (step === TOTAL_CORE_STEPS + 2) { setStep(TOTAL_CORE_STEPS + 1); return; }
    if (step === TOTAL_CORE_STEPS + 3) { setStep(TOTAL_CORE_STEPS + 2); return; }
    if (step === TOTAL_CORE_STEPS + 4) { setStep(TOTAL_CORE_STEPS + 3); return; }
    if (step === TOTAL_CORE_STEPS + 5) { setStep(TOTAL_CORE_STEPS + 4); return; }
    if (step === TOTAL_CORE_STEPS + 6) { setStep(TOTAL_CORE_STEPS + 5); return; }
    if (step === 17) {
      if (wantsResearch === false) setStep(TOTAL_CORE_STEPS);
      else setStep(TOTAL_CORE_STEPS + 6);
      return;
    }
    setStep(s => s - 1);
  };

  // ─── Auto-search trigger ──────────────────────────────────────────────────────
  const handleAutoSearch = async () => {
    if (isSearching || searchDone) return;
    setIsSearching(true);
    try {
      const result = await researchMut.mutateAsync({
        businessName: answers.businessName,
        city: answers.city,
        industry: answers.industry,
      });
      setSearchResults(result.results.map(r => ({ ...r, checked: false })));
    } catch {}
    setIsSearching(false);
    setSearchDone(true);
  };

  // ─── Build ────────────────────────────────────────────────────────────────────
  const handleBuild = async () => {
    if (!isAuthenticated) {
      window.location.href = getLoginUrl();
      return;
    }

    // Compile scraped content
    const checkedSources = scrapedSources.filter(s => s.checked);
    const checkedSearchResults = searchResults.filter(r => r.checked);
    const checkedImages = approvedImages.filter(i => i.checked).map(i => i.url);

    let scrapedContent = '';
    if (checkedSources.length > 0) {
      scrapedContent += checkedSources.map(s => `[Source: ${s.url}]\n${s.text}`).join('\n\n---\n\n');
    }
    if (checkedSearchResults.length > 0) {
      scrapedContent += '\n\n[Search Results]\n' + checkedSearchResults.map(r => `${r.title}: ${r.snippet}`).join('\n');
    }
    if (docText.trim()) {
      scrapedContent += '\n\n[Extracted from Uploaded Document]\n' + docText;
    }
    if (answers.pasteContent.trim()) {
      scrapedContent += '\n\n[Additional Business Info Provided by Owner]\n' + answers.pasteContent;
    }

    // Merge document images into approved images
    const allApprovedImages = [
      ...checkedImages,
      ...docImages,
    ];

    const industry = answers.industry === 'Other (type it in)' && answers.industryCustom
      ? answers.industryCustom
      : answers.industry;

    const sourceUrls = userUrls.filter(u => u.trim().length > 0 && u.startsWith('http'));

    try {
      const result = await createSite.mutateAsync({
        businessName: answers.businessName,
        industry,
        offer: answers.offer,
        targetCustomer: answers.targetCustomer,
        goal: answers.goal,
        logoUrl: answers.logoUrl || undefined,
        phone: answers.phone,
        leadsEmail: answers.leadsEmail,
        city: answers.city,
        subdomain: answers.subdomain,
        sourceUrls: sourceUrls.length > 0 ? sourceUrls : undefined,
        scrapedContent: scrapedContent.slice(0, 24000) || undefined,
        approvedImages: allApprovedImages.length > 0 ? allApprovedImages : undefined,
        businessTone: answers.businessTone,
      });
      clearSession();
      setCreatedSiteId(result.siteId);
      setLocation(`/my-sites`);
    } catch (err: any) {
      alert(err?.message ?? 'Something went wrong. Please try again.');
    }
  };

  // ─── Progress ─────────────────────────────────────────────────────────────────
  const totalSteps = wantsResearch === false ? 17 : 17;
  const progressPct = Math.min(100, Math.round((step / 16) * 100));

  // ─── Industry picker helpers ──────────────────────────────────────────────────
  const filteredCategories = industrySearch.trim().length > 0
    ? Object.entries(INDUSTRY_CATEGORIES).reduce((acc, [cat, items]) => {
        const filtered = items.filter(i => i.toLowerCase().includes(industrySearch.toLowerCase()));
        if (filtered.length > 0) acc[cat] = filtered;
        return acc;
      }, {} as Record<string, string[]>)
    : INDUSTRY_CATEGORIES;

  // ─── Step labels ──────────────────────────────────────────────────────────────
  const STEP_META = [
    { label: 'Business Name', icon: Building2, q: "What's your business name?", hint: "Enter the exact name you want on your website" },
    { label: 'Industry', icon: Target, q: "What industry are you in?", hint: "Pick the one that best describes your business" },
    { label: 'Your Offer', icon: Package, q: "What do you sell or offer?", hint: "Describe your main product or service in 1-3 sentences" },
    { label: 'Ideal Customer', icon: Users, q: "Who is your ideal customer?", hint: "Describe the person most likely to buy from you" },
    { label: 'Website Goal', icon: Flag, q: "What's your #1 goal for this website?", hint: "This shapes the entire design and copy" },
    { label: 'Logo / Photo', icon: Image, q: "Upload your logo or a photo", hint: "Optional — you can skip this and add it later" },
    { label: 'Phone Number', icon: Phone, q: "What's your business phone number?", hint: "This will be prominently displayed on your site" },
    { label: 'Lead Email', icon: Mail, q: "Where should we send your leads?", hint: "Every form submission goes straight to this email" },
    { label: 'City / Area', icon: MapPin, q: "What city or area do you serve?", hint: "Used for local SEO and your site's location section" },
    { label: 'Web Address', icon: Globe, q: "Pick your website address", hint: "Your site will be live at yourname.hawktech.agency" },
  ];

  const currentMeta = step < TOTAL_CORE_STEPS ? STEP_META[step] : null;

  // ─── Render ───────────────────────────────────────────────────────────────────
  return (
    <div style={{ background: '#06080f', minHeight: '100vh', paddingTop: '68px' }}>
      <div style={{ maxWidth: '760px', margin: '0 auto', padding: '48px 24px 80px' }}>

        {/* Progress bar */}
        <div style={{ marginBottom: '32px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
            <span style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '13px', color: 'rgba(255,255,255,0.4)', fontWeight: 600 }}>
              {step < TOTAL_CORE_STEPS ? `Step ${step + 1} of ${TOTAL_CORE_STEPS}` : 'Research & Personalization'}
            </span>
            <span style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '13px', color: '#F97316', fontWeight: 700 }}>{progressPct}%</span>
          </div>
          <div style={{ height: '4px', background: 'rgba(255,255,255,0.08)', borderRadius: '4px', overflow: 'hidden' }}>
            <div style={{ height: '100%', width: `${progressPct}%`, background: 'linear-gradient(90deg, #F97316, #fb923c)', borderRadius: '4px', transition: 'width 0.4s ease' }} />
          </div>
        </div>

        {/* ── CORE STEPS 0-9 ─────────────────────────────────────────────────── */}
        {step < TOTAL_CORE_STEPS && currentMeta && (
          <div>
            <div style={{ marginBottom: '32px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
                <div style={{ width: '44px', height: '44px', borderRadius: '12px', background: 'rgba(249,115,22,0.12)', border: '1px solid rgba(249,115,22,0.25)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <currentMeta.icon size={20} color="#F97316" />
                </div>
                <div>
                  <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '12px', fontWeight: 700, color: '#F97316', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '2px' }}>{currentMeta.label}</div>
                  <h2 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '24px', fontWeight: 800, color: 'white', margin: 0 }}>{currentMeta.q}</h2>
                </div>
              </div>
              <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '15px', color: 'rgba(255,255,255,0.5)', margin: 0 }}>{currentMeta.hint}</p>
            </div>

            {/* Business Name */}
            {step === 0 && (
              <input
                type="text"
                value={answers.businessName}
                onChange={e => set('businessName', e.target.value)}
                placeholder="e.g. Smith Realty Group"
                style={inputStyle}
                autoFocus
                onKeyDown={e => { if (e.key === 'Enter' && canAdvanceCore()) handleNext(); }}
              />
            )}

            {/* Industry */}
            {step === 1 && (
              <div>
                <input
                  type="text"
                  value={industrySearch}
                  onChange={e => setIndustrySearch(e.target.value)}
                  placeholder="Search industries..."
                  style={{ ...inputStyle, marginBottom: '16px' }}
                />
                <div style={{ maxHeight: '400px', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '4px' }}>
                  {Object.entries(filteredCategories).map(([cat, items]) => (
                    <div key={cat}>
                      <button
                        onClick={() => setExpandedCategory(expandedCategory === cat ? null : cat)}
                        style={{
                          width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                          padding: '10px 14px', borderRadius: '10px', border: 'none', cursor: 'pointer',
                          background: 'rgba(255,255,255,0.04)', color: 'rgba(255,255,255,0.7)',
                          fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: '13px',
                          textAlign: 'left',
                        }}
                      >
                        <span>{cat}</span>
                        {expandedCategory === cat || industrySearch ? <ChevronDown size={14} /> : <ChevronRightIcon size={14} />}
                      </button>
                      {(expandedCategory === cat || industrySearch.trim().length > 0) && (
                        <div style={{ paddingLeft: '12px', paddingTop: '4px', display: 'flex', flexDirection: 'column', gap: '3px' }}>
                          {items.map(industry => (
                            <button
                              key={industry}
                              onClick={() => {
                                set('industry', industry);
                                if (industry !== 'Other (type it in)') set('industryCustom', '');
                              }}
                              style={{
                                width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                                padding: '9px 14px', borderRadius: '8px', border: answers.industry === industry ? '1px solid rgba(249,115,22,0.4)' : '1px solid transparent',
                                cursor: 'pointer', textAlign: 'left',
                                background: answers.industry === industry ? 'rgba(249,115,22,0.1)' : 'rgba(255,255,255,0.02)',
                                color: answers.industry === industry ? '#F97316' : 'rgba(255,255,255,0.65)',
                                fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: answers.industry === industry ? 700 : 500, fontSize: '14px',
                              }}
                            >
                              {industry}
                              {answers.industry === industry && <CheckCircle size={14} color="#F97316" />}
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
                {answers.industry === 'Other (type it in)' && (
                  <input
                    type="text"
                    value={answers.industryCustom}
                    onChange={e => set('industryCustom', e.target.value)}
                    placeholder="Type your industry..."
                    style={{ ...inputStyle, marginTop: '12px' }}
                    autoFocus
                  />
                )}
              </div>
            )}

            {/* Offer */}
            {step === 2 && (
              <textarea
                value={answers.offer}
                onChange={e => set('offer', e.target.value)}
                placeholder="e.g. We help homeowners sell their home fast and for top dollar using AI-powered marketing and professional photography."
                rows={4}
                style={{ ...inputStyle, resize: 'vertical', minHeight: '100px' }}
                autoFocus
              />
            )}

            {/* Target Customer */}
            {step === 3 && (
              <textarea
                value={answers.targetCustomer}
                onChange={e => set('targetCustomer', e.target.value)}
                placeholder="e.g. Homeowners in Sacramento aged 35-65 who want to sell within 90 days"
                rows={3}
                style={{ ...inputStyle, resize: 'vertical', minHeight: '80px' }}
                autoFocus
              />
            )}

            {/* Goal */}
            {step === 4 && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                {GOALS.map(g => (
                  <button
                    key={g.value}
                    onClick={() => set('goal', g.value)}
                    style={{
                      display: 'flex', alignItems: 'center', gap: '14px', padding: '16px 20px',
                      borderRadius: '12px', border: answers.goal === g.value ? '1px solid rgba(249,115,22,0.5)' : '1px solid rgba(255,255,255,0.08)',
                      background: answers.goal === g.value ? 'rgba(249,115,22,0.08)' : 'rgba(255,255,255,0.02)',
                      cursor: 'pointer', textAlign: 'left',
                    }}
                  >
                    <span style={{ fontSize: '22px' }}>{g.icon}</span>
                    <span style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '15px', fontWeight: 600, color: answers.goal === g.value ? '#F97316' : 'white' }}>{g.label}</span>
                    {answers.goal === g.value && <CheckCircle size={16} color="#F97316" style={{ marginLeft: 'auto' }} />}
                  </button>
                ))}
              </div>
            )}

            {/* Logo */}
            {step === 5 && (
              <div>
                <div
                  onClick={() => fileInputRef.current?.click()}
                  style={{ border: '2px dashed rgba(255,255,255,0.15)', borderRadius: '16px', padding: '40px', textAlign: 'center', cursor: 'pointer', background: 'rgba(255,255,255,0.02)' }}
                >
                  {logoPreview ? (
                    <div style={{ position: 'relative', display: 'inline-block' }}>
                      <img src={logoPreview} alt="Logo preview" style={{ maxHeight: '100px', maxWidth: '200px', borderRadius: '8px' }} />
                      <button
                        onClick={e => { e.stopPropagation(); setLogoPreview(null); setAnswers(a => ({ ...a, logoFile: null })); }}
                        style={{ position: 'absolute', top: '-8px', right: '-8px', background: '#ef4444', border: 'none', borderRadius: '50%', width: '22px', height: '22px', cursor: 'pointer', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                      >
                        <X size={12} />
                      </button>
                    </div>
                  ) : (
                    <>
                      <Upload size={32} color="rgba(255,255,255,0.3)" style={{ margin: '0 auto 12px' }} />
                      <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 600, fontSize: '15px', color: 'rgba(255,255,255,0.6)', marginBottom: '4px' }}>Click to upload logo or photo</div>
                      <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '12px', color: 'rgba(255,255,255,0.3)' }}>PNG, JPG, SVG up to 5MB</div>
                    </>
                  )}
                </div>
                <input ref={fileInputRef} type="file" accept="image/*" style={{ display: 'none' }} onChange={handleFileChange} />
                <div style={{ margin: '16px 0', textAlign: 'center' }}>
                  <span style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '13px', color: 'rgba(255,255,255,0.3)' }}>— or paste an image URL —</span>
                </div>
                <input type="url" value={answers.logoUrl} onChange={e => set('logoUrl', e.target.value)} placeholder="https://example.com/logo.png" style={inputStyle} />
                <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '12px', color: 'rgba(255,255,255,0.3)', marginTop: '12px', textAlign: 'center' }}>You can skip this — your site will still look great.</p>
              </div>
            )}

            {/* Phone */}
            {step === 6 && (
              <input type="tel" value={answers.phone} onChange={e => set('phone', e.target.value)} placeholder="e.g. 801-624-8688" style={inputStyle} autoFocus onKeyDown={e => { if (e.key === 'Enter' && canAdvanceCore()) handleNext(); }} />
            )}

            {/* Email */}
            {step === 7 && (
              <input type="email" value={answers.leadsEmail} onChange={e => set('leadsEmail', e.target.value)} placeholder="e.g. you@yourbusiness.com" style={inputStyle} autoFocus onKeyDown={e => { if (e.key === 'Enter' && canAdvanceCore()) handleNext(); }} />
            )}

            {/* City */}
            {step === 8 && (
              <input type="text" value={answers.city} onChange={e => set('city', e.target.value)} placeholder="e.g. Sacramento, CA" style={inputStyle} autoFocus onKeyDown={e => { if (e.key === 'Enter' && canAdvanceCore()) handleNext(); }} />
            )}

            {/* Subdomain */}
            {step === 9 && (
              <div>
                <div style={{ position: 'relative' }}>
                  <input
                    type="text"
                    value={answers.subdomain}
                    onChange={e => { const clean = toSubdomain(e.target.value); set('subdomain', clean); setSubdomainError(''); }}
                    placeholder="yourname"
                    maxLength={32}
                    style={{ ...inputStyle, paddingRight: '200px' }}
                    autoFocus
                  />
                  <div style={{ position: 'absolute', right: '14px', top: '50%', transform: 'translateY(-50%)', fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '13px', color: 'rgba(255,255,255,0.4)', fontWeight: 500 }}>
                    .hawktech.agency
                  </div>
                </div>
                {answers.subdomain.length >= 3 && (
                  <div style={{ marginTop: '10px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                    {checkSubdomain.isLoading ? (
                      <><Loader2 size={14} color="#F97316" style={{ animation: 'spin 1s linear infinite' }} /><span style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '13px', color: 'rgba(255,255,255,0.4)' }}>Checking availability...</span></>
                    ) : checkSubdomain.data?.available ? (
                      <><CheckCircle size={14} color="#22C55E" /><span style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '13px', color: '#22C55E' }}>Available! Your site will be at <strong>{answers.subdomain}.hawktech.agency</strong></span></>
                    ) : (
                      <><X size={14} color="#ef4444" /><span style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '13px', color: '#ef4444' }}>That subdomain is taken. Try another.</span></>
                    )}
                  </div>
                )}
                {subdomainError && <p style={{ color: '#ef4444', fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '13px', marginTop: '8px' }}>{subdomainError}</p>}
              </div>
            )}

            {/* Navigation */}
            <div style={{ display: 'flex', gap: '12px', justifyContent: 'space-between', alignItems: 'center', marginTop: '32px' }}>
              <button onClick={handleBack} disabled={step === 0} style={{ ...navBtnStyle, opacity: step === 0 ? 0.4 : 1 }}>
                <ArrowLeft size={15} /> Back
              </button>
              <button
                onClick={handleNext}
                disabled={!canAdvanceCore() || logoUploading}
                style={{ ...primaryBtnStyle, flex: 1, maxWidth: '320px', opacity: canAdvanceCore() ? 1 : 0.4 }}
              >
                {logoUploading ? <><Loader2 size={16} style={{ animation: 'spin 1s linear infinite' }} /> Uploading...</> : step === TOTAL_CORE_STEPS - 1 ? <>Continue <ArrowRight size={15} /></> : <>Next <ArrowRight size={15} /></>}
              </button>
            </div>

            {/* Login notice on last core step */}
            {step === TOTAL_CORE_STEPS - 1 && !isAuthenticated && (
              <div style={{ marginTop: '16px', padding: '14px 20px', borderRadius: '12px', background: 'rgba(59,130,246,0.08)', border: '1px solid rgba(59,130,246,0.2)', display: 'flex', alignItems: 'center', gap: '10px' }}>
                <Lock size={16} color="#3B82F6" />
                <span style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '13px', color: 'rgba(255,255,255,0.6)' }}>You'll be asked to sign in (free) to save your site and receive leads.</span>
              </div>
            )}
          </div>
        )}

        {/* ── STEP 10: RESEARCH GATE ──────────────────────────────────────────── */}
        {step === TOTAL_CORE_STEPS && (
          <div>
            <div style={{ textAlign: 'center', marginBottom: '40px' }}>
              <div style={{ fontSize: '48px', marginBottom: '16px' }}>🔍</div>
              <h2 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '28px', fontWeight: 800, color: 'white', marginBottom: '12px' }}>
                Want us to research <span style={{ color: '#F97316' }}>{answers.businessName}</span>?
              </h2>
              <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '16px', color: 'rgba(255,255,255,0.55)', lineHeight: 1.7, maxWidth: '520px', margin: '0 auto' }}>
                We can scan your existing web presence — Facebook, LinkedIn, Instagram, news articles, your old website — and use that real content to build a much more personalized, authentic site. This is about your <strong style={{ color: 'white' }}>business</strong>, not personal info.
              </p>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '32px' }}>
              <button
                onClick={() => setWantsResearch(true)}
                style={{
                  padding: '20px 24px', borderRadius: '16px', border: wantsResearch === true ? '2px solid #F97316' : '1px solid rgba(255,255,255,0.1)',
                  background: wantsResearch === true ? 'rgba(249,115,22,0.1)' : 'rgba(255,255,255,0.02)', cursor: 'pointer',
                  display: 'flex', alignItems: 'center', gap: '16px', textAlign: 'left',
                }}
              >
                <span style={{ fontSize: '28px' }}>🚀</span>
                <div>
                  <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: '16px', color: wantsResearch === true ? '#F97316' : 'white', marginBottom: '4px' }}>Yes — research my business</div>
                  <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '13px', color: 'rgba(255,255,255,0.5)' }}>Takes about 1 minute. Produces a much more personalized site with real content.</div>
                </div>
                {wantsResearch === true && <CheckCircle size={20} color="#F97316" style={{ marginLeft: 'auto', flexShrink: 0 }} />}
              </button>

              <button
                onClick={() => setWantsResearch(false)}
                style={{
                  padding: '20px 24px', borderRadius: '16px', border: wantsResearch === false ? '2px solid rgba(255,255,255,0.3)' : '1px solid rgba(255,255,255,0.1)',
                  background: wantsResearch === false ? 'rgba(255,255,255,0.04)' : 'rgba(255,255,255,0.02)', cursor: 'pointer',
                  display: 'flex', alignItems: 'center', gap: '16px', textAlign: 'left',
                }}
              >
                <span style={{ fontSize: '28px' }}>⚡</span>
                <div>
                  <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: '16px', color: 'white', marginBottom: '4px' }}>No — just build it now</div>
                  <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '13px', color: 'rgba(255,255,255,0.5)' }}>Skip research and go straight to building. You can always edit your site later.</div>
                </div>
                {wantsResearch === false && <CheckCircle size={20} color="rgba(255,255,255,0.5)" style={{ marginLeft: 'auto', flexShrink: 0 }} />}
              </button>
            </div>

            <div style={{ display: 'flex', gap: '12px' }}>
              <button onClick={handleBack} style={navBtnStyle}><ArrowLeft size={15} /> Back</button>
              <button onClick={handleNext} disabled={wantsResearch === null} style={{ ...primaryBtnStyle, flex: 1, opacity: wantsResearch === null ? 0.4 : 1 }}>
                Continue <ArrowRight size={15} />
              </button>
            </div>
          </div>
        )}

        {/* ── STEP 11: URL INPUT ──────────────────────────────────────────────── */}
        {step === TOTAL_CORE_STEPS + 1 && (
          <div>
            <div style={{ marginBottom: '32px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
                <div style={{ width: '44px', height: '44px', borderRadius: '12px', background: 'rgba(249,115,22,0.12)', border: '1px solid rgba(249,115,22,0.25)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Link2 size={20} color="#F97316" />
                </div>
                <div>
                  <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '12px', fontWeight: 700, color: '#F97316', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '2px' }}>Share Your Online Presence</div>
                  <h2 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '24px', fontWeight: 800, color: 'white', margin: 0 }}>Paste URLs we should scan</h2>
                </div>
              </div>
              <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '15px', color: 'rgba(255,255,255,0.5)', margin: 0 }}>
                Facebook page, LinkedIn, Instagram, your old website, news articles, Google Business — anything that has info about your business. Up to 10 URLs.
              </p>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '16px' }}>
              {userUrls.map((url, i) => (
                <div key={i} style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                  <div style={{ width: '28px', height: '28px', borderRadius: '8px', background: 'rgba(249,115,22,0.1)', border: '1px solid rgba(249,115,22,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                    <span style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '12px', fontWeight: 700, color: '#F97316' }}>{i + 1}</span>
                  </div>
                  <input
                    type="url"
                    value={url}
                    onChange={e => {
                      const newUrls = [...userUrls];
                      newUrls[i] = e.target.value;
                      setUserUrls(newUrls);
                    }}
                    placeholder={
                      i === 0 ? 'https://www.facebook.com/yourbusiness' :
                      i === 1 ? 'https://www.linkedin.com/company/yourbusiness' :
                      i === 2 ? 'https://www.instagram.com/yourbusiness' :
                      'https://...'
                    }
                    style={{ ...inputStyle, flex: 1 }}
                  />
                  {userUrls.length > 1 && (
                    <button
                      onClick={() => setUserUrls(urls => urls.filter((_, j) => j !== i))}
                      style={{ width: '36px', height: '36px', borderRadius: '8px', background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.2)', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}
                    >
                      <Trash2 size={14} color="#ef4444" />
                    </button>
                  )}
                </div>
              ))}
            </div>

            {userUrls.length < 10 && (
              <button
                onClick={() => setUserUrls(urls => [...urls, ''])}
                style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '10px 16px', borderRadius: '10px', background: 'rgba(255,255,255,0.04)', border: '1px dashed rgba(255,255,255,0.15)', cursor: 'pointer', color: 'rgba(255,255,255,0.5)', fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '14px', fontWeight: 600, marginBottom: '24px' }}
              >
                <Plus size={15} /> Add another URL
              </button>
            )}

            <div style={{ display: 'flex', gap: '12px' }}>
              <button onClick={handleBack} style={navBtnStyle}><ArrowLeft size={15} /> Back</button>
              <button onClick={handleNext} style={{ ...primaryBtnStyle, flex: 1 }}>
                {isScanning ? <><Loader2 size={16} style={{ animation: 'spin 1s linear infinite' }} /> Scanning URLs...</> : <>Scan & Continue <ArrowRight size={15} /></>}
              </button>
            </div>

            <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '13px', color: 'rgba(255,255,255,0.3)', textAlign: 'center', marginTop: '16px' }}>
              No URLs? That's fine — click Continue and we'll search the web for your business automatically.
            </p>
          </div>
        )}

        {/* ── STEP 12: DOCUMENT UPLOAD ─────────────────────────────────────── */}
        {step === TOTAL_CORE_STEPS + 2 && (
          <div>
            <div style={{ marginBottom: '32px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
                <div style={{ width: '44px', height: '44px', borderRadius: '12px', background: 'rgba(168,85,247,0.12)', border: '1px solid rgba(168,85,247,0.25)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <FileText size={20} color="#A855F7" />
                </div>
                <div>
                  <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '12px', fontWeight: 700, color: '#A855F7', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '2px' }}>Upload a Document</div>
                  <h2 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '24px', fontWeight: 800, color: 'white', margin: 0 }}>Share a brochure, menu, or bio</h2>
                </div>
              </div>
              <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '15px', color: 'rgba(255,255,255,0.5)', margin: 0 }}>
                Upload a PDF or Word document — a company brochure, service menu, bio, press kit, anything. We'll extract the text and images to use in your site.
              </p>
            </div>

            {/* Drop zone */}
            <div
              onClick={() => docInputRef.current?.click()}
              onDragOver={e => e.preventDefault()}
              onDrop={async e => {
                e.preventDefault();
                const file = e.dataTransfer.files?.[0];
                if (file) {
                  if (file.size > 10 * 1024 * 1024) {
                    setDocError('File is too large. Maximum size is 10 MB.');
                    return;
                  }
                  setDocFile(file);
                  setDocParsed(false);
                  setDocText('');
                  setDocImages([]);
                  setDocError('');
                }
              }}
              style={{
                border: docFile ? '2px solid rgba(168,85,247,0.5)' : '2px dashed rgba(255,255,255,0.15)',
                borderRadius: '16px',
                padding: '40px 24px',
                textAlign: 'center',
                cursor: 'pointer',
                background: docFile ? 'rgba(168,85,247,0.06)' : 'rgba(255,255,255,0.02)',
                transition: 'all 0.2s ease',
                marginBottom: '16px',
              }}
            >
              <input
                ref={docInputRef}
                type="file"
                accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                style={{ display: 'none' }}
                onChange={e => {
                  const file = e.target.files?.[0];
                  if (file) {
                    if (file.size > 10 * 1024 * 1024) {
                      setDocError('File is too large. Maximum size is 10 MB.');
                      return;
                    }
                    setDocFile(file);
                    setDocParsed(false);
                    setDocText('');
                    setDocImages([]);
                    setDocError('');
                  }
                }}
              />
              {docFile ? (
                <div>
                  <FileText size={32} color="#A855F7" style={{ margin: '0 auto 12px' }} />
                  <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: '16px', color: 'white', marginBottom: '4px' }}>{docFile.name}</div>
                  <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '13px', color: 'rgba(255,255,255,0.4)' }}>{(docFile.size / 1024 / 1024).toFixed(2)} MB · Click to change</div>
                </div>
              ) : (
                <div>
                  <Upload size={32} color="rgba(255,255,255,0.25)" style={{ margin: '0 auto 12px' }} />
                  <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 600, fontSize: '16px', color: 'rgba(255,255,255,0.5)', marginBottom: '4px' }}>Drop your file here or click to browse</div>
                  <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '13px', color: 'rgba(255,255,255,0.3)' }}>PDF or Word document · Max 10MB</div>
                </div>
              )}
            </div>

            {/* Extract button */}
            {docFile && !docParsed && (
              <button
                onClick={async () => {
                  if (!docFile || docParsing) return;
                  setDocParsing(true);
                  setDocError('');
                  try {
                    const reader = new FileReader();
                    const base64 = await new Promise<string>((resolve, reject) => {
                      reader.onload = e => resolve((e.target?.result as string).split(',')[1]);
                      reader.onerror = reject;
                      reader.readAsDataURL(docFile);
                    });
                    const mimeType = (docFile.type && ['application/pdf','application/msword','application/vnd.openxmlformats-officedocument.wordprocessingml.document'].includes(docFile.type)
                      ? docFile.type
                      : docFile.name.endsWith('.pdf') ? 'application/pdf' : 'application/vnd.openxmlformats-officedocument.wordprocessingml.document') as 'application/pdf' | 'application/msword' | 'application/vnd.openxmlformats-officedocument.wordprocessingml.document';
                    const result = await parseDocMut.mutateAsync({
                      base64,
                      mimeType,
                      fileName: docFile.name,
                    });
                    setDocText(result.text);
                    setDocImages(result.imageUrls);
                    setDocParsed(true);
                  } catch (err: unknown) {
                    setDocError(err instanceof Error ? err.message : 'Failed to parse document. Please try a different file.');
                  }
                  setDocParsing(false);
                }}
                style={{ ...primaryBtnStyle, width: '100%', marginBottom: '16px', background: 'linear-gradient(135deg, #A855F7, #7C3AED)' }}
              >
                {docParsing ? <><Loader2 size={16} style={{ animation: 'spin 1s linear infinite' }} /> Extracting content...</> : <><FileText size={16} /> Extract Text & Images</>}
              </button>
            )}

            {/* Parsed results */}
            {docParsed && (
              <div style={{ padding: '16px', borderRadius: '12px', background: 'rgba(34,197,94,0.06)', border: '1px solid rgba(34,197,94,0.2)', marginBottom: '16px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px' }}>
                  <CheckCircle size={16} color="#22C55E" />
                  <span style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: '14px', color: '#22C55E' }}>Document parsed successfully!</span>
                </div>
                <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '13px', color: 'rgba(255,255,255,0.5)', marginBottom: '12px' }}>
                  Extracted {docText.length.toLocaleString()} characters of text{docImages.length > 0 ? ` and ${docImages.length} image${docImages.length > 1 ? 's' : ''}` : ''}.
                </div>

                {/* Editable text preview */}
                <div style={{ marginBottom: docImages.length > 0 ? '12px' : '0' }}>
                  <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '12px', fontWeight: 700, color: 'rgba(255,255,255,0.4)', marginBottom: '6px', textTransform: 'uppercase', letterSpacing: '0.06em' }}>Extracted Text (edit if needed)</div>
                  <textarea
                    value={docText}
                    onChange={e => setDocText(e.target.value)}
                    rows={5}
                    style={{ ...inputStyle, fontFamily: 'monospace', fontSize: '12px', lineHeight: 1.5, resize: 'vertical' }}
                    placeholder="Extracted text will appear here..."
                  />
                </div>

                {docImages.length > 0 && (
                  <div>
                    <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '12px', fontWeight: 700, color: 'rgba(255,255,255,0.4)', marginBottom: '8px', textTransform: 'uppercase', letterSpacing: '0.06em' }}>Extracted Images</div>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                      {docImages.map((img, i) => (
                        <img key={i} src={img} alt={`doc-img-${i}`} style={{ width: '80px', height: '60px', objectFit: 'cover', borderRadius: '8px', border: '1px solid rgba(255,255,255,0.1)' }} />
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}

            {docError && (
              <div style={{ padding: '12px 16px', borderRadius: '10px', background: 'rgba(239,68,68,0.08)', border: '1px solid rgba(239,68,68,0.2)', marginBottom: '16px' }}>
                <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '13px', color: '#ef4444' }}>{docError}</div>
              </div>
            )}

            <div style={{ display: 'flex', gap: '12px' }}>
              <button onClick={handleBack} style={navBtnStyle}><ArrowLeft size={15} /> Back</button>
              <button onClick={handleNext} style={{ ...primaryBtnStyle, flex: 1 }}>
                {docFile && !docParsed ? 'Skip Document →' : <>Continue <ArrowRight size={15} /></>}
              </button>
            </div>

            <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '13px', color: 'rgba(255,255,255,0.3)', textAlign: 'center', marginTop: '16px' }}>
              No document? That's fine — click Continue to skip this step.
            </p>
          </div>
        )}

        {/* ── STEP 13: AUTO-SEARCH ────────────────────────────────────────────── */}
        {step === TOTAL_CORE_STEPS + 3 && (
          <div>
            <div style={{ marginBottom: '32px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
                <div style={{ width: '44px', height: '44px', borderRadius: '12px', background: 'rgba(59,130,246,0.12)', border: '1px solid rgba(59,130,246,0.25)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Search size={20} color="#3B82F6" />
                </div>
                <div>
                  <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '12px', fontWeight: 700, color: '#3B82F6', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '2px' }}>Internet Search</div>
                  <h2 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '24px', fontWeight: 800, color: 'white', margin: 0 }}>Find your business online</h2>
                </div>
              </div>
              <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '15px', color: 'rgba(255,255,255,0.5)', margin: 0 }}>
                We'll search the internet for "<strong style={{ color: 'white' }}>{answers.businessName} {answers.city}</strong>" and show you what we find. You choose what to include.
              </p>
            </div>

            {!searchDone && !isSearching && (
              <button
                onClick={handleAutoSearch}
                style={{ ...primaryBtnStyle, width: '100%', marginBottom: '24px', background: 'linear-gradient(135deg, #3B82F6, #2563eb)' }}
              >
                <Search size={16} /> Search the Internet for My Business
              </button>
            )}

            {isSearching && (
              <div style={{ textAlign: 'center', padding: '48px 24px', background: 'rgba(59,130,246,0.05)', borderRadius: '16px', border: '1px solid rgba(59,130,246,0.15)', marginBottom: '24px' }}>
                <Loader2 size={32} color="#3B82F6" style={{ animation: 'spin 1s linear infinite', margin: '0 auto 16px' }} />
                <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: '16px', color: 'white', marginBottom: '8px' }}>Searching the internet...</div>
                <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '14px', color: 'rgba(255,255,255,0.4)' }}>This takes about 15 seconds</div>
              </div>
            )}

            {searchDone && searchResults.length > 0 && (
              <div style={{ marginBottom: '24px' }}>
                <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '14px', fontWeight: 700, color: 'rgba(255,255,255,0.6)', marginBottom: '12px' }}>
                  Found {searchResults.length} results — check the ones that are about your business:
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  {searchResults.map((r, i) => (
                    <button
                      key={i}
                      onClick={() => setSearchResults(prev => prev.map((x, j) => j === i ? { ...x, checked: !x.checked } : x))}
                      style={{
                        display: 'flex', alignItems: 'flex-start', gap: '12px', padding: '14px 16px',
                        borderRadius: '12px', border: r.checked ? '1px solid rgba(34,197,94,0.4)' : '1px solid rgba(255,255,255,0.08)',
                        background: r.checked ? 'rgba(34,197,94,0.06)' : 'rgba(255,255,255,0.02)', cursor: 'pointer', textAlign: 'left',
                      }}
                    >
                      <div style={{ width: '20px', height: '20px', borderRadius: '6px', border: r.checked ? '2px solid #22C55E' : '2px solid rgba(255,255,255,0.2)', background: r.checked ? '#22C55E' : 'transparent', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, marginTop: '2px' }}>
                        {r.checked && <Check size={12} color="white" />}
                      </div>
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: '14px', color: r.checked ? '#22C55E' : 'white', marginBottom: '4px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{r.title}</div>
                        <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '12px', color: 'rgba(255,255,255,0.35)', marginBottom: '4px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{r.url}</div>
                        {r.snippet && <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '13px', color: 'rgba(255,255,255,0.5)', lineHeight: 1.5 }}>{r.snippet}</div>}
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {searchDone && searchResults.length === 0 && (
              <div style={{ textAlign: 'center', padding: '32px', background: 'rgba(255,255,255,0.02)', borderRadius: '16px', border: '1px solid rgba(255,255,255,0.08)', marginBottom: '24px' }}>
                <AlertCircle size={24} color="rgba(255,255,255,0.3)" style={{ margin: '0 auto 12px' }} />
                <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '14px', color: 'rgba(255,255,255,0.4)' }}>No results found. We'll use the info you provided to build a great site.</div>
              </div>
            )}

            <div style={{ display: 'flex', gap: '12px' }}>
              <button onClick={handleBack} style={navBtnStyle}><ArrowLeft size={15} /> Back</button>
              <button onClick={handleNext} style={{ ...primaryBtnStyle, flex: 1 }}>
                Continue <ArrowRight size={15} />
              </button>
            </div>
          </div>
        )}

        {/* ── STEP 13: REVIEW SOURCES ─────────────────────────────────────────── */}
        {step === TOTAL_CORE_STEPS + 3 && (
          <div>
            <div style={{ marginBottom: '32px' }}>
              <h2 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '24px', fontWeight: 800, color: 'white', marginBottom: '12px' }}>
                Review what we found
              </h2>
              <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '15px', color: 'rgba(255,255,255,0.5)', margin: 0 }}>
                Check the sources you want us to use. Uncheck anything that's not relevant or accurate.
              </p>
            </div>

            {scrapedSources.length === 0 ? (
              <div style={{ textAlign: 'center', padding: '32px', background: 'rgba(255,255,255,0.02)', borderRadius: '16px', border: '1px solid rgba(255,255,255,0.08)', marginBottom: '24px' }}>
                <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '14px', color: 'rgba(255,255,255,0.4)' }}>No URLs were scanned. We'll use the search results and info you provided.</div>
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '24px' }}>
                {scrapedSources.map((s, i) => (
                  <div
                    key={i}
                    style={{ padding: '16px', borderRadius: '12px', border: s.checked ? '1px solid rgba(249,115,22,0.3)' : '1px solid rgba(255,255,255,0.08)', background: s.checked ? 'rgba(249,115,22,0.05)' : 'rgba(255,255,255,0.02)' }}
                  >
                    <div style={{ display: 'flex', alignItems: 'flex-start', gap: '12px' }}>
                      <button
                        onClick={() => setScrapedSources(prev => prev.map((x, j) => j === i ? { ...x, checked: !x.checked } : x))}
                        style={{ width: '22px', height: '22px', borderRadius: '6px', border: s.checked ? '2px solid #F97316' : '2px solid rgba(255,255,255,0.2)', background: s.checked ? '#F97316' : 'transparent', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, cursor: 'pointer', marginTop: '2px' }}
                      >
                        {s.checked && <Check size={13} color="white" />}
                      </button>
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: '14px', color: s.checked ? '#F97316' : 'white', marginBottom: '4px' }}>{s.title}</div>
                        <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '12px', color: 'rgba(255,255,255,0.35)', marginBottom: '8px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{s.url}</div>
                        {s.error ? (
                          <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '12px', color: '#ef4444' }}>Could not load: {s.error}</div>
                        ) : s.hasContent ? (
                          <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '13px', color: 'rgba(255,255,255,0.5)', lineHeight: 1.5 }}>{s.text.slice(0, 200)}...</div>
                        ) : (
                          <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '12px', color: 'rgba(255,255,255,0.3)' }}>No readable content found</div>
                        )}
                        {s.images.length > 0 && (
                          <div style={{ marginTop: '10px', display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                            {s.images.slice(0, 4).map((img, j) => (
                              <img key={j} src={img} alt="" style={{ width: '60px', height: '45px', objectFit: 'cover', borderRadius: '6px', border: '1px solid rgba(255,255,255,0.1)' }} onError={e => { (e.target as HTMLImageElement).style.display = 'none'; }} />
                            ))}
                            {s.images.length > 4 && <div style={{ width: '60px', height: '45px', borderRadius: '6px', background: 'rgba(255,255,255,0.05)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '12px', color: 'rgba(255,255,255,0.4)' }}>+{s.images.length - 4}</div>}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            <div style={{ display: 'flex', gap: '12px' }}>
              <button onClick={handleBack} style={navBtnStyle}><ArrowLeft size={15} /> Back</button>
              <button onClick={handleNext} style={{ ...primaryBtnStyle, flex: 1 }}>Continue <ArrowRight size={15} /></button>
            </div>
          </div>
        )}

        {/* ── STEP 14: IMAGE PICKER ───────────────────────────────────────────── */}
        {step === TOTAL_CORE_STEPS + 4 && (
          <div>
            <div style={{ marginBottom: '32px' }}>
              <h2 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '24px', fontWeight: 800, color: 'white', marginBottom: '12px' }}>
                Pick photos to use on your site
              </h2>
              <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '15px', color: 'rgba(255,255,255,0.5)', margin: 0 }}>
                We found these images from your online presence. Check the ones you'd like included on your website.
              </p>
            </div>

            {approvedImages.length === 0 ? (
              <div style={{ textAlign: 'center', padding: '40px', background: 'rgba(255,255,255,0.02)', borderRadius: '16px', border: '1px solid rgba(255,255,255,0.08)', marginBottom: '24px' }}>
                <Image size={32} color="rgba(255,255,255,0.2)" style={{ margin: '0 auto 12px' }} />
                <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '14px', color: 'rgba(255,255,255,0.4)', marginBottom: '8px' }}>No images found from your URLs.</div>
                <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '13px', color: 'rgba(255,255,255,0.3)' }}>We'll use professional stock photos that match your industry.</div>
              </div>
            ) : (
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                  <span style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '13px', color: 'rgba(255,255,255,0.4)' }}>{approvedImages.filter(i => i.checked).length} selected</span>
                  <button
                    onClick={() => setApprovedImages(prev => prev.map(i => ({ ...i, checked: !prev.every(x => x.checked) })))}
                    style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '13px', color: '#F97316', background: 'none', border: 'none', cursor: 'pointer', fontWeight: 600 }}
                  >
                    {approvedImages.every(i => i.checked) ? 'Deselect all' : 'Select all'}
                  </button>
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '10px', marginBottom: '24px' }}>
                  {approvedImages.map((img, i) => (
                    <div
                      key={i}
                      onClick={() => setApprovedImages(prev => prev.map((x, j) => j === i ? { ...x, checked: !x.checked } : x))}
                      style={{ position: 'relative', borderRadius: '10px', overflow: 'hidden', cursor: 'pointer', border: img.checked ? '2px solid #F97316' : '2px solid transparent', aspectRatio: '4/3' }}
                    >
                      <img src={img.url} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} onError={e => { (e.target as HTMLImageElement).parentElement!.style.display = 'none'; }} />
                      <div style={{ position: 'absolute', inset: 0, background: img.checked ? 'rgba(249,115,22,0.2)' : 'rgba(0,0,0,0.1)', transition: 'background 0.2s' }} />
                      {img.checked && (
                        <div style={{ position: 'absolute', top: '8px', right: '8px', width: '24px', height: '24px', borderRadius: '50%', background: '#F97316', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                          <Check size={14} color="white" />
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div style={{ display: 'flex', gap: '12px' }}>
              <button onClick={handleBack} style={navBtnStyle}><ArrowLeft size={15} /> Back</button>
              <button onClick={handleNext} style={{ ...primaryBtnStyle, flex: 1 }}>Continue <ArrowRight size={15} /></button>
            </div>
          </div>
        )}

        {/* ── STEP 15: PASTE BOX ──────────────────────────────────────────────── */}
        {step === TOTAL_CORE_STEPS + 5 && (
          <div>
            <div style={{ marginBottom: '32px' }}>
              <h2 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '24px', fontWeight: 800, color: 'white', marginBottom: '12px' }}>
                Anything else to add?
              </h2>
              <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '15px', color: 'rgba(255,255,255,0.5)', margin: 0 }}>
                Paste awards, bios, reviews, a description, your team's names, certifications, anything you want on your site. The more you give us, the better your site will be.
              </p>
            </div>

            <textarea
              value={answers.pasteContent}
              onChange={e => set('pasteContent', e.target.value)}
              placeholder="e.g. We've been in business since 2008. Our team includes John (Master Electrician, 20 years), Sarah (Project Manager), and Mike (Apprentice). We're licensed in California (License #C-10-123456). We won the 2023 Best Electrical Contractor award from the Sacramento Business Journal. Our reviews say: 'They saved us $3,200 on our panel upgrade' — Tom K."
              rows={10}
              style={{ ...inputStyle, resize: 'vertical', minHeight: '200px', lineHeight: 1.6 }}
              autoFocus
            />

            <div style={{ display: 'flex', gap: '12px', marginTop: '24px' }}>
              <button onClick={handleBack} style={navBtnStyle}><ArrowLeft size={15} /> Back</button>
              <button onClick={handleNext} style={{ ...primaryBtnStyle, flex: 1 }}>Continue <ArrowRight size={15} /></button>
            </div>
          </div>
        )}

        {/* ── STEP 16: TONE PICKER ────────────────────────────────────────────── */}
        {step === 17 && (
          <div>
            <div style={{ marginBottom: '32px' }}>
              <div style={{ fontSize: '40px', marginBottom: '16px' }}>🎨</div>
              <h2 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '24px', fontWeight: 800, color: 'white', marginBottom: '12px' }}>
                What's the vibe of your business?
              </h2>
              <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '15px', color: 'rgba(255,255,255,0.5)', margin: 0 }}>
                This shapes the tone of your copy — how we write about your business. Pick the one that feels right.
              </p>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '32px' }}>
              {TONES.map(t => (
                <button
                  key={t.value}
                  onClick={() => set('businessTone', t.value)}
                  style={{
                    display: 'flex', alignItems: 'center', gap: '16px', padding: '16px 20px',
                    borderRadius: '12px', border: answers.businessTone === t.value ? '1px solid rgba(249,115,22,0.5)' : '1px solid rgba(255,255,255,0.08)',
                    background: answers.businessTone === t.value ? 'rgba(249,115,22,0.08)' : 'rgba(255,255,255,0.02)', cursor: 'pointer', textAlign: 'left',
                  }}
                >
                  <span style={{ fontSize: '24px' }}>{t.icon}</span>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: '15px', color: answers.businessTone === t.value ? '#F97316' : 'white', marginBottom: '3px' }}>{t.label}</div>
                    <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '13px', color: 'rgba(255,255,255,0.45)' }}>{t.desc}</div>
                  </div>
                  {answers.businessTone === t.value && <CheckCircle size={18} color="#F97316" />}
                </button>
              ))}
            </div>

            <div style={{ display: 'flex', gap: '12px' }}>
              <button onClick={handleBack} style={navBtnStyle}><ArrowLeft size={15} /> Back</button>
              <button
                onClick={handleNext}
                disabled={createSite.isPending}
                style={{ ...primaryBtnStyle, flex: 1 }}
              >
                {createSite.isPending ? (
                  <><Loader2 size={16} style={{ animation: 'spin 1s linear infinite' }} /> Building your site...</>
                ) : (
                  <><Sparkles size={16} /> Get Started</>
                )}
              </button>
            </div>

            {!isAuthenticated && (
              <div style={{ marginTop: '16px', padding: '14px 20px', borderRadius: '12px', background: 'rgba(59,130,246,0.08)', border: '1px solid rgba(59,130,246,0.2)', display: 'flex', alignItems: 'center', gap: '10px' }}>
                <Lock size={16} color="#3B82F6" />
                <span style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '13px', color: 'rgba(255,255,255,0.6)' }}>You'll be asked to sign in (free) to save your site and receive leads.</span>
              </div>
            )}
          </div>
        )}

        {/* Free tier callout (core steps only) */}
        {step < TOTAL_CORE_STEPS && (
          <div style={{ marginTop: '32px', padding: '20px 24px', borderRadius: '16px', background: 'rgba(34,197,94,0.05)', border: '1px solid rgba(34,197,94,0.15)', display: 'flex', alignItems: 'flex-start', gap: '14px' }}>
            <CheckCircle size={20} color="#22C55E" style={{ flexShrink: 0, marginTop: '2px' }} />
            <div>
              <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: '14px', color: 'white', marginBottom: '4px' }}>Professionally Hosted</div>
              <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '13px', color: 'rgba(255,255,255,0.5)', lineHeight: 1.6 }}>
                Your site will be live at <strong style={{ color: '#22C55E' }}>yourname.hawktech.agency</strong>. Add AI agents and automation to grow your business on autopilot.
              </div>
            </div>
          </div>
        )}
      </div>
      <style>{`
        @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
      `}</style>
    </div>
  );
}

// ─── Shared styles ────────────────────────────────────────────────────────────
const inputStyle: React.CSSProperties = {
  width: '100%',
  padding: '14px 16px',
  borderRadius: '12px',
  background: 'rgba(255,255,255,0.06)',
  border: '1px solid rgba(255,255,255,0.12)',
  color: 'white',
  fontFamily: "'Plus Jakarta Sans', sans-serif",
  fontSize: '15px',
  outline: 'none',
  boxSizing: 'border-box',
  transition: 'border-color 0.2s ease',
};

const navBtnStyle: React.CSSProperties = {
  padding: '13px 20px',
  borderRadius: '12px',
  background: 'rgba(255,255,255,0.06)',
  border: '1px solid rgba(255,255,255,0.1)',
  cursor: 'pointer',
  fontFamily: "'Plus Jakarta Sans', sans-serif",
  fontWeight: 600,
  fontSize: '14px',
  color: 'white',
  display: 'flex',
  alignItems: 'center',
  gap: '8px',
};

const primaryBtnStyle: React.CSSProperties = {
  padding: '15px 28px',
  borderRadius: '12px',
  background: 'linear-gradient(135deg, #F97316, #ea580c)',
  border: 'none',
  cursor: 'pointer',
  fontFamily: "'Plus Jakarta Sans', sans-serif",
  fontWeight: 700,
  fontSize: '16px',
  color: 'white',
  boxShadow: '0 6px 25px rgba(249,115,22,0.4)',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  gap: '8px',
  transition: 'all 0.2s ease',
};
