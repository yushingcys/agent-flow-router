// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Douyin Index: Get multi-keyword hot trend",
        summary: "Get multi-keyword hot trend",
        description:
            '### Purpose:\n- Get hot trend data for multiple keywords in a specified time range\n- Compare hot trend changes of multiple keywords\n### Parameters:\n- keyword_list: Comma separated keywords, e.g. "美食,旅游"\n- start_date: Start date, format YYYYMMDD\n- end_date: End date, format YYYYMMDD\n- app_name: Platform, aweme=Douyin, toutiao=Toutiao\n- region: Region filter, comma separated (e.g. "云南,上海"), empty for all\n### Return:\n- Daily hot trend data',
        docsUrl:
            "https://api.tikhub.io/#/Douyin-Index-API/fetch_multi_keyword_hot_trend_api_v1_douyin_index_fetch_multi_keyword_hot_trend_post",
        categories: ["douyin"],
    },
    request: {
        method: "POST",
        path: "/api/v1/douyin/index/fetch_multi_keyword_hot_trend",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.003 },
        },
    },
});
