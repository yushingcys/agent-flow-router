import { z } from "zod";

/** GET /tiktok/similar-profiles query (https://litescrape.com/docs/tiktok-similar-profiles, OpenAPI read 2026-12-25).
 *  Optionality only; the `timeout` budget is left to the engine. */
export const zTiktokSimilarProfilesQuery = z.object({
    handle: z.string().regex(/^[A-Za-z0-9_][A-Za-z0-9_.]{0,23}$/).describe(
        "Enter the public username without @. The most frequent recurring hashtag selects up to six other creators from Discover. A matching tag must appear on at least two distinct posts from each account. Each profile contributes up to 13 videos. No recurring topic returns an empty list. TikTok may have no Discover page for a topic.",
    ),
}).strict();
