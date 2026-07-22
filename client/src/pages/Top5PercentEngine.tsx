// Top 5% Opportunity Engine™ — Better Business Partners
// Design: Dark premium charcoal/navy, electric blue + amber accents
// Executive-level data intelligence / sales-weapon page
// Sections: Hero (animated funnel), Problem, Solution, How It Works (pipeline),
//           Scoring Dashboard, Differentiation, Win Before You Speak,
//           Service Offer, Pricing, Add-Ons, Final CTA + Lead Form

import { useState, useEffect, useRef } from "react";
import { Link } from "wouter";
import {
  Target,
  TrendingUp,
  BarChart3,
  Filter,
  Layers,
  Zap,
  ChevronRight,
  CheckCircle,
  XCircle,
  ArrowRight,
  Database,
  Brain,
  Award,
  Users,
  DollarSign,
  Clock,
  AlertTriangle,
  Star,
} from "lucide-react";
import { toast } from "sonner";

// ─── Animated Funnel ────────────────────────────────────────────────────────
function AnimatedFunnel() {
  const [step, setStep] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setStep((s) => (s + 1) % 4), 1200);
    return () => clearInterval(id);
  }, []);

  const levels = [
    { label: "100,000", sublabel: "Raw Market", color: "#3b82f6", width: "100%" },
    { label: "10,000", sublabel: "ICP Filtered", color: "#6366f1", width: "72%" },
    { label: "5,000", sublabel: "Scored Accounts", color: "#f59e0b", width: "48%" },
    { label: "500", sublabel: "Top 5% Targets", color: "#10b981", width: "24%" },
  ];

  return (
    <div className="relative flex flex-col items-center gap-1 py-4">
      {levels.map((lvl, i) => (
        <div key={i} className="flex flex-col items-center w-full max-w-xs">
          <div
            className="relative h-12 rounded-sm flex items-center justify-center transition-all duration-700"
            style={{
              width: lvl.width,
              background: `linear-gradient(90deg, ${lvl.color}22, ${lvl.color}44)`,
              border: `1px solid ${lvl.color}${step >= i ? "cc" : "44"}`,
              boxShadow: step >= i ? `0 0 18px ${lvl.color}55` : "none",
            }}
          >
            <span className="text-white font-bold text-sm">{lvl.label}</span>
            <span
              className="absolute -right-28 text-xs whitespace-nowrap"
              style={{ color: lvl.color }}
            >
              {lvl.sublabel}
            </span>
          </div>
          {i < levels.length - 1 && (
            <div className="w-px h-4 bg-gradient-to-b from-blue-500/40 to-transparent" />
          )}
        </div>
      ))}
      {/* Glowing nodes */}
      <div className="absolute top-6 left-4 w-2 h-2 rounded-full bg-blue-400 animate-ping opacity-60" />
      <div className="absolute top-20 right-6 w-2 h-2 rounded-full bg-amber-400 animate-ping opacity-60" style={{ animationDelay: "0.4s" }} />
      <div className="absolute bottom-10 left-8 w-2 h-2 rounded-full bg-emerald-400 animate-ping opacity-60" style={{ animationDelay: "0.8s" }} />
    </div>
  );
}

