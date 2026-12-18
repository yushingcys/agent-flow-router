// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Instagram V2: Get similar users",
        summary: "Get similar users",
        description:
            "### Purpose:\n- Get recommended similar users\n- Based on Instagram's recommendation algorithm\n### Parameters:\n- username: Username (either username or user_id required)\n- user_id: User ID (either username or user_id required)\n### Return:\n- `data.items`: List of similar users",
        docsUrl:
            "https://api.tikhub.io/#/Instagram-V2-API/fetch_similar_users_api_v1_instagram_v2_fetch_similar_users_get",
        categories: ["instagram"],
    },
    request: {
        method: "GET",
        path: "/api/v1/instagram/v2/fetch_similar_users",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.002 },
        },
    },
});
