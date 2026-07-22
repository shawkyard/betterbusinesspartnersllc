import { z } from "zod";
import { protectedProcedure, publicProcedure, router } from "../_core/trpc";
import { createRequire } from "module";
const _require = createRequire(import.meta.url);
// pdf-parse v1 is CommonJS — use createRequire for ESM compatibility
const pdfParse = _require("pdf-parse") as (buffer: Buffer) => Promise<{ text: string; numpages: number; info: Record<string, unknown> }>;
import mammoth from "mammoth";
import {
  isSubdomainAvailable,
  createSite,
  updateSiteHtml,
  updateSiteData,
  getSitesByUserId,
  getSiteBySubdomain,
  getSiteById,
  activateSiteProduct,
  getProductsBySiteId,
  getProductsByUserId,
  submitSiteLead,
  getLeadsBySiteId,
} from "../db";
import { invokeLLM } from "../_core/llm";
import { storagePut } from "../storage";
import { notifyOwner } from "../_core/notification";

const SUBDOMAIN_RE = /^[a-z0-9][a-z0-9-]{1,30}[a-z0-9]$/;

// ─── URL Scraper ──────────────────────────────────────────────────────────────

/**
 * Fetches a URL and extracts text content + image URLs.
 */
async function scrapeUrlFull(url: string): Promise<{ url: string; text: string; images: string[]; title: string; error?: string }> {
  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 12000);
    const res = await fetch(url, {
      signal: controller.signal,
      headers: {
        'User-Agent': 'Mozilla/5.0 (compatible; HawkTechBot/1.0; +https://hawktech.agency)',
        'Accept': 'text/html,application/xhtml+xml,text/plain;q=0.9,*/*;q=0.8',
      },
    });
    clearTimeout(timeout);

    if (!res.ok) return { url, text: '', images: [], title: '', error: `HTTP ${res.status}` };

    const contentType = res.headers.get('content-type') ?? '';
    const rawHtml = await res.text();

    // Extract title
    const titleMatch = rawHtml.match(/<title[^>]*>([^<]+)<\/title>/i);
    const title = titleMatch ? titleMatch[1].trim().slice(0, 120) : url;

    // Extract image URLs (src attributes from img tags)
    const imgMatches = Array.from(rawHtml.matchAll(/<img[^>]+src=["']([^"']+)["'][^>]*>/gi));
    const images: string[] = [];
    for (const m of imgMatches) {
      const src = m[1];
      if (!src) continue;
      // Skip tiny images, icons, tracking pixels, base64
      if (src.startsWith('data:')) continue;
      if (/\.(svg|gif|ico)$/i.test(src)) continue;
      if (/width=["']([0-9]+)["']/i.test(m[0])) {
        const w = parseInt(m[0].match(/width=["']([0-9]+)["']/i)?.[1] ?? '999');
        if (w < 100) continue;
      }
      // Make absolute URL
      try {
        const abs = new URL(src, url).href;
        if (!images.includes(abs)) images.push(abs);
        if (images.length >= 20) break;
      } catch {}
    }

    let text: string;
    if (contentType.includes('text/html') || rawHtml.trim().startsWith('<')) {
      text = rawHtml
        .replace(/<script[\s\S]*?<\/script>/gi, ' ')
        .replace(/<style[\s\S]*?<\/style>/gi, ' ')
        .replace(/<[^>]+>/g, ' ')
        .replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&nbsp;/g, ' ').replace(/&#\d+;/g, ' ')
        .replace(/\s+/g, ' ')
        .trim()
        .slice(0, 5000);
    } else {
      text = rawHtml.replace(/\s+/g, ' ').trim().slice(0, 5000);
    }

    return { url, text, images, title };
  } catch (err: any) {
    return { url, text: '', images: [], title: '', error: err?.message ?? 'Failed to fetch' };
  }
}

/**
 * Fetches a URL and extracts meaningful text content.
 * Handles HTML pages, plain text, and gracefully fails on errors.
 */
async function scrapeUrl(url: string): Promise<{ url: string; text: string; error?: string }> {
  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 10000); // 10s timeout per URL
    const res = await fetch(url, {
      signal: controller.signal,
      headers: {
        'User-Agent': 'Mozilla/5.0 (compatible; HawkTechBot/1.0; +https://hawktech.agency)',
        'Accept': 'text/html,application/xhtml+xml,text/plain;q=0.9,*/*;q=0.8',
      },
    });
    clearTimeout(timeout);

    if (!res.ok) return { url, text: '', error: `HTTP ${res.status}` };

    const contentType = res.headers.get('content-type') ?? '';
    const rawText = await res.text();

    let text: string;
    if (contentType.includes('text/html') || rawText.trim().startsWith('<')) {
      // Strip HTML tags and collapse whitespace
      text = rawText
        .replace(/<script[\s\S]*?<\/script>/gi, ' ')
        .replace(/<style[\s\S]*?<\/style>/gi, ' ')
        .replace(/<[^>]+>/g, ' ')
        .replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&nbsp;/g, ' ').replace(/&#\d+;/g, ' ')
        .replace(/\s+/g, ' ')
        .trim()
        .slice(0, 4000); // cap at 4000 chars per URL
    } else {
      text = rawText.replace(/\s+/g, ' ').trim().slice(0, 4000);
    }

    return { url, text };
  } catch (err: any) {
    return { url, text: '', error: err?.message ?? 'Failed to fetch' };
  }
}

