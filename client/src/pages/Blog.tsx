/**
 * Blog — betterbusinesspartnersllc.com
 * Premium dark editorial blog with category filters, featured post,
 * emoji thumbnails, newsletter signup, and Submit Your Story CTA
 */

import { useState } from "react";
import { Link } from "wouter";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import {
  Bot, Phone, Globe, Target, Key, Trophy, Smile, Home, BarChart2,
  Users, TrendingUp, Map, Database, RefreshCw, ClipboardList,
  Star, Award, Megaphone, Cpu, Monitor, Calculator
} from "lucide-react";

const CATEGORIES = ["All", "Sales Strategy", "Sales Tools", "Marketing", "AI & Technology", "Web Strategy", "AI Agents", "Lead Generation", "Websites", "Automation", "Case Study", "Transparency", "Small Business", "ROI", "Real Estate"];

// Map slug → Lucide icon component
const POST_ICONS: Record<string, React.ElementType> = {
  "ai-agents-vs-chatbots": Bot,
  "outbound-ai-phone-agent": Phone,
  "website-lead-capture-2026": Globe,
  "linkedin-ai-outbound": Target,
  "source-code-ownership": Key,
  "ai-for-small-business": Trophy,
  "dental-ai-case-study": Smile,
  "real-estate-ai-lead-response": Home,
  "automation-roi-calculator": BarChart2,
  "icp-ideal-customer-profile": Users,
  "roi-calculators-sales-tool": Calculator,
  "tam-total-addressable-market": Map,
  "crm-small-business": Database,
  "sales-cycle-stages": RefreshCw,
  "track-customers-never-lose-lead": ClipboardList,
  "online-reviews-sales-tool": Star,
  "loyalty-programs": Award,
  "digital-marketing-101": Megaphone,
  "ai-agents-small-business": Cpu,
  "website-best-salesperson": Monitor,
  "solopreneur-billion-dollar-ai-agents": Bot,
  "ai-agents-built-this-website": Cpu,
  "seo-with-ai-agents": TrendingUp,
  "ai-outbound-prospecting-agents": Target,
};

