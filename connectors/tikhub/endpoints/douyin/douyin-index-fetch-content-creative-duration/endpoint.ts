// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Douyin Index: Content creative duration",
        summary: "Content creative duration",
        description:
            '### Purpose:\n- Get video duration distribution for a category\n- Helps understand creators\' preferred video lengths in this category\n### Parameters:\n- tag_id: Category ID (**required, does NOT support 0=all**, must pass a specific category ID)\n- period: "week" (end_date must be a Sunday) or "month" (end_date must be month-end)\n- end_date: End date YYYYMMDD, must align with period\n### Return:\n- Video count and ratio per duration bucket (e.g. 0-15s, 15-60s, 60-180s, >180s)',
        docsUrl:
            "https://api.tikhub.io/#/Douyin-Index-API/fetch_content_creative_duration_api_v1_douyin_index_fetch_content_creative_duration_post",
        categories: ["douyin"],
    },
    request: {
        method: "POST",
        path: "/api/v1/douyin/index/fetch_content_creative_duration",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
