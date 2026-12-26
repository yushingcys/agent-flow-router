// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI Facebook Page Reviews",
        summary:
            "List a Facebook page's public reviews (recommendations), newest first: whether the reviewer recommends the page, review text, tags, reviewer, date, likes and comments.",
        description:
            "List a Facebook page's public reviews (recommendations), newest first: whether the reviewer recommends the page, review text, tags, reviewer, date, likes and comments.",
        docsUrl: "https://getanyapi.com/api/facebook/page-reviews",
        categories: ["facebook"],
    },
    endpoint: "/facebook.page_reviews",
    request: { method: "POST", path: "/v1/run/facebook.page_reviews" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.COMPOSITE,
            components: {
                call: {
                    kind: UsageModelKind.PER_CALL,
                    consumes: { credit: "default", amount: 0.0006 },
                    label: "base fee",
                },
                results: {
                    kind: UsageModelKind.PER_UNIT,
                    unit: Unit.RESULT,
                    consumes: { credit: "default", amount: 0.0006 },
                    label: "results",
                },
            },
        },
        estimate: ({ data }) => ({
            counts: { results: Math.min(data.input.body.limit ?? 100, 100) },
        }),
        evidence: ({ data, utils }) => ({
            counts: {
                results: Math.min(
                    utils.json.optionalNum(data.output, "$.items") ?? 0,
                    100,
                ),
            },
        }),
    },
});
