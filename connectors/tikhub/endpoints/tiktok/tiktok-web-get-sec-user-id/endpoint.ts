// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub TikTok Web: Extract user sec_user_id",
        summary: "Extract user sec_user_id",
        description:
            "### Purpose:\n- Extract list user id\n### Parameters:\n- url: User homepage link\n### Return:\n- User id",
        docsUrl:
            "https://api.tikhub.io/#/TikTok-Web-API/get_sec_user_id_api_v1_tiktok_web_get_sec_user_id_get",
        categories: ["tiktok"],
    },
    request: { method: "GET", path: "/api/v1/tiktok/web/get_sec_user_id" },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
