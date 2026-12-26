// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI App Store Reviews",
        summary:
            "Get App Store reviews for any iOS app by app ID, in any storefront country: ratings, titles, and review text.",
        description:
            "Get App Store reviews for any iOS app by app ID, in any storefront country: ratings, titles, and review text.",
        docsUrl: "https://getanyapi.com/api/appstore/reviews",
        categories: ["app-stores"],
    },
    endpoint: "/appstore.reviews",
    request: { method: "POST", path: "/v1/run/appstore.reviews" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_UNIT,
            unit: Unit.PAGE,
            consumes: { credit: "default", amount: 0.0009 },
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
