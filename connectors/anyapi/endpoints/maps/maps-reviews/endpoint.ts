// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI Google Maps Reviews",
        summary:
            "Get Google reviews for a business or place: up to 100 Google Maps reviews with rating, text, author, and date, by place ID.",
        description:
            "Get Google reviews for a business or place: up to 100 Google Maps reviews with rating, text, author, and date, by place ID.",
        docsUrl: "https://getanyapi.com/api/maps/reviews",
        categories: ["maps"],
    },
    endpoint: "/maps.reviews",
    request: { method: "POST", path: "/v1/run/maps.reviews" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.00021 },
            label: "request",
        },
    },
});
