import { z } from "zod";

/** GET /instagram/basic-profile query (https://litescrape.com/docs/instagram-basic-profile, OpenAPI read 2026-12-25).
 *  Optionality only; the `timeout` budget is left to the engine. */
export const zInstagramBasicProfileQuery = z.object({
    userId: z.string().min(1).max(30).regex(/^[1-9][0-9]*$/).describe(
        "Instagram account ID.",
    ),
}).strict();
