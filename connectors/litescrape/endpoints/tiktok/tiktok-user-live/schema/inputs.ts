import { z } from "zod";

/** GET /tiktok/user-live query (https://litescrape.com/docs/tiktok-user-live, OpenAPI read 2026-12-25).
 *  Optionality only; the `timeout` budget is left to the engine. */
export const zTiktokUserLiveQuery = z.object({
    handle: z.string().regex(/^@?[A-Za-z0-9_.]{1,24}$/).describe(
        "Public TikTok handle, with or without the leading @.",
    ),
}).strict();
