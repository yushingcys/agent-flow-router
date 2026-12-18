// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Instagram V1: Get related profiles",
        summary: "Get related profiles",
        description:
            "### Purpose:\n- Get related/similar user recommendations\n### Parameters:\n- user_id: Instagram user ID\n### Return:\n- GraphQL style response with `data.user.edge_related_profiles`",
        docsUrl:
            "https://api.tikhub.io/#/Instagram-V1-API/fetch_related_profiles_api_v1_instagram_v1_fetch_related_profiles_get",
        categories: ["instagram"],
    },
    request: {
        method: "GET",
        path: "/api/v1/instagram/v1/fetch_related_profiles",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
