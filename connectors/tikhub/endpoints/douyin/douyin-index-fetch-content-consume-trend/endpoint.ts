// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Douyin Index: Content consume trend",
        summary: "Content consume trend",
        description:
            "### Purpose:\n- Get consumption (play count, watch duration) trend over time for a category\n- Measures actual viewing heat for content in this category\n### Parameters:\n- tag_id: Category ID (**required, does NOT support 0=all**, must pass a specific category ID)\n- start_date: Start date YYYYMMDD (inclusive)\n- end_date: End date YYYYMMDD (inclusive)\n### Return:\n- Daily aggregated consumption data: total play count, watch duration, unique viewers per day",
        docsUrl:
            "https://api.tikhub.io/#/Douyin-Index-API/fetch_content_consume_trend_api_v1_douyin_index_fetch_content_consume_trend_post",
        categories: ["douyin"],
    },
    request: {
        method: "POST",
        path: "/api/v1/douyin/index/fetch_content_consume_trend",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
