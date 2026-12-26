// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI Tripadvisor Reviews",
        summary:
            "Fetch the latest reviews for any Tripadvisor hotel, restaurant, or attraction by its page URL: rating, text, date, and trip details as normalized JSON.",
        description:
            "Fetch the latest reviews for any Tripadvisor hotel, restaurant, or attraction by its page URL: rating, text, date, and trip details as normalized JSON.",
        docsUrl: "https://getanyapi.com/api/tripadvisor/reviews",
        categories: ["maps"],
    },
    endpoint: "/tripadvisor.reviews",
    request: { method: "POST", path: "/v1/run/tripadvisor.reviews" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_UNIT,
            unit: Unit.RESULT,
            consumes: { credit: "default", amount: 0.0006 },
            label: "results",
        },
        estimate: ({ data }) => ({
            counts: {
                RESULT: Math.min(data.input.body.limit ?? 20, 20) *
                    (data.input.body.pages ?? 1),
            },
        }),
        evidence: ({ data, utils }) => ({
            counts: {
                RESULT: Math.min(
                    utils.json.optionalNum(data.output, "$.items") ?? 0,
                    20 * (data.input.body.pages ?? 1),
                ),
            },
        }),
    },
});
