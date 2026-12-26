// GENERATED from https://api.tikhub.io/openapi.json.
import { z } from "zod";

/** GET /api/v1/bilibili/huahuo/upper_draft_trend inputs. */
export const zQuery = z.object({
    upper_mid: z.number().int().describe("UP主UID"),
    trend_type: z.number().int().describe(
        "指标：3=播放量 4=点赞量 5=评论量 6=弹幕量 7=播放时长",
    ).optional(),
});
