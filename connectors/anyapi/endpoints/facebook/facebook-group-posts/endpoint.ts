// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI Facebook Group Posts",
        summary:
            "Fetch recent posts from any public Facebook group by URL: text, author, reactions, and comment counts.",
        description:
            "Fetch recent posts from any public Facebook group by URL: text, author, reactions, and comment counts.",
        docsUrl: "https://getanyapi.com/api/facebook/group-posts",
        categories: ["facebook"],
    },
    endpoint: "/facebook.group_posts",
    request: { method: "POST", path: "/v1/run/facebook.group_posts" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.0012 },
            label: "request",
        },
    },
});
