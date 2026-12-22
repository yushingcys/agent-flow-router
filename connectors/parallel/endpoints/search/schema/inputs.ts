import { z } from "zod";

/** POST /v1/search body - docs.parallel.ai public-openapi.json (read
 *  2026-12-22). Vendor-ignored and sales-gated fields are left out. */
export const zParallelSearchBody = z.looseObject({
    search_queries: z.array(z.string().min(1)).min(1).describe(
        "Short keyword queries, 3-6 words each. Send 2-3 for best results.",
    ),
    objective: z.string().describe(
        "The question or goal behind the search, in plain language. Used " +
            "with search_queries to pick the most relevant excerpts.",
    ).optional(),
    mode: z.enum(["turbo", "fast", "basic", "advanced"]).describe(
        "Speed vs quality. 'turbo' and 'fast' cost $0.001; 'basic' and " +
            "'advanced' cost $0.005. Vendor default 'advanced'.",
    ).optional(),
    max_chars_total: z.number().int().min(1).describe(
        "Upper bound on excerpt characters across all results.",
    ).optional(),
    include_image_url: z.boolean().describe(
        "Add each page's preview image URL.",
    ).optional(),
    include_favicon_url: z.boolean().describe(
        "Add each page's icon URL.",
    ).optional(),
    advanced_settings: z.looseObject({
        max_results: z.number().int().min(1).max(20).describe(
            "Results to return (vendor default 10, cap 20). Each result " +
                "above 10 costs $0.001.",
        ).optional(),
        location: z.string().length(2).describe(
            "ISO 3166-1 alpha-2 country code for geo-targeted results.",
        ).optional(),
        source_policy: z.looseObject({
            include_domains: z.array(z.string()).describe(
                "Only these domains, path prefixes or extensions " +
                    "(e.g. 'docs.python.org/3', '.gov').",
            ).optional(),
            exclude_domains: z.array(z.string()).describe(
                "Never these domains or path prefixes.",
            ).optional(),
            after_date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).describe(
                "Only content published on or after this date (YYYY-MM-DD).",
            ).optional(),
        }).describe("Domain and date filters.").optional(),
        fetch_policy: z.looseObject({
            max_age_seconds: z.number().int().min(600).describe(
                "Fetch the page live when the cached copy is older than this.",
            ).optional(),
            timeout_seconds: z.number().positive().describe(
                "Timeout for a live fetch.",
            ).optional(),
            disable_cache_fallback: z.boolean().describe(
                "Return an error instead of an older cached copy when the " +
                    "live fetch fails.",
            ).optional(),
        }).describe("Cached vs live page content. Live fetches are slower.")
            .optional(),
    }).describe("Result count, location, source and freshness settings.")
        .optional(),
});
