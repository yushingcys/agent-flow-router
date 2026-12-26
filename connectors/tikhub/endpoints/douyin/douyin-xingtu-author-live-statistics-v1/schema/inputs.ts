// GENERATED from https://api.tikhub.io/openapi.json.
import { z } from "zod";

/** GET /api/v1/douyin/xingtu/author_live_statistics_v1 inputs. */
export const zQuery = z.object({
    oAuthorId: z.string().describe("星图达人ID/Xingtu Author ID"),
    liveType: z.string().describe("直播类型(可选)/Live Type (optional)")
        .optional(),
    period: z.string().describe("时间范围(可选)/Time Period (optional)")
        .optional(),
    onlyStarOrder: z.string().describe(
        "是否仅星图订单(可选)/Only Xingtu orders (optional)",
    ).optional(),
    flowType: z.string().describe("流量类型(可选)/Flow Type (optional)")
        .optional(),
});
