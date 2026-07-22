/**
 * Website Growth Audit — AI Growth Lab Tool
 */
import { Globe } from 'lucide-react';
import GenericAITool, { ToolResult } from './GenericAITool';

const INDUSTRIES = ['Local Services', 'Contractor / Construction', 'Mortgage / Real Estate', 'Financial Services', 'Professional Services', 'Healthcare / Wellness', 'SaaS / Technology', 'Restaurant / Food & Beverage', 'E-Commerce / Retail', 'Other'];
const TRAFFIC = ['Under 100 visitors/mo', '100–500 visitors/mo', '500–2,000 visitors/mo', '2,000–10,000 visitors/mo', '10,000+ visitors/mo'];
const CONVERSION = ['Under 0.5%', '0.5%–1%', '1%–2%', '2%–5%', 'Over 5%'];

function generateAudit(form: Record<string, string>): ToolResult {
  const biz = form.businessName || 'your business';
  const url = form.websiteUrl || 'your website';
  const traffic = form.traffic || '500 visitors/mo';
  const conversion = form.conversion || '1%';

  const hasLowConversion = conversion.includes('0.5') || conversion.includes('Under');
  const hasLowTraffic = traffic.includes('Under') || traffic.includes('100–500');

  return {
    sections: [
      {
        title: 'Critical Issues to Fix First',
        items: [
          hasLowConversion
            ? `⚠️ LOW CONVERSION: Your conversion rate suggests visitors aren't finding a compelling reason to contact you — fix your headline and CTA first`
            : `✅ Conversion rate looks reasonable — focus on increasing traffic quality`,
          `Missing: AI chatbot for instant visitor engagement (adds 30–50% more leads from existing traffic)`,
          `Missing: ROI calculator or value calculator — the #1 conversion tool for ${form.industry || 'your industry'}`,
          `Missing: Social proof above the fold — testimonials and case studies should be visible within 3 seconds of landing`,
          `Check: Mobile load time — 53% of visitors leave if a page takes more than 3 seconds to load`,
        ],
      },
      {
        title: 'Quick Wins (Implement This Week)',
        items: [
          `Add a sticky header with phone number and "Book Now" button — visible on every scroll position`,
          `Replace generic hero text with a specific, outcome-focused headline: "We help [audience] get [result] in [timeframe]"`,
          `Add a 3-step "How It Works" section — reduces friction and increases trust`,
          `Install a live chat widget (or AI chatbot) — captures leads who won't fill out a form`,
          `Add Google reviews widget to homepage — social proof is the #1 trust builder`,
        ],
      },
      {
        title: 'SEO Opportunities',
        items: [
          `Target long-tail keywords: "[service] in [city]", "best [service] near me", "[service] cost [city]"`,
          `Create individual service pages for each of your top 5 services — Google ranks pages, not websites`,
          `Add FAQ schema markup to answer common questions in Google search results`,
          `Build local citations: Google Business Profile, Yelp, BBB, industry directories`,
          `Start a blog with 2 posts/month targeting questions your customers ask`,
        ],
      },
      {
        title: 'Conversion Rate Optimization',
        items: [
          `A/B test your headline — even a 10% improvement in CTR can double your leads`,
          `Add urgency elements: "Only 3 spots left this month", "Free consultation expires Friday"`,
          `Simplify your contact form to 3 fields max — name, phone, and what they need`,
          `Add a video testimonial from your best client — video converts 80% better than text`,
          `Create a lead magnet: free guide, checklist, or calculator that captures emails`,
        ],
      },
      {
        title: `Projected Impact for ${biz}`,
        items: [
          `Current estimated monthly leads: ${traffic.split('–')[0].replace('Under ', '')} visitors × ${conversion.split('%')[0]}% = ${Math.round(parseInt(traffic.split('–')[0].replace('Under ', '').replace('+', '')) * parseFloat(conversion.split('%')[0]) / 100)} leads/mo`,
          `After optimization: Same traffic × 3.5% conversion = ${Math.round(parseInt(traffic.split('–')[0].replace('Under ', '').replace('+', '')) * 3.5 / 100)} leads/mo`,
          `Improvement: 2–4x more leads from your existing traffic — no ad spend increase needed`,
          `Timeline: Most improvements can be implemented in 2–4 weeks`,
          `ROI: Typically 5–15x return on website optimization investment within 90 days`,
        ],
      },
    ],
    ctaTitle: 'Want a Full Custom Audit of Your Website?',
    ctaDesc: `Better Business Partners will do a complete audit of ${url} — including technical SEO, conversion analysis, and a 90-day growth roadmap.`,
    ctaHref: '/request',
    ctaLabel: 'Get My Full Audit',
  };
}

export default function WebsiteGrowthAudit() {
  return (
    <GenericAITool
      icon={<Globe size={14} color="#F97316" />}
      badge="AI-Powered · Website Analysis"
      title="Website Growth"
      titleHighlight="Audit"
      description="Get a personalized website audit with specific fixes, SEO opportunities, and a conversion rate optimization roadmap — in 3 minutes."
      steps={[
        {
          title: 'Your Website',
          subtitle: 'Tell us about your current website and traffic.',
          fields: [
            { key: 'businessName', label: 'Business Name', type: 'text', placeholder: 'e.g. Mountain West Mortgage' },
            { key: 'websiteUrl', label: 'Website URL', type: 'text', placeholder: 'e.g. www.yoursite.com' },
            { key: 'industry', label: 'Industry', type: 'select', options: INDUSTRIES },
          ],
        },
        {
          title: 'Current Performance',
          subtitle: 'How is your website performing right now?',
          fields: [
            { key: 'traffic', label: 'Monthly Website Visitors', type: 'chips', options: TRAFFIC },
            { key: 'conversion', label: 'Estimated Conversion Rate (visitors → leads)', type: 'chips', options: CONVERSION },
            { key: 'biggestProblem', label: 'Biggest Website Problem', type: 'chips', options: ['Not enough traffic', 'Traffic but no leads', 'Leads but low quality', 'Slow load time', 'Looks outdated', 'Not mobile-friendly'] },
          ],
        },
      ]}
      generateResult={generateAudit}
    />
  );
}
