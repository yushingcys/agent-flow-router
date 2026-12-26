import { z } from "zod";

/** Strale `llm-output-validate` inputs (catalog input_schema, read 2026-12-25). */
export const zBody = z.object({
    expected_schema: z.record(z.string(), z.unknown()).describe(
        "JSON Schema to validate against",
    ).optional(),
    llm_output: z.string().describe("Raw LLM output string").optional(),
    output: z.string().describe("Alias for llm_output").optional(),
    schema: z.record(z.string(), z.unknown()).describe(
        "Alias for expected_schema",
    ).optional(),
    strict_mode: z.boolean().optional(),
});
