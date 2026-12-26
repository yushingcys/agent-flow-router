import { z } from "zod";

/** Strale `keyword-rank-check` inputs (catalog input_schema, read 2026-12-25). */
export const zBody = z.object({
    country: z.string().describe(
        'Market to check the ranking in, as an ISO 3166-1 alpha-2 code (SE), alpha-3 code (SWE), numeric code (752), or exact country name (Sweden). "UK" is accepted as an alias for GB. Unrecognised values are rejected before the search runs rather than silently ignored. Sent to Google as the gl parameter. Defaults to "us".',
    ).optional(),
    depth: z.number().int().describe(
        'Number of results to scan (Serper "num" parameter). Defaults to 10, max 100.',
    ).optional(),
    domain: z.string().describe(
        "Domain to check ranking for (e.g. stripe.com). Aliases: url, site.",
    ),
    keyword: z.string().describe(
        "Search term to check ranking for. Aliases: query, search, term.",
    ),
    language: z.string().describe(
        'Language for results, as an ISO 639-1 code ("en"), optionally with a region ("pt-BR"). Validated for shape and rejected before the search runs if malformed, rather than silently ignored. Sent to Google as the hl parameter. Defaults to "en".',
    ).optional(),
});
