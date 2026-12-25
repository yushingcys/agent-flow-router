import { z } from "zod";

/** GET /tiktok/transcript query (https://litescrape.com/docs/tiktok-transcript, OpenAPI read 2026-12-25).
 *  Optionality only; the `timeout` budget is left to the engine. */
export const zTiktokTranscriptQuery = z.object({
    url: z.string().max(2048).describe(
        "TikTok video, photo/slideshow or vm/vt short-link URL.",
    ).optional(),
    video_id: z.string().regex(/^[0-9]{1,25}$/).describe(
        "TikTok post ID; supply this or url.",
    ).optional(),
    language: z.string().regex(/^[A-Za-z]{2,3}(?:-[A-Za-z0-9]{2,8})*$/)
        .describe(
            "Caption language code, for example eng-US. Defaults to the first available track.",
        ).optional(),
}).strict();
