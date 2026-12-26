// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI YouTube Comment Replies",
        summary:
            "List replies to a YouTube comment using a continuation token with cursor pagination (text, author, likes, publish time).",
        description:
            "List replies to a YouTube comment using a continuation token with cursor pagination (text, author, likes, publish time).",
        docsUrl: "https://getanyapi.com/api/youtube/comment-replies",
        categories: ["youtube"],
    },
    endpoint: "/youtube.comment_replies",
    request: { method: "POST", path: "/v1/run/youtube.comment_replies" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.0012 },
            label: "request",
        },
    },
});
