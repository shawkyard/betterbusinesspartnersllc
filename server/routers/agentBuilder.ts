/**
 * Agent Builder Router
 * Generates a personalized AI chatbot agent from ICP scan data,
 * stores it in the DB, and provides a hosted URL + embed code.
 * Also handles live chat with the generated agent.
 */
import { z } from "zod";
import { publicProcedure, router } from "../_core/trpc";
import { invokeLLM } from "../_core/llm";
import { notifyOwner } from "../_core/notification";
import { getDb } from "../db";
import { generatedAgents } from "../../drizzle/schema";
import { eq } from "drizzle-orm";

// Generate a URL-safe slug from business name + agent type + random suffix
function generateSlug(businessName: string, agentType: string): string {
  const base = `${businessName}-${agentType}`
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 60);
  const suffix = Math.random().toString(36).slice(2, 8);
  return `${base}-${suffix}`;
}

export const agentBuilderRouter = router({
  // ── Generate a new agent from scan data ──────────────────────────────────
  generate: publicProcedure
    .input(
      z.object({
        businessName: z.string(),
        businessType: z.string(),
        businessUrl: z.string().optional(),
        agentName: z.string(), // e.g. "After-Hours Booking Agent"
        agentType: z.string(), // e.g. "booking"
        agentDescription: z.string(), // from the scan result
        audienceServed: z.string(),
        email: z.string().email().optional(),
      })
    )
    .mutation(async ({ input }) => {
      // Generate the agent's personality, system prompt, and greeting via LLM
      const prompt = `You are an expert AI chatbot designer. Create a personalized AI chatbot agent for this business.

Business Name: ${input.businessName}
Business Type: ${input.businessType}
Business URL: ${input.businessUrl || "N/A"}
Agent Name: ${input.agentName}
Agent Type: ${input.agentType}
Agent Purpose: ${input.agentDescription}
Target Audience: ${input.audienceServed}

Create a complete chatbot agent configuration. Return JSON with EXACTLY this structure:
{
  "agentPersonality": "string — 2-3 sentence description of the agent's personality and communication style",
  "systemPrompt": "string — full system prompt for the AI (200-400 words). Include: who the agent is, what business it represents, its primary goal, how it handles common questions, when to collect contact info, and how to guide users toward booking/calling/buying. Be specific to this business type.",
  "greeting": "string — the first message the agent sends when someone opens the chat (1-2 sentences, warm and specific to the business)",
  "suggestedQuestions": ["string", "string", "string", "string"],
  "primaryColor": "string — a hex color that fits this business type (e.g. #2563EB for professional services, #16A34A for health/wellness, #DC2626 for urgent services like plumbing, #F97316 for energy/sales)"
}

Rules:
- The system prompt should make the agent sound like a real employee of ${input.businessName}
- The agent should be helpful, warm, and focused on converting visitors into leads/bookings
- Suggested questions should be the most common things a customer would ask this business
- The greeting should feel personal and specific, not generic
- Include specific instructions for collecting name, phone, and email when appropriate`;

      const response = await invokeLLM({
        messages: [
          {
            role: "system",
            content: "You are an expert AI chatbot designer. Always return valid JSON only, no markdown.",
          },
          { role: "user", content: prompt },
        ],
        response_format: {
          type: "json_schema",
          json_schema: {
            name: "agent_config",
            strict: true,
            schema: {
              type: "object",
              properties: {
                agentPersonality: { type: "string" },
                systemPrompt: { type: "string" },
                greeting: { type: "string" },
                suggestedQuestions: { type: "array", items: { type: "string" } },
                primaryColor: { type: "string" },
              },
              required: ["agentPersonality", "systemPrompt", "greeting", "suggestedQuestions", "primaryColor"],
              additionalProperties: false,
            },
          },
        },
      });

      const raw = response?.choices?.[0]?.message?.content as string | undefined;
      if (!raw) throw new Error("No response from AI");

      let agentConfig;
      try {
        agentConfig = JSON.parse(raw);
      } catch {
        throw new Error("Failed to parse AI response");
      }

      // Generate unique slug
      const agentSlug = generateSlug(input.businessName, input.agentType);

      // Save to database
      const db = await getDb();
      if (!db) throw new Error("Database not available");
      await db.insert(generatedAgents).values({
        agentSlug,
        businessName: input.businessName,
        businessUrl: input.businessUrl || null,
        businessType: input.businessType,
        agentName: input.agentName,
        agentType: input.agentType,
        systemPrompt: agentConfig.systemPrompt,
        greeting: agentConfig.greeting,
        suggestedQuestions: JSON.stringify(agentConfig.suggestedQuestions),
        primaryColor: agentConfig.primaryColor || "#F97316",
        email: input.email || null,
      });

      // Notify owner
      await notifyOwner({
        title: `🤖 New Agent Generated: ${input.agentName} for ${input.businessName}`,
        content: `Business: ${input.businessName}\nType: ${input.businessType}\nAgent: ${input.agentName}\nEmail: ${input.email || "not provided"}\nURL: ${input.businessUrl || "N/A"}\nSlug: ${agentSlug}`,
      }).catch(() => {});

      return {
        agentSlug,
        agentName: input.agentName,
        businessName: input.businessName,
        greeting: agentConfig.greeting,
        primaryColor: agentConfig.primaryColor,
        hostedUrl: `/agent/${agentSlug}`,
      };
    }),

  // ── Get agent config by slug (public) ────────────────────────────────────
  getAgent: publicProcedure
    .input(z.object({ agentSlug: z.string() }))
    .query(async ({ input }) => {
      const db = await getDb();
      if (!db) throw new Error("Database not available");
      const [agent] = await db
        .select()
        .from(generatedAgents)
        .where(eq(generatedAgents.agentSlug, input.agentSlug))
        .limit(1);

      if (!agent) throw new Error("Agent not found");

      return {
        agentSlug: agent.agentSlug,
        businessName: agent.businessName,
        businessUrl: agent.businessUrl,
        agentName: agent.agentName,
        agentType: agent.agentType,
        greeting: agent.greeting,
        suggestedQuestions: agent.suggestedQuestions
          ? JSON.parse(agent.suggestedQuestions)
          : [],
        primaryColor: agent.primaryColor || "#F97316",
        createdAt: agent.createdAt,
      };
    }),

  // ── Chat with the agent (public) ─────────────────────────────────────────
  chat: publicProcedure
    .input(
      z.object({
        agentSlug: z.string(),
        messages: z.array(
          z.object({
            role: z.enum(["user", "assistant"]),
            content: z.string(),
          })
        ),
      })
    )
    .mutation(async ({ input }) => {
      // Fetch the agent's system prompt
      const db = await getDb();
      if (!db) throw new Error("Database not available");
      const [agent] = await db
        .select()
        .from(generatedAgents)
        .where(eq(generatedAgents.agentSlug, input.agentSlug))
        .limit(1);

      if (!agent) throw new Error("Agent not found");

      const response = await invokeLLM({
        messages: [
          { role: "system", content: agent.systemPrompt },
          ...input.messages,
        ],
      });

      const reply = response?.choices?.[0]?.message?.content as string | undefined;
      if (!reply) throw new Error("No response from AI");

      return { reply };
    }),
});
