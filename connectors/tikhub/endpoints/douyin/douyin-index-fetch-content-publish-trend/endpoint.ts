// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Douyin Index: Content publish trend",
        summary: "Content publish trend",
        description:
            "### Purpose:\n- Get the content publish volume trend over time for a category\n- Helps understand content supply heat changes for a category\n### Parameters:\n- tag_id: Category ID (**required, does NOT support 0=all**, must pass a specific category ID)\n- start_date: Start date YYYYMMDD (inclusive)\n- end_date: End date YYYYMMDD (inclusive)\n### Return:\n- Daily aggregated publish volume (date + count of items published that day)",
        docsUrl:
            "https://api.tikhub.io/#/Douyin-Index-API/fetch_content_publish_trend_api_v1_douyin_index_fetch_content_publish_trend_get",
        categories: ["douyin"],
    },
    request: {
        method: "GET",
        path: "/api/v1/douyin/index/fetch_content_publish_trend",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
