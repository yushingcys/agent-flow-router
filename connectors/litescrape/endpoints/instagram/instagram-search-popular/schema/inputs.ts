import { z } from "zod";

/** GET /instagram/search-popular query (https://litescrape.com/docs/instagram-search-popular, OpenAPI read 2026-12-25).
 *  Optionality only; the `timeout` budget is left to the engine. */
export const zInstagramSearchPopularQuery = z.object({
    query: z.string().min(1).max(200).describe("Topic text or its URL slug."),
    cursor: z.string().min(1).max(8192).describe(
        "Cursor from the previous response for the same query.",
    ).optional(),
}).strict();
