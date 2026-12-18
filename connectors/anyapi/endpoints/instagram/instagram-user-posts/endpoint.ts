// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI Instagram User Posts",
        summary:
            "List an Instagram account's recent posts (likes, comments, captions) by handle with cursor pagination.",
        description:
            "List an Instagram account's recent posts (likes, comments, captions) by handle with cursor pagination.",
        docsUrl: "https://getanyapi.com/api/instagram/user-posts",
        categories: ["instagram"],
    },
    endpoint: "/instagram.user_posts",
    request: { method: "POST", path: "/v1/run/instagram.user_posts" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.0008 },
            label: "request",
        },
    },
});
