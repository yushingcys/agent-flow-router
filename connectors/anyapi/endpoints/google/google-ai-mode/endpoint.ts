// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI Google AI Mode",
        summary:
            "Ask Google AI Mode a prompt and receive the cited answer it generates.",
        description:
            "Ask Google AI Mode a prompt and receive the cited answer it generates. AI Mode composes the answer at search time, so repeat calls on one prompt can differ in wording and in which sources are cited.",
        docsUrl: "https://getanyapi.com/api/google/ai-mode",
        categories: ["ai-search"],
    },
    endpoint: "/google.ai_mode",
    request: { method: "POST", path: "/v1/run/google.ai_mode" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.002 },
            label: "request",
        },
    },
});
