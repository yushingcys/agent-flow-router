import { z } from "zod";

/** GET /facebook/ad query (https://litescrape.com/docs/facebook-ad, OpenAPI read 2026-12-25).
 *  Optionality only; the `timeout` budget is left to the engine. */
export const zFacebookAdQuery = z.object({
    ad_id: z.string().regex(/^[1-9][0-9]{0,19}$/).describe(
        "Numeric ID shown in the Ad Library. Provide this or a URL.",
    ).optional(),
    url: z.string().max(2048).regex(
        /^https:\/\/(?:(?:www|business)\.)?facebook\.com\/ads\/library\/?\?(?:[^&#=]+=[^&#]*&)*id=[1-9][0-9]{0,19}(?:&[^&#=]+=[^&#]*)*(?:#\S*)?$/,
    ).describe("Facebook Ad Library link containing one ad ID.").optional(),
}).strict();
