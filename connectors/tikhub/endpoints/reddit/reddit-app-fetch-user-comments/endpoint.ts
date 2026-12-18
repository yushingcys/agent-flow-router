// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Reddit APP: Fetch User Comments",
        summary: "Fetch User Comments",
        description:
            "### Purpose:\n- Fetch list of comments posted by the specified user\n### Parameters:\n- username: Reddit username\n- sort: Sort method, options: NEW (newest), TOP (top rated), HOT (hot), CONTROVERSIAL (controversial)\n- page_size: Number of comments per page, default 25\n- after: Pagination parameter for fetching next page\n### Returns:\n- JSON data of user comments containing:\n  - Comment content\n  - Information about the post where comment was made\n  - Comment timestamp\n  - Upvote count\n  - Reply count\n  - Pagination information",
        docsUrl:
            "https://api.tikhub.io/#/Reddit-APP-API/fetch_user_comments_api_v1_reddit_app_fetch_user_comments_get",
        categories: ["reddit"],
    },
    request: { method: "GET", path: "/api/v1/reddit/app/fetch_user_comments" },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
