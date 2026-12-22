import { z } from "zod";

/** POST /v1/extract body - docs.parallel.ai public-openapi.json (read
 *  2026-12-22). */
export const zParallelExtractBody = z.looseObject({
    urls: z.array(z.string().min(1)).min(1).max(20).describe(
        "Public URLs to read, up to 20. Web pages and PDFs.",
    ),
    objective: z.string().describe(
        "What you want from the pages. Focuses the excerpts.",
    ).optional(),
    search_queries: z.array(z.string()).describe(
        "Keyword queries that focus the excerpts further.",
    ).optional(),
    mode: z.enum(["fast", "advanced"]).describe(
        "'fast' (vendor default, $0.001 per URL) reads the page as loaded. " +
            "'advanced' ($0.005 per URL) also clicks, fills forms and " +
            "paginates to reach what the objective asks for; it can take " +
            "minutes.",
    ).optional(),
    max_chars_total: z.number().int().min(1).describe(
        "Upper bound on excerpt characters across all pages.",
    ).optional(),
    advanced_settings: z.looseObject({
        full_content: z.union([
            z.boolean(),
            z.looseObject({
                max_chars_per_result: z.number().int().min(1).optional(),
            }),
        ]).describe(
            "Return the whole page as markdown too: true, or an object " +
                "with max_chars_per_result.",
        ).optional(),
        excerpt_settings: z.looseObject({
            max_chars_per_result: z.number().int().min(1).optional(),
        }).describe("Excerpt size limit per page.").optional(),
        links: z.boolean().describe(
            "Return the page's links, at most 512 per page.",
        ).optional(),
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
        }).describe("Cached vs live page content.").optional(),
    }).describe("Full content, links, excerpt size and freshness settings.")
        .optional(),
});
