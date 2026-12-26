import { z } from "zod";

/** GET /tiktok/profile-region query (https://litescrape.com/docs/tiktok-profile-region, OpenAPI read 2026-12-25).
 *  Optionality only; the `timeout` budget is left to the engine. */
export const zTiktokProfileRegionQuery = z.object({
    handle: z.string().regex(/^@?[A-Za-z0-9_.]{1,24}$/).describe(
        "TikTok username, with or without @.",
    ),
}).strict();