// ─── Scoring Dashboard Mockup ────────────────────────────────────────────────
function ScoringDashboard() {
  const factors = [
    { label: "ICP Fit", score: 92, color: "#3b82f6" },
    { label: "Revenue Potential", score: 88, color: "#f59e0b" },
    { label: "Market Timing Signals", score: 79, color: "#6366f1" },
    { label: "Growth Indicators", score: 85, color: "#10b981" },
    { label: "Efficiency Gains Potential", score: 83, color: "#ec4899" },
  ];

  return (
    <div className="bg-[#0d1424] border border-blue-500/30 rounded-2xl p-6 shadow-2xl shadow-blue-500/10">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <p className="text-xs text-blue-400 uppercase tracking-widest mb-1">Account Intelligence</p>
          <p className="text-white font-semibold">Acme Corp · SaaS · 250 employees</p>
        </div>
        <div className="text-center">
          <div
            className="w-20 h-20 rounded-full flex items-center justify-center border-4 border-amber-400/60"
            style={{ background: "radial-gradient(circle, #f59e0b22, #0d1424)" }}
          >
            <span className="text-3xl font-black text-amber-400">87</span>
          </div>
          <p className="text-xs text-gray-400 mt-1">Opp. Score</p>
        </div>
      </div>

      {/* Factor bars */}
      <div className="space-y-3">
        {factors.map((f) => (
          <div key={f.label}>
            <div className="flex justify-between text-xs mb-1">
              <span className="text-gray-300">{f.label}</span>
              <span style={{ color: f.color }} className="font-bold">{f.score}</span>
            </div>
            <div className="h-1.5 bg-white/10 rounded-full overflow-hidden">
              <div
                className="h-full rounded-full transition-all duration-1000"
                style={{ width: `${f.score}%`, background: f.color }}
              />
            </div>
          </div>
        ))}
      </div>

      <p className="text-xs text-gray-500 mt-4 italic border-t border-white/10 pt-3">
        Scores are directional and used for prioritization, not absolute prediction.
      </p>

      {/* Tier badge */}
      <div className="mt-4 flex gap-2">
        <span className="px-3 py-1 rounded-full text-xs font-bold bg-amber-400/20 text-amber-400 border border-amber-400/40">
          Top 5% Account
        </span>
        <span className="px-3 py-1 rounded-full text-xs font-bold bg-blue-500/20 text-blue-400 border border-blue-500/40">
          Immediate Target
        </span>
      </div>
    </div>
  );
}

// ─── Pipeline Step ───────────────────────────────────────────────────────────
function PipelineStep({
  num,
  title,
  desc,
  color,
  isLast,
}: {
  num: string;
  title: string;
  desc: string;
  color: string;
  isLast?: boolean;
}) {
  return (
    <div className="flex flex-col items-center text-center relative">
      <div
        className="w-14 h-14 rounded-2xl flex items-center justify-center text-xl font-black mb-3 border"
        style={{
          background: `${color}18`,
          borderColor: `${color}55`,
          color,
          boxShadow: `0 0 20px ${color}30`,
        }}
      >
        {num}
      </div>
      <p className="text-white font-bold text-sm mb-1">{title}</p>
      <p className="text-gray-400 text-xs leading-relaxed max-w-[140px]">{desc}</p>
      {!isLast && (
        <div className="hidden lg:flex absolute -right-6 top-5 text-blue-500/40">
          <ChevronRight size={24} />
        </div>
      )}
    </div>
  );
}

