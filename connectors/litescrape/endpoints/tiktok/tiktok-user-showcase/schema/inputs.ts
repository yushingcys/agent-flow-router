import { z } from "zod";

/** GET /tiktok/user-showcase query (https://litescrape.com/docs/tiktok-user-showcase, OpenAPI read 2026-12-25).
 *  Optionality only; the `timeout` budget is left to the engine. */
export const zTiktokUserShowcaseQuery = z.object({
    handle: z.string().regex(/^@?[A-Za-z0-9_.]{1,24}$/).describe(
        "TikTok username, with or without @.",
    ),
    region: z.string().regex(/^[A-Z]{2}$/).describe(
        "Two-letter storefront country code. Default 'US'.",
    ).optional(),
    cursor: z.string().regex(/^[A-Za-z0-9_-]{1,8192}$/).describe(
        "Cursor from the previous response.",
    ).optional(),
}).strict();
