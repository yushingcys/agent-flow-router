// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI Walmart Seller Products",
        summary:
            "List the products one Walmart Marketplace seller sells, by seller id, about 40 a page: each product's item id, title, link, price and earlier price, rating, reviews count, stock and image.",
        description:
            "List the products one Walmart Marketplace seller sells, by seller id, about 40 a page: each product's item id, title, link, price and earlier price, rating, reviews count, stock and image.",
        docsUrl: "https://getanyapi.com/api/walmart/seller-products",
        categories: ["walmart"],
    },
    endpoint: "/walmart.seller_products",
    request: { method: "POST", path: "/v1/run/walmart.seller_products" },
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
