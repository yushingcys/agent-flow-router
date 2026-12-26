import { z } from "zod";

/** GET /facebook/page-reviews query (https://litescrape.com/docs/facebook-page-reviews, OpenAPI read 2026-12-25).
 *  Optionality only; the `timeout` budget is left to the engine. */
export const zFacebookPageReviewsQuery = z.object({
    page: z.string().regex(/^[A-Za-z0-9][A-Za-z0-9.]{0,99}$/).describe(
        "Facebook Page name or numeric ID. Provide this or a public URL.",
    ).optional(),
    url: z.string().max(2048).regex(
        /^https:\/\/(?:(?:www|m)\.)?facebook\.com\/(?:profile\.php\?id=[1-9][0-9]{0,23}(?:&[^\s\\#]*)?|[A-Za-z0-9][A-Za-z0-9._-]{0,99}(?:\/reviews)?\/?(?:\?[^\s\\#]*)?)(?:#[^\s\\]*)?$/,
    ).describe(
        "Public Facebook Page URL, with or without /reviews. Numeric profile.php?id= links also work.",
    ).optional(),
    since: z.string().regex(
        /^(?:[0-9]{4}-[0-9]{2}-[0-9]{2}|[0-9]{1,9} ?(?:minute|hour|day|week|month|year)s?)$/,
    ).describe(
        "Include reviews at or after a UTC date (YYYY-MM-DD) or a relative window such as 3 months.",
    ).optional(),
    limit: z.number().int().min(1).max(100).describe(
        "Maximum number of reviews, newest first. Default 100.",
    ).optional(),
}).strict();
