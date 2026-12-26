import { z } from "zod";

/** GET /tiktok/profile query (https://litescrape.com/docs/tiktok-profile, OpenAPI read 2026-12-25).
 *  Optionality only; the `timeout` budget is left to the engine. */
export const zTiktokProfileQuery = z.object({
    handle: z.string().regex(/^@?[A-Za-z0-9_.]{1,24}$/).describe(
        "Public TikTok handle, with or without @; supply this or user_id.",
    ).optional(),
    user_id: z.string().regex(/^[0-9]{1,25}$/).describe(
        "Numeric TikTok user ID; supply this or handle.",
    ).optional(),
}).strict();
