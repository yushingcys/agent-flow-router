// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Douyin Web: Get batch user profile (up to 10)",
        summary: "Get batch user profile (up to 10)",
        description:
            "### Purpose:\n- Get batch user profile, up to 10 users\n### Parameters:\n- sec_user_ids: User sec_user_id list, separated by commas, up to 10\n### Return:\n- Batch user profile",
        docsUrl:
            "https://api.tikhub.io/#/Douyin-Web-API/fetch_batch_user_profile_v1_api_v1_douyin_web_fetch_batch_user_profile_v1_get",
        categories: ["douyin"],
    },
    request: {
        method: "GET",
        path: "/api/v1/douyin/web/fetch_batch_user_profile_v1",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.03 },
        },
    },
});
