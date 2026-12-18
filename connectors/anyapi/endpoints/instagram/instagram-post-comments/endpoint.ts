// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI Instagram Post Comments",
        summary:
            "List the comments on an Instagram post or reel by URL with cursor pagination (text, author, likes).",
        description:
            "List the comments on an Instagram post or reel by URL with cursor pagination (text, author, likes).",
        docsUrl: "https://getanyapi.com/api/instagram/post-comments",
        categories: ["instagram"],
    },
    endpoint: "/instagram.post_comments",
    request: { method: "POST", path: "/v1/run/instagram.post_comments" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.0008 },
            label: "request",
        },
    },
});
