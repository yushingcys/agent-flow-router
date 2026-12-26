// GENERATED from https://api.tikhub.io/openapi.json.
import { z } from "zod";

/** GET /api/v1/threads/web/search_recent_v2 inputs. */
export const zQuery = z.object({
    query: z.string().min(1).max(512).regex(/\S/).describe(
        "搜索关键词/Search query",
    ),
    end_cursor: z.string().max(8192).nullable().describe(
        "分页游标/Pagination cursor",
    ).optional(),
    exact_match: z.boolean().describe("精确匹配搜索词/Match the exact phrase")
        .optional(),
    start_time: z.number().int().min(0).max(9999999999).nullable().describe(
        "开始时间（Unix 秒）/Start time in Unix seconds",
    ).optional(),
    end_time: z.number().int().min(0).max(9999999999).nullable().describe(
        "结束时间（Unix 秒）/End time in Unix seconds",
    ).optional(),
});
