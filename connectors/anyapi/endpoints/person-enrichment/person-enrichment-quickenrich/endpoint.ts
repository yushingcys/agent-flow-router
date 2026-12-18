// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI Person Enrichment - QuickEnrich",
        summary:
            "Turn a work email into the person behind it: name, title, LinkedIn, and their employer's firmographics.",
        description:
            "Turn a work email into the person behind it: name, title, LinkedIn, and their employer's firmographics. Coverage is strongest for small and local businesses.",
        docsUrl: "https://getanyapi.com/api/person-enrichment/quickenrich",
        categories: ["people-enrichment"],
    },
    endpoint: "/person_enrichment.quickenrich",
    request: { method: "POST", path: "/v1/run/person_enrichment.quickenrich" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.0072 },
            label: "request",
        },
    },
});
