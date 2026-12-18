// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Instagram V1: Get user Reels list",
        summary: "Get user Reels list",
        description:
            "### Purpose:\n- Get user Reels list with pagination\n### Parameters:\n- user_id: Instagram user ID\n- count: Count per page, default 12\n- max_id: Pagination cursor, omit for first request\n### Return:\n- `items`: Reels list\n- `paging_info`: Pagination info",
        docsUrl:
            "https://api.tikhub.io/#/Instagram-V1-API/fetch_user_reels_api_v1_instagram_v1_fetch_user_reels_get",
        categories: ["instagram"],
    },
    request: { method: "GET", path: "/api/v1/instagram/v1/fetch_user_reels" },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
