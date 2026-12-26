import { z } from "zod";

/** GET /tiktok/collection-videos query (https://litescrape.com/docs/tiktok-collection-videos, OpenAPI read 2026-12-25).
 *  Optionality only; the `timeout` budget is left to the engine. */
export const zTiktokCollectionVideosQuery = z.object({
    cursor: z.union([
        z.string().regex(/^[0-9]{1,25}$/),
        z.number().int().min(0).max(9223372036854775807),
    ]).describe(
        "Cursor from the previous response; 0 starts from the beginning. Default '0'.",
    ).optional(),
    count: z.number().int().min(1).max(30).describe(
        "Number of results per page. Default 20.",
    ).optional(),
    url: z.string().max(2048).describe(
        "Public TikTok collection URL; supply this or collection_id.",
    ).optional(),
    collection_id: z.string().regex(/^[0-9]{1,25}$/).describe(
        "Numeric public saved-collection ID; supply this or url.",
    ).optional(),
}).strict();