/**
 * Scrapes up to 10 URLs in parallel and returns combined text content.
 */
async function scrapeUrls(urls: string[]): Promise<string> {
  const validUrls = urls.filter(u => u.trim().length > 0).slice(0, 10);
  if (validUrls.length === 0) return '';

  const results = await Promise.all(validUrls.map(u => scrapeUrl(u)));
  const parts: string[] = [];
  for (const r of results) {
    if (r.text.length > 50) {
      parts.push(`[Source: ${r.url}]\n${r.text}`);
    }
  }
  return parts.join('\n\n---\n\n').slice(0, 20000); // cap total at 20k chars
}

// ─── HTML Generator ───────────────────────────────────────────────────────────

async function generateSiteHtml(answers: {
  businessName: string;
  industry: string;
  offer: string;
  targetCustomer: string;
  goal: string;
  logoUrl?: string;
  phone: string;
  leadsEmail: string;
  city: string;
  subdomain: string;
  scrapedContent?: string;
  approvedImages?: string[];
  businessTone?: string;
}): Promise<string> {

  // ── Industry-specific design system ──────────────────────────────────────────
  const ind = answers.industry.toLowerCase();

  // Color palette: rich, translucent, 3D-quality — NOT flat single-accent
  const palette = (() => {
    if (/medical|health|dental|chiro|regen|stem|therapy|optom|wellness/.test(ind))
      return { bg: '#040d1a', hero: 'linear-gradient(135deg,#040d1a 0%,#071e38 50%,#04111f 100%)', accent: '#00C9B1', accent2: '#22D3EE', glow: 'rgba(0,201,177,0.18)', cardBg: 'rgba(255,255,255,0.04)', border: 'rgba(0,201,177,0.18)', text: '#e8f8f7', muted: 'rgba(232,248,247,0.55)' };
    if (/real estate|realtor|mortgage|lending/.test(ind))
      return { bg: '#0a0800', hero: 'linear-gradient(135deg,#0a0800 0%,#1a1200 50%,#0d0a00 100%)', accent: '#F59E0B', accent2: '#FBBF24', glow: 'rgba(245,158,11,0.18)', cardBg: 'rgba(255,255,255,0.04)', border: 'rgba(245,158,11,0.2)', text: '#fefce8', muted: 'rgba(254,252,232,0.55)' };
    if (/finance|insurance|tax|account|law|legal|attorney/.test(ind))
      return { bg: '#060a14', hero: 'linear-gradient(135deg,#060a14 0%,#0d1628 50%,#060a14 100%)', accent: '#6366F1', accent2: '#818CF8', glow: 'rgba(99,102,241,0.18)', cardBg: 'rgba(255,255,255,0.04)', border: 'rgba(99,102,241,0.2)', text: '#eef2ff', muted: 'rgba(238,242,255,0.55)' };
    if (/tech|saas|software|it |managed|cloud|cyber|digital/.test(ind))
      return { bg: '#05050f', hero: 'linear-gradient(135deg,#05050f 0%,#0d0d2b 50%,#05050f 100%)', accent: '#7C3AED', accent2: '#3B82F6', glow: 'rgba(124,58,237,0.2)', cardBg: 'rgba(255,255,255,0.04)', border: 'rgba(124,58,237,0.2)', text: '#f5f3ff', muted: 'rgba(245,243,255,0.55)' };
    if (/restaurant|food|catering|bakery|cafe|bar|brewery/.test(ind))
      return { bg: '#0d0500', hero: 'linear-gradient(135deg,#0d0500 0%,#1f0a00 50%,#0d0500 100%)', accent: '#F97316', accent2: '#EAB308', glow: 'rgba(249,115,22,0.2)', cardBg: 'rgba(255,255,255,0.04)', border: 'rgba(249,115,22,0.2)', text: '#fff7ed', muted: 'rgba(255,247,237,0.55)' };
    if (/auto|car|vehicle|towing|detailing|windshield/.test(ind))
      return { bg: '#080808', hero: 'linear-gradient(135deg,#080808 0%,#141414 50%,#080808 100%)', accent: '#EF4444', accent2: '#F97316', glow: 'rgba(239,68,68,0.18)', cardBg: 'rgba(255,255,255,0.04)', border: 'rgba(239,68,68,0.2)', text: '#fff1f2', muted: 'rgba(255,241,242,0.55)' };
    if (/beauty|salon|spa|hair|nail|cosmetic|aesthetic/.test(ind))
      return { bg: '#0d0610', hero: 'linear-gradient(135deg,#0d0610 0%,#1a0a20 50%,#0d0610 100%)', accent: '#EC4899', accent2: '#A855F7', glow: 'rgba(236,72,153,0.18)', cardBg: 'rgba(255,255,255,0.04)', border: 'rgba(236,72,153,0.2)', text: '#fdf4ff', muted: 'rgba(253,244,255,0.55)' };
    if (/fitness|gym|sport|crossfit|yoga|personal train/.test(ind))
      return { bg: '#050a05', hero: 'linear-gradient(135deg,#050a05 0%,#0a1a0a 50%,#050a05 100%)', accent: '#22C55E', accent2: '#84CC16', glow: 'rgba(34,197,94,0.18)', cardBg: 'rgba(255,255,255,0.04)', border: 'rgba(34,197,94,0.2)', text: '#f0fdf4', muted: 'rgba(240,253,244,0.55)' };
    // Default: trades, contractors, home services
    return { bg: '#06080f', hero: 'linear-gradient(135deg,#06080f 0%,#0e1525 50%,#06080f 100%)', accent: '#F97316', accent2: '#3B82F6', glow: 'rgba(249,115,22,0.18)', cardBg: 'rgba(255,255,255,0.04)', border: 'rgba(249,115,22,0.18)', text: '#f0f6ff', muted: 'rgba(240,246,255,0.55)' };
  })();

  // ── Industry-specific Unsplash hero image ─────────────────────────────────────
  const heroImg = (() => {
    if (/medical|health|dental|chiro|regen|stem|therapy|optom/.test(ind)) return 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=1200&q=80';
    if (/real estate|realtor/.test(ind)) return 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=1200&q=80';
    if (/mortgage|finance|insurance|tax|account/.test(ind)) return 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=1200&q=80';
    if (/law|legal|attorney/.test(ind)) return 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=1200&q=80';
    if (/tech|saas|software|it |managed|cloud|cyber/.test(ind)) return 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=1200&q=80';
    if (/restaurant|food|catering|bakery|cafe/.test(ind)) return 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1200&q=80';
    if (/auto|car|vehicle/.test(ind)) return 'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=1200&q=80';
    if (/beauty|salon|spa|hair/.test(ind)) return 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=1200&q=80';
    if (/fitness|gym|sport/.test(ind)) return 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=1200&q=80';
    if (/landscap|lawn|garden|tree/.test(ind)) return 'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=1200&q=80';
    if (/roofing|roof/.test(ind)) return 'https://images.unsplash.com/photo-1632207691143-643e2a9a9361?w=1200&q=80';
    if (/plumb/.test(ind)) return 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1200&q=80';
    if (/electric/.test(ind)) return 'https://images.unsplash.com/photo-1621905251918-48416bd8575a?w=1200&q=80';
    if (/hvac|heat|cool/.test(ind)) return 'https://images.unsplash.com/photo-1585771724684-38269d6639fd?w=1200&q=80';
    if (/clean/.test(ind)) return 'https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=1200&q=80';
    if (/paint/.test(ind)) return 'https://images.unsplash.com/photo-1562259949-e8e7689d7828?w=1200&q=80';
    if (/pest/.test(ind)) return 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1200&q=80';
    if (/solar/.test(ind)) return 'https://images.unsplash.com/photo-1509391366360-2e959784a276?w=1200&q=80';
    if (/moving/.test(ind)) return 'https://images.unsplash.com/photo-1600518464441-9154a4dea21b?w=1200&q=80';
    if (/photo|video/.test(ind)) return 'https://images.unsplash.com/photo-1452587925148-ce544e77e70d?w=1200&q=80';
    if (/event|wedding|catering/.test(ind)) return 'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?w=1200&q=80';
    return 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=1200&q=80';
  })();

  // ── Approved images from research (if any) ────────────────────────────────────
  const approvedImgHtml = answers.approvedImages && answers.approvedImages.length > 0
    ? answers.approvedImages.slice(0, 6).map(url => `<img src="${url}" style="width:100%;height:220px;object-fit:cover;border-radius:12px;" loading="lazy" />`).join('\n')
    : '';



  // ── Business tone ─────────────────────────────────────────────────────────────
  const tone = answers.businessTone || 'professional';
  const toneGuide = {
    luxury: 'Write in an elevated, exclusive tone. Use words like "premium", "bespoke", "curated", "discerning". Avoid anything that sounds budget or discount.',
    budget: 'Write in a friendly, value-focused tone. Emphasize savings, affordability, and no-nonsense service. Use words like "unbeatable value", "save money", "no hidden fees".',
    family: 'Write in a warm, trustworthy, community-focused tone. Use words like "family-owned", "neighbors helping neighbors", "trusted for generations".',
    technical: 'Write in a precise, expert tone. Use industry terminology confidently. Emphasize certifications, specs, and technical superiority.',
    professional: 'Write in a confident, results-focused tone. Emphasize ROI, outcomes, and expertise.',
  }[tone] || 'Write in a confident, results-focused tone.';

  const prompt = `You are a world-class web designer and copywriter. Build a PREMIUM, VISUALLY STUNNING, CONVERSION-OPTIMIZED business website.

QUALITY STANDARD: Match the visual density and professionalism of top agency sites. Think full-bleed sections, rich gradients, glassmorphism cards, real photography, bold typography, animated counters, and multiple lead capture touchpoints. NOT a simple template — a real business website that looks like it cost $10,000 to build.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
BUSINESS PROFILE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Business Name: ${answers.businessName}
Industry: ${answers.industry}
Offer: ${answers.offer}
Target Customer: ${answers.targetCustomer}
Primary Goal: ${answers.goal}
Phone: ${answers.phone}
Lead Email: ${answers.leadsEmail}
City / Area: ${answers.city}
Website: https://${answers.subdomain}.hawktech.agency
${answers.logoUrl ? `Logo URL: ${answers.logoUrl}` : ''}
Business Tone: ${tone} — ${toneGuide}
${answers.scrapedContent ? `
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
REAL BUSINESS INTELLIGENCE (from their actual web presence)
USE THIS — pull real service names, real team names, real locations, real awards, real copy. Do NOT make up generic content when real content is available.
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
${answers.scrapedContent.slice(0, 16000)}
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━` : ''}

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
DESIGN SYSTEM — USE EXACTLY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Background: ${palette.bg}
Hero gradient: ${palette.hero}
Primary accent: ${palette.accent}
Secondary accent: ${palette.accent2}
Glow color: ${palette.glow}
Card background: ${palette.cardBg}
Card border: ${palette.border}
Text: ${palette.text}
Muted text: ${palette.muted}

FONTS (load from Google Fonts CDN):
<link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800;900&family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet">
body { font-family: 'Plus Jakarta Sans', sans-serif; }
Headings: 'Plus Jakarta Sans', font-weight 800-900
Body text: 'Inter', font-weight 400-600

HERO BACKGROUND IMAGE: ${heroImg}
${approvedImgHtml ? `APPROVED BUSINESS PHOTOS (use these in gallery/about sections):
${approvedImgHtml}` : ''}


━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
REQUIRED SECTIONS — BUILD ALL 12 IN ORDER
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. STICKY NAVBAR
   - Glassmorphism: background:rgba(${palette.bg.replace('#','')},0.85) with backdrop-filter:blur(20px)
   - Left: Business name (bold, 20px) with a colored dot or icon
   - Center: Nav links (Services, About, Process, Testimonials, Contact)
   - Right: Phone number (clickable tel: link) + CTA button in ${palette.accent}
   - On scroll: add box-shadow and slight border
   - Mobile: hamburger menu

2. HERO SECTION — FULL IMPACT
   - Full viewport height (min-height:100vh)
   - Background: ${palette.hero} with the hero image as overlay: background-image:url('${heroImg}'); background-size:cover; background-position:center; with a dark gradient overlay on top
   - Layout: 2-column grid (60% text / 40% floating card) on desktop, stacked on mobile
   - LEFT: 
     * Trust badge pill (animated green dot + "${answers.city}'s #1 ${answers.industry}")
     * BOLD HEADLINE: clamp(44px,6vw,80px), font-weight:900, line-height:1.05 — PAIN-FIRST or RESULT-FIRST, with 1-2 words wrapped in <span style="color:${palette.accent}">word</span>
     * Subheadline: 18-20px, specific offer in 1-2 sentences
     * 2 CTA buttons: primary (${palette.accent} background, large) + secondary (outlined, ghost)
     * Trust row: 4 inline chips with checkmarks (industry-specific trust signals)
   - RIGHT: Floating glassmorphism card with 4 key stats (big numbers, labels, descriptions)
   - Animated particles or gradient orbs in background for depth

3. LOGO/TRUST BAR
   - Full-width, background:${palette.cardBg}, border-top and border-bottom
   - "Trusted by businesses across ${answers.city}" label
   - 5 animated counter stats in a flex row: big number in ${palette.accent}, label below
   - Numbers count up on scroll (use IntersectionObserver + JS counter animation)

4. SERVICES SECTION
   - Section label: "WHAT WE DO" in small caps, ${palette.accent} color
   - Headline: specific to the business, NOT generic
   - 3-column card grid (2-col on tablet, 1-col on mobile)
   - Each card: gradient top border (${palette.accent} to ${palette.accent2}), icon (SVG or emoji at 2.5em), bold title, 3-sentence description, bottom metric badge
   - Cards have hover: translateY(-8px) + glow box-shadow in ${palette.glow}
   - Include 6 services (industry-specific, NOT generic)

5. WHY CHOOSE US / ABOUT SECTION
   - 2-column layout: left = large image (use ${heroImg} or approved photo), right = content
   - Content: section label, bold headline, 3-4 paragraph story about the business
   - 3 bullet points with icons (specific achievements, certifications, or differentiators)
   - Small CTA button

6. PROCESS / HOW IT WORKS
   - Numbered steps (3-4 steps) in a horizontal timeline on desktop
   - Each step: large step number (80px, 900 weight, ${palette.accent}15 background circle), icon, bold title, 2-sentence description
   - Connecting line between steps
   - Bottom CTA: "Ready to get started?" + button

7. PHOTO GALLERY / PORTFOLIO STRIP
   - If approved business photos exist, show them in a masonry or grid layout
   - Otherwise: 3-column image grid using relevant Unsplash photos for the industry
   - Images: border-radius:16px, hover: scale(1.03) + overlay with view icon
   - Section headline: "Our Work in ${answers.city}"

8. TESTIMONIALS
   - 3 testimonial cards in a grid
   - Each: ★★★★★ stars, quote in italics with SPECIFIC DOLLAR AMOUNT or PERCENTAGE RESULT, customer name, title, location
   - Card style: glassmorphism (${palette.cardBg}), left border 4px solid ${palette.accent}, subtle glow
   - Make testimonials industry-specific and believable

9. FAQ SECTION
   - 6-8 industry-specific FAQs in an accordion (CSS-only or JS toggle)
   - Questions should address real customer concerns for this industry
   - Each answer: 2-3 sentences, specific and helpful

10. LEAD CAPTURE FORM — PROMINENT
    - Full-width section with ${palette.hero} background
    - Large headline: "Get Your Free [Industry-Specific Offer]" (e.g., "Get Your Free Electrical Safety Inspection")
    - 2-column layout: left = form, right = contact info + trust signals
    - Form fields: Name, Email, Phone, Service Needed (dropdown), Message
    - CRITICAL: <form method="POST" action="/api/leads/${answers.subdomain}" enctype="application/x-www-form-urlencoded">
    - <input type="hidden" name="subdomain" value="${answers.subdomain}">
    - Submit button: large, ${palette.accent} background, specific CTA text
    - Right side: phone (large, clickable), email, address/service area, 3 trust badges

11. SERVICE AREA MAP PLACEHOLDER
    - Section: "Proudly Serving ${answers.city} and Surrounding Areas"
    - Styled div that looks like a map with city name overlay
    - List of nearby cities/areas served

12. FOOTER
    - Dark background (${palette.bg})
    - 4-column: Logo+tagline | Services | Quick Links | Contact
    - Bottom bar: copyright, privacy policy link, "Built by HawkTech Agency"
    - Social media icons (placeholder links)
    - Phone as <a href="tel:${answers.phone}">, email as <a href="mailto:${answers.leadsEmail}">

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
CONTENT RULES — ABSOLUTE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
- ZERO placeholders, ZERO lorem ipsum, ZERO [INSERT HERE]
- NEVER: "Welcome to" or "Professional Services" or generic headlines
- EVERY number must be specific: not "many years" but "14 years"
- EVERY testimonial must have a dollar amount or percentage
- ALL phone numbers: <a href="tel:${answers.phone}">${answers.phone}</a>
- ALL emails: <a href="mailto:${answers.leadsEmail}">${answers.leadsEmail}</a>
- Use real industry terminology, real service names, real city names

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
TECHNICAL REQUIREMENTS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
- Complete self-contained HTML — ALL CSS in <style> tag, ALL JS in <script> tag
- html { scroll-behavior:smooth; box-sizing:border-box; }
- *, *::before, *::after { box-sizing:inherit; margin:0; padding:0; }
- body { background:${palette.bg}; color:${palette.text}; line-height:1.6; }
- Fully mobile responsive: @media(max-width:768px) — stack all grids to 1 column, reduce font sizes
- @media(max-width:480px) — further reduce padding, hide decorative elements
- CSS custom properties for colors at :root level
- Smooth scroll-triggered animations: use IntersectionObserver to add 'visible' class, CSS transitions for fade-in-up
- Counter animation for stats (count up from 0 on scroll)
- Sticky navbar with scroll detection (add class on scroll for shadow/border)
- Hover states on ALL interactive elements
- Lead form: method="POST" action="/api/leads/${answers.subdomain}" enctype="application/x-www-form-urlencoded"
- Input styles: width:100%;padding:14px 18px;border-radius:10px;border:1px solid ${palette.border};background:rgba(255,255,255,0.06);color:${palette.text};font-family:inherit;font-size:16px;outline:none;
- Button hover: filter:brightness(1.12);transform:translateY(-2px);transition:all 0.2s ease;
- Section padding: padding:100px 24px on desktop, 60px 20px on mobile
- Max content width: 1200px, centered with margin:0 auto

Return ONLY the complete HTML document. No markdown. No explanation. No code fences. Start with <!DOCTYPE html>.`;

  const response = await invokeLLM({
    messages: [
      { role: "system", content: "You are a world-class web designer. Generate complete, production-ready HTML websites that look like they cost $10,000 to build. Rich visuals, premium typography, real content, multiple sections. Return ONLY valid HTML starting with <!DOCTYPE html>." },
      { role: "user", content: prompt },
    ],
  });

  const rawContent = response.choices[0]?.message?.content ?? "";
  const html = typeof rawContent === "string" ? rawContent : "";
  if (!html.trim().startsWith("<!DOCTYPE") && !html.trim().startsWith("<html")) {
    throw new Error("LLM returned invalid HTML");
  }
  return html;
}

