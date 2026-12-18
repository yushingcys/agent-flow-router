// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName:
            "TikHub Reddit APP: Fetch Reddit APP Subreddit Rules and Style Info",
        summary: "Fetch Reddit APP Subreddit Rules and Style Info",
        description:
            "### Purpose:\n- Fetch rules and style information of a specified Reddit APP subreddit\n### Parameters:\n- subreddit_name: Subreddit name\n### Returns:\n- JSON data of rules and style information of the specified subreddit",
        docsUrl:
            "https://api.tikhub.io/#/Reddit-APP-API/fetch_subreddit_style_api_v1_reddit_app_fetch_subreddit_style_get",
        categories: ["reddit"],
    },
    request: {
        method: "GET",
        path: "/api/v1/reddit/app/fetch_subreddit_style",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
