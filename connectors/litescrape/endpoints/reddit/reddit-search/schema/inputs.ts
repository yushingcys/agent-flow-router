import { z } from "zod";

/** GET /reddit/search query (https://litescrape.com/docs/reddit-search, OpenAPI read 2026-12-25).
 *  Optionality only; the `timeout` budget is left to the engine. */
export const zRedditSearchQuery = z.object({
    q: z.string().min(1).max(500).describe("Reddit search terms."),
    limit: z.number().int().min(1).max(100).describe(
        "Maximum public entries to return. Default 25.",
    ).optional(),
    after: z.string().regex(
        /^(?:ct2_[A-Za-z0-9_-]{1,32764}|r1_[A-Za-z0-9_-]{1,5565}|t3_[a-z0-9]{1,20})$/,
    ).describe(
        "next_page_token from the previous response. Keep the same API key and filters. The token expires after one hour.",
    ).optional(),
    sort: z.enum(["relevance", "hot", "top", "new", "comments"]).describe(
        "Search result order. Default 'relevance'.",
    ).optional(),
    time: z.enum(["all", "hour", "day", "week", "month", "year"]).describe(
        "Time range for matching posts. Default 'all'.",
    ).optional(),
    type: z.enum(["posts", "comments", "media"]).describe(
        "Result type: posts, comments, or image and video posts (media). Default 'posts'.",
    ).optional(),
}).strict();
