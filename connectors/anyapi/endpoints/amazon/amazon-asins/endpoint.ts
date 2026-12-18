// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI Amazon Products by ASIN",
        summary:
            "Look up to 10 Amazon products in one call by ASIN (title, brand, price, ratings, images, and attributes) as normalized JSON.",
        description:
            "Look up to 10 Amazon products in one call by ASIN (title, brand, price, ratings, images, and attributes) as normalized JSON.",
        docsUrl: "https://getanyapi.com/api/amazon/asins",
        categories: ["amazon"],
    },
    endpoint: "/amazon.asins",
    request: { method: "POST", path: "/v1/run/amazon.asins" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_UNIT,
            unit: Unit.RESULT,
            consumes: { credit: "default", amount: 0.00385 },
            label: "ASINs",
        },
        estimate: ({ data }) => ({
            counts: { RESULT: Math.min(data.input.body.asins.length, 10) },
        }),
        evidence: ({ data }) => ({
            counts: { RESULT: Math.min(data.input.body.asins.length, 10) },
        }),
    },
});
