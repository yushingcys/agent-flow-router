// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Reddit APP: Fetch Reddit APP User Profile",
        summary: "Fetch Reddit APP User Profile",
        description:
            "### Purpose:\n- Fetch detailed profile information of a specified Reddit APP user\n### Parameters:\n- username: Reddit username (without u/ prefix)\n### Returns:\n- JSON data of user profile containing:\n  - Username and ID\n  - Account creation date\n  - Karma values (post karma and comment karma)\n  - Avatar and banner images\n  - Bio/description\n  - Verification status\n  - Badges and awards\n  - Follower count",
        docsUrl:
            "https://api.tikhub.io/#/Reddit-APP-API/fetch_user_profile_api_v1_reddit_app_fetch_user_profile_get",
        categories: ["reddit"],
    },
    request: { method: "GET", path: "/api/v1/reddit/app/fetch_user_profile" },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
