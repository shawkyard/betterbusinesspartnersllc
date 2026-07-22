/**
 * ICP Scanner Router — Dual-Output AI Agent
 * Scans a business URL and returns TWO things:
 * 1. Missed Audiences (ICP analysis)
 * 2. AI Agent Ideas personalized to the business + its audiences
 * PLUS: Brand data (colors, fonts, logo) extracted from the website
 */
import { z } from "zod";
import { publicProcedure, router } from "../_core/trpc";
import { invokeLLM } from "../_core/llm";
import { notifyOwner } from "../_core/notification";

interface BrandData {
  primaryColor: string;
  accentColor: string;
  backgroundColor: string;
  textColor: string;
  fontFamily: string;
  logoUrl: string;
  tagline: string;
}

// Extract brand colors, fonts, and logo from raw HTML
function extractBrandData(html: string, baseUrl: string): BrandData {
  const defaults: BrandData = {
    primaryColor: "#1a1a2e",
    accentColor: "#F97316",
    backgroundColor: "#ffffff",
    textColor: "#111111",
    fontFamily: "Inter, sans-serif",
    logoUrl: "",
    tagline: "",
  };

  try {
    // 1. Extract meta theme-color
    const themeColorMatch = html.match(/<meta[^>]+name=["']theme-color["'][^>]+content=["']([^"']+)["']/i)
      || html.match(/<meta[^>]+content=["']([^"']+)["'][^>]+name=["']theme-color["']/i);
    if (themeColorMatch?.[1]) defaults.primaryColor = themeColorMatch[1];

    // 2. Extract CSS variables for colors (--primary, --color-primary, --brand, --accent)
    const cssVarMatches = html.match(/--(?:primary|brand|main|color-primary|accent)[^:]*:\s*(#[0-9a-fA-F]{3,8}|rgb[^;]+)/gi) || [];
    const hexColors: string[] = [];
    for (const match of cssVarMatches) {
      const hex = match.match(/#[0-9a-fA-F]{3,8}/);
      if (hex) hexColors.push(hex[0]);
    }
    if (hexColors.length > 0) defaults.primaryColor = hexColors[0];
    if (hexColors.length > 1) defaults.accentColor = hexColors[1];

    // 3. Extract background color from body or :root
    const bgMatch = html.match(/body\s*\{[^}]*background(?:-color)?\s*:\s*(#[0-9a-fA-F]{3,8})/i)
      || html.match(/:root\s*\{[^}]*--background[^:]*:\s*(#[0-9a-fA-F]{3,8})/i);
    if (bgMatch?.[1]) defaults.backgroundColor = bgMatch[1];

    // 4. Extract Google Fonts family name
    const gFontMatch = html.match(/fonts\.googleapis\.com\/css[^"']*family=([^&"':+|]+)/i);
    if (gFontMatch?.[1]) {
      const familyRaw = decodeURIComponent(gFontMatch[1]).replace(/\+/g, " ").split(":")[0].trim();
      if (familyRaw) defaults.fontFamily = `'${familyRaw}', sans-serif`;
    }

    // 5. Extract logo URL — look for <img> with logo in src, alt, class, or id
    const logoMatch = html.match(/<img[^>]+(?:src=["']([^"']*logo[^"']*?)["']|(?:class|id|alt)=["'][^"']*logo[^"']*["'][^>]*src=["']([^"']+)["'])/i);
    if (logoMatch) {
      const rawLogo = logoMatch[1] || logoMatch[2] || "";
      if (rawLogo) {
        if (rawLogo.startsWith("http")) {
          defaults.logoUrl = rawLogo;
        } else if (rawLogo.startsWith("/")) {
          const urlObj = new URL(baseUrl);
          defaults.logoUrl = `${urlObj.origin}${rawLogo}`;
        }
      }
    }

    // 6. Extract tagline from meta description or og:description
    const descMatch = html.match(/<meta[^>]+name=["']description["'][^>]+content=["']([^"']{10,160})["']/i)
      || html.match(/<meta[^>]+property=["']og:description["'][^>]+content=["']([^"']{10,160})["']/i);
    if (descMatch?.[1]) defaults.tagline = descMatch[1].slice(0, 120);

    // 7. Determine if site is dark or light themed
    const darkIndicators = (html.match(/#(?:0{6}|1[0-9a-f]{5}|2[0-9a-f]{5}|0[0-9a-f]{5})/gi) || []).length;
    const lightIndicators = (html.match(/#(?:f{6}|e[0-9a-f]{5}|f[0-9a-f]{5})/gi) || []).length;
    if (darkIndicators > lightIndicators * 2) {
      defaults.backgroundColor = "#0d0d1a";
      defaults.textColor = "#ffffff";
    }

  } catch {
    // Return defaults on any error
  }

  return defaults;
}

// Fetch page content + raw HTML from a URL
async function fetchPageData(url: string): Promise<{ text: string; html: string }> {
  try {
    const normalizedUrl = url.startsWith("http") ? url : `https://${url}`;
    const res = await fetch(normalizedUrl, {
      headers: {
        "User-Agent":
          "Mozilla/5.0 (compatible; BBP-ICPScanner/1.0; +https://betterbusinesspartnersllc.com)",
      },
      signal: AbortSignal.timeout(10000),
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const html = await res.text();
    // Strip HTML tags and get readable text (max 4000 chars)
    const text = html
      .replace(/<script[^>]*>[\s\S]*?<\/script>/gi, " ")
      .replace(/<style[^>]*>[\s\S]*?<\/style>/gi, " ")
      .replace(/<[^>]+>/g, " ")
      .replace(/\s+/g, " ")
      .trim()
      .slice(0, 4000);
    return { text, html };
  } catch {
    return { text: "", html: "" };
  }
}

// Build a polished executive report summary for email delivery
function buildReportSummary(args: {
  url: string;
  email?: string;
  result: any;
  brandData: BrandData;
}) {
  const { url, email, result } = args;
  const score = result.overallScore ?? 0;
  const businessName = result.businessName || url;
  const businessType = result.businessType || "";
  const breakdown = result.scoreBreakdown || {};
  const currentAudiences = result.currentAudiences || [];
  const missedAudiences = result.missedAudiences || [];
  const landingPages = result.landingPageRecommendations || [];
  const agentIdeas = result.agentIdeas || [];
  const quickWins = result.quickWins || [];

  const ownerEmail = [
    `━━━━━━ EXECUTIVE AUDIT REPORT ━━━━━━`,
    ``,
    `Business:    ${businessName}`,
    `Type:        ${businessType}`,
    `URL:         ${url}`,
    `Prospect:    ${email || "(not provided)"}`,
    ``,
    `OVERALL SCORE: ${score}/100`,
    `  • Audience Coverage:     ${breakdown.audienceCoverage ?? "—"}/100`,
    `  • Messaging Clarity:     ${breakdown.messagingClarity ?? "—"}/100`,
    `  • Conversion Readiness:  ${breakdown.conversionReadiness ?? "—"}/100`,
    ``,
    `━━ CURRENT AUDIENCES (${currentAudiences.length}) ━━`,
    ...currentAudiences.map((a: any, i: number) => `  ${i + 1}. ${a.name} — ${a.description}`),
    ``,
    `━━ MISSED AUDIENCES (${missedAudiences.length}) ━━`,
    ...missedAudiences.map((a: any, i: number) =>
      `  ${i + 1}. [${(a.urgency || "").toUpperCase()}] ${a.name}\n     ${a.description}\n     Opportunity: ${a.opportunity}\n     Market: ${a.estimatedMarketSize}`
    ),
    ``,
    `━━ SAMPLE AUDIENCE PAGES (${landingPages.length}) ━━`,
    ...landingPages.map((p: any, i: number) =>
      `  ${i + 1}. For: ${p.audienceName}\n     Headline: ${p.headline}\n     Sub: ${p.subheadline}\n     CTA: ${p.cta}`
    ),
    ``,
    `━━ AI AGENT IDEAS (${agentIdeas.length}) ━━`,
    ...agentIdeas.map((a: any, i: number) =>
      `  ${i + 1}. [${(a.priority || "").toUpperCase()}] ${a.name} (${a.type})\n     ${a.description}\n     ROI: ${a.estimatedROI}`
    ),
    ``,
    `━━ QUICK WINS ━━`,
    ...quickWins.map((w: string, i: number) => `  ${i + 1}. ${w}`),
    ``,
    `━━━━━━ ACTION REQUIRED ━━━━━━`,
    `Within 24h send to ${email}:`,
    `  1. Branded PDF audit`,
    `  2. 1–2 sample audience page mockups`,
    `  3. Custom proposal for top 3 missed audiences`,
  ].join("\n");

  const top3Missed = missedAudiences.slice(0, 3).map((a: any, i: number) =>
    `  ${i + 1}. ${a.name} — ${a.description}`
  ).join("\n");

  const prospectEmail = [
    `Hi! — Thanks for requesting a free executive audience-page audit from Better Business Partners.`,
    ``,
    `Here's a sneak peek of what we found for ${businessName}:`,
    ``,
    `   Audience-Page Conversion Score: ${score}/100`,
    ``,
    `Your top 3 missed audience opportunities:`,
    top3Missed || `  (none flagged — your audience coverage is strong)`,
    ``,
    `Within the next 24 hours, Alma will personally review your site and send you:`,
    `  • Your full branded PDF audit`,
    `  • 1–2 sample audience-page mockups built specifically for your business`,
    `  • AI agent specs + implementation roadmap`,
    `  • A custom proposal with pricing for your top 3 missed audiences`,
    ``,
    `Want it expedited? Text Alma directly: 801-624-8688`,
    ``,
    `— The BBP Team`,
    `betterbusinesspartnersllc.com`,
  ].join("\n");

  return { ownerEmail, prospectEmail };
}

export const icpScannerRouter = router({
  scan: publicProcedure
    .input(
      z.object({
        url: z.string().min(3),
        email: z.string().email().optional(),
        businessName: z.string().optional(),
      })
    )
    .mutation(async ({ input }) => {
      const normalizedUrl = input.url.startsWith("http")
        ? input.url
        : `https://${input.url}`;

      const { text: pageContent, html: pageHtml } = await fetchPageData(normalizedUrl);

      // Extract brand data from the raw HTML
      const brandData = extractBrandData(pageHtml, normalizedUrl);

      const prompt = `You are an expert business growth strategist, ICP analyst, and AI automation consultant.

Analyze this business website and provide a DUAL report:
1. Audience discovery (missed markets)
2. AI agent recommendations tailored to this specific business

Website URL: ${normalizedUrl}
${input.businessName ? `Business Name: ${input.businessName}` : ""}

Website content (extracted text):
${pageContent || "Could not extract content — analyze based on URL domain name and any context available."}

Return a JSON object with EXACTLY this structure:
{
  "businessName": "string — the business name you identified",
  "businessType": "string — what type of business this is (1 sentence)",
  "currentAudiences": [
    {
      "name": "string — audience name",
      "description": "string — who they are (1 sentence)",
      "howServed": "string — how the business currently serves them"
    }
  ],
  "missedAudiences": [
    {
      "name": "string — missed audience name",
      "description": "string — who they are and why they'd buy",
      "opportunity": "string — the specific business opportunity",
      "urgency": "high|medium|low",
      "estimatedMarketSize": "string — rough market size description"
    }
  ],
  "landingPageRecommendations": [
    {
      "audienceName": "string",
      "headline": "string — compelling headline for this audience",
      "subheadline": "string — supporting line",
      "painPoint": "string — their #1 pain point",
      "valueProposition": "string — what you offer them specifically",
      "cta": "string — call to action text"
    }
  ],
  "agentIdeas": [
    {
      "name": "string — agent name (e.g. 'After-Hours Booking Agent', 'Lead Qualifier Bot')",
      "type": "string — agent type: chatbot|phone|email|sms|workflow|lead-gen|booking|follow-up|review|social",
      "description": "string — what this agent does for this specific business (2 sentences, be specific to their industry/audience)",
      "audienceServed": "string — which audience(s) this agent targets",
      "estimatedROI": "string — specific ROI claim (e.g. '40% more leads from after-hours traffic', '$3,200/mo in recovered missed calls')",
      "difficulty": "quick-win|medium|advanced",
      "priority": "high|medium|low"
    }
  ],
  "quickWins": ["string", "string", "string"],
  "overallScore": number between 1-100,
  "scoreBreakdown": {
    "audienceCoverage": number,
    "messagingClarity": number,
    "conversionReadiness": number
  }
}

Rules:
- currentAudiences: 2-4 audiences they are ALREADY targeting
- missedAudiences: 6-12 audiences they are MISSING (be specific and creative — think like GPS 365 which was only targeting fleet trucks but missed 18 other markets)
- landingPageRecommendations: top 3 missed audiences with full landing page brief
- agentIdeas: 6-10 AI agents specifically designed for THIS business and its audiences. Think creatively:
  * After-hours phone agents for service businesses
  * Lead qualification chatbots for high-ticket services
  * Appointment booking agents for consultants/medical/legal
  * Review request agents for local businesses
  * Follow-up SMS agents for contractors/real estate
  * Social media content agents for restaurants/retail
  * Invoice/payment reminder agents for B2B
  * Onboarding agents for SaaS/professional services
  * Reactivation agents for businesses with past clients
  * Referral request agents for any service business
  Match agents to the SPECIFIC audiences and pain points you found
- Be specific, actionable, and business-focused
- Make the missed audiences AND agent ideas genuinely surprising and valuable`;

      const response = await invokeLLM({
        messages: [
          {
            role: "system",
            content:
              "You are an expert ICP analyst and AI automation strategist. Always return valid JSON only, no markdown, no explanation.",
          },
          { role: "user", content: prompt },
        ],
        response_format: {
          type: "json_schema",
          json_schema: {
            name: "icp_scan_result",
            strict: true,
            schema: {
              type: "object",
              properties: {
                businessName: { type: "string" },
                businessType: { type: "string" },
                currentAudiences: {
                  type: "array",
                  items: {
                    type: "object",
                    properties: {
                      name: { type: "string" },
                      description: { type: "string" },
                      howServed: { type: "string" },
                    },
                    required: ["name", "description", "howServed"],
                    additionalProperties: false,
                  },
                },
                missedAudiences: {
                  type: "array",
                  items: {
                    type: "object",
                    properties: {
                      name: { type: "string" },
                      description: { type: "string" },
                      opportunity: { type: "string" },
                      urgency: { type: "string" },
                      estimatedMarketSize: { type: "string" },
                    },
                    required: [
                      "name",
                      "description",
                      "opportunity",
                      "urgency",
                      "estimatedMarketSize",
                    ],
                    additionalProperties: false,
                  },
                },
                landingPageRecommendations: {
                  type: "array",
                  items: {
                    type: "object",
                    properties: {
                      audienceName: { type: "string" },
                      headline: { type: "string" },
                      subheadline: { type: "string" },
                      painPoint: { type: "string" },
                      valueProposition: { type: "string" },
                      cta: { type: "string" },
                    },
                    required: [
                      "audienceName",
                      "headline",
                      "subheadline",
                      "painPoint",
                      "valueProposition",
                      "cta",
                    ],
                    additionalProperties: false,
                  },
                },
                agentIdeas: {
                  type: "array",
                  items: {
                    type: "object",
                    properties: {
                      name: { type: "string" },
                      type: { type: "string" },
                      description: { type: "string" },
                      audienceServed: { type: "string" },
                      estimatedROI: { type: "string" },
                      difficulty: { type: "string" },
                      priority: { type: "string" },
                    },
                    required: [
                      "name",
                      "type",
                      "description",
                      "audienceServed",
                      "estimatedROI",
                      "difficulty",
                      "priority",
                    ],
                    additionalProperties: false,
                  },
                },
                quickWins: { type: "array", items: { type: "string" } },
                overallScore: { type: "number" },
                scoreBreakdown: {
                  type: "object",
                  properties: {
                    audienceCoverage: { type: "number" },
                    messagingClarity: { type: "number" },
                    conversionReadiness: { type: "number" },
                  },
                  required: [
                    "audienceCoverage",
                    "messagingClarity",
                    "conversionReadiness",
                  ],
                  additionalProperties: false,
                },
              },
              required: [
                "businessName",
                "businessType",
                "currentAudiences",
                "missedAudiences",
                "landingPageRecommendations",
                "agentIdeas",
                "quickWins",
                "overallScore",
                "scoreBreakdown",
              ],
              additionalProperties: false,
            },
          },
        },
      });

      const raw = response?.choices?.[0]?.message?.content as string | undefined;
      if (!raw) throw new Error("No response from AI");

      let result;
      try {
        result = JSON.parse(raw);
      } catch {
        throw new Error("Failed to parse AI response");
      }

      // Build executive report email body (used for Alma's notification AND prospect confirmation)
      const reportSummary = buildReportSummary({
        url: normalizedUrl,
        email: input.email,
        result,
        brandData,
      });

      // Notify owner (Alma + Alma) with full executive report
      if (input.email) {
        await notifyOwner({
          title: `🟠 New Free Audit — ${result.businessName || input.url} (Score: ${result.overallScore}/100)`,
          content: reportSummary.ownerEmail,
        }).catch(() => {});
        // Send prospect confirmation via separate notification path so it lands in the same channel.
        // Owner forwards / system sends auto-reply. Title prefixed so owner can identify it.
        await notifyOwner({
          title: `[→ PROSPECT COPY] Audit confirmation for ${input.email}`,
          content: reportSummary.prospectEmail,
        }).catch(() => {});
      }

      return {
        url: normalizedUrl,
        email: input.email,
        brandData,
        ...result,
      };
    }),
});
