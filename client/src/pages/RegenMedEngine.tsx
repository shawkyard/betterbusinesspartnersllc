/**
 * RegenMedEngine — AI Patient Opportunity Engine for Regenerative Medicine Clinics
 * Better Business Partners — compliance-first, education-first, 10-section conversion page
 * Design: clean medical, soft blue/navy/teal, dark background, premium trustworthy aesthetic
 */

import { useState } from "react";
import { Link } from "wouter";
import {
  Shield,
  MapPin,
  Users,
  BookOpen,
  CheckCircle,
  XCircle,
  ArrowRight,
  Phone,
  Mail,
  Building2,
  Target,
  Activity,
  Heart,
  AlertTriangle,
  ChevronDown,
  ChevronUp,
  Star,
  Lock,
  Eye,
  FileText,
  Calendar,
  TrendingUp,
  Globe,
  Zap,
} from "lucide-react";

const HERO_IMG =
  "https://d2xsxph8kpxj0f.cloudfront.net/310519663573907938/doJSz6onn7XNh5Ld5TMCTT/graphic-regen-med-hero-P4aTYhmbrKo7LxmFpXC6JA.webp";

const CAMPAIGN_TYPES = [
  {
    icon: BookOpen,
    title: "Educational Consultation Campaigns",
    desc: '"Learn More About Regenerative Medicine Options"',
    color: "from-blue-500/20 to-teal-500/20",
    border: "border-blue-500/30",
    tag: "Most Popular",
  },
  {
    icon: Calendar,
    title: "Dinner Seminar Campaigns",
    desc: "Educational events with controlled, compliant messaging in a relaxed setting",
    color: "from-teal-500/20 to-cyan-500/20",
    border: "border-teal-500/30",
    tag: null,
  },
  {
    icon: Activity,
    title: "Condition Awareness Campaigns",
    desc: "General education on joint discomfort, mobility challenges, and quality of life",
    color: "from-cyan-500/20 to-blue-500/20",
    border: "border-cyan-500/30",
    tag: null,
  },
  {
    icon: Heart,
    title: "Lifestyle Improvement Campaigns",
    desc: "Focus on activity, mobility, and quality of life — no clinical claims",
    color: "from-indigo-500/20 to-blue-500/20",
    border: "border-indigo-500/30",
    tag: null,
  },
];

const WORKFLOW_STEPS = [
  { step: 1, title: "Market Selection", desc: "Choose city, region, or radius — define your territory", icon: Globe },
  { step: 2, title: "Audience Targeting", desc: "Age range, lifestyle, general interests (non-sensitive, compliant sources)", icon: Target },
  { step: 3, title: "Educational Content Build", desc: "Landing pages, videos, FAQs — all education-first, no medical claims", icon: BookOpen },
  { step: 4, title: "Compliance Review", desc: "Clinic + legal review of all materials before launch — mandatory step", icon: Shield },
  { step: 5, title: "Campaign Launch", desc: "Email, landing pages, and optional event marketing — CAN-SPAM compliant", icon: Zap },
  { step: 6, title: "Lead Capture", desc: "Patients self-select and request more information — fully consensual", icon: Users },
  { step: 7, title: "Clinic Follow-Up", desc: "Clinic schedules consultation with qualified, informed prospects", icon: Calendar },
];

const COMPLIANCE_ITEMS = [
  { icon: XCircle, text: "No medical claims without substantiation", color: "text-red-400" },
  { icon: XCircle, text: "No guaranteed outcomes or results promises", color: "text-red-400" },
  { icon: XCircle, text: "No misleading before/after implications", color: "text-red-400" },
  { icon: CheckCircle, text: "All content approved by licensed providers", color: "text-teal-400" },
  { icon: CheckCircle, text: "HIPAA considerations where applicable", color: "text-teal-400" },
  { icon: CheckCircle, text: "Explicit consent for all communications", color: "text-teal-400" },
  { icon: CheckCircle, text: "CAN-SPAM compliance for all email outreach", color: "text-teal-400" },
  { icon: CheckCircle, text: "Opt-out mechanisms on every communication", color: "text-teal-400" },
  { icon: CheckCircle, text: "Clear disclaimers on every page and touchpoint", color: "text-teal-400" },
];

