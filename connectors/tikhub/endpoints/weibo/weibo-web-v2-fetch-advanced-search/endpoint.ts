// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Weibo Web V2: Weibo Advanced Search",
        summary: "Weibo Advanced Search",
        description:
            "### Purpose:\n- Weibo advanced search with multi-dimensional filtering.\n### Parameters:\n- q: Search keyword (required)\n- search_type: Search type (all/hot/original/verified/media/viewpoint)\n- include_type: Include type (all/pic/video/music/link)\n- timescope: Time scope (format: custom:start_date:end_date, e.g. custom:2025-09-01-0:2025-09-08-23)\n- page: Page number (default 1)\n### Return:\n- Search result list, including post content, author info, images, videos, interaction data\n### Note:\n- Video playback requires setting header Referer=https://weibo.com/",
        docsUrl:
            "https://api.tikhub.io/#/Weibo-Web-V2-API/fetch_advanced_search_api_v1_weibo_web_v2_fetch_advanced_search_get",
        categories: ["weibo"],
    },
    request: {
        method: "GET",
        path: "/api/v1/weibo/web_v2/fetch_advanced_search",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
