/**
 * AudiencePage — Audience-First Landing Pages
 * Handles: /audience/startup, /audience/growth, /audience/owner, /audience/sales, etc.
 * Each audience gets a personalized message and tailored service recommendations.
 */

import { Link } from 'wouter';
import { ArrowRight } from 'lucide-react';
const AUDIENCE_DATA: Record<string, {
  title: string;
  subtitle: string;
  headline: string;
  subheadline: string;
  pain_points: string[];
  solutions: { icon: string; title: string; desc: string; href: string }[];
  cta_primary: string;
  cta_href: string;
  color: string;
  badge: string;
}> = {
  startup: {
    title: "Just Starting Out",
    subtitle: "You're building something real. Let's make sure it gets found.",
    headline: "Launch Your Business the Right Way — With AI From Day One",
    subheadline: "Most startups waste their first 12 months on the wrong website, wrong messaging, and wrong audience. We fix all three — fast.",
    badge: "For Startups & New Businesses",
    color: "#F97316",
    pain_points: [
      "You don't have time to figure out marketing AND run a business",
      "Your website looks like everyone else's",
      "You're not sure who your real customers are",
      "You're spending money on ads that aren't converting",
    ],
    solutions: [
      { icon: "🎯", title: "ICP Scanner", desc: "Find your ideal customers before you spend a dollar on ads", href: "/tools/icp-scanner" },
      { icon: "🌐", title: "AI Website", desc: "A high-converting site built for your exact audience", href: "/services/ai-websites" },
      { icon: "🤖", title: "AI Chatbot", desc: "24/7 lead capture so you never miss an inquiry", href: "/services/ai-chatbots-training" },
      { icon: "📈", title: "AI Growth Lab", desc: "Free tools to plan your entire growth strategy", href: "/ai-growth-lab" },
    ],
    cta_primary: "Scan My Business Free",
    cta_href: "/tools/icp-scanner",
  },
  growth: {
    title: "Growing Fast",
    subtitle: "You're scaling. Now you need systems that scale with you.",
    headline: "Stop Doing Everything Manually — Let AI Run Your Growth Engine",
    subheadline: "You've proven your business works. Now it's time to build the systems that let you grow without burning out.",
    badge: "For Fast-Growing Businesses",
    color: "#22C55E",
    pain_points: [
      "You're the bottleneck in your own business",
      "Leads are falling through the cracks",
      "Your team is overwhelmed with repetitive tasks",
      "You can't keep up with follow-ups and outreach",
    ],
    solutions: [
      { icon: "⚡", title: "Business Automation", desc: "Eliminate repetitive tasks and free up 20+ hours/week", href: "/services/automation" },
      { icon: "🤖", title: "AI Workforce", desc: "A full AI team that handles outreach, follow-up, and more", href: "/services/ai-workforce" },
      { icon: "📊", title: "AI Lead Generation", desc: "Automated prospecting that finds and contacts ideal clients", href: "/services/lead-generation" },
      { icon: "🧠", title: "AI Chief of Staff", desc: "Fractional AI leadership to manage your growth strategy", href: "/services/ai-chief-of-staff" },
    ],
    cta_primary: "Build My Growth System",
    cta_href: "/request",
  },
  established: {
    title: "Established Business",
    subtitle: "You've built something great. Now let's modernize it with AI.",
    headline: "Your Competitors Are Using AI. Are You?",
    subheadline: "Established businesses that adopt AI now will dominate their markets for the next decade. Those that don't will be left behind.",
    badge: "For Established Businesses",
    color: "#3B82F6",
    pain_points: [
      "Your website and marketing feel outdated",
      "Competitors are showing up above you in search",
      "You're losing leads to more tech-savvy competitors",
      "Your team is still doing things manually that AI could handle",
    ],
    solutions: [
      { icon: "🔍", title: "AI Strategy & Consulting", desc: "A clear roadmap to modernize your business with AI", href: "/services/ai-consulting" },
      { icon: "🌐", title: "Website Redesign", desc: "A premium AI-powered site that converts and ranks", href: "/services/ai-websites" },
      { icon: "⚡", title: "Process Automation", desc: "Automate your most time-consuming workflows", href: "/services/automation" },
      { icon: "🛡️", title: "Cybersecurity", desc: "Protect your business before the breach", href: "/services/cybersecurity" },
    ],
    cta_primary: "Get My AI Roadmap",
    cta_href: "/services/ai-consulting",
  },
  owner: {
    title: "Business Owner",
    subtitle: "You built this. Now let AI help you run it.",
    headline: "Run Your Business, Not Your Tools",
    subheadline: "You didn't start a business to become a tech expert. We handle the AI so you can focus on what you do best.",
    badge: "For Business Owners",
    color: "#F97316",
    pain_points: [
      "You're wearing too many hats",
      "You don't have time to learn new technology",
      "Your marketing isn't generating consistent leads",
      "You need help but can't afford a full team",
    ],
    solutions: [
      { icon: "🤖", title: "AI Virtual Assistant", desc: "AI that manages your inbox, calendar, and follow-ups", href: "/services/ai-virtual-assistant" },
      { icon: "🎯", title: "ICP Scanner", desc: "Know exactly who your best customers are", href: "/tools/icp-scanner" },
      { icon: "📱", title: "Mobile App", desc: "Give your customers a branded app experience", href: "/services/mobile-apps" },
      { icon: "🧠", title: "AI Chief of Staff", desc: "Strategic AI support for every business decision", href: "/services/ai-chief-of-staff" },
    ],
    cta_primary: "Scan My Business Free",
    cta_href: "/tools/icp-scanner",
  },
  sales: {
    title: "Sales Professional",
    subtitle: "More conversations. More closes. Less manual work.",
    headline: "Close More Deals With AI-Powered Outreach",
    subheadline: "The top 1% of salespeople aren't working harder — they're using AI to work smarter. Here's how.",
    badge: "For Sales Professionals",
    color: "#8B5CF6",
    pain_points: [
      "You're spending too much time on prospecting",
      "Your follow-up sequences aren't converting",
      "You're losing deals to competitors with better messaging",
      "You can't personalize outreach at scale",
    ],
    solutions: [
      { icon: "📧", title: "AI Lead Generation", desc: "Find and contact ideal prospects automatically", href: "/services/lead-generation" },
      { icon: "✍️", title: "AI Copywriting", desc: "Sales emails and scripts that actually convert", href: "/services/ai-copywriting" },
      { icon: "🔍", title: "Competitor Monitor", desc: "Know what your competitors are doing before your prospects do", href: "/tools/icp-scanner" },
      { icon: "📊", title: "ROI Calculator", desc: "Show prospects the exact value you deliver", href: "/services/roi-calculators" },
    ],
    cta_primary: "Build My Outreach System",
    cta_href: "/request",
  },
  marketing: {
    title: "Marketing Manager",
    subtitle: "Generate leads on autopilot. Prove ROI. Win.",
    headline: "AI-Powered Marketing That Generates Leads While You Sleep",
    subheadline: "Stop guessing which campaigns work. AI gives you the data, the content, and the automation to dominate your market.",
    badge: "For Marketing Managers",
    color: "#EC4899",
    pain_points: [
      "You're creating content but not seeing results",
      "You can't prove ROI to leadership",
      "Your lead quality is inconsistent",
      "You're spending too much time on manual tasks",
    ],
    solutions: [
      { icon: "✍️", title: "AI Copywriting", desc: "Blog posts, ads, and emails that convert at scale", href: "/services/ai-copywriting" },
      { icon: "🎯", title: "ICP Scanner", desc: "Know exactly which audiences to target", href: "/tools/icp-scanner" },
      { icon: "📊", title: "Website ROI Calculator", desc: "Prove the value of every marketing dollar", href: "/tools/website-roi" },
      { icon: "🌐", title: "Landing Pages", desc: "High-converting pages for every campaign", href: "/services/ai-websites" },
    ],
    cta_primary: "Scan My Audience Free",
    cta_href: "/tools/icp-scanner",
  },
  entrepreneur: {
    title: "Entrepreneur",
    subtitle: "You see the future. Let AI help you build it faster.",
    headline: "Build Your Empire With AI Leverage",
    subheadline: "The entrepreneurs who win in the next decade will be the ones who figured out how to multiply themselves with AI. Start now.",
    badge: "For Entrepreneurs",
    color: "#F97316",
    pain_points: [
      "You have more ideas than time to execute them",
      "You're building manually when AI could do it 10x faster",
      "Your brand doesn't reflect the vision you have",
      "You need systems that scale without you",
    ],
    solutions: [
      { icon: "🚀", title: "AI Growth Lab", desc: "12 free tools to plan, build, and scale your business", href: "/ai-growth-lab" },
      { icon: "🤖", title: "AI Workforce", desc: "A full AI team that executes your vision 24/7", href: "/services/ai-workforce" },
      { icon: "🎨", title: "Brand Identity", desc: "A premium brand that commands attention", href: "/services/brand-identity" },
      { icon: "🧠", title: "AI Consulting", desc: "Strategic AI roadmap built for your vision", href: "/services/ai-consulting" },
    ],
    cta_primary: "Start Building Free",
    cta_href: "/ai-growth-lab",
  },
  franchise: {
    title: "Franchise Owner",
    subtitle: "Consistent systems. Consistent results. Across every location.",
    headline: "AI Systems That Work Across Every Location You Own",
    subheadline: "Managing multiple locations is hard. AI makes it manageable — with consistent lead gen, customer service, and reporting.",
    badge: "For Franchise Owners",
    color: "#D97706",
    pain_points: [
      "Each location has inconsistent marketing and results",
      "You can't monitor all locations at once",
      "Customer service quality varies by location",
      "Reporting and analytics are a nightmare",
    ],
    solutions: [
      { icon: "🤖", title: "AI Chatbots", desc: "Consistent 24/7 customer service across all locations", href: "/services/ai-chatbots-training" },
      { icon: "📊", title: "AI Lead Generation", desc: "Automated local lead gen for every location", href: "/services/lead-generation" },
      { icon: "⚡", title: "Business Automation", desc: "Standardized workflows across your entire franchise", href: "/services/automation" },
      { icon: "🌐", title: "Multi-Location Websites", desc: "Location-specific pages that rank locally", href: "/services/ai-websites" },
    ],
    cta_primary: "Get a Franchise Strategy",
    cta_href: "/request",
  },
  "need-leads": {
    title: "I Need More Leads",
    subtitle: "Your business is ready. The leads just aren't coming. Let's fix that.",
    headline: "AI Lead Generation That Runs 24/7 — Even When You're Asleep",
    subheadline: "Stop waiting for referrals. Stop paying for ads that don't convert. Let AI find and contact your ideal customers automatically.",
    badge: "Lead Generation Solutions",
    color: "#22C55E",
    pain_points: [
      "You're relying on referrals and word of mouth",
      "Your website isn't generating consistent leads",
      "You're paying for ads but not seeing ROI",
      "You don't know who your ideal customer really is",
    ],
    solutions: [
      { icon: "🎯", title: "ICP Scanner", desc: "Discover exactly who your ideal customers are", href: "/tools/icp-scanner" },
      { icon: "📧", title: "AI Lead Generation", desc: "Automated outreach to your ideal prospects", href: "/services/lead-generation" },
      { icon: "🤖", title: "AI Chatbot", desc: "Convert website visitors into leads 24/7", href: "/services/ai-chatbots-training" },
      { icon: "🌐", title: "High-Converting Website", desc: "A site built to capture and convert leads", href: "/services/ai-websites" },
    ],
    cta_primary: "Find My Ideal Customers",
    cta_href: "/tools/icp-scanner",
  },
  "need-automation": {
    title: "I Need to Save Time",
    subtitle: "You're doing work that AI should be doing. Let's change that.",
    headline: "Automate the Work You Hate — Reclaim 20+ Hours Every Week",
    subheadline: "Every hour you spend on repetitive tasks is an hour you're not growing your business. AI can handle most of it.",
    badge: "Automation Solutions",
    color: "#3B82F6",
    pain_points: [
      "You're spending hours on tasks that could be automated",
      "Your team is overwhelmed with manual work",
      "You're missing follow-ups because there's no system",
      "You're doing the work of 3 people",
    ],
    solutions: [
      { icon: "⚡", title: "Business Automation", desc: "Eliminate your most time-consuming workflows", href: "/services/automation" },
      { icon: "🤖", title: "AI Virtual Assistant", desc: "AI that handles your inbox, calendar, and follow-ups", href: "/services/ai-virtual-assistant" },
      { icon: "🧠", title: "AI Workforce", desc: "A full AI team that works while you sleep", href: "/services/ai-workforce" },
      { icon: "📊", title: "AI Chatbot", desc: "Automate customer service and lead capture", href: "/services/ai-chatbots-training" },
    ],
    cta_primary: "Automate My Business",
    cta_href: "/services/automation",
  },
};