const PRICING = [
  {
    name: "Pilot Clinic Program",
    price: "Reduced Setup",
    monthly: "Contact for Pricing",
    highlight: false,
    features: [
      "Reduced setup investment",
      "Case study participation",
      "1 geographic market",
      "Educational landing page",
      "Basic inquiry capture",
      "Limited availability",
    ],
    cta: "Apply for Pilot",
    note: "Limited spots available",
  },
  {
    name: "Standard Market Engine",
    price: "$4,995–$10,000",
    monthly: "$2,000–$5,000/mo",
    highlight: true,
    features: [
      "Full market territory setup",
      "AI audience segmentation",
      "Educational content library",
      "Compliance review included",
      "Email + landing page campaigns",
      "Lead capture & routing",
      "Optional per-lead or revenue share",
      "Monthly reporting dashboard",
    ],
    cta: "Request Market Review",
    note: "Most popular for single-location clinics",
  },
  {
    name: "Multi-Location Clinics",
    price: "Custom Pricing",
    monthly: "Multi-Market Rollout",
    highlight: false,
    features: [
      "Multiple market territories",
      "Centralized reporting dashboard",
      "Unified compliance framework",
      "Dedicated account manager",
      "Custom content per location",
      "Enterprise SLA",
    ],
    cta: "Schedule Strategy Call",
    note: "For clinic groups & DSOs",
  },
];

const FAQ = [
  {
    q: "Do you use any protected health information (PHI)?",
    a: "No. All data sources and targeting methods use publicly available demographic and interest data only. No PHI is used without proper authorization. All targeting is based on general demographic profiles, not individual medical records.",
  },
  {
    q: "Who reviews the patient-facing content before launch?",
    a: "All patient-facing content must be reviewed and approved by the clinic's licensed medical professionals and legal/compliance advisors prior to use. Better Business Partners provides the content framework; the clinic and their advisors have final approval authority.",
  },
  {
    q: "What makes this different from typical lead generation?",
    a: "Traditional lead gen sends random lists. Our system builds a targeted, geography-based inquiry engine focused on education-first outreach. Patients self-select interest — they are never pressured. The result is higher-quality consultations with informed prospects.",
  },
  {
    q: "Are the economics figures guaranteed?",
    a: "No. All economic examples are illustrative only and not a guarantee of results. Actual results vary widely based on market, clinic, treatment mix, and many other factors. We are transparent about this on every page.",
  },
  {
    q: "What is the minimum commitment?",
    a: "Programs typically require a 1-year commitment to allow sufficient time to build, optimize, and scale the patient inquiry system. Setup fees apply. Monthly fees cover ongoing campaign management, content updates, and reporting.",
  },
];