const POSTS = [
  {
    slug: "ai-agents-vs-chatbots",
    category: "AI Agents",
    title: "AI Agents vs. Chatbots: What's the Difference and Why It Matters",
    excerpt: "Most businesses think they need a chatbot. What they actually need is an AI agent. Here's the difference — and why it changes everything about how you generate leads.",
    date: "Apr 18, 2026",
    readTime: "5 min read",
    color: "#6366f1",
    featured: true,
  },
  {
    slug: "outbound-ai-phone-agent",
    category: "Lead Generation",
    title: "How AI Phone Agents Are Replacing Cold Calling Teams",
    excerpt: "An AI phone agent can make 500 calls a day, never gets tired, never gets rejected, and costs a fraction of a human SDR. Here's how it works.",
    date: "Apr 15, 2026",
    readTime: "7 min read",
    color: "#10b981",
    featured: false,
  },
  {
    slug: "website-lead-capture-2026",
    category: "Websites",
    title: "Why 97% of Your Website Visitors Leave Without Contacting You",
    excerpt: "The average business website converts less than 3% of visitors. Here's the exact system we use to capture leads from the other 97%.",
    date: "Apr 12, 2026",
    readTime: "6 min read",
    color: "#f59e0b",
    featured: false,
  },
  {
    slug: "linkedin-ai-outbound",
    category: "Lead Generation",
    title: "The LinkedIn AI Outbound System That Books 12+ Calls Per Week",
    excerpt: "We built an AI system that finds ideal prospects on LinkedIn, sends personalized connection requests, and books discovery calls — all on autopilot.",
    date: "Apr 8, 2026",
    readTime: "8 min read",
    color: "#3b82f6",
    featured: false,
  },
  {
    slug: "source-code-ownership",
    category: "Transparency",
    title: "Why We Give You the Source Code After One Year",
    excerpt: "Most agencies lock you in forever. We don't. After your first year, you own 100% of the code. Here's why we built our business this way.",
    date: "Apr 5, 2026",
    readTime: "4 min read",
    color: "#8b5cf6",
    featured: false,
  },
  {
    slug: "ai-for-small-business",
    category: "Small Business",
    title: "AI Is No Longer Just for Big Companies. Here's How Small Businesses Win.",
    excerpt: "The same AI technology that Fortune 500 companies pay millions for is now accessible to any small business. We've spent years making it affordable.",
    date: "Apr 1, 2026",
    readTime: "5 min read",
    color: "#ec4899",
    featured: false,
  },
  {
    slug: "dental-ai-case-study",
    category: "Case Study",
    title: "How a Dental Practice Added 12 New Patients Per Week With AI",
    excerpt: "A 3-location dental group was struggling with no-shows and slow new patient growth. We built them an AI system. Here's what happened in 90 days.",
    date: "Mar 28, 2026",
    readTime: "6 min read",
    color: "#06b6d4",
    featured: false,
  },
  {
    slug: "real-estate-ai-lead-response",
    category: "Real Estate",
    title: "The 5-Minute Rule: Why Real Estate Agents Lose 80% of Their Leads",
    excerpt: "Studies show that leads contacted within 5 minutes are 21x more likely to convert. Most agents respond in hours. AI responds in seconds.",
    date: "Mar 24, 2026",
    readTime: "5 min read",
    color: "#f97316",
    featured: false,
  },
  {
    slug: "automation-roi-calculator",
    category: "ROI",
    title: "How to Calculate the ROI of AI Automation for Your Business",
    excerpt: "Before you invest in AI, you should know what return to expect. Here's the framework we use with every client to calculate their expected ROI.",
    date: "Mar 20, 2026",
    readTime: "7 min read",
    color: "#22c55e",
    featured: false,
  },
  // ── New Sales Education Articles ──────────────────────────────────────────
  {
    slug: "icp-ideal-customer-profile",
    category: "Sales Strategy",
    title: "What Is an ICP? How Identifying Your Ideal Customer Profile Transforms Your Marketing",
    excerpt: "Your ICP is the foundation of every marketing decision you make. Here's what it is, why it matters, and how we use it to build websites that convert.",
    date: "May 4, 2026",
    readTime: "9 min read",
    color: "#F97316",
    featured: true,
  },
  {
    slug: "roi-calculators-sales-tool",
    category: "Sales Strategy",
    title: "ROI Calculators: How Showing Customers Their Return Before They Buy Closes More Deals",
    excerpt: "When a prospect can see their own numbers — their own savings, their own revenue gain — the sale becomes obvious.",
    date: "May 4, 2026",
    readTime: "7 min read",
    color: "#F97316",
    featured: false,
  },
  {
    slug: "tam-total-addressable-market",
    category: "Sales Strategy",
    title: "Total Addressable Market + ICP: How to Find Your Goldmine",
    excerpt: "Once you know your ICP, the next step is figuring out how many of them exist and how to reach them. That's your TAM — and it changes everything.",
    date: "May 4, 2026",
    readTime: "8 min read",
    color: "#F97316",
    featured: false,
  },
  {
    slug: "crm-small-business",
    category: "Sales Tools",
    title: "What Is a CRM and Why Every Small Business Needs One",
    excerpt: "A CRM is not just software — it's the system that makes sure no lead falls through the cracks, no follow-up is forgotten, and no customer feels ignored.",
    date: "May 4, 2026",
    readTime: "8 min read",
    color: "#3B82F6",
    featured: false,
  },
  {
    slug: "sales-cycle-stages",
    category: "Sales Strategy",
    title: "The Stages of the Sales Cycle: From First Touch to Closed Deal",
    excerpt: "Every sale follows a predictable path. The businesses that understand it close more deals with less effort.",
    date: "May 4, 2026",
    readTime: "8 min read",
    color: "#F97316",
    featured: false,
  },
  {
    slug: "track-customers-never-lose-lead",
    category: "Sales Tools",
    title: "How to Track Your Customers and Never Lose a Lead Again",
    excerpt: "Most businesses lose 40–60% of their leads simply because they don't have a system to track and follow up. Here's how to build one that works automatically.",
    date: "May 4, 2026",
    readTime: "7 min read",
    color: "#3B82F6",
    featured: false,
  },
  {
    slug: "online-reviews-sales-tool",
    category: "Marketing",
    title: "Why Online Reviews Are Your #1 Sales Tool (And How to Get More of Them)",
    excerpt: "93% of consumers say online reviews influence their buying decisions. Are you using this to your advantage?",
    date: "May 4, 2026",
    readTime: "7 min read",
    color: "#10B981",
    featured: false,
  },
  {
    slug: "loyalty-programs",
    category: "Marketing",
    title: "Loyalty Programs: How to Turn One-Time Buyers Into Lifelong Customers",
    excerpt: "Acquiring a new customer costs 5–7x more than keeping one. Here's how to build a loyalty system that pays for itself.",
    date: "May 4, 2026",
    readTime: "7 min read",
    color: "#10B981",
    featured: false,
  },
  {
    slug: "digital-marketing-101",
    category: "Marketing",
    title: "Digital Marketing 101: What It Is, What It Costs, and What Actually Works",
    excerpt: "There are a hundred ways to market your business online. Here's how to know which ones are worth your money.",
    date: "May 4, 2026",
    readTime: "9 min read",
    color: "#10B981",
    featured: false,
  },
  {
    slug: "ai-agents-small-business",
    category: "AI & Technology",
    title: "AI Agents for Small Business: What They Are and How They Make You Money",
    excerpt: "AI agents can answer your phones, qualify your leads, book appointments, and follow up with prospects — all without you lifting a finger.",
    date: "May 4, 2026",
    readTime: "8 min read",
    color: "#8B5CF6",
    featured: false,
  },
  {
    slug: "website-best-salesperson",
    category: "Web Strategy",
    title: "Why Your Website Is Your Best Salesperson (And How to Make It Work 24/7)",
    excerpt: "A great website doesn't just look good — it answers questions, builds trust, captures leads, and closes deals while you sleep.",
    date: "May 4, 2026",
    readTime: "8 min read",
    color: "#06B6D4",
    featured: false,
  },
  {
    slug: "solopreneur-billion-dollar-ai-agents",
    category: "AI & Technology",
    title: "The Solopreneur Who Will Build a Billion-Dollar Company — With 100 AI Agents and No Employees",
    excerpt: "One person. 100 AI agents organized like a real company — workers, supervisors, VPs, and a president. This is how the first solopreneur billion-dollar company gets built.",
    date: "May 6, 2026",
    readTime: "9 min read",
    color: "#F97316",
    featured: true,
  },
  {
    slug: "ai-agents-built-this-website",
    category: "AI & Technology",
    title: "AI Agents Built This Website. Here's Exactly How.",
    excerpt: "Every page, every section, every line of code on this site was created by AI agents working together. This is what the future of web development looks like.",
    date: "May 6, 2026",
    readTime: "7 min read",
    color: "#6366F1",
    featured: false,
  },
  {
    slug: "seo-with-ai-agents",
    category: "AI & Technology",
    title: "How to Use AI Agents to Dominate SEO — Without an Agency Retainer",
    excerpt: "AI agents can research keywords, write optimized content, build internal links, monitor rankings, and fix technical SEO issues — continuously, automatically, at a fraction of traditional cost.",
    date: "May 6, 2026",
    readTime: "8 min read",
    color: "#22C55E",
    featured: false,
  },
  {
    slug: "ai-outbound-prospecting-agents",
    category: "Lead Generation",
    title: "How We Use AI Agents to Find Leads, Send Personalized Outreach, and Actually Get Replies",
    excerpt: "Our AI outbound system finds your ideal prospects, researches each company in detail, writes a personalized message, sends it, and follows up — then routes the warm replies directly to you.",
    date: "May 6, 2026",
    readTime: "10 min read",
    color: "#EC4899",
    featured: false,
  },
];

