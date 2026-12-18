// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI Instagram Comment Replies",
        summary:
            "List the replies to an Instagram comment with cursor pagination (text, author, likes).",
        description:
            "List the replies to an Instagram comment with cursor pagination (text, author, likes).",
        docsUrl: "https://getanyapi.com/api/instagram/comment-replies",
        categories: ["instagram"],
    },
    endpoint: "/instagram.comment_replies",
    request: { method: "POST", path: "/v1/run/instagram.comment_replies" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.0011 },
            label: "request",
        },
    },
});
