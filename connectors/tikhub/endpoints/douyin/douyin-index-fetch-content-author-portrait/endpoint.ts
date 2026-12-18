// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Douyin Index: Content author portrait",
        summary: "Content author portrait",
        description:
            '### Purpose:\n- Get **creator (author) portrait** for a category (i.e. profile of users who post in this category)\n- Used to understand creator demographics: gender, age, region, active time\n### Parameters:\n- tag_id: Category ID (**required, does NOT support 0=all**, must pass a specific category ID)\n- period: "week" (end_date must be a Sunday) or "month" (end_date must be month-end, e.g. 20260331)\n- end_date: End date YYYYMMDD, must align with period\n### Return:\n- Creator portrait: gender, age group, region, device, active time distributions',
        docsUrl:
            "https://api.tikhub.io/#/Douyin-Index-API/fetch_content_author_portrait_api_v1_douyin_index_fetch_content_author_portrait_post",
        categories: ["douyin"],
    },
    request: {
        method: "POST",
        path: "/api/v1/douyin/index/fetch_content_author_portrait",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