export default function Blog() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const featured = POSTS.find(p => p.featured)!;
  const rest = POSTS.filter(p => !p.featured);
  const filtered = activeCategory === "All" ? rest : rest.filter(p => p.category === activeCategory);

  return (
    <div style={{ background: "#060612", minHeight: "100vh", color: "#fff", fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800;900&display=swap');
        .blog-cat-btn {
          padding: 8px 18px;
          border-radius: 100px;
          border: 1px solid rgba(255,255,255,0.1);
          background: rgba(255,255,255,0.04);
          color: rgba(255,255,255,0.55);
          font-family: 'Plus Jakarta Sans', sans-serif;
          font-size: 13px; font-weight: 600;
          cursor: pointer; transition: all 0.2s;
          white-space: nowrap;
        }
        .blog-cat-btn:hover { background: rgba(99,102,241,0.15); border-color: rgba(99,102,241,0.4); color: #fff; }
        .blog-cat-btn.active { background: rgba(99,102,241,0.2); border-color: rgba(99,102,241,0.5); color: #fff; }
        .blog-post-card {
          padding: 0;
          background: rgba(255,255,255,0.03);
          border: 1px solid rgba(255,255,255,0.07);
          border-radius: 16px;
          cursor: pointer; transition: all 0.25s;
          overflow: hidden; display: flex; flex-direction: column;
          text-decoration: none;
        }
        .blog-post-card:hover {
          background: rgba(255,255,255,0.055);
          border-color: rgba(99,102,241,0.3);
          transform: translateY(-4px);
          box-shadow: 0 20px 50px rgba(0,0,0,0.4);
        }
        .blog-thumb {
          height: 160px;
          display: flex; align-items: center; justify-content: center;
          font-size: 60px; position: relative; overflow: hidden;
        }
        .blog-tag {
          display: inline-block;
          padding: 3px 10px; border-radius: 100px;
          font-size: 10px; font-weight: 700;
          letter-spacing: 0.06em; text-transform: uppercase;
        }
        .featured-blog {
          background: rgba(99,102,241,0.07);
          border: 1px solid rgba(99,102,241,0.2);
          border-radius: 20px; overflow: hidden;
          transition: all 0.25s; cursor: pointer;
          text-decoration: none; display: block;
          margin-bottom: 48px;
        }
        .featured-blog:hover {
          border-color: rgba(99,102,241,0.45);
          box-shadow: 0 24px 64px rgba(99,102,241,0.14);
        }
        .newsletter-input {
          flex: 1; background: rgba(255,255,255,0.07);
          border: 1px solid rgba(255,255,255,0.12);
          border-radius: 10px; padding: 12px 16px;
          color: #fff; font-family: 'Plus Jakarta Sans', sans-serif;
          font-size: 14px; outline: none; transition: border-color 0.2s;
        }
        .newsletter-input:focus { border-color: rgba(99,102,241,0.5); }
        .newsletter-input::placeholder { color: rgba(255,255,255,0.28); }
        @media (max-width: 900px) {
          .blog-grid { grid-template-columns: 1fr 1fr !important; }
          .featured-inner { flex-direction: column !important; }
          .featured-thumb-big { height: 220px !important; min-width: unset !important; width: 100% !important; }
        }
        @media (max-width: 600px) {
          .blog-grid { grid-template-columns: 1fr !important; }
          .cat-scroll { overflow-x: auto; padding-bottom: 4px; }
          .newsletter-row { flex-direction: column !important; }
        }
      `}</style>

      {/* Hero */}
      <section style={{
        paddingTop: "140px", paddingBottom: "56px",
        background: "radial-gradient(ellipse 80% 50% at 50% 0%, rgba(99,102,241,0.1) 0%, transparent 70%)",
      }}>
        <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "0 28px" }}>
          <div style={{
            display: "inline-flex", alignItems: "center", gap: "8px",
            background: "rgba(99,102,241,0.12)", border: "1px solid rgba(99,102,241,0.3)",
            borderRadius: "100px", padding: "6px 18px",
            fontSize: "12px", fontWeight: 700, letterSpacing: "0.08em",
            color: "#818cf8", textTransform: "uppercase", marginBottom: "20px",
          }}>
            ✍️ Better Business Partners Blog
          </div>
          <h1 style={{ fontSize: "clamp(2.4rem, 5vw, 3.6rem)", fontWeight: 900, letterSpacing: "-0.03em", marginBottom: "16px", lineHeight: 1.1 }}>
            AI, Websites & Growth<br />
            <span style={{ background: "linear-gradient(135deg, #6366f1, #a855f7)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
              For Small Business
            </span>
          </h1>
          <p style={{ fontSize: "1.05rem", color: "rgba(255,255,255,0.5)", maxWidth: "560px", lineHeight: 1.65 }}>
            Practical guides, case studies, and strategies for using AI to grow your business — written by the team that builds it.
          </p>
        </div>
      </section>

      <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "0 28px 100px" }}>

        {/* Featured Post */}
        <Link href={`/blog/${featured.slug}`} className="featured-blog">
          <div className="featured-inner" style={{ display: "flex" }}>
            <div className="featured-thumb-big" style={{
              minWidth: "320px", height: "260px",
              background: `linear-gradient(135deg, ${featured.color}18, ${featured.color}32)`,
              display: "flex", alignItems: "center", justifyContent: "center",
              position: "relative", overflow: "hidden",
              flexShrink: 0,
            }}>
              <div style={{
                position: "absolute", inset: 0,
                background: `radial-gradient(circle at 35% 50%, ${featured.color}30, transparent 65%)`
              }} />
              <div style={{
                position: "absolute",
                width: "160px", height: "160px",
                borderRadius: "50%",
                background: `radial-gradient(circle, ${featured.color}22, transparent 70%)`,
                border: `1px solid ${featured.color}30`,
              }} />
              {(() => {
                const FeaturedIcon = POST_ICONS[featured.slug] ?? Bot;
                return (
                  <FeaturedIcon
                    size={72}
                    color={featured.color}
                    style={{ position: "relative", zIndex: 1, filter: `drop-shadow(0 0 20px ${featured.color}80)` }}
                  />
                );
              })()}
            </div>
            <div style={{ padding: "36px 40px", display: "flex", flexDirection: "column", justifyContent: "center" }}>
              <div style={{ display: "flex", gap: "12px", alignItems: "center", marginBottom: "16px" }}>
                <span className="blog-tag" style={{ background: "rgba(99,102,241,0.2)", color: "#818cf8" }}>
                  ⭐ Featured · {featured.category}
                </span>
                <span style={{ fontSize: "12px", color: "rgba(255,255,255,0.35)" }}>{featured.date} · {featured.readTime}</span>
              </div>
              <h2 style={{ fontSize: "clamp(1.4rem, 2.5vw, 2rem)", fontWeight: 800, letterSpacing: "-0.02em", marginBottom: "14px", lineHeight: 1.25 }}>
                {featured.title}
              </h2>
              <p style={{ fontSize: "1rem", color: "rgba(255,255,255,0.52)", lineHeight: 1.7, maxWidth: "640px", marginBottom: "20px" }}>
                {featured.excerpt}
              </p>
              <span style={{ fontSize: "13px", fontWeight: 700, color: "#818cf8" }}>Read Article →</span>
            </div>
          </div>
        </Link>

        {/* Category Filter */}
        <div className="cat-scroll" style={{ display: "flex", gap: "8px", flexWrap: "wrap", marginBottom: "32px" }}>
          {CATEGORIES.map(cat => (
            <button
              key={cat}
              className={`blog-cat-btn ${activeCategory === cat ? "active" : ""}`}
              onClick={() => setActiveCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Posts Grid */}
        <div className="blog-grid" style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          gap: "22px",
          marginBottom: "72px",
        }}>
          {filtered.map(post => (
            <Link key={post.slug} href={`/blog/${post.slug}`} className="blog-post-card">
              <div className="blog-thumb" style={{
                background: `linear-gradient(135deg, ${post.color}18, ${post.color}2e)`,
              }}>
                <div style={{
                  position: "absolute", inset: 0,
                  background: `radial-gradient(circle at 30% 50%, ${post.color}22, transparent 65%)`
                }} />
                <div style={{
                  position: "absolute",
                  width: "96px", height: "96px",
                  borderRadius: "50%",
                  background: `radial-gradient(circle, ${post.color}1a, transparent 70%)`,
                  border: `1px solid ${post.color}28`,
                }} />
                {(() => {
                  const PostIcon = POST_ICONS[post.slug] ?? Bot;
                  return (
                    <PostIcon
                      size={48}
                      color={post.color}
                      style={{ position: "relative", zIndex: 1, filter: `drop-shadow(0 0 12px ${post.color}80)` }}
                    />
                  );
                })()}
              </div>
              <div style={{ padding: "18px 20px 22px", flex: 1, display: "flex", flexDirection: "column" }}>
                <div style={{ display: "flex", gap: "10px", alignItems: "center", marginBottom: "12px" }}>
                  <span className="blog-tag" style={{ background: `${post.color}22`, color: post.color }}>
                    {post.category}
                  </span>
                  <span style={{ fontSize: "11px", color: "rgba(255,255,255,0.3)" }}>{post.readTime}</span>
                </div>
                <h3 style={{ fontSize: "15px", fontWeight: 700, color: "#fff", lineHeight: 1.4, marginBottom: "10px", flex: 1 }}>
                  {post.title}
                </h3>
                <p style={{
                  fontSize: "13px", color: "rgba(255,255,255,0.42)", lineHeight: 1.6,
                  marginBottom: "16px",
                  display: "-webkit-box", WebkitLineClamp: 3, WebkitBoxOrient: "vertical", overflow: "hidden",
                }}>
                  {post.excerpt}
                </p>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: "auto" }}>
                  <span style={{ fontSize: "11px", color: "rgba(255,255,255,0.28)" }}>{post.date}</span>
                  <span style={{ fontSize: "12px", fontWeight: 700, color: post.color }}>Read →</span>
                </div>
              </div>
            </Link>
          ))}
          {filtered.length === 0 && (
            <div style={{
              gridColumn: "1 / -1", textAlign: "center", padding: "60px 20px",
              color: "rgba(255,255,255,0.3)", fontSize: "15px"
            }}>
              No posts in this category yet — check back soon!
            </div>
          )}
        </div>

        {/* Submit Your Story */}
        <div style={{
          display: "flex", alignItems: "center", justifyContent: "space-between",
          gap: "32px", flexWrap: "wrap",
          padding: "40px 44px",
          background: "rgba(255,255,255,0.03)",
          border: "1px solid rgba(255,255,255,0.07)",
          borderRadius: "20px",
          marginBottom: "40px",
        }}>
          <div>
            <div style={{ fontSize: "11px", fontWeight: 700, color: "#6366f1", letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: "10px" }}>
              📝 Share Your Story
            </div>
            <h3 style={{ fontSize: "22px", fontWeight: 800, marginBottom: "8px" }}>
              Did AI or a new website change your business?
            </h3>
            <p style={{ fontSize: "14px", color: "rgba(255,255,255,0.48)", maxWidth: "480px", lineHeight: 1.65 }}>
              We feature real client stories. If you've seen results, we'd love to tell your story and help others see what's possible.
            </p>
          </div>
          <Link href="/contact" style={{ textDecoration: "none" }}>
            <button style={{
              padding: "14px 28px",
              background: "linear-gradient(135deg, #6366f1, #8b5cf6)",
              border: "none", borderRadius: "12px",
              color: "#fff", fontFamily: "'Plus Jakarta Sans', sans-serif",
              fontSize: "14px", fontWeight: 700, cursor: "pointer",
              transition: "all 0.2s", whiteSpace: "nowrap",
            }}
              onMouseEnter={e => { (e.currentTarget as HTMLButtonElement).style.transform = "translateY(-2px)"; (e.currentTarget as HTMLButtonElement).style.boxShadow = "0 12px 32px rgba(99,102,241,0.4)"; }}
              onMouseLeave={e => { (e.currentTarget as HTMLButtonElement).style.transform = "none"; (e.currentTarget as HTMLButtonElement).style.boxShadow = "none"; }}
            >
              Submit Your Story →
            </button>
          </Link>
        </div>

        {/* Newsletter */}
        <div style={{
          padding: "48px 44px",
          background: "linear-gradient(135deg, rgba(99,102,241,0.1), rgba(139,92,246,0.06))",
          border: "1px solid rgba(99,102,241,0.18)",
          borderRadius: "20px", textAlign: "center",
        }}>
          <div style={{ fontSize: "36px", marginBottom: "14px" }}>📬</div>
          <h3 style={{ fontSize: "1.7rem", fontWeight: 800, letterSpacing: "-0.02em", marginBottom: "10px" }}>
            Get AI Growth Tips Every Week
          </h3>
          <p style={{ fontSize: "1rem", color: "rgba(255,255,255,0.5)", marginBottom: "28px", maxWidth: "440px", margin: "0 auto 28px" }}>
            Practical strategies for using AI to grow your business. No spam. Unsubscribe anytime.
          </p>
          {subscribed ? (
            <div style={{
              display: "inline-flex", alignItems: "center", gap: "10px",
              background: "rgba(16,185,129,0.15)", border: "1px solid rgba(16,185,129,0.3)",
              borderRadius: "12px", padding: "14px 24px",
              color: "#34d399", fontWeight: 700, fontSize: "15px",
            }}>
              ✅ You're in! Check your inbox for a welcome message.
            </div>
          ) : (
            <div className="newsletter-row" style={{ display: "flex", gap: "12px", maxWidth: "460px", margin: "0 auto" }}>
              <input
                type="email"
                className="newsletter-input"
                placeholder="your@email.com"
                value={email}
                onChange={e => setEmail(e.target.value)}
                onKeyDown={e => { if (e.key === "Enter" && email) setSubscribed(true); }}
              />
              <button
                onClick={() => { if (email) setSubscribed(true); }}
                style={{
                  background: "linear-gradient(135deg, #6366f1, #a855f7)",
                  color: "#fff", border: "none", borderRadius: "10px",
                  padding: "12px 24px", fontSize: "14px", fontWeight: 700,
                  cursor: "pointer", whiteSpace: "nowrap",
                  fontFamily: "'Plus Jakarta Sans', sans-serif",
                }}
              >
                Subscribe →
              </button>
            </div>
          )}
        </div>

      </div>
    </div>
  );
}
