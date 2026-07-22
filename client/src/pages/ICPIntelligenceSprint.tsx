// ICP Intelligence Sprint™ — Better Business Partners flagship product page
// Design: Premium enterprise SaaS — dark navy/charcoal, electric blue + amber
// Sections: Hero, Badge, Problem, Solution, Core Idea, How It Works (7-step),
//           What We Need, What You Receive, ROI, Pricing, Positioning,
//           Why Better Business Partners, CTA + Lead Form

import { useState } from "react";
import { Link } from "wouter";
import {
  Target, TrendingUp, BarChart3, Users, Database, CheckCircle,
  ArrowRight, Star, Zap, Shield, Clock, Award, ChevronRight,
  FileText, Search, Filter, Layers, AlertTriangle, DollarSign,
  Brain, Activity, PieChart, Briefcase, Mail, Phone, Globe,
  Building2, MessageSquare, ChevronDown
} from "lucide-react";

// ── Animated funnel visual ────────────────────────────────────────────────────
function FunnelVisual() {
  return (
    <div className="relative w-full max-w-lg mx-auto h-80 select-none">
      {/* Data nodes flowing in */}
      <div className="absolute inset-0 flex items-center justify-center">
        {/* Outer ring — 20k accounts */}
        <div className="absolute w-72 h-72 rounded-full border border-blue-500/20 animate-[spin_20s_linear_infinite]">
          {[0,60,120,180,240,300].map(deg => (
            <div key={deg} className="absolute w-2 h-2 rounded-full bg-blue-400/60"
              style={{ top: `${50 - 50*Math.cos(deg*Math.PI/180)}%`, left: `${50 + 50*Math.sin(deg*Math.PI/180)}%`, transform: 'translate(-50%,-50%)' }} />
          ))}
        </div>
        {/* Middle ring */}
        <div className="absolute w-48 h-48 rounded-full border border-amber-500/30 animate-[spin_12s_linear_infinite_reverse]">
          {[0,90,180,270].map(deg => (
            <div key={deg} className="absolute w-2.5 h-2.5 rounded-full bg-amber-400/70"
              style={{ top: `${50 - 50*Math.cos(deg*Math.PI/180)}%`, left: `${50 + 50*Math.sin(deg*Math.PI/180)}%`, transform: 'translate(-50%,-50%)' }} />
          ))}
        </div>
        {/* Core */}
        <div className="relative w-24 h-24 rounded-full bg-gradient-to-br from-blue-600 to-blue-800 border border-blue-400/50 flex items-center justify-center shadow-[0_0_40px_rgba(59,130,246,0.5)]">
          <Brain className="w-10 h-10 text-white" />
        </div>
      </div>
      {/* Tier labels */}
      <div className="absolute top-2 right-0 flex flex-col gap-2">
        {[
          { label: "Top 1%", color: "text-amber-400", bg: "bg-amber-400/10 border-amber-400/40" },
          { label: "Top 5%", color: "text-blue-400", bg: "bg-blue-400/10 border-blue-400/40" },
          { label: "Top 10%", color: "text-emerald-400", bg: "bg-emerald-400/10 border-emerald-400/40" },
        ].map(({ label, color, bg }) => (
          <div key={label} className={`px-3 py-1 rounded-full border text-xs font-bold ${color} ${bg}`}>{label}</div>
        ))}
      </div>
      {/* Input label */}
      <div className="absolute bottom-0 left-0 text-xs text-slate-400 font-mono">20,000 CRM Accounts →</div>
    </div>
  );
}

// ── ICP Fingerprint visual ────────────────────────────────────────────────────
function FingerprintVisual() {
  const traits = [
    { label: "Buys Fast", pct: 92, color: "#f59e0b" },
    { label: "Stays Long", pct: 88, color: "#3b82f6" },
    { label: "Low Churn", pct: 95, color: "#10b981" },
    { label: "Expands", pct: 78, color: "#8b5cf6" },
    { label: "Strong ROI", pct: 90, color: "#f59e0b" },
    { label: "Easy to Sell", pct: 85, color: "#3b82f6" },
  ];
  return (
    <div className="bg-[#0d1428] border border-slate-700/50 rounded-2xl p-6 w-full max-w-sm">
      <div className="text-xs font-bold text-amber-400 uppercase tracking-widest mb-4">ICP Fingerprint™</div>
      <div className="space-y-3">
        {traits.map(({ label, pct, color }) => (
          <div key={label}>
            <div className="flex justify-between text-xs mb-1">
              <span className="text-slate-300">{label}</span>
              <span className="font-bold" style={{ color }}>{pct}%</span>
            </div>
            <div className="h-1.5 bg-slate-800 rounded-full overflow-hidden">
              <div className="h-full rounded-full transition-all duration-1000"
                style={{ width: `${pct}%`, background: color }} />
            </div>
          </div>
        ))}
      </div>
      <div className="mt-4 pt-4 border-t border-slate-700/50 text-xs text-slate-400">
        Pattern detected from 847 best-customer records
      </div>
    </div>
  );
}

