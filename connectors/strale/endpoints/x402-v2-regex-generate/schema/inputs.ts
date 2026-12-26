import { z } from "zod";

/** Strale `regex-generate` inputs (catalog input_schema, read 2026-12-25). */
export const zBody = z.object({
    description: z.string().describe("What to match in natural language"),
    test_strings: z.array(z.unknown()).describe(
        "Optional strings to test against",
    ).optional(),
});
