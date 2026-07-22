/**
 * ICP Scanner — Better Business Partners AI Growth Lab
 * The centerpiece tool: scan a URL → discover missed audiences → prioritize ICPs
 * → show messaging → offer to build pages / find leads / send outreach
 *
 * 4-Step Funnel:
 * Step 1: URL input + email capture
 * Step 2: Scanning animation
 * Step 3: Results — current audiences + missed markets ranked by priority
 * Step 4: Action menu — Build pages / Find lookalikes / Send outreach / Try free
 */
import { useState, useRef, useEffect } from "react";
import { useLocation } from "wouter";
import { Link } from "wouter";
import { trpc } from "@/lib/trpc";
import {
  Search, ArrowRight, CheckCircle, AlertCircle, Zap, Globe,
  Users, Target, TrendingUp, Mail, Bot, Rocket, Star,
  ChevronDown, ChevronUp, Sparkles, BarChart3, Building2,
  Phone, ExternalLink, Lock, RefreshCw, Copy
} from "lucide-react";
import AuditROIPanel from "@/components/AuditROIPanel";

// ── Types ─────────────────────────────────────────────────────────────────────
interface CurrentAudience {
  name: string;
  description: string;
  howServed: string;
}
interface MissedAudience {
  name: string;
  description: string;
  opportunity: string;
  urgency: "high" | "medium" | "low";
  estimatedMarketSize: string;
}
interface LandingPageRec {
  audienceName: string;
  headline: string;
  subheadline: string;
  painPoint: string;
  valueProposition: string;
  cta: string;
}
interface AgentIdea {
  name: string;
  type: string;
  description: string;
  audienceServed: string;
  estimatedROI: string;
  difficulty: "quick-win" | "medium" | "advanced";
  priority: "high" | "medium" | "low";
}
interface BrandData {
  primaryColor: string;
  accentColor: string;
  backgroundColor: string;
  textColor: string;
  fontFamily: string;
  logoUrl: string;
  tagline: string;
}

interface ScanResult {
  businessName: string;
  businessType: string;
  currentAudiences: CurrentAudience[];
  missedAudiences: MissedAudience[];
  landingPageRecommendations: LandingPageRec[];
  agentIdeas: AgentIdea[];
  quickWins: string[];
  overallScore: number;
  scoreBreakdown: {
    audienceCoverage: number;
    messagingClarity: number;
    conversionReadiness: number;
  };
  brandData?: BrandData;
}

// ── Urgency styling ───────────────────────────────────────────────────────────
const urgencyStyle = {
  high: { bg: "rgba(239,68,68,0.1)", border: "rgba(239,68,68,0.3)", color: "#EF4444", label: "HIGH PRIORITY" },
  medium: { bg: "rgba(245,158,11,0.1)", border: "rgba(245,158,11,0.3)", color: "#F59E0B", label: "MEDIUM" },
  low: { bg: "rgba(16,185,129,0.1)", border: "rgba(16,185,129,0.3)", color: "#10B981", label: "GROWTH OPP" },
};

// ── Score ring ────────────────────────────────────────────────────────────────
function ScoreRing({ score, label, color }: { score: number; label: string; color: string }) {
  const r = 28;
  const circ = 2 * Math.PI * r;
  const dash = (score / 100) * circ;
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 6 }}>
      <svg width={72} height={72} style={{ transform: "rotate(-90deg)" }}>
        <circle cx={36} cy={36} r={r} fill="none" stroke="#e5e7eb" strokeWidth={5} />
        <circle
          cx={36} cy={36} r={r} fill="none"
          stroke={color} strokeWidth={5}
          strokeDasharray={`${dash} ${circ}`}
          strokeLinecap="round"
          style={{ transition: "stroke-dasharray 1s ease" }}
        />
      </svg>
      <div style={{ marginTop: -52, fontFamily: "'Plus Jakarta Sans',sans-serif", fontWeight: 800, fontSize: 18, color: "#111827", textAlign: "center", lineHeight: 1 }}>
        {score}
      </div>
      <div style={{ marginTop: 26, fontFamily: "'Plus Jakarta Sans',sans-serif", fontSize: 11, color: "#6b7280", textAlign: "center", letterSpacing: "0.04em" }}>
        {label}
      </div>
    </div>
  );
}