// ── ROI Calculator visual ─────────────────────────────────────────────────────
function ROIVisual() {
  return (
    <div className="bg-[#0d1428] border border-blue-500/30 rounded-2xl p-6 w-full max-w-md">
      <div className="text-xs font-bold text-blue-400 uppercase tracking-widest mb-4">ROI Example</div>
      <div className="space-y-3 text-sm">
        {[
          ["CRM Accounts", "20,000", "text-slate-300"],
          ["Avg Contract Value", "$100,000", "text-slate-300"],
          ["Current Close Rate", "2%", "text-red-400"],
          ["Top 1% Identified", "200 accounts", "text-amber-400"],
          ["Improved Close Rate", "8–12%", "text-emerald-400"],
          ["1 Extra Deal Pays", "5× Sprint Cost", "text-white font-bold"],
        ].map(([k, v, cls]) => (
          <div key={k as string} className="flex justify-between items-center py-1 border-b border-slate-800">
            <span className="text-slate-400">{k}</span>
            <span className={cls as string}>{v}</span>
          </div>
        ))}
      </div>
      <div className="mt-4 text-xs text-slate-500 italic">Illustrative example only. Results vary.</div>
    </div>
  );
}

// ── Main Page ─────────────────────────────────────────────────────────────────
export default function ICPIntelligenceSprint() {
  const [formData, setFormData] = useState({
    name: "", company: "", website: "", industry: "",
    crmSize: "", acv: "", icp: "", email: "", phone: "", message: ""
  });
  const [submitted, setSubmitted] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const steps = [
    { n: "01", title: "Intake & ICP Hypothesis", desc: "We interview leadership, sales, marketing, and customer success to document the current ICP belief and assumptions.", icon: <Users className="w-5 h-5" /> },
    { n: "02", title: "Customer Data Review", desc: "We analyze customer records, revenue, churn, expansion, contract value, industry, business model, and deal history.", icon: <Database className="w-5 h-5" /> },
    { n: "03", title: "Churn & Bad-Fit Analysis", desc: "We identify which customer types churn, stall, drain resources, or fail to reach ROI — so you stop selling to them.", icon: <AlertTriangle className="w-5 h-5" /> },
    { n: "04", title: "Best-Customer Pattern Detection", desc: "We isolate the common traits of customers that buy fast, stay long, expand over time, and generate the strongest ROI.", icon: <Brain className="w-5 h-5" /> },
    { n: "05", title: "CRM / TAM Scoring", desc: "We score your entire prospect database or target addressable market against the ICP fingerprint we've built.", icon: <Filter className="w-5 h-5" /> },
    { n: "06", title: "Top 1%, 5%, 10% Ranking", desc: "We deliver a prioritized, ranked list of accounts to pursue first — with clear tier separation and fit scores.", icon: <BarChart3 className="w-5 h-5" /> },
    { n: "07", title: "GTM Action Plan", desc: "We provide messaging guidance, targeting recommendations, and a concrete next-step outreach strategy for your team.", icon: <Target className="w-5 h-5" /> },
  ];

  const deliverables = [
    "ICP Intelligence Report",
    "Best-Customer Pattern Summary",
    "Churn / Bad-Fit Segment Analysis",
    "Top 1%, 5%, and 10% Account Rankings",
    "CRM Scoring Output",
    "Recommended Target Segments",
    "Messaging Angles by Segment",
    "Executive Summary",
    "Next-Step GTM Action Plan",
  ];

  const needFromClient = [
    "Customer list (current and past)",
    "Prospect / CRM export",
    "Closed-won deal data",
    "Closed-lost data (if available)",
    "Churned customer list",
    "Expansion / upsell history",
    "Revenue by customer",
    "Industry / segment fields",
    "Sales cycle length (if available)",
    "Notes from sales or customer success",
    "Optional: customer interviews or surveys",
  ];

  const addOns = [
    "Data enrichment",
    "AI outreach sequences",
    "Landing pages",
    "CRM cleanup",
    "Ongoing monitoring",
    "Quarterly rescoring",
    "Sales enablement materials",
  ];

  const faqs = [
    { q: "How long does the sprint take?", a: "The target delivery window is 7 business days from the time we receive your data. Complex datasets or incomplete CRM records may extend the timeline slightly." },
    { q: "What if our CRM data is incomplete?", a: "We can enrich missing fields using third-party data sources and build a directional scoring model. Incomplete data is common — it doesn't disqualify you from the sprint." },
    { q: "Is this only for software companies?", a: "No. The ICP Intelligence Sprint works for any B2B company with a defined customer base — software, services, consulting, manufacturing, financial services, and more." },
    { q: "What's the minimum CRM size needed?", a: "We recommend at least 200–500 customer or prospect records for meaningful pattern detection. Smaller datasets can still yield directional insights." },
    { q: "Do we keep the data and deliverables?", a: "Yes. All deliverables, reports, and scored outputs are yours to keep. We do not retain or resell your customer data." },
  ];

  return (
    <>
      <div className="min-h-screen bg-[#060612] text-white">

        {/* ── SEO Meta (injected via document title trick) ── */}

        {/* ── HERO ──────────────────────────────────────────────────────────── */}
        <section className="relative overflow-hidden pt-28 pb-20 px-4">
          {/* Background glow */}
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute top-0 left-1/4 w-[600px] h-[600px] rounded-full bg-blue-600/8 blur-[120px]" />
            <div className="absolute top-20 right-1/4 w-[400px] h-[400px] rounded-full bg-amber-500/6 blur-[100px]" />
            {/* Grid */}
            <div className="absolute inset-0" style={{
              backgroundImage: "linear-gradient(rgba(59,130,246,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(59,130,246,0.04) 1px, transparent 1px)",
              backgroundSize: "80px 80px"
            }} />
          </div>

          <div className="relative max-w-7xl mx-auto">
            {/* Flagship badge */}
            <div className="flex justify-center mb-8">
              <div className="inline-flex items-center gap-3 bg-amber-500/10 border border-amber-500/30 rounded-full px-5 py-2.5">
                <Star className="w-4 h-4 text-amber-400 fill-amber-400" />
                <span className="text-amber-300 font-bold text-sm tracking-wide">Flagship Product</span>
                <span className="w-px h-4 bg-amber-500/40" />
                <span className="text-amber-400/80 text-sm">7-Day Sprint</span>
                <span className="w-px h-4 bg-amber-500/40" />
                <span className="text-amber-300 font-bold text-sm">Starting at $20,000</span>
              </div>
            </div>

            <div className="grid lg:grid-cols-2 gap-16 items-center">
              {/* Left: Copy */}
              <div>
                <div className="inline-flex items-center gap-2 bg-blue-500/10 border border-blue-500/20 rounded-full px-4 py-1.5 mb-6">
                  <Target className="w-3.5 h-3.5 text-blue-400" />
                  <span className="text-blue-300 text-xs font-semibold tracking-widest uppercase">ICP Intelligence Sprint™</span>
                </div>

                <h1 className="text-5xl lg:text-6xl font-black leading-[1.05] mb-6" style={{ fontFamily: "'Noto Sans', sans-serif" }}>
                  Find the Top{" "}
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-orange-500">1%</span>{" "}
                  of Customers You Should Actually Be{" "}
                  <span className="text-blue-400">Selling To.</span>
                </h1>

                <p className="text-lg text-slate-300 leading-relaxed mb-8 max-w-xl">
                  Most companies think they know their ICP. Their churn data usually tells a different story.
                  We analyze your customers, churn history, CRM, and market list to identify the accounts
                  most likely to buy, stay, expand, and generate real ROI.
                </p>

                <div className="flex flex-wrap gap-4 mb-10">
                  <a href="#cta"
                    className="inline-flex items-center gap-2 bg-gradient-to-r from-amber-500 to-orange-500 text-white font-bold px-8 py-4 rounded-xl hover:opacity-90 transition-all shadow-[0_0_30px_rgba(245,158,11,0.3)]">
                    Book a 1-Hour ICP Review
                    <ArrowRight className="w-4 h-4" />
                  </a>
                  <a href="#how-it-works"
                    className="inline-flex items-center gap-2 border border-slate-600 text-slate-300 font-semibold px-8 py-4 rounded-xl hover:border-blue-500 hover:text-blue-300 transition-all">
                    See How the Sprint Works
                    <ChevronRight className="w-4 h-4" />
                  </a>
                </div>

                {/* Trust signals */}
                <div className="flex flex-wrap gap-6 text-sm text-slate-400">
                  {[
                    { icon: <Clock className="w-4 h-4 text-blue-400" />, text: "7-Day Delivery" },
                    { icon: <Shield className="w-4 h-4 text-emerald-400" />, text: "Data Stays Yours" },
                    { icon: <Award className="w-4 h-4 text-amber-400" />, text: "30+ Years ROI-First Selling" },
                  ].map(({ icon, text }) => (
                    <div key={text} className="flex items-center gap-2">{icon}<span>{text}</span></div>
                  ))}
                </div>
              </div>

              {/* Right: Visual */}
              <div className="flex flex-col items-center gap-8">
                <FunnelVisual />
                {/* Tier cards */}
                <div className="grid grid-cols-3 gap-3 w-full">
                  {[
                    { tier: "Top 1%", label: "Priority Accounts", color: "from-amber-500/20 to-orange-500/10", border: "border-amber-500/40", text: "text-amber-400", count: "200" },
                    { tier: "Top 5%", label: "High-Probability", color: "from-blue-500/20 to-blue-600/10", border: "border-blue-500/40", text: "text-blue-400", count: "1,000" },
                    { tier: "Top 10%", label: "Expansion List", color: "from-emerald-500/20 to-emerald-600/10", border: "border-emerald-500/40", text: "text-emerald-400", count: "2,000" },
                  ].map(({ tier, label, color, border, text, count }) => (
                    <div key={tier} className={`bg-gradient-to-b ${color} border ${border} rounded-xl p-4 text-center`}>
                      <div className={`text-xl font-black ${text}`}>{tier}</div>
                      <div className="text-2xl font-black text-white mt-1">{count}</div>
                      <div className="text-xs text-slate-400 mt-1">{label}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── PROBLEM ───────────────────────────────────────────────────────── */}
        <section className="py-24 px-4 bg-[#080a1a]">
          <div className="max-w-7xl mx-auto">
            <div className="max-w-3xl mx-auto text-center mb-16">
              <div className="inline-flex items-center gap-2 bg-red-500/10 border border-red-500/20 rounded-full px-4 py-1.5 mb-6">
                <AlertTriangle className="w-3.5 h-3.5 text-red-400" />
                <span className="text-red-300 text-xs font-semibold tracking-widest uppercase">The Problem</span>
              </div>
              <h2 className="text-4xl lg:text-5xl font-black mb-6 leading-tight">
                Your CRM Is Full of Prospects.{" "}
                <span className="text-red-400">But Most of Them Should Never Be Sold To.</span>
              </h2>
              <p className="text-slate-300 text-lg">
                Many companies waste years selling to the wrong people — and never realize it until the churn data arrives.
              </p>
            </div>

            <div className="grid lg:grid-cols-2 gap-16 items-start">
              {/* Left: Wrong customers */}
              <div>
                <h3 className="text-xl font-bold text-white mb-6">Companies waste time on customers who:</h3>
                <div className="space-y-3">
                  {[
                    "Churn quickly after signing",
                    "Require excessive customization",
                    "Like the idea but never buy",
                    "Look good as logos but never become profitable",
                    "Create support burden instead of growth",
                  ].map(item => (
                    <div key={item} className="flex items-start gap-3 bg-red-500/5 border border-red-500/15 rounded-xl p-4">
                      <div className="w-5 h-5 rounded-full bg-red-500/20 border border-red-500/40 flex items-center justify-center flex-shrink-0 mt-0.5">
                        <div className="w-2 h-0.5 bg-red-400 rounded" />
                      </div>
                      <span className="text-slate-300">{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right: Surface vs deep ICP */}
              <div>
                <h3 className="text-xl font-bold text-white mb-6">Most teams define ICP with surface-level filters:</h3>
                <div className="grid grid-cols-2 gap-3 mb-8">
                  {["Industry", "Company Size", "Revenue", "Headcount", "Geography"].map(f => (
                    <div key={f} className="bg-slate-800/50 border border-slate-700/50 rounded-xl p-3 text-center text-slate-400 text-sm line-through decoration-red-500/60">{f}</div>
                  ))}
                </div>
                <div className="bg-blue-500/10 border border-blue-500/30 rounded-2xl p-6">
                  <div className="text-blue-300 font-bold mb-4">The real ICP questions are deeper:</div>
                  <div className="space-y-2">
                    {[
                      "Who buys fastest?",
                      "Who pays gladly?",
                      "Who stays?",
                      "Who expands?",
                      "Who needs the least convincing?",
                      "Who gets measurable ROI from your product?",
                    ].map(q => (
                      <div key={q} className="flex items-center gap-2 text-sm text-slate-300">
                        <CheckCircle className="w-4 h-4 text-blue-400 flex-shrink-0" />
                        {q}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── SOLUTION ──────────────────────────────────────────────────────── */}
        <section className="py-24 px-4">
          <div className="max-w-7xl mx-auto">
            <div className="max-w-3xl mx-auto text-center mb-16">
              <div className="inline-flex items-center gap-2 bg-blue-500/10 border border-blue-500/20 rounded-full px-4 py-1.5 mb-6">
                <Zap className="w-3.5 h-3.5 text-blue-400" />
                <span className="text-blue-300 text-xs font-semibold tracking-widest uppercase">The Solution</span>
              </div>
              <h2 className="text-4xl lg:text-5xl font-black mb-6">
                The <span className="text-blue-400">ICP Intelligence Sprint™</span>
              </h2>
              <p className="text-slate-300 text-lg">
                A structured analysis of your customer and prospect universe to identify which accounts are truly worth pursuing.
              </p>
            </div>

            <div className="grid lg:grid-cols-2 gap-16 items-start">
              {/* We analyze */}
              <div>
                <h3 className="text-xl font-bold text-white mb-6">We analyze:</h3>
                <div className="grid grid-cols-2 gap-3">
                  {[
                    "Current customers", "Past customers", "Churned customers", "Best customers",
                    "CRM prospects", "Revenue history", "Deal size", "Sales cycle length",
                    "Expansion potential", "Industry patterns", "Business model patterns", "Fit & friction signals",
                  ].map(item => (
                    <div key={item} className="flex items-center gap-2 bg-[#0d1428] border border-slate-700/50 rounded-lg p-3 text-sm text-slate-300">
                      <div className="w-1.5 h-1.5 rounded-full bg-blue-400 flex-shrink-0" />
                      {item}
                    </div>
                  ))}
                </div>
              </div>

              {/* Output tiers */}
              <div>
                <h3 className="text-xl font-bold text-white mb-6">Output: A ranked map of your real market</h3>
                <div className="space-y-4">
                  {[
                    { tier: "Top 1%", label: "Immediate priority accounts", color: "amber", icon: <Star className="w-5 h-5" /> },
                    { tier: "Top 5%", label: "High-probability targets", color: "blue", icon: <TrendingUp className="w-5 h-5" /> },
                    { tier: "Top 10%", label: "Secondary expansion list", color: "emerald", icon: <Layers className="w-5 h-5" /> },
                    { tier: "Low-Fit Segments", label: "Stop wasting time here", color: "red", icon: <AlertTriangle className="w-5 h-5" /> },
                  ].map(({ tier, label, color, icon }) => (
                    <div key={tier} className={`flex items-center gap-4 bg-${color}-500/10 border border-${color}-500/30 rounded-xl p-5`}>
                      <div className={`w-10 h-10 rounded-xl bg-${color}-500/20 flex items-center justify-center text-${color}-400 flex-shrink-0`}>
                        {icon}
                      </div>
                      <div>
                        <div className={`font-bold text-${color}-400`}>{tier}</div>
                        <div className="text-slate-300 text-sm">{label}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── CORE IDEA ─────────────────────────────────────────────────────── */}
        <section className="py-24 px-4 bg-[#080a1a]">
          <div className="max-w-7xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div>
                <div className="inline-flex items-center gap-2 bg-amber-500/10 border border-amber-500/20 rounded-full px-4 py-1.5 mb-6">
                  <Brain className="w-3.5 h-3.5 text-amber-400" />
                  <span className="text-amber-300 text-xs font-semibold tracking-widest uppercase">Core Intelligence</span>
                </div>
                <h2 className="text-4xl lg:text-5xl font-black mb-6 leading-tight">
                  Your Best Customers Leave{" "}
                  <span className="text-amber-400">Fingerprints.</span>
                </h2>
                <p className="text-slate-300 text-lg mb-8">
                  The goal is to find the common patterns across the customers that generated the strongest outcomes —
                  then use those patterns to score the rest of your CRM and market.
                </p>
                <div className="space-y-3">
                  {[
                    "Bought quickly with minimal friction",
                    "Stayed longer and renewed consistently",
                    "Had lower churn and fewer support escalations",
                    "Needed less discounting to close",
                    "Expanded their contract over time",
                    "Generated the strongest measurable ROI",
                    "Were easiest for sales and CS to support",
                  ].map(item => (
                    <div key={item} className="flex items-center gap-3 text-slate-300">
                      <CheckCircle className="w-4 h-4 text-amber-400 flex-shrink-0" />
                      {item}
                    </div>
                  ))}
                </div>
              </div>
              <div className="flex justify-center">
                <FingerprintVisual />
              </div>
            </div>
          </div>
        </section>

        {/* ── HOW IT WORKS ──────────────────────────────────────────────────── */}
        <section id="how-it-works" className="py-24 px-4">
          <div className="max-w-7xl mx-auto">
            <div className="max-w-3xl mx-auto text-center mb-16">
              <div className="inline-flex items-center gap-2 bg-blue-500/10 border border-blue-500/20 rounded-full px-4 py-1.5 mb-6">
                <Activity className="w-3.5 h-3.5 text-blue-400" />
                <span className="text-blue-300 text-xs font-semibold tracking-widest uppercase">The Process</span>
              </div>
              <h2 className="text-4xl lg:text-5xl font-black mb-4">
                How the <span className="text-blue-400">7-Day Sprint</span> Works
              </h2>
              <p className="text-slate-400">A structured, repeatable process from intake to ranked output.</p>
            </div>

            <div className="relative">
              {/* Vertical connector */}
              <div className="absolute left-[2.25rem] top-8 bottom-8 w-px bg-gradient-to-b from-blue-500/40 via-amber-500/30 to-emerald-500/20 hidden lg:block" />

              <div className="space-y-6">
                {steps.map((step, i) => (
                  <div key={step.n} className="flex gap-6 items-start group">
                    {/* Step number */}
                    <div className="flex-shrink-0 w-18 flex flex-col items-center">
                      <div className={`w-12 h-12 rounded-xl flex items-center justify-center font-black text-sm border-2 transition-all
                        ${i < 3 ? "bg-blue-500/20 border-blue-500/50 text-blue-400" :
                          i < 5 ? "bg-amber-500/20 border-amber-500/50 text-amber-400" :
                          "bg-emerald-500/20 border-emerald-500/50 text-emerald-400"}`}>
                        {step.n}
                      </div>
                    </div>
                    {/* Content */}
                    <div className="flex-1 bg-[#0d1428] border border-slate-700/50 rounded-2xl p-6 group-hover:border-blue-500/30 transition-all">
                      <div className="flex items-center gap-3 mb-3">
                        <div className="text-blue-400">{step.icon}</div>
                        <h3 className="text-lg font-bold text-white">{step.title}</h3>
                      </div>
                      <p className="text-slate-400 leading-relaxed">{step.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ── WHAT WE NEED ──────────────────────────────────────────────────── */}
        <section className="py-24 px-4 bg-[#080a1a]">
          <div className="max-w-7xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-16 items-start">
              <div>
                <div className="inline-flex items-center gap-2 bg-slate-500/10 border border-slate-500/20 rounded-full px-4 py-1.5 mb-6">
                  <FileText className="w-3.5 h-3.5 text-slate-400" />
                  <span className="text-slate-300 text-xs font-semibold tracking-widest uppercase">Data Requirements</span>
                </div>
                <h2 className="text-4xl font-black mb-6">
                  What We Need <span className="text-blue-400">From You</span>
                </h2>
                <p className="text-slate-400 mb-8">
                  The more complete your data, the more precise the output. But we can work with what you have.
                </p>
                <div className="space-y-3">
                  {needFromClient.map((item, i) => (
                    <div key={item} className="flex items-center gap-3 bg-[#0d1428] border border-slate-700/40 rounded-xl p-4">
                      <div className="w-6 h-6 rounded-full bg-blue-500/20 border border-blue-500/30 flex items-center justify-center text-blue-400 text-xs font-bold flex-shrink-0">
                        {i + 1}
                      </div>
                      <span className="text-slate-300 text-sm">{item}</span>
                    </div>
                  ))}
                </div>
                <div className="mt-6 bg-blue-500/10 border border-blue-500/20 rounded-xl p-4 text-sm text-blue-300">
                  <strong>Note:</strong> If your CRM data is incomplete, we can enrich missing fields and build a directional scoring model.
                </div>
              </div>

              {/* What you receive */}
              <div>
                <div className="inline-flex items-center gap-2 bg-emerald-500/10 border border-emerald-500/20 rounded-full px-4 py-1.5 mb-6">
                  <Award className="w-3.5 h-3.5 text-emerald-400" />
                  <span className="text-emerald-300 text-xs font-semibold tracking-widest uppercase">Deliverables</span>
                </div>
                <h2 className="text-4xl font-black mb-6">
                  What You <span className="text-emerald-400">Receive</span>
                </h2>
                <p className="text-slate-400 mb-8">
                  Nine concrete deliverables delivered within 7 business days.
                </p>
                <div className="space-y-3">
                  {deliverables.map((item, i) => (
                    <div key={item} className="flex items-center gap-4 bg-emerald-500/5 border border-emerald-500/20 rounded-xl p-4">
                      <div className="w-8 h-8 rounded-lg bg-emerald-500/20 flex items-center justify-center text-emerald-400 font-bold text-sm flex-shrink-0">
                        {i + 1}
                      </div>
                      <span className="text-slate-200 font-medium">{item}</span>
                      <CheckCircle className="w-4 h-4 text-emerald-400 ml-auto flex-shrink-0" />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── ROI SECTION ───────────────────────────────────────────────────── */}
        <section className="py-24 px-4">
          <div className="max-w-7xl mx-auto">
            <div className="max-w-3xl mx-auto text-center mb-16">
              <div className="inline-flex items-center gap-2 bg-amber-500/10 border border-amber-500/20 rounded-full px-4 py-1.5 mb-6">
                <DollarSign className="w-3.5 h-3.5 text-amber-400" />
                <span className="text-amber-300 text-xs font-semibold tracking-widest uppercase">Return on Investment</span>
              </div>
              <h2 className="text-4xl lg:text-5xl font-black mb-6">
                Why a <span className="text-amber-400">$20,000</span> ICP Sprint Can Pay for Itself Fast
              </h2>
            </div>

            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div>
                <p className="text-slate-300 text-lg mb-8 leading-relaxed">
                  When a software company with a $100,000 average contract value improves its targeting from
                  broad outreach to the top 1% of its market — even a modest improvement in close rate can
                  generate multiples of the sprint investment.
                </p>
                <div className="space-y-6">
                  {[
                    { label: "Before Sprint", items: ["20,000 accounts treated equally", "2% close rate from broad outreach", "Sales team spread thin", "High churn from poor-fit customers"], color: "red" },
                    { label: "After Sprint", items: ["200 priority accounts identified", "Higher urgency and fit scores", "Sales team focused on top targets", "Stronger ROI and retention"], color: "emerald" },
                  ].map(({ label, items, color }) => (
                    <div key={label} className={`bg-${color}-500/5 border border-${color}-500/20 rounded-2xl p-6`}>
                      <div className={`text-${color}-400 font-bold mb-4`}>{label}</div>
                      <div className="space-y-2">
                        {items.map(item => (
                          <div key={item} className="flex items-center gap-2 text-sm text-slate-300">
                            <div className={`w-1.5 h-1.5 rounded-full bg-${color}-400 flex-shrink-0`} />
                            {item}
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="flex justify-center">
                <ROIVisual />
              </div>
            </div>
          </div>
        </section>

        {/* ── PRICING ───────────────────────────────────────────────────────── */}
        <section className="py-24 px-4 bg-[#080a1a]">
          <div className="max-w-5xl mx-auto">
            <div className="max-w-3xl mx-auto text-center mb-16">
              <div className="inline-flex items-center gap-2 bg-blue-500/10 border border-blue-500/20 rounded-full px-4 py-1.5 mb-6">
                <PieChart className="w-3.5 h-3.5 text-blue-400" />
                <span className="text-blue-300 text-xs font-semibold tracking-widest uppercase">Pricing</span>
              </div>
              <h2 className="text-4xl lg:text-5xl font-black mb-4">Simple Sprint Pricing</h2>
              <p className="text-slate-400">One engagement. One clear deliverable. One decision.</p>
            </div>

            <div className="grid lg:grid-cols-3 gap-8 items-start">
              {/* Main pricing card */}
              <div className="lg:col-span-2 bg-gradient-to-br from-[#0d1428] to-[#0a0f22] border-2 border-blue-500/40 rounded-3xl p-8 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-64 h-64 bg-blue-600/5 rounded-full blur-3xl pointer-events-none" />
                <div className="relative">
                  <div className="flex items-start justify-between mb-6">
                    <div>
                      <div className="text-xs font-bold text-blue-400 uppercase tracking-widest mb-2">ICP Intelligence Sprint™</div>
                      <div className="text-5xl font-black text-white">$20,000</div>
                      <div className="text-slate-400 mt-1">starting price · 7-day delivery target</div>
                    </div>
                    <div className="bg-amber-500/20 border border-amber-500/40 rounded-xl px-3 py-2 text-amber-400 font-bold text-sm">
                      Flagship
                    </div>
                  </div>

                  <div className="h-px bg-slate-700/50 mb-6" />

                  <div className="text-sm font-bold text-slate-300 uppercase tracking-widest mb-4">Includes</div>
                  <div className="grid grid-cols-2 gap-3 mb-8">
                    {[
                      "Data intake & ICP workshop",
                      "Customer pattern analysis",
                      "Churn review & bad-fit analysis",
                      "CRM / TAM scoring",
                      "Top 1%, 5%, 10% ranked output",
                      "Executive recommendations",
                      "GTM action plan",
                      "7-day sprint delivery target",
                    ].map(item => (
                      <div key={item} className="flex items-center gap-2 text-sm text-slate-300">
                        <CheckCircle className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                        {item}
                      </div>
                    ))}
                  </div>

                  <a href="#cta"
                    className="inline-flex items-center gap-2 w-full justify-center bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-500 hover:to-blue-600 text-white font-bold px-8 py-4 rounded-xl transition-all shadow-[0_0_30px_rgba(59,130,246,0.2)]">
                    Book My ICP Review
                    <ArrowRight className="w-4 h-4" />
                  </a>
                </div>
              </div>

              {/* Add-ons card */}
              <div className="bg-[#0d1428] border border-slate-700/50 rounded-3xl p-6">
                <div className="text-sm font-bold text-slate-300 uppercase tracking-widest mb-6">Optional Add-Ons</div>
                <div className="space-y-3">
                  {addOns.map(item => (
                    <div key={item} className="flex items-center gap-3 text-sm text-slate-400 py-2 border-b border-slate-800/50">
                      <ChevronRight className="w-4 h-4 text-blue-400 flex-shrink-0" />
                      {item}
                    </div>
                  ))}
                </div>
                <div className="mt-6 text-xs text-slate-500">
                  Add-on pricing provided during ICP review consultation.
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── POSITIONING ───────────────────────────────────────────────────── */}
        <section className="py-24 px-4">
          <div className="max-w-5xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 bg-purple-500/10 border border-purple-500/20 rounded-full px-4 py-1.5 mb-6">
              <Briefcase className="w-3.5 h-3.5 text-purple-400" />
              <span className="text-purple-300 text-xs font-semibold tracking-widest uppercase">Strategic Positioning</span>
            </div>
            <h2 className="text-4xl lg:text-5xl font-black mb-6">
              Before You Spend More on Marketing,{" "}
              <span className="text-purple-400">Know Who You Should Be Marketing To.</span>
            </h2>
            <p className="text-slate-300 text-xl mb-12 max-w-3xl mx-auto">
              Most companies try to fix growth by adding more ads, more emails, more SDRs, more tools, more campaigns.
              But if the ICP is wrong, all of that just scales waste.
            </p>

            <div className="grid md:grid-cols-2 gap-6 text-left max-w-3xl mx-auto">
              <div className="bg-red-500/5 border border-red-500/20 rounded-2xl p-6">
                <div className="text-red-400 font-bold mb-4">Scaling Without ICP Clarity</div>
                <div className="space-y-2">
                  {["More ads → more wasted spend", "More emails → more unsubscribes", "More SDRs → more bad-fit demos", "More tools → more noise"].map(i => (
                    <div key={i} className="flex items-center gap-2 text-sm text-slate-400">
                      <div className="w-1.5 h-1.5 rounded-full bg-red-400 flex-shrink-0" />{i}
                    </div>
                  ))}
                </div>
              </div>
              <div className="bg-emerald-500/5 border border-emerald-500/20 rounded-2xl p-6">
                <div className="text-emerald-400 font-bold mb-4">Fix the Targeting Layer First</div>
                <div className="space-y-2">
                  {["Focused outreach → higher reply rates", "Right accounts → faster closes", "Better fit → lower churn", "Clearer ICP → stronger positioning"].map(i => (
                    <div key={i} className="flex items-center gap-2 text-sm text-slate-300">
                      <CheckCircle className="w-4 h-4 text-emerald-400 flex-shrink-0" />{i}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── WHY HAWKTECH ──────────────────────────────────────────────────── */}
        <section className="py-24 px-4 bg-[#080a1a]">
          <div className="max-w-7xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div>
                <div className="inline-flex items-center gap-2 bg-amber-500/10 border border-amber-500/20 rounded-full px-4 py-1.5 mb-6">
                  <Award className="w-3.5 h-3.5 text-amber-400" />
                  <span className="text-amber-300 text-xs font-semibold tracking-widest uppercase">Why Better Business Partners</span>
                </div>
                <h2 className="text-4xl lg:text-5xl font-black mb-6 leading-tight">
                  Built From{" "}
                  <span className="text-amber-400">30+ Years</span>{" "}
                  of ROI-First Selling and Decisioning Logic.
                </h2>
                <p className="text-slate-300 text-lg mb-8">
                  Our approach is grounded in the same logic that drives enterprise revenue decisions —
                  not marketing theory, but actual customer economics and fit analysis.
                </p>
                <div className="bg-blue-500/10 border border-blue-500/20 rounded-2xl p-6">
                  <div className="text-blue-300 font-bold mb-2">The goal is simple:</div>
                  <div className="text-white text-xl font-black">
                    "Find the accounts where your product creates the strongest business case."
                  </div>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                {[
                  { label: "ROI-First Qualification", icon: <DollarSign className="w-5 h-5" />, color: "amber" },
                  { label: "ICP Fit Analysis", icon: <Target className="w-5 h-5" />, color: "blue" },
                  { label: "Customer Economics", icon: <TrendingUp className="w-5 h-5" />, color: "emerald" },
                  { label: "Churn Pattern Review", icon: <Activity className="w-5 h-5" />, color: "red" },
                  { label: "Market Prioritization", icon: <BarChart3 className="w-5 h-5" />, color: "purple" },
                  { label: "Data Normalization", icon: <Database className="w-5 h-5" />, color: "blue" },
                  { label: "Opportunity Scoring", icon: <Star className="w-5 h-5" />, color: "amber" },
                  { label: "30+ Years Experience", icon: <Award className="w-5 h-5" />, color: "emerald" },
                ].map(({ label, icon, color }) => (
                  <div key={label} className={`bg-${color}-500/10 border border-${color}-500/20 rounded-xl p-4 flex items-center gap-3`}>
                    <div className={`text-${color}-400`}>{icon}</div>
                    <span className="text-slate-300 text-sm font-medium">{label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ── FAQ ───────────────────────────────────────────────────────────── */}
        <section className="py-24 px-4">
          <div className="max-w-3xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-black mb-4">Common Questions</h2>
              <p className="text-slate-400">Answers to what executives typically ask before booking.</p>
            </div>
            <div className="space-y-3">
              {faqs.map((faq, i) => (
                <div key={i} className="bg-[#0d1428] border border-slate-700/50 rounded-2xl overflow-hidden">
                  <button
                    onClick={() => setOpenFaq(openFaq === i ? null : i)}
                    className="w-full flex items-center justify-between p-6 text-left hover:bg-slate-800/30 transition-colors">
                    <span className="font-semibold text-white">{faq.q}</span>
                    <ChevronDown className={`w-5 h-5 text-slate-400 transition-transform ${openFaq === i ? "rotate-180" : ""}`} />
                  </button>
                  {openFaq === i && (
                    <div className="px-6 pb-6 text-slate-400 leading-relaxed border-t border-slate-700/30 pt-4">
                      {faq.a}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── CTA + LEAD FORM ───────────────────────────────────────────────── */}
        <section id="cta" className="py-24 px-4 bg-[#080a1a]">
          <div className="max-w-5xl mx-auto">
            <div className="max-w-3xl mx-auto text-center mb-12">
              <div className="inline-flex items-center gap-2 bg-amber-500/10 border border-amber-500/20 rounded-full px-4 py-1.5 mb-6">
                <Target className="w-3.5 h-3.5 text-amber-400" />
                <span className="text-amber-300 text-xs font-semibold tracking-widest uppercase">Get Started</span>
              </div>
              <h2 className="text-4xl lg:text-5xl font-black mb-6">
                Want to Know Who Your{" "}
                <span className="text-amber-400">Top 1%</span>{" "}
                Really Is?
              </h2>
              <p className="text-slate-300 text-lg">
                Book a 1-hour ICP review. We'll look at your market, your current customer assumptions,
                and whether an ICP Intelligence Sprint makes sense for your business.
              </p>
            </div>

            <div className="bg-gradient-to-br from-[#0d1428] to-[#0a0f22] border border-blue-500/20 rounded-3xl p-8 lg:p-12">
              {submitted ? (
                <div className="text-center py-12">
                  <div className="w-16 h-16 rounded-full bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center mx-auto mb-6">
                    <CheckCircle className="w-8 h-8 text-emerald-400" />
                  </div>
                  <h3 className="text-2xl font-black text-white mb-3">Request Received</h3>
                  <p className="text-slate-400 mb-6">We'll review your information and reach out within 1 business day to schedule your ICP review.</p>
                  <div className="text-slate-400 text-sm">Prefer to text? <a href="sms:+18016248688" className="text-blue-400 hover:underline">801-624-8688</a></div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    {[
                      { key: "name", label: "Full Name", placeholder: "Jane Smith", type: "text", required: true },
                      { key: "company", label: "Company", placeholder: "Acme Corp", type: "text", required: true },
                      { key: "website", label: "Website", placeholder: "https://yourcompany.com", type: "url", required: false },
                      { key: "industry", label: "Industry", placeholder: "B2B SaaS, Services, etc.", type: "text", required: true },
                      { key: "crmSize", label: "Approximate CRM Size", placeholder: "e.g. 5,000 contacts", type: "text", required: false },
                      { key: "acv", label: "Average Contract Value", placeholder: "e.g. $50,000", type: "text", required: false },
                      { key: "email", label: "Email", placeholder: "jane@company.com", type: "email", required: true },
                      { key: "phone", label: "Phone / Text", placeholder: "801-624-8688", type: "tel", required: false },
                    ].map(({ key, label, placeholder, type, required }) => (
                      <div key={key}>
                        <label className="block text-sm font-semibold text-slate-300 mb-2">
                          {label}{required && <span className="text-amber-400 ml-1">*</span>}
                        </label>
                        <input
                          type={type}
                          placeholder={placeholder}
                          required={required}
                          value={(formData as any)[key]}
                          onChange={e => setFormData(prev => ({ ...prev, [key]: e.target.value }))}
                          className="w-full bg-[#060612] border border-slate-700/60 rounded-xl px-4 py-3 text-white placeholder-slate-600 focus:outline-none focus:border-blue-500/60 transition-colors text-sm"
                        />
                      </div>
                    ))}
                  </div>

                  {/* ICP description — full width */}
                  <div>
                    <label className="block text-sm font-semibold text-slate-300 mb-2">
                      Current ICP Description <span className="text-slate-500">(optional)</span>
                    </label>
                    <textarea
                      placeholder="Briefly describe who you currently target — industry, size, role, etc."
                      rows={3}
                      value={formData.icp}
                      onChange={e => setFormData(prev => ({ ...prev, icp: e.target.value }))}
                      className="w-full bg-[#060612] border border-slate-700/60 rounded-xl px-4 py-3 text-white placeholder-slate-600 focus:outline-none focus:border-blue-500/60 transition-colors text-sm resize-none"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-slate-300 mb-2">Message</label>
                    <textarea
                      placeholder="Tell us about your current sales challenges, CRM state, or what you're hoping to learn..."
                      rows={4}
                      value={formData.message}
                      onChange={e => setFormData(prev => ({ ...prev, message: e.target.value }))}
                      className="w-full bg-[#060612] border border-slate-700/60 rounded-xl px-4 py-3 text-white placeholder-slate-600 focus:outline-none focus:border-blue-500/60 transition-colors text-sm resize-none"
                    />
                  </div>

                  <button type="submit"
                    className="w-full bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-white font-black py-5 rounded-xl text-lg transition-all shadow-[0_0_40px_rgba(245,158,11,0.25)] flex items-center justify-center gap-3">
                    Book My ICP Review
                    <ArrowRight className="w-5 h-5" />
                  </button>

                  <div className="text-center text-sm text-slate-500">
                    Prefer to text? <a href="sms:+18016248688" className="text-blue-400 hover:underline">801-624-8688</a>
                    {" · "}No obligation. We'll confirm within 1 business day.
                  </div>
                </form>
              )}
            </div>
          </div>
        </section>

      </div>
    </>
  );
}
