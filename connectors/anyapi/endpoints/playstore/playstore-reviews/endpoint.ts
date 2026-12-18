// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI Google Play Reviews",
        summary:
            "Fetch Google Play reviews for any Android app by package name or store URL: ratings, review text, dates, and helpfulness votes.",
        description:
            "Fetch Google Play reviews for any Android app by package name or store URL: ratings, review text, dates, and helpfulness votes.",
        docsUrl: "https://getanyapi.com/api/playstore/reviews",
        categories: ["app-stores"],
    },
    endpoint: "/playstore.reviews",
    request: { method: "POST", path: "/v1/run/playstore.reviews" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.0009 },
            label: "request",
        },
    },
});
