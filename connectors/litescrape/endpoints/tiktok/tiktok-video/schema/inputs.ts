import { z } from "zod";

/** GET /tiktok/video query (https://litescrape.com/docs/tiktok-video, OpenAPI read 2026-12-25).
 *  Optionality only; the `timeout` budget is left to the engine. */
export const zTiktokVideoQuery = z.object({
    url: z.string().max(2048).describe(
        "TikTok video, photo/slideshow or vm/vt short-link URL.",
    ).optional(),
    video_id: z.string().regex(/^[0-9]{1,25}$/).describe(
        "TikTok post ID; supply this or url.",
    ).optional(),
}).strict();
