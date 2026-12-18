// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Reddit APP: Fetch Reddit APP Games Feed",
        summary: "Fetch Reddit APP Games Feed",
        description:
            "### Purpose:\n- Fetch gaming-related recommended content on Reddit APP, displaying popular posts from gaming communities\n### Parameters:\n- sort: Sort method, options: NEW, HOT, TOP, RISING\n- time: Time range, options: ALL, HOUR, DAY, WEEK, MONTH, YEAR\n- after: Pagination parameter for fetching next page\n### Returns:\n- JSON data of games feed containing:\n  - List of gaming-related posts\n  - Gaming community discussions\n  - Game news and updates",
        docsUrl:
            "https://api.tikhub.io/#/Reddit-APP-API/fetch_games_feed_api_v1_reddit_app_fetch_games_feed_get",
        categories: ["reddit"],
    },
    request: { method: "GET", path: "/api/v1/reddit/app/fetch_games_feed" },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
