// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI Reddit Subreddit Posts",
        summary: "Fetch posts from a subreddit listing (hot, new, or top).",
        description: "Fetch posts from a subreddit listing (hot, new, or top).",
        docsUrl: "https://getanyapi.com/api/reddit/subreddit-posts",
        categories: ["reddit"],
    },
    endpoint: "/reddit.subreddit_posts",
    request: { method: "POST", path: "/v1/run/reddit.subreddit_posts" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.0008 },
            label: "request",
        },
    },
});
