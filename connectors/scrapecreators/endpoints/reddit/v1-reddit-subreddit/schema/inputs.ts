// GENERATED from https://docs.scrapecreators.com/openapi.json.
import { z } from "zod";

/** GET /v1/reddit/subreddit inputs. */
export const zQuery = z.object({
    subreddit: z.string().describe("Subreddit name"),
    timeframe: z.enum(["all", "day", "week", "month", "year"]).describe(
        "Timeframe to get posts from",
    ).optional(),
    sort: z.enum(["best", "hot", "new", "top", "rising"]).describe("Sort order")
        .optional(),
    trim: z.boolean().describe(
        "Set to true for a trimmed down version of the response",
    ).optional(),
    cache_max_age: z.enum(["1d", "3d", "7d", "14d", "30d"]).describe(
        'If we have a response in the cache that is this many days old or newer, return the cached response (0 credits, with "cached": true and a "cached_at" timestamp). Otherwise, scrape a live result (1 credit). [See the Caching page for details.](https://docs.scrapecreators.com/caching)',
    ).optional(),
    after: z.string().describe(
        "After to get more posts. Get 'after' from previous response.",
    ).optional(),
});
