// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Douyin Index: Get video index trend",
        summary: "Get video index trend",
        description:
            "### Purpose:\n- Get the video index trend for a video over a date range\n### Parameters:\n- item_id: Video ID (Douyin aweme id, numeric string)\n- start_date/end_date: Date range in YYYYMMDD\n### Return:\n- Video index (composite / spread / interaction, etc.) trend data over time",
        docsUrl:
            "https://api.tikhub.io/#/Douyin-Index-API/fetch_item_index_api_v1_douyin_index_fetch_item_index_post",
        categories: ["douyin"],
    },
    request: { method: "POST", path: "/api/v1/douyin/index/fetch_item_index" },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
