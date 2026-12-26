import { z } from "zod";

/** GET /tiktok/search-locations query (https://litescrape.com/docs/tiktok-search-locations, OpenAPI read 2026-12-25).
 *  Optionality only; the `timeout` budget is left to the engine. */
export const zTiktokSearchLocationsQuery = z.object({
    q: z.string().min(1).max(100).regex(/[\p{L}\p{N}]/u).describe(
        "Enter a place name, city or address. Only results that match the query are returned. Matching ignores case, spaces and punctuation. A topic with no matches returns an empty list.",
    ),
}).strict();
