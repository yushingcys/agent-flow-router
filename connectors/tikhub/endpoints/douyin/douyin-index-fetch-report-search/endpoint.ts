// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Douyin Index: Search trend reports",
        summary: "Search trend reports",
        description:
            '### Purpose:\n- Search trend insight reports under Douyin Index\n### Parameters:\n- current_page / page_size: pagination (string)\n- type: report type, empty for all\n- business: comma-separated product list\n- report_time: comma-separated year list, e.g. "2024,2023"\n- search: keyword search\n- category: top-level category ID, default "6"',
        docsUrl:
            "https://api.tikhub.io/#/Douyin-Index-API/fetch_report_search_api_v1_douyin_index_fetch_report_search_post",
        categories: ["douyin"],
    },
    request: {
        method: "POST",
        path: "/api/v1/douyin/index/fetch_report_search",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
