// GENERATED from https://api.tikhub.io/openapi.json.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Reddit APP: Fetch Reddit APP Explore Feed",
        summary: "Fetch Reddit APP Explore Feed",
        description:
            "### Purpose:\n- Fetch the Reddit APP Explore feed (Communities tab content) including:\n  - Carousel community recommendations\n  - Parent topic groups (TopicGroupFeedElement)\n  - Taxonomy topics (TaxonomyTopicsFeedElement)\n- Also returns a flat `topics` list — pass each `id` to `/fetch_topic_feed` to drill into a category.\n### Parameters:\n- sort: Sort method, BEST (default) / HOT / NEW / TOP / CONTROVERSIAL\n- time: Time range, ALL (default) / HOUR / DAY / WEEK / MONTH / YEAR\n- need_format: Whether to clean the response",
        docsUrl:
            "https://api.tikhub.io/#/Reddit-APP-API/fetch_explore_feed_api_v1_reddit_app_fetch_explore_feed_get",
        categories: ["reddit"],
    },
    request: { method: "GET", path: "/api/v1/reddit/app/fetch_explore_feed" },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
