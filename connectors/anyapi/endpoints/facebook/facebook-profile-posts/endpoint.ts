// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI Facebook Profile Posts",
        summary:
            "List a Facebook page's recent posts by URL or page id with cursor pagination (text, author, publication time, permalink).",
        description:
            "List a Facebook page's recent posts by URL or page id with cursor pagination (text, author, publication time, permalink).",
        docsUrl: "https://getanyapi.com/api/facebook/profile-posts",
        categories: ["facebook"],
        notes: ["Send at least one of: url, pageId."],
    },
    endpoint: "/facebook.profile_posts",
    request: { method: "POST", path: "/v1/run/facebook.profile_posts" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.0012 },
            label: "request",
        },
    },
});
