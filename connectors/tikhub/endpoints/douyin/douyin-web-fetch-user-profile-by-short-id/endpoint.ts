// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Douyin Web: Get user information by Short ID",
        summary: "Get user information by Short ID",
        description:
            "### Purpose:\n- Get user information by Short ID\n### Parameters:\n- short_id: User Short ID\n### Return:\n- User information",
        docsUrl:
            "https://api.tikhub.io/#/Douyin-Web-API/fetch_user_profile_by_short_id_api_v1_douyin_web_fetch_user_profile_by_short_id_get",
        categories: ["douyin"],
    },
    request: {
        method: "GET",
        path: "/api/v1/douyin/web/fetch_user_profile_by_short_id",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
