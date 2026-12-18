// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Reddit APP: Fetch User's Active Subreddits",
        summary: "Fetch User's Active Subreddits",
        description:
            "### Purpose:\n- Fetch list of Reddit communities where the specified user is most active\n### Parameters:\n- username: Reddit username\n### Returns:\n- JSON data of user's active communities containing:\n  - List of communities where user posts/comments most\n  - Activity level in each community\n  - Basic community information (name, icon, member count, etc.)",
        docsUrl:
            "https://api.tikhub.io/#/Reddit-APP-API/fetch_user_active_subreddits_api_v1_reddit_app_fetch_user_active_subreddits_get",
        categories: ["reddit"],
    },
    request: {
        method: "GET",
        path: "/api/v1/reddit/app/fetch_user_active_subreddits",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
