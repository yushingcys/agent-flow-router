import { z } from "zod";

/** Strale `pubmed-search` inputs (catalog input_schema, read 2026-12-25). */
export const zBody = z.object({
    limit: z.number().int().describe("Results to return, 1-20. Default: 10")
        .optional(),
    max_date: z.string().describe(
        "Latest publication date as YYYY, YYYY/MM or YYYY/MM/DD",
    ).optional(),
    min_date: z.string().describe(
        "Earliest publication date as YYYY, YYYY/MM or YYYY/MM/DD",
    ).optional(),
    query: z.string().describe(
        "Search terms; PubMed field tags such as crispr[Title] AND 2024[dp] are accepted",
    ),
    sort: z.string().describe("relevance (default) or date").optional(),
});
