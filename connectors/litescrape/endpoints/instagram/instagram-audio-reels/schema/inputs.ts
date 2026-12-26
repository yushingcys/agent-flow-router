import { z } from "zod";

/** GET /instagram/audio-reels query (https://litescrape.com/docs/instagram-audio-reels, OpenAPI read 2026-12-25).
 *  Optionality only; the `timeout` budget is left to the engine. */
export const zInstagramAudioReelsQuery = z.object({
    audio_id: z.string().min(1).max(28).regex(/^[0-9]+$/).describe(
        "Audio ID from an Instagram audio page URL.",
    ),
    cursor: z.string().min(1).max(4096).describe(
        "Cursor from the previous response.",
    ).optional(),
}).strict();
