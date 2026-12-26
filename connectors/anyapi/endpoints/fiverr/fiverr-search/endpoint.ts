// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI Fiverr Gig Search",
        summary:
            "Extract Fiverr gig listings from any search or category URL: titles, sellers, ratings, and pricing as structured JSON.",
        description:
            "Extract Fiverr gig listings from any search or category URL: titles, sellers, ratings, and pricing as structured JSON.",
        docsUrl: "https://getanyapi.com/api/fiverr/search",
        categories: ["jobs"],
    },
    endpoint: "/fiverr.search",
    request: { method: "POST", path: "/v1/run/fiverr.search" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_UNIT,
            unit: Unit.RESULT,
            consumes: { credit: "default", amount: 0.0018 },
            label: "results",
        },
        estimate: ({ data }) => ({
            counts: { RESULT: Math.min(data.input.body.limit ?? 20, 20) },
        }),
        evidence: ({ data, utils }) => ({
            counts: {
                RESULT: Math.min(
                    utils.json.optionalNum(data.output, "$.items") ?? 0,
                    20,
                ),
            },
        }),
    },
});
