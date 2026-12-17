// GENERATED from https://api.tikhub.io/openapi.json.
import { z } from "zod";

/** GET /api/v1/tiktok/web/fetch_search_video inputs. */
export const zQuery = z.object({
    keyword: z.string().describe("搜索关键词/Search keyword"),
    count: z.number().int().describe("每页数量/Number per page").optional(),
    offset: z.number().int().describe("翻页游标/Page cursor").optional(),
    search_id: z.string().describe(
        "搜索id，翻页时需要提供/Search id, need to provide when paging",
    ).optional(),
    cookie: z.string().describe("用户cookie(按需提供)/User cookie(if needed)")
        .optional(),
});
