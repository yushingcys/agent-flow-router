import { z } from "zod";

/** GET /g2/user/following query parameters. */
export const zUserFollowingQueryParams = z.object({
    user_id: z.string().min(1).describe(
        "Numeric Instagram user ID (pk), e.g. from hikerapi#v2/user/by/username.",
    ),
    page_id: z.string().min(1).optional().describe(
        "Short-lived pagination cursor from the previous response's `next_page_id`.",
    ),
}).strict();
