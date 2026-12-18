// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI Reddit Trending Posts",
        summary:
            "Get currently trending Reddit posts across all subreddits with stable cursor pagination.",
        description:
            "Get currently trending Reddit posts across all subreddits with stable cursor pagination.",
        docsUrl: "https://getanyapi.com/api/reddit/trending-posts",
        categories: ["reddit"],
    },
    endpoint: "/reddit.trending_posts",
    request: { method: "POST", path: "/v1/run/reddit.trending_posts" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.0003 },
            label: "request",
        },
    },
});
