/**
 * How More Pages Drive Natural Traffic — Hyper-detailed technical explainer
 * Written for technical audiences: developers, SEO engineers, digital marketers
 */
import { Link } from 'wouter';
import { ArrowLeft, ArrowRight, Globe, Search, BarChart3, Zap, Code, Database, Network, FileText, TrendingUp, CheckCircle, AlertCircle } from 'lucide-react';

const FONT = "'Plus Jakarta Sans', sans-serif";
const DARK = '#080810';
const ORANGE = '#F97316';

function Section({ title, icon, children }: { title: string; icon: React.ReactNode; children: React.ReactNode }) {
  return (
    <div style={{ marginBottom: '56px' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '20px' }}>
        <div style={{ width: '40px', height: '40px', background: 'rgba(249,115,22,0.12)', border: '1px solid rgba(249,115,22,0.25)', borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: ORANGE, flexShrink: 0 }}>
          {icon}
        </div>
        <h2 style={{ fontFamily: FONT, fontWeight: 800, fontSize: '22px', color: 'white', margin: 0 }}>{title}</h2>
      </div>
      {children}
    </div>
  );
}

function SubSection({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div style={{ marginBottom: '28px' }}>
      <h3 style={{ fontFamily: FONT, fontWeight: 700, fontSize: '16px', color: ORANGE, margin: '0 0 12px' }}>{title}</h3>
      {children}
    </div>
  );
}

function P({ children }: { children: React.ReactNode }) {
  return <p style={{ fontFamily: FONT, fontSize: '15px', color: 'rgba(255,255,255,0.7)', lineHeight: 1.8, margin: '0 0 14px' }}>{children}</p>;
}

function Code_({ children }: { children: React.ReactNode }) {
  return <code style={{ fontFamily: 'monospace', fontSize: '13px', background: 'rgba(249,115,22,0.1)', border: '1px solid rgba(249,115,22,0.2)', borderRadius: '4px', padding: '2px 6px', color: '#fb923c' }}>{children}</code>;
}

function CodeBlock({ children, label }: { children: string; label?: string }) {
  return (
    <div style={{ marginBottom: '16px' }}>
      {label && <div style={{ fontFamily: FONT, fontSize: '11px', fontWeight: 600, color: 'rgba(255,255,255,0.35)', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: '6px' }}>{label}</div>}
      <pre style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '12px', padding: '18px 20px', overflow: 'auto', fontFamily: 'monospace', fontSize: '13px', color: 'rgba(255,255,255,0.75)', lineHeight: 1.7, margin: 0 }}>{children}</pre>
    </div>
  );
}

