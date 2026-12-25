// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI Gemini Search",
        summary:
            "Ask Gemini a web-grounded question and receive its answer, with source citations when Gemini cites pages.",
        description:
            "Ask Gemini a web-grounded question and receive its answer, with source citations when Gemini cites pages.",
        docsUrl: "https://getanyapi.com/api/gemini/search",
        categories: ["ai-search"],
    },
    endpoint: "/gemini.search",
    request: { method: "POST", path: "/v1/run/gemini.search" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.002 },
            label: "request",
        },
    },
});
