import { z } from "zod";

/** GET /instagram/search-reels query (https://litescrape.com/docs/instagram-search-reels, OpenAPI read 2026-12-25).
 *  Optionality only; the `timeout` budget is left to the engine. */
export const zInstagramSearchReelsQuery = z.object({
    query: z.string().min(1).max(200).describe(
        "Enter a topic, such as art or coffee shop. Instagram may omit captions on category pages. A page with posts but no searchable captions returns HTTP 503 service_unavailable.",
    ),
    cursor: z.string().min(1).max(8192).describe(
        "Cursor from the previous response for the same query. A page with no matches can still have a next cursor.",
    ).optional(),
    min_plays: z.number().int().min(0).max(1000000000000).describe(
        "Keep Reels with at least this many plays. Zero includes Reels with hidden play counts. Default 0.",
    ).optional(),
}).strict();
