import { z } from "zod";

/** GET /instagram/search-hashtags query (https://litescrape.com/docs/instagram-search-hashtags, OpenAPI read 2026-12-25).
 *  Optionality only; the `timeout` budget is left to the engine. */
export const zInstagramSearchHashtagsQuery = z.object({
    query: z.string().min(1).max(200).describe(
        "Enter a topic, such as art or coffee shop. Instagram may omit captions on category pages. A page with posts but no searchable captions returns HTTP 503 service_unavailable.",
    ),
    cursor: z.string().min(1).max(8192).describe(
        "Cursor from the previous response for the same query. A page with no matches can still have a next cursor.",
    ).optional(),
}).strict();
