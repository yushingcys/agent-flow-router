// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI Google AI Overview",
        summary:
            "Ask Google Search a prompt and receive the AI Overview it generated for that scrape, with every source Google listed.",
        description:
            "Ask Google Search a prompt and receive the AI Overview it generated for that scrape, with every source Google listed. Google regenerates the overview per search, so the same prompt can return different wording and a different source list.",
        docsUrl: "https://getanyapi.com/api/google/ai-overview",
        categories: ["ai-search"],
    },
    endpoint: "/google.ai_overview",
    request: { method: "POST", path: "/v1/run/google.ai_overview" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.00045 },
            label: "request",
        },
    },
});
