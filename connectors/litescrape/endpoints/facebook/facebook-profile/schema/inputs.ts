import { z } from "zod";

/** GET /facebook/profile query (https://litescrape.com/docs/facebook-profile, OpenAPI read 2026-12-25).
 *  Optionality only; the `timeout` budget is left to the engine. */
export const zFacebookProfileQuery = z.object({
    handle: z.string().regex(/^[A-Za-z0-9][A-Za-z0-9._-]{0,99}$/).describe(
        "Facebook handle or Page ID. Supply a handle or URL.",
    ).optional(),
    url: z.string().regex(
        /^https:\/\/(?:www\.|m\.)?facebook\.com\/(?:[A-Za-z0-9][A-Za-z0-9._-]{0,99}\/?|profile\.php\?id=[0-9]{1,24})$/,
    ).describe("Facebook profile or Page URL.").optional(),
    get_business_hours: z.boolean().describe(
        "Include the Page's business hours. Default false.",
    ).optional(),
}).strict();
