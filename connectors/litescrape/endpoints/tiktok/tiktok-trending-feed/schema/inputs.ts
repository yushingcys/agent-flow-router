import { z } from "zod";

/** GET /tiktok/trending-feed query (https://litescrape.com/docs/tiktok-trending-feed, OpenAPI read 2026-12-25).
 *  Optionality only; the `timeout` budget is left to the engine. */
export const zTiktokTrendingFeedQuery = z.object({
    count: z.number().int().min(1).max(35).describe(
        "Number of recommended posts to return. Default 20.",
    ).optional(),
}).strict();
