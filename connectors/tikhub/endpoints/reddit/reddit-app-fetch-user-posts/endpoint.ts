// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Reddit APP: Fetch User Posts",
        summary: "Fetch User Posts",
        description:
            "### Purpose:\n- Fetch list of posts submitted by the specified user\n### Parameters:\n- username: Reddit username\n- sort: Sort method, options: NEW (newest), TOP (top rated), HOT (hot), CONTROVERSIAL (controversial)\n- after: Pagination parameter for fetching next page\n### Returns:\n- JSON data of user posts containing:\n  - Post title and content\n  - Submission time\n  - Subreddit\n  - Upvote and comment counts\n  - Post type (text/image/video/link)\n  - Media content (if any)\n  - Pagination information",
        docsUrl:
            "https://api.tikhub.io/#/Reddit-APP-API/fetch_user_posts_api_v1_reddit_app_fetch_user_posts_get",
        categories: ["reddit"],
    },
    request: { method: "GET", path: "/api/v1/reddit/app/fetch_user_posts" },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
