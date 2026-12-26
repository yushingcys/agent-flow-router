// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI ChatGPT Search",
        summary:
            "Ask ChatGPT a web-grounded question and receive an answer with source citations.",
        description:
            "Ask ChatGPT a web-grounded question and receive an answer with source citations. ChatGPT composes each answer per request, so the same prompt returns different wording and a different source set.",
        docsUrl: "https://getanyapi.com/api/chatgpt/search",
        categories: ["ai-search"],
    },
    endpoint: "/chatgpt.search",
    request: { method: "POST", path: "/v1/run/chatgpt.search" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    timeouts: { requestMs: 300_000, runMs: 300_000 },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.0015 },
            label: "request",
        },
    },
});
