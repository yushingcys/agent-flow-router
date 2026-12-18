// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Reddit APP: Fetch Reddit APP Trending Searches",
        summary: "Fetch Reddit APP Trending Searches",
        description:
            "### Purpose:\n- Fetch currently trending search topics and content on Reddit APP\n### Parameters:\n- No parameters required\n### Returns:\n- JSON data of trending searches containing:\n  - List of trending search keywords\n  - Trending topics\n  - Search volume and popularity for each topic\n  - Related post previews",
        docsUrl:
            "https://api.tikhub.io/#/Reddit-APP-API/fetch_trending_searches_api_v1_reddit_app_fetch_trending_searches_get",
        categories: ["reddit"],
    },
    request: {
        method: "GET",
        path: "/api/v1/reddit/app/fetch_trending_searches",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
