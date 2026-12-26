import { z } from "zod";

/** GET /instagram/location-posts query (https://litescrape.com/docs/instagram-location-posts, OpenAPI read 2026-12-25).
 *  Optionality only; the `timeout` budget is left to the engine. */
export const zInstagramLocationPostsQuery = z.object({
    location_id: z.string().regex(/^[1-9][0-9]{0,19}$/).describe(
        "Numeric location ID from an Instagram location URL. Use the numeric ID in the Instagram place URL. A city's page can include posts tagged at individual venues.",
    ),
    limit: z.number().int().min(1).max(96).describe(
        "Return up to this many matching posts. Instagram shows one batch of posts per location, which may be smaller. Instagram ranks the posts and shows one batch per location. A 4 MiB limit on the rows can also shorten a response. Use the next page token to continue with unread posts in their original order. Posts that become unavailable are skipped. Default 15.",
    ).optional(),
    match_location: z.enum(["area", "exact"]).describe(
        "Area includes nearby venues shown by Instagram. Exact requires the post's tagged location ID to match the requested ID. Area keeps the public results Instagram shows for the place. Exact keeps only posts whose own tagged location ID matches. The posts_checked count includes distinct public candidates before the location filter and result limit. Default 'area'.",
    ).optional(),
    tagged_handle: z.string().regex(
        /^[A-Za-z0-9_](?:[A-Za-z0-9_.]{0,28}[A-Za-z0-9_])?$/,
    ).describe(
        "Require this username on an explicit account tag. Omit the @ prefix. If you provide an ID, both must match the same tagged account. Enter the Instagram username without @. Only an account tag on the media qualifies. The filter applies before the result limit, so posts_checked can be greater than the number returned.",
    ).optional(),
    tagged_user_id: z.string().regex(/^[1-9][0-9]{0,29}$/).describe(
        "Require this numeric Instagram account ID on the explicit media tag. A caption mention, author or collaborator credit alone does not qualify. Use a numeric Instagram account ID from tagged_users on a public post. The ID can be used alone or with a username. If both are supplied, they must identify the same visible tag.",
    ).optional(),
    next_page_token: z.string().min(100).max(32768).regex(
        /^ct2_[A-Za-z0-9_-]+$/,
    ).describe(
        "Continue through the remaining posts with the same location and account filters.",
    ).optional(),
}).strict();
