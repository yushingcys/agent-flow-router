// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Douyin Index: Creative keyword related items",
        summary: "Creative keyword related items",
        description:
            '### Purpose:\n- Get videos related to a specific hot keyword in a category\n- Used to inspect which videos contribute to a hot keyword\n### Parameters:\n- tag_id: Category ID (same as category_id in fetch_item_query)\n- period: "1" / "3" / "7" days\n- end_date: End date YYYYMMDD. **Must be a Sunday only when period=7**; any day for period=1/3\n- keyword: Hot keyword (typically from fetch_content_creative_keywords)\n### Return:\n- List of videos related to the keyword',
        docsUrl:
            "https://api.tikhub.io/#/Douyin-Index-API/fetch_content_creative_keyword_items_api_v1_douyin_index_fetch_content_creative_keyword_items_post",
        categories: ["douyin"],
    },
    request: {
        method: "POST",
        path: "/api/v1/douyin/index/fetch_content_creative_keyword_items",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
