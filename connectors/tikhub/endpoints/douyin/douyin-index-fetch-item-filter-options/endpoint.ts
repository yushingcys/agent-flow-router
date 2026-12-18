// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Douyin Index: Get video search filter options",
        summary: "Get video search filter options",
        description:
            "### Purpose:\n- Get all supported filter values for the `fetch_item_query` video search endpoint\n- Returns: categories, duration_types, label_types, date_types\n- Use this endpoint to discover valid IDs before calling `fetch_item_query`\n### Return:\n- categories:     Category list (id / name / name_en), id is used for category_id parameter\n- duration_types: Duration list (id / name / name_en), id is used for duration_type parameter\n- label_types:    Label/type list (id / name / name_en), id is used for label_type parameter\n- date_types:     Publish date list (id / name / name_en), id is used for date_type parameter",
        docsUrl:
            "https://api.tikhub.io/#/Douyin-Index-API/fetch_item_filter_options_api_v1_douyin_index_fetch_item_filter_options_get",
        categories: ["douyin"],
    },
    request: {
        method: "GET",
        path: "/api/v1/douyin/index/fetch_item_filter_options",
    },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
