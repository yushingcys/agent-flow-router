import { z } from "zod";

/** Strale `llm-cost-calculate` inputs (catalog input_schema, read 2026-12-25). */
export const zBody = z.object({
    completion_text: z.string().optional(),
    completion_tokens: z.number().int().optional(),
    model: z.string(),
    prompt_text: z.string().optional(),
    prompt_tokens: z.number().int().optional(),
});
