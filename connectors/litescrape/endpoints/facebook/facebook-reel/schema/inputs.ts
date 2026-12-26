import { z } from "zod";

/** GET /facebook/reel query (https://litescrape.com/docs/facebook-reel, OpenAPI read 2026-12-25).
 *  Optionality only; the `timeout` budget is left to the engine. */
export const zFacebookReelQuery = z.object({
    url: z.string().max(150).regex(
        /^https:\/\/www\.facebook\.com\/reel\/[0-9]{1,30}\/?$/,
    ).describe(
        "Public reel address in the form https://www.facebook.com/reel/123456789/.",
    ),
}).strict();
