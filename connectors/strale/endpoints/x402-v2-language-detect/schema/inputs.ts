import { z } from "zod";

/** Strale `language-detect` inputs (catalog input_schema, read 2026-12-25). */
export const zBody = z.object({
    min_length: z.number().int().describe(
        "Minimum text length for reliable detection (default 10)",
    ).optional(),
    text: z.string().describe("Text to detect language of"),
});
