import { z } from "zod";

/** `POST /company/search` request body (`x-api-version: 2025-11-01`). */
export const zCompanySearchBody = z.strictObject({
    search: z.strictObject({
        query: z.string().min(1).describe(
            "Natural-language semantic search query, e.g. 'AI developer tools startups in San Francisco'.",
        ),
    }).optional().describe(
        "Semantic search specification. Provide at least one of `search` or `filters`.",
    ),
    filters: z.record(z.string(), z.unknown()).optional().describe(
        "Structured Crustdata v2 filter object. Provide at least one of `search` or `filters`.",
    ),
    limit: z.number().int().min(1).max(1000).optional().describe(
        "Maximum companies to return per page (1-1000, default 10). Base cost is 0.03 credits per result.",
    ),
    cursor: z.string().min(1).optional().describe(
        "Pagination cursor returned by a previous search response.",
    ),
    fields: z.array(z.string().min(1)).optional().describe(
        "Optional list of additional field groups to return.",
    ),
    sorts: z.array(
        z.strictObject({
            column: z.string().min(1).describe("Column name to sort by."),
            order: z.enum(["asc", "desc"]).describe("Sort direction."),
        }),
    ).optional().describe("Optional sort orderings for matching companies."),
});
