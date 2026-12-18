// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Instagram V1: Get explore page sections",
        summary: "Get explore page sections",
        description:
            "### Purpose:\n- Get all sections and subsections of Instagram explore page\n### Return:\n- `sections`: Sections list with names, subsections and recommended content",
        docsUrl:
            "https://api.tikhub.io/#/Instagram-V1-API/fetch_explore_sections_api_v1_instagram_v1_fetch_explore_sections_get",
        categories: ["instagram"],
    },
    request: {
        method: "GET",
        path: "/api/v1/instagram/v1/fetch_explore_sections",
    },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