// ── Main Component ────────────────────────────────────────────────────────────
export default function ICPScanner() {
  const [url, setUrl] = useState("");
  const [email, setEmail] = useState("");
  const [step, setStep] = useState<"input" | "scanning" | "results" | "action">("input");
  const [result, setResult] = useState<ScanResult | null>(null);
  const [expandedMissed, setExpandedMissed] = useState<number | null>(0);
  const [expandedLP, setExpandedLP] = useState<number | null>(null);
  const [selectedAction, setSelectedAction] = useState<string | null>(null);
  const [buildingAgent, setBuildingAgent] = useState<string | null>(null);
  const [builtAgent, setBuiltAgent] = useState<{ agentSlug: string; agentName: string; hostedUrl: string; primaryColor: string } | null>(null);
  const [showAgentModal, setShowAgentModal] = useState(false);
  const [buildingSamplePage, setBuildingSamplePage] = useState(false);
  const [samplePageSlug, setSamplePageSlug] = useState<string | null>(null);
  const [autoPageGenerating, setAutoPageGenerating] = useState(false);
  const [autoPageSlug, setAutoPageSlug] = useState<string | null>(null);
  const [autoPageError, setAutoPageError] = useState(false);
  const autoPageRef = useRef<boolean>(false); // prevent double-fire
  const [, navigate] = useLocation();
  const [scanProgress, setScanProgress] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const progressRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const scanMutation = trpc.icpScanner.scan.useMutation({
    onSuccess: (data) => {
      if (progressRef.current) clearInterval(progressRef.current);
      setScanProgress(100);
      const scanData = data as unknown as ScanResult;
      // Auto-trigger sample page generation in background immediately
      if (!autoPageRef.current && email.trim() && scanData.missedAudiences?.[0]) {
        autoPageRef.current = true;
        setAutoPageGenerating(true);
        const normalizedUrl = (data as { url?: string }).url || url.trim();
        const fullUrl = normalizedUrl.startsWith('http') ? normalizedUrl : `https://${normalizedUrl}`;
        autoSamplePageMutation.mutate({
          businessName: scanData.businessName,
          businessType: scanData.businessType,
          businessUrl: fullUrl,
          topAudience: {
            name: scanData.missedAudiences[0].name,
            description: scanData.missedAudiences[0].description || "",
            estimatedMarketSize: scanData.missedAudiences[0].estimatedMarketSize,
          },
          email: email.trim(),
          brandData: scanData.brandData,
        });
      }
      setTimeout(() => {
        setResult(scanData);
        setStep("results");
      }, 600);
    },
    onError: (err) => {
      if (progressRef.current) clearInterval(progressRef.current);
      setError(err.message || "Scan failed. Please try again.");
      setStep("input");
    },
  });

  const agentGenerateMutation = trpc.agentBuilder.generate.useMutation({
    onSuccess: (data) => {
      setBuildingAgent(null);
      setBuiltAgent({
        agentSlug: data.agentSlug,
        agentName: data.agentName,
        hostedUrl: data.hostedUrl,
        primaryColor: data.primaryColor,
      });
      setShowAgentModal(true);
    },
    onError: () => {
      setBuildingAgent(null);
      alert("Failed to build agent. Please try again.");
    },
  });

  const samplePageMutation = trpc.samplePage.generate.useMutation({
    onSuccess: (data) => {
      // Slug returned instantly — navigate to viewer which handles polling
      setBuildingSamplePage(false);
      setSamplePageSlug(data.pageSlug);
      navigate(`/sample-page/${data.pageSlug}`);
    },
    onError: () => {
      setBuildingSamplePage(false);
      alert("Failed to start page generation. Please try again.");
    },
  });

  // Auto-generate sample page in background (silent, no navigation)
  // The server now returns slug instantly; we poll getStatus until "done"
  const autoSamplePageMutation = trpc.samplePage.generate.useMutation({
    onSuccess: (data) => {
      // Slug returned immediately — start polling for completion
      setAutoPageSlug(data.pageSlug);
      setAutoPageGenerating(true); // still generating in background
    },
    onError: () => {
      setAutoPageGenerating(false);
      setAutoPageError(true);
    },
  });

  // Poll getStatus every 3 seconds while page is generating
  const { data: autoPageStatus } = trpc.samplePage.getStatus.useQuery(
    { slug: autoPageSlug! },
    {
      enabled: !!autoPageSlug && autoPageGenerating,
      refetchInterval: autoPageGenerating ? 3000 : false,
      retry: false,
    }
  );

  // When status becomes "done", stop polling and show the ready banner
  useEffect(() => {
    if (autoPageStatus?.status === "done") {
      setAutoPageGenerating(false);
    } else if (autoPageStatus?.status === "error") {
      setAutoPageGenerating(false);
      setAutoPageError(true);
      setAutoPageSlug(null);
    }
  }, [autoPageStatus?.status]);
  const handleBuildSamplePage = () => {
    if (!result) return;
    const userEmail = email.trim() || window.prompt("Enter your email to receive your free Revenue Page:");
    if (!userEmail || !userEmail.includes("@")) return;
    setBuildingSamplePage(true);
    samplePageMutation.mutate({
      businessName: result.businessName,
      businessType: result.businessType,
      businessUrl: url,
      topAudience: result.missedAudiences?.[0] ? {
        name: result.missedAudiences[0].name,
        description: result.missedAudiences[0].description || "",
        estimatedMarketSize: result.missedAudiences[0].estimatedMarketSize,
        whyTheyBuy: undefined,
        painPoints: undefined,
      } : { name: "your top missed audience", description: "" },
      email: userEmail,
      brandData: result.brandData,
    });
  };
  const handleBuildAgent = (agent: AgentIdea) => {
    if (!result) return;
    const userEmail = email.trim() || window.prompt("Enter your email to receive your free agent link:");
    if (!userEmail || !userEmail.includes("@")) return;
    setBuildingAgent(agent.name);
    agentGenerateMutation.mutate({
      businessName: result.businessName,
      businessType: result.businessType,
      businessUrl: url,
      agentName: agent.name,
      agentType: agent.type,
      agentDescription: agent.description,
      audienceServed: agent.audienceServed,
      email: userEmail,
    });
  };

  const handleScan = () => {
    if (!url.trim()) return;
    setError(null);
    setStep("scanning");
    setScanProgress(0);
    // Animate progress bar
    let p = 0;
    progressRef.current = setInterval(() => {
      p += Math.random() * 8 + 2;
      if (p >= 90) {
        p = 90;
        if (progressRef.current) clearInterval(progressRef.current);
      }
      setScanProgress(Math.min(p, 90));
    }, 400);
    scanMutation.mutate({ url: url.trim(), email: email.trim() || undefined });
  };

  const SCAN_STEPS = [
    "Fetching website content...",
    "Analyzing current messaging...",
    "Identifying existing audiences...",
    "Discovering missed markets...",
    "Generating ICP profiles...",
    "Building landing page briefs...",
    "Scoring opportunity gaps...",
    "Finalizing your report...",
  ];

  return (
    <>
    {/* ── Agent Built Success Modal ── */}
    {showAgentModal && builtAgent && (
      <div style={{ position: "fixed", inset: 0, zIndex: 9999, background: "rgba(0,0,0,0.85)", backdropFilter: "blur(8px)", display: "flex", alignItems: "center", justifyContent: "center", padding: 20 }}>
        <div style={{ background: "#ffffff", border: "1px solid rgba(249,115,22,0.3)", borderRadius: 20, padding: "36px 32px", maxWidth: 480, width: "100%", textAlign: "center" }}>
          <div style={{ width: 64, height: 64, borderRadius: "50%", background: `linear-gradient(135deg, ${builtAgent.primaryColor}, ${builtAgent.primaryColor}99)`, display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 20px", boxShadow: `0 0 30px ${builtAgent.primaryColor}40` }}>
            <Bot size={28} color="#111827" />
          </div>
          <div style={{ fontFamily: "'Plus Jakarta Sans',sans-serif", fontWeight: 800, fontSize: 11, color: "#22C55E", letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: 8 }}>Your Agent is Live!</div>
          <h2 style={{ fontFamily: "'Plus Jakarta Sans',sans-serif", fontWeight: 900, fontSize: 24, color: "#111827", margin: "0 0 10px" }}>{builtAgent.agentName}</h2>
          <p style={{ fontFamily: "'Plus Jakarta Sans',sans-serif", fontSize: 14, color: "#6b7280", margin: "0 0 24px", lineHeight: 1.6 }}>
            Your free AI agent is live and ready to chat. Share the link or embed it on your site right now — no code needed.
          </p>
          <div style={{ background: "#f9fafb", border: "1px solid #e5e7eb", borderRadius: 10, padding: "12px 16px", marginBottom: 20, display: "flex", alignItems: "center", justifyContent: "space-between", gap: 8 }}>
            <span style={{ fontFamily: "'Plus Jakarta Sans',sans-serif", fontSize: 12, color: "#6b7280", wordBreak: "break-all" as const }}>
              {typeof window !== "undefined" ? window.location.origin : ""}{builtAgent.hostedUrl}
            </span>
            <button onClick={() => { navigator.clipboard.writeText(`${typeof window !== "undefined" ? window.location.origin : ""}${builtAgent.hostedUrl}`); }} style={{ background: "none", border: "none", cursor: "pointer", color: "#9ca3af", flexShrink: 0 }}>
              <Copy size={15} />
            </button>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            <a href={builtAgent.hostedUrl} target="_blank" rel="noopener noreferrer" style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 8, background: builtAgent.primaryColor, borderRadius: 12, padding: "14px", color: "#111827", fontFamily: "'Plus Jakarta Sans',sans-serif", fontWeight: 700, fontSize: 15, textDecoration: "none" }}>
              <ExternalLink size={16} /> Open My Agent <ArrowRight size={16} />
            </a>
            <a href={`/request?service=ai-agent&source=icp-scanner&agent=${encodeURIComponent(builtAgent.agentName)}`} style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 8, background: "#f3f4f6", border: "1px solid #d1d5db", borderRadius: 12, padding: "12px", color: "#374151", fontFamily: "'Plus Jakarta Sans',sans-serif", fontWeight: 700, fontSize: 14, textDecoration: "none" }}>
              Transfer to My Site — Free Consultation
            </a>
            <button onClick={() => setShowAgentModal(false)} style={{ background: "none", border: "none", cursor: "pointer", color: "#9ca3af", fontFamily: "'Plus Jakarta Sans',sans-serif", fontSize: 13, padding: "8px" }}>
              Close
            </button>
          </div>
        </div>
      </div>
    )}
    <div style={{ background: "#ffffff", minHeight: "100vh", color: "#111827" }}>
      {/* ── HERO HEADER ────────────────────────────────────────────────── */}
      <div style={{
        background: "linear-gradient(180deg, #fff7f0 0%, #ffffff 100%)",
        borderBottom: "1px solid #e5e7eb",
        padding: "60px 24px 48px",
        textAlign: "center",
        position: "relative",
        overflow: "hidden",
      }}>
        <div style={{
          position: "absolute", top: -80, left: "50%", transform: "translateX(-50%)",
          width: 600, height: 300,
          background: "radial-gradient(ellipse, rgba(249,115,22,0.08) 0%, transparent 70%)",
          pointerEvents: "none",
        }} />
        <div style={{ maxWidth: 700, margin: "0 auto", position: "relative" }}>
          <div style={{
            display: "inline-flex", alignItems: "center", gap: 8,
            background: "rgba(249,115,22,0.08)", border: "1px solid rgba(249,115,22,0.3)",
            borderRadius: 100, padding: "6px 16px", marginBottom: 20,
          }}>
            <Sparkles size={13} color="#F97316" />
            <span style={{ fontFamily: "'Plus Jakarta Sans',sans-serif", fontWeight: 700, fontSize: 12, color: "#F97316", letterSpacing: "0.06em", textTransform: "uppercase" }}>
              AI Growth Lab — Free Tool
            </span>
          </div>
          <h1 style={{ fontFamily: "'Plus Jakarta Sans',sans-serif", fontWeight: 900, fontSize: "clamp(28px,5vw,52px)", lineHeight: 1.1, letterSpacing: "-0.03em", margin: "0 0 16px", color: "#111827" }}>
            Who's Your Business{" "}
            <span style={{ background: "linear-gradient(135deg,#F97316,#fb923c)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
              Missing?
            </span>
          </h1>
          <p style={{ fontFamily: "'Plus Jakarta Sans',sans-serif", fontSize: 18, color: "#4b5563", lineHeight: 1.6, margin: "0 0 8px" }}>
            Paste your website address below. In about 2 minutes, our AI will tell you exactly what types of customers your site is reaching — and more importantly, which types of customers are looking for you but can't find you.
          </p>
          <p style={{ fontFamily: "'Plus Jakarta Sans',sans-serif", fontSize: 14, color: "#ea580c", fontWeight: 600 }}>
            GPS 365 discovered 18 new markets they'd never considered. What will you find?
          </p>
        </div>
      </div>

      <div style={{ maxWidth: 900, margin: "0 auto", padding: "40px 24px 80px" }}>

        {/* ── STEP 1: INPUT ──────────────────────────────────────────────────── */}
        {step === "input" && (
          <div style={{ maxWidth: 640, margin: "0 auto" }}>
            {error && (
              <div style={{ background: "rgba(239,68,68,0.1)", border: "1px solid rgba(239,68,68,0.3)", borderRadius: 12, padding: "14px 18px", marginBottom: 20, display: "flex", alignItems: "center", gap: 10 }}>
                <AlertCircle size={16} color="#EF4444" />
                <span style={{ fontFamily: "'Plus Jakarta Sans',sans-serif", fontSize: 14, color: "#EF4444" }}>{error}</span>
              </div>
            )}
            <div style={{ background: "#ffffff", border: "1px solid #e5e7eb", borderRadius: 20, padding: "32px 32px 28px", boxShadow: "0 4px 24px rgba(0,0,0,0.06)" }}>
              <div style={{ marginBottom: 20 }}>
                <label style={{ fontFamily: "'Plus Jakarta Sans',sans-serif", fontWeight: 700, fontSize: 13, color: "#6b7280", letterSpacing: "0.05em", textTransform: "uppercase", display: "block", marginBottom: 8 }}>
                  Your Website URL
                </label>
                <div style={{ position: "relative" }}>
                  <Globe size={16} color="#9ca3af" style={{ position: "absolute", left: 14, top: "50%", transform: "translateY(-50%)" }} />
                  <input
                    type="text"
                    value={url}
                    onChange={e => setUrl(e.target.value.replace(/,/g, '.'))}
                    onKeyDown={e => e.key === "Enter" && handleScan()}
                    placeholder="yourcompany.com"
                    style={{
                      width: "100%", padding: "14px 16px 14px 42px",
                      background: "#f9fafb", border: "1px solid #d1d5db",
                      borderRadius: 12, color: "#111827", fontSize: 16,
                      fontFamily: "'Plus Jakarta Sans',sans-serif", outline: "none",
                      boxSizing: "border-box", transition: "border-color 0.15s",
                    }}
                    onFocus={e => (e.target.style.borderColor = "#F97316")}
                    onBlur={e => (e.target.style.borderColor = "#d1d5db")}
                  />
                </div>
              </div>
              <div style={{ marginBottom: 24 }}>
                <label style={{ fontFamily: "'Plus Jakarta Sans',sans-serif", fontWeight: 700, fontSize: 13, color: "#6b7280", letterSpacing: "0.05em", textTransform: "uppercase", display: "block", marginBottom: 8 }}>
                  Your Email <span style={{ color: "#9ca3af", fontWeight: 400, textTransform: "none", letterSpacing: 0 }}>(we'll send you the full report)</span>
                </label>
                <div style={{ position: "relative" }}>
                  <Mail size={16} color="#9ca3af" style={{ position: "absolute", left: 14, top: "50%", transform: "translateY(-50%)" }} />
                  <input
                    type="email"
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                    placeholder="you@yourcompany.com"
                    style={{
                      width: "100%", padding: "14px 16px 14px 42px",
                      background: "#f9fafb", border: "1px solid #d1d5db",
                      borderRadius: 12, color: "#111827", fontSize: 16,
                      fontFamily: "'Plus Jakarta Sans',sans-serif", outline: "none",
                      boxSizing: "border-box", transition: "border-color 0.15s",
                    }}
                    onFocus={e => (e.target.style.borderColor = "#F97316")}
                    onBlur={e => (e.target.style.borderColor = "#d1d5db")}
                  />
                </div>
              </div>
              <button
                onClick={handleScan}
                disabled={!url.trim()}
                style={{
                  width: "100%", padding: "16px",
                  background: url.trim() ? "linear-gradient(135deg,#F97316,#ea580c)" : "#e5e7eb",
                  border: "none", borderRadius: 12, cursor: url.trim() ? "pointer" : "not-allowed",
                  fontFamily: "'Plus Jakarta Sans',sans-serif", fontWeight: 800, fontSize: 16, color: url.trim() ? "white" : "#9ca3af",
                  display: "flex", alignItems: "center", justifyContent: "center", gap: 10,
                  boxShadow: url.trim() ? "0 6px 24px rgba(249,115,22,0.4)" : "none",
                  transition: "all 0.2s",
                }}
              >
                <Search size={18} />
                Scan My Website — See Who You're Missing
                <ArrowRight size={16} />
              </button>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 6, marginTop: 14 }}>
                <Lock size={12} color="#9ca3af" />
                <span style={{ fontFamily: "'Plus Jakarta Sans',sans-serif", fontSize: 12, color: "#9ca3af" }}>
                  Free. No credit card. We never spam.
                </span>
              </div>
            </div>

            {/* Social proof */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 12, marginTop: 24 }}>
              {[
                { stat: "18+", label: "Avg. customer types missed" },
                { stat: "2 min", label: "Time to complete scan" },
                { stat: "Free", label: "No strings attached" },
              ].map(s => (
                <div key={s.stat} style={{ background: "#f9fafb", border: "1px solid #e5e7eb", borderRadius: 12, padding: "16px", textAlign: "center" }}>
                  <div style={{ fontFamily: "'Plus Jakarta Sans',sans-serif", fontWeight: 800, fontSize: 22, color: "#F97316" }}>{s.stat}</div>
                  <div style={{ fontFamily: "'Plus Jakarta Sans',sans-serif", fontSize: 12, color: "#6b7280", marginTop: 4 }}>{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ── STEP 2: SCANNING ───────────────────────────────────────────────── */}
        {step === "scanning" && (
          <div style={{ maxWidth: 560, margin: "0 auto", textAlign: "center" }}>
            <div style={{ background: "#ffffff", border: "1px solid #e5e7eb", borderRadius: 20, padding: "48px 32px", boxShadow: "0 4px 24px rgba(0,0,0,0.06)" }}>
              {/* Animated scanner graphic */}
              <div style={{ position: "relative", width: 80, height: 80, margin: "0 auto 32px" }}>
                <div style={{
                  width: 80, height: 80, borderRadius: "50%",
                  border: "3px solid rgba(249,115,22,0.2)",
                  position: "absolute",
                  animation: "scanPulse 1.5s ease-in-out infinite",
                }} />
                <div style={{
                  width: 60, height: 60, borderRadius: "50%",
                  border: "3px solid rgba(249,115,22,0.4)",
                  position: "absolute", top: 10, left: 10,
                  animation: "scanPulse 1.5s ease-in-out infinite 0.3s",
                }} />
                <div style={{
                  width: 40, height: 40, borderRadius: "50%",
                  background: "rgba(249,115,22,0.15)",
                  border: "2px solid #F97316",
                  position: "absolute", top: 20, left: 20,
                  display: "flex", alignItems: "center", justifyContent: "center",
                }}>
                  <Search size={16} color="#F97316" />
                </div>
              </div>
              <h2 style={{ fontFamily: "'Plus Jakarta Sans',sans-serif", fontWeight: 800, fontSize: 22, margin: "0 0 8px", color: "#111827" }}>
                Scanning {url}
              </h2>
              <p style={{ fontFamily: "'Plus Jakarta Sans',sans-serif", fontSize: 14, color: "#6b7280", margin: "0 0 32px" }}>
                Our AI is analyzing your site and discovering your missed markets...
              </p>
              {/* Progress bar */}
              <div style={{ background: "#e5e7eb", borderRadius: 100, height: 6, marginBottom: 20, overflow: "hidden" }}>
                <div style={{
                  height: "100%", borderRadius: 100,
                  background: "linear-gradient(90deg,#F97316,#fb923c)",
                  width: `${scanProgress}%`,
                  transition: "width 0.4s ease",
                  boxShadow: "0 0 10px rgba(249,115,22,0.5)",
                }} />
              </div>
              {/* Animated scan steps */}
              <div style={{ textAlign: "left", display: "flex", flexDirection: "column", gap: 8 }}>
                {SCAN_STEPS.map((s, i) => {
                  const stepProgress = (i / SCAN_STEPS.length) * 100;
                  const done = scanProgress > stepProgress + 10;
                  const active = scanProgress >= stepProgress && !done;
                  return (
                    <div key={s} style={{ display: "flex", alignItems: "center", gap: 10, opacity: scanProgress >= stepProgress ? 1 : 0.25, transition: "opacity 0.3s" }}>
                      {done ? (
                        <CheckCircle size={14} color="#10B981" />
                      ) : active ? (
                        <div style={{ width: 14, height: 14, borderRadius: "50%", border: "2px solid #F97316", borderTopColor: "transparent", animation: "spin 0.8s linear infinite", flexShrink: 0 }} />
                      ) : (
                        <div style={{ width: 14, height: 14, borderRadius: "50%", border: "2px solid #d1d5db", flexShrink: 0 }} />
                      )}
                      <span style={{ fontFamily: "'Plus Jakarta Sans',sans-serif", fontSize: 13, color: done ? "#10B981" : active ? "#111827" : "#9ca3af" }}>{s}</span>
                    </div>
                  );
                })}
              </div>
            </div>
            <style>{`
              @keyframes scanPulse { 0%,100%{transform:scale(1);opacity:0.6} 50%{transform:scale(1.08);opacity:1} }
              @keyframes spin { to{transform:rotate(360deg)} }
            `}</style>
          </div>
        )}

        {/* ── STEP 3: RESULTS ────────────────────────────────────────────────── */}
        {step === "results" && result && (
          <div>

            {/* ── INSTANT PAGE READY BANNER ─────────────────────────────────── */}
            {autoPageSlug ? (
              <div style={{
                background: "linear-gradient(135deg, #16a34a, #15803d)",
                borderRadius: 20,
                padding: "28px 32px",
                marginBottom: 28,
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                flexWrap: "wrap",
                gap: 20,
                boxShadow: "0 8px 32px rgba(22,163,74,0.4)",
                position: "relative",
                overflow: "hidden",
              }}>
                <div style={{ position: "absolute", top: -40, right: -40, width: 160, height: 160, background: "radial-gradient(circle, rgba(255,255,255,0.1) 0%, transparent 70%)", pointerEvents: "none" }} />
                <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
                  <div style={{ width: 52, height: 52, borderRadius: "50%", background: "rgba(255,255,255,0.2)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, fontSize: 24 }}>🎉</div>
                  <div>
                    <div style={{ fontFamily: "'Plus Jakarta Sans',sans-serif", fontWeight: 800, fontSize: 11, color: "#1f2937", letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: 4 }}>Your Free Landing Page is Ready!</div>
                    <h3 style={{ fontFamily: "'Plus Jakarta Sans',sans-serif", fontWeight: 900, fontSize: 22, color: "#111827", margin: "0 0 4px", lineHeight: 1.2 }}>
                      We built a page for: <span style={{ color: "#bbf7d0" }}>{result.missedAudiences?.[0]?.name || "your top audience"}</span>
                    </h3>
                    <p style={{ fontFamily: "'Plus Jakarta Sans',sans-serif", fontSize: 14, color: "#1f2937", margin: 0 }}>
                      Real copy. Real design. Full SEO. Yours free — no credit card.
                    </p>
                  </div>
                </div>
                <a
                  href={`/sample-page/${autoPageSlug}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    display: "inline-flex", alignItems: "center", gap: 10,
                    background: "white", color: "#16a34a",
                    borderRadius: 12, padding: "14px 28px",
                    fontFamily: "'Plus Jakarta Sans',sans-serif", fontWeight: 800, fontSize: 16,
                    textDecoration: "none",
                    boxShadow: "0 4px 16px rgba(0,0,0,0.2)",
                    flexShrink: 0,
                  }}
                >
                  <ExternalLink size={18} /> View My Free Page
                </a>
              </div>
            ) : autoPageGenerating ? (
              <div style={{
                background: "rgba(34,197,94,0.08)",
                border: "2px solid rgba(34,197,94,0.3)",
                borderRadius: 20,
                padding: "22px 28px",
                marginBottom: 28,
                display: "flex",
                alignItems: "center",
                gap: 16,
              }}>
                <div style={{ width: 36, height: 36, border: "3px solid #22C55E", borderTopColor: "transparent", borderRadius: "50%", animation: "spin 0.8s linear infinite", flexShrink: 0 }} />
                <div>
                  <div style={{ fontFamily: "'Plus Jakarta Sans',sans-serif", fontWeight: 800, fontSize: 15, color: "#22C55E", marginBottom: 2 }}>Building your free landing page in the background...</div>
                  <div style={{ fontFamily: "'Plus Jakarta Sans',sans-serif", fontSize: 13, color: "#6b7280" }}>Read your results below — your page will be ready in about 30 seconds.</div>
                </div>
              </div>
            ) : null}

            {/* Score header */}
            <div style={{ background: "linear-gradient(135deg,rgba(249,115,22,0.08),rgba(139,92,246,0.06))", border: "1px solid rgba(249,115,22,0.2)", borderRadius: 20, padding: "28px 32px", marginBottom: 28, display: "flex", flexWrap: "wrap", gap: 24, alignItems: "center", justifyContent: "space-between" }}>
              <div>
                <div style={{ fontFamily: "'Plus Jakarta Sans',sans-serif", fontWeight: 800, fontSize: 11, color: "#F97316", letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: 6 }}>Scan Complete</div>
                <h2 style={{ fontFamily: "'Plus Jakarta Sans',sans-serif", fontWeight: 900, fontSize: 24, margin: "0 0 4px" }}>{result.businessName}</h2>
                <p style={{ fontFamily: "'Plus Jakarta Sans',sans-serif", fontSize: 14, color: "#6b7280", margin: 0 }}>{result.businessType}</p>
              </div>
              <div style={{ display: "flex", gap: 24, flexWrap: "wrap" }}>
                <ScoreRing score={result.overallScore} label="Overall" color="#F97316" />
                <ScoreRing score={result.scoreBreakdown.audienceCoverage} label="Audience" color="#3B82F6" />
                <ScoreRing score={result.scoreBreakdown.messagingClarity} label="Messaging" color="#8B5CF6" />
                <ScoreRing score={result.scoreBreakdown.conversionReadiness} label="Conversion" color="#10B981" />
              </div>
            </div>

            {/* Big missed opportunity callout */}
            <div style={{ background: "rgba(239,68,68,0.08)", border: "1px solid rgba(239,68,68,0.25)", borderRadius: 16, padding: "20px 24px", marginBottom: 28, display: "flex", alignItems: "center", gap: 16 }}>
              <div style={{ background: "rgba(239,68,68,0.15)", borderRadius: 12, padding: "12px", flexShrink: 0 }}>
                <AlertCircle size={24} color="#EF4444" />
              </div>
              <div>
                <p style={{ fontFamily: "'Plus Jakarta Sans',sans-serif", fontWeight: 800, fontSize: 16, color: "#111827", margin: "0 0 4px" }}>
                  Your website is missing <span style={{ color: "#EF4444" }}>{result.missedAudiences.length} types of customers</span> — and they're actively searching for what you sell.
                </p>
                <p style={{ fontFamily: "'Plus Jakarta Sans',sans-serif", fontSize: 13, color: "#6b7280", margin: 0 }}>
                  Think of these like different types of people who need what you sell — but your website isn't speaking to them yet. Here's who they are and why they matter.
                </p>
              </div>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24 }}>
              {/* Current Audiences */}
              <div>
                <h3 style={{ fontFamily: "'Plus Jakarta Sans',sans-serif", fontWeight: 800, fontSize: 14, color: "#10B981", letterSpacing: "0.06em", textTransform: "uppercase", margin: "0 0 14px", display: "flex", alignItems: "center", gap: 8 }}>
                  <CheckCircle size={15} /> Customer Types Your Site Already Reaches ({result.currentAudiences.length})
                </h3>
                <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                  {result.currentAudiences.map((a, i) => (
                    <div key={i} style={{ background: "rgba(16,185,129,0.06)", border: "1px solid rgba(16,185,129,0.15)", borderRadius: 12, padding: "14px 16px" }}>
                      <p style={{ fontFamily: "'Plus Jakarta Sans',sans-serif", fontWeight: 700, fontSize: 14, color: "#111827", margin: "0 0 4px" }}>{a.name}</p>
                      <p style={{ fontFamily: "'Plus Jakarta Sans',sans-serif", fontSize: 12, color: "#6b7280", margin: "0 0 6px", lineHeight: 1.4 }}>{a.description}</p>
                      <p style={{ fontFamily: "'Plus Jakarta Sans',sans-serif", fontSize: 11.5, color: "rgba(16,185,129,0.8)", margin: 0 }}>{a.howServed}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Quick Wins */}
              <div>
                <h3 style={{ fontFamily: "'Plus Jakarta Sans',sans-serif", fontWeight: 800, fontSize: 14, color: "#F59E0B", letterSpacing: "0.06em", textTransform: "uppercase", margin: "0 0 14px", display: "flex", alignItems: "center", gap: 8 }}>
                  <Zap size={15} /> Quick Wins
                </h3>
                <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                  {result.quickWins.map((w, i) => (
                    <div key={i} style={{ background: "rgba(245,158,11,0.06)", border: "1px solid rgba(245,158,11,0.15)", borderRadius: 12, padding: "14px 16px", display: "flex", gap: 10 }}>
                      <span style={{ fontFamily: "'Plus Jakarta Sans',sans-serif", fontWeight: 800, fontSize: 13, color: "#F59E0B", flexShrink: 0 }}>{i + 1}.</span>
                      <p style={{ fontFamily: "'Plus Jakarta Sans',sans-serif", fontSize: 13, color: "#374151", margin: 0, lineHeight: 1.5 }}>{w}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* ── AUDIT ROI PANEL — THE CONVERSION CENTERPIECE ──────── */}
            <AuditROIPanel
              missedAudiences={result.missedAudiences.map(a => ({
                name: a.name,
                urgency: a.urgency,
                description: a.description,
                opportunity: (a as any).opportunity || (a as any).whyImportant || "",
              }))}
              currentAudiencesCount={result.currentAudiences?.length || 0}
              businessName={result.businessName}
              businessType={result.businessType}
              overallScore={result.overallScore}
            />

            {/* Missed Audiences — ranked by priority */}
            <div style={{ marginTop: 32 }}>
              <h3 style={{ fontFamily: "'Plus Jakarta Sans',sans-serif", fontWeight: 900, fontSize: 20, margin: "0 0 6px", display: "flex", alignItems: "center", gap: 10 }}>
                <Target size={20} color="#EF4444" />
                Customer Types You're Missing — Ranked by Opportunity
              </h3>
              <p style={{ fontFamily: "'Plus Jakarta Sans',sans-serif", fontSize: 14, color: "#6b7280", margin: "0 0 20px" }}>
                These are real people who are already searching online for what you sell. Your website just isn't showing up for them yet.
              </p>
              <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                {result.missedAudiences.map((a, i) => {
                  const urg = urgencyStyle[a.urgency] || urgencyStyle.medium;
                  const isExpanded = expandedMissed === i;
                  return (
                    <div key={i} style={{ background: "#f9fafb", border: `1px solid ${isExpanded ? "rgba(249,115,22,0.5)" : "#e5e7eb"}`, borderRadius: 14, overflow: "hidden", transition: "border-color 0.2s" }}>
                      <button
                        onClick={() => setExpandedMissed(isExpanded ? null : i)}
                        style={{ width: "100%", display: "flex", alignItems: "center", gap: 14, padding: "16px 18px", background: "none", border: "none", cursor: "pointer", textAlign: "left" }}
                      >
                        <span style={{ fontFamily: "'Plus Jakarta Sans',sans-serif", fontWeight: 800, fontSize: 13, color: "#9ca3af", flexShrink: 0, minWidth: 24 }}>#{i + 1}</span>
                        <div style={{ flex: 1 }}>
                          <div style={{ display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap" }}>
                            <span style={{ fontFamily: "'Plus Jakarta Sans',sans-serif", fontWeight: 700, fontSize: 15, color: "#111827" }}>{a.name}</span>
                            <span style={{ background: urg.bg, border: `1px solid ${urg.border}`, borderRadius: 6, padding: "2px 8px", fontFamily: "'Plus Jakarta Sans',sans-serif", fontWeight: 700, fontSize: 10, color: urg.color, letterSpacing: "0.05em" }}>{urg.label}</span>
                            <span style={{ fontFamily: "'Plus Jakarta Sans',sans-serif", fontSize: 12, color: "#9ca3af" }}>{a.estimatedMarketSize}</span>
                          </div>
                          {!isExpanded && <p style={{ fontFamily: "'Plus Jakarta Sans',sans-serif", fontSize: 12.5, color: "#6b7280", margin: "3px 0 0", lineHeight: 1.4 }}>{a.description}</p>}
                        </div>
                        {isExpanded ? <ChevronUp size={16} color="#9ca3af" /> : <ChevronDown size={16} color="#9ca3af" />}
                      </button>
                      {isExpanded && (
                        <div style={{ padding: "0 18px 18px", borderTop: "1px solid #e5e7eb" }}>
                          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14, marginTop: 14 }}>
                            <div>
                              <p style={{ fontFamily: "'Plus Jakarta Sans',sans-serif", fontWeight: 700, fontSize: 11, color: "#9ca3af", letterSpacing: "0.06em", textTransform: "uppercase", margin: "0 0 6px" }}>Who They Are</p>
                              <p style={{ fontFamily: "'Plus Jakarta Sans',sans-serif", fontSize: 13.5, color: "#374151", margin: 0, lineHeight: 1.5 }}>{a.description}</p>
                            </div>
                            <div>
                              <p style={{ fontFamily: "'Plus Jakarta Sans',sans-serif", fontWeight: 700, fontSize: 11, color: "#9ca3af", letterSpacing: "0.06em", textTransform: "uppercase", margin: "0 0 6px" }}>The Opportunity</p>
                              <p style={{ fontFamily: "'Plus Jakarta Sans',sans-serif", fontSize: 13.5, color: "#374151", margin: 0, lineHeight: 1.5 }}>{a.opportunity}</p>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Landing Page Recommendations */}
            <div style={{ marginTop: 40 }}>
              <h3 style={{ fontFamily: "'Plus Jakarta Sans',sans-serif", fontWeight: 900, fontSize: 20, margin: "0 0 6px", display: "flex", alignItems: "center", gap: 10 }}>
                <Globe size={20} color="#3B82F6" />
                Free Landing Page Briefs — Your Top 3 Opportunities
              </h3>
              <p style={{ fontFamily: "'Plus Jakarta Sans',sans-serif", fontSize: 14, color: "#6b7280", margin: "0 0 20px" }}>
                Here's the exact messaging for each audience. This is what your landing page should say.
              </p>
              <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                {result.landingPageRecommendations.map((lp, i) => {
                  const isExpanded = expandedLP === i;
                  return (
                    <div key={i} style={{ background: "rgba(59,130,246,0.05)", border: `1px solid ${isExpanded ? "rgba(59,130,246,0.4)" : "rgba(59,130,246,0.15)"}`, borderRadius: 16, overflow: "hidden", transition: "border-color 0.2s" }}>
                      <button
                        onClick={() => setExpandedLP(isExpanded ? null : i)}
                        style={{ width: "100%", display: "flex", alignItems: "center", gap: 14, padding: "18px 20px", background: "none", border: "none", cursor: "pointer", textAlign: "left" }}
                      >
                        <div style={{ background: "rgba(59,130,246,0.15)", borderRadius: 8, padding: "8px 10px", flexShrink: 0 }}>
                          <Globe size={16} color="#3B82F6" />
                        </div>
                        <div style={{ flex: 1 }}>
                          <p style={{ fontFamily: "'Plus Jakarta Sans',sans-serif", fontWeight: 800, fontSize: 15, color: "#111827", margin: "0 0 2px" }}>Landing Page for: {lp.audienceName}</p>
                          {!isExpanded && <p style={{ fontFamily: "'Plus Jakarta Sans',sans-serif", fontSize: 13, color: "#6b7280", margin: 0 }}>{lp.headline}</p>}
                        </div>
                        {isExpanded ? <ChevronUp size={16} color="#9ca3af" /> : <ChevronDown size={16} color="#9ca3af" />}
                      </button>
                      {isExpanded && (
                        <div style={{ padding: "0 20px 20px", borderTop: "1px solid rgba(59,130,246,0.15)" }}>
                          <div style={{ background: "#f9fafb", borderRadius: 12, padding: "20px", marginTop: 16 }}>
                            <div style={{ fontFamily: "'Plus Jakarta Sans',sans-serif", fontWeight: 800, fontSize: 11, color: "#3B82F6", letterSpacing: "0.07em", textTransform: "uppercase", marginBottom: 8 }}>Headline</div>
                            <p style={{ fontFamily: "'Plus Jakarta Sans',sans-serif", fontWeight: 800, fontSize: 22, color: "#111827", margin: "0 0 6px", lineHeight: 1.2 }}>{lp.headline}</p>
                            <p style={{ fontFamily: "'Plus Jakarta Sans',sans-serif", fontSize: 15, color: "#4b5563", margin: "0 0 20px", lineHeight: 1.5 }}>{lp.subheadline}</p>
                            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
                              <div>
                                <div style={{ fontFamily: "'Plus Jakarta Sans',sans-serif", fontWeight: 700, fontSize: 11, color: "#EF4444", letterSpacing: "0.07em", textTransform: "uppercase", marginBottom: 6 }}>Their Pain Point</div>
                                <p style={{ fontFamily: "'Plus Jakarta Sans',sans-serif", fontSize: 13.5, color: "#374151", margin: 0, lineHeight: 1.5 }}>{lp.painPoint}</p>
                              </div>
                              <div>
                                <div style={{ fontFamily: "'Plus Jakarta Sans',sans-serif", fontWeight: 700, fontSize: 11, color: "#10B981", letterSpacing: "0.07em", textTransform: "uppercase", marginBottom: 6 }}>Your Value Prop</div>
                                <p style={{ fontFamily: "'Plus Jakarta Sans',sans-serif", fontSize: 13.5, color: "#374151", margin: 0, lineHeight: 1.5 }}>{lp.valueProposition}</p>
                              </div>
                            </div>
                            <div style={{ marginTop: 16, display: "inline-flex", alignItems: "center", gap: 8, background: "rgba(249,115,22,0.15)", border: "1px solid rgba(249,115,22,0.3)", borderRadius: 8, padding: "8px 16px" }}>
                              <ArrowRight size={14} color="#F97316" />
                              <span style={{ fontFamily: "'Plus Jakarta Sans',sans-serif", fontWeight: 700, fontSize: 13, color: "#F97316" }}>CTA: {lp.cta}</span>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

                        {/* ── AI AGENT IDEAS ── */}
            {/* ── FREE REVENUE PAGE GENERATOR ── */}
            <div style={{ marginTop: 32, background: "linear-gradient(135deg,rgba(34,197,94,0.12),rgba(16,185,129,0.06))", border: "2px solid rgba(34,197,94,0.35)", borderRadius: 20, padding: "32px", position: "relative", overflow: "hidden" }}>
              {/* Glow */}
              <div style={{ position: "absolute", top: -60, right: -60, width: 200, height: 200, background: "radial-gradient(circle, rgba(34,197,94,0.15) 0%, transparent 70%)", pointerEvents: "none" }} />
              <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 6 }}>
                <div style={{ background: "rgba(34,197,94,0.2)", border: "1px solid rgba(34,197,94,0.4)", borderRadius: 8, padding: "4px 10px", fontFamily: "'Plus Jakarta Sans',sans-serif", fontWeight: 800, fontSize: 10, color: "#22C55E", letterSpacing: "0.08em", textTransform: "uppercase" }}>FREE — No Credit Card</div>
              </div>
              <h3 style={{ fontFamily: "'Plus Jakarta Sans',sans-serif", fontWeight: 900, fontSize: 24, color: "#111827", margin: "0 0 10px" }}>
                We Built You a Free Sample Page
              </h3>
              <p style={{ fontFamily: "'Plus Jakarta Sans',sans-serif", fontSize: 15, color: "#374151", margin: "0 0 6px", lineHeight: 1.65 }}>
                Your #1 missed customer type is: <strong style={{ color: "#22C55E" }}>{result.missedAudiences?.[0]?.name || "a high-value audience"}</strong>
              </p>
              <p style={{ fontFamily: "'Plus Jakarta Sans',sans-serif", fontSize: 14, color: "#6b7280", margin: "0 0 24px", lineHeight: 1.6 }}>
                We'll generate a full, premium landing page — with real copy, real design, and real SEO tags — targeted specifically at this customer type. It's yours to use, share, or add to your site right now.
              </p>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(160px,1fr))", gap: 10, marginBottom: 24 }}>
                {[
                  { icon: "🎨", label: "Styled to your brand" },
                  { icon: "📣", label: "Real copy & headlines" },
                  { icon: "🔍", label: "Full SEO tags included" },
                  { icon: "📊", label: "Site strategy blueprint" },
                  { icon: "📧", label: "Email campaign plan" },
                  { icon: "💳", label: "No credit card needed" },
                ].map(item => (
                  <div key={item.label} style={{ display: "flex", alignItems: "center", gap: 8, background: "#f9fafb", border: "1px solid rgba(34,197,94,0.15)", borderRadius: 10, padding: "10px 12px" }}>
                    <span style={{ fontSize: 16 }}>{item.icon}</span>
                    <span style={{ fontFamily: "'Plus Jakarta Sans',sans-serif", fontSize: 12, color: "#374151", fontWeight: 600 }}>{item.label}</span>
                  </div>
                ))}
              </div>
              <button
                onClick={handleBuildSamplePage}
                disabled={buildingSamplePage}
                style={{ display: "inline-flex", alignItems: "center", gap: 10, background: buildingSamplePage ? "rgba(34,197,94,0.2)" : "linear-gradient(135deg,#22C55E,#16a34a)", border: "none", borderRadius: 12, padding: "16px 32px", fontFamily: "'Plus Jakarta Sans',sans-serif", fontWeight: 800, fontSize: 16, color: "#111827", cursor: buildingSamplePage ? "not-allowed" : "pointer", boxShadow: buildingSamplePage ? "none" : "0 6px 25px rgba(34,197,94,0.4)", transition: "all 0.2s" }}
              >
                {buildingSamplePage ? (
                  <><span style={{ width: 18, height: 18, border: "2px solid white", borderTopColor: "transparent", borderRadius: "50%", animation: "spin 0.8s linear infinite", display: "inline-block" }} /> Building Your Free Page... (30-60 sec)</>
                ) : (
                  <><Sparkles size={18} /> Build My Free Revenue Page <ArrowRight size={18} /></>
                )}
              </button>
              {buildingSamplePage && (
                <p style={{ fontFamily: "'Plus Jakarta Sans',sans-serif", fontSize: 12, color: "#9ca3af", margin: "12px 0 0" }}>
                  Our AI is writing your copy, designing your layout, and building your SEO blueprint. This takes about 30-60 seconds...
                </p>
              )}
            </div>
            {result.agentIdeas && result.agentIdeas.length > 0 && (
              <div style={{ marginTop: 32, background: "rgba(249,115,22,0.06)", border: "1px solid rgba(249,115,22,0.2)", borderRadius: 20, padding: "28px 32px" }}>
                <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 6 }}>
                  <Bot size={20} color="#F97316" />
                  <h3 style={{ fontFamily: "'Plus Jakarta Sans',sans-serif", fontWeight: 900, fontSize: 20, margin: 0, color: "#111827" }}>
                    Free Tools That Could Work on Your Website
                  </h3>
                </div>
                <p style={{ fontFamily: "'Plus Jakarta Sans',sans-serif", fontSize: 14, color: "#6b7280", margin: "0 0 20px", lineHeight: 1.6 }}>
                  Think of these like helpful employees that work on your website 24/7 — answering questions, booking appointments, and following up with customers automatically. Based on your website, here are the tools that would help your business the most. We'll build one for free so you can try it.
                </p>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))", gap: 14 }}>
                  {result.agentIdeas.map((agent, i) => {
                    const prioColor = agent.priority === "high" ? "#EF4444" : agent.priority === "medium" ? "#F59E0B" : "#10B981";
                    const diffLabel = agent.difficulty === "quick-win" ? "⚡ Quick Win" : agent.difficulty === "medium" ? "🔧 Medium Build" : "🚀 Advanced";
                    const diffColor = agent.difficulty === "quick-win" ? "#22C55E" : agent.difficulty === "medium" ? "#F59E0B" : "#8B5CF6";
                    return (
                      <div key={i} style={{ background: "#f9fafb", border: "1px solid rgba(249,115,22,0.15)", borderRadius: 14, padding: "18px 16px", display: "flex", flexDirection: "column", gap: 10 }}>
                        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 8 }}>
                          <div style={{ fontFamily: "'Plus Jakarta Sans',sans-serif", fontWeight: 800, fontSize: 15, color: "#111827" }}>{agent.name}</div>
                          <div style={{ background: prioColor + "18", border: `1px solid ${prioColor}40`, borderRadius: 6, padding: "3px 8px", fontFamily: "'Plus Jakarta Sans',sans-serif", fontWeight: 700, fontSize: 10, color: prioColor, textTransform: "uppercase" as const, letterSpacing: "0.05em", flexShrink: 0 }}>{agent.priority}</div>
                        </div>
                        <p style={{ fontFamily: "'Plus Jakarta Sans',sans-serif", fontSize: 13, color: "#4b5563", margin: 0, lineHeight: 1.55 }}>{agent.description}</p>
                        <div style={{ background: "rgba(249,115,22,0.08)", border: "1px solid rgba(249,115,22,0.15)", borderRadius: 8, padding: "10px 12px" }}>
                          <div style={{ fontFamily: "'Plus Jakarta Sans',sans-serif", fontWeight: 700, fontSize: 10, color: "#F97316", letterSpacing: "0.06em", textTransform: "uppercase" as const, marginBottom: 3 }}>Estimated ROI</div>
                          <p style={{ fontFamily: "'Plus Jakarta Sans',sans-serif", fontSize: 13, color: "#1f2937", margin: 0, fontWeight: 600 }}>{agent.estimatedROI}</p>
                        </div>
                        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                          <div style={{ fontFamily: "'Plus Jakarta Sans',sans-serif", fontSize: 11, color: diffColor, fontWeight: 700 }}>{diffLabel}</div>
                          <div style={{ fontFamily: "'Plus Jakarta Sans',sans-serif", fontSize: 11, color: "#9ca3af" }}>For: {agent.audienceServed}</div>
                        </div>
                        <button
                          onClick={() => handleBuildAgent(agent)}
                          disabled={buildingAgent === agent.name}
                          style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 6, background: buildingAgent === agent.name ? "rgba(249,115,22,0.06)" : "rgba(249,115,22,0.15)", border: "1px solid rgba(249,115,22,0.3)", borderRadius: 8, padding: "10px", color: "#F97316", fontFamily: "'Plus Jakarta Sans',sans-serif", fontWeight: 700, fontSize: 13, cursor: buildingAgent === agent.name ? "not-allowed" : "pointer", transition: "all 0.2s", width: "100%" }}
                        >
                          {buildingAgent === agent.name ? (
                            <><span style={{ width: 13, height: 13, border: "2px solid #F97316", borderTopColor: "transparent", borderRadius: "50%", animation: "spin 0.8s linear infinite", display: "inline-block" }} /> Building Agent...</>
                          ) : (
                            <><Bot size={13} /> Build This Agent Free <ArrowRight size={13} /></>
                          )}
                        </button>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
            {/* ── STEP 1: What do you want to do with this? ── */}
            <div style={{ marginTop: 40, background: "linear-gradient(135deg,rgba(249,115,22,0.1),rgba(139,92,246,0.08))", border: "1px solid rgba(249,115,22,0.25)", borderRadius: 20, padding: "32px" }}>
              <h3 style={{ fontFamily: "'Plus Jakarta Sans',sans-serif", fontWeight: 900, fontSize: 22, margin: "0 0 8px", textAlign: "center" }}>
                What do you want to do with this?
              </h3>
              <p style={{ fontFamily: "'Plus Jakarta Sans',sans-serif", fontSize: 15, color: "#6b7280", textAlign: "center", margin: "0 0 28px" }}>
                You've seen the opportunity. Now let's capture it.
              </p>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))", gap: 12 }}>
                {[
                  { icon: <Globe size={20} />, title: "Build My ICP Pages", desc: "We build landing pages for each missed audience — exact messaging, exact pain points, exact value prop.", color: "#3B82F6", href: "/request?service=icp-pages" },
                  { icon: <Users size={20} />, title: "Find These People", desc: "AI agents find 500+ lookalikes for your top audiences — name, company, contact info, ready to reach.", color: "#10B981", href: "/request?service=lead-generation" },
                  { icon: <Mail size={20} />, title: "Send Them a Message", desc: "We write and send outreach to your missed audiences — email, LinkedIn, SMS. You choose when to stop.", color: "#8B5CF6", href: "/request?service=outreach" },
                  { icon: <Bot size={20} />, title: "Add an AI Helper to Your Website", desc: "An AI tool on your website that answers questions, books appointments, and follows up with visitors automatically — even while you sleep.", color: "#F97316", href: "/request?service=ai-agent" },
                  { icon: <Building2 size={20} />, title: "Find B2B Partners & Resellers", desc: "We find distributors, resellers, and partners who can sell your product for you — with outreach ready.", color: "#EC4899", href: "/request?service=b2b-partners" },
                  { icon: <BarChart3 size={20} />, title: "Monitor My Competitors Free", desc: "Track up to 5 competitors — their traffic, keywords, rankings, and strategy shifts. Free for life.", color: "#14B8A6", href: "/request?service=competitor-monitor" },
                ].map(action => (
                  <Link key={action.title} href={action.href} style={{ textDecoration: "none" }}>
                    <div style={{ background: "#f9fafb", border: "1px solid #e5e7eb", borderRadius: 14, padding: "20px 18px", cursor: "pointer", transition: "all 0.2s", height: "100%" }}
                      onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = "#f3f4f6"; (e.currentTarget as HTMLElement).style.borderColor = action.color + "50"; (e.currentTarget as HTMLElement).style.transform = "translateY(-2px)"; }}
                      onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = "#f9fafb"; (e.currentTarget as HTMLElement).style.borderColor = "#e5e7eb"; (e.currentTarget as HTMLElement).style.transform = "none"; }}
                    >
                      <div style={{ color: action.color, marginBottom: 12 }}>{action.icon}</div>
                      <p style={{ fontFamily: "'Plus Jakarta Sans',sans-serif", fontWeight: 800, fontSize: 15, color: "#111827", margin: "0 0 6px" }}>{action.title}</p>
                      <p style={{ fontFamily: "'Plus Jakarta Sans',sans-serif", fontSize: 13, color: "#6b7280", margin: "0 0 14px", lineHeight: 1.4 }}>{action.desc}</p>
                      <div style={{ display: "flex", alignItems: "center", gap: 6, color: action.color, fontFamily: "'Plus Jakarta Sans',sans-serif", fontWeight: 700, fontSize: 13 }}>
                        Get Started <ArrowRight size={13} />
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
              <div style={{ textAlign: "center", marginTop: 20 }}>
                <button
                  onClick={() => { setStep("input"); setResult(null); setUrl(""); setEmail(""); }}
                  style={{ background: "none", border: "1px solid #d1d5db", borderRadius: 8, padding: "10px 20px", cursor: "pointer", fontFamily: "'Plus Jakarta Sans',sans-serif", fontWeight: 600, fontSize: 13, color: "#6b7280", display: "inline-flex", alignItems: "center", gap: 8 }}
                >
                  <RefreshCw size={13} /> Scan Another Website
                </button>
              </div>
            </div>

            {/* ── FREE ACCOUNT OFFER ── */}
            <div style={{ marginTop: 24, background: "rgba(20,184,166,0.07)", border: "1px solid rgba(20,184,166,0.25)", borderRadius: 20, padding: "28px 32px", display: "flex", gap: 24, alignItems: "flex-start", flexWrap: "wrap" }}>
              <div style={{ flex: 1, minWidth: 260 }}>
                <div style={{ fontFamily: "'Plus Jakarta Sans',sans-serif", fontWeight: 700, fontSize: 11, color: "#14B8A6", letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: 8 }}>
                  🎁 Free Account — No Credit Card
                </div>
                <h4 style={{ fontFamily: "'Plus Jakarta Sans',sans-serif", fontWeight: 800, fontSize: 18, color: "#111827", margin: "0 0 8px" }}>
                  Want us to monitor your top 5 competitors for free?
                </h4>
                <p style={{ fontFamily: "'Plus Jakarta Sans',sans-serif", fontSize: 14, color: "#6b7280", margin: "0 0 4px", lineHeight: 1.6 }}>
                  Create a free account and we'll track their traffic, keywords, rankings, and strategy shifts — and alert you when things change. Plus access to all our free AI growth tools.
                </p>
                <p style={{ fontFamily: "'Plus Jakarta Sans',sans-serif", fontSize: 13, color: "#9ca3af", margin: 0, lineHeight: 1.5 }}>
                  If you ever need it on a professional basis, we're very reasonable. But the free tier is yours to keep.
                </p>
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 10, minWidth: 220 }}>
                <Link href="/request?service=free-account" style={{ textDecoration: "none" }}>
                  <button style={{ width: "100%", padding: "13px 20px", borderRadius: 10, background: "linear-gradient(135deg,#14B8A6,#0d9488)", border: "none", cursor: "pointer", fontFamily: "'Plus Jakarta Sans',sans-serif", fontWeight: 800, fontSize: 14, color: "#111827", display: "flex", alignItems: "center", justifyContent: "center", gap: 8, boxShadow: "0 4px 16px rgba(20,184,166,0.3)" }}>
                    Create My Free Account <ArrowRight size={14} />
                  </button>
                </Link>
                <p style={{ fontFamily: "'Plus Jakarta Sans',sans-serif", fontSize: 11, color: "#9ca3af", textAlign: "center", margin: 0 }}>
                  Monitor 5 competitors · All free tools · No card needed
                </p>
              </div>
            </div>

            {/* ── FREE LANDING PAGE OFFER ── */}
            <div style={{ marginTop: 24, background: "rgba(59,130,246,0.07)", border: "1px solid rgba(59,130,246,0.25)", borderRadius: 20, padding: "28px 32px" }}>
              <div style={{ display: "flex", gap: 24, alignItems: "flex-start", flexWrap: "wrap" }}>
                <div style={{ flex: 1, minWidth: 260 }}>
                  <div style={{ fontFamily: "'Plus Jakarta Sans',sans-serif", fontWeight: 700, fontSize: 11, color: "#3B82F6", letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: 8 }}>
                    🎨 Free — No Obligation
                  </div>
                  <h4 style={{ fontFamily: "'Plus Jakarta Sans',sans-serif", fontWeight: 800, fontSize: 18, color: "#111827", margin: "0 0 8px" }}>
                    Want us to build 2 of these landing pages for free?
                  </h4>
                  <p style={{ fontFamily: "'Plus Jakarta Sans',sans-serif", fontSize: 14, color: "#6b7280", margin: "0 0 10px", lineHeight: 1.6 }}>
                    We'll build 2 free web pages aimed at the customer types your site is currently missing. Each page speaks directly to that type of customer in their own language. You can add them to your site or we'll host them for you.
                  </p>
                  <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
                    {["Export to your site (free)", "Host on our domain (free)", "You name the page", "We link back to you"].map(item => (
                      <div key={item} style={{ display: "flex", alignItems: "center", gap: 6, fontFamily: "'Plus Jakarta Sans',sans-serif", fontSize: 12, color: "#6b7280" }}>
                        <span style={{ color: "#3B82F6" }}>✓</span> {item}
                      </div>
                    ))}
                  </div>
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: 10, minWidth: 220 }}>
                  <Link href="/request?service=free-landing-pages" style={{ textDecoration: "none" }}>
                    <button style={{ width: "100%", padding: "13px 20px", borderRadius: 10, background: "linear-gradient(135deg,#3B82F6,#2563eb)", border: "none", cursor: "pointer", fontFamily: "'Plus Jakarta Sans',sans-serif", fontWeight: 800, fontSize: 14, color: "#111827", display: "flex", alignItems: "center", justifyContent: "center", gap: 8, boxShadow: "0 4px 16px rgba(59,130,246,0.3)" }}>
                      Yes, Build My Free Pages <ArrowRight size={14} />
                    </button>
                  </Link>
                  <p style={{ fontFamily: "'Plus Jakarta Sans',sans-serif", fontSize: 11, color: "#9ca3af", textAlign: "center", margin: 0 }}>
                    2 pages free · Export or host · No card needed
                  </p>
                </div>
              </div>
            </div>

            {/* ── SOCIAL HASHTAG INTELLIGENCE ── */}
            <div style={{ marginTop: 20, background: "rgba(139,92,246,0.07)", border: "1px solid rgba(139,92,246,0.25)", borderRadius: 20, padding: "28px 32px" }}>
              <div style={{ fontFamily: "'Plus Jakarta Sans',sans-serif", fontWeight: 700, fontSize: 11, color: "#8B5CF6", letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: 8 }}>
                📡 Social Listening
              </div>
              <h4 style={{ fontFamily: "'Plus Jakarta Sans',sans-serif", fontWeight: 800, fontSize: 18, color: "#111827", margin: "0 0 8px" }}>
                Want to know where your customers are already talking?
              </h4>
              <p style={{ fontFamily: "'Plus Jakarta Sans',sans-serif", fontSize: 14, color: "#6b7280", margin: "0 0 16px", lineHeight: 1.6 }}>
                Enter a topic, product, or competitor name and we'll find where people are talking about it on Facebook, LinkedIn, Reddit, and X — and surface the conversations you should be joining.
              </p>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(180px,1fr))", gap: 10, marginBottom: 16 }}>
                {[
                  { icon: "📘", platform: "Facebook Groups", desc: "Find communities discussing your topic" },
                  { icon: "💼", platform: "LinkedIn Posts", desc: "See what professionals are saying" },
                  { icon: "🤖", platform: "Reddit Threads", desc: "Find organic conversations and pain points" },
                  { icon: "🐦", platform: "X / Twitter", desc: "Track hashtags and trending mentions" },
                ].map(p => (
                  <div key={p.platform} style={{ background: "#f9fafb", border: "1px solid rgba(139,92,246,0.15)", borderRadius: 10, padding: "14px" }}>
                    <div style={{ fontSize: 20, marginBottom: 6 }}>{p.icon}</div>
                    <div style={{ fontFamily: "'Plus Jakarta Sans',sans-serif", fontWeight: 700, fontSize: 13, color: "#111827", marginBottom: 4 }}>{p.platform}</div>
                    <div style={{ fontFamily: "'Plus Jakarta Sans',sans-serif", fontSize: 12, color: "#6b7280" }}>{p.desc}</div>
                  </div>
                ))}
              </div>
              <Link href="/tools/lead-gen-agent-planner" style={{ textDecoration: "none" }}>
                <button style={{ padding: "11px 22px", borderRadius: 10, background: "linear-gradient(135deg,#8B5CF6,#7c3aed)", border: "none", cursor: "pointer", fontFamily: "'Plus Jakarta Sans',sans-serif", fontWeight: 700, fontSize: 13, color: "#111827", display: "inline-flex", alignItems: "center", gap: 8 }}>
                  <Sparkles size={14} /> Plan a Lead-Gen Agent
                </button>
              </Link>
            </div>

            {/* ── FOUNDER NOTE ── */}
            <div style={{ marginTop: 20, marginBottom: 40, background: "#f9fafb", border: "1px solid #e5e7eb", borderRadius: 16, padding: "24px 28px", display: "flex", gap: 18, alignItems: "flex-start" }}>
              <div style={{ width: 44, height: 44, borderRadius: "50%", background: "linear-gradient(135deg,#F97316,#ea580c)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, fontFamily: "'Plus Jakarta Sans',sans-serif", fontWeight: 900, fontSize: 18, color: "#111827" }}>S</div>
              <div>
                <p style={{ fontFamily: "'Plus Jakarta Sans',sans-serif", fontSize: 14, color: "#374151", margin: "0 0 8px", lineHeight: 1.7, fontStyle: "italic" }}>
                  "Entrepreneurs are my favorite people. I wrote a paper about how important they are to this country when I was 16. I'm 61 now, and I still feel the same. If you want to talk, I'm here — for real."
                </p>
                <div style={{ fontFamily: "'Plus Jakarta Sans',sans-serif", fontWeight: 700, fontSize: 13, color: "#6b7280" }}>
                  — Alma, Founder · Better Business Partners LLC
                </div>
                <a href="mailto:scott@betterBusinessPartnersllc.com" style={{ fontFamily: "'Plus Jakarta Sans',sans-serif", fontSize: 12, color: "#F97316", textDecoration: "none", display: "inline-flex", alignItems: "center", gap: 4, marginTop: 6 }}>
                  <Mail size={11} /> scott@betterBusinessPartnersllc.com
                </a>
              </div>
            </div>
          </div>
        )}
      </div>
      {/* Back link */}
      <div style={{ maxWidth: 900, margin: "0 auto", padding: "0 24px 40px" }}>
        <Link href="/ai-growth-lab" style={{ display: "inline-flex", alignItems: "center", gap: 6, fontFamily: "'Plus Jakarta Sans',sans-serif", fontSize: 13, color: "#9ca3af", textDecoration: "none" }}>
          ← Back to AI Growth Lab
        </Link>
      </div>
    </div>
    </>
  );
}