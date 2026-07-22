/**
 * Follow-Up Sequence Builder — AI Growth Lab Tool
 */
import { RefreshCw } from 'lucide-react';
import GenericAITool, { ToolResult } from './GenericAITool';

const INDUSTRIES = ['Local Services', 'Contractor / Construction', 'Mortgage / Real Estate', 'Financial Services', 'Professional Services', 'Healthcare / Wellness', 'SaaS / Technology', 'Restaurant / Food & Beverage', 'E-Commerce / Retail', 'Other'];
const LEAD_SOURCES = ['Website contact form', 'Phone call / voicemail', 'Facebook / Instagram lead form', 'Google Ads click', 'Referral', 'Trade show / event', 'Cold outreach'];
const SEQUENCE_GOALS = ['Book a consultation / appointment', 'Get them to reply to an email', 'Drive them to a landing page', 'Close a deal directly', 'Reactivate a cold lead'];

function generateSequence(form: Record<string, string>): ToolResult {
  const biz = form.businessName || 'your business';
  const industry = form.industry || 'your industry';
  const goal = form.goal || 'book a consultation';
  const source = form.leadSource || 'your website';

  return {
    sections: [
      {
        title: 'Day 0 — Immediate Response (within 5 minutes)',
        items: [
          `SMS: "Hi [Name]! This is [Agent] from ${biz}. Thanks for reaching out — I'd love to help! Are you available for a quick 15-min call today or tomorrow?"`,
          `Email: Welcome email with your story, what makes you different, and a clear CTA to book`,
          `Voicemail (if no answer): "Hi [Name], this is [Name] from ${biz}. I saw your inquiry and wanted to personally reach out. I'll send you a text too — talk soon!"`,
        ],
      },
      {
        title: 'Day 1 — Value Drop',
        items: [
          `Email subject: "Here's what most ${industry.split(' ')[0]} businesses get wrong about [their problem]"`,
          `Email body: Share a quick insight, tip, or mini case study that demonstrates your expertise`,
          `SMS: "Hey [Name] — I sent you an email with some info I think you'll find helpful. Did you get a chance to check it out?"`,
        ],
      },
      {
        title: 'Day 3 — Social Proof',
        items: [
          `Email subject: "How [Similar Client] got [specific result] in [timeframe]"`,
          `Email body: Short case study from a similar client — problem, solution, result`,
          `Include a testimonial quote and photo if possible`,
          `CTA: "Ready to get similar results? Book a free call here →"`,
        ],
      },
      {
        title: 'Day 7 — Objection Handling',
        items: [
          `Email subject: "I know you're probably thinking..."`,
          `Address the top 3 objections: price, timing, and "I need to think about it"`,
          `Reframe each objection with a counter-story or data point`,
          `SMS: "Still thinking it over? Happy to answer any questions — just reply here"`,
        ],
      },
      {
        title: 'Day 14 — Urgency / Last Chance',
        items: [
          `Email subject: "Last chance: [offer or spot] expires [date]"`,
          `Create genuine urgency: limited spots, price increase, seasonal deadline`,
          `SMS: "Hey [Name] — we have one spot left this month for new clients. Want me to hold it for you?"`,
          `Phone call attempt: Personal outreach from you or your team`,
        ],
      },
      {
        title: 'Day 30+ — Long-Term Nurture',
        items: [
          `Monthly value email: Tips, industry news, or a helpful resource — no pitch`,
          `Quarterly check-in: "Just wanted to see if your situation has changed..."`,
          `Re-engagement trigger: If they open an email after 60+ days of silence, trigger a new sequence`,
          `Annual birthday / anniversary email: Personal touch that keeps you top of mind`,
        ],
      },
    ],
    ctaTitle: 'Want This Sequence Built and Automated?',
    ctaDesc: `Better Business Partners will build your complete follow-up system — emails, SMS, voicemail drops, and CRM automation — all running on autopilot.`,
    ctaHref: '/request',
    ctaLabel: 'Build My Follow-Up System',
  };
}

export default function FollowUpSequenceBuilder() {
  return (
    <GenericAITool
      icon={<RefreshCw size={14} color="#F97316" />}
      badge="AI-Powered · Sales Automation"
      title="Follow-Up Sequence"
      titleHighlight="Builder"
      description="Build a complete multi-touch follow-up sequence — email, SMS, and voicemail — that converts cold leads into paying clients on autopilot."
      steps={[
        {
          title: 'Your Business',
          subtitle: 'Tell us about your business and your leads.',
          fields: [
            { key: 'businessName', label: 'Business Name', type: 'text', placeholder: 'e.g. Elite Mortgage Solutions' },
            { key: 'industry', label: 'Industry', type: 'select', options: INDUSTRIES },
            { key: 'leadSource', label: 'Primary Lead Source', type: 'chips', options: LEAD_SOURCES },
          ],
        },
        {
          title: 'Sequence Details',
          subtitle: 'What should this sequence accomplish?',
          fields: [
            { key: 'goal', label: 'Sequence Goal', type: 'chips', options: SEQUENCE_GOALS },
            { key: 'avgSalesCycle', label: 'Average Sales Cycle Length', type: 'chips', options: ['Same day', '1–3 days', '1–2 weeks', '2–4 weeks', '1–3 months', '3+ months'] },
            { key: 'mainObjestion', label: 'Most Common Objection You Hear', type: 'text', placeholder: 'e.g. "I need to think about it" or "Your price is too high"' },
          ],
        },
      ]}
      generateResult={generateSequence}
    />
  );
}
