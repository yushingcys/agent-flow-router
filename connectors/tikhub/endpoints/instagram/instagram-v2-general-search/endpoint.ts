// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Instagram V2: General search",
        summary: "General search",
        description:
            "### Purpose:\n- Perform general search on Instagram by keyword\n- Support pagination\n### Parameters:\n- keyword: Search keyword\n- pagination_token: Pagination token from previous response\n### Return:\n- `data.items`: List of general search results including users, posts, reels, etc.\n- `pagination_token`: Next page token",
        docsUrl:
            "https://api.tikhub.io/#/Instagram-V2-API/general_search_api_v1_instagram_v2_general_search_get",
        categories: ["instagram"],
    },
    request: { method: "GET", path: "/api/v1/instagram/v2/general_search" },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.002 },
        },
    },
});
