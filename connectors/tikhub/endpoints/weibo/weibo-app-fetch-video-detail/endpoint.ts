// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Weibo App: Get video detail",
        summary: "Get video detail",
        description:
            "### Purpose:\n- Get detailed information of single video, including video play URL.\n- **Important**: Required step to get real video ID from Weibo video link (e.g., https://weibo.com/tv/show/1034:5232127105761312)\n### Parameters:\n- mid: Video post ID or ID from link (required)\n### Return:\n- Video detailed data, including video play URL, cover, duration, title, etc.\n- **items[0].data.idstr**: Real video post ID, can be used for fetching comments\n### Note:\n- Returned video URL may have expiration time\n- Support getting HD video URL\n- **Must call this API before fetching comments**: ID from link cannot be used directly for comments, must get real ID from items[0].data.idstr first",
        docsUrl:
            "https://api.tikhub.io/#/Weibo-App-API/fetch_video_detail_api_v1_weibo_app_fetch_video_detail_get",
        categories: ["weibo"],
    },
    request: { method: "GET", path: "/api/v1/weibo/app/fetch_video_detail" },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
