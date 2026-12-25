// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI Weibo Post",
        summary:
            "Fetch a public Weibo post by ID with normalized author and engagement data.",
        description:
            "Fetch a public Weibo post by ID with normalized author and engagement data.",
        docsUrl: "https://getanyapi.com/api/weibo/post",
        categories: ["weibo"],
    },
    endpoint: "/weibo.post",
    request: { method: "POST", path: "/v1/run/weibo.post" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.0012 },
            label: "request",
        },
    },
});
