// GENERATED from https://api.tikhub.io/openapi.json.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Instagram V3: Get similar users",
        summary: "Get similar users",
        description:
            "### Purpose:\n- Get recommended accounts similar to the given user\n### Parameters:\n- user_id: Target user ID (numeric), obtainable via get_user_id_by_username\n### Return:\n- `data.users`: List of similar accounts",
        docsUrl:
            "https://api.tikhub.io/#/Instagram-V3-API/get_similar_users_api_v1_instagram_v3_get_similar_users_get",
        categories: ["instagram"],
    },
    request: { method: "GET", path: "/api/v1/instagram/v3/get_similar_users" },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.008 },
        },
    },
});
