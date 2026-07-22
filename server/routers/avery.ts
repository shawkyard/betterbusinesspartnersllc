/**
 * Avery AI — tRPC Router
 * Wires the Avery AI command center to real LLM calls via invokeLLM.
 * Supports single-model run, multi-model comparison, and Avery Consensus synthesis.
 */

import { z } from "zod";
import { protectedProcedure, publicProcedure, router } from "../_core/trpc";
import { invokeLLM } from "../_core/llm";

// ─── Lever → System Prompt Translator ────────────────────────────────────────

function buildSystemPrompt(
  levers: Record<string, number>,
  outputMode: string,
  providers: string[],
  deepSearch: boolean
): string {
  const get = (key: string, fallback = 3) => levers[key] ?? fallback;

  // Detail level
  const detailMap: Record<number, string> = {
    1: "Keep the response very simple — one or two sentences maximum.",
    2: "Keep the response brief and easy to understand.",
    3: "Provide a useful level of detail — clear, complete, and practical.",
    4: "Provide thorough, well-structured detail with examples and evidence.",
    5: "Provide expert-level depth with comprehensive analysis, sub-points, and nuance.",
  };
  const detail = detailMap[Math.round(get("detail"))] ?? detailMap[3];

  // Creativity
  const creativity = get("creativity") >= 4
    ? "Be highly creative, original, and imaginative in your approach."
    : get("creativity") <= 2
    ? "Be practical, direct, and conventional — avoid creative flourishes."
    : "Balance creativity with practicality.";

  // Accuracy
  const accuracy = get("accuracy") >= 4
    ? "Prioritize accuracy above all else. Flag any uncertainty explicitly."
    : get("accuracy") <= 2
    ? "Provide a fast, useful draft — accuracy is secondary to speed."
    : "Aim for accuracy while keeping the response useful and readable.";

  // Length
  const length = get("length") >= 4
    ? "Write a long-form, comprehensive response."
    : get("length") <= 2
    ? "Keep the response short and concise."
    : "Write a medium-length response — thorough but not exhaustive.";

  // Simplicity / Readability
  const simplicity = get("simplicity") >= 4
    ? "Rewrite all technical or complex language into plain English that a non-technical person can easily understand."
    : get("simplicity") <= 2
    ? "You may use technical, expert-level language appropriate for a specialist audience."
    : "Use clear, professional language accessible to a business owner.";

  // Conversion focus
  const conversion = get("conversion") >= 4
    ? "Optimize the response for persuasion and conversion — use compelling language, strong calls to action, and buyer psychology."
    : get("conversion") <= 2
    ? "Keep the response purely informational — no sales language."
    : "";

  // Technical depth
  const technical = get("technical") >= 4
    ? "Include technical specifications, implementation details, and API-level or code-level depth where relevant."
    : get("technical") <= 2
    ? "Avoid technical jargon — keep explanations high-level and conceptual."
    : "";

  // Source checking
  const sources = get("source") >= 4
    ? "Back all major claims with specific sources, statistics, or named examples. Clearly indicate when something is your inference vs. established fact."
    : get("source") >= 3
    ? "Where possible, reference real-world examples or well-known sources to support key points."
    : "";

  // Disagreement detection
  const disagree = get("disagree") >= 4
    ? "Actively identify and surface areas where experts or perspectives disagree. Present multiple viewpoints fairly."
    : "";

  // Business strategy
  const strategy = get("strategy") >= 4
    ? "Apply full business strategy thinking: include go-to-market considerations, competitive positioning, revenue implications, and implementation roadmap."
    : get("strategy") >= 3
    ? "Include practical business implications and actionable next steps."
    : "";

  // Visual richness
  const visual = get("visual") >= 4
    ? "Structure the output with rich visual hierarchy: use headers, subheaders, bullet points, tables, and callout boxes where appropriate."
    : get("visual") >= 3
    ? "Use clear formatting with headers and bullet points to improve readability."
    : "";

  // Final synthesis
  const synthesis = get("synthesis") >= 4
    ? "Synthesize all perspectives and information into one cohesive, authoritative final answer."
    : "";

  // Deep search instruction
  const deepSearchInstruction = deepSearch
    ? "This is a DEEP RESEARCH request. Provide an exhaustive, multi-angle analysis. Cover background context, current state, key considerations, risks, opportunities, and a clear recommendation or conclusion."
    : "";

  // Output mode formatting
  const outputInstructions: Record<string, string> = {
    "Answer": "Provide a direct, clear answer.",
    "Deep research report": "Structure your response as a professional research report with: Executive Summary, Background, Key Findings, Analysis, Risks & Opportunities, and Recommendations.",
    "Email": "Write a professional email with Subject line, greeting, body paragraphs, and a clear call to action. Sign off as Avery AI.",
    "Sales page": "Write a high-converting sales page with: headline, subheadline, problem statement, solution, benefits, social proof placeholder, pricing, and CTA.",
    "Landing page": "Write landing page copy with: hero headline, subheadline, 3 key benefits, how it works section, and CTA.",
    "Business plan": "Write a structured business plan with: Executive Summary, Market Opportunity, Product/Service, Go-to-Market Strategy, Financial Overview, and Next Steps.",
    "Diagram": "Describe a clear diagram in structured text format. Use indentation and arrows (→) to show relationships, flows, and hierarchies. Label every node clearly.",
    "Infographic": "Structure the content as an infographic outline: title, key statistics (with numbers), 3-5 visual sections with headers and bullet points, and a conclusion callout.",
    "Video script": "Write a video script with: Hook (0-5s), Problem (5-15s), Solution (15-45s), Proof (45-60s), CTA (60-75s). Include [VISUAL] and [VOICEOVER] markers.",
    "Technical record": "Write a technical specification document with: Overview, Requirements, Architecture/Design, Implementation Notes, Edge Cases, and Testing Criteria.",
    "ROI calculator logic": "Define the ROI calculator structure: Input fields (with data types and ranges), Formulas (written out clearly), Output metrics, and Assumptions.",
    "Slide outline": "Create a slide-by-slide outline: Slide number, Title, 3-5 bullet points per slide, and a note on the visual for each slide.",
    "Website improvement report": "Write a website improvement report with: Current State Assessment, Missed Audience Opportunities, Weak CTAs Found, Recommended Revenue Pages, and Priority Action List.",
  };

  const outputInstruction = outputInstructions[outputMode] ?? `Format your response as: ${outputMode}.`;

  const lines = [
    "You are Avery AI — a premium business intelligence assistant built for Better Business Partners LLC.",
    "You help business owners, marketers, and growth teams get better results from AI.",
    "",
    `OUTPUT FORMAT: ${outputInstruction}`,
    "",
    detail,
    creativity,
    accuracy,
    length,
    simplicity,
    conversion,
    technical,
    sources,
    disagree,
    strategy,
    visual,
    synthesis,
    deepSearchInstruction,
    "",
    "Respond directly. Do not start with 'Certainly!' or 'Sure!' or similar filler phrases.",
    "Do not explain what you are about to do — just do it.",
  ].filter(Boolean);

  return lines.join("\n");
}

