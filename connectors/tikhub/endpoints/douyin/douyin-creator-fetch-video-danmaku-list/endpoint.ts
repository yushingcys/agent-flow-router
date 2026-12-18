// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Douyin Creator: Get video danmaku list",
        summary: "Get video danmaku list",
        description:
            "### Purpose:\n- Get danmaku list for specified video, supports management and filtering\n### Parameters:\n- item_id: Video item ID (required, get from video link or API)\n- count: Items per page (recommended 20, range 1-100)\n- offset: Offset (for pagination, starting position)\n- order_type: Order type (1=time order, 2=other order)\n- is_blocked: Whether to get blocked danmaku (false=normal, true=blocked)\n### Return:\n- Video danmaku list data",
        docsUrl:
            "https://api.tikhub.io/#/Douyin-Creator-API/fetch_video_danmaku_list_api_v1_douyin_creator_fetch_video_danmaku_list_get",
        categories: ["douyin"],
    },
    request: {
        method: "GET",
        path: "/api/v1/douyin/creator/fetch_video_danmaku_list",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
