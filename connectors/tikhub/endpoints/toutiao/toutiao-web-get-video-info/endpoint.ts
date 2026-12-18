// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Toutiao Web: Get information of specified video",
        summary: "Get information of specified video",
        description:
            "### Purpose:\n- Get information of specified video\n### Parameters:\n- item_id: Post ID, can be obtained from the link\n    - For example: https://www.toutiao.com/video/7431543350882206242/\n### Return:\n- Post information",
        docsUrl:
            "https://api.tikhub.io/#/Toutiao-Web-API/get_video_info_api_v1_toutiao_web_get_video_info_get",
        categories: ["news-search", "toutiao"],
    },
    request: { method: "GET", path: "/api/v1/toutiao/web/get_video_info" },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
