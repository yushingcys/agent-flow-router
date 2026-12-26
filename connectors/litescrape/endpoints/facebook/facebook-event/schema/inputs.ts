import { z } from "zod";

/** GET /facebook/event query (https://litescrape.com/docs/facebook-event, OpenAPI read 2026-12-25).
 *  Optionality only; the `timeout` budget is left to the engine. */
export const zFacebookEventQuery = z.object({
    event_id: z.string().regex(/^[1-9][0-9]{0,23}$/).describe(
        "Facebook event ID.",
    ).optional(),
    id: z.string().regex(/^[1-9][0-9]{0,23}$/).describe("Same as event_id.")
        .optional(),
    url: z.string().regex(
        /^https:\/\/www\.facebook\.com\/events\/([1-9][0-9]{0,23})\/?(?:[?#][^\s]{0,1024})?$/,
    ).describe("Facebook event URL.").optional(),
}).strict();
