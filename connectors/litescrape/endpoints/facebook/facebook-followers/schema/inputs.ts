import { z } from "zod";

/** GET /facebook/followers query (https://litescrape.com/docs/facebook-followers, OpenAPI read 2026-12-25).
 *  Optionality only; the `timeout` budget is left to the engine. */
export const zFacebookFollowersQuery = z.object({
    url: z.string().regex(
        /^https:\/\/(?:www\.|m\.)?facebook\.com\/(?:[A-Za-z0-9][A-Za-z0-9._-]{0,99}\/?|profile\.php\?id=[0-9]{1,24})$/,
    ).describe("Public Facebook profile or Page URL."),
    follow_type: z.enum(["follower", "following"]).describe(
        "Use follower for accounts following the profile, or following for accounts the profile follows. Default 'follower'.",
    ).optional(),
    limit: z.number().int().min(1).max(20).describe(
        "Maximum number of public accounts to return. Default 20.",
    ).optional(),
}).strict();
