// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Douyin Index: Get multi-keyword interpretation",
        summary: "Get multi-keyword interpretation",
        description:
            "### Purpose:\n- Get interpretation data for multiple keywords (composite index, search index, content index, etc.)\n- Recommended to use together with fetch_multi_keyword_hot_trend\n### Parameters:\n- keyword_list: Comma separated keywords\n- start_date/end_date: Date range in YYYYMMDD\n- app_name: Platform, aweme=Douyin, toutiao=Toutiao\n- region: Region filter, comma separated, empty for all\n### Return:\n- Keyword composite index, search index, content index interpretation",
        docsUrl:
            "https://api.tikhub.io/#/Douyin-Index-API/fetch_multi_keyword_interpretation_api_v1_douyin_index_fetch_multi_keyword_interpretation_post",
        categories: ["douyin"],
    },
    request: {
        method: "POST",
        path: "/api/v1/douyin/index/fetch_multi_keyword_interpretation",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
