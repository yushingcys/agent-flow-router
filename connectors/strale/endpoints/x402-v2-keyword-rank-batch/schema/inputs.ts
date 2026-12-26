import { z } from "zod";

/** Strale `keyword-rank-batch` inputs (catalog input_schema, read 2026-12-25). */
export const zBody = z.object({
    country: z.string().describe(
        'Market to check the ranking in, as an ISO 3166-1 alpha-2 code (SE), alpha-3 code (SWE), numeric code (752), or exact country name (Sweden). "UK" is accepted as an alias for GB. Unrecognised values are rejected before any search runs. Applies to every keyword. Defaults to "us".',
    ).optional(),
    depth: z.number().int().describe(
        "Number of results to scan per keyword. Defaults to 10, max 100.",
    ).optional(),
    domain: z.string().describe(
        "Domain to check ranking for (e.g. stripe.com). Aliases: url, site.",
    ),
    keywords: z.array(z.string().min(2)).min(1).max(10).describe(
        "1 to 10 search terms, each at least 2 characters. Duplicates (ignoring case and extra spaces) are counted once. A single string is split on commas and new lines. Alias: queries.",
    ),
    language: z.string().describe(
        'Language for results, as an ISO 639-1 code ("en"), optionally with a region ("pt-BR"). Rejected before any search runs if malformed. Applies to every keyword. Defaults to "en".',
    ).optional(),
});
