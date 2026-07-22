/**
 * Lead Generation Agent Planner — AI Growth Lab Tool
 */
import { Target } from 'lucide-react';
import GenericAITool, { ToolResult } from './GenericAITool';

const INDUSTRIES = ['Local Services', 'Contractor / Construction', 'Mortgage / Real Estate', 'Financial Services', 'Professional Services', 'Healthcare / Wellness', 'SaaS / Technology', 'Restaurant / Food & Beverage', 'E-Commerce / Retail', 'Other'];
const CHANNELS = ['Google / SEO', 'Facebook / Instagram Ads', 'Cold email outreach', 'LinkedIn', 'Referral / word of mouth', 'Direct mail', 'Door-to-door / canvassing', 'None yet'];
const GOALS = ['50–100 leads/month', '100–250 leads/month', '250–500 leads/month', '500+ leads/month'];

function generatePlan(form: Record<string, string>): ToolResult {
  const biz = form.businessName || 'your business';
  const industry = form.industry || 'your industry';
  const goal = form.leadGoal || '100 leads/month';
  const avgDeal = form.avgDeal || '$2,500';

  return {
    sections: [
      {
        title: 'Your Lead Generation Blueprint',
        items: [
          `Target: ${goal} qualified leads from ${industry} buyers in your area`,
          `Estimated cost per lead: $15–$45 (industry average for ${industry})`,
          `Estimated conversion rate: 20–35% of leads to appointments`,
          `Projected monthly revenue from leads: ${avgDeal} × (${goal.split('–')[0]} leads × 25% close rate)`,
        ],
      },
      {
        title: 'Channel 1 — AI-Powered Google Ads',
        items: [
          `Target high-intent keywords: "[service] near me", "[service] [city]", "best [service] company"`,
          `Use AI-optimized ad copy that speaks directly to your ICP's pain points`,
          `Landing page with AI chatbot for instant lead capture — no forms, just conversation`,
          `Automated follow-up within 90 seconds of every click`,
          `Expected: 40–60% of total lead volume at $20–$40/lead`,
        ],
      },
      {
        title: 'Channel 2 — Facebook / Instagram Retargeting',
        items: [
          `Retarget website visitors who didn't convert with compelling video ads`,
          `Use lookalike audiences based on your best existing customers`,
          `Run lead form ads with AI-personalized copy for each audience segment`,
          `Automated SMS follow-up within 5 minutes of every lead form submission`,
          `Expected: 25–35% of total lead volume at $10–$25/lead`,
        ],
      },
      {
        title: 'Channel 3 — AI Cold Outreach',
        items: [
          `Build a targeted list of ${industry} prospects using AI research tools`,
          `Send personalized cold emails at scale — each one feels 1:1`,
          `AI phone agent follows up with warm prospects automatically`,
          `LinkedIn connection + message sequence for B2B prospects`,
          `Expected: 15–25% of total lead volume at $5–$15/lead`,
        ],
      },
      {
        title: 'Lead Nurture System',
        items: [
          `Day 0: Instant AI chatbot conversation + SMS confirmation`,
          `Day 1: Personalized email with case study from similar client`,
          `Day 3: AI phone agent follow-up call`,
          `Day 7: Value email with free resource or tip`,
          `Day 14: Re-engagement offer ("We saved a spot for you")`,
          `Day 30+: Monthly nurture sequence until they buy or unsubscribe`,
        ],
      },
    ],
    ctaTitle: `Ready to Build Your ${goal} Lead Machine?`,
    ctaDesc: `Better Business Partners will build and launch your complete lead generation system for ${biz} — including ads, landing pages, AI follow-up, and CRM integration.`,
    ctaHref: '/request',
    ctaLabel: 'Build My Lead System',
  };
}

export default function LeadGenAgentPlanner() {
  return (
    <GenericAITool
      icon={<Target size={14} color="#F97316" />}
      badge="AI-Powered · Lead Generation"
      title="Lead Generation Agent"
      titleHighlight="Planner"
      description="Build your complete AI-powered lead generation system — channels, targeting, follow-up sequences, and projected ROI — in 3 minutes."
      steps={[
        {
          title: 'Your Business',
          subtitle: 'Tell us about your business and target market.',
          fields: [
            { key: 'businessName', label: 'Business Name', type: 'text', placeholder: 'e.g. Premier HVAC Services' },
            { key: 'industry', label: 'Industry', type: 'select', options: INDUSTRIES },
            { key: 'serviceArea', label: 'Service Area / Location', type: 'text', placeholder: 'e.g. Salt Lake City, UT and surrounding areas' },
          ],
        },
        {
          title: 'Your Goals',
          subtitle: 'Help us understand your current situation and what you want to achieve.',
          fields: [
            { key: 'currentChannel', label: 'Current Lead Source', type: 'chips', options: CHANNELS },
            { key: 'leadGoal', label: 'Monthly Lead Goal', type: 'chips', options: GOALS },
            { key: 'avgDeal', label: 'Average Deal / Job Value', type: 'select', options: ['Under $500', '$500–$2,000', '$2,000–$10,000', '$10,000–$50,000', '$50,000+'] },
          ],
        },
      ]}
      generateResult={generatePlan}
    />
  );
}