// ─── Provider Label Map ───────────────────────────────────────────────────────
const PROVIDER_LABELS: Record<string, string> = {
  chatgpt: "ChatGPT (OpenAI GPT-4o)",
  claude: "Claude (Anthropic 3.5)",
  gemini: "Gemini (Google 1.5)",
  grok: "Grok (xAI Grok 2)",
};

// Provider-specific persona instructions (same underlying LLM, different persona framing)
const PROVIDER_PERSONAS: Record<string, string> = {
  chatgpt: "Respond in the style of ChatGPT by OpenAI: clear, helpful, well-structured, and thorough. Favor numbered lists and headers.",
  claude: "Respond in the style of Claude by Anthropic: thoughtful, nuanced, and precise. Favor prose with careful qualifications and balanced perspectives.",
  gemini: "Respond in the style of Gemini by Google: data-driven, technically accurate, and concise. Favor tables, comparisons, and factual grounding.",
  grok: "Respond in the style of Grok by xAI: direct, contrarian where warranted, and willing to challenge assumptions. Favor bold claims backed by logic.",
};

// ─── Router ───────────────────────────────────────────────────────────────────

export const averyRouter = router({
  /**
   * Single-model run: sends the prompt to the LLM with the full lever-based system prompt.
   * Used when only one provider is selected, or for the "Avery Answer" mode.
   */
  run: publicProcedure
    .input(
      z.object({
        prompt: z.string().min(1).max(8000),
        providers: z.array(z.string()).min(1),
        levers: z.record(z.string(), z.number()),
        outputMode: z.string(),
        deepSearch: z.boolean().default(false),
        promptAnswers: z.record(z.string(), z.union([z.string(), z.array(z.string())])).optional(),
      })
    )
    .mutation(async ({ input }) => {
      const systemPrompt = buildSystemPrompt(
        input.levers,
        input.outputMode,
        input.providers,
        input.deepSearch
      );

      // Enrich the user prompt with prompt builder answers if provided
      let userMessage = input.prompt;
      if (input.promptAnswers && Object.keys(input.promptAnswers).length > 0) {
        const answerLines = Object.entries(input.promptAnswers)
          .map(([k, v]) => `Q${k}: ${Array.isArray(v) ? v.join(", ") : v}`)
          .join("\n");
        userMessage = `${input.prompt}\n\nAdditional context from prompt builder:\n${answerLines}`;
      }

      const result = await invokeLLM({
        messages: [
          { role: "system", content: systemPrompt },
          { role: "user", content: userMessage },
        ],
      });

      const content = result.choices?.[0]?.message?.content ?? "No response received.";

      return {
        content: typeof content === "string" ? content : JSON.stringify(content),
        provider: "avery",
        label: "Avery AI",
        outputMode: input.outputMode,
        deepSearch: input.deepSearch,
      };
    }),

  /**
   * Multi-model run: runs the same prompt through multiple provider personas sequentially.
   * Returns an array of per-provider results for side-by-side display.
   */
  runMulti: publicProcedure
    .input(
      z.object({
        prompt: z.string().min(1).max(8000),
        providers: z.array(z.string()).min(1).max(4),
        levers: z.record(z.string(), z.number()),
        outputMode: z.string(),
        deepSearch: z.boolean().default(false),
        promptAnswers: z.record(z.string(), z.union([z.string(), z.array(z.string())])).optional(),
      })
    )
    .mutation(async ({ input }) => {
      const baseSystemPrompt = buildSystemPrompt(
        input.levers,
        input.outputMode,
        input.providers,
        input.deepSearch
      );

      let userMessage = input.prompt;
      if (input.promptAnswers && Object.keys(input.promptAnswers).length > 0) {
        const answerLines = Object.entries(input.promptAnswers)
          .map(([k, v]) => `Q${k}: ${Array.isArray(v) ? v.join(", ") : v}`)
          .join("\n");
        userMessage = `${input.prompt}\n\nAdditional context from prompt builder:\n${answerLines}`;
      }

      // Run all providers sequentially (to avoid rate limits)
      const results: Array<{ provider: string; label: string; content: string }> = [];

      for (const provider of input.providers) {
        const persona = PROVIDER_PERSONAS[provider] ?? "";
        const systemWithPersona = `${baseSystemPrompt}\n\n${persona}`;

        try {
          const result = await invokeLLM({
            messages: [
              { role: "system", content: systemWithPersona },
              { role: "user", content: userMessage },
            ],
          });

          const content = result.choices?.[0]?.message?.content ?? "No response received.";
          results.push({
            provider,
            label: PROVIDER_LABELS[provider] ?? provider,
            content: typeof content === "string" ? content : JSON.stringify(content),
          });
        } catch (err) {
          results.push({
            provider,
            label: PROVIDER_LABELS[provider] ?? provider,
            content: `Error: Could not get a response from ${PROVIDER_LABELS[provider] ?? provider}. Please try again.`,
          });
        }
      }

      return { results };
    }),

  /**
   * Avery Consensus: takes multiple model responses and synthesizes them into one
   * stronger final answer, highlighting agreements and disagreements.
   */
  synthesize: publicProcedure
    .input(
      z.object({
        originalPrompt: z.string(),
        modelResults: z.array(
          z.object({
            provider: z.string(),
            label: z.string(),
            content: z.string(),
          })
        ),
        levers: z.record(z.string(), z.number()),
        outputMode: z.string(),
      })
    )
    .mutation(async ({ input }) => {
      const modelSummaries = input.modelResults
        .map((r) => `=== ${r.label} ===\n${r.content}`)
        .join("\n\n");

      const synthesisPrompt = `You are Avery AI — a meta-intelligence layer that synthesizes responses from multiple AI models.

You have received the following question:
"${input.originalPrompt}"

And the following responses from different AI models:

${modelSummaries}

Your task:
1. AGREEMENTS: Identify the key points all or most models agree on.
2. DISAGREEMENTS: Identify where models differ, contradict each other, or take different angles.
3. GAPS: Identify what each model missed or underemphasized.
4. AVERY FINAL ANSWER: Synthesize all of the above into one stronger, more complete final answer that is better than any individual model's response.

Format your response with these four clear sections using bold headers.
Be direct and authoritative. The Avery Final Answer should be the definitive response.`;

      const result = await invokeLLM({
        messages: [
          {
            role: "system",
            content:
              "You are Avery AI — a premium meta-intelligence synthesis engine. You combine multiple AI responses into one stronger final answer.",
          },
          { role: "user", content: synthesisPrompt },
        ],
      });

      const content = result.choices?.[0]?.message?.content ?? "No synthesis available.";

      return {
        content: typeof content === "string" ? content : JSON.stringify(content),
        provider: "avery-consensus",
        label: "Avery Consensus",
      };
    }),

  /**
   * Model collaboration: feed one model's output into another for critique/refinement.
   */
  collaborate: publicProcedure
    .input(
      z.object({
        originalPrompt: z.string(),
        sourceProvider: z.string(),
        sourceContent: z.string(),
        targetProvider: z.string(),
        collaborationMode: z.enum(["critique", "refine", "expand", "challenge"]),
      })
    )
    .mutation(async ({ input }) => {
      const modeInstructions: Record<string, string> = {
        critique: `Critically evaluate the following response to the question "${input.originalPrompt}". Identify weaknesses, unsupported claims, missing perspectives, and logical gaps. Be direct and specific.`,
        refine: `Improve and refine the following response to the question "${input.originalPrompt}". Keep what works, fix what doesn't, and make it stronger overall.`,
        expand: `Expand on the following response to the question "${input.originalPrompt}". Add depth, examples, data points, and additional perspectives that are missing.`,
        challenge: `Challenge the following response to the question "${input.originalPrompt}". Play devil's advocate — argue the opposite position, find counterexamples, and stress-test the assumptions.`,
      };

      const targetPersona = PROVIDER_PERSONAS[input.targetProvider] ?? "";

      const result = await invokeLLM({
        messages: [
          {
            role: "system",
            content: `You are Avery AI acting as ${PROVIDER_LABELS[input.targetProvider] ?? input.targetProvider}. ${targetPersona}`,
          },
          {
            role: "user",
            content: `${modeInstructions[input.collaborationMode]}\n\nOriginal response from ${PROVIDER_LABELS[input.sourceProvider] ?? input.sourceProvider}:\n\n${input.sourceContent}`,
          },
        ],
      });

      const content = result.choices?.[0]?.message?.content ?? "No response received.";

      return {
        content: typeof content === "string" ? content : JSON.stringify(content),
        provider: input.targetProvider,
        label: `${PROVIDER_LABELS[input.targetProvider] ?? input.targetProvider} (${input.collaborationMode})`,
        collaborationMode: input.collaborationMode,
      };
    }),
});
