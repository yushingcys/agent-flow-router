import { z } from "zod";

/** Strale `hacker-news-search` inputs (catalog input_schema, read 2026-12-25). */
export const zBody = z.object({
    limit: z.number().int().describe("Results to return, 1-30. Default: 10")
        .optional(),
    query: z.string().describe("Search terms. At least 2 characters."),
    since_days: z.number().int().describe(
        "Only items created within the last N days",
    ).optional(),
    sort: z.string().describe("relevance (default) or date").optional(),
    type: z.string().describe("story (default), comment, or all").optional(),
});
