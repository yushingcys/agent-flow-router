import { z } from "zod";

/** GET /tiktok/song-videos query (https://litescrape.com/docs/tiktok-song-videos, OpenAPI read 2026-12-25).
 *  Optionality only; the `timeout` budget is left to the engine. */
export const zTiktokSongVideosQuery = z.object({
    clip_id: z.string().regex(/^[0-9]{1,25}$/).describe(
        "Numeric TikTok music clip ID, the suffix of a /music/ URL.",
    ),
    cursor: z.union([
        z.string().regex(/^[0-9]{1,25}$/),
        z.number().int().min(0).max(9223372036854775807),
    ]).describe(
        "Cursor from the previous response; 0 starts from the beginning. Default '0'.",
    ).optional(),
    count: z.number().int().min(1).max(30).describe(
        "Number of results per page. Default 20.",
    ).optional(),
}).strict();
