// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI Reddit Subreddit Rules",
        summary:
            "Get a subreddit's posting rules by name: each rule's title, full explanation and whether it covers posts or comments.",
        description:
            "Get a subreddit's posting rules by name: each rule's title, full explanation and whether it covers posts or comments.",
        docsUrl: "https://getanyapi.com/api/reddit/subreddit-rules",
        categories: ["reddit"],
    },
    endpoint: "/reddit.subreddit_rules",
    request: { method: "POST", path: "/v1/run/reddit.subreddit_rules" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.00085 },
            label: "request",
        },
    },
});
