// GENERATED from https://api.tikhub.io/openapi.json.
import { z } from "zod";

/** GET /api/v1/instagram/v3/get_recommended_reels inputs. */
export const zQuery = z.object({
    first: z.number().int().min(1).max(50).describe(
        "获取数量/Number of reels to fetch",
    ).optional(),
    after: z.string().describe(
        "分页游标，首次请求不传，从上一次响应的 page_info.end_cursor 获取/Pagination cursor, omit for first request, get from previous response page_info.end_cursor",
    ).optional(),
});
