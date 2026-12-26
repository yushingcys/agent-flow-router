// GENERATED from https://api.tikhub.io/openapi.json.
import { z } from "zod";

/** GET /api/v1/douyin/xingtu/author_live_watch_distribution_v1 inputs. */
export const zQuery = z.object({
    oAuthorId: z.string().describe("星图达人ID/Xingtu Author ID"),
    liveCrowdType: z.string().describe(
        "人群类型(可选)/Live Crowd Type (optional)",
    ).optional(),
    liveType: z.string().describe("直播类型(可选)/Live Type (optional)")
        .optional(),
});
