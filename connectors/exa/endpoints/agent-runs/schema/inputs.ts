import { z } from "zod";

/**
 * Exa `POST /agent/runs` request body — faithful vendor mirror
 * (exa.ai/docs/reference/agent-api/create-a-run).
 */
export const zExaAgentRunBody = z.object({
    query: z.string().min(1).describe(
        "Natural-language research, list-building, or enrichment task for the Exa research agent.",
    ),
    effort: z.enum([
        "minimal",
        "low",
        "medium",
        "high",
        "xhigh",
        "auto",
        "ultra",
    ]).describe(
        "Research depth and pricing tier. Fixed-effort tiers: 'minimal' ($0.012), " +
            "'low' ($0.025), 'medium' ($0.10), 'high' ($0.50), 'xhigh' ($1.00). " +
            "Metered tiers: 'auto' (default, scales up to budget.maxCostDollars or $5) " +
            "and 'ultra' (deepest research, up to budget.maxCostDollars or $20).",
    ).optional(),
    systemPrompt: z.string().describe(
        "Instructions steering source preferences, style, deduplication, or fallback rules.",
    ).optional(),
    outputSchema: z.record(z.string(), z.any()).describe(
        "JSON Schema for validated structured output returned in output.structured " +
            "(field-level citations populate output.grounding automatically).",
    ).optional(),
    budget: z.object({
        maxCostDollars: z.number().positive().max(100).describe(
            "Hard USD cost ceiling for metered (auto/ultra) or contact-enriched runs.",
        ).optional(),
        maxDurationSeconds: z.number().int().min(30).max(10800).describe(
            "Hard runtime ceiling in seconds.",
        ).optional(),
    }).describe("Cost and duration ceilings for the agent run.").optional(),
    input: z.object({
        data: z.array(z.record(z.string(), z.any())).describe(
            "Existing rows or entities for the agent to enrich.",
        ).optional(),
        exclusion: z.array(z.any()).describe(
            "Entities or records the agent must exclude from results.",
        ).optional(),
    }).describe("Seed rows to enrich or exclusion list.").optional(),
    previousRunId: z.string().min(1).describe(
        "Completed agent run ID to continue from.",
    ).optional(),
});
