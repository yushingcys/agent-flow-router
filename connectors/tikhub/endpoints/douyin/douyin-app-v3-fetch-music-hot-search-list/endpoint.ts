// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName:
            "TikHub Douyin App V3: Get Douyin music hot search list data",
        summary: "Get Douyin music hot search list data",
        description:
            "### Purpose:\n- Get Douyin music hot search list data\n### Parameters:\n- chart_type: Chart type, default value is 'hot', supports the following values:\n    - 'hot': Hot chart\n    - 'trending': Trending chart\n    - 'original': Original chart\n- cursor: Cursor, default value is '0', used for paginating data retrieval. After each request, the next cursor value will be returned, and the `has_more` field indicates whether there is more data available.\n### Return:\n- Music hot search list data",
        docsUrl:
            "https://api.tikhub.io/#/Douyin-App-V3-API/fetch_music_hot_search_list_api_v1_douyin_app_v3_fetch_music_hot_search_list_get",
        categories: ["douyin"],
    },
    request: {
        method: "GET",
        path: "/api/v1/douyin/app/v3/fetch_music_hot_search_list",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
