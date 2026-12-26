// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI Bluesky Post Replies",
        summary:
            "List the direct replies to a Bluesky post, by post URL: text, author and engagement counts.",
        description:
            "List the direct replies to a Bluesky post, by post URL: text, author and engagement counts. Bluesky returns one sample of a large thread with no further pages.",
        docsUrl: "https://getanyapi.com/api/bluesky/post-replies",
        categories: ["bluesky"],
    },
    endpoint: "/bluesky.post_replies",
    request: { method: "POST", path: "/v1/run/bluesky.post_replies" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.00085 },
            label: "request",
        },
    },
});
