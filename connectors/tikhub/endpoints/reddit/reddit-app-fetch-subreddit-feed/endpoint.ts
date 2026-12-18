// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Reddit APP: Fetch Reddit APP Subreddit Feed",
        summary: "Fetch Reddit APP Subreddit Feed",
        description:
            '### Purpose:\n- Fetch feed content stream of a specified Reddit subreddit, displaying the post list of that subreddit\n### Parameters:\n- subreddit_name: Subreddit name (without r/ prefix), e.g., "pics", "funny"\n- sort: Sort method, options: BEST, HOT, NEW, TOP, CONTROVERSIAL, RISING\n- filter_posts: List of post IDs to filter out\n- after: Pagination parameter for fetching next page\n### Returns:\n- JSON data of subreddit feed containing:\n  - List of posts in the subreddit\n  - Detailed post information\n  - Subreddit metadata\n  - Pagination information',
        docsUrl:
            "https://api.tikhub.io/#/Reddit-APP-API/fetch_subreddit_feed_api_v1_reddit_app_fetch_subreddit_feed_get",
        categories: ["reddit"],
    },
    request: { method: "GET", path: "/api/v1/reddit/app/fetch_subreddit_feed" },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
