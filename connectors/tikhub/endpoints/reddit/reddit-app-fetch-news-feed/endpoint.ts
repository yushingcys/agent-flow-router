// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Reddit APP: Fetch Reddit APP News Feed",
        summary: "Fetch Reddit APP News Feed",
        description:
            '### Purpose:\n- Fetch news-related recommended content on Reddit APP, displaying latest news and current affairs discussions\n### Parameters:\n- subtopic_ids: List of subtopic IDs, default ["all"] means all news categories\n- after: Pagination parameter for fetching next page\n### Returns:\n- JSON data of news feed containing:\n  - List of news posts\n  - Current affairs discussions\n  - Trending topics\n  - News sources and links',
        docsUrl:
            "https://api.tikhub.io/#/Reddit-APP-API/fetch_news_feed_api_v1_reddit_app_fetch_news_feed_get",
        categories: ["reddit"],
    },
    request: { method: "GET", path: "/api/v1/reddit/app/fetch_news_feed" },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
