// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI Google Search",
        summary:
            "Search Google and get the organic search results (SERP): title, link, snippet, and position for each result, about 10 per page.",
        description:
            "Search Google and get the organic search results (SERP): title, link, snippet, and position for each result, about 10 per page.",
        docsUrl: "https://getanyapi.com/api/google/search",
        categories: ["web-search"],
    },
    endpoint: "/google.search",
    request: { method: "POST", path: "/v1/run/google.search" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.00038 },
            label: "request",
        },
    },
});
