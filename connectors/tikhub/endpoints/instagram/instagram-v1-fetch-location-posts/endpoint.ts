// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Instagram V1: Get posts by location",
        summary: "Get posts by location",
        description:
            "### Purpose:\n- Get posts tagged at specified location\n### Parameters:\n- location_id: Location ID\n- tab: Sorting method, ranked(top)/recent(latest)\n- end_cursor: Pagination cursor, omit for first request\n### Return:\n- `edges`: Posts list\n- `page_info`: Pagination info",
        docsUrl:
            "https://api.tikhub.io/#/Instagram-V1-API/fetch_location_posts_api_v1_instagram_v1_fetch_location_posts_get",
        categories: ["instagram"],
    },
    request: {
        method: "GET",
        path: "/api/v1/instagram/v1/fetch_location_posts",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
