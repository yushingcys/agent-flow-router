// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI Instagram Tagged Posts",
        summary:
            "List the posts an Instagram user is tagged in, with cursor pagination (author, caption, likes, comments).",
        description:
            "List the posts an Instagram user is tagged in, with cursor pagination (author, caption, likes, comments).",
        docsUrl: "https://getanyapi.com/api/instagram/tagged-posts",
        categories: ["instagram"],
    },
    endpoint: "/instagram.tagged_posts",
    request: { method: "POST", path: "/v1/run/instagram.tagged_posts" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.00188 },
            label: "request",
        },
    },
});
