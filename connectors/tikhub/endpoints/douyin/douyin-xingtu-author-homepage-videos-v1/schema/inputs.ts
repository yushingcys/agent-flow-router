// GENERATED from https://api.tikhub.io/openapi.json.
import { z } from "zod";

/** GET /api/v1/douyin/xingtu/author_homepage_videos_v1 inputs. */
export const zQuery = z.object({
    oAuthorId: z.string().describe("星图达人ID/Xingtu author ID"),
    page: z.number().int().describe(
        "页码，从1开始，每页20条/Page number, starts from 1, 20 items per page",
    ).optional(),
    videoType: z.string().describe(
        "流量类型：ALL/PERSONAL/XINGTU / Traffic type: ALL/PERSONAL/XINGTU",
    ).optional(),
    onlyAssign: z.boolean().describe(
        "是否仅返回指派视频/Only return assigned videos",
    ).optional(),
    keyword: z.string().describe(
        "视频标题关键词筛选(可选)/Filter by video title keyword (optional)",
    ).optional(),
    startDate: z.string().describe(
        "起始日期(可选), 格式 yyyyMMdd/Start date (optional), format yyyyMMdd",
    ).optional(),
    endDate: z.string().describe(
        "结束日期(可选), 格式 yyyyMMdd/End date (optional), format yyyyMMdd",
    ).optional(),
});
