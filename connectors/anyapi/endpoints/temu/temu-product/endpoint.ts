// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI Temu Product",
        summary:
            "Look up one Temu product by id in the US store and get its price range, units sold, rating, seller, attributes and its variants with their own price and stock in one normalized response.",
        description:
            "Look up one Temu product by id in the US store and get its price range, units sold, rating, seller, attributes and its variants with their own price and stock in one normalized response. When Temu's product page cannot be read, only the search listing's one variant comes back and variantsComplete is false.",
        docsUrl: "https://getanyapi.com/api/temu/product",
        categories: ["temu"],
    },
    endpoint: "/temu.product",
    request: { method: "POST", path: "/v1/run/temu.product" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.0048 },
            label: "request",
        },
    },
});
