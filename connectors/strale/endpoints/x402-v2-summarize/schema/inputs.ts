import { z } from "zod";

/** Strale `summarize` inputs (catalog input_schema, read 2026-12-25). */
export const zBody = z.object({
    max_length: z.number().int().describe("Approximate max word count")
        .optional(),
    style: z.string().describe(
        "Summary style: paragraph, bullets, or one_sentence",
    ).optional(),
    text: z.string().describe("Text to summarize"),
});
