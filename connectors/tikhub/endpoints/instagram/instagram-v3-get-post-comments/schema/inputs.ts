// GENERATED from https://api.tikhub.io/openapi.json.
import { z } from "zod";

/** GET /api/v1/instagram/v3/get_post_comments inputs. */
export const zQuery = z.object({
    code: z.string().describe("帖子短代码/Post shortcode (e.g., DUajw4YkorV)"),
    min_id: z.string().describe(
        "分页游标，首次请求不传，从上一次响应的 next_min_id 获取/Pagination cursor, omit for first request, get from previous response next_min_id",
    ).optional(),
    sort_order: z.enum(["popular", "newest"]).describe(
        "排序方式/Sort order. 可选值/Options: popular(热门), newest(最新). Example: popular",
    ).optional(),
});
