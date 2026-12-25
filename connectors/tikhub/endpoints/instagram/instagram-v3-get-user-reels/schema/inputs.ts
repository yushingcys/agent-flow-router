// GENERATED from https://api.tikhub.io/openapi.json.
import { z } from "zod";

/** GET /api/v1/instagram/v3/get_user_reels inputs. */
export const zQuery = z.object({
    username: z.string().describe("用户名/Username"),
    first: z.number().int().min(1).max(50).describe(
        "向后翻页时每页数量/Number of reels per page (forward)",
    ).optional(),
    after: z.string().describe(
        "向后翻页游标（end_cursor）/Forward pagination cursor (end_cursor)",
    ).optional(),
    before: z.string().describe(
        "向前翻页游标（start_cursor）/Backward pagination cursor (start_cursor)",
    ).optional(),
    last: z.number().int().describe(
        "向前翻页时每页数量/Number of reels per page (backward)",
    ).optional(),
    page_size: z.number().int().describe("每页视频数量/Videos per page")
        .optional(),
});
