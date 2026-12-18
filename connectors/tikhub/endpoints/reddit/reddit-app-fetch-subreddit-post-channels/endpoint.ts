// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName:
            "TikHub Reddit APP: Fetch Reddit APP Subreddit Post Channels",
        summary: "Fetch Reddit APP Subreddit Post Channels",
        description:
            "### Purpose:\n- Fetch post channel information of a specified Reddit APP subreddit\n### Parameters:\n- subreddit_name: Subreddit name\n- sort: Sort method, supports HOT, NEW, TOP, CONTROVERSIAL, RISING\n- range: Time range, supports HOUR, DAY, WEEK, MONTH, YEAR, ALL\n### Returns:\n- JSON data of post channel information of the specified subreddit",
        docsUrl:
            "https://api.tikhub.io/#/Reddit-APP-API/fetch_subreddit_post_channels_api_v1_reddit_app_fetch_subreddit_post_channels_get",
        categories: ["reddit"],
    },
    request: {
        method: "GET",
        path: "/api/v1/reddit/app/fetch_subreddit_post_channels",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
