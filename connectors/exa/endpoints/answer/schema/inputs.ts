import { z } from "zod";

/**
 * Exa POST /answer request body — faithful vendor mirror
 * (exa.ai/docs/reference/answer). `stream` is intentionally omitted (SSE
 * streaming is not exposed over JSON REST) and stripped defensively in
 * `input.toRequest`.
 */
export const zExaAnswerBody = z.object({
    query: z.string().min(1).describe(
        "Natural-language question to answer using live Exa web search.",
    ),
    text: z.boolean().describe(
        "Include the full extracted page text of each cited source in citations.",
    ).optional(),
    systemPrompt: z.string().describe(
        "Custom instructions steering synthesis tone, source preferences, or fallback handling.",
    ).optional(),
    outputSchema: z.record(z.string(), z.any()).describe(
        "JSON Schema for structured output. When provided, answer is returned as a JSON object matching this schema.",
    ).optional(),
});
