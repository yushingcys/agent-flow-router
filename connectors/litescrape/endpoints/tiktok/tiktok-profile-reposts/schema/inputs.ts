import { z } from "zod";

/** GET /tiktok/profile-reposts query (https://litescrape.com/docs/tiktok-profile-reposts, OpenAPI read 2026-12-25).
 *  Optionality only; the `timeout` budget is left to the engine. */
export const zTiktokProfileRepostsQuery = z.object({
    handle: z.string().regex(/^[A-Za-z0-9_][A-Za-z0-9_.]{0,23}$/).describe(
        "Enter the TikTok username without the @ sign.",
    ),
}).strict();
