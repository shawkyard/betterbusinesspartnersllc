/**
 * AI Phone Agent Planner — AI Growth Lab Tool
 */
import { Phone } from 'lucide-react';
import GenericAITool, { ToolResult } from './GenericAITool';

const INDUSTRIES = ['Local Services', 'Contractor / Construction', 'Mortgage / Real Estate', 'Financial Services', 'Professional Services', 'Healthcare / Wellness', 'SaaS / Technology', 'Restaurant / Food & Beverage', 'E-Commerce / Retail', 'Other'];
const USE_CASES = ['Answer after-hours calls', 'Book appointments automatically', 'Qualify inbound leads', 'Follow up with missed calls', 'Handle FAQs and pricing questions', 'Outbound prospecting calls'];
const CALL_VOLUMES = ['Under 20 calls/week', '20–50 calls/week', '50–150 calls/week', '150–500 calls/week', '500+ calls/week'];

function generatePlan(form: Record<string, string>): ToolResult {
  const biz = form.businessName || 'your business';
  const useCase = form.useCase || 'handle inbound calls';
  const industry = form.industry || 'your industry';

  return {
    sections: [
      {
        title: 'Your AI Phone Agent Blueprint',
        items: [
          `Primary function: ${useCase} for ${biz}`,
          `Voice personality: Professional, warm, and knowledgeable about ${industry}`,
          `Available: 24/7/365 — never misses a call, never has a bad day`,
          `Integration: Connects to your CRM, calendar, and SMS system`,
          `Escalation: Seamlessly transfers to a human when needed`,
        ],
      },
      {
        title: 'Conversation Flow Design',
        items: [
          `Opening: "Thank you for calling ${biz}! I'm [Agent Name], your AI assistant. How can I help you today?"`,
          `Qualification: Ask 3–5 key questions to understand the caller's need and urgency`,
          `Information delivery: Answer FAQs about services, pricing, and availability`,
          `Booking: Offer available time slots and confirm appointments in real time`,
          `Closing: Confirm next steps, send SMS summary, and log to CRM`,
        ],
      },
      {
        title: 'Training Your AI Agent',
        items: [
          `Upload your service menu, pricing guide, and FAQ document`,
          `Record 10–15 sample conversations to train on your tone and style`,
          `Define objection handling scripts for common pushbacks`,
          `Set escalation triggers: "If caller mentions [X], transfer to human"`,
          `Configure geographic service area and availability windows`,
        ],
      },
      {
        title: 'Expected Results',
        items: [
          `Call answer rate: 100% (vs. 60–70% with human-only teams)`,
          `Lead capture rate: 40–60% improvement from after-hours coverage`,
          `Appointment booking rate: 25–35% of qualified callers book on the spot`,
          `Cost per handled call: $0.50–$2.00 (vs. $8–$25 for human agents)`,
          `Time to deploy: 5–10 business days from kickoff`,
        ],
      },
      {
        title: 'Integration Checklist',
        items: [
          `CRM: Auto-log every call with transcript, sentiment, and outcome`,
          `Calendar: Real-time availability sync for instant booking`,
          `SMS: Send confirmation texts after every appointment booked`,
          `Email: Trigger nurture sequences based on call outcome`,
          `Analytics: Dashboard showing call volume, conversion, and ROI`,
        ],
      },
    ],
    ctaTitle: 'Ready to Deploy Your AI Phone Agent?',
    ctaDesc: `Better Business Partners will build, train, and deploy a custom AI phone agent for ${biz} — live in under 2 weeks.`,
    ctaHref: '/request',
    ctaLabel: 'Build My Phone Agent',
  };
}

export default function AIPhoneAgentPlanner() {
  return (
    <GenericAITool
      icon={<Phone size={14} color="#F97316" />}
      badge="AI-Powered · Voice Agents"
      title="AI Phone Agent"
      titleHighlight="Planner"
      description="Design your custom AI phone agent — conversation flow, training plan, integrations, and expected results — in 3 minutes."
      steps={[
        {
          title: 'Your Business',
          subtitle: 'Tell us about your business and call volume.',
          fields: [
            { key: 'businessName', label: 'Business Name', type: 'text', placeholder: 'e.g. Apex Roofing & Solar' },
            { key: 'industry', label: 'Industry', type: 'select', options: INDUSTRIES },
            { key: 'callVolume', label: 'Current Call Volume', type: 'chips', options: CALL_VOLUMES },
          ],
        },
        {
          title: 'Agent Purpose',
          subtitle: 'What should your AI phone agent primarily do?',
          fields: [
            { key: 'useCase', label: 'Primary Use Case', type: 'chips', options: USE_CASES },
            { key: 'missedCalls', label: 'How many calls do you miss per week?', type: 'select', options: ['0–5', '5–15', '15–30', '30–50', '50+'] },
            { key: 'agentName', label: 'What should your AI agent be named?', type: 'text', placeholder: 'e.g. Alex, Jordan, Sam (keep it human-sounding)' },
          ],
        },
      ]}
      generateResult={generatePlan}
    />
  );
}
