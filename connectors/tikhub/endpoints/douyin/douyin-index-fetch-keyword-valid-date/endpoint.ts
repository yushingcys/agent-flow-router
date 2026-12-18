// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Douyin Index: Get keyword valid date",
        summary: "Get keyword valid date",
        description:
            '### Purpose:\n- Get valid date range for specified keywords in Douyin Index\n### Parameters:\n- keyword_list: Keyword list, comma separated, e.g. "美食,旅游"\n### Return:\n- Queryable start and end dates for each keyword',
        docsUrl:
            "https://api.tikhub.io/#/Douyin-Index-API/fetch_keyword_valid_date_api_v1_douyin_index_fetch_keyword_valid_date_post",
        categories: ["douyin"],
    },
    request: {
        method: "POST",
        path: "/api/v1/douyin/index/fetch_keyword_valid_date",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