export default function RegenMedEngine() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [formData, setFormData] = useState({
    clinicName: "",
    location: "",
    services: "",
    targetMarket: "",
    email: "",
    phone: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-[#060612] text-white font-sans">
      {/* ── SEO Meta (via document title) ── */}
      {/* Title: Regenerative Medicine Lead Generation | AI Patient Acquisition | Better Business Partners */}

      {/* ── COMPLIANCE BANNER ── */}
      <div className="bg-blue-950/80 border-b border-blue-800/50 py-3 px-4 text-center mt-16">
        <div className="max-w-5xl mx-auto flex items-start gap-3">
          <AlertTriangle className="w-5 h-5 text-blue-400 flex-shrink-0 mt-0.5" />
          <p className="text-xs text-blue-200 text-left leading-relaxed">
            <strong className="text-blue-100">Important:</strong> Better Business Partners is a marketing technology provider.
            We do not provide medical advice, diagnosis, or treatment recommendations. All patient-facing content must
            be reviewed and approved by licensed medical professionals and legal/compliance advisors prior to use.
            Regenerative medicine treatments may not be appropriate for all patients and results vary.
          </p>
        </div>
      </div>

      {/* ── HERO ── */}
      <section className="relative pt-16 pb-24 overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-20"
          style={{ backgroundImage: `url(${HERO_IMG})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#060612]/60 via-[#060612]/40 to-[#060612]" />
        <div className="relative z-10 max-w-6xl mx-auto px-6 text-center">
          {/* Trust bar */}
          <div className="inline-flex items-center gap-6 mb-8 px-6 py-2 rounded-full bg-blue-950/60 border border-blue-700/40 backdrop-blur-sm">
            <span className="text-xs text-blue-300 font-medium">Education-first</span>
            <span className="w-1 h-1 rounded-full bg-teal-400" />
            <span className="text-xs text-blue-300 font-medium">Compliance-first</span>
            <span className="w-1 h-1 rounded-full bg-teal-400" />
            <span className="text-xs text-blue-300 font-medium">Patient-first</span>
          </div>

          <h1 className="text-4xl md:text-6xl font-black mb-6 leading-tight">
            <span className="text-white">AI-Powered Patient Lead Engines</span>
            <br />
            <span className="bg-gradient-to-r from-teal-400 to-blue-400 bg-clip-text text-transparent">
              for Regenerative Medicine Clinics
            </span>
          </h1>
          <p className="text-xl text-blue-200 max-w-3xl mx-auto mb-10 leading-relaxed">
            Better Business Partners helps clinics generate informed patient inquiries through targeted, educational outreach
            and compliance-first AI systems.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="#request-review"
              className="px-8 py-4 rounded-xl bg-gradient-to-r from-teal-500 to-blue-600 text-white font-bold text-lg hover:from-teal-400 hover:to-blue-500 transition-all shadow-lg shadow-teal-500/25"
            >
              Request a Market Review
            </a>
            <a
              href="#how-it-works"
              className="px-8 py-4 rounded-xl border border-blue-600/50 text-blue-300 font-semibold text-lg hover:bg-blue-900/30 transition-all"
            >
              See How It Works
            </a>
          </div>

          {/* Hero image */}
          <div className="mt-16 rounded-2xl overflow-hidden border border-blue-800/30 shadow-2xl shadow-teal-900/20 max-w-5xl mx-auto">
            <img src={HERO_IMG} alt="AI Patient Opportunity Engine" className="w-full" />
          </div>
        </div>
      </section>

      {/* ── SECTION 1: THE PROBLEM ── */}
      <section className="py-20 px-6 bg-[#08091a]">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <span className="text-teal-400 text-sm font-semibold tracking-widest uppercase">The Problem</span>
            <h2 className="text-3xl md:text-4xl font-black mt-2 text-white">
              Traditional Marketing Fails Regenerative Medicine Clinics
            </h2>
          </div>
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              {[
                { icon: XCircle, text: "Clinics spend heavily on ads with inconsistent, unpredictable results", color: "text-red-400" },
                { icon: XCircle, text: "Many leads are unqualified or not informed about what regenerative medicine is", color: "text-red-400" },
                { icon: XCircle, text: "Patients often don't understand the treatment options available to them", color: "text-red-400" },
                { icon: XCircle, text: "Marketing can easily become non-compliant if not handled properly", color: "text-red-400" },
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-4 p-4 rounded-xl bg-red-950/20 border border-red-900/30">
                  <item.icon className={`w-6 h-6 ${item.color} flex-shrink-0 mt-0.5`} />
                  <p className="text-gray-300">{item.text}</p>
                </div>
              ))}
            </div>
            {/* Funnel visualization */}
            <div className="bg-[#0d0f2a] rounded-2xl border border-blue-800/30 p-8">
              <p className="text-center text-blue-400 text-sm font-semibold mb-6 uppercase tracking-widest">
                Typical Direct Mail Funnel
              </p>
              {[
                { label: "7,500 Mailers Sent", value: "7,500", width: "100%", color: "bg-blue-800/60" },
                { label: "75 RSVPs (1%)", value: "75", width: "10%", color: "bg-yellow-700/60" },
                { label: "Low-quality or confused prospects", value: "?", width: "5%", color: "bg-red-800/60" },
              ].map((item, i) => (
                <div key={i} className="mb-4">
                  <div className="flex justify-between text-sm text-gray-400 mb-1">
                    <span>{item.label}</span>
                    <span className="font-bold text-white">{item.value}</span>
                  </div>
                  <div className="h-8 bg-gray-800/50 rounded-lg overflow-hidden">
                    <div
                      className={`h-full ${item.color} rounded-lg flex items-center justify-center text-xs text-white font-semibold transition-all`}
                      style={{ width: item.width }}
                    />
                  </div>
                </div>
              ))}
              <p className="text-center text-red-400 text-sm mt-4 font-medium">
                High cost. Low quality. Compliance risk.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── SECTION 2: THE HAWKTECH APPROACH ── */}
      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <span className="text-teal-400 text-sm font-semibold tracking-widest uppercase">Our Approach</span>
            <h2 className="text-3xl md:text-4xl font-black mt-2 text-white">
              A Structured, Intelligent Patient Inquiry System
            </h2>
            <p className="text-gray-400 mt-4 max-w-2xl mx-auto">
              We don't generate random leads. We build targeted, geography-based inquiry engines focused on education-first outreach.
            </p>
          </div>
          {/* Flow diagram */}
          <div className="grid grid-cols-2 md:grid-cols-6 gap-3 items-center">
            {[
              { icon: MapPin, label: "Geographic\nTargeting", color: "from-blue-600 to-blue-700" },
              { icon: Users, label: "Audience\nSegmentation", color: "from-teal-600 to-teal-700" },
              { icon: BookOpen, label: "Educational\nContent", color: "from-cyan-600 to-cyan-700" },
              { icon: Zap, label: "AI-Assisted\nOutreach", color: "from-indigo-600 to-indigo-700" },
              { icon: Target, label: "Inquiry\nCapture", color: "from-blue-600 to-teal-600" },
              { icon: Building2, label: "Clinic\nIntake", color: "from-teal-600 to-cyan-600" },
            ].map((step, i) => (
              <div key={i} className="flex flex-col items-center gap-2">
                <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${step.color} flex items-center justify-center shadow-lg`}>
                  <step.icon className="w-7 h-7 text-white" />
                </div>
                <p className="text-xs text-center text-gray-300 whitespace-pre-line leading-tight">{step.label}</p>
                {i < 5 && (
                  <div className="hidden md:flex absolute translate-x-full">
                    <ArrowRight className="w-4 h-4 text-teal-500" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SECTION 3: EDUCATION-FIRST MODEL ── */}
      <section className="py-20 px-6 bg-[#08091a]">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <span className="text-teal-400 text-sm font-semibold tracking-widest uppercase">Education-First Model</span>
            <h2 className="text-3xl md:text-4xl font-black mt-2 text-white">
              What We Do — and What We Don't
            </h2>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            {/* Don't */}
            <div className="bg-red-950/20 border border-red-900/30 rounded-2xl p-8">
              <h3 className="text-xl font-bold text-red-400 mb-6 flex items-center gap-2">
                <XCircle className="w-6 h-6" /> We Do NOT
              </h3>
              <div className="space-y-4">
                {["Promise outcomes or guaranteed results", "Make medical claims of any kind", "Use aggressive or misleading messaging", "Pressure patients to schedule", "Use protected health information without authorization"].map((item, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <div className="w-2 h-2 rounded-full bg-red-500 flex-shrink-0" />
                    <p className="text-gray-300 text-sm">{item}</p>
                  </div>
                ))}
              </div>
              <div className="mt-6 p-4 bg-red-900/20 rounded-xl border border-red-800/30">
                <p className="text-red-300 text-xs font-medium">Aggressive ads → patient distrust → poor consultation quality</p>
              </div>
            </div>
            {/* Do */}
            <div className="bg-teal-950/20 border border-teal-900/30 rounded-2xl p-8">
              <h3 className="text-xl font-bold text-teal-400 mb-6 flex items-center gap-2">
                <CheckCircle className="w-6 h-6" /> We DO
              </h3>
              <div className="space-y-4">
                {["Provide educational content about treatment concepts", "Explain general options in plain, clear language", "Encourage consultation with licensed providers", "Let patients self-select their interest", "Build trust through transparency and consent"].map((item, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <div className="w-2 h-2 rounded-full bg-teal-500 flex-shrink-0" />
                    <p className="text-gray-300 text-sm">{item}</p>
                  </div>
                ))}
              </div>
              <div className="mt-6 p-4 bg-teal-900/20 rounded-xl border border-teal-800/30">
                <p className="text-teal-300 text-xs font-medium">Educational content → informed patients → higher-quality consultations</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── SECTION 4: AI PATIENT OPPORTUNITY ENGINE ── */}
      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <span className="text-teal-400 text-sm font-semibold tracking-widest uppercase">The System</span>
            <h2 className="text-3xl md:text-4xl font-black mt-2 text-white">
              AI Patient Opportunity Engine
            </h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {/* Inputs */}
            <div className="bg-[#0d0f2a] rounded-2xl border border-blue-800/30 p-6">
              <h3 className="text-blue-400 font-bold text-sm uppercase tracking-widest mb-4">Inputs</h3>
              <div className="space-y-3">
                {["Geographic targeting (city, region, radius)", "Demographic modeling (age ranges, activity profiles)", "General health interest signals (non-sensitive, compliant)", "Event-based marketing (seminars, consultations)"].map((item, i) => (
                  <div key={i} className="flex items-start gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-blue-400 mt-2 flex-shrink-0" />
                    <p className="text-gray-300 text-sm">{item}</p>
                  </div>
                ))}
              </div>
            </div>
            {/* Processing */}
            <div className="bg-gradient-to-b from-teal-950/40 to-blue-950/40 rounded-2xl border border-teal-700/40 p-6 relative">
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 bg-teal-600 rounded-full text-xs font-bold text-white">AI Processing</div>
              <h3 className="text-teal-400 font-bold text-sm uppercase tracking-widest mb-4 mt-2">Processing</h3>
              <div className="space-y-3">
                {["AI audience segmentation", "Content personalization (non-medical)", "Channel optimization (email, landing pages, events)"].map((item, i) => (
                  <div key={i} className="flex items-start gap-2">
                    <Zap className="w-4 h-4 text-teal-400 flex-shrink-0 mt-0.5" />
                    <p className="text-gray-300 text-sm">{item}</p>
                  </div>
                ))}
              </div>
            </div>
            {/* Outputs */}
            <div className="bg-[#0d0f2a] rounded-2xl border border-cyan-800/30 p-6">
              <h3 className="text-cyan-400 font-bold text-sm uppercase tracking-widest mb-4">Outputs</h3>
              <div className="space-y-3">
                {["Qualified inquiry leads", "Appointment requests", "Event registrations"].map((item, i) => (
                  <div key={i} className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-cyan-400 flex-shrink-0 mt-0.5" />
                    <p className="text-gray-300 text-sm">{item}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
          {/* Data compliance note */}
          <div className="mt-6 p-4 rounded-xl bg-blue-950/40 border border-blue-800/30 flex items-start gap-3">
            <Lock className="w-5 h-5 text-blue-400 flex-shrink-0 mt-0.5" />
            <p className="text-blue-200 text-sm">
              <strong>Data Compliance Note:</strong> All data sources and targeting methods must comply with applicable privacy and healthcare regulations. No protected health information (PHI) is used without proper authorization.
            </p>
          </div>
        </div>
      </section>

      {/* ── SECTION 5: CAMPAIGN TYPES ── */}
      <section className="py-20 px-6 bg-[#08091a]">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <span className="text-teal-400 text-sm font-semibold tracking-widest uppercase">Campaign Types</span>
            <h2 className="text-3xl md:text-4xl font-black mt-2 text-white">
              Four Education-First Campaign Formats
            </h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {CAMPAIGN_TYPES.map((c, i) => (
              <div key={i} className={`relative rounded-2xl bg-gradient-to-br ${c.color} border ${c.border} p-6 hover:scale-105 transition-transform`}>
                {c.tag && (
                  <span className="absolute -top-3 left-4 px-3 py-1 bg-teal-600 rounded-full text-xs font-bold text-white">{c.tag}</span>
                )}
                <div className="w-12 h-12 rounded-xl bg-blue-900/50 flex items-center justify-center mb-4">
                  <c.icon className="w-6 h-6 text-teal-400" />
                </div>
                <h3 className="font-bold text-white mb-2 text-sm">{c.title}</h3>
                <p className="text-gray-400 text-xs leading-relaxed italic">{c.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SECTION 6: HOW THE SYSTEM WORKS ── */}
      <section id="how-it-works" className="py-20 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <span className="text-teal-400 text-sm font-semibold tracking-widest uppercase">7-Step Workflow</span>
            <h2 className="text-3xl md:text-4xl font-black mt-2 text-white">
              How the System Works
            </h2>
          </div>
          <div className="space-y-4">
            {WORKFLOW_STEPS.map((step, i) => (
              <div key={i} className="flex items-start gap-6 p-5 rounded-2xl bg-[#0d0f2a] border border-blue-800/20 hover:border-teal-700/40 transition-colors">
                <div className="flex-shrink-0 flex flex-col items-center gap-2">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-teal-600 to-blue-700 flex items-center justify-center font-black text-white text-sm">
                    {step.step}
                  </div>
                  {i < WORKFLOW_STEPS.length - 1 && <div className="w-0.5 h-6 bg-blue-800/40" />}
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-1">
                    <step.icon className="w-5 h-5 text-teal-400" />
                    <h3 className="font-bold text-white">{step.title}</h3>
                    {step.step === 4 && (
                      <span className="px-2 py-0.5 bg-yellow-900/50 border border-yellow-700/40 rounded text-yellow-400 text-xs font-semibold">Required</span>
                    )}
                  </div>
                  <p className="text-gray-400 text-sm">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SECTION 7: SAMPLE ECONOMICS ── */}
      <section className="py-20 px-6 bg-[#08091a]">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-4">
            <span className="text-teal-400 text-sm font-semibold tracking-widest uppercase">Sample Economics</span>
            <h2 className="text-3xl md:text-4xl font-black mt-2 text-white">
              Illustrative Example Only
            </h2>
          </div>
          <div className="mb-8 p-4 rounded-xl bg-yellow-950/30 border border-yellow-800/40 flex items-center gap-3 max-w-2xl mx-auto">
            <AlertTriangle className="w-5 h-5 text-yellow-400 flex-shrink-0" />
            <p className="text-yellow-200 text-sm font-medium">
              Illustrative example only. Not a guarantee of results. Actual results vary widely.
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { label: "Invitations / Contacts", value: "7,500", sub: "Starting pool", color: "border-blue-700/40 bg-blue-950/20" },
              { label: "Responses (1%)", value: "75", sub: "Interested inquiries", color: "border-teal-700/40 bg-teal-950/20" },
              { label: "Consultations Scheduled", value: "40", sub: "Qualified prospects", color: "border-cyan-700/40 bg-cyan-950/20" },
              { label: "Treatments (Varies)", value: "10–15", sub: "Revenue varies by clinic", color: "border-indigo-700/40 bg-indigo-950/20" },
            ].map((item, i) => (
              <div key={i} className={`rounded-2xl border ${item.color} p-6 text-center`}>
                <div className="text-3xl font-black text-white mb-1">{item.value}</div>
                <div className="text-sm font-semibold text-gray-300 mb-1">{item.label}</div>
                <div className="text-xs text-gray-500">{item.sub}</div>
              </div>
            ))}
          </div>
          <p className="text-center text-gray-500 text-xs mt-6">
            Revenue varies by clinic and treatment type. This example is for illustrative purposes only and does not represent guaranteed performance.
          </p>
        </div>
      </section>

      {/* ── SECTION 8: LANDING PAGE EXPERIENCE ── */}
      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <span className="text-teal-400 text-sm font-semibold tracking-widest uppercase">Patient Experience</span>
            <h2 className="text-3xl md:text-4xl font-black mt-2 text-white">
              What Patients See
            </h2>
            <p className="text-gray-400 mt-4 max-w-2xl mx-auto">
              Every patient-facing page is built for education, trust, and informed consent — not pressure.
            </p>
          </div>
          <div className="bg-[#0d0f2a] rounded-3xl border border-blue-800/30 p-8 max-w-3xl mx-auto">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-3 h-3 rounded-full bg-red-500" />
              <div className="w-3 h-3 rounded-full bg-yellow-500" />
              <div className="w-3 h-3 rounded-full bg-green-500" />
              <div className="flex-1 mx-4 bg-blue-900/40 rounded px-3 py-1 text-xs text-gray-400">clinic.hawktech.agency/learn</div>
            </div>
            <div className="space-y-3">
              {[
                { icon: BookOpen, text: '"Learn About Regenerative Medicine"', color: "text-teal-400" },
                { icon: Eye, text: '"Is a Consultation Right for You?"', color: "text-blue-400" },
                { icon: Activity, text: "Educational videos — general concepts only", color: "text-cyan-400" },
                { icon: FileText, text: "FAQ section — plain language, no claims", color: "text-indigo-400" },
                { icon: Target, text: "Patient intake form — self-selected interest", color: "text-teal-400" },
                { icon: Shield, text: "Clinic credentials and provider information", color: "text-blue-400" },
                { icon: CheckCircle, text: "Disclaimers and explicit consent checkboxes", color: "text-green-400" },
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-3 p-3 rounded-xl bg-blue-950/30 border border-blue-900/20">
                  <item.icon className={`w-4 h-4 ${item.color} flex-shrink-0`} />
                  <span className="text-gray-300 text-sm">{item.text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── SECTION 9: COMPLIANCE-FIRST OPERATING MODEL ── */}
      <section className="py-20 px-6 bg-[#08091a]">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <span className="text-teal-400 text-sm font-semibold tracking-widest uppercase">Compliance-First</span>
            <h2 className="text-3xl md:text-4xl font-black mt-2 text-white">
              Our Operating Model
            </h2>
          </div>
          <div className="grid md:grid-cols-3 gap-4">
            {COMPLIANCE_ITEMS.map((item, i) => (
              <div key={i} className="flex items-start gap-3 p-4 rounded-xl bg-[#0d0f2a] border border-blue-900/20">
                <item.icon className={`w-5 h-5 ${item.color} flex-shrink-0 mt-0.5`} />
                <p className="text-gray-300 text-sm">{item.text}</p>
              </div>
            ))}
          </div>
          {/* Trust badges */}
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            {[
              { icon: Shield, label: "HIPAA Aware", color: "text-blue-400 border-blue-700/40 bg-blue-950/30" },
              { icon: Lock, label: "CAN-SPAM Compliant", color: "text-teal-400 border-teal-700/40 bg-teal-950/30" },
              { icon: Eye, label: "Transparent Messaging", color: "text-cyan-400 border-cyan-700/40 bg-cyan-950/30" },
              { icon: CheckCircle, label: "Consent-First", color: "text-green-400 border-green-700/40 bg-green-950/30" },
              { icon: FileText, label: "Provider Approved", color: "text-indigo-400 border-indigo-700/40 bg-indigo-950/30" },
            ].map((badge, i) => (
              <div key={i} className={`flex items-center gap-2 px-4 py-2 rounded-full border ${badge.color} text-sm font-semibold`}>
                <badge.icon className="w-4 h-4" />
                {badge.label}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SECTION 10: PRICING ── */}
      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <span className="text-teal-400 text-sm font-semibold tracking-widest uppercase">Pricing</span>
            <h2 className="text-3xl md:text-4xl font-black mt-2 text-white">
              Choose Your Market Program
            </h2>
            <p className="text-gray-400 mt-4 max-w-2xl mx-auto">
              All programs require a 1-year commitment. Setup fees apply. Source code ownership after 1 year.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {PRICING.map((plan, i) => (
              <div
                key={i}
                className={`rounded-2xl p-8 border ${plan.highlight
                  ? "border-teal-500/50 bg-gradient-to-b from-teal-950/40 to-blue-950/40 shadow-xl shadow-teal-900/20 scale-105"
                  : "border-blue-800/30 bg-[#0d0f2a]"
                }`}
              >
                {plan.highlight && (
                  <div className="text-center mb-4">
                    <span className="px-4 py-1 bg-teal-600 rounded-full text-xs font-bold text-white">Most Popular</span>
                  </div>
                )}
                <h3 className="text-xl font-black text-white mb-2">{plan.name}</h3>
                <div className="mb-1">
                  <span className="text-2xl font-black text-teal-400">{plan.price}</span>
                </div>
                <p className="text-gray-400 text-sm mb-6">{plan.monthly}</p>
                <ul className="space-y-3 mb-8">
                  {plan.features.map((f, j) => (
                    <li key={j} className="flex items-start gap-2 text-sm text-gray-300">
                      <CheckCircle className="w-4 h-4 text-teal-400 flex-shrink-0 mt-0.5" />
                      {f}
                    </li>
                  ))}
                </ul>
                <a
                  href="#request-review"
                  className={`block w-full text-center py-3 rounded-xl font-bold transition-all ${plan.highlight
                    ? "bg-gradient-to-r from-teal-500 to-blue-600 text-white hover:from-teal-400 hover:to-blue-500"
                    : "border border-blue-700/50 text-blue-300 hover:bg-blue-900/30"
                  }`}
                >
                  {plan.cta}
                </a>
                <p className="text-center text-gray-500 text-xs mt-3">{plan.note}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section className="py-20 px-6 bg-[#08091a]">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-black text-white">Frequently Asked Questions</h2>
          </div>
          <div className="space-y-3">
            {FAQ.map((item, i) => (
              <div key={i} className="rounded-2xl border border-blue-800/30 bg-[#0d0f2a] overflow-hidden">
                <button
                  className="w-full flex items-center justify-between p-5 text-left hover:bg-blue-900/20 transition-colors"
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                >
                  <span className="font-semibold text-white pr-4">{item.q}</span>
                  {openFaq === i ? (
                    <ChevronUp className="w-5 h-5 text-teal-400 flex-shrink-0" />
                  ) : (
                    <ChevronDown className="w-5 h-5 text-gray-400 flex-shrink-0" />
                  )}
                </button>
                {openFaq === i && (
                  <div className="px-5 pb-5 text-gray-400 text-sm leading-relaxed border-t border-blue-800/20 pt-4">
                    {item.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FINAL CTA / LEAD CAPTURE ── */}
      <section id="request-review" className="py-20 px-6">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="text-3xl md:text-4xl font-black text-white mb-4">
              Generate Informed Patient Inquiries —{" "}
              <span className="bg-gradient-to-r from-teal-400 to-blue-400 bg-clip-text text-transparent">
                The Right Way
              </span>
            </h2>
            <p className="text-gray-400">
              Request a complimentary market review. We'll assess your territory and show you what's possible.
            </p>
          </div>

          {submitted ? (
            <div className="text-center p-12 rounded-2xl bg-teal-950/30 border border-teal-700/40">
              <CheckCircle className="w-16 h-16 text-teal-400 mx-auto mb-4" />
              <h3 className="text-2xl font-black text-white mb-2">Market Review Requested</h3>
              <p className="text-gray-400">We'll review your territory and reach out within 1 business day.</p>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="bg-[#0d0f2a] rounded-2xl border border-blue-800/30 p-8 space-y-5"
            >
              <div className="grid md:grid-cols-2 gap-5">
                <div>
                  <label className="block text-sm font-semibold text-gray-300 mb-2">Clinic Name *</label>
                  <input
                    required
                    value={formData.clinicName}
                    onChange={(e) => setFormData({ ...formData, clinicName: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-blue-950/40 border border-blue-800/40 text-white placeholder-gray-500 focus:outline-none focus:border-teal-500/60"
                    placeholder="Your clinic name"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-300 mb-2">Location *</label>
                  <input
                    required
                    value={formData.location}
                    onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-blue-950/40 border border-blue-800/40 text-white placeholder-gray-500 focus:outline-none focus:border-teal-500/60"
                    placeholder="City, State"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-300 mb-2">Services Offered</label>
                <input
                  value={formData.services}
                  onChange={(e) => setFormData({ ...formData, services: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-blue-950/40 border border-blue-800/40 text-white placeholder-gray-500 focus:outline-none focus:border-teal-500/60"
                  placeholder="e.g., PRP, stem cell therapy, joint injections"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-300 mb-2">Target Market / Radius</label>
                <input
                  value={formData.targetMarket}
                  onChange={(e) => setFormData({ ...formData, targetMarket: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-blue-950/40 border border-blue-800/40 text-white placeholder-gray-500 focus:outline-none focus:border-teal-500/60"
                  placeholder="e.g., 25-mile radius around Phoenix, AZ"
                />
              </div>
              <div className="grid md:grid-cols-2 gap-5">
                <div>
                  <label className="block text-sm font-semibold text-gray-300 mb-2">Email *</label>
                  <input
                    required
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-blue-950/40 border border-blue-800/40 text-white placeholder-gray-500 focus:outline-none focus:border-teal-500/60"
                    placeholder="you@clinic.com"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-300 mb-2">Phone</label>
                  <input
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-blue-950/40 border border-blue-800/40 text-white placeholder-gray-500 focus:outline-none focus:border-teal-500/60"
                    placeholder="(555) 000-0000"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-300 mb-2">Message / Questions</label>
                <textarea
                  rows={4}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-blue-950/40 border border-blue-800/40 text-white placeholder-gray-500 focus:outline-none focus:border-teal-500/60 resize-none"
                  placeholder="Tell us about your clinic and what you're hoping to achieve..."
                />
              </div>
              <div className="p-4 bg-blue-950/30 rounded-xl border border-blue-800/20">
                <p className="text-xs text-gray-500 leading-relaxed">
                  By submitting this form, you agree to be contacted by Better Business Partners regarding your market review request. We respect your privacy and will not share your information. You may opt out at any time.
                </p>
              </div>
              <button
                type="submit"
                className="w-full py-4 rounded-xl bg-gradient-to-r from-teal-500 to-blue-600 text-white font-bold text-lg hover:from-teal-400 hover:to-blue-500 transition-all shadow-lg shadow-teal-500/25"
              >
                Request Market Review
              </button>
            </form>
          )}
        </div>
      </section>

      {/* ── MEDICAL DISCLAIMER ── */}
      <section className="py-8 px-6 bg-[#08091a] border-t border-blue-900/30">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-gray-500 text-xs leading-relaxed">
            <strong className="text-gray-400">Medical Disclaimer:</strong> This website is for informational and marketing purposes only and does not provide medical advice. Patients should consult with a qualified healthcare provider for medical decisions. Better Business Partners is a marketing technology provider and does not practice medicine or provide clinical services.
          </p>
        </div>
      </section>
    </div>
  );
}
