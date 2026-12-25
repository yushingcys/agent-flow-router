// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI eBay Product Reviews",
        summary:
            "Read buyer reviews of one eBay catalog product (the eBay product page, by its product id), 10 a page, newest first: each review's stars, title, text, reviewer, date, verified-purchase flag, conditi...",
        description:
            "Read buyer reviews of one eBay catalog product (the eBay product page, by its product id), 10 a page, newest first: each review's stars, title, text, reviewer, date, verified-purchase flag, condition bought and seller, plus the product's average rating, rating and review counts and star distribution.",
        docsUrl: "https://getanyapi.com/api/ebay/product-reviews",
        categories: ["ebay"],
    },
    endpoint: "/ebay.product_reviews",
    request: { method: "POST", path: "/v1/run/ebay.product_reviews" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_UNIT,
            unit: Unit.PAGE,
            consumes: { credit: "default", amount: 0.00085 },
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
