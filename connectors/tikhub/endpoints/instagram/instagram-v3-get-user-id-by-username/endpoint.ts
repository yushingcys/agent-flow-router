// GENERATED from https://api.tikhub.io/openapi.json.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Instagram V3: Get user ID by username",
        summary: "Get user ID by username",
        description:
            "### Purpose:\n- Get Instagram user ID by username\n- User ID is the unique identifier used internally by Instagram, usually a numeric string\n### Parameters:\n- username: Instagram username\n### Return:\n- `data.user_id`: User ID",
        docsUrl:
            "https://api.tikhub.io/#/Instagram-V3-API/get_user_id_by_username_api_v1_instagram_v3_get_user_id_by_username_get",
        categories: ["instagram"],
    },
    request: {
        method: "GET",
        path: "/api/v1/instagram/v3/get_user_id_by_username",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.008 },
        },
    },
});
