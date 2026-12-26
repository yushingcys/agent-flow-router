import { z } from "zod";

/** GET /tiktok/search-hashtag query (https://litescrape.com/docs/tiktok-search-hashtag, OpenAPI read 2026-12-25).
 *  Optionality only; the `timeout` budget is left to the engine. */
export const zTiktokSearchHashtagQuery = z.object({
    hashtag: z.string().min(1).max(100).regex(/^#?[^\s#\/&?=]+$/).describe(
        "TikTok hashtag name, with or without the leading #.",
    ),
    cursor: z.union([
        z.string().regex(/^[0-9]{1,25}$/),
        z.number().int().min(0).max(9223372036854775807),
    ]).describe(
        "Cursor from the previous response; 0 starts from the beginning. Default '0'.",
    ).optional(),
    count: z.number().int().min(1).max(30).describe(
        "Number of results per page. Only posts carrying the hashtag are returned, so a page can hold fewer posts than count. Default 20.",
    ).optional(),
}).strict();
