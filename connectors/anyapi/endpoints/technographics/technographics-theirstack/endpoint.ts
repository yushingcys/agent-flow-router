// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI Technographics - TheirStack",
        summary:
            "Read the technology stack TheirStack detects for a company from its job posts, with how many posts mention each technology, when it was first and last seen, and how dominant it is within its category.",
        description:
            "Read the technology stack TheirStack detects for a company from its job posts, with how many posts mention each technology, when it was first and last seen, and how dominant it is within its category. Billed per technology returned.",
        docsUrl: "https://getanyapi.com/api/technographics/theirstack",
        categories: ["company-enrichment"],
        notes: ["Send at least one filter."],
    },
    endpoint: "/technographics.theirstack",
    request: { method: "POST", path: "/v1/run/technographics.theirstack" },
    input: {
        schema: {
            body: zBody.extend({
                limit: zBody.shape.limit.unwrap().default(25),
            }),
            queryParams: zQuery,
        },
    },
    usage: {
        model: {
            kind: UsageModelKind.PER_UNIT,
            unit: Unit.RESULT,
            consumes: { credit: "default", amount: 0.1992 },
            label: "results",
        },
        estimate: ({ data }) => ({
            counts: { RESULT: Math.min(data.input.body.limit, 50) },
        }),
        evidence: ({ data, utils }) => ({
            counts: {
                RESULT: Math.min(
                    utils.json.optionalNum(data.output, "$.items") ?? 0,
                    50,
                ),
            },
        }),
    },
});
