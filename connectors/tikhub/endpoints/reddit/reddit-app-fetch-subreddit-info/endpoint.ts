// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Reddit APP: Fetch Reddit APP Subreddit Info",
        summary: "Fetch Reddit APP Subreddit Info",
        description:
            '### Purpose:\n- Fetch detailed information of a specified Reddit APP subreddit, including description, subscriber count, creation time, rules, and other metadata\n### Parameters:\n- subreddit_name: Subreddit name (without r/ prefix), e.g., "pics", "funny", "AskReddit"\n### Returns:\n- JSON data containing detailed subreddit information',
        docsUrl:
            "https://api.tikhub.io/#/Reddit-APP-API/fetch_subreddit_info_api_v1_reddit_app_fetch_subreddit_info_get",
        categories: ["reddit"],
    },
    request: { method: "GET", path: "/api/v1/reddit/app/fetch_subreddit_info" },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
