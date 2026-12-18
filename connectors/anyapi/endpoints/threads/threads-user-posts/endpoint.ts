// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI Threads User Posts",
        summary:
            "List a Threads user's recent public posts by username: text, engagement counts, and post URLs.",
        description:
            "List a Threads user's recent public posts by username: text, engagement counts, and post URLs.",
        docsUrl: "https://getanyapi.com/api/threads/user-posts",
        categories: ["threads"],
    },
    endpoint: "/threads.user_posts",
    request: { method: "POST", path: "/v1/run/threads.user_posts" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.0012 },
            label: "request",
        },
    },
});
