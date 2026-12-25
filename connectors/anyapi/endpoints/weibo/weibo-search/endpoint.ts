// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI Weibo Advanced Search",
        summary:
            "Search public Weibo posts with optional result, media, and time filters.",
        description:
            "Search public Weibo posts with optional result, media, and time filters.",
        docsUrl: "https://getanyapi.com/api/weibo/search",
        categories: ["weibo"],
    },
    endpoint: "/weibo.search",
    request: { method: "POST", path: "/v1/run/weibo.search" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.0012 },
            label: "request",
        },
    },
});
