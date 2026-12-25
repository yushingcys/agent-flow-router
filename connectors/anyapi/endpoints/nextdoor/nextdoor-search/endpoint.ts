// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI Nextdoor Business Search",
        summary:
            "Find local businesses listed on Nextdoor by city and trade category, with phone, email, website, and street address.",
        description:
            "Find local businesses listed on Nextdoor by city and trade category, with phone, email, website, and street address.",
        docsUrl: "https://getanyapi.com/api/nextdoor/search",
        categories: ["maps"],
    },
    endpoint: "/nextdoor.search",
    request: { method: "POST", path: "/v1/run/nextdoor.search" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.COMPOSITE,
            components: {
                call: {
                    kind: UsageModelKind.PER_CALL,
                    consumes: { credit: "default", amount: 0.006 },
                    label: "base fee",
                },
                results: {
                    kind: UsageModelKind.PER_UNIT,
                    unit: Unit.RESULT,
                    consumes: { credit: "default", amount: 0.00294 },
                    label: "results",
                },
            },
        },
        estimate: ({ data }) => ({
            counts: { results: Math.min(data.input.body.limit ?? 20, 20) },
        }),
        evidence: ({ data, utils }) => ({
            counts: {
                results: Math.min(
                    utils.json.optionalNum(data.output, "$.items") ?? 0,
                    20,
                ),
            },
        }),
    },
});
