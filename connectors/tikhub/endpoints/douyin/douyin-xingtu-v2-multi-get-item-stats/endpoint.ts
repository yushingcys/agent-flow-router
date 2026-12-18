// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName:
            "TikHub Douyin Xingtu V2: 批量获取视频数据(播放量/点赞等)/Multi Get Item Stats",
        summary: "批量获取视频数据(播放量/点赞等)/Multi Get Item Stats",
        description:
            "### Purpose:\n- Batch get play count and details for multiple videos (items), up to 20 per call\n- Each item has stats (watch_cnt/like_cnt/comment_cnt/share_cnt/favorite_cnt/\n  interact_rate/avg_watch_dura) and video details\n- Note: watch_cnt is the total play count INCLUDING paid promotion (ad boost),\n  with video details; for organic (non-promoted) play count, use Douyin App V3\n  `/api/v1/douyin/app/v3/fetch_multi_video_statistics`\n- Upstream bills as 20 regardless (fewer than 20 still counts as 20); fill 20 for best value\n- Price: 0.04$ / time (= 20 × single 0.002)\n### Parameters:\n- item_ids: Video (item) ID list, up to 20 per call (exceeding returns an error); auto de-dup\n- platform_source: Platform source, default 1\n- need_cover_url: Whether to return cover URL, default true\n### Return:\n- items: Matched video list, each with stats and video details (invalid/deleted IDs are dropped upstream)",
        docsUrl:
            "https://api.tikhub.io/#/Douyin-Xingtu-V2-API/multi_get_item_stats_api_v1_douyin_xingtu_v2_multi_get_item_stats_post",
        categories: ["douyin"],
    },
    request: {
        method: "POST",
        path: "/api/v1/douyin/xingtu_v2/multi_get_item_stats",
    },
    input: { schema: { body: zBody } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.04 },
        },
    },
});
