import { z } from "zod";

/** GET /podcasts/search/by/rss */
export const zQueryParams = z.strictObject({
    rss_feed: z.string().min(1).describe(
        "One feed url. Send this or rss_feeds.",
    ).optional(),
    rss_feeds: z.string().min(1).describe(
        "Up to 50 feed urls, comma-separated. Wins over rss_feed.",
    ).optional(),
    fuzzy_match: z.boolean().describe(
        "false compares urls exactly (default true).",
    ).optional(),
    cache_only: z.boolean().describe(
        "true answers from the fast cache only and can miss feeds. Needs " +
            "fuzzy_match.",
    ).optional(),
});
