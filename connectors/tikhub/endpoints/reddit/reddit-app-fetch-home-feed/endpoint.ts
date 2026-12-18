// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Reddit APP: Fetch Reddit APP Home Feed",
        summary: "Fetch Reddit APP Home Feed",
        description:
            "### Purpose:\n- Fetch Reddit APP home feed content\n### Parameters:\n- sort: Sort method, supports HOT, NEW, TOP, BEST, CONTROVERSIAL\n- filter_posts: List of post IDs to filter out, used to exclude already fetched posts\n- after: Pagination parameter for fetching the next page\n### Returns:\n- JSON data of Reddit APP home feed content",
        docsUrl:
            "https://api.tikhub.io/#/Reddit-APP-API/fetch_home_feed_api_v1_reddit_app_fetch_home_feed_get",
        categories: ["reddit"],
    },
    request: { method: "GET", path: "/api/v1/reddit/app/fetch_home_feed" },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
