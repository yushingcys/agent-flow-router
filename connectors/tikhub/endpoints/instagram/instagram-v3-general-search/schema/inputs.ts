// GENERATED from https://api.tikhub.io/openapi.json.
import { z } from "zod";

/** GET /api/v1/instagram/v3/general_search inputs. */
export const zQuery = z.object({
    query: z.string().describe("搜索关键词/Search keyword"),
    next_max_id: z.string().describe(
        "分页ID，首次请求不传，从上一次响应的next_max_id获取/Pagination ID, omit for first request, get from previous response next_max_id",
    ).optional(),
    rank_token: z.string().describe(
        "排序token，首次请求不传，从上一次响应获取/Rank token, omit for first request, get from previous response",
    ).optional(),
    enable_metadata: z.boolean().describe("是否启用元数据/Enable metadata")
        .optional(),
});
