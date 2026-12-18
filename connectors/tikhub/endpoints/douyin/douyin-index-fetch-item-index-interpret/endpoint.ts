// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Douyin Index: Get video index interpretation",
        summary: "Get video index interpretation",
        description:
            "### Purpose:\n- Get the interpretation of a video's index (breakdown of each sub-index)\n- Recommended to use together with fetch_item_index\n### Parameters:\n- item_id: Video ID (Douyin aweme id, numeric string)\n- start_date/end_date: Date range in YYYYMMDD\n### Return:\n- Interpretation of composite / spread / interaction sub-indices",
        docsUrl:
            "https://api.tikhub.io/#/Douyin-Index-API/fetch_item_index_interpret_api_v1_douyin_index_fetch_item_index_interpret_post",
        categories: ["douyin"],
    },
    request: {
        method: "POST",
        path: "/api/v1/douyin/index/fetch_item_index_interpret",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
