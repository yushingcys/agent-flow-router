import { z } from "zod";

/** Strale `eu-regulation-search` inputs (catalog input_schema, read 2026-12-25). */
export const zBody = z.object({
    query: z.string().describe(
        'Search topic or keywords (e.g. "artificial intelligence", "data protection")',
    ),
    type: z.string().describe(
        "Optional filter - regulation, directive, or decision",
    ).optional(),
    year: z.string().describe('Optional 4-digit year of adoption (e.g. "2024")')
        .optional(),
});
