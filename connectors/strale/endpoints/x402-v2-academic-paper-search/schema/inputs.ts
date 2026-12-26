import { z } from "zod";

/** Strale `academic-paper-search` inputs (catalog input_schema, read 2026-12-25). */
export const zBody = z.object({
    limit: z.number().int().describe("Results to return, 1-25. Default: 10")
        .optional(),
    open_access_only: z.boolean().describe(
        "Only return works with a free full-text copy",
    ).optional(),
    query: z.string().describe(
        "Free-text search (title, abstract, full text). At least 2 characters.",
    ),
    sort: z.string().describe(
        "relevance (default), cited (most cited first) or date (newest first)",
    ).optional(),
    year_from: z.number().int().describe(
        "Earliest publication year (inclusive)",
    ).optional(),
    year_to: z.number().int().describe("Latest publication year (inclusive)")
        .optional(),
});
