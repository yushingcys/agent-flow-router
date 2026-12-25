// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI Reddit Comment",
        summary:
            "Get one Reddit comment by its permalink: text, author, score, time, subreddit and the post it is on.",
        description:
            "Get one Reddit comment by its permalink: text, author, score, time, subreddit and the post it is on.",
        docsUrl: "https://getanyapi.com/api/reddit/comment",
        categories: ["reddit"],
    },
    endpoint: "/reddit.comment",
    request: { method: "POST", path: "/v1/run/reddit.comment" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.00114 },
            label: "request",
        },
    },
});
