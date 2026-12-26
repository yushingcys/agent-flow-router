import { z } from "zod";

const zOutcome = z.string().min(1).max(500);

/** Perplexity POST /v1/context request body (`ContextRequest`, OpenAPI
 *  mirror). Optionality only (D25). */
export const zContextBody = z.strictObject({
    urls: z.array(z.string().min(1)).min(1).max(50).describe(
        "1 to 50 http or https URLs. A URL that cannot be fetched fails on " +
            "its own and is free.",
    ),
    formats: z.array(z.enum(["markdown", "html", "links", "highlights"]))
        .describe(
            "What to return besides metadata. Defaults to [markdown]; [] " +
                "returns metadata only. highlights needs the highlights object.",
        ).optional(),
    highlights: z.strictObject({
        query: z.string().min(1).max(1024).describe(
            "What to look for in each page.",
        ),
        max_tokens_per_url: z.number().int().min(1).max(32_768).describe(
            "Maximum length of each page's highlights, in tokens. " +
                "Defaults to 1024.",
        ).optional(),
        subqueries: z.array(z.string().min(1).max(1024)).max(4).describe(
            "Up to 4 more things to find inside the passages query picks.",
        ).optional(),
    }).optional(),
    markdown: z.strictObject({
        inline_links: z.boolean().describe(
            "Write links as [text](url) instead of only their text.",
        ).optional(),
    }).optional(),
    max_age_seconds: z.number().int().min(0).max(63_072_000).describe(
        "Oldest stored copy to accept. Defaults to 172800 (two days); 0 " +
            "always fetches live.",
    ).optional(),
    cache_only: z.boolean().describe(
        "Answer only from stored copies, never fetch live.",
    ).optional(),
    if_modified_since: z.string().describe(
        "A metadata.last_modified value from an earlier response. Needs " +
            "exactly one URL and max_age_seconds 0; an unchanged page " +
            "answers not_modified with no content.",
    ).optional(),
    snapshot_as_of: z.string().describe(
        "Return each page as stored at or before this RFC 3339 time, up to " +
            "365 days ago. Never fetches live.",
    ).optional(),
    timeout_ms: z.number().int().min(1000).max(120_000).describe(
        "Time budget for the whole request. Defaults to 120000.",
    ).optional(),
    criteria: z.record(
        z.string().regex(/^[A-Za-z0-9_-]{1,64}$/),
        z.strictObject({
            type: z.literal("noul"),
            instructions: z.string().min(1).max(1000).describe(
                "The yes/no question or statement to check on each page.",
            ),
            criteria: z.strictObject({
                true: zOutcome.optional(),
                false: zOutcome.optional(),
            }).optional(),
        }),
    ).describe(
        "1 to 5 yes/no questions to score each page with, keyed by a name " +
            "you choose. Adds scoring tokens to the bill.",
    ).optional(),
});
