// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI Perplexity Search",
        summary:
            "Ask Perplexity a web-grounded question and receive an answer with source citations.",
        description:
            "Ask Perplexity a web-grounded question and receive an answer with source citations.",
        docsUrl: "https://getanyapi.com/api/perplexity/search",
        categories: ["ai-search"],
    },
    endpoint: "/perplexity.search",
    request: { method: "POST", path: "/v1/run/perplexity.search" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.002 },
            label: "request",
        },
    },
});
