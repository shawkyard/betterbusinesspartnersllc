/**
 * BlogPost — Individual article detail page
 * Renders full markdown-like content from the blog data files
 */

import { useEffect, useState } from 'react';
import { Link, useParams } from 'wouter';
import { ArrowLeft, Clock, Calendar, User, Tag, ArrowRight } from 'lucide-react';
import { getArticleBySlug, ALL_ARTICLES, type BlogArticle } from '@/data/blog/index';

// ── Simple Markdown-to-HTML renderer ─────────────────────────────────────────
function renderMarkdown(content: string): string {
  return content
    // H1
    .replace(/^# (.+)$/gm, '<h1 class="blog-h1">$1</h1>')
    // H2
    .replace(/^## (.+)$/gm, '<h2 class="blog-h2">$1</h2>')
    // H3
    .replace(/^### (.+)$/gm, '<h3 class="blog-h3">$1</h3>')
    // Bold
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    // Italic
    .replace(/\*(.+?)\*/g, '<em>$1</em>')
    // Horizontal rule
    .replace(/^---$/gm, '<hr class="blog-hr" />')
    // Tables (pipe syntax)
    .replace(/^\|(.+)\|$/gm, (match) => {
      const cells = match.split('|').filter(c => c.trim() !== '');
      return '<tr>' + cells.map(c => `<td>${c.trim()}</td>`).join('') + '</tr>';
    })
    .replace(/((<tr>[\s\S]*?<\/tr>\n?)+)/g, (match) => {
      const rows = match.trim().split('\n').filter(r => r.includes('<tr>'));
      // Detect separator row (contains ---)
      const headerRow = rows[0];
      const bodyRows = rows.filter((r, i) => i !== 1 && !r.includes('---'));
      const header = headerRow.replace(/<td>/g, '<th>').replace(/<\/td>/g, '</th>');
      const body = bodyRows.slice(1).join('\n');
      return `<table class="blog-table"><thead>${header}</thead><tbody>${body}</tbody></table>`;
    })
    // Links
    .replace(/\[(.+?)\]\((.+?)\)/g, '<a href="$2" class="blog-link">$1</a>')
    // Unordered list items
    .replace(/^- (.+)$/gm, '<li>$1</li>')
    .replace(/(<li>[\s\S]*?<\/li>\n?)+/g, (match) => `<ul class="blog-ul">${match}</ul>`)
    // Ordered list items
    .replace(/^\d+\. (.+)$/gm, '<li>$1</li>')
    // Blockquote
    .replace(/^> (.+)$/gm, '<blockquote class="blog-blockquote">$1</blockquote>')
    // Paragraphs (lines that aren't already wrapped)
    .replace(/^(?!<[a-z]|$)(.+)$/gm, '<p class="blog-p">$1</p>')
    // Clean up empty lines
    .replace(/\n{3,}/g, '\n\n');
}

// ── Category color map ────────────────────────────────────────────────────────
const CATEGORY_COLORS: Record<string, string> = {
  'Sales Strategy':    '#F97316',
  'Sales Tools':       '#3B82F6',
  'Marketing':         '#10B981',
  'AI & Technology':   '#8B5CF6',
  'Web Strategy':      '#06B6D4',
  'AI Agents':         '#6366f1',
  'Lead Generation':   '#10b981',
  'Websites':          '#f59e0b',
  'ROI':               '#22c55e',
};

function getCategoryColor(cat: string) {
  return CATEGORY_COLORS[cat] || '#F97316';
}

// ── Related Articles ──────────────────────────────────────────────────────────
function RelatedCard({ article }: { article: BlogArticle }) {
  const color = getCategoryColor(article.category);
  return (
    <Link href={`/blog/${article.slug}`}>
      <div
        style={{
          borderRadius: '14px',
          overflow: 'hidden',
          border: '1px solid rgba(255,255,255,0.07)',
          cursor: 'pointer',
          background: '#0d0d1a',
          transition: 'transform 0.2s ease, border-color 0.2s ease',
        }}
        onMouseEnter={e => {
          (e.currentTarget as HTMLDivElement).style.transform = 'translateY(-3px)';
          (e.currentTarget as HTMLDivElement).style.borderColor = `${color}50`;
        }}
        onMouseLeave={e => {
          (e.currentTarget as HTMLDivElement).style.transform = 'none';
          (e.currentTarget as HTMLDivElement).style.borderColor = 'rgba(255,255,255,0.07)';
        }}
      >
        <div style={{ height: '120px', overflow: 'hidden', position: 'relative' }}>
          <img src={article.coverImage} alt={article.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          <div style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.4)' }} />
        </div>
        <div style={{ padding: '14px 16px' }}>
          <div style={{
            fontFamily: "'Plus Jakarta Sans', sans-serif",
            fontSize: '10px', fontWeight: 700, color,
            textTransform: 'uppercase', letterSpacing: '0.05em',
            marginBottom: '6px',
          }}>{article.category}</div>
          <h4 style={{
            fontFamily: "'Plus Jakarta Sans', sans-serif",
            fontWeight: 700, fontSize: '13px', color: 'white',
            lineHeight: 1.35, margin: '0 0 8px',
          }}>{article.title}</h4>
          <span style={{
            display: 'flex', alignItems: 'center', gap: '3px',
            color, fontFamily: "'Plus Jakarta Sans', sans-serif",
            fontWeight: 700, fontSize: '12px',
          }}>
            Read <ArrowRight size={11} />
          </span>
        </div>
      </div>
    </Link>
  );
}

// ── Main BlogPost Component ───────────────────────────────────────────────────
export default function BlogPost() {
  const params = useParams<{ slug: string }>();
  const [article, setArticle] = useState<BlogArticle | null>(null);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    if (params.slug) {
      const found = getArticleBySlug(params.slug);
      if (found) {
        setArticle(found);
        window.scrollTo(0, 0);
      } else {
        setNotFound(true);
      }
    }
  }, [params.slug]);

  if (notFound) {
    return (
      <div style={{ background: '#080810', minHeight: '100vh', paddingTop: '68px' }}>
        <div style={{ maxWidth: '700px', margin: '80px auto', padding: '0 24px', textAlign: 'center' }}>
          <h1 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", color: 'white', fontSize: '32px', fontWeight: 800 }}>Article Not Found</h1>
          <p style={{ color: 'rgba(255,255,255,0.5)', marginBottom: '24px' }}>This article doesn't exist or may have been moved.</p>
          <Link href="/blog">
            <button style={{
              padding: '12px 24px', borderRadius: '10px',
              background: 'linear-gradient(135deg, #F97316, #ea580c)',
              border: 'none', cursor: 'pointer',
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              fontWeight: 700, fontSize: '14px', color: 'white',
            }}>
              Back to Blog
            </button>
          </Link>
        </div>
      </div>
    );
  }

  if (!article) {
    return (
      <div style={{ background: '#080810', minHeight: '100vh', paddingTop: '68px' }}>
        <div style={{ maxWidth: '700px', margin: '80px auto', padding: '0 24px', textAlign: 'center' }}>
          <div style={{ color: 'rgba(255,255,255,0.4)', fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Loading...</div>
        </div>
      </div>
    );
  }

  const color = getCategoryColor(article.category);
  const related = ALL_ARTICLES.filter(a => a.slug !== article.slug && a.category === article.category).slice(0, 3);
  const otherRelated = related.length < 3
    ? ALL_ARTICLES.filter(a => a.slug !== article.slug && a.category !== article.category).slice(0, 3 - related.length)
    : [];
  const relatedArticles = [...related, ...otherRelated].slice(0, 3);

  return (
    <div style={{ background: '#080810', minHeight: '100vh', paddingTop: '68px' }}>
      <style>{`
        .blog-h1 { font-family: 'Plus Jakarta Sans', sans-serif; font-weight: 800; font-size: clamp(24px, 3vw, 32px); color: white; line-height: 1.2; margin: 0 0 24px; letter-spacing: -0.02em; }
        .blog-h2 { font-family: 'Plus Jakarta Sans', sans-serif; font-weight: 800; font-size: clamp(20px, 2.5vw, 26px); color: white; line-height: 1.25; margin: 40px 0 16px; letter-spacing: -0.02em; padding-bottom: 10px; border-bottom: 1px solid rgba(255,255,255,0.08); }
        .blog-h3 { font-family: 'Plus Jakarta Sans', sans-serif; font-weight: 700; font-size: 18px; color: rgba(255,255,255,0.9); line-height: 1.3; margin: 28px 0 12px; }
        .blog-p { font-family: 'Plus Jakarta Sans', sans-serif; font-size: 16px; color: rgba(255,255,255,0.72); line-height: 1.8; margin: 0 0 18px; }
        .blog-p strong { color: white; }
        .blog-ul { margin: 0 0 20px 0; padding-left: 20px; }
        .blog-ul li { font-family: 'Plus Jakarta Sans', sans-serif; font-size: 15.5px; color: rgba(255,255,255,0.68); line-height: 1.75; margin-bottom: 6px; }
        .blog-ul li strong { color: white; }
        .blog-hr { border: none; border-top: 1px solid rgba(255,255,255,0.1); margin: 36px 0; }
        .blog-table { width: 100%; border-collapse: collapse; margin: 24px 0; border-radius: 10px; overflow: hidden; }
        .blog-table th { background: rgba(249,115,22,0.15); color: white; font-family: 'Plus Jakarta Sans', sans-serif; font-weight: 700; font-size: 13px; padding: 12px 16px; text-align: left; border-bottom: 1px solid rgba(249,115,22,0.25); }
        .blog-table td { color: rgba(255,255,255,0.7); font-family: 'Plus Jakarta Sans', sans-serif; font-size: 14px; padding: 11px 16px; border-bottom: 1px solid rgba(255,255,255,0.06); background: rgba(255,255,255,0.02); }
        .blog-table tr:last-child td { border-bottom: none; }
        .blog-table td strong { color: white; }
        .blog-blockquote { border-left: 3px solid #F97316; padding: 12px 20px; margin: 20px 0; background: rgba(249,115,22,0.06); border-radius: 0 8px 8px 0; font-family: 'Plus Jakarta Sans', sans-serif; font-size: 15px; color: rgba(255,255,255,0.75); font-style: italic; line-height: 1.7; }
        .blog-link { color: #F97316; text-decoration: underline; text-underline-offset: 3px; }
        .blog-link:hover { color: #fb923c; }
      `}</style>

      {/* ── HERO ──────────────────────────────────────────────────────────── */}
      <section style={{
        position: 'relative',
        overflow: 'hidden',
        padding: '48px 24px 0',
      }}>
        {/* Cover image */}
        <div style={{
          position: 'absolute', inset: 0,
          backgroundImage: `url(${article.coverImage})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          filter: 'brightness(0.25)',
        }} />
        <div style={{
          position: 'absolute', inset: 0,
          background: 'linear-gradient(to bottom, rgba(8,8,16,0.3) 0%, rgba(8,8,16,1) 100%)',
        }} />

        <div style={{ maxWidth: '800px', margin: '0 auto', position: 'relative', paddingBottom: '48px' }}>
          {/* Back link */}
          <Link href="/blog">
            <div style={{
              display: 'inline-flex', alignItems: 'center', gap: '6px',
              color: 'rgba(255,255,255,0.5)',
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              fontSize: '13px', fontWeight: 600,
              cursor: 'pointer', marginBottom: '24px',
              transition: 'color 0.15s',
            }}
              onMouseEnter={e => (e.currentTarget as HTMLDivElement).style.color = 'white'}
              onMouseLeave={e => (e.currentTarget as HTMLDivElement).style.color = 'rgba(255,255,255,0.5)'}
            >
              <ArrowLeft size={14} /> Back to Blog
            </div>
          </Link>

          {/* Category badge */}
          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: '5px',
            background: `${color}20`,
            border: `1px solid ${color}50`,
            borderRadius: '6px',
            padding: '4px 12px',
            marginBottom: '16px',
          }}>
            <Tag size={11} color={color} />
            <span style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: '12px', color }}>{article.category}</span>
          </div>

          {/* Title */}
          <h1 style={{
            fontFamily: "'Plus Jakarta Sans', sans-serif",
            fontWeight: 800,
            fontSize: 'clamp(26px, 4vw, 42px)',
            lineHeight: 1.15,
            letterSpacing: '-0.025em',
            color: 'white',
            margin: '0 0 16px',
          }}>
            {article.title}
          </h1>

          {/* Subtitle */}
          <p style={{
            fontFamily: "'Plus Jakarta Sans', sans-serif",
            fontSize: '17px',
            color: 'rgba(255,255,255,0.6)',
            lineHeight: 1.65,
            margin: '0 0 24px',
          }}>
            {article.subtitle}
          </p>

          {/* Meta row */}
          <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap', alignItems: 'center' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <User size={13} color="rgba(255,255,255,0.4)" />
              <span style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '13px', color: 'rgba(255,255,255,0.55)', fontWeight: 600 }}>
                {article.author}
              </span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <Calendar size={13} color="rgba(255,255,255,0.4)" />
              <span style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '13px', color: 'rgba(255,255,255,0.4)' }}>{article.date}</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <Clock size={13} color="rgba(255,255,255,0.4)" />
              <span style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '13px', color: 'rgba(255,255,255,0.4)' }}>{article.readTime}</span>
            </div>
          </div>
        </div>
      </section>

      {/* ── ARTICLE BODY ──────────────────────────────────────────────────── */}
      <section style={{ padding: '48px 24px 64px' }}>
        <div style={{ maxWidth: '800px', margin: '0 auto' }}>
          <div
            dangerouslySetInnerHTML={{ __html: renderMarkdown(article.content) }}
          />
        </div>
      </section>

      {/* ── CTA BANNER ────────────────────────────────────────────────────── */}
      <section style={{
        padding: '48px 24px',
        background: 'linear-gradient(135deg, rgba(249,115,22,0.1) 0%, rgba(249,115,22,0.03) 100%)',
        borderTop: '1px solid rgba(249,115,22,0.12)',
        borderBottom: '1px solid rgba(249,115,22,0.12)',
      }}>
        <div style={{ maxWidth: '700px', margin: '0 auto', textAlign: 'center' }}>
          <h2 style={{
            fontFamily: "'Plus Jakarta Sans', sans-serif",
            fontWeight: 800, fontSize: 'clamp(22px, 3vw, 30px)',
            color: 'white', margin: '0 0 12px', letterSpacing: '-0.02em',
          }}>
            Ready to Put This Into Action?
          </h2>
          <p style={{
            fontFamily: "'Plus Jakarta Sans', sans-serif",
            fontSize: '15px', color: 'rgba(255,255,255,0.55)', lineHeight: 1.65, margin: '0 0 24px',
          }}>
            We build websites that implement everything in this article — ICP targeting, CRM integration, AI agents, ROI calculators, and more. Let's talk.
          </p>
          <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link href="/pricing">
              <button style={{
                padding: '13px 28px', borderRadius: '10px',
                background: 'linear-gradient(135deg, #F97316, #ea580c)',
                border: 'none', cursor: 'pointer',
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontWeight: 700, fontSize: '15px', color: 'white',
                boxShadow: '0 4px 20px rgba(249,115,22,0.35)',
                display: 'flex', alignItems: 'center', gap: '7px',
              }}>
                Start My Site — $395/mo <ArrowRight size={15} />
              </button>
            </Link>
            <Link href="/blog">
              <button style={{
                padding: '13px 28px', borderRadius: '10px',
                background: 'transparent',
                border: '1px solid rgba(255,255,255,0.15)',
                cursor: 'pointer',
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontWeight: 600, fontSize: '15px', color: 'rgba(255,255,255,0.7)',
                display: 'flex', alignItems: 'center', gap: '7px',
              }}>
                <ArrowLeft size={15} /> More Articles
              </button>
            </Link>
          </div>
        </div>
      </section>

      {/* ── RELATED ARTICLES ──────────────────────────────────────────────── */}
      {relatedArticles.length > 0 && (
        <section style={{ padding: '48px 24px 72px', maxWidth: '1100px', margin: '0 auto' }}>
          <h3 style={{
            fontFamily: "'Plus Jakarta Sans', sans-serif",
            fontWeight: 700, fontSize: '18px', color: 'white',
            margin: '0 0 24px',
          }}>
            Keep Reading
          </h3>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))',
            gap: '18px',
          }}>
            {relatedArticles.map(a => (
              <RelatedCard key={a.slug} article={a} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
