import { z } from "zod";

/** `POST /web/search/live` request body (`x-api-version: 2025-11-01`). */
export const zWebSearchLiveBody = z.looseObject({
    query: z.string().min(1).describe(
        "Search terms or natural-language query for live web discovery.",
    ),
    sources: z.array(
        z.enum([
            "web",
            "news",
            "scholar-articles",
            "scholar-articles-enriched",
            "scholar-author",
            "ai",
            "AI",
            "social",
        ]),
    ).min(1).describe(
        "Source channels to search (e.g. `['web', 'news']`). Specify explicitly for predictable result schemas.",
    ).optional(),
    site: z.string().min(1).describe(
        "Restrict results to a domain, e.g. 'sec.gov' or 'techcrunch.com'.",
    ).optional(),
    location: z.string().regex(/^[A-Za-z]{2}$/).describe(
        "Two-letter ISO 3166-1 alpha-2 country code for geo-targeted search, e.g. 'US'.",
    ).optional(),
    start_date: z.number().int().nonnegative().describe(
        "Earliest publication Unix timestamp (in seconds).",
    ).optional(),
    end_date: z.number().int().nonnegative().describe(
        "Latest publication Unix timestamp (in seconds).",
    ).optional(),
    limit: z.number().int().min(1).max(100).describe(
        "Maximum results to return (default 10).",
    ).optional(),
    page: z.number().int().min(1).describe(
        "1-based result page index.",
    ).optional(),
    cursor: z.string().min(1).describe(
        "Continuation cursor for subsequent pages.",
    ).optional(),
});
