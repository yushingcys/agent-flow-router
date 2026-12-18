// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Instagram V1: Get posts by section",
        summary: "Get posts by section",
        description:
            "### Purpose:\n- Get posts under specific explore section\n### Parameters:\n- section_id: Section ID (from fetch_explore_sections API)\n- count: Count per page, default 20\n- max_id: Pagination cursor, omit for first request\n### Return:\n- `section_name`: Section name\n- `items`: Posts list\n- `subsections`: Subsections list\n- `max_id`: Next page cursor\n- `more_available`: Whether more data available",
        docsUrl:
            "https://api.tikhub.io/#/Instagram-V1-API/fetch_section_posts_api_v1_instagram_v1_fetch_section_posts_get",
        categories: ["instagram"],
    },
    request: {
        method: "GET",
        path: "/api/v1/instagram/v1/fetch_section_posts",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
