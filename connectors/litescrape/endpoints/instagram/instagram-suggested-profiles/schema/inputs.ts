import { z } from "zod";

/** GET /instagram/suggested-profiles query (https://litescrape.com/docs/instagram-suggested-profiles, OpenAPI read 2026-12-25).
 *  Optionality only; the `timeout` budget is left to the engine. */
export const zInstagramSuggestedProfilesQuery = z.object({
    handle: z.string().regex(
        /^[A-Za-z0-9_](?:[A-Za-z0-9_.]{0,28}[A-Za-z0-9_])?$/,
    ).describe("Instagram username without the @ sign."),
}).strict();
