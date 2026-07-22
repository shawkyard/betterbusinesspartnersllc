/**
 * AI Business System Planner — AI Growth Lab Tool
 */
import { Cpu } from 'lucide-react';
import GenericAITool, { ToolResult } from './GenericAITool';

const INDUSTRIES = ['Local Services', 'Contractor / Construction', 'Mortgage / Real Estate', 'Financial Services', 'Professional Services', 'Healthcare / Wellness', 'SaaS / Technology', 'Restaurant / Food & Beverage', 'E-Commerce / Retail', 'Other'];
const SIZES = ['Solo / 1 person', '2–5 employees', '6–20 employees', '21–50 employees', '50+ employees'];
const BOTTLENECKS = ['Lead follow-up takes too long', 'Scheduling and booking is manual', 'Quoting / proposals are slow', 'Customer onboarding is chaotic', 'Reporting and analytics are manual', 'Customer service is reactive', 'Marketing is inconsistent', 'Billing and invoicing is slow'];

function generatePlan(form: Record<string, string>): ToolResult {
  const biz = form.businessName || 'your business';
  const industry = form.industry || 'your industry';
  const size = form.size || 'your team';
  const bottleneck = form.bottleneck || 'manual processes';

  return {
    sections: [
      {
        title: 'Phase 1 — Quick Wins (Week 1–2)',
        items: [
          `Automate lead follow-up: Set up AI-powered SMS + email sequences triggered within 5 minutes of a new lead`,
          `Deploy AI chatbot on your website to capture leads 24/7 — even when ${biz} is closed`,
          `Connect your CRM to auto-log every call, email, and form submission`,
          `Set up automated appointment reminders to reduce no-shows by 40–60%`,
        ],
      },
      {
        title: 'Phase 2 — Core Systems (Week 3–6)',
        items: [
          `Build an automated proposal / quoting system — generate professional quotes in under 2 minutes`,
          `Create a client onboarding workflow that delivers welcome materials, collects info, and schedules kickoffs automatically`,
          `Set up a review request sequence — automatically ask happy customers for Google reviews after job completion`,
          `Implement a pipeline dashboard so you always know exactly where every deal stands`,
        ],
      },
      {
        title: 'Phase 3 — Growth Engine (Month 2–3)',
        items: [
          `Launch an AI-powered lead generation campaign targeting ${industry} buyers in your area`,
          `Build a referral automation system that rewards existing clients for sending new business`,
          `Create a reactivation campaign for past clients who haven't bought in 90+ days`,
          `Set up monthly performance reporting that runs automatically — no manual data pulling`,
        ],
      },
      {
        title: `Recommended AI Stack for ${size}`,
        items: [
          `CRM: GoHighLevel or HubSpot (pre-configured for ${industry})`,
          `AI Chatbot: Custom-trained on your services, pricing, and FAQs`,
          `Phone Agent: AI voice agent for after-hours lead capture and appointment booking`,
          `Email / SMS: Automated sequences for nurture, follow-up, and reactivation`,
          `Analytics: Real-time dashboard showing leads, conversions, and revenue`,
        ],
      },
      {
        title: 'Estimated ROI',
        items: [
          `Time saved: 15–25 hours/week in manual admin work`,
          `Lead response time: From hours to under 5 minutes`,
          `Conversion rate improvement: 25–40% more leads converted`,
          `Revenue impact: Typically $5,000–$50,000+ in additional revenue within 90 days`,
          `Payback period: Most clients see positive ROI within 30–60 days`,
        ],
      },
    ],
    ctaTitle: 'Ready to Build Your AI Business System?',
    ctaDesc: `Better Business Partners will build and implement this entire system for ${biz} — done-for-you, in 30 days or less.`,
    ctaHref: '/request',
    ctaLabel: 'Get My System Built',
  };
}

export default function AIBusinessSystemPlanner() {
  return (
    <GenericAITool
      icon={<Cpu size={14} color="#F97316" />}
      badge="AI-Powered · Business Systems"
      title="AI Business System"
      titleHighlight="Planner"
      description="Map out your complete AI-powered business system — from lead capture to client retention — in under 5 minutes."
      steps={[
        {
          title: 'Your Business',
          subtitle: 'Tell us about your business so we can build the right system.',
          fields: [
            { key: 'businessName', label: 'Business Name', type: 'text', placeholder: 'e.g. Summit Roofing Co.' },
            { key: 'industry', label: 'Industry', type: 'select', options: INDUSTRIES },
            { key: 'size', label: 'Team Size', type: 'chips', options: SIZES },
          ],
        },
        {
          title: 'Your Bottlenecks',
          subtitle: 'Where is your business losing the most time or money right now?',
          fields: [
            { key: 'bottleneck', label: 'Biggest Bottleneck', type: 'chips', options: BOTTLENECKS },
            { key: 'currentRevenue', label: 'Current Monthly Revenue (approximate)', type: 'select', options: ['Under $10K/mo', '$10K–$30K/mo', '$30K–$100K/mo', '$100K–$500K/mo', '$500K+/mo'] },
            { key: 'goal', label: 'Primary Goal', type: 'chips', options: ['Get more leads', 'Convert more leads', 'Retain more clients', 'Save time / reduce overhead', 'Scale without hiring'] },
          ],
        },
      ]}
      generateResult={generatePlan}
    />
  );
}
