// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI Yelp Reviews",
        summary:
            "Get a business's Yelp reviews by Yelp business id, a page at a time, with rating, text, date, language and reviewer name, location and review count in one normalized response.",
        description:
            "Get a business's Yelp reviews by Yelp business id, a page at a time, with rating, text, date, language and reviewer name, location and review count in one normalized response.",
        docsUrl: "https://getanyapi.com/api/yelp/reviews",
        categories: ["maps"],
    },
    endpoint: "/yelp.reviews",
    request: { method: "POST", path: "/v1/run/yelp.reviews" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_UNIT,
            unit: Unit.PAGE,
            consumes: { credit: "default", amount: 0.00045 },
            label: "pages",
        },
        estimate: ({ data }) => ({
            counts: { PAGE: data.input.body.pages ?? 1 },
        }),
        evidence: ({ data, utils }) => ({
            counts: {
                PAGE: utils.json.optionalNum(data.output, "$.costUsd") === 0
                    ? 0
                    : (data.input.body.pages ?? 1),
            },
        }),
    },
});
