// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI Reddit Subreddit Search",
        summary:
            "Search posts within a single subreddit by query, sort, and timeframe.",
        description:
            "Search posts within a single subreddit by query, sort, and timeframe.",
        docsUrl: "https://getanyapi.com/api/reddit/subreddit-search",
        categories: ["reddit"],
    },
    endpoint: "/reddit.subreddit_search",
    request: { method: "POST", path: "/v1/run/reddit.subreddit_search" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.00035 },
            label: "request",
        },
    },
});
