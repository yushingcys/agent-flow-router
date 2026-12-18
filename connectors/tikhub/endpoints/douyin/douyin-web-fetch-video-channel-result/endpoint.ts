// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Douyin Web: Douyin video channel data",
        summary: "Douyin video channel data",
        description:
            "### Purpose:\n- Douyin video channel data\n- https://www.douyin.com/channel/300205\n### Parameters:\n- tag_id: Tag id, get from the URL\n- count: Number\n- refresh_index: Refresh index\n### Return:\n- Video channel data",
        docsUrl:
            "https://api.tikhub.io/#/Douyin-Web-API/fetch_video_channel_result_api_v1_douyin_web_fetch_video_channel_result_get",
        categories: ["douyin"],
    },
    request: {
        method: "GET",
        path: "/api/v1/douyin/web/fetch_video_channel_result",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
