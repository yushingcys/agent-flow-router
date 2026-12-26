import { z } from "zod";

/** Strale `prompt-optimize` inputs (catalog input_schema, read 2026-12-25). */
export const zBody = z.object({
    bad_examples: z.array(z.unknown()).optional(),
    current_prompt: z.string(),
    good_examples: z.array(z.unknown()).optional(),
    task_description: z.string().optional(),
});
