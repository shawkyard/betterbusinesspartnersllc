import { useState } from "react";
import { useRoute, Link } from "wouter";
import { trpc } from "@/lib/trpc";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Copy, Check, ExternalLink, ArrowLeft, Globe, Search, BarChart3, Mail, Loader2 } from "lucide-react";
import { toast } from "sonner";

function CopyButton({ text, label }: { text: string; label: string }) {
  const [copied, setCopied] = useState(false);
  const copy = () => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };
  return (
    <button
      onClick={copy}
      className="inline-flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-md bg-white/10 hover:bg-white/20 text-white/80 transition-colors"
    >
      {copied ? <Check size={12} /> : <Copy size={12} />}
      {copied ? "Copied!" : label}
    </button>
  );
}

type Tab = "preview" | "seo" | "strategy" | "campaign";

export default function SamplePageViewer() {
  const [, params] = useRoute("/sample-page/:slug");
  const slug = params?.slug ?? "";
  const [activeTab, setActiveTab] = useState<Tab>("preview");

  const checkoutMutation = trpc.stripe.createRevenuePageCheckout.useMutation({
    onSuccess: (data) => {
      if (data.url) {
        toast.success("Redirecting to secure checkout…");
        window.open(data.url, "_blank");
      }
    },
    onError: (err) => {
      toast.error("Could not start checkout. Please try again.");
      console.error("[Checkout Error]", err);
    },
  });

  const { data: page, isLoading, error } = trpc.samplePage.getBySlug.useQuery(
    { slug },
    {
      enabled: !!slug,
      // Poll every 4 seconds while page is still being generated
      refetchInterval: (query) => {
        const d = query.state.data as { status?: string; seoData?: unknown } | undefined;
        if (!d) return 4000; // keep polling until we get data
        if (d.status === "pending" || d.status === "generating") return 4000;
        if (!d.seoData) return 8000; // page done but SEO still loading
        return false; // fully done
      },
    }
  );

  if (isLoading) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-orange-500 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-gray-500 font-medium">Loading your Revenue Page…</p>
        </div>
      </div>
    );
  }

  // Show building state while page HTML is being generated
  if (page && (page.status === "pending" || page.status === "generating")) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center max-w-md px-6">
          <div className="w-20 h-20 border-4 border-orange-500 border-t-transparent rounded-full animate-spin mx-auto mb-6" />
          <h2 className="text-2xl font-extrabold text-gray-900 mb-3" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
            Building Your Free Landing Page…
          </h2>
          <p className="text-gray-500 text-base mb-2" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
            Our AI is writing your copy, designing your layout, and building your SEO blueprint.
          </p>
          <p className="text-orange-500 font-semibold text-sm" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
            This takes about 30–60 seconds. This page will update automatically.
          </p>
          <div className="mt-8 flex flex-col gap-2 text-sm text-gray-400" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
            <div className="flex items-center gap-2 justify-center">
              <div className="w-2 h-2 rounded-full bg-orange-400 animate-pulse" />
              Writing conversion copy for {page.targetAudience}
            </div>
            <div className="flex items-center gap-2 justify-center">
              <div className="w-2 h-2 rounded-full bg-orange-400 animate-pulse" style={{ animationDelay: '0.3s' }} />
              Designing mobile-first layout
            </div>
            <div className="flex items-center gap-2 justify-center">
              <div className="w-2 h-2 rounded-full bg-orange-400 animate-pulse" style={{ animationDelay: '0.6s' }} />
              Adding SEO tags and schema markup
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (error || !page) {
    return (
      <div className="min-h-screen bg-[#080810] flex items-center justify-center">
        <div className="text-center max-w-md">
          <div className="text-6xl mb-4">🔍</div>
          <h2 className="text-2xl font-bold text-white mb-2">Page Not Found</h2>
          <p className="text-white/60 mb-6">This sample page may have expired or the link is incorrect.</p>
          <Link href="/">
            <Button className="bg-orange-500 hover:bg-orange-600">Back to Home</Button>
          </Link>
        </div>
      </div>
    );
  }

  interface SeoData { titleTag?: string; metaDescription?: string; h1?: string; canonicalUrl?: string; openGraphTitle?: string; openGraphDescription?: string; twitterCardTitle?: string; twitterCardDescription?: string; schemaMarkup?: string; googleSubmissionSteps?: string[]; keywords?: string[]; }
  interface SiteStrategy { explanation?: string; revenueImpact?: string; totalPages?: number; pages?: Array<{pageNumber: number; pageName: string; purpose: string; targetAudience: string; estimatedMonthlyLeads: string}>; }
  interface CampaignStrategy { explanation?: string; campaignTip?: string; segments?: Array<{audienceName: string; emailSubjectLine: string; landingPageUrl: string; expectedConversionRate: string; keyMessage: string}>; }
  const seoData = page.seoData as SeoData | null;
  const siteStrategy = page.siteStrategy as SiteStrategy | null;
  const campaignStrategy = page.campaignStrategy as CampaignStrategy | null;

  const handleActivate = () => {
    checkoutMutation.mutate({
      origin: window.location.origin,
      samplePageSlug: slug,
      businessName: page.businessName ?? undefined,
    });
  };

  const tabs: { id: Tab; label: string; icon: React.ReactNode }[] = [
    { id: "preview", label: "Your Revenue Page", icon: <Globe size={16} /> },
    { id: "seo", label: "SEO Blueprint", icon: <Search size={16} /> },
    { id: "strategy", label: "Site Strategy", icon: <BarChart3 size={16} /> },
    { id: "campaign", label: "Campaign Strategy", icon: <Mail size={16} /> },
  ];

  return (
    <div className="min-h-screen bg-[#080810]" style={{ fontFamily: "'Inter', sans-serif" }}>
      {/* Top bar */}
      <div className="sticky top-0 z-50 bg-[#0d0d1f]/95 backdrop-blur border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Link href="/">
              <button className="flex items-center gap-1.5 text-white/60 hover:text-white text-sm transition-colors">
                <ArrowLeft size={14} />
                Back
              </button>
            </Link>
            <div className="w-px h-4 bg-white/20" />
            <div>
              <span className="text-white font-semibold text-sm">{page.businessName}</span>
              <span className="text-white/40 text-xs ml-2">· Revenue Page for {page.targetAudience}</span>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Badge className="bg-green-500/20 text-green-400 border-green-500/30 text-xs">
              Free Sample
            </Badge>
            <Link href="/tools/icp-scanner">
              <Button size="sm" className="bg-orange-500 hover:bg-orange-600 text-white text-xs h-8">
                Get All 30 Pages →
              </Button>
            </Link>
          </div>
        </div>

        {/* Tabs */}
        <div className="max-w-7xl mx-auto px-4 flex gap-1 pb-0">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-1.5 px-4 py-2.5 text-sm font-medium border-b-2 transition-colors ${
                activeTab === tab.id
                  ? "border-orange-500 text-orange-400"
                  : "border-transparent text-white/50 hover:text-white/80"
              }`}
            >
              {tab.icon}
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Tab content */}
      <div className="max-w-7xl mx-auto">

        {/* TAB 1: Page Preview */}
        {activeTab === "preview" && (
          <div>
            {/* Upgrade banner */}
            <div className="bg-gradient-to-r from-orange-600 to-orange-500 px-6 py-4">
              <div className="max-w-4xl mx-auto flex items-center justify-between gap-4 flex-wrap">
                <div>
                  <p className="text-white font-bold text-sm">🎉 This Revenue Page was built FREE for {page.businessName} by Better Business Partners LLC</p>
                  <p className="text-orange-100 text-xs mt-0.5">Want all 30 audience pages built, hosted, and live? Activate your Revenue Page Hub below.</p>
                </div>
                <Button
                  size="sm"
                  onClick={handleActivate}
                  disabled={checkoutMutation.isPending}
                  className="bg-white text-orange-600 hover:bg-orange-50 font-bold shrink-0 disabled:opacity-60"
                >
                  {checkoutMutation.isPending ? (
                    <><Loader2 size={14} className="animate-spin mr-1" /> Opening…</>
                  ) : (
                    "Activate My Pages →"
                  )}
                </Button>
              </div>
            </div>

            {/* Page iframe */}
            <div className="bg-[#0a0a18] p-4">
              <div className="bg-white rounded-xl overflow-hidden shadow-2xl" style={{ minHeight: "800px" }}>
                <iframe
                  srcDoc={page.pageHtml ?? undefined}
                  className="w-full"
                  style={{ height: "900px", border: "none" }}
                  title={`Revenue Page for ${page.targetAudience}`}
                  sandbox="allow-same-origin allow-scripts allow-forms"
                />
              </div>
            </div>

            {/* Activation offer */}
            <div id="activate" className="px-6 py-16 bg-gradient-to-b from-[#0a0a18] to-[#0d0d2a]">
              <div className="max-w-3xl mx-auto text-center">
                <Badge className="bg-orange-500/20 text-orange-400 border-orange-500/30 mb-4">
                  Ready to Go Live?
                </Badge>
                <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                  Activate Your Revenue Page Hub
                </h2>
                <p className="text-white/60 text-lg mb-8 max-w-xl mx-auto">
                  You do not need to rebuild your website. You do not need to call your web designer. You do not need to talk to IT.
                </p>

                {/* Pricing card */}
                <div className="bg-gradient-to-b from-[#1a1a3a] to-[#0f0f25] border border-orange-500/30 rounded-2xl p-8 mb-8 text-left">
                  <div className="flex items-start justify-between flex-wrap gap-4 mb-6">
                    <div>
                      <h3 className="text-xl font-bold text-white">Starter Revenue Page Hub</h3>
                      <p className="text-white/60 text-sm mt-1">Everything you need to turn your website into a lead machine</p>
                    </div>
                    <div className="text-right">
                      <div className="text-3xl font-bold text-orange-400">$995</div>
                      <div className="text-white/50 text-sm">setup + $199/month</div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-6">
                    {[
                      "Website scan & audience discovery",
                      "10 suggested Revenue Pages",
                      "2 AI-built starter Revenue Pages",
                      "Hosted live page hub",
                      "Lead capture forms on every page",
                      "Mobile-friendly design",
                      "Basic SEO setup",
                      "Self-service editing access",
                      "Monthly hosting & updates",
                      "Human review before launch",
                    ].map((feature) => (
                      <div key={feature} className="flex items-center gap-2 text-sm text-white/80">
                        <div className="w-4 h-4 rounded-full bg-green-500/20 border border-green-500/40 flex items-center justify-center shrink-0">
                          <Check size={10} className="text-green-400" />
                        </div>
                        {feature}
                      </div>
                    ))}
                  </div>

                  <p className="text-white/40 text-xs mb-4 italic">"You can edit your pages before publishing. You're never locked in."</p>

                  <Button
                    onClick={handleActivate}
                    disabled={checkoutMutation.isPending}
                    className="w-full bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white font-bold text-lg py-6 rounded-xl disabled:opacity-60"
                  >
                    {checkoutMutation.isPending ? (
                      <><Loader2 size={20} className="animate-spin mr-2" /> Opening Checkout…</>
                    ) : (
                      "Activate My Revenue Pages →"
                    )}
                  </Button>
                  <p className="text-center text-white/40 text-xs mt-3">Secure checkout · Cancel anytime · Human review included</p>
                </div>

                {/* Secondary options */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-left">
                  {[
                    { title: "Connect to My Domain", desc: "Use pages.yourbusiness.com instead of our hosting.", icon: "🌐" },
                    { title: "Add to My Existing Site", desc: "We can help move approved pages into your current website.", icon: "🔗" },
                    { title: "Transfer / Buyout", desc: "Want to own the pages outright? We can package them for transfer.", icon: "📦" },
                  ].map((opt) => (
                    <div key={opt.title} className="bg-white/5 border border-white/10 rounded-xl p-4">
                      <div className="text-2xl mb-2">{opt.icon}</div>
                      <div className="text-white font-semibold text-sm mb-1">{opt.title}</div>
                      <div className="text-white/50 text-xs">{opt.desc}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: SEO Blueprint */}
        {activeTab === "seo" && (
          <div className="px-6 py-10 max-w-4xl mx-auto">
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-white mb-2">SEO Blueprint for This Page</h2>
              <p className="text-white/60">Copy these tags exactly into your page's HTML head section to maximize search engine visibility and social sharing.</p>
            </div>

            {seoData ? (
              <div className="space-y-6">
                {/* Title & Meta */}
                <div className="bg-white/5 border border-white/10 rounded-xl p-6">
                  <h3 className="text-white font-semibold mb-4 flex items-center gap-2">
                    <Search size={16} className="text-orange-400" />
                    Search Engine Tags
                  </h3>
                  <div className="space-y-4">
                    {[
                      { label: "Title Tag (60 chars max)", key: "titleTag", tag: `<title>${String(seoData.titleTag ?? '')}</title>` },
                      { label: "Meta Description (155 chars max)", key: "metaDescription", tag: `<meta name="description" content="${String(seoData.metaDescription ?? '')}" />` },
                      { label: "H1 Tag", key: "h1", tag: `<h1>${String(seoData.h1 ?? '')}</h1>` },
                      { label: "Canonical URL", key: "canonicalUrl", tag: `<link rel="canonical" href="${String(seoData.canonicalUrl ?? '')}" />` },
                    ].map((item) => (
                      <div key={item.key} className="bg-black/30 rounded-lg p-4">
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-white/60 text-xs font-medium uppercase tracking-wide">{item.label}</span>
                          <CopyButton text={item.tag} label="Copy" />
                        </div>
                        <code className="text-orange-300 text-sm break-all">{item.tag}</code>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Open Graph */}
                {seoData.openGraphTitle && (
                <div className="bg-white/5 border border-white/10 rounded-xl p-6">
                  <h3 className="text-white font-semibold mb-4 flex items-center gap-2">
                    <span className="text-blue-400">f</span>
                    Open Graph (Facebook / LinkedIn)
                  </h3>
                  <div className="space-y-3">
                    {[
                      { label: "OG Title", tag: `<meta property="og:title" content="${String(seoData.openGraphTitle)}" />` },
                      { label: "OG Description", tag: `<meta property="og:description" content="${String(seoData.openGraphDescription ?? '')}" />` },
                      { label: "OG Type", tag: `<meta property="og:type" content="website" />` },
                      { label: "OG URL", tag: `<meta property="og:url" content="${String(seoData.canonicalUrl ?? '')}" />` },
                    ].map((item) => (
                      <div key={item.label} className="bg-black/30 rounded-lg p-3">
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-white/50 text-xs">{item.label}</span>
                          <CopyButton text={item.tag} label="Copy" />
                        </div>
                        <code className="text-blue-300 text-xs break-all">{item.tag}</code>
                      </div>
                    ))}
                  </div>
                </div>
                )}

                {/* Twitter Card */}
                <div className="bg-white/5 border border-white/10 rounded-xl p-6">
                  <h3 className="text-white font-semibold mb-4 flex items-center gap-2">
                    <span className="text-sky-400">𝕏</span>
                    Twitter / X Card
                  </h3>
                  <div className="space-y-3">
                    {[
                      { label: "Card Type", tag: `<meta name="twitter:card" content="summary_large_image" />` },
                      { label: "Twitter Title", tag: `<meta name="twitter:title" content="${seoData.twitterCardTitle}" />` },
                      { label: "Twitter Description", tag: `<meta name="twitter:description" content="${seoData.twitterCardDescription}" />` },
                    ].map((item) => (
                      <div key={item.label} className="bg-black/30 rounded-lg p-3">
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-white/50 text-xs">{item.label}</span>
                          <CopyButton text={item.tag} label="Copy" />
                        </div>
                        <code className="text-sky-300 text-xs break-all">{item.tag}</code>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Schema Markup */}
                {seoData.schemaMarkup && (
                  <div className="bg-white/5 border border-white/10 rounded-xl p-6">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="text-white font-semibold flex items-center gap-2">
                        <span className="text-green-400">{ }</span>
                        Schema Markup (JSON-LD)
                      </h3>
                      <CopyButton text={`<script type="application/ld+json">${seoData.schemaMarkup}</script>`} label="Copy All" />
                    </div>
                    <pre className="bg-black/40 rounded-lg p-4 text-green-300 text-xs overflow-x-auto">
                      {`<script type="application/ld+json">\n${seoData.schemaMarkup}\n</script>`}
                    </pre>
                  </div>
                )}

                {/* Google Submission Steps */}
                {Array.isArray(seoData.googleSubmissionSteps) && (
                  <div className="bg-white/5 border border-white/10 rounded-xl p-6">
                    <h3 className="text-white font-semibold mb-4 flex items-center gap-2">
                      <span className="text-red-400">G</span>
                      How to Submit to Google Search Console
                    </h3>
                    <div className="space-y-3">
                      {(seoData.googleSubmissionSteps as string[]).map((step, i) => (
                        <div key={i} className="flex items-start gap-3">
                          <div className="w-6 h-6 rounded-full bg-orange-500/20 border border-orange-500/40 flex items-center justify-center shrink-0 mt-0.5">
                            <span className="text-orange-400 text-xs font-bold">{i + 1}</span>
                          </div>
                          <p className="text-white/70 text-sm">{step}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Keywords */}
                {Array.isArray(seoData.keywords) && (
                  <div className="bg-white/5 border border-white/10 rounded-xl p-6">
                    <h3 className="text-white font-semibold mb-4">Target Keywords</h3>
                    <div className="flex flex-wrap gap-2">
                      {(seoData.keywords as string[]).map((kw) => (
                        <span key={kw} className="px-3 py-1 bg-orange-500/10 border border-orange-500/20 rounded-full text-orange-300 text-sm">
                          {kw}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <p className="text-white/50">SEO data not available for this page.</p>
            )}
          </div>
        )}

        {/* TAB 3: Site Strategy */}
        {activeTab === "strategy" && (
          <div className="px-6 py-10 max-w-4xl mx-auto">
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-white mb-2">Your Full Site Strategy</h2>
              <p className="text-white/60">
                {(siteStrategy?.explanation as string) || "A complete roadmap for building a site that dominates your market."}
              </p>
            </div>

            {siteStrategy ? (
              <div className="space-y-6">
                {/* Revenue impact */}
                {typeof siteStrategy.revenueImpact === 'string' && (
                  <div className="bg-gradient-to-r from-green-900/30 to-emerald-900/20 border border-green-500/30 rounded-xl p-6">
                    <h3 className="text-green-400 font-bold mb-2">💰 Revenue Impact</h3>
                    <p className="text-white/80">{siteStrategy.revenueImpact as string}</p>
                  </div>
                )}

                {/* Page list */}
                <div className="bg-white/5 border border-white/10 rounded-xl p-6">
                  <h3 className="text-white font-semibold mb-4">
                    Your {siteStrategy.totalPages as number || 28}-Page Site Blueprint
                  </h3>
                  <div className="space-y-3">
                    {Array.isArray(siteStrategy.pages) && (siteStrategy.pages as Array<{pageNumber: number; pageName: string; purpose: string; targetAudience: string; estimatedMonthlyLeads: string}>).map((p) => (
                      <div key={p.pageNumber} className="flex items-start gap-4 p-3 bg-black/20 rounded-lg">
                        <div className="w-8 h-8 rounded-lg bg-orange-500/20 border border-orange-500/30 flex items-center justify-center shrink-0">
                          <span className="text-orange-400 text-xs font-bold">{p.pageNumber}</span>
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 flex-wrap">
                            <span className="text-white font-medium text-sm">{p.pageName}</span>
                            <Badge className="bg-white/10 text-white/60 border-white/10 text-xs">{p.targetAudience}</Badge>
                          </div>
                          <p className="text-white/50 text-xs mt-0.5">{p.purpose}</p>
                        </div>
                        <div className="text-right shrink-0">
                          <div className="text-green-400 text-xs font-medium">{p.estimatedMonthlyLeads}</div>
                          <div className="text-white/30 text-xs">leads/mo</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* CTA */}
                <div className="bg-gradient-to-r from-orange-900/30 to-orange-800/20 border border-orange-500/30 rounded-xl p-6 text-center">
                  <h3 className="text-white font-bold text-lg mb-2">Ready to build all {siteStrategy.totalPages as number || 28} pages?</h3>
                  <p className="text-white/60 text-sm mb-4">Activate your Revenue Page Hub and we'll build, host, and update them for you.</p>
                  <Button
                    onClick={handleActivate}
                    disabled={checkoutMutation.isPending}
                    className="bg-orange-500 hover:bg-orange-600 text-white font-bold disabled:opacity-60"
                  >
                    {checkoutMutation.isPending ? (
                      <><Loader2 size={16} className="animate-spin mr-2" /> Opening Checkout…</>
                    ) : (
                      "Activate My Revenue Pages →"
                    )}
                  </Button>
                </div>
              </div>
            ) : (
              <p className="text-white/50">Strategy data not available.</p>
            )}
          </div>
        )}

        {/* TAB 4: Campaign Strategy */}
        {activeTab === "campaign" && (
          <div className="px-6 py-10 max-w-4xl mx-auto">
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-white mb-2">Campaign Strategy</h2>
              <p className="text-white/60">
                {(campaignStrategy?.explanation as string) || "Send the right message to the right person. Each audience gets their own page — and their own email."}
              </p>
            </div>

            {campaignStrategy ? (
              <div className="space-y-6">
                {/* Campaign tip */}
                {typeof campaignStrategy.campaignTip === 'string' && (
                  <div className="bg-blue-900/20 border border-blue-500/30 rounded-xl p-5">
                    <p className="text-blue-300 text-sm">💡 {campaignStrategy.campaignTip as string}</p>
                  </div>
                )}

                {/* Segments */}
                <div className="space-y-4">
                  {Array.isArray(campaignStrategy.segments) && (campaignStrategy.segments as Array<{audienceName: string; emailSubjectLine: string; landingPageUrl: string; expectedConversionRate: string; keyMessage: string}>).map((seg, i) => (
                    <div key={i} className="bg-white/5 border border-white/10 rounded-xl p-6">
                      <div className="flex items-start justify-between gap-4 mb-4">
                        <div>
                          <h3 className="text-white font-semibold">{seg.audienceName}</h3>
                          <p className="text-white/50 text-sm mt-0.5">{seg.keyMessage}</p>
                        </div>
                        <Badge className="bg-green-500/20 text-green-400 border-green-500/30 shrink-0">
                          {seg.expectedConversionRate} conversion
                        </Badge>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="bg-black/30 rounded-lg p-3">
                          <div className="text-white/40 text-xs mb-1 uppercase tracking-wide">Email Subject Line</div>
                          <div className="text-white text-sm font-medium">"{seg.emailSubjectLine}"</div>
                        </div>
                        <div className="bg-black/30 rounded-lg p-3">
                          <div className="text-white/40 text-xs mb-1 uppercase tracking-wide">Landing Page URL</div>
                          <div className="text-orange-300 text-sm font-mono">{seg.landingPageUrl}</div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Why segmentation works */}
                <div className="bg-white/5 border border-white/10 rounded-xl p-6">
                  <h3 className="text-white font-semibold mb-3">Why This Works</h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {[
                      { stat: "3-5×", label: "Higher conversion rate when the page matches the audience" },
                      { stat: "40%", label: "More email opens when the subject line speaks to their specific situation" },
                      { stat: "2×", label: "More leads from the same ad spend when you use audience-specific pages" },
                    ].map((item) => (
                      <div key={item.label} className="text-center p-4 bg-black/20 rounded-lg">
                        <div className="text-3xl font-bold text-orange-400 mb-1">{item.stat}</div>
                        <div className="text-white/60 text-xs">{item.label}</div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* CTA */}
                <div className="bg-gradient-to-r from-orange-900/30 to-orange-800/20 border border-orange-500/30 rounded-xl p-6 text-center">
                  <h3 className="text-white font-bold text-lg mb-2">Ready to run campaigns that actually convert?</h3>
                  <p className="text-white/60 text-sm mb-4">Activate your Revenue Page Hub and get all your audience pages live and ready for campaigns.</p>
                  <Button
                    onClick={handleActivate}
                    disabled={checkoutMutation.isPending}
                    className="bg-orange-500 hover:bg-orange-600 text-white font-bold disabled:opacity-60"
                  >
                    {checkoutMutation.isPending ? (
                      <><Loader2 size={16} className="animate-spin mr-2" /> Opening Checkout…</>
                    ) : (
                      "Activate My Revenue Pages →"
                    )}
                  </Button>
                </div>
              </div>
            ) : (
              <p className="text-white/50">Campaign strategy data not available.</p>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
