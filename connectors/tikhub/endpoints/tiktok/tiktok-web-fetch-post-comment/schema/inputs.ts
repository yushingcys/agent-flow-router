// GENERATED from https://api.tikhub.io/openapi.json.
import { z } from "zod";

/** GET /api/v1/tiktok/web/fetch_post_comment inputs. */
export const zQuery = z.object({
    aweme_id: z.string().describe("作品id/Video id"),
    cursor: z.number().int().describe("翻页游标/Page cursor").optional(),
    count: z.number().int().describe("每页数量/Number per page").optional(),
    current_region: z.string().describe("当前地区/Current region").optional(),
});
