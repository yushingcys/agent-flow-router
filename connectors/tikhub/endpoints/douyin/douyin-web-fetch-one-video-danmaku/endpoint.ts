// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Douyin Web: Get single video danmaku data",
        summary: "Get single video danmaku data",
        description:
            "### Purpose:\n- Get single video danmaku data\n### Parameters:\n- item_id: Video id\n- duration: Video total duration\n- end_time: End time\n- start_time: Start time\n### Return:\n- Video danmaku data",
        docsUrl:
            "https://api.tikhub.io/#/Douyin-Web-API/fetch_one_video_danmaku_api_v1_douyin_web_fetch_one_video_danmaku_get",
        categories: ["douyin"],
    },
    request: {
        method: "GET",
        path: "/api/v1/douyin/web/fetch_one_video_danmaku",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
