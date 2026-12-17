// GENERATED from https://api.tikhub.io/openapi.json.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Reddit APP: Fetch Reddit APP Topic Feed",
        summary: "Fetch Reddit APP Topic Feed",
        description:
            '### Purpose:\n- Fetch the feed for a specific Reddit community topic\n- Typical flow: call `/fetch_explore_feed` first to get topicIds, then pass one here\n### Parameters:\n- topic_id: Topic ID, format "tx1_XXXXX", get from `/fetch_explore_feed` response\'s `topics[].id`\n- scheme_name: Topic scheme, App defaults to "communities_tab_taxonomy_topics_default"\n- sort: Sort method\n- time: Time range\n- need_format: Whether to clean',
        docsUrl:
            "https://api.tikhub.io/#/Reddit-APP-API/fetch_topic_feed_api_v1_reddit_app_fetch_topic_feed_get",
        categories: ["reddit"],
    },
    request: { method: "GET", path: "/api/v1/reddit/app/fetch_topic_feed" },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
