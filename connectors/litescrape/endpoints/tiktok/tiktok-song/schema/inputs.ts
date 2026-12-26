import { z } from "zod";

/** GET /tiktok/song query (https://litescrape.com/docs/tiktok-song, OpenAPI read 2026-12-25).
 *  Optionality only; the `timeout` budget is left to the engine. */
export const zTiktokSongQuery = z.object({
    clip_id: z.string().regex(/^[0-9]{1,25}$/).describe(
        "TikTok music clip ID, the numeric suffix of a /music/ URL.",
    ),
}).strict();