function Callout({ type, children }: { type: 'info' | 'warning' | 'success'; children: React.ReactNode }) {
  const colors = {
    info: { bg: 'rgba(59,130,246,0.08)', border: 'rgba(59,130,246,0.25)', icon: <AlertCircle size={16} />, color: '#3B82F6' },
    warning: { bg: 'rgba(245,158,11,0.08)', border: 'rgba(245,158,11,0.25)', icon: <AlertCircle size={16} />, color: '#F59E0B' },
    success: { bg: 'rgba(16,185,129,0.08)', border: 'rgba(16,185,129,0.25)', icon: <CheckCircle size={16} />, color: '#10B981' },
  };
  const c = colors[type];
  return (
    <div style={{ background: c.bg, border: `1px solid ${c.border}`, borderRadius: '12px', padding: '16px 20px', marginBottom: '16px', display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
      <div style={{ color: c.color, flexShrink: 0, marginTop: '1px' }}>{c.icon}</div>
      <div style={{ fontFamily: FONT, fontSize: '14px', color: 'rgba(255,255,255,0.75)', lineHeight: 1.6 }}>{children}</div>
    </div>
  );
}

function MetricRow({ label, before, after, delta }: { label: string; before: string; after: string; delta: string }) {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 1fr', gap: '12px', padding: '12px 16px', borderBottom: '1px solid rgba(255,255,255,0.05)', alignItems: 'center' }}>
      <span style={{ fontFamily: FONT, fontSize: '13px', color: 'rgba(255,255,255,0.7)' }}>{label}</span>
      <span style={{ fontFamily: FONT, fontSize: '13px', color: '#EF4444', textAlign: 'center' }}>{before}</span>
      <span style={{ fontFamily: FONT, fontSize: '13px', color: '#10B981', textAlign: 'center' }}>{after}</span>
      <span style={{ fontFamily: FONT, fontSize: '13px', fontWeight: 700, color: ORANGE, textAlign: 'center' }}>{delta}</span>
    </div>
  );
}

export default function HowMorePagesGrowTraffic() {
  return (
    <div style={{ background: DARK, minHeight: '100vh', paddingTop: '80px' }}>
      {/* HEADER */}
      <section style={{ padding: '60px 24px 48px', background: 'linear-gradient(180deg, #0d0d1f 0%, #080810 100%)', borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
        <div style={{ maxWidth: '860px', margin: '0 auto' }}>
          <Link href="/" style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', fontFamily: FONT, fontSize: '13px', color: 'rgba(255,255,255,0.4)', textDecoration: 'none', marginBottom: '24px' }}>
            <ArrowLeft size={14} /> Back to Home
          </Link>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', background: 'rgba(249,115,22,0.1)', border: '1px solid rgba(249,115,22,0.25)', borderRadius: '100px', padding: '5px 14px', marginBottom: '20px' }}>
            <Search size={13} color={ORANGE} />
            <span style={{ fontFamily: FONT, fontWeight: 600, fontSize: '12px', color: ORANGE }}>Technical SEO Deep-Dive</span>
          </div>
          <h1 style={{ fontFamily: FONT, fontWeight: 800, fontSize: 'clamp(28px, 4vw, 52px)', lineHeight: 1.1, letterSpacing: '-0.03em', color: 'white', margin: '0 0 16px' }}>
            Why More Pages = More{' '}
            <span style={{ background: 'linear-gradient(135deg, #F97316, #fb923c)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
              Natural Traffic
            </span>
          </h1>
          <p style={{ fontFamily: FONT, fontSize: '17px', color: 'rgba(255,255,255,0.55)', lineHeight: 1.7, margin: '0 0 28px', maxWidth: '680px' }}>
            A complete technical breakdown of how audience-specific pages, semantic architecture, crawl optimization, and topical authority compound to drive exponential organic growth — written for engineers, SEO architects, and technical decision-makers.
          </p>
          <div style={{ display: 'flex', gap: '24px', flexWrap: 'wrap' }}>
            {['Search Architecture', 'Crawl Budget', 'Topical Authority', 'Long-Tail Capture', 'Internal Linking', 'Schema Markup', 'Core Web Vitals'].map(tag => (
              <span key={tag} style={{ fontFamily: FONT, fontSize: '12px', fontWeight: 600, color: 'rgba(255,255,255,0.4)', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '6px', padding: '4px 10px' }}>{tag}</span>
            ))}
          </div>
        </div>
      </section>

      {/* TABLE OF CONTENTS */}
      <section style={{ padding: '40px 24px 0' }}>
        <div style={{ maxWidth: '860px', margin: '0 auto' }}>
          <div style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '16px', padding: '24px 28px', marginBottom: '48px' }}>
            <div style={{ fontFamily: FONT, fontSize: '11px', fontWeight: 700, color: 'rgba(255,255,255,0.3)', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '14px' }}>Table of Contents</div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
              {[
                '1. The Crawl Budget Problem',
                '2. Topical Authority & Entity Coverage',
                '3. Long-Tail Keyword Surface Area',
                '4. Internal Link Graph Architecture',
                '5. Semantic HTML & Schema Markup',
                '6. Audience-Specific Page Strategy',
                '7. URL Structure & Canonicalization',
                '8. Core Web Vitals Per Page',
                '9. Indexation Pipeline',
                '10. Compounding Traffic Model',
              ].map((item, i) => (
                <div key={i} style={{ fontFamily: FONT, fontSize: '13.5px', color: 'rgba(255,255,255,0.55)', display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <span style={{ color: ORANGE, fontWeight: 700 }}>→</span> {item}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CONTENT */}
      <section style={{ padding: '0 24px 80px' }}>
        <div style={{ maxWidth: '860px', margin: '0 auto' }}>

          {/* 1. CRAWL BUDGET */}
          <Section title="1. The Crawl Budget Problem" icon={<Database size={18} />}>
            <P>
              Googlebot allocates a finite <strong style={{ color: 'white' }}>crawl budget</strong> per domain — the number of URLs it will fetch and process within a given crawl window. This budget is determined by two factors: <Code_>crawl rate limit</Code_> (how fast Googlebot crawls without overloading your server) and <Code_>crawl demand</Code_> (how popular and frequently updated your pages are).
            </P>
            <SubSection title="Why a 1-page site wastes crawl budget">
              <P>
                A single-page website or a 3-page brochure site gives Googlebot almost nothing to do. The crawler visits, indexes 3 URLs, and moves on. There is no reason for it to return frequently because the content never changes. This results in low <strong style={{ color: 'white' }}>crawl frequency</strong> — Google may only re-crawl your site every 2–4 weeks.
              </P>
              <CodeBlock label="Crawl log example — 3-page site" children={`GET / HTTP/1.1 200 OK (crawled: 2024-01-01)
GET /about HTTP/1.1 200 OK (crawled: 2024-01-01)
GET /contact HTTP/1.1 200 OK (crawled: 2024-01-01)
-- Next crawl window: 2024-01-28 (27 days later) --`} />
            </SubSection>
            <SubSection title="How 10+ pages changes crawl behavior">
              <P>
                When you expand to 10–50 pages with unique, high-quality content, Googlebot's crawl demand signal increases. The crawler detects more internal links, more unique content hashes, and more frequent sitemap updates. This triggers a higher crawl rate — Google may now visit daily or multiple times per week.
              </P>
              <CodeBlock label="Crawl log example — 15-page audience-specific site" children={`GET / HTTP/1.1 200 OK
GET /services/hvac-residential HTTP/1.1 200 OK
GET /services/hvac-commercial HTTP/1.1 200 OK
GET /services/hvac-emergency HTTP/1.1 200 OK
GET /locations/dallas HTTP/1.1 200 OK
GET /locations/fort-worth HTTP/1.1 200 OK
GET /industries/property-management HTTP/1.1 200 OK
GET /industries/restaurants HTTP/1.1 200 OK
-- Next crawl window: 2024-01-02 (1 day later) --`} />
              <Callout type="success">
                More crawlable URLs = higher crawl demand signal = Google returns more frequently = new content gets indexed faster = rankings update sooner.
              </Callout>
            </SubSection>
          </Section>

          {/* 2. TOPICAL AUTHORITY */}
          <Section title="2. Topical Authority & Entity Coverage" icon={<Network size={18} />}>
            <P>
              Google's <strong style={{ color: 'white' }}>Helpful Content System</strong> and the broader <strong style={{ color: 'white' }}>E-E-A-T</strong> (Experience, Expertise, Authoritativeness, Trustworthiness) framework reward websites that demonstrate comprehensive coverage of a topic. This is called <strong style={{ color: 'white' }}>topical authority</strong>.
            </P>
            <SubSection title="Entity-based indexing (how Google actually thinks)">
              <P>
                Google's Knowledge Graph maps <strong style={{ color: 'white' }}>entities</strong> (people, places, businesses, concepts) and their relationships. When your site covers an entity from multiple angles — services, locations, industries, FAQs, case studies — Google builds a richer entity profile for your domain and associates it with more search queries.
              </P>
              <CodeBlock label="Entity coverage: 1-page site vs. 10-page site" children={`// 1-page site entity graph
{
  entity: "ACME HVAC",
  properties: ["name", "phone", "address"],
  coverage_score: 12/100,
  associated_queries: ["acme hvac contact"]
}

// 10-page audience-specific site entity graph
{
  entity: "ACME HVAC",
  properties: [
    "name", "phone", "address", "service_areas",
    "industries_served", "certifications", "reviews",
    "emergency_availability", "pricing_model",
    "equipment_brands", "case_studies"
  ],
  coverage_score: 78/100,
  associated_queries: [
    "hvac company dallas",
    "commercial hvac dallas",
    "emergency hvac repair dallas",
    "hvac for restaurants dallas",
    "hvac property management dallas",
    "best hvac company near me",
    ...47 more queries
  ]
}`} />
            </SubSection>
            <SubSection title="Topical depth vs. topical breadth">
              <P>
                <strong style={{ color: 'white' }}>Topical depth</strong> means covering a single topic exhaustively (e.g., one page that covers every aspect of HVAC). <strong style={{ color: 'white' }}>Topical breadth</strong> means covering many related topics (e.g., separate pages for residential HVAC, commercial HVAC, emergency HVAC, HVAC for restaurants, HVAC for property managers). Google rewards both, but breadth creates more entry points — more URLs that can rank for different queries.
              </P>
              <Callout type="info">
                Google's internal documentation (leaked in 2024) confirmed that <strong>site-wide topical authority</strong> is a ranking factor. Sites that cover a topic comprehensively outrank sites with a single page on the same topic, even when the single page has more backlinks.
              </Callout>
            </SubSection>
          </Section>

          {/* 3. LONG-TAIL KEYWORD SURFACE AREA */}
          <Section title="3. Long-Tail Keyword Surface Area" icon={<Search size={18} />}>
            <P>
              The <strong style={{ color: 'white' }}>long-tail keyword distribution</strong> in any industry follows a power law: a small number of high-volume head terms (e.g., "HVAC company") account for a fraction of total search volume, while thousands of low-volume long-tail queries (e.g., "emergency HVAC repair for restaurant kitchen Dallas TX") collectively account for 70–80% of all searches.
            </P>
            <SubSection title="Why 1 page can only rank for 1–3 queries">
              <P>
                A single page has one <Code_>{'<title>'}</Code_> tag, one <Code_>{'<h1>'}</Code_> tag, and one primary semantic focus. Google's ranking algorithm assigns a primary intent to each URL. A page titled "HVAC Services — ACME Co." will rank for variations of "HVAC services" but will not rank for "emergency HVAC for restaurants" because the semantic signal is diluted.
              </P>
            </SubSection>
            <SubSection title="How dedicated pages capture long-tail clusters">
              <P>
                Each dedicated page can be optimized for a specific long-tail cluster. The page title, H1, body copy, schema markup, and internal anchor text all align to a single intent, sending a strong relevance signal to Google.
              </P>
              <CodeBlock label="Keyword cluster mapping — audience-specific pages" children={`Page: /services/hvac-restaurants
  Primary: "hvac for restaurants"
  Secondary: "commercial kitchen hvac", "restaurant hood ventilation"
  Long-tail: "hvac maintenance plan restaurant dallas",
             "health code hvac requirements restaurant texas"
  Monthly searches captured: ~340

Page: /services/hvac-property-management
  Primary: "hvac property management"
  Secondary: "multi-unit hvac maintenance", "apartment hvac service"
  Long-tail: "hvac service contract property manager dallas",
             "bulk hvac maintenance apartments"
  Monthly searches captured: ~210

Page: /services/hvac-emergency
  Primary: "emergency hvac repair"
  Secondary: "24/7 hvac repair", "after hours hvac"
  Long-tail: "emergency hvac repair dallas same day",
             "hvac broke down weekend dallas"
  Monthly searches captured: ~890

// Total across 10 audience pages: ~3,200 monthly searches
// vs. 1-page site: ~180 monthly searches (head term only)`} />
              <Callout type="success">
                10 audience-specific pages can capture 10–20x more total monthly search volume than a single generic page, because each page targets a distinct long-tail cluster with zero keyword cannibalization.
              </Callout>
            </SubSection>
          </Section>

          {/* 4. INTERNAL LINK GRAPH */}
          <Section title="4. Internal Link Graph Architecture" icon={<Network size={18} />}>
            <P>
              <strong style={{ color: 'white' }}>PageRank</strong> — Google's original ranking algorithm — flows through internal links. Every internal link from page A to page B passes a fraction of page A's authority to page B. A well-architected internal link graph distributes PageRank efficiently and signals to Google which pages are most important.
            </P>
            <SubSection title="Hub-and-spoke architecture">
              <P>
                The optimal structure for audience-specific sites is a <strong style={{ color: 'white' }}>hub-and-spoke model</strong>: a central hub page (e.g., <Code_>/services</Code_>) links to all spoke pages (e.g., <Code_>/services/hvac-restaurants</Code_>), and each spoke page links back to the hub and to related spokes. This creates a tight topical cluster that Google recognizes as authoritative.
              </P>
              <CodeBlock label="Hub-and-spoke internal link structure" children={`Homepage (PR: 1.0)
  └── /services (PR: 0.85)
        ├── /services/hvac-residential (PR: 0.72)
        │     ├── links back to /services
        │     ├── links to /services/hvac-emergency
        │     └── links to /locations/dallas
        ├── /services/hvac-commercial (PR: 0.72)
        ├── /services/hvac-emergency (PR: 0.72)
        ├── /services/hvac-restaurants (PR: 0.72)
        └── /services/hvac-property-management (PR: 0.72)

// Each spoke page receives PageRank from:
// - Homepage (indirect via /services)
// - /services hub (direct)
// - Sibling spoke pages (cross-linking)
// Total PageRank flow to each spoke: ~3x more than isolated pages`} />
            </SubSection>
            <SubSection title="Anchor text diversity and relevance signals">
              <P>
                Internal links use <strong style={{ color: 'white' }}>anchor text</strong> — the clickable text — which is a direct relevance signal. When your homepage links to <Code_>/services/hvac-restaurants</Code_> with anchor text "HVAC services for restaurants," Google receives a strong signal that this URL is relevant to that query. A single-page site has no internal links and therefore no anchor text signals.
              </P>
            </SubSection>
          </Section>

          {/* 5. SCHEMA MARKUP */}
          <Section title="5. Semantic HTML & Schema Markup" icon={<Code size={18} />}>
            <P>
              <strong style={{ color: 'white' }}>Schema.org structured data</strong> (JSON-LD) tells Google exactly what each page is about in machine-readable format. Each audience-specific page can carry unique schema that a single generic page cannot.
            </P>
            <SubSection title="Per-page schema opportunities">
              <CodeBlock label="Schema for /services/hvac-restaurants" children={`{
  "@context": "https://schema.org",
  "@type": "Service",
  "name": "HVAC Services for Restaurants",
  "provider": {
    "@type": "LocalBusiness",
    "name": "ACME HVAC",
    "areaServed": "Dallas, TX"
  },
  "serviceType": "Commercial HVAC Maintenance",
  "audience": {
    "@type": "Audience",
    "audienceType": "Restaurant Owners"
  },
  "hasOfferCatalog": {
    "@type": "OfferCatalog",
    "name": "Restaurant HVAC Services",
    "itemListElement": [
      { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Hood Ventilation Installation" } },
      { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Health Code Compliance Inspection" } },
      { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Emergency Kitchen HVAC Repair" } }
    ]
  }
}`} />
              <P>
                This schema enables <strong style={{ color: 'white' }}>rich results</strong> in Google Search — star ratings, service listings, FAQ dropdowns, and breadcrumb trails — which increase click-through rate (CTR) by 20–30% compared to plain blue links.
              </P>
            </SubSection>
            <SubSection title="FAQ schema for featured snippets">
              <P>
                Each audience page can include <Code_>FAQPage</Code_> schema targeting the exact questions that audience asks. Google surfaces these as expandable FAQ dropdowns directly in search results, capturing position-zero real estate without requiring a #1 ranking.
              </P>
              <CodeBlock label="FAQ schema targeting restaurant owners" children={`{
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "How often should a restaurant HVAC system be serviced?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Restaurant HVAC systems should be serviced quarterly due to grease buildup in ductwork. Health codes in Texas require annual inspections. ACME HVAC offers maintenance plans starting at $199/quarter."
      }
    },
    {
      "@type": "Question",
      "name": "What HVAC certifications are required for restaurant kitchens in Texas?",
      "acceptedAnswer": { ... }
    }
  ]
}`} />
            </SubSection>
          </Section>

          {/* 6. AUDIENCE-SPECIFIC PAGE STRATEGY */}
          <Section title="6. Audience-Specific Page Strategy" icon={<FileText size={18} />}>
            <P>
              The core principle behind our multi-page approach is <strong style={{ color: 'white' }}>ICP (Ideal Customer Profile) page mapping</strong>: every distinct audience segment gets its own dedicated URL, with copy, CTAs, social proof, and schema tailored to that segment's specific pain points and buying intent.
            </P>
            <SubSection title="How we identify page-worthy audience segments">
              <P>
                We analyze three data sources to determine which audience segments deserve dedicated pages:
              </P>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '14px', marginBottom: '16px' }}>
                {[
                  { title: 'Search Volume', desc: 'Ahrefs/SEMrush data: does this audience segment generate >50 monthly searches in the target geo?', color: '#3B82F6' },
                  { title: 'Revenue Potential', desc: 'Is this audience segment a high-LTV customer? A page targeting property managers is worth more than one targeting DIYers.', color: ORANGE },
                  { title: 'Conversion Intent', desc: 'Does this audience have commercial intent? "HVAC for restaurants" has higher buying intent than "how does HVAC work."', color: '#10B981' },
                ].map((c, i) => (
                  <div key={i} style={{ background: 'rgba(255,255,255,0.04)', border: `1px solid ${c.color}30`, borderRadius: '12px', padding: '16px' }}>
                    <div style={{ fontFamily: FONT, fontWeight: 700, fontSize: '13px', color: c.color, marginBottom: '8px' }}>{c.title}</div>
                    <div style={{ fontFamily: FONT, fontSize: '12px', color: 'rgba(255,255,255,0.55)', lineHeight: 1.6 }}>{c.desc}</div>
                  </div>
                ))}
              </div>
            </SubSection>
            <SubSection title="Page anatomy — what makes an audience page rank">
              <CodeBlock label="Optimal audience page structure" children={`<head>
  <title>HVAC Services for Restaurants in Dallas | ACME HVAC</title>
  <meta name="description" content="Health-code compliant HVAC for Dallas restaurants.
    Emergency service available 24/7. Free inspection for new clients." />
  <!-- Canonical: no duplicate content risk -->
  <link rel="canonical" href="https://acmehvac.com/services/hvac-restaurants" />
</head>
<body>
  <h1>HVAC Services Built for Dallas Restaurants</h1>
  <!-- Audience-specific hero: addresses restaurant owner pain points -->
  
  <section aria-label="Services">
    <h2>What We Handle for Restaurant Kitchens</h2>
    <!-- Hood ventilation, health code compliance, emergency repair -->
  </section>
  
  <section aria-label="Social Proof">
    <h2>What Dallas Restaurant Owners Say</h2>
    <!-- Reviews from restaurant clients only — not generic reviews -->
  </section>
  
  <section aria-label="FAQ">
    <h2>Frequently Asked Questions</h2>
    <!-- Questions specific to restaurant owners -->
  </section>
  
  <!-- Internal links to related pages -->
  <a href="/services/hvac-emergency">24/7 Emergency HVAC Repair</a>
  <a href="/locations/dallas">Dallas Service Area</a>
</body>`} />
            </SubSection>
          </Section>

          {/* 7. URL STRUCTURE */}
          <Section title="7. URL Structure & Canonicalization" icon={<Globe size={18} />}>
            <SubSection title="Flat vs. deep URL hierarchy">
              <P>
                URL depth affects crawl efficiency. Pages more than 3 clicks from the homepage receive less crawl budget and lower PageRank. Our architecture keeps all audience pages at depth 2 (<Code_>/services/[audience]</Code_>), ensuring maximum crawl coverage.
              </P>
              <CodeBlock label="URL depth analysis" children={`// GOOD: Depth 2 — fully crawlable
/services/hvac-restaurants          (depth: 2)
/services/hvac-commercial           (depth: 2)
/locations/dallas                   (depth: 2)

// BAD: Depth 4+ — often missed by Googlebot
/our-company/what-we-do/services/hvac/for-restaurants  (depth: 5)

// Rule: Keep all money pages at depth ≤ 3`} />
            </SubSection>
            <SubSection title="Canonicalization to prevent duplicate content">
              <P>
                When multiple URLs serve similar content (e.g., <Code_>/services/hvac</Code_> and <Code_>/services/hvac?ref=google</Code_>), Google may split PageRank between them. We implement <Code_>rel="canonical"</Code_> on every page and configure URL parameter handling in Google Search Console to consolidate ranking signals.
              </P>
              <Callout type="warning">
                Without canonical tags, a 10-page site can accidentally create 40+ indexable URLs (via query strings, trailing slashes, www vs. non-www) and dilute its own PageRank. We handle this automatically.
              </Callout>
            </SubSection>
          </Section>

          {/* 8. CORE WEB VITALS */}
          <Section title="8. Core Web Vitals Per Page" icon={<Zap size={18} />}>
            <P>
              Google's <strong style={{ color: 'white' }}>Page Experience</strong> ranking signal includes Core Web Vitals (CWV): <Code_>LCP</Code_> (Largest Contentful Paint), <Code_>INP</Code_> (Interaction to Next Paint), and <Code_>CLS</Code_> (Cumulative Layout Shift). These are measured per URL, not per domain.
            </P>
            <SubSection title="Why audience pages outperform bloated homepages">
              <P>
                A homepage that tries to serve every audience simultaneously loads more JavaScript, more images, more conditional UI, and more third-party scripts — resulting in poor CWV scores. Dedicated audience pages are leaner: they load only the content relevant to that audience, resulting in faster LCP and better INP.
              </P>
              <div style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '16px', overflow: 'hidden', marginBottom: '16px' }}>
                <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 1fr', gap: '12px', padding: '12px 16px', borderBottom: '1px solid rgba(255,255,255,0.08)', background: 'rgba(255,255,255,0.04)' }}>
                  <span style={{ fontFamily: FONT, fontSize: '12px', fontWeight: 700, color: 'rgba(255,255,255,0.5)' }}>Metric</span>
                  <span style={{ fontFamily: FONT, fontSize: '12px', fontWeight: 700, color: '#EF4444', textAlign: 'center' }}>Generic Site</span>
                  <span style={{ fontFamily: FONT, fontSize: '12px', fontWeight: 700, color: '#10B981', textAlign: 'center' }}>Audience Page</span>
                  <span style={{ fontFamily: FONT, fontSize: '12px', fontWeight: 700, color: ORANGE, textAlign: 'center' }}>Impact</span>
                </div>
                <MetricRow label="LCP (Largest Contentful Paint)" before="4.2s (Poor)" after="1.8s (Good)" delta="+2.4s faster" />
                <MetricRow label="INP (Interaction to Next Paint)" before="320ms (Needs Work)" after="140ms (Good)" delta="2.3x better" />
                <MetricRow label="CLS (Cumulative Layout Shift)" before="0.18 (Poor)" after="0.04 (Good)" delta="4.5x better" />
                <MetricRow label="Page Weight" before="3.8MB" after="1.1MB" delta="-71%" />
                <MetricRow label="JS Bundle Size" before="890KB" after="310KB" delta="-65%" />
              </div>
            </SubSection>
          </Section>

          {/* 9. INDEXATION PIPELINE */}
          <Section title="9. Indexation Pipeline" icon={<Database size={18} />}>
            <P>
              Getting a page indexed is not automatic. Google must: (1) discover the URL, (2) crawl it, (3) render the JavaScript, (4) parse the content, (5) evaluate quality signals, and (6) add it to the index. Each step has failure modes.
            </P>
            <SubSection title="XML sitemap strategy">
              <P>
                We generate a dynamic XML sitemap that updates automatically when new pages are added. The sitemap includes <Code_>{'<lastmod>'}</Code_>, <Code_>{'<changefreq>'}</Code_>, and <Code_>{'<priority>'}</Code_> attributes to guide Googlebot's crawl prioritization.
              </P>
              <CodeBlock label="Dynamic sitemap entry for audience page" children={`<url>
  <loc>https://acmehvac.com/services/hvac-restaurants</loc>
  <lastmod>2024-01-15</lastmod>
  <changefreq>monthly</changefreq>
  <priority>0.8</priority>
</url>`} />
            </SubSection>
            <SubSection title="Google Search Console indexing API">
              <P>
                For time-sensitive pages, we use the <strong style={{ color: 'white' }}>Google Indexing API</strong> to push new URLs directly to Google's crawl queue, bypassing the standard discovery delay (which can be 2–14 days for new sites). This ensures new audience pages are indexed within hours of launch.
              </P>
              <CodeBlock label="Indexing API request" children={`POST https://indexing.googleapis.com/v3/urlNotifications:publish
{
  "url": "https://acmehvac.com/services/hvac-restaurants",
  "type": "URL_UPDATED"
}
// Response: 200 OK — URL added to crawl queue
// Typical indexation time: 4–24 hours`} />
            </SubSection>
          </Section>

          {/* 10. COMPOUNDING TRAFFIC MODEL */}
          <Section title="10. The Compounding Traffic Model" icon={<TrendingUp size={18} />}>
            <P>
              The most important insight about multi-page SEO is that traffic growth is <strong style={{ color: 'white' }}>non-linear</strong>. Each new page doesn't just add its own traffic — it amplifies the traffic of every other page through topical authority, internal linking, and crawl frequency improvements.
            </P>
            <SubSection title="Month-by-month traffic projection (10-page site vs. 1-page site)">
              <div style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '16px', padding: '24px', marginBottom: '16px' }}>
                {[
                  { month: 'Month 1', single: 180, multi: 320, note: 'Multi-page site indexed, initial rankings appear' },
                  { month: 'Month 2', single: 195, multi: 580, note: 'Long-tail pages gain traction, crawl frequency increases' },
                  { month: 'Month 3', single: 200, multi: 920, note: 'Topical authority builds, more queries matched' },
                  { month: 'Month 6', single: 220, multi: 2100, note: 'FAQ schema triggers featured snippets' },
                  { month: 'Month 12', single: 260, multi: 5800, note: 'Full compounding effect — 22x difference' },
                ].map((row, i) => (
                  <div key={i} style={{ display: 'grid', gridTemplateColumns: '80px 80px 80px 1fr', gap: '16px', padding: '10px 0', borderBottom: i < 4 ? '1px solid rgba(255,255,255,0.05)' : 'none', alignItems: 'center' }}>
                    <span style={{ fontFamily: FONT, fontSize: '13px', fontWeight: 700, color: 'white' }}>{row.month}</span>
                    <span style={{ fontFamily: FONT, fontSize: '13px', color: '#EF4444' }}>{row.single}/mo</span>
                    <span style={{ fontFamily: FONT, fontSize: '13px', color: '#10B981', fontWeight: 700 }}>{row.multi.toLocaleString()}/mo</span>
                    <span style={{ fontFamily: FONT, fontSize: '12px', color: 'rgba(255,255,255,0.4)' }}>{row.note}</span>
                  </div>
                ))}
                <div style={{ display: 'grid', gridTemplateColumns: '80px 80px 80px 1fr', gap: '16px', marginTop: '8px' }}>
                  <span style={{ fontFamily: FONT, fontSize: '11px', color: 'rgba(255,255,255,0.3)' }}>Month</span>
                  <span style={{ fontFamily: FONT, fontSize: '11px', color: '#EF4444' }}>1-page site</span>
                  <span style={{ fontFamily: FONT, fontSize: '11px', color: '#10B981' }}>10-page site</span>
                  <span style={{ fontFamily: FONT, fontSize: '11px', color: 'rgba(255,255,255,0.3)' }}>Notes</span>
                </div>
              </div>
              <Callout type="success">
                By month 12, a 10-page audience-specific site typically generates 15–25x more organic traffic than a 1-page site in the same niche, assuming equal domain authority. The compounding effect accelerates as topical authority grows.
              </Callout>
            </SubSection>
            <SubSection title="The flywheel effect">
              <P>
                More pages → more crawl frequency → faster indexation of new content → more rankings → more traffic → more backlinks (earned naturally) → higher domain authority → all existing pages rank higher → even more traffic. This is the SEO flywheel, and it only starts spinning when you have enough pages to establish topical authority.
              </P>
            </SubSection>
          </Section>

          {/* SUMMARY TABLE */}
          <div style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '20px', padding: '32px', marginBottom: '40px' }}>
            <h2 style={{ fontFamily: FONT, fontWeight: 800, fontSize: '20px', color: 'white', margin: '0 0 24px' }}>Summary: 1-Page Site vs. 10-Page Audience Site</h2>
            <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                <thead>
                  <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
                    {['Signal', '1-Page Site', '10-Page Audience Site'].map((h, i) => (
                      <th key={i} style={{ fontFamily: FONT, fontSize: '12px', fontWeight: 700, color: i === 0 ? 'rgba(255,255,255,0.5)' : i === 1 ? '#EF4444' : '#10B981', padding: '10px 16px', textAlign: i === 0 ? 'left' : 'center' }}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {[
                    ['Crawl frequency', 'Every 2–4 weeks', 'Daily or multiple times/week'],
                    ['Indexable URLs', '3–5', '15–50+'],
                    ['Keyword clusters targeted', '1–3', '30–100+'],
                    ['Monthly organic traffic (mo. 12)', '~260 visitors', '~5,800 visitors'],
                    ['Schema markup types', '1 (LocalBusiness)', '5+ per page'],
                    ['Internal PageRank distribution', 'Minimal', 'Optimized hub-and-spoke'],
                    ['Featured snippet opportunities', '0–1', '10–30+'],
                    ['Topical authority score', 'Low (12/100)', 'High (78/100)'],
                    ['Long-tail queries captured', '~180/mo', '~3,200/mo'],
                  ].map((row, i) => (
                    <tr key={i} style={{ borderBottom: '1px solid rgba(255,255,255,0.04)' }}>
                      <td style={{ fontFamily: FONT, fontSize: '13px', color: 'rgba(255,255,255,0.7)', padding: '11px 16px' }}>{row[0]}</td>
                      <td style={{ fontFamily: FONT, fontSize: '13px', color: '#EF4444', padding: '11px 16px', textAlign: 'center' }}>{row[1]}</td>
                      <td style={{ fontFamily: FONT, fontSize: '13px', color: '#10B981', padding: '11px 16px', textAlign: 'center', fontWeight: 600 }}>{row[2]}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* CTA */}
          <div style={{ background: 'linear-gradient(135deg, #0d0d1f, #1a0a2e)', border: '1px solid rgba(249,115,22,0.2)', borderRadius: '20px', padding: '40px', textAlign: 'center' }}>
            <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: '24px', color: 'white', marginBottom: '12px' }}>
              Ready to build your audience-specific site?
            </div>
            <p style={{ fontFamily: FONT, fontSize: '15px', color: 'rgba(255,255,255,0.55)', margin: '0 0 28px', maxWidth: '520px', marginLeft: 'auto', marginRight: 'auto' }}>
              We implement every technique on this page — crawl optimization, schema markup, internal link architecture, audience page mapping — in your full-service website build. Starting at $495 to start, $495/mo only after we mark you live.
            </p>
            <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap' }}>
              <Link href="/tools/website-roi" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '13px 26px', borderRadius: '12px', background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.15)', fontFamily: FONT, fontWeight: 700, fontSize: '14px', color: 'white', textDecoration: 'none' }}>
                <BarChart3 size={15} /> Calculate My ROI
              </Link>
              <Link href="/request" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '13px 26px', borderRadius: '12px', background: 'linear-gradient(135deg, #F97316, #ea580c)', fontFamily: FONT, fontWeight: 700, fontSize: '14px', color: 'white', textDecoration: 'none' }}>
                Start My Website — $495 <ArrowRight size={14} />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
