// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Douyin Index: Content creative topic",
        summary: "Content creative topic",
        description:
            '### Purpose:\n- Get creative hot topics for a category\n### Parameters:\n- tag_id: Category ID (same as category_id in fetch_item_query)\n    - **This endpoint does NOT support "0=all", you must pass a specific category ID**\n      (e.g. "601"=Drama, "628"=Food)\n    - Full list via fetch_item_filter_options\n- period: "1" / "3" / "7"\n- end_date: End date YYYYMMDD. **Must be a Sunday only when period=7**; any day for period=1/3\n- rank_type: "index" or "rise"',
        docsUrl:
            "https://api.tikhub.io/#/Douyin-Index-API/fetch_content_creative_topic_api_v1_douyin_index_fetch_content_creative_topic_post",
        categories: ["douyin"],
    },
    request: {
        method: "POST",
        path: "/api/v1/douyin/index/fetch_content_creative_topic",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
