// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Douyin Index: Content interact trend",
        summary: "Content interact trend",
        description:
            "### Purpose:\n- Get interaction (like/comment/share/favorite) trend over time for a category\n- Measures user engagement intensity for content in this category\n### Parameters:\n- tag_id: Category ID (**required, does NOT support 0=all**, must pass a specific category ID)\n- start_date: Start date YYYYMMDD (inclusive)\n- end_date: End date YYYYMMDD (inclusive)\n### Return:\n- Daily aggregated interaction data: like / comment / share / favorite totals per day",
        docsUrl:
            "https://api.tikhub.io/#/Douyin-Index-API/fetch_content_interact_trend_api_v1_douyin_index_fetch_content_interact_trend_post",
        categories: ["douyin"],
    },
    request: {
        method: "POST",
        path: "/api/v1/douyin/index/fetch_content_interact_trend",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