export default function AudiencePage({ params }: { params: { slug: string } }) {
  const slug = params?.slug || 'owner';
  const data = AUDIENCE_DATA[slug] || AUDIENCE_DATA['owner'];

  return (
    <div style={{ background: '#080810', minHeight: '100vh' }}>
      {/* Hero */}
      <section style={{
        padding: '80px 24px 60px',
        position: 'relative',
        overflow: 'hidden',
      }}>
        <div style={{
          position: 'absolute', top: 0, left: '50%', transform: 'translateX(-50%)',
          width: '600px', height: '400px',
          background: `radial-gradient(ellipse, ${data.color}22 0%, transparent 70%)`,
          pointerEvents: 'none',
        }} />

        <div style={{ maxWidth: '900px', margin: '0 auto', textAlign: 'center', position: 'relative' }}>
          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: '8px',
            background: `${data.color}18`,
            border: `1px solid ${data.color}40`,
            borderRadius: '100px',
            padding: '6px 16px',
            marginBottom: '24px',
          }}>
            <span style={{ width: '7px', height: '7px', background: data.color, borderRadius: '50%' }} />
            <span style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 600, fontSize: '13px', color: data.color }}>
              {data.badge}
            </span>
          </div>

          <h1 style={{
            fontFamily: "'Plus Jakarta Sans', sans-serif",
            fontWeight: 800,
            fontSize: 'clamp(32px, 5vw, 56px)',
            lineHeight: 1.1,
            letterSpacing: '-0.03em',
            color: 'white',
            margin: '0 0 20px',
          }}>
            {data.headline}
          </h1>

          <p style={{
            fontFamily: "'Plus Jakarta Sans', sans-serif",
            fontSize: '18px',
            color: 'rgba(255,255,255,0.65)',
            lineHeight: 1.7,
            margin: '0 auto 40px',
            maxWidth: '680px',
          }}>
            {data.subheadline}
          </p>

          <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link href={data.cta_href}>
              <button style={{
                padding: '14px 28px',
                borderRadius: '12px',
                background: `linear-gradient(135deg, ${data.color}, ${data.color}cc)`,
                border: 'none',
                cursor: 'pointer',
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontWeight: 700,
                fontSize: '16px',
                color: 'white',
                display: 'flex', alignItems: 'center', gap: '8px',
                boxShadow: `0 6px 25px ${data.color}44`,
              }}>
                {data.cta_primary} <ArrowRight size={16} />
              </button>
            </Link>
            <Link href="/request">
              <button style={{
                padding: '14px 28px',
                borderRadius: '12px',
                background: 'transparent',
                border: '1px solid rgba(255,255,255,0.2)',
                cursor: 'pointer',
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontWeight: 600,
                fontSize: '16px',
                color: 'rgba(255,255,255,0.8)',
              }}>
                Talk to Alma
              </button>
            </Link>
          </div>
        </div>
      </section>

      {/* Pain Points */}
      <section style={{ padding: '60px 24px', background: '#0a0a16' }}>
        <div style={{ maxWidth: '900px', margin: '0 auto' }}>
          <h2 style={{
            fontFamily: "'Plus Jakarta Sans', sans-serif",
            fontWeight: 700,
            fontSize: '24px',
            color: 'white',
            marginBottom: '32px',
            textAlign: 'center',
          }}>
            Sound familiar?
          </h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '16px' }}>
            {data.pain_points.map((point, i) => (
              <div key={i} style={{
                background: 'rgba(255,255,255,0.03)',
                border: '1px solid rgba(255,255,255,0.08)',
                borderRadius: '12px',
                padding: '20px',
                display: 'flex',
                alignItems: 'flex-start',
                gap: '12px',
              }}>
                <span style={{ fontSize: '18px', flexShrink: 0 }}>😤</span>
                <span style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '14px', color: 'rgba(255,255,255,0.7)', lineHeight: 1.6 }}>{point}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Solutions */}
      <section style={{ padding: '60px 24px 80px' }}>
        <div style={{ maxWidth: '900px', margin: '0 auto' }}>
          <h2 style={{
            fontFamily: "'Plus Jakarta Sans', sans-serif",
            fontWeight: 700,
            fontSize: '28px',
            color: 'white',
            marginBottom: '8px',
            textAlign: 'center',
          }}>
            Here's what we built for people like you
          </h2>
          <p style={{
            fontFamily: "'Plus Jakarta Sans', sans-serif",
            fontSize: '16px',
            color: 'rgba(255,255,255,0.5)',
            textAlign: 'center',
            marginBottom: '40px',
          }}>
            {data.subtitle}
          </p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '20px' }}>
            {data.solutions.map((sol, i) => (
              <Link key={i} href={sol.href} style={{ textDecoration: 'none' }}>
                <div style={{
                  background: 'rgba(255,255,255,0.04)',
                  border: '1px solid rgba(255,255,255,0.08)',
                  borderRadius: '16px',
                  padding: '24px',
                  cursor: 'pointer',
                  height: '100%',
                }}>
                  <div style={{ fontSize: '28px', marginBottom: '12px' }}>{sol.icon}</div>
                  <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: '16px', color: 'white', marginBottom: '8px' }}>{sol.title}</div>
                  <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '13.5px', color: 'rgba(255,255,255,0.55)', lineHeight: 1.6 }}>{sol.desc}</div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '4px', marginTop: '16px', color: data.color, fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '13px', fontWeight: 600 }}>
                    Learn more <ArrowRight size={13} />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{
        padding: '60px 24px',
        background: `linear-gradient(135deg, ${data.color}15 0%, rgba(139,92,246,0.1) 100%)`,
        borderTop: `1px solid ${data.color}25`,
        borderBottom: '1px solid rgba(255,255,255,0.05)',
        textAlign: 'center',
      }}>
        <div style={{ maxWidth: '600px', margin: '0 auto' }}>
          <h2 style={{
            fontFamily: "'Plus Jakarta Sans', sans-serif",
            fontWeight: 800,
            fontSize: '32px',
            color: 'white',
            marginBottom: '16px',
          }}>
            Ready to get started?
          </h2>
          <p style={{
            fontFamily: "'Plus Jakarta Sans', sans-serif",
            fontSize: '16px',
            color: 'rgba(255,255,255,0.6)',
            marginBottom: '32px',
          }}>
            Start with a free ICP scan — no credit card, no commitment. Just clarity on who your best customers are and how to reach them.
          </p>
          <Link href={data.cta_href}>
            <button style={{
              padding: '16px 36px',
              borderRadius: '12px',
              background: `linear-gradient(135deg, ${data.color}, ${data.color}cc)`,
              border: 'none',
              cursor: 'pointer',
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              fontWeight: 700,
              fontSize: '17px',
              color: 'white',
              display: 'inline-flex', alignItems: 'center', gap: '8px',
              boxShadow: `0 8px 30px ${data.color}44`,
            }}>
              {data.cta_primary} <ArrowRight size={17} />
            </button>
          </Link>
        </div>
      </section>
    </div>
  );
}
