// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI Company Search - AI Ark",
        summary:
            "Search companies by name, lookalike domains, account filters, and saved-list filters.",
        description:
            "Search companies by name, lookalike domains, account filters, and saved-list filters.",
        docsUrl: "https://getanyapi.com/api/company-search/ai-ark",
        categories: ["company-enrichment"],
    },
    endpoint: "/company_search.ai_ark",
    request: { method: "POST", path: "/v1/run/company_search.ai_ark" },
    input: {
        schema: {
            body: zBody.extend({ size: zBody.shape.size.unwrap().default(10) }),
            queryParams: zQuery,
        },
    },
    usage: {
        model: {
            kind: UsageModelKind.PER_UNIT,
            unit: Unit.RESULT,
            consumes: { credit: "default", amount: 0.0024 },
            label: "results",
        },
        estimate: ({ data }) => ({
            counts: { RESULT: Math.min(data.input.body.size, 100) },
        }),
        evidence: ({ data, utils }) => ({
            counts: {
                RESULT: Math.min(
                    utils.json.optionalNum(data.output, "$.items") ?? 0,
                    100,
                ),
            },
        }),
    },
});
