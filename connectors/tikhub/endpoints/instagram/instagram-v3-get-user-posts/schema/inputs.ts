// GENERATED from https://api.tikhub.io/openapi.json.
import { z } from "zod";

/** GET /api/v1/instagram/v3/get_user_posts inputs. */
export const zQuery = z.object({
    username: z.string().describe(
        "Instagram 用户名（不含 @）/Instagram username (without @)",
    ),
    first: z.number().int().min(1).max(50).describe(
        "向后翻页时每页数量/Number of posts per page (forward)",
    ).optional(),
    after: z.string().describe(
        "向后翻页游标（end_cursor）/Forward pagination cursor (end_cursor)",
    ).optional(),
    before: z.string().describe(
        "向前翻页游标（start_cursor）/Backward pagination cursor (start_cursor)",
    ).optional(),
    last: z.number().int().describe(
        "向前翻页时每页数量/Number of posts per page (backward)",
    ).optional(),
    count: z.number().int().describe(
        "首次请求数量/Number of posts for first request",
    ).optional(),
});
