// GENERATED from https://api.tikhub.io/openapi.json.
import { z } from "zod";

/** GET /api/v1/instagram/v3/get_location_posts inputs. */
export const zQuery = z.object({
    location_id: z.string().describe("地点ID/Location ID"),
    tab: z.enum(["ranked", "recent"]).describe(
        "帖子类型/Post type. 可选值/Options: ranked(热门/top), recent(最新/latest). Example: ranked",
    ).optional(),
    first: z.number().int().min(1).max(50).describe(
        "翻页时每页数量/Posts per page",
    ).optional(),
    after: z.string().describe(
        "翻页游标，从上一次响应的end_cursor获取/Pagination cursor from previous response end_cursor",
    ).optional(),
    page_size_override: z.number().int().describe("每页数量/Page size")
        .optional(),
});