// ─── Main Page ───────────────────────────────────────────────────────────────
export default function Top5PercentEngine() {
  const [formData, setFormData] = useState({
    company: "",
    industry: "",
    marketSize: "",
    icp: "",
    email: "",
    phone: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const formRef = useRef<HTMLDivElement>(null);

  const scrollToForm = () =>
    formRef.current?.scrollIntoView({ behavior: "smooth" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.company || !formData.email) {
      toast.error("Please fill in company name and email.");
      return;
    }
    setSubmitted(true);
    toast.success("Request received! We'll run your market through the engine within 24 hours.");
  };

  const pipelineSteps = [
    { num: "01", title: "Raw Market Input", desc: "10K–100K+ accounts loaded", color: "#3b82f6" },
    { num: "02", title: "Data Normalization", desc: "Standardize inconsistent data into comparable format", color: "#6366f1" },
    { num: "03", title: "ROI Modeling", desc: "Estimate where real financial upside exists", color: "#f59e0b" },
    { num: "04", title: "Opportunity Scoring", desc: "Rank accounts by fit, economics & timing", color: "#ec4899" },
    { num: "05", title: "Tiering Output", desc: "Top 1% → 5% → 10% segmentation delivered", color: "#10b981" },
  ];

  const pricingTiers = [
    {
      name: "Starter",
      range: "1K–10K Records",
      desc: "Perfect for focused niche markets or regional campaigns.",
      features: ["Full data normalization", "Opportunity scoring", "Top 10/5/1% segmentation", "Ranked account list", "1 ICP definition"],
      color: "#3b82f6",
      cta: "Get Started",
    },
    {
      name: "Growth",
      range: "10K–50K Records",
      desc: "Scale your targeting across broader markets with deeper scoring.",
      features: ["Everything in Starter", "Multi-ICP scoring", "ROI modeling layer", "Strategic guidance session", "Priority delivery"],
      color: "#f59e0b",
      popular: true,
      cta: "Most Popular",
    },
    {
      name: "Enterprise",
      range: "50K–100K+ Records",
      desc: "Full-market intelligence for enterprise sales organizations.",
      features: ["Everything in Growth", "Custom scoring weights", "Territory mapping", "Executive briefing deck", "Dedicated analyst"],
      color: "#10b981",
      cta: "Contact Us",
    },
    {
      name: "Custom",
      range: "Ongoing Scoring",
      desc: "Continuous monitoring and re-scoring as your market evolves.",
      features: ["Monthly re-scoring", "Signal monitoring", "Pipeline refresh alerts", "Quarterly strategy calls", "White-glove support"],
      color: "#ec4899",
      cta: "Let's Talk",
    },
  ];

  return (
    <>
    <div className="min-h-screen bg-[#060612] text-white">
      {/* ── HERO ─────────────────────────────────────────────────────────── */}
      <section className="relative overflow-hidden pt-28 pb-20 px-4">
        {/* Background grid */}
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage: "linear-gradient(#3b82f6 1px, transparent 1px), linear-gradient(90deg, #3b82f6 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />
        {/* Radial glow */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-blue-600/10 blur-[120px] rounded-full pointer-events-none" />

        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
          {/* Left */}
          <div>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-amber-400/40 bg-amber-400/10 text-amber-400 text-xs font-bold uppercase tracking-widest mb-6">
              <Target size={14} />
              Data Intelligence · Sales Weapon · Executive Framework
            </div>
            <h1 className="text-4xl lg:text-6xl font-black leading-tight mb-6">
              Stop Chasing{" "}
              <span className="text-blue-400">100%</span> of Your Market.
              <br />
              <span className="text-amber-400">Focus on the Top 5%</span>{" "}
              That Actually Matters.
            </h1>
            <p className="text-gray-300 text-lg leading-relaxed mb-8 max-w-xl">
              Our Opportunity Intelligence Engine identifies the accounts most likely to
              generate real revenue — before you send a single email or make a single call.
            </p>
            <div className="flex flex-wrap gap-4">
              <button
                onClick={scrollToForm}
                className="px-8 py-4 rounded-xl font-bold text-base bg-amber-400 text-black hover:bg-amber-300 transition-all shadow-lg shadow-amber-400/30 hover:shadow-amber-400/50"
              >
                Run My Market Through the Engine
              </button>
              <a
                href="#how-it-works"
                className="px-8 py-4 rounded-xl font-bold text-base border border-blue-500/50 text-blue-400 hover:bg-blue-500/10 transition-all"
              >
                See How It Works
              </a>
            </div>
            {/* Trust signals */}
            <div className="flex flex-wrap gap-6 mt-8 text-sm text-gray-400">
              <span className="flex items-center gap-1"><CheckCircle size={14} className="text-emerald-400" /> No guesswork</span>
              <span className="flex items-center gap-1"><CheckCircle size={14} className="text-emerald-400" /> Math-driven</span>
              <span className="flex items-center gap-1"><CheckCircle size={14} className="text-emerald-400" /> Directional scoring</span>
            </div>
          </div>

          {/* Right — animated funnel */}
          <div className="flex flex-col items-center">
            <div className="bg-[#0d1424]/80 border border-blue-500/20 rounded-3xl p-8 w-full max-w-sm shadow-2xl shadow-blue-500/10 backdrop-blur-sm">
              <p className="text-center text-xs text-blue-400 uppercase tracking-widest mb-4 font-bold">
                Opportunity Compression Engine
              </p>
              <AnimatedFunnel />
              <div className="mt-6 text-center">
                <p className="text-emerald-400 font-black text-2xl">Top 5%</p>
                <p className="text-gray-400 text-sm">High-probability accounts only</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── PROBLEM ──────────────────────────────────────────────────────── */}
      <section className="py-20 px-4 bg-[#080816]">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-14">
            <p className="text-red-400 text-xs uppercase tracking-widest font-bold mb-3">The Real Problem</p>
            <h2 className="text-4xl lg:text-5xl font-black mb-4">
              Most Pipelines Are{" "}
              <span className="text-red-400">80% Noise.</span>
            </h2>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              Your team is working hard — but on the wrong accounts. Here's what's really happening.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6 mb-12">
            {[
              { icon: Users, title: "Chasing Too Many Prospects", desc: "Sales teams spread thin across thousands of accounts that will never convert." },
              { icon: Clock, title: "Time Wasted on Bad-Fit Accounts", desc: "Hours of outreach, demos, and follow-ups with companies that were never a real opportunity." },
              { icon: Filter, title: "Traditional Filters Aren't Enough", desc: "Industry and company size alone don't tell you who's actually ready to buy or benefit." },
              { icon: AlertTriangle, title: "Guesswork Instead of Math", desc: "Reps rely on intuition and gut feel instead of data-driven opportunity scoring." },
            ].map(({ icon: Icon, title, desc }) => (
              <div
                key={title}
                className="flex gap-4 p-5 rounded-2xl border border-red-500/20 bg-red-500/5"
              >
                <div className="w-10 h-10 rounded-xl bg-red-500/20 flex items-center justify-center flex-shrink-0">
                  <Icon size={18} className="text-red-400" />
                </div>
                <div>
                  <p className="text-white font-bold mb-1">{title}</p>
                  <p className="text-gray-400 text-sm leading-relaxed">{desc}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Messy funnel visual */}
          <div className="bg-[#0d1424] border border-red-500/20 rounded-2xl p-6">
            <p className="text-center text-red-400 text-xs uppercase tracking-widest font-bold mb-4">The Old Way</p>
            <div className="flex flex-wrap items-center justify-center gap-3 text-sm">
              {["100,000 Prospects", "→", "Random Outreach", "→", "Low Conversions", "→", "Wasted Budget", "→", "Burnout"].map((item, i) => (
                <span
                  key={i}
                  className={item === "→" ? "text-red-500/40 font-bold" : "px-3 py-1.5 rounded-lg border text-gray-300 border-red-500/30 bg-red-500/5"}
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── SOLUTION ─────────────────────────────────────────────────────── */}
      <section className="py-20 px-4">
        <div className="max-w-5xl mx-auto text-center">
          <p className="text-blue-400 text-xs uppercase tracking-widest font-bold mb-3">The Solution</p>
          <h2 className="text-4xl lg:text-5xl font-black mb-6">
            The <span className="text-amber-400">Top 5%</span> Opportunity Engine™
          </h2>
          <p className="text-gray-300 text-lg max-w-2xl mx-auto mb-12">
            We take your full market and apply a rigorous, math-driven scoring system to surface only the accounts that actually make sense to pursue.
          </p>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
            {[
              { step: "01", label: "Normalize Your Data", icon: Database, color: "#3b82f6" },
              { step: "02", label: "Apply Financial Logic", icon: DollarSign, color: "#f59e0b" },
              { step: "03", label: "Score Every Account", icon: BarChart3, color: "#6366f1" },
              { step: "04", label: "Rank Your Opportunities", icon: TrendingUp, color: "#10b981" },
            ].map(({ step, label, icon: Icon, color }) => (
              <div
                key={step}
                className="p-5 rounded-2xl border text-center"
                style={{ borderColor: `${color}30`, background: `${color}08` }}
              >
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center mx-auto mb-3"
                  style={{ background: `${color}20`, color }}
                >
                  <Icon size={22} />
                </div>
                <p className="text-xs font-bold mb-1" style={{ color }}>STEP {step}</p>
                <p className="text-white font-bold text-sm">{label}</p>
              </div>
            ))}
          </div>

          {/* Output tiers */}
          <div className="flex flex-wrap justify-center gap-4">
            {[
              { tier: "Top 10%", label: "Secondary Opportunities", color: "#3b82f6" },
              { tier: "Top 5%", label: "High-Priority Accounts", color: "#f59e0b" },
              { tier: "Top 1%", label: "Immediate Targets", color: "#10b981" },
            ].map(({ tier, label, color }) => (
              <div
                key={tier}
                className="px-6 py-4 rounded-2xl border text-center min-w-[160px]"
                style={{ borderColor: `${color}50`, background: `${color}12` }}
              >
                <p className="text-2xl font-black mb-1" style={{ color }}>{tier}</p>
                <p className="text-gray-400 text-xs">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── HOW IT WORKS ─────────────────────────────────────────────────── */}
      <section id="how-it-works" className="py-20 px-4 bg-[#080816]">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-14">
            <p className="text-blue-400 text-xs uppercase tracking-widest font-bold mb-3">The System</p>
            <h2 className="text-4xl lg:text-5xl font-black mb-4">
              How the Engine <span className="text-blue-400">Works</span>
            </h2>
            <p className="text-gray-400 text-lg max-w-xl mx-auto">
              A disciplined 5-step pipeline that transforms raw market data into a ranked, actionable target list.
            </p>
          </div>

          <div className="relative">
            {/* Connecting line */}
            <div className="hidden lg:block absolute top-7 left-[10%] right-[10%] h-px bg-gradient-to-r from-blue-500/20 via-amber-500/40 to-emerald-500/20" />
            <div className="grid grid-cols-2 lg:grid-cols-5 gap-8">
              {pipelineSteps.map((s, i) => (
                <PipelineStep key={s.num} {...s} isLast={i === pipelineSteps.length - 1} />
              ))}
            </div>
          </div>

          {/* Final output */}
          <div className="mt-12 text-center">
            <div className="inline-flex items-center gap-3 px-8 py-4 rounded-2xl border border-emerald-400/40 bg-emerald-400/10">
              <CheckCircle size={20} className="text-emerald-400" />
              <p className="text-emerald-400 font-bold">
                Final Output: Only contact the accounts that actually make sense.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── SCORING DASHBOARD ────────────────────────────────────────────── */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <p className="text-amber-400 text-xs uppercase tracking-widest font-bold mb-3">Scoring Intelligence</p>
            <h2 className="text-4xl lg:text-5xl font-black mb-6">
              What Defines a{" "}
              <span className="text-amber-400">Top 5%</span> Opportunity?
            </h2>
            <p className="text-gray-300 text-lg leading-relaxed mb-8">
              Every account receives a composite Opportunity Score based on five weighted dimensions.
              The result is a ranked list — not a gut feeling.
            </p>
            <div className="space-y-3">
              {[
                { label: "ICP Fit", desc: "How closely does this account match your ideal customer profile?" },
                { label: "Revenue Potential", desc: "What is the realistic deal size and lifetime value?" },
                { label: "Market Timing Signals", desc: "Are there indicators this account is actively in-market?" },
                { label: "Growth Indicators", desc: "Is this company expanding, hiring, or scaling?" },
                { label: "Efficiency Gains Potential", desc: "How much value can your solution realistically deliver?" },
              ].map(({ label, desc }) => (
                <div key={label} className="flex gap-3">
                  <Star size={16} className="text-amber-400 flex-shrink-0 mt-0.5" />
                  <div>
                    <span className="text-white font-bold text-sm">{label}</span>
                    <span className="text-gray-400 text-sm"> — {desc}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <ScoringDashboard />
        </div>
      </section>

      {/* ── DIFFERENTIATION ──────────────────────────────────────────────── */}
      <section className="py-20 px-4 bg-[#080816]">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-14">
            <p className="text-blue-400 text-xs uppercase tracking-widest font-bold mb-3">Why Better Business Partners</p>
            <h2 className="text-4xl lg:text-5xl font-black">
              Most Companies <span className="text-red-400">Guess.</span>{" "}
              We <span className="text-emerald-400">Pre-Scope.</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {/* Old way */}
            <div className="p-8 rounded-2xl border border-red-500/30 bg-red-500/5">
              <div className="flex items-center gap-3 mb-6">
                <XCircle size={22} className="text-red-400" />
                <p className="text-red-400 font-bold text-lg">The Old Way</p>
              </div>
              <div className="space-y-4">
                {[
                  "Spray-and-pray outreach to everyone",
                  "Generic lead lists with no scoring",
                  "Low conversion rates, high burnout",
                  "Sales reps waste 70% of their time",
                  "No way to know who's actually worth pursuing",
                ].map((item) => (
                  <div key={item} className="flex gap-3 items-start">
                    <XCircle size={14} className="text-red-400/60 flex-shrink-0 mt-0.5" />
                    <p className="text-gray-400 text-sm">{item}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* BBP way */}
            <div className="p-8 rounded-2xl border border-emerald-500/30 bg-emerald-500/5">
              <div className="flex items-center gap-3 mb-6">
                <CheckCircle size={22} className="text-emerald-400" />
                <p className="text-emerald-400 font-bold text-lg">The BBP Way</p>
              </div>
              <div className="space-y-4">
                {[
                  "Pre-qualified accounts before first contact",
                  "ROI-first targeting based on real math",
                  "High-probability pipeline, fewer wasted cycles",
                  "Sales reps spend time only on real opportunities",
                  "Ranked list tells you exactly where to start",
                ].map((item) => (
                  <div key={item} className="flex gap-3 items-start">
                    <CheckCircle size={14} className="text-emerald-400/80 flex-shrink-0 mt-0.5" />
                    <p className="text-gray-300 text-sm">{item}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── WIN BEFORE YOU SPEAK ─────────────────────────────────────────── */}
      <section className="py-20 px-4">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-14">
            <p className="text-indigo-400 text-xs uppercase tracking-widest font-bold mb-3">Sales System Alignment</p>
            <h2 className="text-4xl lg:text-5xl font-black mb-4">
              Win <span className="text-indigo-400">Before</span> You Speak
            </h2>
            <p className="text-gray-300 text-lg max-w-2xl mx-auto">
              We apply a structured pre-qualification system across your entire market —
              inspired by disciplined sales frameworks that eliminate bad deals before they start.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                icon: Target,
                label: "ICP Fit",
                desc: "Define your ideal customer once. We apply it across your entire market to surface only accounts that match.",
                color: "#3b82f6",
              },
              {
                icon: DollarSign,
                label: "ROI Validation",
                desc: "We model the financial upside for each account before you ever pick up the phone.",
                color: "#f59e0b",
              },
              {
                icon: Layers,
                label: "Prioritization",
                desc: "A ranked, tiered list tells your team exactly where to start — and what to skip entirely.",
                color: "#10b981",
              },
            ].map(({ icon: Icon, label, desc, color }) => (
              <div
                key={label}
                className="p-6 rounded-2xl border text-center"
                style={{ borderColor: `${color}30`, background: `${color}08` }}
              >
                <div
                  className="w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mb-4"
                  style={{ background: `${color}20`, color }}
                >
                  <Icon size={26} />
                </div>
                <p className="text-white font-bold text-lg mb-2">{label}</p>
                <p className="text-gray-400 text-sm leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SERVICE OFFER ────────────────────────────────────────────────── */}
      <section className="py-20 px-4 bg-[#080816]">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-14">
            <p className="text-amber-400 text-xs uppercase tracking-widest font-bold mb-3">The Engagement</p>
            <h2 className="text-4xl lg:text-5xl font-black mb-4">
              Run Your Market{" "}
              <span className="text-amber-400">Through the Engine</span>
            </h2>
            <p className="text-gray-300 text-lg max-w-xl mx-auto">
              A simple, structured engagement. You bring the market. We deliver the intelligence.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {/* You bring */}
            <div className="p-8 rounded-2xl border border-blue-500/30 bg-blue-500/5">
              <p className="text-blue-400 font-bold text-sm uppercase tracking-widest mb-4">You Bring</p>
              <div className="space-y-3">
                {[
                  "Your ICP definition (we help if needed)",
                  "Your market list (or we help build it)",
                  "Your target geography or segment",
                  "Your deal size expectations",
                ].map((item) => (
                  <div key={item} className="flex gap-3 items-center">
                    <ArrowRight size={14} className="text-blue-400 flex-shrink-0" />
                    <p className="text-gray-300 text-sm">{item}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* We deliver */}
            <div className="p-8 rounded-2xl border border-amber-500/30 bg-amber-500/5">
              <p className="text-amber-400 font-bold text-sm uppercase tracking-widest mb-4">We Deliver</p>
              <div className="space-y-3">
                {[
                  "Ranked account list (full market)",
                  "Top 10%, 5%, 1% segmentation",
                  "Opportunity scoring for each account",
                  "Strategic guidance on where to start",
                ].map((item) => (
                  <div key={item} className="flex gap-3 items-center">
                    <CheckCircle size={14} className="text-amber-400 flex-shrink-0" />
                    <p className="text-gray-300 text-sm">{item}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── PRICING ──────────────────────────────────────────────────────── */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-14">
            <p className="text-blue-400 text-xs uppercase tracking-widest font-bold mb-3">Investment</p>
            <h2 className="text-4xl lg:text-5xl font-black mb-4">
              Simple, <span className="text-blue-400">Scalable</span> Pricing
            </h2>
            <p className="text-gray-400 text-lg">Pricing based on volume and complexity of scoring.</p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {pricingTiers.map((tier) => (
              <div
                key={tier.name}
                className={`relative p-6 rounded-2xl border flex flex-col ${tier.popular ? "ring-2" : ""}`}
                style={{
                  borderColor: `${tier.color}40`,
                  background: `${tier.color}08`,
                  ...(tier.popular ? { ringColor: tier.color } : {}),
                }}
              >
                {tier.popular && (
                  <div
                    className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full text-xs font-bold text-black"
                    style={{ background: tier.color }}
                  >
                    Most Popular
                  </div>
                )}
                <div className="mb-4">
                  <p className="text-white font-black text-xl mb-1">{tier.name}</p>
                  <p className="font-bold text-sm mb-2" style={{ color: tier.color }}>{tier.range}</p>
                  <p className="text-gray-400 text-xs leading-relaxed">{tier.desc}</p>
                </div>
                <div className="flex-1 space-y-2 mb-6">
                  {tier.features.map((f) => (
                    <div key={f} className="flex gap-2 items-start">
                      <CheckCircle size={13} className="flex-shrink-0 mt-0.5" style={{ color: tier.color }} />
                      <p className="text-gray-300 text-xs">{f}</p>
                    </div>
                  ))}
                </div>
                <button
                  onClick={scrollToForm}
                  className="w-full py-3 rounded-xl font-bold text-sm transition-all"
                  style={{
                    background: `${tier.color}22`,
                    border: `1px solid ${tier.color}50`,
                    color: tier.color,
                  }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLButtonElement).style.background = `${tier.color}35`;
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLButtonElement).style.background = `${tier.color}22`;
                  }}
                >
                  {tier.cta} →
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── ADD-ONS ──────────────────────────────────────────────────────── */}
      <section className="py-16 px-4 bg-[#080816]">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-10">
            <p className="text-gray-500 text-xs uppercase tracking-widest font-bold mb-3">Optional</p>
            <h2 className="text-2xl lg:text-3xl font-bold text-gray-300">
              After Scoring, We Can Help You{" "}
              <span className="text-blue-400">Execute</span>
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { icon: Zap, label: "Outreach Systems", desc: "Automated sequences targeting your top-scored accounts" },
              { icon: Brain, label: "AI Agents", desc: "Intelligent agents that qualify and nurture at scale" },
              { icon: Target, label: "Landing Pages", desc: "Conversion-optimized pages for each account tier" },
              { icon: TrendingUp, label: "Conversion Workflows", desc: "End-to-end pipeline from scored account to closed deal" },
            ].map(({ icon: Icon, label, desc }) => (
              <div key={label} className="p-5 rounded-2xl border border-white/10 bg-white/3 text-center">
                <div className="w-10 h-10 rounded-xl bg-blue-500/15 flex items-center justify-center mx-auto mb-3">
                  <Icon size={18} className="text-blue-400" />
                </div>
                <p className="text-white font-bold text-sm mb-1">{label}</p>
                <p className="text-gray-500 text-xs leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FINAL CTA + FORM ─────────────────────────────────────────────── */}
      <section className="py-24 px-4" ref={formRef}>
        <div className="max-w-3xl mx-auto">
          {/* Radial glow */}
          <div className="absolute left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-amber-400/8 blur-[100px] rounded-full pointer-events-none" />

          <div className="text-center mb-12">
            <p className="text-amber-400 text-xs uppercase tracking-widest font-bold mb-3">Get Started</p>
            <h2 className="text-4xl lg:text-5xl font-black mb-4">
              Stop Guessing.{" "}
              <span className="text-amber-400">Start Scoring.</span>
            </h2>
            <p className="text-gray-300 text-lg">
              Tell us about your market and we'll show you exactly where your Top 5% lives.
            </p>
          </div>

          {submitted ? (
            <div className="text-center p-12 rounded-3xl border border-emerald-500/30 bg-emerald-500/10">
              <CheckCircle size={48} className="text-emerald-400 mx-auto mb-4" />
              <h3 className="text-2xl font-black text-white mb-2">Request Received!</h3>
              <p className="text-gray-300 text-lg mb-2">
                We'll run your market through the engine and be in touch within 24 hours.
              </p>
              <p className="text-gray-500 text-sm">
                Questions? Text us at{" "}
                <a href="sms:+18016248688" className="text-amber-400 hover:underline">
                  801-624-8688
                </a>{" "}
                or email{" "}
                <a href="mailto:sales@wastachgroiai.com" className="text-blue-400 hover:underline">
                  sales@wastachgroiai.com
                </a>
              </p>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="bg-[#0d1424] border border-blue-500/20 rounded-3xl p-8 shadow-2xl shadow-blue-500/10"
            >
              <div className="grid sm:grid-cols-2 gap-5 mb-5">
                <div>
                  <label className="block text-xs text-gray-400 mb-2 font-semibold uppercase tracking-wider">
                    Company Name *
                  </label>
                  <input
                    type="text"
                    value={formData.company}
                    onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                    placeholder="Acme Corp"
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-blue-500/60 transition-colors text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs text-gray-400 mb-2 font-semibold uppercase tracking-wider">
                    Industry
                  </label>
                  <input
                    type="text"
                    value={formData.industry}
                    onChange={(e) => setFormData({ ...formData, industry: e.target.value })}
                    placeholder="SaaS, Financial Services, Healthcare…"
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-blue-500/60 transition-colors text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs text-gray-400 mb-2 font-semibold uppercase tracking-wider">
                    Market Size (# of accounts)
                  </label>
                  <select
                    value={formData.marketSize}
                    onChange={(e) => setFormData({ ...formData, marketSize: e.target.value })}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-blue-500/60 transition-colors text-sm"
                  >
                    <option value="" className="bg-[#0d1424]">Select range…</option>
                    <option value="1k-10k" className="bg-[#0d1424]">1,000 – 10,000</option>
                    <option value="10k-50k" className="bg-[#0d1424]">10,000 – 50,000</option>
                    <option value="50k-100k" className="bg-[#0d1424]">50,000 – 100,000</option>
                    <option value="100k+" className="bg-[#0d1424]">100,000+</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs text-gray-400 mb-2 font-semibold uppercase tracking-wider">
                    Email *
                  </label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="you@company.com"
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-blue-500/60 transition-colors text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs text-gray-400 mb-2 font-semibold uppercase tracking-wider">
                    Phone
                  </label>
                  <input
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="(555) 000-0000"
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-blue-500/60 transition-colors text-sm"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-xs text-gray-400 mb-2 font-semibold uppercase tracking-wider">
                    Describe Your Ideal Customer (ICP)
                  </label>
                  <textarea
                    value={formData.icp}
                    onChange={(e) => setFormData({ ...formData, icp: e.target.value })}
                    placeholder="e.g. B2B SaaS companies with 50-500 employees, Series A-C, using Salesforce, in North America…"
                    rows={3}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-blue-500/60 transition-colors text-sm resize-none"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-4 rounded-xl font-black text-base bg-amber-400 text-black hover:bg-amber-300 transition-all shadow-lg shadow-amber-400/30 hover:shadow-amber-400/50"
              >
                Run My Market Through the Engine →
              </button>

              <p className="text-center text-gray-500 text-xs mt-4">
                No spam. No obligation. We'll respond within 24 hours.
                <br />
                Questions? Text{" "}
                <a href="sms:+18016248688" className="text-amber-400 hover:underline">
                  801-624-8688
                </a>{" "}
                · Email{" "}
                <a href="mailto:sales@wastachgroiai.com" className="text-blue-400 hover:underline">
                  sales@wastachgroiai.com
                </a>
              </p>
            </form>
          )}
        </div>
      </section>
    </div>
    </>
  );
}
