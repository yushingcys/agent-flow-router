import { z } from "zod";

/** GET /instagram/search-audio query (https://litescrape.com/docs/instagram-search-audio, OpenAPI read 2026-12-25).
 *  Optionality only; the `timeout` budget is left to the engine. */
export const zInstagramSearchAudioQuery = z.object({
    query: z.string().min(1).max(200).describe(
        "Enter a track title or artist name. The query selects a topic page and filters up to 12 posts. Matching ignores case, spaces and punctuation. Results cover only this page.",
    ),
    cursor: z.string().min(1).max(8192).describe(
        "Cursor from the previous response for the same query. A page with no matches can still have a next cursor.",
    ).optional(),
}).strict();
