// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI Shein Product",
        summary:
            "Look up one Shein product by id in the US store and get its price, original price, stock, sizes with stock, attributes, store, category and images in one normalized response.",
        description:
            "Look up one Shein product by id in the US store and get its price, original price, stock, sizes with stock, attributes, store, category and images in one normalized response.",
        docsUrl: "https://getanyapi.com/api/shein/product",
        categories: ["shein"],
    },
    endpoint: "/shein.product",
    request: { method: "POST", path: "/v1/run/shein.product" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.0048 },
            label: "request",
        },
    },
});
