// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Reddit APP: Fetch Reddit APP Popular Feed",
        summary: "Fetch Reddit APP Popular Feed",
        description:
            "### Purpose:\n- Fetch popular/trending recommended content on Reddit APP, displaying the most popular posts site-wide\n### Parameters:\n- sort: Sort method, options: BEST, HOT, NEW, TOP, CONTROVERSIAL, RISING\n- time: Time range, options: ALL, HOUR, DAY, WEEK, MONTH, YEAR\n- filter_posts: List of post IDs to filter out, used to avoid duplicate fetches\n- after: Pagination parameter for fetching next page\n### Returns:\n- JSON data of popular feed containing:\n  - List of trending posts\n  - Detailed post information (title, content, upvotes, comments, etc.)\n  - Pagination information (after parameter for next page)",
        docsUrl:
            "https://api.tikhub.io/#/Reddit-APP-API/fetch_popular_feed_api_v1_reddit_app_fetch_popular_feed_get",
        categories: ["reddit"],
    },
    request: { method: "GET", path: "/api/v1/reddit/app/fetch_popular_feed" },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
