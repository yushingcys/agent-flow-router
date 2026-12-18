// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName:
            "TikHub Douyin App V3: Generate Douyin share link, call Douyin APP, and jump to the specified keyword search result",
        summary:
            "Generate Douyin share link, call Douyin APP, and jump to the specified keyword search result",
        description:
            "### Purpose:\n- Generate Douyin share link, call Douyin APP, and jump to the specified keyword search result\n\n### Parameters:\n- keyword: Keyword\n\n### Return:\n- Share link",
        docsUrl:
            "https://api.tikhub.io/#/Douyin-App-V3-API/open_douyin_app_to_keyword_search_api_v1_douyin_app_v3_open_douyin_app_to_keyword_search_get",
        categories: ["douyin"],
    },
    request: {
        method: "GET",
        path: "/api/v1/douyin/app/v3/open_douyin_app_to_keyword_search",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
