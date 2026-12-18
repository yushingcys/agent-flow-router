// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI Reddit User Posts",
        summary:
            "List a Reddit user's posts by username, sorted by new, top, hot, or controversial, with cursor pagination.",
        description:
            "List a Reddit user's posts by username, sorted by new, top, hot, or controversial, with cursor pagination.",
        docsUrl: "https://getanyapi.com/api/reddit/user-posts",
        categories: ["reddit"],
    },
    endpoint: "/reddit.user_posts",
    request: { method: "POST", path: "/v1/run/reddit.user_posts" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.0008 },
            label: "request",
        },
    },
});
