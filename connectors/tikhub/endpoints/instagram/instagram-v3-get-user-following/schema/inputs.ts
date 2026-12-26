// GENERATED from https://api.tikhub.io/openapi.json.
import { z } from "zod";

/** GET /api/v1/instagram/v3/get_user_following inputs. */
export const zQuery = z.object({
    username: z.string().describe("用户名/Username"),
    count: z.number().int().min(1).max(100).describe(
        "每次获取数量/Number of users to fetch per request",
    ).optional(),
    max_id: z.string().describe(
        "分页游标，首次请求不传，从上一次响应的 next_max_id 获取/Pagination cursor, omit for first request, get from previous response next_max_id",
    ).optional(),
});
