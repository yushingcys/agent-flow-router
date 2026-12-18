// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Douyin Billboard: Fetch content word details",
        summary: "Fetch content word details",
        description:
            "### Purpose:\n- Get the details of content words\n### Parameters:\n- keyword: Search keyword\n- word_id: Content word id\n- query_day: Query date, format is YYYYMMDD\n### Return:\n- Details of content words",
        docsUrl:
            "https://api.tikhub.io/#/Douyin-Billboard-API/fetch_hot_total_hot_word_detail_list_api_v1_douyin_billboard_fetch_hot_total_hot_word_detail_list_get",
        categories: ["douyin"],
    },
    request: {
        method: "GET",
        path: "/api/v1/douyin/billboard/fetch_hot_total_hot_word_detail_list",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
