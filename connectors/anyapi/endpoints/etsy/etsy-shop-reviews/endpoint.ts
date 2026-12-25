// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI Etsy Shop Reviews",
        summary:
            "Read the reviews buyers left on one Etsy shop, by shop name, newest first: each review's stars, text, reviewer, date and the listing it is about.",
        description:
            "Read the reviews buyers left on one Etsy shop, by shop name, newest first: each review's stars, text, reviewer, date and the listing it is about.",
        docsUrl: "https://getanyapi.com/api/etsy/shop-reviews",
        categories: ["etsy"],
    },
    endpoint: "/etsy.shop_reviews",
    request: { method: "POST", path: "/v1/run/etsy.shop_reviews" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_UNIT,
            unit: Unit.PAGE,
            consumes: { credit: "default", amount: 0.00203 },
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
