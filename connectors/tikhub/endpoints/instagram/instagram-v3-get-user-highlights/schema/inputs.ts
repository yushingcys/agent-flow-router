// GENERATED from https://api.tikhub.io/openapi.json.
import { z } from "zod";

/** GET /api/v1/instagram/v3/get_user_highlights inputs. */
export const zQuery = z.object({
    username: z.string().describe("用户名/Username"),
    first: z.number().int().min(1).max(50).describe(
        "每页数量/Number of highlights per page",
    ).optional(),
    after: z.string().describe("向后翻页游标/Forward pagination cursor")
        .optional(),
    before: z.string().describe("向前翻页游标/Backward pagination cursor")
        .optional(),
    last: z.number().int().describe(
        "向前翻页时每页数量/Number of highlights per page (backward)",
    ).optional(),
});
