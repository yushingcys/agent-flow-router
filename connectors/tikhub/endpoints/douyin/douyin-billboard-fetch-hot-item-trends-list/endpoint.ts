// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Douyin Billboard: Fetch post data trend",
        summary: "Fetch post data trend",
        description:
            "### Purpose:\n- Get the work data trend\n### Parameters:\n- aweme_id: Work id\n- option: Option, 7 Like 8 Share 9 Comment\n- date_window: Data point granularity, one of 1/2 (by hour / by day), default 1\n### Return:\n- Work data trend",
        docsUrl:
            "https://api.tikhub.io/#/Douyin-Billboard-API/fetch_hot_item_trends_list_api_v1_douyin_billboard_fetch_hot_item_trends_list_get",
        categories: ["douyin"],
    },
    request: {
        method: "GET",
        path: "/api/v1/douyin/billboard/fetch_hot_item_trends_list",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
