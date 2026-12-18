// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI Instagram Hashtag Analytics",
        summary: "Get the total post count for any Instagram hashtag.",
        description: "Get the total post count for any Instagram hashtag.",
        docsUrl: "https://getanyapi.com/api/instagram/hashtag-analytics",
        categories: ["instagram"],
    },
    endpoint: "/instagram.hashtag_analytics",
    request: { method: "POST", path: "/v1/run/instagram.hashtag_analytics" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.0011 },
            label: "request",
        },
    },
});