// ─── Router ───────────────────────────────────────────────────────────────────

export const builderRouter = router({
  // Check if a subdomain is available
  checkSubdomain: publicProcedure
    .input(z.object({ subdomain: z.string().min(3).max(32).regex(SUBDOMAIN_RE, "Subdomain must be 3-32 lowercase letters, numbers, or hyphens") }))
    .query(async ({ input }) => {
      const available = await isSubdomainAvailable(input.subdomain);
      return { available };
    }),

  // Upload a logo image (base64 encoded)
  uploadLogo: protectedProcedure
    .input(z.object({
      base64: z.string(),
      mimeType: z.string().default("image/png"),
      fileName: z.string().default("logo.png"),
    }))
    .mutation(async ({ input, ctx }) => {
      const buffer = Buffer.from(input.base64, "base64");
      const key = `logos/${ctx.user.id}-${Date.now()}-${input.fileName}`;
      const { url } = await storagePut(key, buffer, input.mimeType);
      return { url };
    }),

  // Scrape up to 10 URLs and return extracted text + images per URL
  scrapeUrlsWithImages: protectedProcedure
    .input(z.object({
      urls: z.array(z.string().url()).max(10),
    }))
    .mutation(async ({ input }) => {
      const validUrls = input.urls.filter(u => u.trim().length > 0).slice(0, 10);
      const results = await Promise.all(validUrls.map(u => scrapeUrlFull(u)));
      return results.map(r => ({
        url: r.url,
        title: r.title || r.url,
        text: r.text.slice(0, 2000),
        images: r.images.slice(0, 8),
        error: r.error,
        hasContent: r.text.length > 50,
      }));
    }),

  // Research a business by name + city using web search
  researchBusiness: protectedProcedure
    .input(z.object({
      businessName: z.string().min(2).max(200),
      city: z.string().min(2).max(100),
      industry: z.string().min(2).max(100),
    }))
    .mutation(async ({ input }) => {
      // Use DuckDuckGo HTML search (no API key needed)
      const query = encodeURIComponent(`${input.businessName} ${input.city} ${input.industry}`);
      const searchUrl = `https://html.duckduckgo.com/html/?q=${query}`;

      try {
        const controller = new AbortController();
        const timeout = setTimeout(() => controller.abort(), 15000);
        const res = await fetch(searchUrl, {
          signal: controller.signal,
          headers: {
            'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
            'Accept': 'text/html,application/xhtml+xml',
            'Accept-Language': 'en-US,en;q=0.9',
          },
        });
        clearTimeout(timeout);

        const html = await res.text();

        // Parse DuckDuckGo results
        const results: Array<{ title: string; url: string; snippet: string }> = [];

        // Extract result blocks
        const resultBlocks = html.match(/<div class="result[^"]*"[^>]*>[\s\S]*?<\/div>\s*<\/div>/g) ?? [];

        for (const block of resultBlocks.slice(0, 15)) {
          // Extract URL
          const urlMatch = block.match(/href="([^"]+)"/);
          const titleMatch = block.match(/<a[^>]*class="result__a"[^>]*>([^<]+)<\/a>/);
          const snippetMatch = block.match(/<a[^>]*class="result__snippet"[^>]*>([\s\S]*?)<\/a>/);

          if (!urlMatch || !titleMatch) continue;

          let url = urlMatch[1];
          // DuckDuckGo wraps URLs — extract the actual URL
          if (url.includes('uddg=')) {
            const uddg = url.match(/uddg=([^&]+)/);
            if (uddg) url = decodeURIComponent(uddg[1]);
          }
          if (!url.startsWith('http')) continue;

          // Skip DuckDuckGo internal pages
          if (url.includes('duckduckgo.com')) continue;

          const title = titleMatch[1].replace(/<[^>]+>/g, '').trim();
          const snippet = snippetMatch
            ? snippetMatch[1].replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim().slice(0, 300)
            : '';

          if (title && url) {
            results.push({ title, url, snippet });
          }
          if (results.length >= 10) break;
        }

        return { results, query: `${input.businessName} ${input.city} ${input.industry}` };
      } catch (err: any) {
        return { results: [], query: `${input.businessName} ${input.city} ${input.industry}`, error: err?.message };
      }
    }),

  // Scrape up to 10 URLs and return extracted text content (legacy)
  scrapeUrls: protectedProcedure
    .input(z.object({
      urls: z.array(z.string().url()).max(10),
    }))
    .mutation(async ({ input }) => {
      const content = await scrapeUrls(input.urls);
      return { content, urlCount: input.urls.length };
    }),

  // Create a new site from wizard answers
  createSite: protectedProcedure
    .input(z.object({
      businessName: z.string().min(2).max(255),
      industry: z.string().min(2).max(128),
      offer: z.string().min(10).max(1000),
      targetCustomer: z.string().min(5).max(500),
      goal: z.string().min(2).max(64),
      logoUrl: z.string().optional(),
      phone: z.string().min(7).max(32),
      leadsEmail: z.string().email(),
      city: z.string().min(2).max(128),
      subdomain: z.string().min(3).max(32).regex(SUBDOMAIN_RE, "Invalid subdomain"),
      sourceUrls: z.array(z.string().url()).max(10).optional(),
      scrapedContent: z.string().max(25000).optional(),
      approvedImages: z.array(z.string()).max(20).optional(),
      businessTone: z.string().max(32).optional(),
    }))
    .mutation(async ({ input, ctx }) => {
      // Check subdomain availability
      const available = await isSubdomainAvailable(input.subdomain);
      if (!available) throw new Error("That subdomain is already taken. Please choose another.");

      // Create site record (status = generating)
      const site = await createSite({
        userId: ctx.user.id,
        subdomain: input.subdomain,
        businessName: input.businessName,
        industry: input.industry,
        offer: input.offer,
        targetCustomer: input.targetCustomer,
        goal: input.goal,
        logoUrl: input.logoUrl,
        phone: input.phone,
        leadsEmail: input.leadsEmail,
        city: input.city,
        sourceUrls: input.sourceUrls ? JSON.stringify(input.sourceUrls) : undefined,
        scrapedContent: input.scrapedContent,
        approvedImages: input.approvedImages ? JSON.stringify(input.approvedImages) : undefined,
        businessTone: input.businessTone,
        status: "generating",
        planTier: "free",
      });

      if (!site) throw new Error("Failed to create site record");

      // Generate HTML via LLM (async — update in background)
      generateSiteHtml({ ...input, scrapedContent: input.scrapedContent }).then(async (html) => {
        await updateSiteHtml(site.id, html);
        // Notify owner
        await notifyOwner({
          title: `New site created: ${input.businessName}`,
          content: `${ctx.user.name || ctx.user.email} just built a site for ${input.businessName} at ${input.subdomain}.hawktech.agency`,
        });
      }).catch(err => {
        console.error("[Builder] HTML generation failed:", err);
      });

      return { siteId: site.id, subdomain: input.subdomain, status: "generating" };
    }),

  // Get current user's sites
  getMySites: protectedProcedure.query(async ({ ctx }) => {
    return getSitesByUserId(ctx.user.id);
  }),

  // Get a site by subdomain (public — for rendering)
  getSiteBySubdomain: publicProcedure
    .input(z.object({ subdomain: z.string() }))
    .query(async ({ input }) => {
      const site = await getSiteBySubdomain(input.subdomain);
      if (!site) return null;
      return {
        id: site.id,
        subdomain: site.subdomain,
        businessName: site.businessName,
        siteHtml: site.siteHtml,
        status: site.status,
        logoUrl: site.logoUrl,
      };
    }),

  // Poll site status (for the "generating" loading screen)
  getSiteStatus: protectedProcedure
    .input(z.object({ siteId: z.number() }))
    .query(async ({ input, ctx }) => {
      const site = await getSiteById(input.siteId);
      if (!site || site.userId !== ctx.user.id) throw new Error("Site not found");
      return { status: site.status, siteHtml: site.siteHtml ? true : false };
    }),

  // Activate a product add-on (starts 30-day trial)
  activateProduct: protectedProcedure
    .input(z.object({
      siteId: z.number(),
      productKey: z.enum(["chatbot", "phone_caller", "email_automation", "appointment_setter", "linkedin_prospector"]),
    }))
    .mutation(async ({ input, ctx }) => {
      const site = await getSiteById(input.siteId);
      if (!site || site.userId !== ctx.user.id) throw new Error("Site not found");
      await activateSiteProduct({
        siteId: input.siteId,
        userId: ctx.user.id,
        productKey: input.productKey,
        status: "trial",
      });
      return { success: true };
    }),

  // Get products for a site
  getSiteProducts: protectedProcedure
    .input(z.object({ siteId: z.number() }))
    .query(async ({ input, ctx }) => {
      const site = await getSiteById(input.siteId);
      if (!site || site.userId !== ctx.user.id) throw new Error("Site not found");
      return getProductsBySiteId(input.siteId);
    }),

  // Get all user's products
  getMyProducts: protectedProcedure.query(async ({ ctx }) => {
    return getProductsByUserId(ctx.user.id);
  }),

  // Get leads for a site
  getSiteLeads: protectedProcedure
    .input(z.object({ siteId: z.number() }))
    .query(async ({ input, ctx }) => {
      const site = await getSiteById(input.siteId);
      if (!site || site.userId !== ctx.user.id) throw new Error("Site not found");
      return getLeadsBySiteId(input.siteId);
    }),

  // Stage 2: Enhance site with additional inputs
  enhanceSite: protectedProcedure
    .input(z.object({
      siteId: z.number(),
      style: z.enum(["modern", "luxury", "bold", "minimal"]).optional(),
      tone: z.enum(["professional", "friendly", "premium", "aggressive"]).optional(),
      primaryGoal: z.enum(["leads", "calls", "bookings", "sales"]).optional(),
      services: z.array(z.string()).optional(),
      targetAudience: z.string().max(500).optional(),
      preferredColors: z.string().max(200).optional(),
      trustElements: z.string().max(500).optional(),
      contactMethod: z.enum(["phone", "email", "form", "chat", "text"]).optional(),
      logoUrl: z.string().optional(),
      imageUrls: z.array(z.string()).optional(),
    }))
    .mutation(async ({ input, ctx }) => {
      const site = await getSiteById(input.siteId);
      if (!site || site.userId !== ctx.user.id) throw new Error("Site not found");

      await updateSiteData(input.siteId, { status: "generating" });

      const styleMap: Record<string, string> = {
        modern: "Clean, minimal, lots of whitespace, geometric shapes",
        luxury: "Dark background, gold accents, premium typography, sophisticated",
        bold: "High contrast, large typography, strong colors, energetic",
        minimal: "Ultra-clean, monochrome, simple, elegant",
      };
      const toneMap: Record<string, string> = {
        professional: "Formal, authoritative, trust-building",
        friendly: "Warm, approachable, conversational",
        premium: "Exclusive, high-end, aspirational",
        aggressive: "Direct, urgent, results-focused, no-nonsense",
      };

      const enhancedPrompt = `You are an expert web designer. REGENERATE this website with significant improvements.

BUSINESS: ${site.businessName} (${site.industry})
OFFER: ${site.offer}
TARGET CUSTOMER: ${site.targetCustomer}
PHONE: ${site.phone}
EMAIL: ${site.leadsEmail}
CITY: ${site.city}
URL: https://${site.subdomain}.hawktech.agency
${input.logoUrl || site.logoUrl ? `LOGO: ${input.logoUrl || site.logoUrl}` : ''}

ENHANCEMENT INPUTS:
${input.style ? `- Visual Style: ${input.style} - ${styleMap[input.style]}` : ''}
${input.tone ? `- Copy Tone: ${input.tone} - ${toneMap[input.tone]}` : ''}
${input.primaryGoal ? `- Primary Goal: ${input.primaryGoal} (optimize all CTAs for this)` : ''}
${input.services?.length ? `- Services to highlight: ${input.services.join(', ')}` : ''}
${input.targetAudience ? `- Target audience detail: ${input.targetAudience}` : ''}
${input.preferredColors ? `- Color preferences: ${input.preferredColors}` : ''}
${input.trustElements ? `- Trust elements to include: ${input.trustElements}` : ''}
${input.contactMethod ? `- Preferred contact method: ${input.contactMethod}` : ''}
${input.imageUrls?.length ? `- Use these images: ${input.imageUrls.join(', ')}` : ''}

REQUIREMENTS:
1. Complete self-contained HTML (all CSS inline or in style tag)
2. Apply the specified style and tone throughout
3. Dark premium theme: background #0a0a14, accent #F97316 (orange), secondary #3B82F6 (blue)
4. Font: Google Fonts CDN - Plus Jakarta Sans
5. Sections: HERO, SERVICES (use the specific services listed), WHY US (with stats), TESTIMONIALS/TRUST, LEAD FORM, CONTACT
6. Lead form POSTs to /api/leads/${site.subdomain}
7. Sticky navbar with business name and phone
8. Mobile responsive with CSS media queries
9. NO placeholder text - all content specific to this business
10. Make it look like a $10,000 professional website - significantly better than before
Return ONLY the HTML - no markdown, no explanation. Start with <!DOCTYPE html>`;

      invokeLLM({
        messages: [
          { role: "system", content: "You are an expert web designer who generates complete, production-ready HTML websites. Return only valid HTML, nothing else." },
          { role: "user", content: enhancedPrompt },
        ],
      }).then(async (response) => {
        const rawContent = response.choices[0]?.message?.content ?? "";
        const html = typeof rawContent === "string" ? rawContent : "";
        if (html.trim().startsWith("<!DOCTYPE") || html.trim().startsWith("<html")) {
          await updateSiteHtml(input.siteId, html);
        } else {
          await updateSiteData(input.siteId, { status: "active" });
        }
      }).catch(err => {
        console.error("[Builder] Enhancement generation failed:", err);
        updateSiteData(input.siteId, { status: "active" }).catch(() => {});
      });

      return { siteId: input.siteId, status: "generating" };
    }),

  // Stage 3: Get site HTML for editor
  getSiteHtml: protectedProcedure
    .input(z.object({ siteId: z.number() }))
    .query(async ({ input, ctx }) => {
      const site = await getSiteById(input.siteId);
      if (!site || site.userId !== ctx.user.id) throw new Error("Site not found");
      return { siteHtml: site.siteHtml ?? "", subdomain: site.subdomain, businessName: site.businessName };
    }),

  // Stage 3: Save edited site HTML
  saveSiteHtml: protectedProcedure
    .input(z.object({
      siteId: z.number(),
      siteHtml: z.string().min(100),
    }))
    .mutation(async ({ input, ctx }) => {
      const site = await getSiteById(input.siteId);
      if (!site || site.userId !== ctx.user.id) throw new Error("Site not found");
      await updateSiteHtml(input.siteId, input.siteHtml);
      return { success: true };
    }),

  // Parse a PDF or Word document — extract text and images
  parseDocument: protectedProcedure
    .input(z.object({
      // Base64-encoded file content
      base64: z.string().min(100),
      // MIME type: application/pdf or application/vnd.openxmlformats-officedocument.wordprocessingml.document
      mimeType: z.enum([
        "application/pdf",
        "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
        "application/msword",
      ]),
      fileName: z.string().max(255).optional(),
    }))
    .mutation(async ({ input, ctx }) => {
      const MAX_BYTES = 10 * 1024 * 1024; // 10 MB
      const buffer = Buffer.from(input.base64, "base64");
      if (buffer.byteLength > MAX_BYTES) {
        throw new Error("File is too large. Maximum size is 10 MB.");
      }

      let extractedText = "";
      const extractedImageUrls: string[] = [];

      try {
        if (input.mimeType === "application/pdf") {
          // ── PDF parsing ──────────────────────────────────────────────────
          const parsed = await pdfParse(buffer);
          extractedText = parsed.text?.trim() ?? "";
          // pdf-parse doesn't extract images directly; we return text only for PDFs
        } else {
          // ── Word (.docx) parsing ─────────────────────────────────────────
          const result = await mammoth.extractRawText({ buffer });
          extractedText = result.value?.trim() ?? "";

          // Also extract embedded images
          const imgResult = await mammoth.convertToHtml({ buffer });
          // Find base64 image data URIs in the HTML output
          const imgMatches = Array.from(imgResult.value.matchAll(/src="(data:image\/[^;]+;base64,[^"]+)"/g));
          let imgIndex = 0;
          for (const match of imgMatches) {
            if (imgIndex >= 10) break; // cap at 10 images
            try {
              const dataUri = match[1];
              const [header, b64data] = dataUri.split(",");
              const mimeMatch = header.match(/data:([^;]+)/);
              const imgMime = mimeMatch?.[1] ?? "image/png";
              const ext = imgMime.split("/")[1] ?? "png";
              const imgBuffer = Buffer.from(b64data, "base64");
              const key = `doc-images/${ctx.user.id}-${Date.now()}-${imgIndex}.${ext}`;
              const { url } = await storagePut(key, imgBuffer, imgMime);
              extractedImageUrls.push(url);
              imgIndex++;
            } catch (imgErr) {
              console.warn("[parseDocument] Failed to upload image:", imgErr);
            }
          }
        }
      } catch (parseErr) {
        console.error("[parseDocument] Parse error:", parseErr);
        throw new Error("Failed to parse document. Please ensure it is a valid PDF or Word file.");
      }

      // Trim extracted text to a reasonable size for LLM context
      const trimmedText = extractedText.slice(0, 20000);

      return {
        text: trimmedText,
        charCount: trimmedText.length,
        imageUrls: extractedImageUrls,
        imageCount: extractedImageUrls.length,
        fileName: input.fileName ?? "document",
      };
    }),

});
