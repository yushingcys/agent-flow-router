// deno-lint-ignore-file no-control-regex -- the vendor pattern bans control characters
import { z } from "zod";

/** GET /facebook/city-events query (https://litescrape.com/docs/facebook-city-events, OpenAPI read 2026-12-25).
 *  Optionality only; the `timeout` budget is left to the engine. */
export const zFacebookCityEventsQuery = z.object({
    url: z.string().regex(
        /^https:\/\/www\.facebook\.com\/events\/explore\/[A-Za-z0-9_-]{1,160}\/[1-9][0-9]{0,23}\/?$/,
    ).describe("Facebook city events URL."),
    cursor: z.string().min(1).max(32768).regex(/^[^\x00-\x1f\x7f]+$/).describe(
        "Cursor from the previous response.",
    ).optional(),
    time: z.enum(["today", "this_week", "next_week"]).describe("Time window.")
        .optional(),
}).strict();
