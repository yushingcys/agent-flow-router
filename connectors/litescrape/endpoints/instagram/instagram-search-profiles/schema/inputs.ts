import { z } from "zod";

/** GET /instagram/search-profiles query (https://litescrape.com/docs/instagram-search-profiles, OpenAPI read 2026-12-25).
 *  Optionality only; the `timeout` budget is left to the engine. */
export const zInstagramSearchProfilesQuery = z.object({
    query: z.string().min(1).max(200).describe(
        "Enter a username or display name. The query selects a topic page and filters up to 12 posts. Matching ignores case, spaces and punctuation. Results cover only this page.",
    ),
    cursor: z.string().min(1).max(8192).describe(
        "Cursor from the previous response for the same query. A page with no matches can still have a next cursor.",
    ).optional(),
}).strict();
