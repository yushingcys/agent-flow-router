// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Weibo Web V2: Weibo Realtime Search",
        summary: "Weibo Realtime Search",
        description:
            "### Purpose:\n- Get Weibo realtime search results (latest posts sorted by time).\n### Parameters:\n- query: Search keyword (required)\n- page: Page number (default 1)\n### Return:\n- Realtime search result list, including post content, author info, images, videos, interaction data\n### Note:\n- Video playback requires setting header Referer=https://weibo.com/\n- Return structure is same as advanced search",
        docsUrl:
            "https://api.tikhub.io/#/Weibo-Web-V2-API/fetch_realtime_search_api_v1_weibo_web_v2_fetch_realtime_search_get",
        categories: ["weibo"],
    },
    request: {
        method: "GET",
        path: "/api/v1/weibo/web_v2/fetch_realtime_search",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
