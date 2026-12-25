import { z } from "zod";

/** GET /tiktok/profile-videos query (https://litescrape.com/docs/tiktok-profile-videos, OpenAPI read 2026-12-25).
 *  Optionality only; the `timeout` budget is left to the engine. */
export const zTiktokProfileVideosQuery = z.object({
    cursor: z.union([
        z.string().regex(/^[0-9]{1,25}$/),
        z.number().int().min(0).max(9223372036854775807),
    ]).describe(
        "Cursor from the previous response; 0 starts from the beginning. Default '0'.",
    ).optional(),
    count: z.number().int().min(1).max(35).describe(
        "Number of results per page. Default 20.",
    ).optional(),
    handle: z.string().regex(/^@?[A-Za-z0-9_.]{1,24}$/).describe(
        "Public TikTok handle, with or without @; supply this or user_id.",
    ).optional(),
    user_id: z.string().regex(/^[0-9]{1,25}$/).describe(
        "Numeric TikTok user ID; supply this or handle.",
    ).optional(),
}).strict();
