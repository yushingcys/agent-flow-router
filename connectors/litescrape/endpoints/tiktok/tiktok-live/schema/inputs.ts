import { z } from "zod";

/** GET /tiktok/live query (https://litescrape.com/docs/tiktok-live, OpenAPI read 2026-12-25).
 *  Optionality only; the `timeout` budget is left to the engine. */
export const zTiktokLiveQuery = z.object({
    room_id: z.string().regex(/^[0-9]{1,25}$/).describe(
        "Numeric TikTok live-room ID, obtainable from user-live.",
    ),
}).strict();
