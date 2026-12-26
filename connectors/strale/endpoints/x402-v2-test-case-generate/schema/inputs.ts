import { z } from "zod";

/** Strale `test-case-generate` inputs (catalog input_schema, read 2026-12-25). */
export const zBody = z.object({
    function_description: z.string(),
    include_edge_cases: z.boolean().optional(),
    language: z.string().optional(),
});
